///|
/// src/ui/landmark-studio/web/equipment-cutaway-wet.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__p_i : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cos : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__t_a_u : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_smoothstep : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lerp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__v : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cylinder_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_particle_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_part : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail_slider : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disc : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sphere : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_curved_wall : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pipe : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hardware : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fastener_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_motor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_jets : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_batch_rigid_parts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_casework : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mechanical_rig : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wet_load_port : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spin_bowl : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_diaphragm_valve : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaning_stream : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaner_nozzles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaner_recovery : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaner_liquid_separation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaner_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cleaner : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_module_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bake_station : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_track_spin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_track_back_rinse : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coat_recovery : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_liquid_band : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_develop_scan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_track_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_track : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_brush_roller : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_brush_edge_clamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cmp_conditioner : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cmp_slurry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cmp_retaining_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_polisher_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cmp_optical_window : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_polisher : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  install_wet_parts(
    bindings, v__p_i, v_sin, v_cos, v__t_a_u, v_smoothstep, v_lerp, v__v, v_box_geometry,
    v_cylinder_geometry, v_particle_geometry, v_paint, v_group, v_part, v_box, v_rail_slider,
    v_disc, v_sphere, v_ring, v_curved_wall, v_pipe, v_hardware, v_fastener_ring,
    v_motor, v_wafer, v_jets, v_batch_rigid_parts, v_casework, v_mechanical_rig,
    v_wet_load_port, v_spin_bowl, v_diaphragm_valve, v_cleaning_stream, v_cleaner_nozzles,
    v_cleaner_recovery, v_cleaner_liquid_separation, v_cleaner_cover, v_build_cleaner,
    v_module_frame, v_bake_station, v_track_spin, v_track_back_rinse, v_coat_recovery,
    v_liquid_band,
  )
  v_develop_scan.val = @bridge.value((v_develop : @bridge.V) => {
    let v_curtain : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.put(
      @equipment_support.required(v_develop, "tower"),
      "visible",
      @bridge.value(false),
    )
    |> ignore
    let v_scanning : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_develop, "base"),
      @bridge.value("Slit scan rail and separate supplies"),
    ])
    let v_radius : @bridge.V = @bridge.value(0.552)
    let v_surface : @bridge.V = @bridge.value(0.319)
    for
      item_51900 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.73))),
          @bridge.value(-@bridge.number(@bridge.value(0.95))),
        ]),
      ) {
      let v_z : @bridge.V = item_51900
      for
        item_51935 in @bridge.entries(
          @bridge.list([@bridge.value(0.49), @bridge.value(0.595)]),
        ) {
        let v_y : @bridge.V = item_51935
        @bridge.invoke(v_box.val, [
          v_scanning,
          @bridge.value("steel"),
          @bridge.value(0),
          v_y,
          v_z,
          @bridge.value(1.71),
          @bridge.value(0.05),
          @bridge.value(0.065),
        ])
        |> ignore
      }
      for
        item_52011 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.83))),
            @bridge.value(0.83),
          ]),
        ) {
        let v_x : @bridge.V = item_52011
        @bridge.invoke(v_box.val, [
          v_scanning,
          @bridge.value("frame"),
          v_x,
          @bridge.value(0.29),
          v_z,
          @bridge.value(0.07),
          @bridge.value(0.59),
          @bridge.value(0.12),
        ])
        |> ignore
      }
    }
    let v_thread : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(81))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.invoke(v__v.val, [
              @bridge.value(
                @bridge.number(@bridge.value(1.8)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_i) / @bridge.number(@bridge.value(80)),
                      ),
                    ) -
                    @bridge.number(@bridge.value(0.5)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.012)) *
                @bridge.number(
                  @bridge.invoke(v_cos.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(v__t_a_u.val),
                        ),
                      ) /
                      @bridge.number(@bridge.value(10)),
                    ),
                  ]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.012)) *
                @bridge.number(
                  @bridge.invoke(v_sin.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(v__t_a_u.val),
                        ),
                      ) /
                      @bridge.number(@bridge.value(10)),
                    ),
                  ]),
                ),
              ),
            ])
          }),
        ]),
      ],
    )
    let v_screw_thread : @bridge.V = @equipment_shapes.tube(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TubeGeometry",
      ),
      [
        v_thread,
        @bridge.value(80),
        @bridge.value(0.004),
        @bridge.value(4),
        @bridge.value(false),
      ],
    )
    let v_nozzle : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_rail_z : @bridge.V,
    ) => {
      let v_slide : @bridge.V = @bridge.invoke(v_group.val, [
        v_scanning,
        v_name,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      @bridge.invoke(v_box.val, [
        v_slide,
        @bridge.value("dark"),
        @bridge.value(0),
        @bridge.value(0.545),
        v_rail_z,
        @bridge.value(0.145),
        @bridge.value(0.179),
        @bridge.value(0.14),
      ])
      |> ignore
      let v_screw : @bridge.V = @bridge.invoke(v_group.val, [
        v_scanning,
        @bridge.value("" + @bridge.text(v_name) + " traverse screw"),
        @bridge.value(0),
        @bridge.value(0.655),
        v_rail_z,
      ])
      @bridge.invoke(v_disc.val, [
        v_screw,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.024),
        @bridge.value(1.86),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_part.val, [
        v_screw,
        v_screw_thread,
        @bridge.value("gasket"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      for
        item_52683 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.895))),
            @bridge.value(0.895),
          ]),
        ) {
        let v_x : @bridge.V = item_52683
        @bridge.invoke(v_disc.val, [
          v_scanning,
          @bridge.value("frame"),
          v_x,
          @bridge.value(0.655),
          v_rail_z,
          @bridge.value(0.067),
          @bridge.value(0.046),
          @bridge.value("x"),
        ])
        |> ignore
      }
      @bridge.invoke(v_disc.val, [
        v_scanning,
        @bridge.value("dark"),
        @bridge.value(-@bridge.number(@bridge.value(0.96))),
        @bridge.value(0.655),
        v_rail_z,
        @bridge.value(0.091),
        @bridge.value(0.12),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_slide,
        @bridge.value("rail"),
        @bridge.value(0),
        @bridge.value(0.655),
        v_rail_z,
        @bridge.value(0.062),
        @bridge.value(0.106),
        @bridge.value("x"),
      ])
      |> ignore
      for
        item_52876 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.046))),
            @bridge.value(0.046),
          ]),
        ) {
        let v_x : @bridge.V = item_52876
        @bridge.invoke(v_disc.val, [
          v_slide,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.648),
          @bridge.add(v_rail_z, @bridge.value(0.094)),
          @bridge.value(0.023),
          @bridge.value(0.51),
        ])
        |> ignore
      }
      let v_arm : @bridge.V = @bridge.invoke(v_group.val, [
        v_slide,
        @bridge.value("Slit height carriage"),
      ])
      for
        item_53011 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.046))),
            @bridge.value(0.046),
          ]),
        ) {
        let v_x : @bridge.V = item_53011
        @bridge.invoke(v_disc.val, [
          v_arm,
          @bridge.value("frame"),
          v_x,
          @bridge.value(0.562),
          @bridge.add(v_rail_z, @bridge.value(0.094)),
          @bridge.value(0.043),
          @bridge.value(0.093),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_arm,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0.558),
        @bridge.value(
          @bridge.number(@bridge.add(v_rail_z, @bridge.value(0.68))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.126),
        @bridge.value(0.093),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1.36)) - @bridge.number(v_rail_z),
            ),
          ) -
          @bridge.number(@bridge.value(0.68)),
        ),
      ])
      |> ignore
      let v_neck : @bridge.V = @bridge.invoke(v_group.val, [
        v_arm,
        @bridge.value("Sectioned slit outlet"),
        @bridge.value(0),
        @bridge.value(0.467),
        @bridge.value(0),
      ])
      @bridge.invoke(v_box.val, [
        v_neck,
        v_color,
        @bridge.value(0),
        @bridge.value(0.06),
        @bridge.value(0),
        @bridge.value(0.087),
        @bridge.value(0.105),
        @bridge.value(1.24),
      ])
      |> ignore
      for
        item_53266 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.034))),
            @bridge.value(0.034),
          ]),
        ) {
        let v_x : @bridge.V = item_53266
        @bridge.invoke(v_box.val, [
          v_neck,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.026),
          @bridge.value(0.038),
          @bridge.value(1.24),
        ])
        |> ignore
      }
      @bridge.invoke(v_pipe.val, [
        v_arm,
        v_color,
        @bridge.value(0.026),
        @bridge.list([
          @bridge.list([@bridge.value(0), @bridge.value(0.55), v_rail_z]),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0.7),
            @bridge.add(v_rail_z, @bridge.value(0.14)),
          ]),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0.7),
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
          ]),
          @bridge.list([@bridge.value(0), @bridge.value(0.63), @bridge.value(0)]),
          @bridge.list([@bridge.value(0), @bridge.value(0.51), @bridge.value(0)]),
        ]),
      ])
      |> ignore
      let v_curtain : @bridge.V = @bridge.invoke(v_box.val, [
        v_slide,
        v_color,
        @bridge.value(0),
        @bridge.value(0.39),
        @bridge.value(0),
        @bridge.value(0.013),
        @bridge.value(1),
        @bridge.value(1),
      ])
      @bridge.put(
        v_curtain,
        "name",
        @bridge.add(v_name, @bridge.value(" curtain")),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_curtain, "userData"),
        "moving",
        @bridge.value(true),
      )
      |> ignore
      return @bridge.object([
        ("slide", v_slide),
        ("arm", v_arm),
        ("neck", v_neck),
        ("curtain", v_curtain),
        ("screw", v_screw),
      ])
    })
    let v_developer : @bridge.V = @bridge.invoke(v_nozzle, [
      @bridge.value("Developer slit carriage"),
      @bridge.value("violet"),
      @bridge.value(-@bridge.number(@bridge.value(0.73))),
    ])
    let v_rinse : @bridge.V = @bridge.invoke(v_nozzle, [
      @bridge.value("Rinse slit carriage"),
      @bridge.value("water"),
      @bridge.value(-@bridge.number(@bridge.value(0.95))),
    ])
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_rinse, "neck"),
        "rotation",
      ),
      "z",
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
    )
    |> ignore
    let v_developing : @bridge.V = @bridge.invoke(v_liquid_band.val, [
      @equipment_support.required(v_develop, "base"),
      @bridge.value("Developer puddle"),
      @bridge.value("resist"),
      v_radius,
      @bridge.add(v_surface, @bridge.value(0.009)),
    ])
    let v_rinsing : @bridge.V = @bridge.invoke(v_liquid_band.val, [
      @equipment_support.required(v_develop, "base"),
      @bridge.value("Rinsed area"),
      @bridge.value("water"),
      v_radius,
      @bridge.add(v_surface, @bridge.value(0.013)),
    ])
    v_curtain.val = @bridge.value((
      arg_0 : @bridge.V,
      v_at : @bridge.V,
      v_t : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      let group_54041 : @bridge.V = arg_0
      let v_curtain : @bridge.V = @equipment_support.required(
        group_54041, "curtain",
      )
      let v_reverse : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value(0)
      })
      let v_half_width : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "sqrt",
        [
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_radius) * @bridge.number(v_radius),
                ),
              ) -
              @bridge.number(
                @bridge.value(@bridge.number(v_at) * @bridge.number(v_at)),
              ),
            ),
          ]),
        ],
      )
      @bridge.put(
        v_curtain,
        "visible",
        @bridge.and_then(v_t, () => {
          @bridge.value(
            @bridge.compare(v_half_width, @bridge.value(0.009), ">"),
          )
        }),
      )
      |> ignore
      @bridge.call(@equipment_support.required(v_curtain, "position"), "set", [
        @bridge.value(
          @bridge.number(v_reverse) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_surface, @bridge.value(0.45))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.put(
        @equipment_support.required(v_curtain, "rotation"),
        "z",
        if @bridge.truth(v_reverse) {
          @bridge.value(-@bridge.number(@bridge.value(0.4)))
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.call(@equipment_support.required(v_curtain, "scale"), "set", [
        @bridge.value(0.012),
        @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.value(
            @bridge.number(@bridge.value(0.45)) - @bridge.number(v_surface),
          ),
          v_reverse,
        ]),
        @bridge.value(
          @bridge.number(v_half_width) * @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
      @bridge.missing
    })
    let v_pattern : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_develop, "rotor"),
      @bridge.value("Developed test pattern"),
      @bridge.value(0),
      @bridge.value(0.324),
      @bridge.value(0),
    ])
    {
      let mut v_row : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(2)),
      )
      let mut first_54441 = true
      while true {
        if first_54441 {
          first_54441 = false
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
            @bridge.value(@bridge.compare(v_row, @bridge.value(2), "<=")),
          ) {
          break
        }
        let mut v_col : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(2)),
        )
        let mut first_54471 = true
        while true {
          if first_54471 {
            first_54471 = false
          } else {
            ({
              let prior = v_col
              ({
                v_col = @bridge.add(v_col, @bridge.value(1))
                v_col
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_col, @bridge.value(2), "<=")),
            ) {
            break
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [v_row, v_col]),
                  @bridge.value(2.8),
                  "<",
                ),
              ),
            ) {
            @bridge.invoke(v_box.val, [
              v_pattern,
              @bridge.value("violet"),
              @bridge.value(
                @bridge.number(v_col) * @bridge.number(@bridge.value(0.16)),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.16)),
              ),
              @bridge.value(0.095),
              @bridge.value(0.007),
              @bridge.value(0.08),
            ])
            |> ignore
          }
        }
      }
    }
    return @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
      let v_dev_x : @bridge.V = @bridge.invoke(v_lerp.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0.64),
        @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.13),
          @bridge.value(0.4),
        ]),
      ])
      let v_rinse_x : @bridge.V = @bridge.invoke(v_lerp.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0.64),
        @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.56),
          @bridge.value(0.82),
        ]),
      ])
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_developer, "slide"),
          "position",
        ),
        "x",
        @bridge.add(
          v_dev_x,
          @bridge.value(
            @bridge.number(@bridge.value(0.17)) *
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.405),
                @bridge.value(0.44),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_developer, "arm"),
          "position",
        ),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.14)) *
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.06),
                    @bridge.value(0.13),
                  ]),
                ),
              ),
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.4),
                @bridge.value(0.45),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_rinse, "slide"),
          "position",
        ),
        "x",
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), "<")),
          ) {
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.79),
            @bridge.value(-@bridge.number(@bridge.value(0.64))),
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.44),
              @bridge.value(0.51),
            ]),
          ])
        } else {
          v_rinse_x
        },
      )
      |> ignore
      for item_55003 in @bridge.entries(@bridge.list([v_developer, v_rinse])) {
        let group_55014 : @bridge.V = item_55003
        let v_slide : @bridge.V = @equipment_support.required(
          group_55014, "slide",
        )
        let v_screw : @bridge.V = @equipment_support.required(
          group_55014, "screw",
        )
        @bridge.put(
          @equipment_support.required(v_screw, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v__t_a_u.val) *
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_slide, "position"),
                    "x",
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(0.225)),
          ),
        )
        |> ignore
      }
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_rinse, "arm"),
          "position",
        ),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.31)) *
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.51),
                    @bridge.value(0.56),
                  ]),
                ),
              ),
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.82),
                @bridge.value(0.87),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.invoke(v_curtain.val, [
        v_developer,
        v_dev_x,
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.13), ">"))
          }),
          () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.4), "<")),
        ),
      ])
      |> ignore
      @bridge.invoke(v_curtain.val, [
        v_rinse,
        @bridge.value(
          @bridge.number(v_rinse_x) - @bridge.number(@bridge.value(0.053)),
        ),
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), ">"))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.82), "<"))
          },
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.053))),
      ])
      |> ignore
      @bridge.invoke(v_developing, [
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(-@bridge.number(v_radius)),
          @bridge.value(
            @bridge.number(v_rinse_x) - @bridge.number(@bridge.value(0.053)),
          ),
        ]),
        @bridge.call(@bridge.global("Math"), "min", [v_radius, v_dev_x]),
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.82), "<"))
        }),
      ])
      |> ignore
      @bridge.invoke(v_rinsing, [
        @bridge.value(-@bridge.number(v_radius)),
        @bridge.call(@bridge.global("Math"), "min", [
          v_radius,
          @bridge.value(
            @bridge.number(v_rinse_x) - @bridge.number(@bridge.value(0.053)),
          ),
        ]),
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), ">="))
          }),
          () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.9), "<")),
        ),
      ])
      |> ignore
      @bridge.put(
        @equipment_support.required(v_develop, "coating"),
        "visible",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_active)), () => {
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), "<"))
        }),
      )
      |> ignore
      @bridge.put(
        v_pattern,
        "visible",
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), ">="))
        }),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_develop, "rotor"),
          "rotation",
        ),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(1.3)),
            ),
          ) *
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.87),
              @bridge.value(1),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_track_cover.val = @bridge.value((
    v_shell : @bridge.V,
    v_frame : @bridge.V,
    v_top : @bridge.V,
  ) => {
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0.22),
        @bridge.value(1),
      ]),
    )
    |> ignore
    let v_low_roof : @bridge.V = @bridge.value(2.92)
    let v_front : @bridge.V = @bridge.value(1.76)
    for
      item_55801 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(3.32))),
            v_low_roof,
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.51))),
            v_top,
          ]),
          @bridge.list([@bridge.value(3.32), v_top]),
        ]),
      ) {
      let group_55812 : @bridge.V = item_55801
      let v_x : @bridge.V = @equipment_support.required(group_55812, "0")
      let v_height : @bridge.V = @equipment_support.required(group_55812, "1")
      @bridge.invoke(v_box.val, [
        v_frame,
        @bridge.value("frame"),
        v_x,
        @bridge.add(
          @bridge.value(
            @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(0.14),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.7))),
        @bridge.value(0.115),
        @bridge.value(
          @bridge.number(v_height) - @bridge.number(@bridge.value(0.3)),
        ),
        @bridge.value(0.115),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("panel"),
      @bridge.value(-@bridge.number(@bridge.value(2.43))),
      @bridge.add(
        @bridge.value(
          @bridge.number(v_low_roof) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.14),
      ),
      @bridge.value(-@bridge.number(@bridge.value(1.72))),
      @bridge.value(1.86),
      @bridge.value(
        @bridge.number(v_low_roof) - @bridge.number(@bridge.value(0.3)),
      ),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("panel"),
      @bridge.value(0.94),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.14),
      ),
      @bridge.value(-@bridge.number(@bridge.value(1.72))),
      @bridge.value(4.86),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.3))),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_loader : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("LITHIUS-style stepped loader housing"),
    ])
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(2.45))),
      v_low_roof,
      @bridge.value(0.03),
      @bridge.value(1.93),
      @bridge.value(0.11),
      @bridge.value(3.55),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(3.38))),
      @bridge.value(1.6),
      @bridge.value(0),
      @bridge.value(0.1),
      @bridge.value(2.58),
      @bridge.value(3.53),
    ])
    |> ignore
    for
      item_56449 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(0.76),
        ]),
      ) {
      let v_z : @bridge.V = item_56449
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("black"),
        @bridge.value(-@bridge.number(@bridge.value(3.44))),
        @bridge.value(1.54),
        v_z,
        @bridge.value(0.028),
        @bridge.value(1.02),
        @bridge.value(1.37),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("gasket"),
        @bridge.value(-@bridge.number(@bridge.value(3.46))),
        @bridge.value(1.54),
        v_z,
        @bridge.value(0.014),
        @bridge.value(0.91),
        @bridge.value(1.27),
      ])
      |> ignore
    }
    for
      item_56606 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.98))),
          @bridge.value(-@bridge.number(@bridge.value(2.3))),
        ]),
      ) {
      let v_x : @bridge.V = item_56606
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("light"),
        v_x,
        @bridge.value(1.81),
        v_front,
        @bridge.value(0.655),
        @bridge.value(2.11),
        @bridge.value(0.09),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("light"),
        v_x,
        @bridge.value(0.55),
        v_front,
        @bridge.value(0.655),
        @bridge.value(0.38),
        @bridge.value(0.09),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(1.742))),
      @bridge.value(1.6),
      v_front,
      @bridge.value(0.427),
      @bridge.value(2.54),
      @bridge.value(0.09),
    ])
    |> ignore
    {
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_56824 = true
      while true {
        if first_56824 {
          first_56824 = false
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
            @bridge.value(@bridge.compare(v_row, @bridge.value(6), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_loader,
          @bridge.value("black"),
          @bridge.value(-@bridge.number(@bridge.value(1.74))),
          @bridge.value(
            @bridge.number(@bridge.value(2.68)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.275)) * @bridge.number(v_row),
              ),
            ),
          ),
          @bridge.value(1.816),
          @bridge.value(0.32),
          @bridge.value(0.15),
          @bridge.value(0.023),
        ])
        |> ignore
      }
    }
    let v_housing : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Raised process enclosure"),
    ])
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("light"),
      @bridge.value(0.93),
      @bridge.add(v_top, @bridge.value(0.035)),
      @bridge.value(0),
      @bridge.value(4.91),
      @bridge.value(0.12),
      @bridge.value(3.58),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(1.51))),
      @bridge.value(
        @bridge.number(@bridge.add(v_top, v_low_roof)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0),
      @bridge.value(0.09),
      @bridge.value(@bridge.number(v_top) - @bridge.number(v_low_roof)),
      @bridge.value(3.54),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("light"),
      @bridge.value(3.36),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.13),
      ),
      @bridge.value(0),
      @bridge.value(0.1),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.26))),
      @bridge.value(3.52),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("light"),
      @bridge.value(0.92),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.23))),
      v_front,
      @bridge.value(4.86),
      @bridge.value(0.47),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("light"),
      @bridge.value(0.92),
      @bridge.value(0.54),
      v_front,
      @bridge.value(4.86),
      @bridge.value(0.42),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_service : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Twin six-tier process service doors"),
    ])
    @bridge.invoke(v_box.val, [
      v_service,
      @bridge.value("black"),
      @bridge.value(1.25),
      @bridge.value(1.875),
      v_front,
      @bridge.value(2.34),
      @bridge.value(2.27),
      @bridge.value(0.083),
    ])
    |> ignore
    for
      item_57474 in @bridge.entries(
        @bridge.list([@bridge.value(0.68), @bridge.value(1.82)]),
      ) {
      let v_x : @bridge.V = item_57474
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_57509 = true
      while true {
        if first_57509 {
          first_57509 = false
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
            @bridge.value(@bridge.compare(v_row, @bridge.value(6), "<")),
          ) {
          break
        }
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(2.79)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.365)) * @bridge.number(v_row),
            ),
          ),
        )
        @bridge.invoke(v_box.val, [
          v_service,
          @bridge.value("gasket"),
          v_x,
          v_y,
          @bridge.value(1.807),
          @bridge.value(1.074),
          @bridge.value(0.215),
          @bridge.value(0.036),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_service,
          @bridge.value("black"),
          @bridge.value(
            @bridge.number(v_x) - @bridge.number(@bridge.value(0.475)),
          ),
          v_y,
          @bridge.value(1.835),
          @bridge.value(0.093),
          @bridge.value(0.193),
          @bridge.value(0.014),
        ])
        |> ignore
        for
          item_57715 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.068))),
              @bridge.value(-@bridge.number(@bridge.value(0.023))),
              @bridge.value(0.023),
              @bridge.value(0.068),
            ]),
          ) {
          let v_offset : @bridge.V = item_57715
          @bridge.invoke(v_box.val, [
            v_service,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_x) - @bridge.number(@bridge.value(0.475)),
            ),
            @bridge.add(v_y, v_offset),
            @bridge.value(1.848),
            @bridge.value(0.029),
            @bridge.value(0.013),
            @bridge.value(0.012),
          ])
          |> ignore
        }
      }
    }
    let v_console : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Operator console and end access panels"),
    ])
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(0.716))),
      @bridge.value(1.875),
      v_front,
      @bridge.value(1.59),
      @bridge.value(2.27),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("black"),
      @bridge.value(-@bridge.number(@bridge.value(0.75))),
      @bridge.value(1.4),
      @bridge.value(1.825),
      @bridge.value(0.55),
      @bridge.value(0.46),
      @bridge.value(0.048),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("gasket"),
      @bridge.value(-@bridge.number(@bridge.value(0.75))),
      @bridge.value(1.4),
      @bridge.value(1.853),
      @bridge.value(0.47),
      @bridge.value(0.38),
      @bridge.value(0.012),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_console,
      @bridge.value("gold"),
      @bridge.value(-@bridge.number(@bridge.value(0.55))),
      @bridge.value(1.79),
      @bridge.value(1.823),
      @bridge.value(0.113),
      @bridge.value(0.039),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_console,
      @bridge.value("stop"),
      @bridge.value(-@bridge.number(@bridge.value(0.55))),
      @bridge.value(1.79),
      @bridge.value(1.848),
      @bridge.value(0.07),
      @bridge.value(0.032),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("black"),
      @bridge.value(-@bridge.number(@bridge.value(0.751))),
      @bridge.value(1.94),
      @bridge.value(1.817),
      @bridge.value(0.38),
      @bridge.value(0.061),
      @bridge.value(0.018),
    ])
    |> ignore
    for
      item_58297 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.006))),
          @bridge.value(-@bridge.number(@bridge.value(0.92))),
          @bridge.value(-@bridge.number(@bridge.value(0.651))),
        ]),
      ) {
      let v_x : @bridge.V = item_58297
      @bridge.invoke(v_box.val, [
        v_console,
        @bridge.value("gasket"),
        v_x,
        @bridge.value(1.691),
        @bridge.value(1.825),
        @bridge.value(0.046),
        @bridge.value(0.034),
        @bridge.value(0.021),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("light"),
      @bridge.value(2.91),
      @bridge.value(1.875),
      v_front,
      @bridge.value(0.95),
      @bridge.value(2.27),
      @bridge.value(0.09),
    ])
    |> ignore
    {
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_58450 = true
      while true {
        if first_58450 {
          first_58450 = false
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
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(2.75)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.34)) * @bridge.number(v_row),
            ),
          ),
        )
        @bridge.invoke(v_box.val, [
          v_console,
          @bridge.value("black"),
          @bridge.value(2.91),
          v_y,
          @bridge.value(1.819),
          @bridge.value(0.61),
          @bridge.value(0.228),
          @bridge.value(0.026),
        ])
        |> ignore
        for
          item_58582 in @bridge.entries(
            @bridge.list([
              @bridge.value(2.72),
              @bridge.value(2.91),
              @bridge.value(3.1),
            ]),
          ) {
          let v_x : @bridge.V = item_58582
          @bridge.invoke(v_box.val, [
            v_console,
            @bridge.value("panel"),
            v_x,
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(0.039)),
            ),
            @bridge.value(1.835),
            @bridge.value(0.15),
            @bridge.value(0.106),
            @bridge.value(0.014),
          ])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_build_track.val = @bridge.value(() => {
    let v_fork : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_saddle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fork_drive : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_follow_fork : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cooling : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_exposure : Ref[@bridge.V] = Ref(@bridge.missing)
    v_follow_fork.val = @bridge.value(() => {
      let v_endpoint : @bridge.V = @bridge.add(
        @equipment_support.required(
          @equipment_support.required(v_fork.val, "position"),
          "z",
        ),
        @bridge.value(0.13),
      )
      @bridge.put(
        @equipment_support.required(v_saddle.val, "position"),
        "y",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_fork.val, "position"),
              "y",
            ),
          ) -
          @bridge.number(@bridge.value(0.01)),
        ),
      )
      |> ignore
      @bridge.call(
        @equipment_support.required(v_fork_drive.val, "position"),
        "set",
        [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_fork.val, "position"),
                "y",
              ),
            ) -
            @bridge.number(@bridge.value(0.045)),
          ),
          @bridge.value(
            @bridge.number(@bridge.add(v_endpoint, @bridge.value(0.14))) /
            @bridge.number(@bridge.value(2)),
          ),
        ],
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_fork_drive.val, "scale"),
        "z",
        @bridge.add(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.value(
              @bridge.number(v_endpoint) - @bridge.number(@bridge.value(0.14)),
            ),
          ]),
          @bridge.value(0.1),
        ),
      )
      |> ignore
      @bridge.missing
    })
    let v_rig : @bridge.V = @bridge.invoke(v_mechanical_rig.val, [
      @bridge.value("CT-08 Coat and develop track"),
      @bridge.value(3.45),
      v_track_cover.val,
    ])
    let group_58810 : @bridge.V = v_rig
    let v_root : @bridge.V = @equipment_support.required(group_58810, "root")
    let v_guideway : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Transfer guideway"),
    ])
    let v_rail_unit : @bridge.V = @bridge.value(0.0039)
    let v_rail_base : @bridge.V = @bridge.value(0.631)
    for
      item_58931 in @bridge.entries(
        @bridge.list([@bridge.value(0.58), @bridge.value(0.91)]),
      ) {
      let v_z : @bridge.V = item_58931
      @bridge.invoke(v_box.val, [
        v_guideway,
        @bridge.value("dark"),
        @bridge.value(0),
        @bridge.value(0.56),
        v_z,
        @bridge.value(6.53),
        @bridge.value(0.17),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_guideway,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.add(
          v_rail_base,
          @bridge.value(
            @bridge.number(@bridge.value(6.25)) * @bridge.number(v_rail_unit),
          ),
        ),
        v_z,
        @bridge.value(6.48),
        @bridge.value(
          @bridge.number(@bridge.value(12.5)) * @bridge.number(v_rail_unit),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(15)) * @bridge.number(v_rail_unit),
        ),
      ])
      |> ignore
    }
    for
      item_59113 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.65))),
          @bridge.value(-@bridge.number(@bridge.value(1.53))),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(0.67),
          @bridge.value(1.77),
          @bridge.value(2.88),
        ]),
      ) {
      let v_x : @bridge.V = item_59113
      @bridge.invoke(v_box.val, [
        v_root,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.46),
        @bridge.value(0.745),
        @bridge.value(0.11),
        @bridge.value(0.34),
        @bridge.value(0.57),
      ])
      |> ignore
    }
    let v_shuttle : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Horizontal transfer carriage"),
      @bridge.value(-@bridge.number(@bridge.value(2.58))),
      @bridge.value(0.71),
      @bridge.value(0.76),
    ])
    for
      item_59309 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0.15),
        ]),
      ) {
      let v_z : @bridge.V = item_59309
      for
        item_59343 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.19))),
            @bridge.value(0.19),
          ]),
        ) {
        let v_x : @bridge.V = item_59343
        @bridge.put(
          @equipment_support.required(
            @bridge.invoke(v_rail_slider.val, [
              v_shuttle,
              @bridge.value("Track rail shoe"),
              v_x,
              @bridge.value(
                @bridge.number(v_rail_base) -
                @bridge.number(@bridge.value(0.71)),
              ),
              v_z,
              v_rail_unit,
            ]),
            "rotation",
          ),
          "y",
          @bridge.value(
            @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_shuttle,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.096),
      @bridge.value(0),
      @bridge.value(0.68),
      @bridge.value(0.163),
      @bridge.value(0.63),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_shuttle,
      @bridge.value(0),
      @bridge.value(0.196),
      @bridge.value(0),
      @bridge.value(0.51),
      @bridge.value(0.45),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shuttle,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.86),
      @bridge.value(0.28),
      @bridge.value(0.29),
      @bridge.value(1.41),
      @bridge.value(0.14),
    ])
    |> ignore
    for
      item_59624 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.102))),
          @bridge.value(0.102),
        ]),
      ) {
      let v_x : @bridge.V = item_59624
      @bridge.invoke(v_box.val, [
        v_shuttle,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.855),
        @bridge.value(0.193),
        @bridge.value(0.042),
        @bridge.value(1.4),
        @bridge.value(0.04),
      ])
      |> ignore
    }
    v_fork.val = @bridge.invoke(v_group.val, [
      v_shuttle,
      @bridge.value("Vertical fork"),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(-@bridge.number(@bridge.value(0.13))),
    ])
    v_saddle.val = @bridge.invoke(v_group.val, [
      v_shuttle,
      @bridge.value("Track vertical runner"),
    ])
    @bridge.invoke(v_box.val, [
      v_saddle.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.144),
      @bridge.value(0.289),
      @bridge.value(0.219),
      @bridge.value(0.081),
    ])
    |> ignore
    for
      item_59952 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.102))),
          @bridge.value(0.102),
        ]),
      ) {
      let v_x : @bridge.V = item_59952
      @bridge.invoke(v_box.val, [
        v_saddle.val,
        @bridge.value("rail"),
        v_x,
        @bridge.value(0),
        @bridge.value(0.172),
        @bridge.value(0.057),
        @bridge.value(0.179),
        @bridge.value(0.031),
      ])
      |> ignore
    }
    v_fork_drive.val = @bridge.invoke(v_group.val, [
      v_shuttle,
      @bridge.value("Track fork extension guides"),
    ])
    for
      item_60094 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.194))),
          @bridge.value(0.194),
        ]),
      ) {
      let v_x : @bridge.V = item_60094
      @bridge.invoke(v_box.val, [
        v_fork_drive.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.057),
        @bridge.value(0.043),
        @bridge.value(1),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fork.val,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.03),
      @bridge.value(0.64),
      @bridge.value(0.09),
      @bridge.value(0.23),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fork.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.023))),
      @bridge.value(0.15),
      @bridge.value(0.21),
      @bridge.value(0.042),
      @bridge.value(0.49),
    ])
    |> ignore
    for
      item_60506 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.24))),
          @bridge.value(0.24),
        ]),
      ) {
      let v_x : @bridge.V = item_60506
      @bridge.invoke(v_box.val, [
        v_fork.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.045),
        @bridge.value(-@bridge.number(@bridge.value(0.4))),
        @bridge.value(0.12),
        @bridge.value(0.05),
        @bridge.value(0.54),
      ])
      |> ignore
    }
    let v_transfer_wafer : @bridge.V = @bridge.invoke(v_group.val, [
      v_fork.val,
      @bridge.value("Transferred wafer"),
      @bridge.value(0),
      @bridge.value(0.045),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
    ])
    @bridge.invoke(v_wafer.val, [
      v_transfer_wafer,
      @bridge.value(0.053),
      @bridge.value(0.53),
    ])
    |> ignore
    let v_tracked_wafer : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Track wafer through all stations"),
    ])
    @bridge.invoke(v_wafer.val, [
      v_tracked_wafer,
      @bridge.value(0),
      @bridge.value(0.53),
    ])
    |> ignore
    @bridge.put(v_tracked_wafer, "visible", @bridge.value(false)) |> ignore
    let v_cassette : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Load cassette"),
      @bridge.value(-@bridge.number(@bridge.value(2.57))),
      @bridge.value(1.05),
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
    ])
    @bridge.invoke(v_module_frame.val, [
      v_cassette,
      @bridge.value(1.33),
      @bridge.value(1.34),
    ])
    |> ignore
    {
      let mut v_level : @bridge.V = @bridge.value(0)
      let mut first_60932 = true
      while true {
        if first_60932 {
          first_60932 = false
        } else {
          ({
            let prior = v_level
            ({
              v_level = @bridge.add(v_level, @bridge.value(1))
              v_level
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_level, @bridge.value(6), "<")),
          ) {
          break
        }
        for
          item_60978 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.48))),
              @bridge.value(0.48),
            ]),
          ) {
          let v_x : @bridge.V = item_60978
          @bridge.invoke(v_box.val, [
            v_cassette,
            @bridge.value("teal"),
            v_x,
            @bridge.add(
              @bridge.value(0.29),
              @bridge.value(
                @bridge.number(@bridge.value(0.15)) * @bridge.number(v_level),
              ),
            ),
            @bridge.value(0),
            @bridge.value(0.14),
            @bridge.value(0.055),
            @bridge.value(1.02),
          ])
          |> ignore
        }
      }
    }
    @bridge.invoke(v_box.val, [
      v_cassette,
      @bridge.value("panel"),
      @bridge.value(0),
      @bridge.value(1.2),
      @bridge.value(-@bridge.number(@bridge.value(0.1))),
      @bridge.value(1.2),
      @bridge.value(0.1),
      @bridge.value(1.21),
    ])
    |> ignore
    let v_transfer_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("横向搬送与升降叉"),
      @bridge.value(
        "四只滑块沿双轨运行。立柱滑座升降，托叉独立伸出，把同一片晶圆送到各站。",
      ),
      @bridge.list([
        @bridge.value(0.19),
        @bridge.value(1.67),
        @bridge.value(0.21),
      ]),
      @bridge.value((
        _v__phase : @bridge.V,
        _v__operating : @bridge.V,
        _v__selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        @bridge.put(v_transfer_wafer, "visible", @bridge.value(true)) |> ignore
        @bridge.call(
          @equipment_support.required(v_shuttle, "position"),
          "set",
          [
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(2.58))),
              @bridge.value(
                @bridge.number(@bridge.value(0.26)) * @bridge.number(v_exploded),
              ),
            ),
            @bridge.add(
              @bridge.value(0.71),
              @bridge.value(
                @bridge.number(@bridge.value(0.34)) * @bridge.number(v_exploded),
              ),
            ),
            @bridge.value(0.76),
          ],
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_fork.val, "position"),
          "set",
          [
            @bridge.value(0),
            @bridge.add(
              @bridge.value(0.42),
              @bridge.value(
                @bridge.number(@bridge.value(0.22)) * @bridge.number(v_exploded),
              ),
            ),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.13))),
              @bridge.value(
                @bridge.number(@bridge.value(0.49)) * @bridge.number(v_exploded),
              ),
            ),
          ],
        )
        |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.41),
        @bridge.value(3.85),
        @bridge.value(9.53),
      ]),
    ])
    @bridge.invoke(v_transfer_assembly, [
      v_guideway,
      @bridge.value(0),
      @bridge.value(0.08),
      @bridge.value(0.43),
    ])
    |> ignore
    @bridge.invoke(v_transfer_assembly, [
      v_transfer_wafer,
      @bridge.value(0),
      @bridge.value(0.43),
      @bridge.value(0.19),
    ])
    |> ignore
    let v_coat : @bridge.V = @bridge.invoke(v_track_spin.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(-@bridge.number(@bridge.value(0.52))),
      @bridge.value("violet"),
      @bridge.value("Spin coater"),
      @bridge.value(true),
    ])
    let v_coat_shelf : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Upper coat shelf"),
    ])
    @bridge.invoke(v_box.val, [
      v_coat_shelf,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(1.88),
      @bridge.value(-@bridge.number(@bridge.value(0.63))),
      @bridge.value(1.72),
      @bridge.value(0.11),
      @bridge.value(1.48),
    ])
    |> ignore
    let v_upper_coat : @bridge.V = @bridge.invoke(v_track_spin.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value("violet"),
      @bridge.value("Upper coat chamber"),
    ])
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_upper_coat, "base"),
        "position",
      ),
      "y",
      @bridge.value(2.11),
    )
    |> ignore
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_upper_coat, "base"),
        "scale",
      ),
      "setScalar",
      [@bridge.value(0.85)],
    )
    |> ignore
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_upper_coat, "coating"),
        "scale",
      ),
      "set",
      [@bridge.value(0.78), @bridge.value(0.012), @bridge.value(0.78)],
    )
    |> ignore
    let v_run_coat : @bridge.V = @bridge.invoke(v_coat_recovery.val, [v_coat])
    let v_coat_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("旋涂杯与气液分路"),
      @bridge.value(
        "喷嘴先对准片心。旋转后，残胶沿导流环进入集液槽，排气则从另一条管路离开。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.96))),
        @bridge.value(1.17),
        @bridge.value(-@bridge.number(@bridge.value(0.37))),
      ]),
      @bridge.value((v_phase : @bridge.V, v_operating : @bridge.V) => {
        @bridge.put(
          v_coat_shelf,
          "visible",
          @bridge.put(
            @equipment_support.required(v_upper_coat, "base"),
            "visible",
            @bridge.value(!@bridge.truth(v_operating)),
          ),
        )
        |> ignore
        @bridge.invoke(v_run_coat, [v_phase, v_operating]) |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.value(1.12))),
        @bridge.value(1.4),
        @bridge.value(3.7),
      ]),
    ])
    @bridge.invoke(v_coat_assembly, [
      @equipment_support.required(v_coat, "bowl"),
      @bridge.value(0),
      @bridge.value(0.69),
      @bridge.value(0.26),
    ])
    |> ignore
    @bridge.invoke(v_coat_assembly, [
      @equipment_support.required(v_upper_coat, "base"),
      @bridge.value(-@bridge.number(@bridge.value(0.17))),
      @bridge.value(0.46),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
    ])
    |> ignore
    let v_bake : @bridge.V = @bridge.invoke(v_bake_station.val, [
      v_root,
      @bridge.value(0.81),
      @bridge.value(1.03),
      @bridge.value(-@bridge.number(@bridge.value(0.5))),
    ])
    let v_upper_bake : @bridge.V = @bridge.invoke(v_bake_station.val, [
      v_root,
      @bridge.value(0.81),
      @bridge.value(2.31),
      @bridge.value(-@bridge.number(@bridge.value(0.5))),
      @bridge.value(0.79),
    ])
    @bridge.put(
      @equipment_support.required(v_bake, "base"),
      "name",
      @bridge.value("Lower track hotplate module"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_upper_bake, "base"),
      "name",
      @bridge.value("Upper track hotplate module"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_bake, "sample"),
      "name",
      @bridge.value("Tracked bake wafer"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_upper_bake, "sample"),
      "visible",
      @bridge.value(false),
    )
    |> ignore
    let v_survey : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_bake, "sample"),
      @bridge.value("Hotplate survey wafer"),
    ])
    let v_lid_face : @bridge.V = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(v_bake, "lid"),
        "children",
      ),
      @bridge.text(@bridge.value(0)),
    )
    @bridge.put(
      v_lid_face,
      "material",
      @bridge.call(
        @equipment_support.required(v_lid_face, "material"),
        "clone",
        [],
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_lid_face, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_lid_face, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    let v_thermal_points : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
        @bridge.list([@bridge.value(0.34), @bridge.value(0)]),
        @bridge.list([@bridge.value(0), @bridge.value(0.34)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_62949 : @bridge.V = arg_0
          let v_x : @bridge.V = @equipment_support.required(group_62949, "0")
          let v_z : @bridge.V = @equipment_support.required(group_62949, "1")
          if @bridge.truth(v_index) {
            @bridge.invoke(v_pipe.val, [
              v_survey,
              @bridge.value("copper"),
              @bridge.value(0.008),
              @bridge.list([
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(0.023),
                  @bridge.value(0),
                ]),
                @bridge.list([v_x, @bridge.value(0.023), v_z]),
              ]),
            ])
            |> ignore
          }
          let v_sensor : @bridge.V = @bridge.invoke(v_disc.val, [
            v_survey,
            @bridge.value("steel"),
            v_x,
            @bridge.value(0.028),
            v_z,
            @bridge.value(0.084),
            @bridge.value(0.024),
          ])
          @bridge.put(
            v_sensor,
            "name",
            @bridge.value(
              "Hotplate survey point " +
              @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            v_sensor,
            "material",
            @bridge.call(
              @equipment_support.required(v_paint.val, "steel"),
              "clone",
              [],
            ),
          )
          |> ignore
          return v_sensor
        }),
      ],
    )
    let v_cold : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_paint.val, "teal"),
      "color",
    )
    let v_warm : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_paint.val, "amber"),
      "color",
    )
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("frame"),
      @bridge.value(0.81),
      @bridge.value(1.99),
      @bridge.value(-@bridge.number(@bridge.value(0.6))),
      @bridge.value(1.53),
      @bridge.value(0.15),
      @bridge.value(1.42),
    ])
    |> ignore
    let v_upper_bake_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("热板、顶针与交接叉"),
      @bridge.value(
        "托叉把晶圆送入，三根顶针接住同一片晶圆。托叉退出后才落片合盖，开盖后原路取回。",
      ),
      @bridge.list([
        @bridge.value(0.81),
        @bridge.value(1.36),
        @bridge.value(-@bridge.number(@bridge.value(0.23))),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        _v__selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        let v_load : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.03),
              @bridge.value(0.14),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.24),
              @bridge.value(0.32),
            ]),
          ),
        )
        let v_pick : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.82),
              @bridge.value(0.88),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.94),
              @bridge.value(1),
            ]),
          ),
        )
        let v_extended : @bridge.V = @bridge.add(v_load, v_pick)
        let v_rise : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.15),
                    @bridge.value(0.23),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.33),
                    @bridge.value(0.41),
                  ]),
                ),
              ),
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.75),
                @bridge.value(0.81),
              ]),
            ),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.89),
              @bridge.value(0.93),
            ]),
          ),
        )
        let v_closed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.43),
              @bridge.value(0.52),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.65),
              @bridge.value(0.74),
            ]),
          ),
        )
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_bake, "lift"),
            "position",
          ),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(0.187),
                @bridge.value(
                  @bridge.number(@bridge.value(0.24)) * @bridge.number(v_rise),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.15)) * @bridge.number(v_exploded),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_bake, "lid"),
            "position",
          ),
          "y",
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(0.66)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.378)) *
                  @bridge.number(v_closed),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) * @bridge.number(v_exploded),
            ),
          ),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(
            @equipment_support.required(v_bake, "sample"),
            "position",
          ),
          "set",
          [
            @bridge.value(0),
            @bridge.add(
              @bridge.call(@bridge.global("Math"), "max", [
                @equipment_support.required(v_bake, "plateY"),
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(v_bake, "lift"),
                    "position",
                  ),
                  "y",
                ),
              ]),
              @bridge.value(0.016),
            ),
            @bridge.value(0),
          ],
        )
        |> ignore
        @bridge.put(
          v_survey,
          "visible",
          @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.41), ">="))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.73), "<="))
            },
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_lid_face, "material"),
          "opacity",
          if @bridge.truth(@equipment_support.required(v_survey, "visible")) {
            @bridge.value(0.38)
          } else {
            @bridge.value(1)
          },
        )
        |> ignore
        if @bridge.truth(@equipment_support.required(v_survey, "visible")) {
          let v_cooling : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "exp",
            [
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(@bridge.value(8)))) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(v_phase) -
                      @bridge.number(@bridge.value(0.664)),
                    ),
                  ]),
                ),
              ),
            ],
          )
          for
            item_64297 in @bridge.entries(
              @bridge.call(v_thermal_points, "entries", []),
            ) {
            let group_64308 : @bridge.V = item_64297
            let v_index : @bridge.V = @equipment_support.required(
              group_64308, "0",
            )
            let v_sensor : @bridge.V = @equipment_support.required(
              group_64308, "1",
            )
            let v_heating : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "exp", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(42))),
                        ) *
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_phase) -
                            @bridge.number(@bridge.value(0.41)),
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(1),
                        @bridge.value(
                          @bridge.number(@bridge.value(0.06)) *
                          @bridge.number(v_index),
                        ),
                      ),
                    ),
                  ),
                ]),
              ),
            )
            @bridge.put(
              @equipment_support.required(v_sensor, "userData"),
              "response",
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_heating) * @bridge.number(v_cooling),
                ),
                @bridge.or_else(
                  @equipment_support.required(
                    @equipment_support.required(v_sensor, "userData"),
                    "offset",
                  ),
                  () => @bridge.value(0),
                ),
              ),
            )
            |> ignore
            @bridge.call(
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_sensor, "material"),
                  "color",
                ),
                "copy",
                [v_cold],
              ),
              "lerp",
              [
                v_warm,
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "clamp",
                  [
                    @equipment_support.required(
                      @equipment_support.required(v_sensor, "userData"),
                      "response",
                    ),
                    @bridge.value(0),
                    @bridge.value(1),
                  ],
                ),
              ],
            )
            |> ignore
          }
        }
        if @bridge.truth(v_active) {
          @bridge.put(
            @equipment_support.required(v_shuttle, "position"),
            "x",
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_bake, "base"),
                "position",
              ),
              "x",
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_fork.val, "position"),
            "y",
            @bridge.value(0.604),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_fork.val, "position"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.13))),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.73)) *
                  @bridge.number(v_extended),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(v_transfer_wafer, "visible", @bridge.value(false))
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(v_phase, @bridge.value(0.23), "<"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_phase, @bridge.value(0.88), ">"),
                  )
                },
              ),
            ) {
            @bridge.put(
              @equipment_support.required(
                @equipment_support.required(v_bake, "sample"),
                "position",
              ),
              "y",
              @bridge.call(@bridge.global("Math"), "max", [
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(v_bake, "sample"),
                    "position",
                  ),
                  "y",
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.add(
                        @equipment_support.required(
                          @equipment_support.required(v_shuttle, "position"),
                          "y",
                        ),
                        @equipment_support.required(
                          @equipment_support.required(v_fork.val, "position"),
                          "y",
                        ),
                      ),
                      @bridge.value(0.086),
                    ),
                  ) -
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(
                        @equipment_support.required(v_bake, "base"),
                        "position",
                      ),
                      "y",
                    ),
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(
                @equipment_support.required(v_bake, "sample"),
                "position",
              ),
              "z",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @equipment_support.required(
                          @equipment_support.required(v_shuttle, "position"),
                          "z",
                        ),
                        @equipment_support.required(
                          @equipment_support.required(v_fork.val, "position"),
                          "z",
                        ),
                      ),
                    ) -
                    @bridge.number(@bridge.value(0.4)),
                  ),
                ) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(
                      @equipment_support.required(v_bake, "base"),
                      "position",
                    ),
                    "z",
                  ),
                ),
              ),
            )
            |> ignore
          }
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.value(1.36))),
        @bridge.value(1.18),
        @bridge.value(3.68),
      ]),
    ])
    @bridge.invoke(v_upper_bake_assembly, [
      @equipment_support.required(v_bake, "base"),
      @bridge.value(0.21),
      @bridge.value(0.32),
      @bridge.value(0.51),
    ])
    |> ignore
    @bridge.invoke(v_upper_bake_assembly, [
      @equipment_support.required(v_upper_bake, "base"),
      @bridge.value(-@bridge.number(@bridge.value(0.07))),
      @bridge.value(0.59),
      @bridge.value(0.17),
    ])
    |> ignore
    let v_develop : @bridge.V = @bridge.invoke(v_track_spin.val, [
      v_root,
      @bridge.value(2.49),
      @bridge.value(-@bridge.number(@bridge.value(0.53))),
      @bridge.value("teal"),
      @bridge.value("Developer and rinse bowl"),
    ])
    @bridge.put(
      @equipment_support.required(v_develop, "sample"),
      "name",
      @bridge.value("Develop chuck wafer datum"),
    )
    |> ignore
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_develop, "coating"),
        "scale",
      ),
      "set",
      [@bridge.value(1.06), @bridge.value(0.012), @bridge.value(1.06)],
    )
    |> ignore
    let v_run_develop : @bridge.V = @bridge.invoke(v_develop_scan.val, [
      v_develop,
    ])
    let v_develop_waste : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Separate developer drain"),
      @bridge.value(2.52),
      @bridge.value(0.47),
      @bridge.value(-@bridge.number(@bridge.value(0.35))),
    ])
    @bridge.invoke(v_box.val, [
      v_develop_waste,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.06),
      @bridge.value(0),
      @bridge.value(1.43),
      @bridge.value(0.18),
      @bridge.value(0.77),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_develop_waste,
      @bridge.value("waste"),
      @bridge.value(0.06),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(0.48),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(0.14),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(0.14),
          @bridge.value(0.42),
        ]),
        @bridge.list([
          @bridge.value(0.74),
          @bridge.value(0.1),
          @bridge.value(0.47),
        ]),
      ]),
    ])
    |> ignore
    let v_union : @bridge.V = @bridge.invoke(v_group.val, [
      v_develop_waste,
      @bridge.value("Isolated developer waste union"),
      @bridge.value(0.74),
      @bridge.value(0.1),
      @bridge.value(0.47),
    ])
    @bridge.invoke(v_box.val, [
      v_union,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.098))),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(0.22),
      @bridge.value(0.31),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_union,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.191),
      @bridge.value(0.051),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_union,
      @bridge.value("gasket"),
      @bridge.value(0.035),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.137),
      @bridge.value(0.038),
      @bridge.value("x"),
    ])
    |> ignore
    let v_develop_shelf : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Upper develop shelf"),
    ])
    @bridge.invoke(v_box.val, [
      v_develop_shelf,
      @bridge.value("frame"),
      @bridge.value(2.49),
      @bridge.value(1.95),
      @bridge.value(-@bridge.number(@bridge.value(0.52))),
      @bridge.value(1.56),
      @bridge.value(0.14),
      @bridge.value(1.33),
    ])
    |> ignore
    let v_second_develop : @bridge.V = @bridge.invoke(v_track_spin.val, [
      v_root,
      @bridge.value(2.49),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value("teal"),
      @bridge.value("Upper develop module"),
    ])
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_second_develop, "base"),
        "position",
      ),
      "y",
      @bridge.value(2.12),
    )
    |> ignore
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_second_develop, "base"),
        "scale",
      ),
      "setScalar",
      [@bridge.value(0.78)],
    )
    |> ignore
    let v_develop_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("狭缝显影与逆向冲洗"),
      @bridge.value(
        "两台电机分别驱动显影与冲洗狭缝。滑块沿丝杆平移，喷头沿短导轴升降。",
      ),
      @bridge.list([
        @bridge.value(2.49),
        @bridge.value(1.36),
        @bridge.value(-@bridge.number(@bridge.value(0.48))),
      ]),
      @bridge.value((v_phase : @bridge.V, v_operating : @bridge.V) => {
        @bridge.put(
          v_develop_shelf,
          "visible",
          @bridge.put(
            @equipment_support.required(v_second_develop, "base"),
            "visible",
            @bridge.value(!@bridge.truth(v_operating)),
          ),
        )
        |> ignore
        @bridge.invoke(v_run_develop, [v_phase, v_operating]) |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.36),
        @bridge.value(4.24),
        @bridge.value(1.38),
      ]),
    ])
    @bridge.invoke(v_develop_assembly, [
      @equipment_support.required(v_develop, "bowl"),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.2),
    ])
    |> ignore
    @bridge.invoke(v_develop_assembly, [
      v_develop_waste,
      @bridge.value(0.29),
      @bridge.value(0.19),
      @bridge.value(0.49),
    ])
    |> ignore
    @bridge.invoke(v_develop_assembly, [
      @equipment_support.required(v_second_develop, "base"),
      @bridge.value(0.14),
      @bridge.value(0.45),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
    ])
    |> ignore
    let v_rinse_back : @bridge.V = @bridge.invoke(
      v_track_back_rinse.val,
      @bridge.spread([
        @bridge.list([v_root]),
        @bridge.call(
          @equipment_support.required(
            @equipment_support.required(v_develop, "base"),
            "position",
          ),
          "toArray",
          [],
        ),
      ]),
    )
    @bridge.call(v_rig, "add", [
      @bridge.value("显影杯双喷嘴背洗"),
      @bridge.value(
        "两只固定喷嘴冲洗旋转晶圆的背面。液体落入显影杯，经底部独立出口直接排走。",
      ),
      @bridge.list([
        @bridge.value(2.49),
        @bridge.value(1.08),
        @bridge.value(-@bridge.number(@bridge.value(0.35))),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_gap : @bridge.V,
      ) => {
        @bridge.invoke(v_rinse_back, [v_phase, v_active, v_selected, v_gap])
        |> ignore
        @bridge.put(
          @equipment_support.required(v_develop, "base"),
          "visible",
          @bridge.put(
            v_develop_waste,
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          ),
        )
        |> ignore
        @bridge.put(
          v_exposure.val,
          "visible",
          @bridge.value(!@bridge.truth(v_selected)),
        )
        |> ignore
        if @bridge.truth(v_selected) {
          @bridge.put(
            v_develop_shelf,
            "visible",
            @bridge.put(
              @equipment_support.required(v_second_develop, "base"),
              "visible",
              @bridge.value(false),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.45),
        @bridge.value(0.79),
        @bridge.value(3.52),
      ]),
    ])
    |> ignore
    v_cooling.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Track chill plate"),
      @bridge.value(0.8),
      @bridge.value(2.06),
      @bridge.value(0.43),
    ])
    @bridge.invoke(v_box.val, [
      v_cooling.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.075))),
      @bridge.value(0.02),
      @bridge.value(1.1),
      @bridge.value(0.15),
      @bridge.value(1.09),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_cooling.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.012),
      @bridge.value(0),
      @bridge.value(1.1),
      @bridge.value(0.044),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_cooling.val,
      @bridge.value("water"),
      @bridge.value(0.027),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.46))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
          @bridge.value(-@bridge.number(@bridge.value(0.21))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
          @bridge.value(-@bridge.number(@bridge.value(0.62))),
        ]),
      ]),
    ])
    |> ignore
    v_exposure.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("External exposure interface"),
      @bridge.value(2.92),
      @bridge.value(1.58),
      @bridge.value(0.45),
    ])
    @bridge.invoke(v_group.val, [
      v_exposure.val,
      @bridge.value("Exposure interface wafer datum"),
      @bridge.value(0),
      @bridge.value(0.044),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_exposure.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0),
      @bridge.value(1.13),
      @bridge.value(0.22),
      @bridge.value(1.04),
    ])
    |> ignore
    for
      item_67478 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(0.37),
        ]),
      ) {
      let v_x : @bridge.V = item_67478
      @bridge.invoke(v_box.val, [
        v_exposure.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.003),
        @bridge.value(0),
        @bridge.value(0.13),
        @bridge.value(0.05),
        @bridge.value(0.87),
      ])
      |> ignore
    }
    for
      item_67552 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.585))),
          @bridge.value(0.585),
        ]),
      ) {
      let v_x : @bridge.V = item_67552
      @bridge.invoke(v_box.val, [
        v_exposure.val,
        @bridge.value("teal"),
        v_x,
        @bridge.value(0.12),
        @bridge.value(-@bridge.number(@bridge.value(0.44))),
        @bridge.value(0.1),
        @bridge.value(0.3),
        @bridge.value(0.12),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_exposure.val,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.282),
      @bridge.value(-@bridge.number(@bridge.value(0.44))),
      @bridge.value(1.27),
      @bridge.value(0.084),
      @bridge.value(0.12),
    ])
    |> ignore
    let v_exposure_lamp : @bridge.V = @bridge.invoke(v_box.val, [
      v_exposure.val,
      @bridge.value("violet"),
      @bridge.value(0),
      @bridge.value(0.23),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(0.36),
      @bridge.value(0.028),
      @bridge.value(0.05),
    ])
    let v_receiver : @bridge.V = @bridge.invoke(v_group.val, [
      v_exposure.val,
      @bridge.value("Exposure receiver fork"),
      @bridge.value(0),
      @bridge.value(0.008),
      @bridge.value(0),
    ])
    @bridge.invoke(v_group.val, [
      v_receiver,
      @bridge.value("Exposure moving wafer seat"),
      @bridge.value(0),
      @bridge.value(0.016),
      @bridge.value(0),
    ])
    |> ignore
    for
      item_67877 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.31))),
          @bridge.value(0.31),
        ]),
      ) {
      let v_x : @bridge.V = item_67877
      @bridge.invoke(v_box.val, [
        v_receiver,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.018))),
        @bridge.value(0),
        @bridge.value(0.105),
        @bridge.value(0.036),
        @bridge.value(0.68),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_receiver,
        @bridge.value("gold"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.006))),
        @bridge.value(0.16),
        @bridge.value(0.085),
        @bridge.value(0.012),
        @bridge.value(0.09),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_receiver,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.048))),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(0.79),
      @bridge.value(0.085),
      @bridge.value(0.12),
    ])
    |> ignore
    let v_stops : @bridge.V = @bridge.list([
      @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.value(2.57))),
        @bridge.value(1.384),
        @bridge.value(-@bridge.number(@bridge.value(0.4))),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.96))),
        @bridge.value(1.23),
        @bridge.value(-@bridge.number(@bridge.value(0.52))),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.81),
        @bridge.add(
          @bridge.add(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_bake, "base"),
                "position",
              ),
              "y",
            ),
            @equipment_support.required(v_bake, "plateY"),
          ),
          @bridge.value(0.016),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.5))),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.8),
        @bridge.value(2.11),
        @bridge.value(0.43),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(2.92),
        @bridge.value(1.624),
        @bridge.value(0.45),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.81),
        @bridge.add(
          @bridge.add(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_bake, "base"),
                "position",
              ),
              "y",
            ),
            @equipment_support.required(v_bake, "plateY"),
          ),
          @bridge.value(0.016),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.5))),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.8),
        @bridge.value(2.11),
        @bridge.value(0.43),
      ]),
      @bridge.invoke(v__v.val, [
        @bridge.value(2.49),
        @bridge.value(1.23),
        @bridge.value(-@bridge.number(@bridge.value(0.53))),
      ]),
    ])
    let v_film : @bridge.V = @bridge.invoke(v_disc.val, [
      v_tracked_wafer,
      @bridge.value("resist"),
      @bridge.value(0),
      @bridge.value(0.016),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.011),
    ])
    @bridge.put(
      @equipment_support.required(v_film, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    let v_resist_points : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
        @bridge.list([@bridge.value(0.34), @bridge.value(0)]),
        @bridge.list([@bridge.value(0), @bridge.value(0.34)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_68466 : @bridge.V = arg_0
          let v_x : @bridge.V = @equipment_support.required(group_68466, "0")
          let v_z : @bridge.V = @equipment_support.required(group_68466, "1")
          let v_point : @bridge.V = @bridge.invoke(v_disc.val, [
            v_tracked_wafer,
            @bridge.value("resist"),
            v_x,
            @bridge.value(0.016),
            v_z,
            @bridge.value(0.111),
            @bridge.value(0.006),
          ])
          @bridge.put(
            v_point,
            "name",
            @bridge.value(
              "Track resist profile point " +
              @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_point, "userData"),
            "moving",
            @bridge.value(true),
          )
          |> ignore
          return v_point
        }),
      ],
    )
    return @bridge.call(v_rig, "result", [
      @bridge.value((
        v_index : @bridge.V,
        v_mode : @bridge.V,
        v_phase : @bridge.V,
      ) => {
        let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_following : @bridge.V = @bridge.and_then(
          @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
          () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
        )
        @bridge.put(v_tracked_wafer, "visible", v_following) |> ignore
        let v_others : @bridge.V = @bridge.list([
          @equipment_support.required(v_coat, "sample"),
          @equipment_support.required(v_upper_coat, "sample"),
          @equipment_support.required(v_develop, "sample"),
          @equipment_support.required(v_second_develop, "sample"),
          @equipment_support.required(v_bake, "sample"),
        ])
        for item_68902 in @bridge.entries(v_others) {
          let v_sample : @bridge.V = item_68902
          @bridge.put(
            v_sample,
            "visible",
            @bridge.value(!@bridge.truth(v_following)),
          )
          |> ignore
        }
        @bridge.put(
          @equipment_support.required(v_upper_coat, "coating"),
          "visible",
          @bridge.put(
            @equipment_support.required(v_second_develop, "coating"),
            "visible",
            @bridge.value(!@bridge.truth(v_following)),
          ),
        )
        |> ignore
        @bridge.put(v_exposure_lamp, "visible", @bridge.value(false)) |> ignore
        @bridge.call(
          @equipment_support.required(v_receiver, "position"),
          "set",
          [@bridge.value(0), @bridge.value(0.008), @bridge.value(0)],
        )
        |> ignore
        @bridge.call(@equipment_support.required(v_film, "scale"), "set", [
          @bridge.value(1.05),
          @bridge.value(0.011),
          @bridge.value(1.05),
        ])
        |> ignore
        @bridge.put(
          @equipment_support.required(v_tracked_wafer, "rotation"),
          "y",
          @bridge.value(0),
        )
        |> ignore
        for item_69180 in @bridge.entries(v_resist_points) {
          let v_point : @bridge.V = item_69180
          @bridge.put(v_point, "visible", @bridge.value(false)) |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_following))) {
          @bridge.invoke(v_follow_fork.val, []) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @equipment_support.required(v_tracked_wafer, "parent"),
                  v_root,
                ),
              ),
            ) {
            @bridge.call(v_root, "add", [v_tracked_wafer]) |> ignore
          }
          @bridge.call(
            @equipment_support.required(v_tracked_wafer, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
          )
          |> ignore
          return @bridge.missing
        }
        @bridge.put(
          v_transfer_wafer,
          "visible",
          @bridge.put(
            @equipment_support.required(v_coat, "coating"),
            "visible",
            @bridge.put(
              @equipment_support.required(v_develop, "coating"),
              "visible",
              @bridge.value(false),
            ),
          ),
        )
        |> ignore
        let v_time : @bridge.V = @bridge.value(
          @bridge.number(v_phase) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@equipment_support.required(v_stops, "length")) -
              @bridge.number(@bridge.value(1)),
            ),
          ),
        )
        let v_leg : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(
            @bridge.number(@equipment_support.required(v_stops, "length")) -
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.call(@bridge.global("Math"), "floor", [v_time]),
        ])
        let v_p : @bridge.V = @bridge.value(
          @bridge.number(v_time) - @bridge.number(v_leg),
        )
        let v_holder : @bridge.V = if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_leg, @bridge.value(3))),
                () => {
                  @bridge.value(
                    @bridge.compare(v_p, @bridge.value(0.765), ">="),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.906), "<="))
              },
            ),
          ) {
          v_receiver
        } else {
          v_root
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @equipment_support.required(v_tracked_wafer, "parent"),
                v_holder,
              ),
            ),
          ) {
          @bridge.call(v_holder, "add", [v_tracked_wafer]) |> ignore
        }
        let v_from : @bridge.V = @equipment_support.required(
          v_stops,
          @bridge.text(v_leg),
        )
        let v_to : @bridge.V = @equipment_support.required(
          v_stops,
          @bridge.text(@bridge.add(v_leg, @bridge.value(1))),
        )
        let v_lane : @bridge.V = @bridge.value(0.49)
        let v_reach : @bridge.V = @bridge.invoke(v_lerp.val, [
          @bridge.invoke(v_lerp.val, [
            v_lane,
            @equipment_support.required(v_from, "z"),
            @bridge.invoke(v_smoothstep.val, [
              v_p,
              @bridge.value(0),
              @bridge.value(0.13),
            ]),
          ]),
          v_lane,
          @bridge.invoke(v_smoothstep.val, [
            v_p,
            @bridge.value(0.22),
            @bridge.value(0.33),
          ]),
        ])
        let v_approach : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_p,
              @bridge.value(0.48),
              @bridge.value(0.61),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_p,
              @bridge.value(0.69),
              @bridge.value(0.79),
            ]),
          ),
        )
        let v_carry_y : @bridge.V = @bridge.add(
          @bridge.call(@bridge.global("Math"), "max", [
            @equipment_support.required(v_from, "y"),
            @equipment_support.required(v_to, "y"),
          ]),
          @bridge.value(0.121),
        )
        v_x.val = @bridge.invoke(v_lerp.val, [
          @equipment_support.required(v_from, "x"),
          @equipment_support.required(v_to, "x"),
          @bridge.invoke(v_smoothstep.val, [
            v_p,
            @bridge.value(0.32),
            @bridge.value(0.48),
          ]),
        ])
        v_y.val = @bridge.invoke(v_lerp.val, [
          @bridge.invoke(v_lerp.val, [
            @equipment_support.required(v_from, "y"),
            v_carry_y,
            @bridge.invoke(v_smoothstep.val, [
              v_p,
              @bridge.value(0.13),
              @bridge.value(0.22),
            ]),
          ]),
          @equipment_support.required(v_to, "y"),
          @bridge.invoke(v_smoothstep.val, [
            v_p,
            @bridge.value(0.6),
            @bridge.value(0.69),
          ]),
        ])
        v_z.val = @bridge.invoke(v_lerp.val, [
          v_reach,
          @equipment_support.required(v_to, "z"),
          v_approach,
        ])
        @bridge.put(
          @equipment_support.required(v_shuttle, "position"),
          "x",
          v_x.val,
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_fork.val, "position"),
          "set",
          [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_y.val) -
                      @bridge.number(@bridge.value(0.71)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.086)),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.05)) *
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(
                          @bridge.invoke(v_smoothstep.val, [
                            v_p,
                            @bridge.value(0.07),
                            @bridge.value(0.13),
                          ]),
                        ),
                      ),
                      @bridge.invoke(v_smoothstep.val, [
                        v_p,
                        @bridge.value(0.69),
                        @bridge.value(0.76),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_z.val) - @bridge.number(@bridge.value(0.76)),
              ),
              @bridge.value(0.4),
            ),
          ],
        )
        |> ignore
        @bridge.invoke(v_follow_fork.val, []) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.13), "<")),
          ) {
          @bridge.call(
            @equipment_support.required(v_tracked_wafer, "position"),
            "copy",
            [v_from],
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.69), ">=")),
          ) {
          @bridge.call(
            @equipment_support.required(v_tracked_wafer, "position"),
            "copy",
            [v_to],
          )
          |> ignore
        } else {
          @bridge.call(
            @equipment_support.required(v_tracked_wafer, "position"),
            "set",
            [v_x.val, v_y.val, v_z.val],
          )
          |> ignore
        }
        let v_dwell : @bridge.V = @bridge.invoke(v_smoothstep.val, [
          v_p,
          @bridge.value(0.78),
          @bridge.value(0.999),
        ])
        let v_process : @bridge.V = @bridge.value(
          @bridge.compare(v_p, @bridge.value(0.78), ">="),
        )
        @bridge.put(
          v_film,
          "visible",
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_leg, @bridge.value(0), ">")),
            () => {
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_leg, @bridge.value(0))),
                () => v_process,
              )
            },
          ),
        )
        |> ignore
        let v_resist : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_leg, @bridge.value(0))),
          ) {
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.03),
            @bridge.value(1.05),
            v_dwell,
          ])
        } else {
          @bridge.value(1.05)
        }
        @bridge.call(@equipment_support.required(v_film, "scale"), "set", [
          v_resist,
          @bridge.value(0.011),
          v_resist,
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_leg, @bridge.value(0))),
              () => v_process,
            ),
          ) {
          @bridge.invoke(v_run_coat, [v_dwell, @bridge.value(true)]) |> ignore
          @bridge.put(
            @equipment_support.required(v_tracked_wafer, "rotation"),
            "y",
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_coat, "rotor"),
                "rotation",
              ),
              "y",
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_process, () => {
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_leg, @bridge.value(1))),
                () => @bridge.value(@bridge.equal(v_leg, @bridge.value(4))),
              )
            }),
          ) {
          let v_closed : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_dwell,
                @bridge.value(0.05),
                @bridge.value(0.25),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_dwell,
                @bridge.value(0.72),
                @bridge.value(0.98),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_bake, "lid"),
              "position",
            ),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.66)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.378)) *
                  @bridge.number(v_closed),
                ),
              ),
            ),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.value(@bridge.equal(v_leg, @bridge.value(3)))) {
          let v_shuttle_travel : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_p,
                @bridge.value(0.772),
                @bridge.value(0.83),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_p,
                @bridge.value(0.847),
                @bridge.value(0.9),
              ]),
            ),
          )
          let v_transfer_height : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_p,
                @bridge.value(0.735),
                @bridge.value(0.765),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_p,
                @bridge.value(0.906),
                @bridge.value(0.935),
              ]),
            ),
          )
          @bridge.call(
            @equipment_support.required(v_receiver, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.add(
                @bridge.value(0.008),
                @bridge.value(
                  @bridge.number(@bridge.value(0.02)) *
                  @bridge.number(v_transfer_height),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.305))),
                ) *
                @bridge.number(v_shuttle_travel),
              ),
            ],
          )
          |> ignore
          if @bridge.truth(@bridge.value(@bridge.equal(v_holder, v_receiver))) {
            @bridge.call(
              @equipment_support.required(v_tracked_wafer, "position"),
              "set",
              [@bridge.value(0), @bridge.value(0.016), @bridge.value(0)],
            )
            |> ignore
          }
          @bridge.put(
            v_exposure_lamp,
            "visible",
            @bridge.value(
              @bridge.compare(v_shuttle_travel, @bridge.value(0.98), ">"),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_leg, @bridge.value(6))),
              () => v_process,
            ),
          ) {
          @bridge.invoke(v_run_develop, [v_dwell, @bridge.value(true)])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_develop, "coating"),
            "visible",
            @bridge.value(false),
          )
          |> ignore
          @bridge.put(
            v_film,
            "visible",
            @bridge.value(@bridge.compare(v_dwell, @bridge.value(0.56), "<")),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_tracked_wafer, "rotation"),
            "y",
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_develop, "rotor"),
                "rotation",
              ),
              "y",
            ),
          )
          |> ignore
        }
        let v_deposition : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_leg, @bridge.value(0))),
          ) {
          v_dwell
        } else {
          @bridge.value(1)
        }
        for
          item_71616 in @bridge.entries(
            @bridge.call(v_resist_points, "entries", []),
          ) {
          let group_71627 : @bridge.V = item_71616
          let v_index : @bridge.V = @equipment_support.required(
            group_71627, "0",
          )
          let v_point : @bridge.V = @equipment_support.required(
            group_71627, "1",
          )
          let v_thickness : @bridge.V = @bridge.value(
            @bridge.number(v_deposition) *
            @bridge.number(
              @bridge.add(
                @bridge.add(
                  @bridge.value(0.008),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.0004)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [
                        @bridge.value(
                          @bridge.number(v_index) *
                          @bridge.number(@bridge.value(2)),
                        ),
                      ]),
                    ),
                  ),
                ),
                @bridge.or_else(
                  @equipment_support.required(
                    @equipment_support.required(v_point, "userData"),
                    "filmBias",
                  ),
                  () => @bridge.value(0),
                ),
              ),
            ),
          )
          @bridge.put(
            v_point,
            "visible",
            @bridge.and_then(@equipment_support.required(v_film, "visible"), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_film, "scale"),
                        "x",
                      ),
                    ) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                  @bridge.add(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @equipment_support.required(
                        @equipment_support.required(v_point, "position"),
                        "x",
                      ),
                      @equipment_support.required(
                        @equipment_support.required(v_point, "position"),
                        "z",
                      ),
                    ]),
                    @bridge.value(0.05),
                  ),
                  ">=",
                ),
              )
            }),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_point, "scale"),
            "y",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.0001),
              v_thickness,
            ]),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_point, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.016),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_point, "scale"),
                    "y",
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
  })
  v_brush_roller.val = @bridge.value((
    v_parent : @bridge.V,
    v_y : @bridge.V,
    v_name : @bridge.V,
  ) => {
    let v_holder : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.add(v_name, @bridge.value(" carriage")),
      @bridge.value(0),
      v_y,
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
    ])
    for
      item_72087 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(0.65),
        ]),
      ) {
      let v_x : @bridge.V = item_72087
      @bridge.invoke(v_box.val, [
        v_holder,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0),
        @bridge.value(0.069),
        @bridge.value(0.141),
        @bridge.value(0.24),
        @bridge.value(0.29),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_holder,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.18),
        @bridge.value(0.09),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_holder,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0),
        @bridge.value(0.192),
        @bridge.value(0.16),
        @bridge.value(0.31),
        @bridge.value(0.092),
      ])
      |> ignore
    }
    let v_roller : @bridge.V = @bridge.invoke(v_group.val, [v_holder, v_name])
    let v_skin : @bridge.V = @bridge.invoke(v_disc.val, [
      v_roller,
      @bridge.value("brush"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.288),
      @bridge.value(1.14),
      @bridge.value("x"),
    ])
    @bridge.put(
      v_skin,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "brush"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_skin, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_skin, "material"),
      "opacity",
      @bridge.value(0.72),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_skin, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    let v_sleeve : @bridge.V = @bridge.construct(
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
            @bridge.value(0.069),
            @bridge.value(0.069),
            @bridge.value(1.49),
            @bridge.value(28),
            @bridge.value(1),
            @bridge.value(true),
          ],
        ),
        @equipment_support.required(v_paint.val, "teal"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_sleeve, "rotation"),
      "z",
      @bridge.value(
        @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(v_sleeve, "name", @bridge.value("Hollow axial brush core"))
    |> ignore
    @bridge.put(
      v_sleeve,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "teal"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_sleeve, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_sleeve, "material"),
      "opacity",
      @bridge.value(0.55),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_sleeve, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    @bridge.call(v_roller, "add", [v_sleeve]) |> ignore
    let v_nodules : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        v_particle_geometry.val,
        @equipment_support.required(v_paint.val, "light"),
        @bridge.value(130),
      ],
    )
    @bridge.put(
      v_nodules,
      "name",
      @bridge.add(v_name, @bridge.value(" nodules")),
    )
    |> ignore
    let v_pose : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Object3D",
      ),
      [],
    )
    let mut v_index : @bridge.V = @bridge.value(0)
    {
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_73014 = true
      while true {
        if first_73014 {
          first_73014 = false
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
            @bridge.value(@bridge.compare(v_row, @bridge.value(10), "<")),
          ) {
          break
        }
        let mut v_ring : @bridge.V = @bridge.value(0)
        let mut first_73049 = true
        while true {
          if first_73049 {
            first_73049 = false
          } else {
            ({
              let prior = v_ring
              ({
                v_ring = @bridge.add(v_ring, @bridge.value(1))
                v_ring
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_ring, @bridge.value(13), "<")),
            ) {
            break
          }
          let v_angle : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v__t_a_u.val) *
                @bridge.number(
                  @bridge.add(
                    v_ring,
                    @bridge.value(
                      @bridge.number(@bridge.value(0.5)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_row) %
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(13)),
          )
          @bridge.call(@equipment_support.required(v_pose, "position"), "set", [
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.51))),
              @bridge.value(
                @bridge.number(@bridge.value(0.113)) * @bridge.number(v_row),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.146)) *
              @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.146)) *
              @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
            ),
          ])
          |> ignore
          @bridge.call(@equipment_support.required(v_pose, "scale"), "set", [
            @bridge.value(0.054),
            @bridge.value(0.058),
            @bridge.value(0.058),
          ])
          |> ignore
          @bridge.call(v_pose, "updateMatrix", []) |> ignore
          @bridge.call(v_nodules, "setMatrixAt", [
            {
              let prior = v_index
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
              prior
            },
            @equipment_support.required(v_pose, "matrix"),
          ])
          |> ignore
        }
      }
    }
    @bridge.call(v_roller, "add", [v_nodules]) |> ignore
    let v_union : @bridge.V = @bridge.invoke(v_group.val, [
      v_holder,
      @bridge.add(v_name, @bridge.value(" fixed rotary union")),
      @bridge.value(-@bridge.number(@bridge.value(0.755))),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_union, "rotation"),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    let v_profile : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(0.04),
        @bridge.value(-@bridge.number(@bridge.value(0.113))),
      ]),
      @bridge.list([
        @bridge.value(0.097),
        @bridge.value(-@bridge.number(@bridge.value(0.113))),
      ]),
      @bridge.list([@bridge.value(0.097), @bridge.value(0.018)]),
      @bridge.list([@bridge.value(0.075), @bridge.value(0.068)]),
      @bridge.list([@bridge.value(0.043), @bridge.value(0.068)]),
      @bridge.list([
        @bridge.value(0.043),
        @bridge.value(-@bridge.number(@bridge.value(0.052))),
      ]),
      @bridge.list([
        @bridge.value(0.04),
        @bridge.value(-@bridge.number(@bridge.value(0.052))),
      ]),
      @bridge.list([
        @bridge.value(0.04),
        @bridge.value(-@bridge.number(@bridge.value(0.113))),
      ]),
    ])
    let v_housing : @bridge.V = @bridge.invoke(v_part.val, [
      v_union,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(v_profile, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_73719 : @bridge.V = arg_0
            let v_r : @bridge.V = @equipment_support.required(group_73719, "0")
            let v_y : @bridge.V = @equipment_support.required(group_73719, "1")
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
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(1.42)),
        ),
      ]),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      v_housing,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "steel"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_housing, "material"),
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_union,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.033))),
      @bridge.value(0),
      @bridge.value(0.06),
      @bridge.value(0.011),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_union,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(0.02),
      @bridge.value(0),
      @bridge.value(0.06),
      @bridge.value(0.013),
    ])
    |> ignore
    let v_shaft : @bridge.V = @bridge.invoke(v_group.val, [
      v_roller,
      @bridge.add(v_name, @bridge.value(" hollow drive extension")),
      @bridge.value(-@bridge.number(@bridge.value(0.718))),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_shaft, "rotation"),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.invoke(v_part.val, [
      v_shaft,
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CylinderGeometry",
        ),
        [
          @bridge.value(0.041),
          @bridge.value(0.041),
          @bridge.value(0.238),
          @bridge.value(20),
          @bridge.value(1),
          @bridge.value(true),
        ],
      ),
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_shaft,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.104))),
      @bridge.value(0),
      @bridge.value(0.041),
      @bridge.value(0.008),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_roller,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(0.722))),
      @bridge.value(0.051),
      @bridge.value(0),
      @bridge.value(0.089),
      @bridge.value(0.024),
      @bridge.value(0.028),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_holder,
      @bridge.value("steel"),
      @bridge.value(0.755),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.145),
      @bridge.value(0.042),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_holder,
      @bridge.value("water"),
      @bridge.value(0.025),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
          @bridge.value(0),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
          @bridge.value(0),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
          @bridge.value(0.15),
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
          @bridge.value(0.15),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
        ]),
      ]),
    ])
    |> ignore
    let v_tracer : @bridge.V = @bridge.invoke(v_sphere.val, [
      v_holder,
      @bridge.value("water"),
      @bridge.value(-@bridge.number(@bridge.value(0.78))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.038),
    ])
    @bridge.put(
      @equipment_support.required(v_tracer, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      v_tracer,
      "name",
      @bridge.add(v_name, @bridge.value(" water supply witness")),
    )
    |> ignore
    return @bridge.object([
      ("holder", v_holder),
      ("roller", v_roller),
      ("tracer", v_tracer),
    ])
  })
  v_brush_edge_clamp.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_travel : @bridge.V,
  ) => {
    let v_side : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
      v_travel,
    ])
    let v_back : @bridge.V = @bridge.add(
      @bridge.add(v_x, v_travel),
      @bridge.value(
        @bridge.number(@bridge.value(0.174)) * @bridge.number(v_side),
      ),
    )
    let v_rod_guide : @bridge.V = @bridge.value(
      @bridge.number(v_back) -
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(0.102)) * @bridge.number(v_side),
        ),
      ),
    )
    let v_cylinder : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Brush edge pneumatic actuator"),
      v_back,
      @bridge.value(0.145),
      v_z,
    ])
    @bridge.invoke(v_disc.val, [
      v_cylinder,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.122),
      @bridge.value(0.186),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_cylinder,
      @bridge.value("rail"),
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.076)))) *
        @bridge.number(v_side),
      ),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.129),
      @bridge.value(0.046),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_cylinder,
      @bridge.value("amber"),
      @bridge.value(0.013),
      @bridge.list([
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(0.067)) * @bridge.number(v_side),
          ),
          @bridge.value(0.038),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(0.095)) * @bridge.number(v_side),
          ),
          @bridge.value(0.103),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(0.095)) * @bridge.number(v_side),
          ),
          @bridge.value(0.103),
          @bridge.value(-@bridge.number(@bridge.value(0.207))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.add(
        v_x,
        @bridge.value(
          @bridge.number(@bridge.value(0.5)) * @bridge.number(v_travel),
        ),
      ),
      @bridge.value(0.102),
      v_z,
      @bridge.add(
        @bridge.call(@bridge.global("Math"), "abs", [v_travel]),
        @bridge.value(0.235),
      ),
      @bridge.value(0.078),
      @bridge.value(0.188),
    ])
    |> ignore
    let v_runner : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Brush edge linear runner"),
      v_x,
      @bridge.value(0.161),
      v_z,
    ])
    @bridge.invoke(v_box.val, [
      v_runner,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.176),
      @bridge.value(0.074),
      @bridge.value(0.197),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_runner,
      @bridge.value("steel"),
      @bridge.value(
        @bridge.number(@bridge.value(0.059)) * @bridge.number(v_side),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.016))),
      @bridge.value(0),
      @bridge.value(0.064),
      @bridge.value(0.08),
      @bridge.value("x"),
    ])
    |> ignore
    let v_rod : @bridge.V = @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.145),
      v_z,
      @bridge.value(0.04),
      @bridge.value(1),
      @bridge.value("x"),
    ])
    @bridge.put(
      @equipment_support.required(v_rod, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    return @bridge.value((v_current : @bridge.V) => {
      let v_head : @bridge.V = @bridge.add(
        v_current,
        @bridge.value(
          @bridge.number(@bridge.value(0.071)) * @bridge.number(v_side),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_runner, "position"),
        "x",
        v_current,
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rod, "position"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.add(v_head, v_rod_guide)) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rod, "scale"),
        "y",
        @bridge.add(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.value(@bridge.number(v_head) - @bridge.number(v_rod_guide)),
          ]),
          @bridge.value(0.018),
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_cmp_conditioner.val = @bridge.value((
    v_root : @bridge.V,
    v_pad_y : @bridge.V,
  ) => {
    let v_pivot : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Conditioner pivot post"),
      @bridge.value(-@bridge.number(@bridge.value(2.49))),
      @bridge.value(0.98),
      @bridge.value(0.71),
    ])
    @bridge.invoke(v_box.val, [
      v_pivot,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(0),
      @bridge.value(0.5),
      @bridge.value(0.53),
      @bridge.value(0.51),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_pivot,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.015))),
      @bridge.value(0),
      @bridge.value(0.41),
      @bridge.value(0.38),
    ])
    |> ignore
    @bridge.invoke(v_motor.val, [
      v_pivot,
      @bridge.value(0.35),
      @bridge.value(0.17),
      @bridge.value(0.54),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_pivot,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.725),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_sweep : @bridge.V = @bridge.invoke(v_group.val, [
      v_pivot,
      @bridge.value("Conditioner swing arm"),
      @bridge.value(0),
      @bridge.value(0.78),
      @bridge.value(0),
    ])
    let v_reach : @bridge.V = @bridge.value(1.44)
    let v_park : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(0.6)))
    let v_edge : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(0.17)))
    let v_inward : @bridge.V = @bridge.value(0.42)
    @bridge.invoke(v_box.val, [
      v_sweep,
      @bridge.value("frame"),
      @bridge.value(
        @bridge.number(v_reach) * @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(0.032),
      @bridge.value(0),
      v_reach,
      @bridge.value(0.118),
      @bridge.value(0.216),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sweep,
      @bridge.value("steel"),
      @bridge.value(
        @bridge.number(v_reach) * @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(0.11),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_reach) - @bridge.number(@bridge.value(0.2)),
      ),
      @bridge.value(0.055),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_sweep,
      @bridge.value(
        @bridge.number(v_reach) * @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_reach) - @bridge.number(@bridge.value(0.26)),
      ),
      @bridge.value(0.14),
    ])
    |> ignore
    let v_actuator : @bridge.V = @bridge.invoke(v_group.val, [
      v_sweep,
      @bridge.value("Conditioner lift actuator"),
      v_reach,
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.invoke(v_curved_wall.val, [
      v_actuator,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.114))),
      @bridge.value(0),
      @bridge.value(0.121),
      @bridge.value(0.31),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_actuator,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.051),
      @bridge.value(0),
      @bridge.value(0.28),
      @bridge.value(0.054),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_actuator,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.277))),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0.053),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_actuator,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.026))),
      @bridge.value(0.088),
      @bridge.value(0.082),
      @bridge.value(0.081),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_sweep,
      @bridge.value("amber"),
      @bridge.value(0.025),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.09),
          @bridge.value(0.2),
          @bridge.value(-@bridge.number(@bridge.value(0.062))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_reach) - @bridge.number(@bridge.value(0.24)),
          ),
          @bridge.value(0.2),
          @bridge.value(-@bridge.number(@bridge.value(0.062))),
        ]),
        @bridge.list([
          v_reach,
          @bridge.value(0.11),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
        ]),
        @bridge.list([
          v_reach,
          @bridge.value(0.01),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
        ]),
      ]),
    ])
    |> ignore
    let v_lift : @bridge.V = @bridge.invoke(v_group.val, [
      v_actuator,
      @bridge.value("Conditioner vertical ram"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
      @bridge.value(0),
    ])
    let v_shaft : @bridge.V = @bridge.invoke(v_disc.val, [
      v_lift,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.101),
      @bridge.value(0.3),
    ])
    let v_rotor : @bridge.V = @bridge.invoke(v_group.val, [
      v_lift,
      @bridge.value("Conditioner drive spindle"),
    ])
    @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.057))),
      @bridge.value(0),
      @bridge.value(0.158),
      @bridge.value(0.088),
    ])
    |> ignore
    let v_hinge : @bridge.V = @bridge.invoke(v_group.val, [
      v_rotor,
      @bridge.value("Spherical conditioner seat"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.204))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_sphere.val, [
      v_hinge,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.119),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_hinge,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.043),
      @bridge.value(0),
      @bridge.value(0.05),
      @bridge.value(0.013),
    ])
    |> ignore
    let v_tilt : @bridge.V = @bridge.invoke(v_group.val, [
      v_hinge,
      @bridge.value("Conditioner tilting flange"),
    ])
    let v_plate : @bridge.V = @bridge.call(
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
        @bridge.value(0.222),
        @bridge.value(0),
        v__t_a_u.val,
        @bridge.value(false),
      ],
    )
    let v_pins : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(3))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v__t_a_u.val)),
          ) /
          @bridge.number(@bridge.value(3)),
        )
        return @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(0.157)) *
            @bridge.number(@bridge.invoke(v_cos.val, [v_a])),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.157)) *
            @bridge.number(@bridge.invoke(v_sin.val, [v_a])),
          ),
        ])
      }),
    ])
    let v_springs : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(3))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.add(v_i, @bridge.value(0.5))) *
              @bridge.number(v__t_a_u.val),
            ),
          ) /
          @bridge.number(@bridge.value(3)),
        )
        return @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(0.161)) *
            @bridge.number(@bridge.invoke(v_cos.val, [v_a])),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.161)) *
            @bridge.number(@bridge.invoke(v_sin.val, [v_a])),
          ),
        ])
      }),
    ])
    @bridge.call(@equipment_support.required(v_plate, "holes"), "push", [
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
          @bridge.value(0.052),
          @bridge.value(0),
          v__t_a_u.val,
          @bridge.value(true),
        ],
      ),
    ])
    |> ignore
    for
      item_77236 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_pins]),
            @bridge.call(@bridge.global("Array"), "from", [v_springs]),
          ]),
        ),
      ) {
      let group_77247 : @bridge.V = item_77236
      let v_x : @bridge.V = @equipment_support.required(group_77247, "0")
      let v_z : @bridge.V = @equipment_support.required(group_77247, "1")
      @bridge.call(@equipment_support.required(v_plate, "holes"), "push", [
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
            v_x,
            @bridge.value(-@bridge.number(v_z)),
            @bridge.value(0.03),
            @bridge.value(0),
            v__t_a_u.val,
            @bridge.value(true),
          ],
        ),
      ])
      |> ignore
    }
    let v_top : @bridge.V = @bridge.invoke(v_part.val, [
      v_hinge,
      @equipment_shapes.extrude(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "ExtrudeGeometry",
        ),
        [
          v_plate,
          @bridge.object([
            ("depth", @bridge.value(0.051)),
            ("bevelEnabled", @bridge.value(false)),
            ("curveSegments", @bridge.value(14)),
          ]),
        ],
      ),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.058),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_top, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      v_top,
      "name",
      @bridge.value("Conditioner upper flange with pin bores"),
    )
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_tilt,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(0.436),
      @bridge.value(0.053),
    ])
    |> ignore
    for item_77612 in @bridge.entries(v_pins) {
      let group_77623 : @bridge.V = item_77612
      let v_x : @bridge.V = @equipment_support.required(group_77623, "0")
      let v_z : @bridge.V = @equipment_support.required(group_77623, "1")
      @bridge.invoke(v_disc.val, [
        v_tilt,
        @bridge.value("gold"),
        v_x,
        @bridge.value(0.016),
        v_z,
        @bridge.value(0.033),
        @bridge.value(0.122),
      ])
      |> ignore
      @bridge.invoke(v_sphere.val, [
        v_tilt,
        @bridge.value("gold"),
        v_x,
        @bridge.value(0.087),
        v_z,
        @bridge.value(0.043),
      ])
      |> ignore
    }
    let v_wire : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(33))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_t : @bridge.V = @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(32)),
            )
            return @bridge.invoke(v__v.val, [
              @bridge.value(
                @bridge.number(@bridge.value(0.022)) *
                @bridge.number(
                  @bridge.invoke(v_cos.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) * @bridge.number(v__t_a_u.val),
                        ),
                      ) *
                      @bridge.number(@bridge.value(3)),
                    ),
                  ]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.074)) * @bridge.number(v_t),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.022)) *
                @bridge.number(
                  @bridge.invoke(v_sin.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) * @bridge.number(v__t_a_u.val),
                        ),
                      ) *
                      @bridge.number(@bridge.value(3)),
                    ),
                  ]),
                ),
              ),
            ])
          }),
        ]),
      ],
    )
    let v_spring_geometry : @bridge.V = @equipment_shapes.tube(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TubeGeometry",
      ),
      [
        v_wire,
        @bridge.value(32),
        @bridge.value(0.0055),
        @bridge.value(6),
        @bridge.value(false),
      ],
    )
    for item_77954 in @bridge.entries(v_springs) {
      let group_77965 : @bridge.V = item_77954
      let v_x : @bridge.V = @equipment_support.required(group_77965, "0")
      let v_z : @bridge.V = @equipment_support.required(group_77965, "1")
      @bridge.invoke(v_disc.val, [
        v_tilt,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.046),
        v_z,
        @bridge.value(0.024),
        @bridge.value(0.231),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_tilt,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.17),
        v_z,
        @bridge.value(0.074),
        @bridge.value(0.023),
      ])
      |> ignore
      @bridge.invoke(v_part.val, [
        v_tilt,
        v_spring_geometry,
        @bridge.value("copper"),
        v_x,
        @bridge.value(0.092),
        v_z,
      ])
      |> ignore
    }
    let v_disk : @bridge.V = @bridge.invoke(v_group.val, [
      v_tilt,
      @bridge.value("CMP diamond abrasive disk"),
    ])
    @bridge.invoke(v_disc.val, [
      v_disk,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.137))),
      @bridge.value(0),
      @bridge.value(0.446),
      @bridge.value(0.062),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_disk,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.166))),
      @bridge.value(0),
      @bridge.value(0.405),
      @bridge.value(0.01),
    ])
    |> ignore
    @bridge.invoke(v_fastener_ring.val, [
      v_disk,
      @bridge.value("gold"),
      @bridge.value(-@bridge.number(@bridge.value(0.101))),
      @bridge.value(0.183),
      @bridge.value(6),
    ])
    |> ignore
    let v_face : @bridge.V = @bridge.invoke(v_group.val, [
      v_disk,
      @bridge.value("Diamond grit working face"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.176))),
      @bridge.value(0),
    ])
    let v_grit_positions : @bridge.V = @bridge.list([])
    {
      let mut v_x : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(10)),
      )
      let mut first_78402 = true
      while true {
        if first_78402 {
          first_78402 = false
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
            @bridge.value(@bridge.compare(v_x, @bridge.value(10), "<=")),
          ) {
          break
        }
        let mut v_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(10)),
        )
        let mut first_78428 = true
        while true {
          if first_78428 {
            first_78428 = false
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
              @bridge.value(@bridge.compare(v_z, @bridge.value(10), "<=")),
            ) {
            break
          }
          let v_r : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
            v_x, v_z,
          ])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_r, @bridge.value(3.2), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_r, @bridge.value(9.6), "<="))
                },
              ),
            ) {
            @bridge.call(v_grit_positions, "push", [
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_x) * @bridge.number(@bridge.value(0.019)),
                ),
                @bridge.value(
                  @bridge.number(v_z) * @bridge.number(@bridge.value(0.019)),
                ),
              ]),
            ])
            |> ignore
          }
        }
      }
    }
    let v_grit_radius : @bridge.V = @bridge.value(0.008)
    let v_grit : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.octahedron), [
          @equipment_support.required(bindings, "Rend"),
          v_grit_radius,
        ]),
        @equipment_support.required(v_paint.val, "light"),
        @equipment_support.required(v_grit_positions, "length"),
      ],
    )
    @bridge.put(v_grit, "name", @bridge.value("Conditioner grit contact face"))
    |> ignore
    let v_pose : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Matrix4",
      ),
      [],
    )
    for
      item_78770 in @bridge.entries(
        @bridge.call(v_grit_positions, "entries", []),
      ) {
      let group_78781 : @bridge.V = item_78770
      let v_i : @bridge.V = @equipment_support.required(group_78781, "0")
      let group_78784 : @bridge.V = @equipment_support.required(
        group_78781, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_78784, "0")
      let v_z : @bridge.V = @equipment_support.required(group_78784, "1")
      @bridge.call(v_grit, "setMatrixAt", [
        v_i,
        @bridge.call(v_pose, "makeTranslation", [v_x, @bridge.value(0), v_z]),
      ])
      |> ignore
    }
    @bridge.call(v_face, "add", [v_grit]) |> ignore
    let v_work_y : @bridge.V = @bridge.value(
      @bridge.number(
        @equipment_support.required(
          @equipment_support.required(v_face, "position"),
          "y",
        ),
      ) -
      @bridge.number(v_grit_radius),
    )
    let v_cup : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Conditioner rinse cup"),
      @bridge.add(
        @equipment_support.required(
          @equipment_support.required(v_pivot, "position"),
          "x",
        ),
        @bridge.value(
          @bridge.number(v_reach) *
          @bridge.number(@bridge.invoke(v_cos.val, [v_park])),
        ),
      ),
      @bridge.value(
        @bridge.number(v_pad_y) - @bridge.number(@bridge.value(0.125)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_pivot, "position"),
            "z",
          ),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_reach) *
            @bridge.number(@bridge.invoke(v_sin.val, [v_park])),
          ),
        ),
      ),
    ])
    @bridge.invoke(v_disc.val, [
      v_cup,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.06))),
      @bridge.value(0),
      @bridge.value(0.59),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(v_curved_wall.val, [
      v_cup,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.1),
      @bridge.value(0),
      @bridge.value(0.264),
      @bridge.value(0.22),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_cup,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.002),
      @bridge.value(0),
      @bridge.value(0.51),
      @bridge.value(0.018),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_cup,
      @bridge.value("water"),
      @bridge.value(0),
      @bridge.value(0.028),
      @bridge.value(0),
      @bridge.value(0.094),
      @bridge.value(0.058),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_cup,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.064),
      @bridge.value(0),
      @bridge.value(0.054),
      @bridge.value(0.018),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_cup,
      @bridge.value("waste"),
      @bridge.value(0.034),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.19),
          @bridge.value(0.006),
          @bridge.value(0.04),
        ]),
        @bridge.list([
          @bridge.value(0.28),
          @bridge.value(-@bridge.number(@bridge.value(0.09))),
          @bridge.value(0.07),
        ]),
        @bridge.list([
          @bridge.value(0.28),
          @bridge.value(-@bridge.number(@bridge.value(0.24))),
          @bridge.value(0.15),
        ]),
        @bridge.list([
          @bridge.value(0.38),
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
          @bridge.value(0.15),
        ]),
      ]),
    ])
    |> ignore
    let v_spray : @bridge.V = @bridge.invoke(v_jets.val, [
      @bridge.invoke(v_group.val, [v_cup, @bridge.value("Dresser cup spray")]),
      @bridge.value(6),
      @bridge.value("water"),
    ])
    let v_free_y : @bridge.V = @bridge.value(0.02)
    let v_contact_y : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_pad_y) -
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_pivot, "position"),
                      "y",
                    ),
                  ),
                ),
              ) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_sweep, "position"),
                  "y",
                ),
              ),
            ),
          ) -
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_hinge, "position"),
              "y",
            ),
          ),
        ),
      ) -
      @bridge.number(v_work_y),
    )
    return @bridge.object([
      ("sweep", v_sweep),
      ("disk", v_disk),
      ("actuator", v_actuator),
      (
        "run",
        @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
          let v_crossing : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.03),
                @bridge.value(0.19),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.73),
                @bridge.value(0.86),
              ]),
            ),
          )
          let v_press : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.19),
                @bridge.value(0.32),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.64),
                @bridge.value(0.73),
              ]),
            ),
          )
          let v_travel : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.32),
                @bridge.value(0.45),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.51),
                @bridge.value(0.64),
              ]),
            ),
          )
          let v_washing : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.86),
                @bridge.value(0.9),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.97),
                @bridge.value(1),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_sweep, "rotation"),
            "y",
            @bridge.add(
              @bridge.invoke(v_lerp.val, [v_park, v_edge, v_crossing]),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_inward) - @bridge.number(v_edge),
                  ),
                ) *
                @bridge.number(v_travel),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_lift, "position"),
            "y",
            @bridge.invoke(v_lerp.val, [
              v_free_y,
              v_contact_y,
              @bridge.call(@bridge.global("Math"), "max", [v_press, v_washing]),
            ]),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shaft, "scale"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.029)) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_lift, "position"),
                  "y",
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shaft, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_shaft, "scale"),
                      "y",
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.014)),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_tilt, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.041)) *
                  @bridge.number(
                    @bridge.invoke(v_sin.val, [
                      @bridge.value(
                        @bridge.number(v__p_i.val) *
                        @bridge.number(
                          @bridge.invoke(v_smoothstep.val, [
                            v_phase,
                            @bridge.value(0.19),
                            @bridge.value(0.32),
                          ]),
                        ),
                      ),
                    ]),
                  ),
                ),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_press),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_rotor, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v__t_a_u.val) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(2.6)) *
                    @bridge.number(
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.17),
                        @bridge.value(0.73),
                      ]),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.55)) *
                    @bridge.number(
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.88),
                        @bridge.value(0.98),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_spray, [
            v_phase,
            @bridge.and_then(v_active, () => {
              @bridge.value(
                @bridge.compare(v_washing, @bridge.value(0.96), ">"),
              )
            }),
            @bridge.invoke(v__v.val, [
              @bridge.value(0),
              @bridge.value(0.075),
              @bridge.value(0),
            ]),
            @bridge.invoke(v__v.val, [
              @bridge.value(0.12),
              @bridge.value(
                @bridge.number(v_pad_y) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_cup, "position"),
                    "y",
                  ),
                ),
              ),
              @bridge.value(0),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_cmp_slurry.val = @bridge.value((
    v_root : @bridge.V,
    v_platen : @bridge.V,
    v_pad_y : @bridge.V,
  ) => {
    let v_arm : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("CMP distributed slurry arm"),
      @bridge.value(0.52),
      @bridge.add(v_pad_y, @bridge.value(0.44)),
      @bridge.value(0.52),
    ])
    @bridge.invoke(v_box.val, [
      v_arm,
      @bridge.value("frame"),
      @bridge.value(0.14),
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
      @bridge.value(0.13),
      @bridge.value(0.33),
      @bridge.value(0.78),
      @bridge.value(0.35),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(0.02),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0),
      @bridge.value(0.212),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.58))),
      @bridge.value(0.028),
      @bridge.value(0),
      @bridge.value(1.32),
      @bridge.value(0.085),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_arm,
      @bridge.value("dark"),
      @bridge.value(-@bridge.number(@bridge.value(0.78))),
      @bridge.value(0.075),
      @bridge.value(-@bridge.number(@bridge.value(0.113))),
      @bridge.value(0.93),
      @bridge.value(0.035),
      @bridge.value(0.052),
    ])
    |> ignore
    let v_paths : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.16))),
        @bridge.value(0.14),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_index : @bridge.V) => {
          let v_supply : @bridge.V = if @bridge.truth(v_index) {
            @bridge.value("waste")
          } else {
            @bridge.value("amber")
          }
          let v_stations : @bridge.V = if @bridge.truth(v_index) {
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.49))),
              @bridge.value(-@bridge.number(@bridge.value(0.875))),
              @bridge.value(-@bridge.number(@bridge.value(1.25))),
            ])
          } else {
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.4))),
              @bridge.value(-@bridge.number(@bridge.value(0.75))),
              @bridge.value(-@bridge.number(@bridge.value(1.185))),
            ])
          }
          let v_last : @bridge.V = @bridge.call(v_stations, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          @bridge.invoke(v_pipe.val, [
            v_arm,
            v_supply,
            @bridge.value(0.025),
            @bridge.list([
              @bridge.list([
                @bridge.value(0.19),
                @bridge.value(-@bridge.number(@bridge.value(0.37))),
                @bridge.value(0.17),
              ]),
              @bridge.list([
                @bridge.value(0.21),
                @bridge.value(-@bridge.number(@bridge.value(0.08))),
                @bridge.value(0.14),
              ]),
              @bridge.list([
                @bridge.value(0.1),
                @bridge.value(-@bridge.number(@bridge.value(0.039))),
                v_side,
              ]),
              @bridge.list([
                v_last,
                @bridge.value(-@bridge.number(@bridge.value(0.039))),
                v_side,
              ]),
            ]),
          ])
          |> ignore
          let v_manifold : @bridge.V = @bridge.invoke(v_group.val, [
            v_arm,
            if @bridge.truth(v_index) {
              @bridge.value("Rinse manifold")
            } else {
              @bridge.value("Slurry manifold")
            },
            @bridge.value(0),
            @bridge.value(0),
            v_side,
          ])
          @bridge.invoke(v_box.val, [
            v_manifold,
            @bridge.value("gasket"),
            @bridge.value(-@bridge.number(@bridge.value(0.672))),
            @bridge.value(-@bridge.number(@bridge.value(0.048))),
            @bridge.value(0),
            @bridge.value(1.11),
            @bridge.value(0.066),
            @bridge.value(0.082),
          ])
          |> ignore
          return @bridge.call(v_stations, "map", [
            @bridge.value((v_x : @bridge.V) => {
              @bridge.invoke(v_disc.val, [
                v_manifold,
                @bridge.value("light"),
                v_x,
                @bridge.value(-@bridge.number(@bridge.value(0.091))),
                @bridge.value(0),
                @bridge.value(0.065),
                @bridge.value(0.076),
              ])
              |> ignore
              let v_nozzle : @bridge.V = @bridge.invoke(v_group.val, [
                v_manifold,
                @bridge.value("Radial fluid nozzle"),
                v_x,
                @bridge.value(-@bridge.number(@bridge.value(0.124))),
                @bridge.value(0),
              ])
              @bridge.put(
                @equipment_support.required(v_nozzle, "rotation"),
                "z",
                if @bridge.truth(@bridge.value(@bridge.equal(v_x, v_last))) {
                  @bridge.value(-@bridge.number(@bridge.value(0.4)))
                } else {
                  @bridge.value(0)
                },
              )
              |> ignore
              @bridge.invoke(v_disc.val, [
                v_nozzle,
                v_supply,
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.028))),
                @bridge.value(0),
                @bridge.value(0.041),
                @bridge.value(0.06),
              ])
              |> ignore
              let v_a : @bridge.V = @bridge.invoke(v__v.val, [
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(@bridge.value(0.058)) *
                    @bridge.number(
                      @bridge.invoke(v_sin.val, [
                        @equipment_support.required(
                          @equipment_support.required(v_nozzle, "rotation"),
                          "z",
                        ),
                      ]),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.124))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.058)) *
                      @bridge.number(
                        @bridge.invoke(v_cos.val, [
                          @equipment_support.required(
                            @equipment_support.required(v_nozzle, "rotation"),
                            "z",
                          ),
                        ]),
                      ),
                    ),
                  ),
                ),
                v_side,
              ])
              let v_bottom : @bridge.V = @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(0.44))),
                @bridge.value(0.012),
              )
              let v_b : @bridge.V = @bridge.invoke(v__v.val, [
                @bridge.add(
                  @equipment_support.required(v_a, "x"),
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "tan", [
                        @equipment_support.required(
                          @equipment_support.required(v_nozzle, "rotation"),
                          "z",
                        ),
                      ]),
                    ) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@equipment_support.required(v_a, "y")) -
                        @bridge.number(v_bottom),
                      ),
                    ),
                  ),
                ),
                v_bottom,
                v_side,
              ])
              let v_drops : @bridge.V = @bridge.call(
                @bridge.global("Array"),
                "from",
                [
                  @bridge.object([("length", @bridge.value(5))]),
                  @bridge.value(() => {
                    let v_drop : @bridge.V = @bridge.invoke(v_sphere.val, [
                      v_arm,
                      @bridge.value("gold"),
                      @bridge.value(0),
                      @bridge.value(0),
                      @bridge.value(0),
                      @bridge.value(0.031),
                    ])
                    @bridge.put(
                      v_drop,
                      "name",
                      if @bridge.truth(v_index) {
                        @bridge.value("CMP rinse drop")
                      } else {
                        @bridge.value("CMP slurry drop")
                      },
                    )
                    |> ignore
                    @bridge.put(
                      @equipment_support.required(v_drop, "userData"),
                      "moving",
                      @bridge.value(true),
                    )
                    |> ignore
                    return v_drop
                  }),
                ],
              )
              return @bridge.object([("a", v_a), ("b", v_b), ("drops", v_drops)])
            }),
          ])
        }),
      ],
    )
    let v_slurry_inlet : @bridge.V = @bridge.invoke(v_disc.val, [
      v_arm,
      @bridge.value("gold"),
      @bridge.value(0.1),
      @bridge.value(0.11),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0.102),
      @bridge.value(0.06),
    ])
    let v_rinse_inlet : @bridge.V = @bridge.invoke(v_disc.val, [
      v_arm,
      @bridge.value("water"),
      @bridge.value(0.1),
      @bridge.value(0.11),
      @bridge.value(0.11),
      @bridge.value(0.102),
      @bridge.value(0.06),
    ])
    return @bridge.object([
      ("arm", v_arm),
      (
        "run",
        @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
          let v_coat : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.09), ">"))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.55), "<"))
            },
          )
          let v_rinsing : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.64), ">"))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.94), "<"))
            },
          )
          @bridge.put(
            v_slurry_inlet,
            "material",
            if @bridge.truth(v_coat) {
              @equipment_support.required(v_paint.val, "gold")
            } else {
              @equipment_support.required(v_paint.val, "gasket")
            },
          )
          |> ignore
          @bridge.put(
            v_rinse_inlet,
            "material",
            if @bridge.truth(v_rinsing) {
              @equipment_support.required(v_paint.val, "water")
            } else {
              @equipment_support.required(v_paint.val, "gasket")
            },
          )
          |> ignore
          for
            item_82200 in @bridge.entries(@bridge.call(v_paths, "entries", [])) {
            let group_82211 : @bridge.V = item_82200
            let v_index : @bridge.V = @equipment_support.required(
              group_82211, "0",
            )
            let v_line : @bridge.V = @equipment_support.required(
              group_82211, "1",
            )
            for item_82244 in @bridge.entries(v_line) {
              let group_82255 : @bridge.V = item_82244
              let v_a : @bridge.V = @equipment_support.required(
                group_82255, "a",
              )
              let v_b : @bridge.V = @equipment_support.required(
                group_82255, "b",
              )
              let v_drops : @bridge.V = @equipment_support.required(
                group_82255, "drops",
              )
              for
                item_82284 in @bridge.entries(
                  @bridge.call(v_drops, "entries", []),
                ) {
                let group_82295 : @bridge.V = item_82284
                let v_i : @bridge.V = @equipment_support.required(
                  group_82295, "0",
                )
                let v_drop : @bridge.V = @equipment_support.required(
                  group_82295, "1",
                )
                @bridge.put(
                  v_drop,
                  "visible",
                  if @bridge.truth(v_index) {
                    v_rinsing
                  } else {
                    @bridge.alternative(v_coat, () => v_rinsing)
                  },
                )
                |> ignore
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(v_drop, "position"),
                    "copy",
                    [v_a],
                  ),
                  "lerp",
                  [
                    v_b,
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_phase) *
                            @bridge.number(@bridge.value(7)),
                          ),
                          @bridge.value(
                            @bridge.number(v_i) /
                            @bridge.number(
                              @equipment_support.required(v_drops, "length"),
                            ),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
                    ),
                  ],
                )
                |> ignore
                @bridge.put(
                  v_drop,
                  "material",
                  if @bridge.truth(v_rinsing) {
                    @equipment_support.required(v_paint.val, "water")
                  } else {
                    @equipment_support.required(v_paint.val, "gold")
                  },
                )
                |> ignore
              }
            }
          }
          if @bridge.truth(v_active) {
            @bridge.put(
              @equipment_support.required(v_platen, "rotation"),
              "y",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(-@bridge.number(v__t_a_u.val))) *
                    @bridge.number(@bridge.value(1.5)),
                  ),
                ) *
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.06),
                    @bridge.value(0.98),
                  ]),
                ),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_cmp_retaining_ring.val = @bridge.value((
    v_head : @bridge.V,
    v_bottom : @bridge.V,
  ) => {
    let v_outer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pitch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_annulus : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_layer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_slot_point : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_circle_edge : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_vertices : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_quad : Ref[@bridge.V] = Ref(@bridge.missing)
    v_annulus.val = @bridge.value((v_radius : @bridge.V, v_aperture : @bridge.V) => {
      let v_profile : @bridge.V = @bridge.call(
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
          v_radius,
          @bridge.value(0),
          v__t_a_u.val,
        ],
      )
      @bridge.call(@equipment_support.required(v_profile, "holes"), "push", [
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
            v_aperture,
            @bridge.value(0),
            v__t_a_u.val,
            @bridge.value(true),
          ],
        ),
      ])
      |> ignore
      return v_profile
    })
    v_layer.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_shape : @bridge.V,
      v_color : @bridge.V,
      v_y : @bridge.V,
      v_height : @bridge.V,
    ) => {
      let v_object : @bridge.V = @bridge.invoke(v_part.val, [
        v_parent,
        @equipment_shapes.extrude(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_shape,
            @bridge.object([
              ("depth", v_height),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(24)),
            ]),
          ],
        ),
        v_color,
        @bridge.value(0),
        v_y,
        @bridge.value(0),
      ])
      @bridge.put(
        @equipment_support.required(v_object, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(v_object, "name", v_name) |> ignore
      return v_object
    })
    v_slot_point.val = @bridge.value((
      v_index : @bridge.V,
      v_offset : @bridge.V,
      v_radius : @bridge.V,
      v_height : @bridge.V,
    ) => {
      let v_angle : @bridge.V = @bridge.value(
        @bridge.number(v_index) * @bridge.number(v_pitch.val),
      )
      let v_radial : @bridge.V = @bridge.invoke(v__v.val, [
        @bridge.invoke(v_cos.val, [v_angle]),
        @bridge.value(0),
        @bridge.invoke(v_sin.val, [v_angle]),
      ])
      let v_tangent : @bridge.V = @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.invoke(v_sin.val, [v_angle]))),
        @bridge.value(0),
        @bridge.invoke(v_cos.val, [v_angle]),
      ])
      let v_slope : @bridge.V = @equipment_support.required(
        @bridge.global("Math"),
        "SQRT1_2",
      )
      let v_direction : @bridge.V = @bridge.call(
        @equipment_shapes.dispatch_normalize(
          @bridge.call(v_radial, "clone", []),
          "multiplyScalar",
          [@bridge.value(-@bridge.number(v_slope))],
        ),
        "addScaledVector",
        [v_tangent, v_slope],
      )
      let v_normal : @bridge.V = @equipment_shapes.dispatch_normalize(
        @bridge.call(@bridge.call(v_radial, "clone", []), "add", [v_tangent]),
        "multiplyScalar",
        [v_slope],
      )
      let v_start : @bridge.V = @bridge.call(
        @equipment_shapes.dispatch_normalize(v_radial, "multiplyScalar", [
          v_outer.val,
        ]),
        "addScaledVector",
        [v_normal, v_offset],
      )
      let v_projection : @bridge.V = @bridge.call(v_start, "dot", [v_direction])
      let v_distance : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_projection))) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "sqrt", [
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.call(@bridge.global("Math"), "pow", [
                    v_projection,
                    @bridge.value(2),
                  ]),
                  @bridge.call(@bridge.global("Math"), "pow", [
                    v_radius,
                    @bridge.value(2),
                  ]),
                ),
              ) -
              @bridge.number(@bridge.call(v_start, "lengthSq", [])),
            ),
          ]),
        ),
      )
      return @bridge.call(
        @bridge.call(v_start, "addScaledVector", [v_direction, v_distance]),
        "setY",
        [v_height],
      )
    })
    v_circle_edge.val = @bridge.value((
      v_shape : @bridge.V,
      v_radius : @bridge.V,
      v_from : @bridge.V,
      v_to : @bridge.V,
      v_forward : @bridge.V,
    ) => {
      let v_start : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
        @equipment_support.required(v_from, "z"),
        @equipment_support.required(v_from, "x"),
      ])
      let v_end : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
        @equipment_support.required(v_to, "z"),
        @equipment_support.required(v_to, "x"),
      ])
      let v_sweep : @bridge.V = if @bridge.truth(v_forward) {
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(@bridge.number(v_end) - @bridge.number(v_start)),
              v__t_a_u.val,
            ),
          ) %
          @bridge.number(v__t_a_u.val),
        )
      } else {
        @bridge.value(
          -@bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(@bridge.number(v_start) - @bridge.number(v_end)),
                  v__t_a_u.val,
                ),
              ) %
              @bridge.number(v__t_a_u.val),
            ),
          ),
        )
      }
      {
        let mut v_i : @bridge.V = @bridge.value(1)
        let mut first_85416 = true
        while true {
          if first_85416 {
            first_85416 = false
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
              @bridge.value(@bridge.compare(v_i, @bridge.value(9), "<=")),
            ) {
            break
          }
          let v_angle : @bridge.V = @bridge.add(
            v_start,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_sweep) * @bridge.number(v_i)),
              ) /
              @bridge.number(@bridge.value(9)),
            ),
          )
          @bridge.call(v_shape, "lineTo", [
            @bridge.value(
              @bridge.number(v_radius) *
              @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_radius))) *
              @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
            ),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_quad.val = @bridge.value((
      v_a : @bridge.V,
      v_b : @bridge.V,
      v_c : @bridge.V,
      v_d : @bridge.V,
    ) => {
      @bridge.call(
        v_vertices.val,
        "push",
        @bridge.spread([
          @bridge.call(v_a, "toArray", []),
          @bridge.call(v_b, "toArray", []),
          @bridge.call(v_c, "toArray", []),
          @bridge.call(v_a, "toArray", []),
          @bridge.call(v_c, "toArray", []),
          @bridge.call(v_d, "toArray", []),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    let v_carrier : @bridge.V = @bridge.invoke(v_group.val, [
      v_head,
      @bridge.value("CMP retaining ring"),
    ])
    let v_wear : @bridge.V = @bridge.invoke(v_group.val, [
      v_carrier,
      @bridge.value("CMP removable polymer ring"),
      @bridge.value(0),
      v_bottom,
      @bridge.value(0),
    ])
    let v_inner : @bridge.V = @bridge.value(0.521)
    v_outer.val = @bridge.value(0.626)
    let v_count : @bridge.V = @bridge.value(12)
    v_pitch.val = @bridge.value(
      @bridge.number(v__t_a_u.val) / @bridge.number(v_count),
    )
    let v_half : @bridge.V = @bridge.value(0.021)
    let v_wall : @bridge.V = @bridge.value(0.021)
    let v_crown : @bridge.V = @bridge.value(0.043)
    let v_polymer : @bridge.V = @equipment_support.required(
      v_paint.val,
      "enamel",
    )
    let v_translucent : @bridge.V = @bridge.call(v_polymer, "clone", [])
    @bridge.put(v_translucent, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_translucent, "depthWrite", @bridge.value(false)) |> ignore
    @bridge.put(v_translucent, "opacity", @bridge.value(0.43)) |> ignore
    let v_slot_parts : @bridge.V = @bridge.list([])
    let v_metal : @bridge.V = @bridge.invoke(v_group.val, [
      v_carrier,
      @bridge.value("CMP steel ring backer"),
      @bridge.value(0),
      v_bottom,
      @bridge.value(0),
    ])
    let v_metals : @bridge.V = @bridge.invoke(v_annulus.val, [
      @bridge.value(0.641),
      v_inner,
    ])
    let v_bolts : @bridge.V = @bridge.invoke(v_group.val, [
      v_metal,
      @bridge.value("CMP retaining ring fasteners"),
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_83761 = true
      while true {
        if first_83761 {
          first_83761 = false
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
          @bridge.number(@bridge.add(v_i, @bridge.value(0.5))) *
          @bridge.number(v_pitch.val),
        )
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.585)) *
          @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
        )
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.585)) *
          @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
        )
        @bridge.call(@equipment_support.required(v_metals, "holes"), "push", [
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
              v_x,
              @bridge.value(-@bridge.number(v_z)),
              @bridge.value(0.013),
              @bridge.value(0),
              v__t_a_u.val,
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_bolts,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.13),
          v_z,
          @bridge.value(0.019),
          @bridge.value(0.078),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_bolts,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.163),
          v_z,
          @bridge.value(0.033),
          @bridge.value(0.014),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_bolts,
          @bridge.value("black"),
          v_x,
          @bridge.value(0.171),
          v_z,
          @bridge.value(0.014),
          @bridge.value(0.004),
          @bridge.value(0.007),
        ])
        |> ignore
      }
    }
    let v_backer : @bridge.V = @bridge.invoke(v_layer.val, [
      v_metal,
      @bridge.value("CMP steel backer with mounting bores"),
      v_metals,
      @bridge.value("steel"),
      @bridge.value(0.104),
      @bridge.value(0.051),
    ])
    let v_bond : @bridge.V = @bridge.invoke(v_layer.val, [
      v_wear,
      @bridge.value("CMP bonded ring interface"),
      @bridge.invoke(v_annulus.val, [@bridge.value(0.637), v_inner]),
      @bridge.value("gasket"),
      @bridge.value(0.098),
      @bridge.value(0.006),
    ])
    let v_roof : @bridge.V = @bridge.invoke(v_layer.val, [
      v_wear,
      @bridge.value("CMP continuous polymer band"),
      @bridge.invoke(v_annulus.val, [@bridge.value(0.637), v_inner]),
      @bridge.value("enamel"),
      v_crown,
      @bridge.value(0.055),
    ])
    @bridge.call(v_slot_parts, "push", [v_roof, v_bond]) |> ignore
    let v_pale_backing : @bridge.V = @bridge.call(
      @equipment_support.required(v_backer, "material"),
      "clone",
      [],
    )
    @bridge.put(v_pale_backing, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_pale_backing, "depthWrite", @bridge.value(false)) |> ignore
    @bridge.put(v_pale_backing, "opacity", @bridge.value(0.37)) |> ignore
    v_vertices.val = @bridge.list([])
    let v_slots : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_85672 = true
      while true {
        if first_85672 {
          first_85672 = false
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
        let v_a : @bridge.V = @bridge.invoke(v_slot_point.val, [
          v_i,
          v_half,
          v_outer.val,
          @bridge.value(0),
        ])
        let v_b : @bridge.V = @bridge.invoke(v_slot_point.val, [
          @bridge.add(v_i, @bridge.value(1)),
          @bridge.value(-@bridge.number(v_half)),
          v_outer.val,
          @bridge.value(0),
        ])
        let v_c : @bridge.V = @bridge.invoke(v_slot_point.val, [
          @bridge.add(v_i, @bridge.value(1)),
          @bridge.value(-@bridge.number(v_half)),
          v_inner,
          @bridge.value(0),
        ])
        let v_d : @bridge.V = @bridge.invoke(v_slot_point.val, [
          v_i,
          v_half,
          v_inner,
          @bridge.value(0),
        ])
        let v_land : @bridge.V = @bridge.call(
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Shape",
            ),
            [],
          ),
          "moveTo",
          [
            @equipment_support.required(v_a, "x"),
            @bridge.value(
              -@bridge.number(@equipment_support.required(v_a, "z")),
            ),
          ],
        )
        @bridge.invoke(v_circle_edge.val, [
          v_land,
          v_outer.val,
          v_a,
          v_b,
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(v_land, "lineTo", [
          @equipment_support.required(v_c, "x"),
          @bridge.value(-@bridge.number(@equipment_support.required(v_c, "z"))),
        ])
        |> ignore
        @bridge.invoke(v_circle_edge.val, [
          v_land,
          v_inner,
          v_c,
          v_d,
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(v_land, "closePath", []) |> ignore
        @bridge.call(v_slot_parts, "push", [
          @bridge.invoke(v_layer.val, [
            v_wear,
            @bridge.value("CMP ring contact land"),
            v_land,
            @bridge.value("enamel"),
            @bridge.value(0),
            v_crown,
          ]),
        ])
        |> ignore
        {
          let mut v_step : @bridge.V = @bridge.value(0)
          let mut first_86129 = true
          while true {
            if first_86129 {
              first_86129 = false
            } else {
              ({
                let prior = v_step
                ({
                  v_step = @bridge.add(v_step, @bridge.value(1))
                  v_step
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_step, @bridge.value(12), "<")),
              ) {
              break
            }
            let v_u : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_half))) *
              @bridge.number(
                @bridge.invoke(v_cos.val, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v__p_i.val) * @bridge.number(v_step),
                      ),
                    ) /
                    @bridge.number(@bridge.value(12)),
                  ),
                ]),
              ),
            )
            let v_v : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_half))) *
              @bridge.number(
                @bridge.invoke(v_cos.val, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v__p_i.val) *
                        @bridge.number(@bridge.add(v_step, @bridge.value(1))),
                      ),
                    ) /
                    @bridge.number(@bridge.value(12)),
                  ),
                ]),
              ),
            )
            let v_rising : @bridge.V = @bridge.value((v_offset : @bridge.V) => {
              @bridge.add(
                v_wall,
                @bridge.call(@bridge.global("Math"), "sqrt", [
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "pow", [
                          v_half,
                          @bridge.value(2),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "pow", [
                          v_offset,
                          @bridge.value(2),
                        ]),
                      ),
                    ),
                  ]),
                ]),
              )
            })
            let v_at : @bridge.V = @bridge.value((
              v_offset : @bridge.V,
              v_radius : @bridge.V,
            ) => {
              @bridge.invoke(v_slot_point.val, [
                v_i,
                v_offset,
                v_radius,
                @bridge.invoke(v_rising, [v_offset]),
              ])
            })
            let group_86400 : @bridge.V = @bridge.list([
              @bridge.invoke(v_at, [v_u, v_inner]),
              @bridge.invoke(v_at, [v_u, v_outer.val]),
              @bridge.invoke(v_at, [v_v, v_inner]),
              @bridge.invoke(v_at, [v_v, v_outer.val]),
            ])
            let v_inside_a : @bridge.V = @equipment_support.required(
              group_86400, "0",
            )
            let v_outside_a : @bridge.V = @equipment_support.required(
              group_86400, "1",
            )
            let v_inside_b : @bridge.V = @equipment_support.required(
              group_86400, "2",
            )
            let v_outside_b : @bridge.V = @equipment_support.required(
              group_86400, "3",
            )
            @bridge.invoke(v_quad.val, [
              v_inside_a, v_outside_a, v_outside_b, v_inside_b,
            ])
            |> ignore
            for
              item_86559 in @bridge.entries(
                @bridge.list([
                  @bridge.list([v_inside_a, v_inside_b]),
                  @bridge.list([v_outside_b, v_outside_a]),
                ]),
              ) {
              let group_86570 : @bridge.V = item_86559
              let v_start : @bridge.V = @equipment_support.required(
                group_86570, "0",
              )
              let v_end : @bridge.V = @equipment_support.required(
                group_86570, "1",
              )
              @bridge.invoke(v_quad.val, [
                v_start,
                v_end,
                @bridge.call(@bridge.call(v_end, "clone", []), "setY", [v_crown]),
                @bridge.call(@bridge.call(v_start, "clone", []), "setY", [
                  v_crown,
                ]),
              ])
              |> ignore
            }
          }
        }
        let v_from : @bridge.V = @bridge.invoke(v_slot_point.val, [
          v_i,
          @bridge.value(0),
          @bridge.value(0.684),
          @bridge.value(0.012),
        ])
        let v_to : @bridge.V = @bridge.invoke(v_slot_point.val, [
          v_i,
          @bridge.value(0),
          @bridge.value(0.517),
          @bridge.value(0.012),
        ])
        let v_dots : @bridge.V = @bridge.call(
          @bridge.list([@bridge.value(0), @bridge.value(1), @bridge.value(2)]),
          "map",
          [
            @bridge.value(() => {
              let v_dot : @bridge.V = @bridge.invoke(v_sphere.val, [
                v_carrier,
                @bridge.value("gold"),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.02),
              ])
              @bridge.put(
                v_dot,
                "name",
                @bridge.value("CMP slurry through ring groove"),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_dot, "userData"),
                "moving",
                @bridge.value(true),
              )
              |> ignore
              return v_dot
            }),
          ],
        )
        @bridge.call(v_slots, "push", [
          @bridge.object([("dots", v_dots), ("from", v_from), ("to", v_to)]),
        ])
        |> ignore
      }
    }
    let v_rounded : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferGeometry",
      ),
      [],
    )
    @bridge.call(v_rounded, "setAttribute", [
      @bridge.value("position"),
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Float32BufferAttribute",
        ),
        [v_vertices.val, @bridge.value(3)],
      ),
    ])
    |> ignore
    @bridge.call(v_rounded, "computeVertexNormals", []) |> ignore
    let v_tunnel : @bridge.V = @bridge.invoke(v_part.val, [
      v_wear,
      v_rounded,
      @bridge.value("enamel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      v_tunnel,
      "name",
      @bridge.value("CMP arched slurry groove ceilings"),
    )
    |> ignore
    let v_opaque_tunnel : @bridge.V = @bridge.call(v_polymer, "clone", [])
    @bridge.put(
      v_opaque_tunnel,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    let v_clear_tunnel : @bridge.V = @bridge.call(v_translucent, "clone", [])
    @bridge.put(
      v_clear_tunnel,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    let v_slurry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(16764515))])],
    )
    for item_87525 in @bridge.entries(v_slots) {
      let group_87536 : @bridge.V = item_87525
      let v_dots : @bridge.V = @equipment_support.required(group_87536, "dots")
      for item_87553 in @bridge.entries(v_dots) {
        let v_dot : @bridge.V = item_87553
        @bridge.put(v_dot, "material", v_slurry) |> ignore
      }
    }
    return @bridge.object([
      ("carrier", v_carrier),
      (
        "show",
        @bridge.value((
          v_phase : @bridge.V,
          v_flow : @bridge.V,
          v_exploded : @bridge.V,
        ) => {
          let v_clear : @bridge.V = @bridge.invoke(v_smoothstep.val, [
            v_exploded,
            @bridge.value(0),
            @bridge.value(0.57),
          ])
          @bridge.call(@equipment_support.required(v_wear, "position"), "set", [
            @bridge.value(
              @bridge.number(@bridge.value(0.74)) * @bridge.number(v_clear),
            ),
            @bridge.add(
              v_bottom,
              @bridge.value(
                @bridge.number(@bridge.value(0.41)) * @bridge.number(v_clear),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(1.13)) * @bridge.number(v_clear),
            ),
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_wear, "rotation"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(1.87))),
              ) *
              @bridge.number(
                @bridge.invoke(v_smoothstep.val, [
                  v_exploded,
                  @bridge.value(0.6),
                  @bridge.value(0.98),
                ]),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_bolts, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.18)) * @bridge.number(v_exploded),
            ),
          )
          |> ignore
          @bridge.put(
            v_backer,
            "material",
            if @bridge.truth(v_flow) {
              v_pale_backing
            } else {
              @equipment_support.required(v_paint.val, "steel")
            },
          )
          |> ignore
          @bridge.put(
            v_tunnel,
            "material",
            if @bridge.truth(v_flow) {
              v_clear_tunnel
            } else {
              v_opaque_tunnel
            },
          )
          |> ignore
          for item_87989 in @bridge.entries(v_slot_parts) {
            let v_piece : @bridge.V = item_87989
            @bridge.put(
              v_piece,
              "material",
              if @bridge.truth(v_flow) {
                v_translucent
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_piece, v_bond)),
                ) {
                @equipment_support.required(v_paint.val, "gasket")
              } else {
                v_polymer
              },
            )
            |> ignore
          }
          @bridge.call(v_slots, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_88118 : @bridge.V = arg_0
              let v_dots : @bridge.V = @equipment_support.required(
                group_88118, "dots",
              )
              let v_from : @bridge.V = @equipment_support.required(
                group_88118, "from",
              )
              let v_to : @bridge.V = @equipment_support.required(
                group_88118, "to",
              )
              @bridge.call(v_dots, "forEach", [
                @bridge.value((v_dot : @bridge.V, v_j : @bridge.V) => {
                  @bridge.put(v_dot, "visible", v_flow) |> ignore
                  if @bridge.truth(v_flow) {
                    @bridge.call(
                      @bridge.call(
                        @equipment_support.required(v_dot, "position"),
                        "copy",
                        [v_from],
                      ),
                      "lerp",
                      [
                        v_to,
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_phase) *
                                @bridge.number(@bridge.value(3.5)),
                              ),
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    v_i,
                                    @bridge.value(
                                      @bridge.number(v_j) *
                                      @bridge.number(@bridge.value(4)),
                                    ),
                                  ),
                                ) /
                                @bridge.number(v_count),
                              ),
                            ),
                          ) %
                          @bridge.number(@bridge.value(1)),
                        ),
                      ],
                    )
                    |> ignore
                    @bridge.put(
                      @equipment_support.required(v_dot, "position"),
                      "y",
                      @bridge.add(
                        @equipment_support.required(
                          @equipment_support.required(v_dot, "position"),
                          "y",
                        ),
                        v_bottom,
                      ),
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
              ])
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_polisher_cover.val = @bridge.value((
    v_shell : @bridge.V,
    v_frame : @bridge.V,
    v_top : @bridge.V,
  ) => {
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0.22),
        @bridge.value(1),
      ]),
    )
    |> ignore
    let v_outer : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Opta Quad enclosure and overhead header"),
    ])
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(v_top, @bridge.value(0.045)),
      @bridge.value(0),
      @bridge.value(6.84),
      @bridge.value(0.1),
      @bridge.value(3.54),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(1.684),
      @bridge.value(6.77),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("header"),
      @bridge.value(0.26),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.11))),
      @bridge.value(1.76),
      @bridge.value(6.24),
      @bridge.value(0.36),
      @bridge.value(0.096),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.66))),
      @bridge.value(1.75),
      @bridge.value(6.76),
      @bridge.value(0.74),
      @bridge.value(0.092),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(1.77),
      @bridge.value(1.75),
      @bridge.value(6.76),
      @bridge.value(0.42),
      @bridge.value(0.092),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0.61),
      @bridge.value(1.69),
      @bridge.value(6.77),
      @bridge.value(0.63),
      @bridge.value(0.1),
    ])
    |> ignore
    for
      item_89081 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.65))),
          @bridge.value(1.65),
        ]),
      ) {
      let v_x : @bridge.V = item_89081
      @bridge.invoke(v_box.val, [
        v_outer,
        @bridge.value("enamel"),
        v_x,
        @bridge.value(
          @bridge.number(v_top) - @bridge.number(@bridge.value(0.63)),
        ),
        @bridge.value(1.802),
        @bridge.value(3.19),
        @bridge.value(0.4),
        @bridge.value(0.017),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(3.38),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(0),
      @bridge.value(0.09),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(3.54),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(-@bridge.number(@bridge.value(1.73))),
      @bridge.value(6.73),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.44),
      @bridge.value(-@bridge.number(@bridge.value(1.65))),
      @bridge.value(6.64),
      @bridge.value(0.16),
      @bridge.value(0.15),
    ])
    |> ignore
    let v_dock : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Opta Quad front wafer-carrier docks"),
    ])
    for
      item_89425 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.46))),
            @bridge.value(-@bridge.number(@bridge.value(0.82))),
            @bridge.value(0.82),
            @bridge.value(2.46),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_89436 : @bridge.V = item_89425
      let v_index : @bridge.V = @equipment_support.required(group_89436, "0")
      let v_x : @bridge.V = @equipment_support.required(group_89436, "1")
      @bridge.invoke(v_wet_load_port.val, [
        v_dock,
        @bridge.add(v_index, @bridge.value(1)),
        v_x,
        @bridge.value(1.76),
        @bridge.value(true),
      ])
      |> ignore
    }
    let v_panels : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Opta Quad paired maintenance panels"),
    ])
    @bridge.invoke(v_box.val, [
      v_panels,
      @bridge.value("gasket"),
      @bridge.value(-@bridge.number(@bridge.value(3.36))),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(0),
      @bridge.value(0.08),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(3.55),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_panels,
      @bridge.value("header"),
      @bridge.value(-@bridge.number(@bridge.value(3.405))),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      @bridge.value(0.065),
      @bridge.value(0.64),
      @bridge.value(2.82),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_panels,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(3.42))),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(1.41),
      @bridge.value(0.112),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(0.7),
    ])
    |> ignore
    {
      let mut v_rung : @bridge.V = @bridge.value(0)
      let mut first_89823 = true
      while true {
        if first_89823 {
          first_89823 = false
        } else {
          ({
            let prior = v_rung
            ({
              v_rung = @bridge.add(v_rung, @bridge.value(1))
              v_rung
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_rung, @bridge.value(9), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_panels,
          @bridge.value("steel"),
          @bridge.value(-@bridge.number(@bridge.value(3.484))),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_top) - @bridge.number(@bridge.value(0.14)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.081)) * @bridge.number(v_rung),
              ),
            ),
          ),
          @bridge.value(1.42),
          @bridge.value(0.028),
          @bridge.value(0.019),
          @bridge.value(0.49),
        ])
        |> ignore
      }
    }
    for
      item_89948 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.32))),
            @bridge.value(0.78),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.46))),
            @bridge.value(0.88),
          ]),
          @bridge.list([@bridge.value(0.52), @bridge.value(1.04)]),
        ]),
      ) {
      let group_89959 : @bridge.V = item_89948
      let v_center : @bridge.V = @equipment_support.required(group_89959, "0")
      let v_width : @bridge.V = @equipment_support.required(group_89959, "1")
      for
        item_90021 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(0.68), @bridge.value(0.64)]),
            @bridge.list([@bridge.value(1.61), @bridge.value(1.02)]),
          ]),
        ) {
        let group_90032 : @bridge.V = item_90021
        let v_y : @bridge.V = @equipment_support.required(group_90032, "0")
        let v_height : @bridge.V = @equipment_support.required(group_90032, "1")
        let v_door : @bridge.V = @bridge.invoke(v_group.val, [
          v_panels,
          @bridge.value("Hinged Opta service door"),
          @bridge.value(-@bridge.number(@bridge.value(3.42))),
          v_y,
          v_center,
        ])
        @bridge.invoke(v_box.val, [
          v_door,
          @bridge.value("light"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.081),
          v_height,
          @bridge.value(
            @bridge.number(v_width) - @bridge.number(@bridge.value(0.036)),
          ),
        ])
        |> ignore
        for
          item_90210 in @bridge.entries(
            @bridge.call(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.32))),
                @bridge.value(0.32),
              ]),
              "map",
              [
                @bridge.value((v_fraction : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(v_fraction) * @bridge.number(v_height),
                  )
                }),
              ],
            ),
          ) {
          let v_yy : @bridge.V = item_90210
          @bridge.invoke(v_box.val, [
            v_door,
            @bridge.value("steel"),
            @bridge.value(-@bridge.number(@bridge.value(0.05))),
            v_yy,
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_width))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(0.055),
            ),
            @bridge.value(0.029),
            @bridge.value(0.068),
            @bridge.value(0.042),
          ])
          |> ignore
        }
        let v_handle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.141)),
        )
        @bridge.invoke(v_pipe.val, [
          v_door,
          @bridge.value("black"),
          @bridge.value(0.032),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.046))),
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              v_handle,
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.126))),
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              v_handle,
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.126))),
              @bridge.value(0.16),
              v_handle,
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.046))),
              @bridge.value(0.16),
              v_handle,
            ]),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_door,
          @bridge.value("gasket"),
          @bridge.value(-@bridge.number(@bridge.value(0.047))),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.102)),
          ),
          v_handle,
          @bridge.value(0.047),
          @bridge.value(0.019),
          @bridge.value("x"),
        ])
        |> ignore
      }
    }
    let v_vent : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Opta Quad vent housing and inspection cap"),
      @bridge.value(-@bridge.number(@bridge.value(3.03))),
      v_top,
      @bridge.value(1.34),
    ])
    @bridge.invoke(v_box.val, [
      v_vent,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.33),
      @bridge.value(0.53),
    ])
    |> ignore
    {
      let mut v_rung : @bridge.V = @bridge.value(0)
      let mut first_90720 = true
      while true {
        if first_90720 {
          first_90720 = false
        } else {
          ({
            let prior = v_rung
            ({
              v_rung = @bridge.add(v_rung, @bridge.value(1))
              v_rung
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_rung, @bridge.value(5), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_vent,
          @bridge.value("black"),
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
          @bridge.add(
            @bridge.value(0.052),
            @bridge.value(
              @bridge.number(@bridge.value(0.043)) * @bridge.number(v_rung),
            ),
          ),
          @bridge.value(0),
          @bridge.value(0.025),
          @bridge.value(0.011),
          @bridge.value(0.37),
        ])
        |> ignore
      }
    }
    for
      item_90833 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(-@bridge.number(@bridge.value(1.3))),
        ]),
      ) {
      let v_z : @bridge.V = item_90833
      for
        item_90869 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.84))),
            @bridge.value(-@bridge.number(@bridge.value(2.48))),
          ]),
        ) {
        let v_x : @bridge.V = item_90869
        @bridge.invoke(v_disc.val, [
          v_outer,
          @bridge.value("steel"),
          v_x,
          @bridge.add(v_top, @bridge.value(0.139)),
          v_z,
          @bridge.value(0.04),
          @bridge.value(0.19),
        ])
        |> ignore
      }
      @bridge.invoke(v_disc.val, [
        v_outer,
        @bridge.value("steel"),
        @bridge.value(-@bridge.number(@bridge.value(2.66))),
        @bridge.add(v_top, @bridge.value(0.216)),
        v_z,
        @bridge.value(0.47),
        @bridge.value(0.044),
      ])
      |> ignore
    }
    let v_status : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Opta Quad end status column"),
      @bridge.value(3.3),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.58))),
      @bridge.value(1.844),
    ])
    @bridge.invoke(v_disc.val, [
      v_status,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.38))),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(0.23),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_status,
      @bridge.value("stop"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.259))),
      @bridge.value(0),
      @bridge.value(0.105),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_status,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.017))),
      @bridge.value(0),
      @bridge.value(0.105),
      @bridge.value(0.37),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_status,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.18),
      @bridge.value(0),
      @bridge.value(0.114),
      @bridge.value(0.041),
    ])
    |> ignore
    @bridge.missing
  })
  v_cmp_optical_window.val = @bridge.value((
    v_basin : @bridge.V,
    v_pad : @bridge.V,
    v_platen_mount : @bridge.V,
    v_pad_top : @bridge.V,
  ) => {
    let v_radius : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_opening : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_plate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_plate.val = @bridge.value((
      v_parent : @bridge.V,
      v_color : @bridge.V,
      v_outer : @bridge.V,
      v_inner : @bridge.V,
      v_y : @bridge.V,
      v_height : @bridge.V,
      v_name : @bridge.V,
    ) => {
      let v_face : @bridge.V = @bridge.call(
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
          v_outer,
          @bridge.value(0),
          v__t_a_u.val,
        ],
      )
      if @bridge.truth(v_inner) {
        @bridge.call(@equipment_support.required(v_face, "holes"), "push", [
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
              v_inner,
              @bridge.value(0),
              v__t_a_u.val,
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
      }
      @bridge.call(@equipment_support.required(v_face, "holes"), "push", [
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
            v_radius.val,
            @bridge.value(0),
            v_opening.val,
            @bridge.value(0),
            v__t_a_u.val,
            @bridge.value(true),
          ],
        ),
      ])
      |> ignore
      let v_mesh : @bridge.V = @bridge.invoke(v_part.val, [
        v_parent,
        @equipment_shapes.extrude(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_face,
            @bridge.object([
              ("depth", v_height),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(32)),
            ]),
          ],
        ),
        v_color,
        @bridge.value(0),
        v_y,
        @bridge.value(0),
      ])
      @bridge.put(v_mesh, "name", v_name) |> ignore
      @bridge.put(
        @equipment_support.required(v_mesh, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      return v_mesh
    })
    v_radius.val = @bridge.value(0.622)
    v_opening.val = @bridge.value(0.067)
    let v_band : @bridge.V = @bridge.list([
      @bridge.value(0.552),
      @bridge.value(0.694),
    ])
    let v_backing : @bridge.V = @bridge.invoke(v_plate.val, [
      v_platen_mount,
      @bridge.value("steel"),
      @bridge.value(1.41),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.085))),
      @bridge.value(0.19),
      @bridge.value("CMP platen with optical bore"),
    ])
    @bridge.put(
      @equipment_support.required(v_backing, "rotation"),
      "order",
      @bridge.value("YXZ"),
    )
    |> ignore
    let v_insert_band : @bridge.V = @bridge.invoke(v_plate.val, [
      v_pad,
      @bridge.value("pad"),
      @equipment_support.required(v_band, @bridge.text(@bridge.value(1))),
      @equipment_support.required(v_band, @bridge.text(@bridge.value(0))),
      @bridge.value(0.0945),
      @bridge.value(
        @bridge.number(v_pad_top) - @bridge.number(@bridge.value(0.0945)),
      ),
      @bridge.value("CMP pad band with optical bore"),
    ])
    let v_window : @bridge.V = @bridge.invoke(v_disc.val, [
      v_pad,
      @bridge.value("water"),
      v_radius.val,
      @bridge.value(
        @bridge.number(@bridge.add(v_pad_top, @bridge.value(0.0945))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.value(2)) * @bridge.number(v_opening.val),
      ),
      @bridge.value(
        @bridge.number(v_pad_top) - @bridge.number(@bridge.value(0.0945)),
      ),
    ])
    @bridge.put(
      v_window,
      "name",
      @bridge.value("CMP rotating flush optical window"),
    )
    |> ignore
    @bridge.put(
      v_window,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "water"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_window, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_window, "material"),
      "opacity",
      @bridge.value(0.54),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_window, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    let v_indicator : @bridge.V = @bridge.invoke(v_box.val, [
      v_pad,
      @bridge.value("gold"),
      v_radius.val,
      @bridge.value(0.209),
      @bridge.value(0.092),
      @bridge.value(0.08),
      @bridge.value(0.018),
      @bridge.value(0.025),
    ])
    @bridge.put(
      v_indicator,
      "name",
      @bridge.value("Optical window timing fiducial"),
    )
    |> ignore
    let v_sensor : @bridge.V = @bridge.invoke(v_group.val, [
      v_basin,
      @bridge.value("Stationary CMP source and detector"),
      v_radius.val,
      @bridge.value(-@bridge.number(@bridge.value(0.119))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("frame"),
      @bridge.value(0.135),
      @bridge.value(-@bridge.number(@bridge.value(0.018))),
      @bridge.value(0),
      @bridge.value(0.48),
      @bridge.value(0.056),
      @bridge.value(0.215),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.026),
      @bridge.value(0),
      @bridge.value(0.143),
      @bridge.value(0.064),
      @bridge.value(0.142),
    ])
    |> ignore
    let v_splitter : @bridge.V = @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0.037),
      @bridge.value(0),
      @bridge.value(0.068),
      @bridge.value(0.058),
      @bridge.value(0.066),
    ])
    @bridge.put(
      @equipment_support.required(v_splitter, "rotation"),
      "z",
      @bridge.value(
        @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(4)),
      ),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("teal"),
      @bridge.value(0.206),
      @bridge.value(0.028),
      @bridge.value(0),
      @bridge.value(0.119),
      @bridge.value(0.065),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.012),
      @bridge.value(0.126),
      @bridge.value(0.11),
      @bridge.value(0.068),
      @bridge.value(0.092),
    ])
    |> ignore
    for
      item_92883 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.036),
          @bridge.value(0.104),
          @bridge.value(0.18),
        ]),
      ) {
      let v_x : @bridge.V = item_92883
      @bridge.invoke(v_disc.val, [
        v_sensor,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.028),
        @bridge.value(0),
        @bridge.value(0.05),
        @bridge.value(0.048),
        @bridge.value("x"),
      ])
      |> ignore
    }
    @bridge.invoke(v_pipe.val, [
      v_sensor,
      @bridge.value("gold"),
      @bridge.value(0.014),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.25),
          @bridge.value(0.021),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.34),
          @bridge.value(0.021),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.37),
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          @bridge.value(0.2),
        ]),
        @bridge.list([
          @bridge.value(0.41),
          @bridge.value(-@bridge.number(@bridge.value(0.04))),
          @bridge.value(0.27),
        ]),
      ]),
    ])
    |> ignore
    let v_ray : @bridge.V = @bridge.invoke(v_group.val, [
      v_sensor,
      @bridge.value("CMP gated incidence and reflectance"),
    ])
    let v_incoming : @bridge.V = @bridge.invoke(v_disc.val, [
      v_ray,
      @bridge.value("gold"),
      @bridge.value(-@bridge.number(@bridge.value(0.01))),
      @bridge.value(0.181),
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0.278),
    ])
    let v_reflected : @bridge.V = @bridge.invoke(v_disc.val, [
      v_ray,
      @bridge.value("water"),
      @bridge.value(0.01),
      @bridge.value(0.181),
      @bridge.value(0),
      @bridge.value(0.017),
      @bridge.value(0.278),
    ])
    let v_branch : @bridge.V = @bridge.invoke(v_disc.val, [
      v_ray,
      @bridge.value("water"),
      @bridge.value(0.001),
      @bridge.value(0.041),
      @bridge.value(0.073),
      @bridge.value(0.016),
      @bridge.value(0.121),
      @bridge.value("z"),
    ])
    let v_spot : @bridge.V = @bridge.invoke(v_disc.val, [
      v_ray,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(0.319),
      @bridge.value(0),
      @bridge.value(0.064),
      @bridge.value(0.008),
    ])
    for
      item_93351 in @bridge.entries(
        @bridge.list([v_incoming, v_reflected, v_branch, v_spot]),
      ) {
      let v_mesh : @bridge.V = item_93351
      @bridge.put(
        v_mesh,
        "material",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshBasicMaterial",
          ),
          [
            @bridge.object([
              (
                "color",
                @equipment_support.required(
                  @equipment_support.required(v_mesh, "material"),
                  "color",
                ),
              ),
            ]),
          ],
        ),
      )
      |> ignore
    }
    return @bridge.object([
      ("backing", v_backing),
      ("band", v_band),
      ("insertBand", v_insert_band),
      (
        "animate",
        @bridge.value((
          v_active : @bridge.V,
          v_selected : @bridge.V,
          v_contact : @bridge.V,
        ) => {
          @bridge.put(v_sensor, "visible", v_selected) |> ignore
          let v_separation : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_radius.val),
              ),
            ) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.invoke(v_sin.val, [
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_pad, "rotation"),
                        "y",
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ]),
              ]),
            ),
          )
          @bridge.put(
            v_ray,
            "visible",
            @bridge.and_then(@bridge.and_then(v_active, () => v_contact), () => {
              @bridge.value(
                @bridge.compare(
                  v_separation,
                  @bridge.value(
                    @bridge.number(v_opening.val) *
                    @bridge.number(@bridge.value(0.63)),
                  ),
                  "<",
                ),
              )
            }),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_build_polisher.val = @bridge.value(() => {
    let v_platen : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pad_top : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_grooved_pad : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pad_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_head_lift : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_head : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_zones : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ring_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_retaining_ring : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wafer_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sample : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_profile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_initial : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_finished : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_film_zones : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_film : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_head : Ref[@bridge.V] = Ref(@bridge.missing)
    v_grooved_pad.val = @bridge.value((
      v_inner : @bridge.V,
      v_outer : @bridge.V,
      v_radii : @bridge.V,
    ) => {
      let v_profile : @bridge.V = @bridge.list([
        @bridge.invoke(v__v.val, [
          v_inner,
          @bridge.value(0.0945),
          @bridge.value(0),
        ]),
        @bridge.invoke(v__v.val, [
          v_outer,
          @bridge.value(0.0945),
          @bridge.value(0),
        ]),
        @bridge.invoke(v__v.val, [v_outer, v_pad_top.val, @bridge.value(0)]),
      ])
      for item_94524 in @bridge.entries(v_radii) {
        let v_r : @bridge.V = item_94524
        @bridge.call(v_profile, "push", [
          @bridge.invoke(v__v.val, [
            @bridge.add(v_r, @bridge.value(0.012)),
            v_pad_top.val,
            @bridge.value(0),
          ]),
          @bridge.invoke(v__v.val, [
            @bridge.add(v_r, @bridge.value(0.01)),
            @bridge.value(
              @bridge.number(v_pad_top.val) -
              @bridge.number(@bridge.value(0.013)),
            ),
            @bridge.value(0),
          ]),
          @bridge.invoke(v__v.val, [
            @bridge.value(
              @bridge.number(v_r) - @bridge.number(@bridge.value(0.01)),
            ),
            @bridge.value(
              @bridge.number(v_pad_top.val) -
              @bridge.number(@bridge.value(0.013)),
            ),
            @bridge.value(0),
          ]),
          @bridge.invoke(v__v.val, [
            @bridge.value(
              @bridge.number(v_r) - @bridge.number(@bridge.value(0.012)),
            ),
            v_pad_top.val,
            @bridge.value(0),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_profile, "push", [
        @bridge.invoke(v__v.val, [v_inner, v_pad_top.val, @bridge.value(0)]),
        @bridge.invoke(v__v.val, [
          v_inner,
          @bridge.value(0.0945),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      return @bridge.invoke(v_part.val, [
        v_platen.val,
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          v_profile,
          @bridge.value(64),
        ]),
        @bridge.value("pad"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
    })
    v_update_film.val = @bridge.value((
      v_progress : @bridge.V,
      v_show : @bridge.V,
    ) => {
      @bridge.put(v_profile.val, "visible", v_show) |> ignore
      for
        item_98702 in @bridge.entries(
          @bridge.call(v_film_zones.val, "entries", []),
        ) {
        let group_98713 : @bridge.V = item_98702
        let v_index : @bridge.V = @equipment_support.required(group_98713, "0")
        let group_98720 : @bridge.V = @equipment_support.required(
          group_98713, "1",
        )
        let v_layer : @bridge.V = @equipment_support.required(
          group_98720, "layer",
        )
        let v_height : @bridge.V = @equipment_support.required(
          group_98720, "height",
        )
        let v_before : @bridge.V = @bridge.add(
          @equipment_support.required(v_initial.val, @bridge.text(v_index)),
          @bridge.or_else(
            @equipment_support.required(
              @equipment_support.required(v_layer, "userData"),
              "baselineDrift",
            ),
            () => @bridge.value(0),
          ),
        )
        let v_after : @bridge.V = @bridge.add(
          @equipment_support.required(v_finished.val, @bridge.text(v_index)),
          @bridge.or_else(
            @equipment_support.required(
              @equipment_support.required(v_layer, "userData"),
              "polishDrift",
            ),
            () => @bridge.value(0),
          ),
        )
        let v_thickness : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(0.0001),
            @bridge.invoke(v_lerp.val, [v_before, v_after, v_progress]),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_layer, "scale"),
          "y",
          @bridge.value(
            @bridge.number(v_thickness) /
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_sample.val, "scale"),
                "y",
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_layer, "position"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.5)))) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_layer, "scale"),
                    "y",
                  ),
                ) *
                @bridge.number(@bridge.value(0.5)),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_height, "scale"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_thickness),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_height, "position"),
          "y",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_height, "scale"),
                "y",
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
    v_run_head.val = @bridge.value((
      v_phase : @bridge.V,
      v_active : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_platen_until : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(0.81)
      })
      @bridge.put(
        @equipment_support.required(v_bridge.val, "rotation"),
        "y",
        @bridge.value(0),
      )
      |> ignore
      let v_stroke : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_bridge.val, "position"),
                  "y",
                ),
              ) -
              @bridge.number(@bridge.value(0.34)),
            ),
            v_wafer_bottom.val,
          ),
        ) -
        @bridge.number(v_pad_y.val),
      )
      let v_approach : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.07),
            @bridge.value(0.36),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.81),
            @bridge.value(0.99),
          ]),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_head_lift.val, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.34)))) -
          @bridge.number(
            @bridge.value(@bridge.number(v_stroke) * @bridge.number(v_approach)),
          ),
        ),
      )
      |> ignore
      let v_preload : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.07),
            @bridge.value(0.27),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.83),
            @bridge.value(0.98),
          ]),
        ),
      )
      if @bridge.truth(v_active) {
        @bridge.put(
          @equipment_support.required(v_retaining_ring.val, "position"),
          "y",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.074))),
              ) *
              @bridge.number(v_preload),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_pad_y.val) -
                      @bridge.number(
                        @equipment_support.required(
                          @equipment_support.required(v_bridge.val, "position"),
                          "y",
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_head_lift.val, "position"),
                      "y",
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_ring_bottom.val),
            ),
          ]),
        )
        |> ignore
      }
      let v_turn : @bridge.V = @bridge.invoke(v_smoothstep.val, [
        v_phase,
        @bridge.value(0.36),
        @bridge.value(0.81),
      ])
      @bridge.put(
        @equipment_support.required(v_head.val, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(2)),
            ),
          ) *
          @bridge.number(v_turn),
        ),
      )
      |> ignore
      for
        item_99950 in @bridge.entries(@bridge.call(v_zones.val, "entries", [])) {
        let group_99961 : @bridge.V = item_99950
        let v_i : @bridge.V = @equipment_support.required(group_99961, "0")
        let group_99964 : @bridge.V = @equipment_support.required(
          group_99961, "1",
        )
        let v_pocket : @bridge.V = @equipment_support.required(
          group_99964, "pocket",
        )
        let v_volume : @bridge.V = @equipment_support.required(
          group_99964, "volume",
        )
        let v_pressure : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.add(
                @bridge.value(0.28),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.015)),
                ),
              ),
              @bridge.add(
                @bridge.value(0.4),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.02)),
                ),
              ),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.79),
              @bridge.value(0.91),
            ]),
          ),
        )
        @bridge.put(
          @equipment_support.required(v_pocket, "scale"),
          "y",
          @bridge.add(
            @bridge.value(0.74),
            @bridge.value(
              @bridge.number(@bridge.value(0.26)) * @bridge.number(v_pressure),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_volume, "material"),
          "opacity",
          @bridge.add(
            @bridge.value(0.25),
            @bridge.value(
              @bridge.number(@bridge.value(0.36)) * @bridge.number(v_pressure),
            ),
          ),
        )
        |> ignore
      }
      @bridge.invoke(v_update_film.val, [
        @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.4),
          @bridge.value(0.79),
        ]),
        v_active,
      ])
      |> ignore
      if @bridge.truth(v_active) {
        @bridge.put(
          @equipment_support.required(v_platen.val, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v__t_a_u.val))) *
                @bridge.number(@bridge.value(1.5)),
              ),
            ) *
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.36),
                v_platen_until,
              ]),
            ),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
    let v_rig : @bridge.V = @bridge.invoke(v_mechanical_rig.val, [
      @bridge.value("CP-10 CMP and brush clean"),
      @bridge.value(3.15),
      v_polisher_cover.val,
    ])
    let group_93915 : @bridge.V = v_rig
    let v_root : @bridge.V = @equipment_support.required(group_93915, "root")
    let v_basin : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Platen and spindle frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.93))),
      @bridge.value(0.97),
      @bridge.value(0.02),
    ])
    @bridge.invoke(v_box.val, [
      v_basin,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.41))),
      @bridge.value(0),
      @bridge.value(3.51),
      @bridge.value(0.54),
      @bridge.value(2.98),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_basin,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.13))),
      @bridge.value(0),
      @bridge.value(3.24),
      @bridge.value(2.76),
    ])
    |> ignore
    @bridge.invoke(v_motor.val, [
      v_basin,
      @bridge.value(-@bridge.number(@bridge.value(0.26))),
      @bridge.value(0.42),
      @bridge.value(0.43),
    ])
    |> ignore
    let v_platen_mount : @bridge.V = @bridge.invoke(v_group.val, [
      v_basin,
      @bridge.value("Platen bearing cartridge"),
    ])
    @bridge.invoke(v_fastener_ring.val, [
      v_platen_mount,
      @bridge.value("gold"),
      @bridge.value(0.129),
      @bridge.value(1.32),
      @bridge.value(14),
    ])
    |> ignore
    v_platen.val = @bridge.invoke(v_group.val, [
      v_platen_mount,
      @bridge.value("Grooved polishing pad"),
    ])
    v_pad_top.val = @bridge.value(0.1995)
    let v_optics : @bridge.V = @bridge.invoke(v_cmp_optical_window.val, [
      v_basin,
      v_platen.val,
      v_platen_mount,
      v_pad_top.val,
    ])
    let v_pad : @bridge.V = @bridge.invoke(v_grooved_pad.val, [
      @bridge.value(0),
      @equipment_support.required(
        @equipment_support.required(v_optics, "band"),
        @bridge.text(@bridge.value(0)),
      ),
      @bridge.list([
        @bridge.value(0.53),
        @bridge.value(0.37),
        @bridge.value(0.21),
      ]),
    ])
    @bridge.put(v_pad, "name", @bridge.value("CMP pad contact surface"))
    |> ignore
    let v_outer_pad : @bridge.V = @bridge.invoke(v_grooved_pad.val, [
      @equipment_support.required(
        @equipment_support.required(v_optics, "band"),
        @bridge.text(@bridge.value(1)),
      ),
      @bridge.value(1.255),
      @bridge.list([
        @bridge.value(1.2),
        @bridge.value(1.06),
        @bridge.value(0.89),
        @bridge.value(0.71),
      ]),
    ])
    v_pad_y.val = @bridge.add(
      @equipment_support.required(
        @equipment_support.required(v_basin, "position"),
        "y",
      ),
      v_pad_top.val,
    )
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_94992 = true
      while true {
        if first_94992 {
          first_94992 = false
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
            @bridge.value(@bridge.compare(v_index, @bridge.value(12), "<")),
          ) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_index) * @bridge.number(v__t_a_u.val),
            ),
          ) /
          @bridge.number(@bridge.value(12)),
        )
        let v_mark : @bridge.V = @bridge.invoke(v_box.val, [
          v_platen.val,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ) {
            @bridge.value("gold")
          } else {
            @bridge.value("groove")
          },
          @bridge.value(
            @bridge.number(@bridge.invoke(v_cos.val, [v_angle])) *
            @bridge.number(@bridge.value(1.225)),
          ),
          @bridge.value(0.211),
          @bridge.value(
            @bridge.number(@bridge.invoke(v_sin.val, [v_angle])) *
            @bridge.number(@bridge.value(1.225)),
          ),
          @bridge.value(0.047),
          @bridge.value(0.018),
          @bridge.value(0.034),
        ])
        @bridge.put(
          @equipment_support.required(v_mark, "rotation"),
          "y",
          @bridge.value(-@bridge.number(v_angle)),
        )
        |> ignore
      }
    }
    let v_platen_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("抛光盘与主轴"),
      @bridge.value(
        "抛光垫装在独立主轴上，环槽帮助浆料分布。外缘标记可看出转盘与载头的相对旋转。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.94))),
        @bridge.value(1.18),
        @bridge.value(0.02),
      ]),
      @bridge.value((v_phase : @bridge.V) => {
        @bridge.put(
          @equipment_support.required(v_platen.val, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_phase))) *
                @bridge.number(v__t_a_u.val),
              ),
            ) *
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    @bridge.invoke(v_platen_assembly, [
      v_platen.val,
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.45),
    ])
    |> ignore
    @bridge.invoke(v_platen_assembly, [
      v_platen_mount,
      @bridge.value(-@bridge.number(@bridge.value(0.15))),
      @bridge.value(0.27),
      @bridge.value(0),
    ])
    |> ignore
    v_bridge.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Carrier head swing bridge"),
      @bridge.value(-@bridge.number(@bridge.value(1.08))),
      @bridge.value(2.36),
      @bridge.value(-@bridge.number(@bridge.value(0.93))),
    ])
    @bridge.invoke(v_box.val, [
      v_bridge.val,
      @bridge.value("panel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.33))),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(1.55),
      @bridge.value(0.36),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bridge.val,
      @bridge.value("steel"),
      @bridge.value(0.38),
      @bridge.value(0.1),
      @bridge.value(0.42),
      @bridge.value(1.46),
      @bridge.value(0.25),
      @bridge.value(1.1),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_bridge.val,
      @bridge.value(0.38),
      @bridge.value(0.247),
      @bridge.value(0.42),
      @bridge.value(1.25),
      @bridge.value(0.84),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_bridge.val,
      @bridge.value("frame"),
      @bridge.value(0.46),
      @bridge.value(-@bridge.number(@bridge.value(0.19))),
      @bridge.value(0.85),
      @bridge.value(0.4),
      @bridge.value(0.47),
    ])
    |> ignore
    v_head_lift.val = @bridge.invoke(v_group.val, [
      v_bridge.val,
      @bridge.value("Carrier head Z actuator"),
      @bridge.value(0.46),
      @bridge.value(-@bridge.number(@bridge.value(0.34))),
      @bridge.value(0.85),
    ])
    @bridge.invoke(v_disc.val, [
      v_head_lift.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.06),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0.55),
    ])
    |> ignore
    v_head.val = @bridge.invoke(v_group.val, [
      v_head_lift.val,
      @bridge.value("Rotating pressure zones"),
    ])
    let v_section : @bridge.V = @bridge.value((
      v_parent : @bridge.V,
      v_color : @bridge.V,
      v_profile : @bridge.V,
      arg_3 : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_start : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value(
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
        )
      })
      let v_sweep : @bridge.V = @bridge.defaulted(arg_4, () => v__p_i.val)
      let v_segments : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(3),
        @bridge.call(@bridge.global("Math"), "ceil", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(30)) * @bridge.number(v_sweep),
              ),
            ) /
            @bridge.number(v__p_i.val),
          ),
        ]),
      ])
      let v_geometry : @bridge.V = @bridge.invoke(
        @bridge.value(@equipment_shapes.lathe),
        [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_96215 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_96215, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_96215, "1",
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
          v_segments,
          v_start,
          v_sweep,
        ],
      )
      let v_material : @bridge.V = @bridge.call(
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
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
      let v_surface : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_geometry, v_material],
      )
      @bridge.call(v_parent, "add", [v_surface]) |> ignore
      return v_surface
    })
    @bridge.invoke(v_disc.val, [
      v_head.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.135))),
      @bridge.value(0),
      @bridge.value(0.85),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_section, [
      v_head.val,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.1),
          @bridge.value(-@bridge.number(@bridge.value(0.178))),
        ]),
        @bridge.list([
          @bridge.value(0.59),
          @bridge.value(-@bridge.number(@bridge.value(0.178))),
        ]),
        @bridge.list([
          @bridge.value(0.595),
          @bridge.value(-@bridge.number(@bridge.value(0.325))),
        ]),
        @bridge.list([
          @bridge.value(0.51),
          @bridge.value(-@bridge.number(@bridge.value(0.325))),
        ]),
        @bridge.list([
          @bridge.value(0.1),
          @bridge.value(-@bridge.number(@bridge.value(0.235))),
        ]),
        @bridge.list([
          @bridge.value(0.1),
          @bridge.value(-@bridge.number(@bridge.value(0.178))),
        ]),
      ]),
    ])
    |> ignore
    let v_backing : @bridge.V = @bridge.invoke(v_group.val, [
      v_head.val,
      @bridge.value("Substrate backing membrane"),
    ])
    @bridge.invoke(v_disc.val, [
      v_backing,
      @bridge.value("violet"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.474))),
      @bridge.value(0),
      @bridge.value(1.036),
      @bridge.value(0.032),
    ])
    |> ignore
    v_zones.val = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(0.025),
          @bridge.value(0.167),
          @bridge.value("amber"),
        ]),
        @bridge.list([
          @bridge.value(0.188),
          @bridge.value(0.333),
          @bridge.value("teal"),
        ]),
        @bridge.list([
          @bridge.value(0.354),
          @bridge.value(0.509),
          @bridge.value("gold"),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_96789 : @bridge.V = arg_0
          let v_inner : @bridge.V = @equipment_support.required(
            group_96789, "0",
          )
          let v_outer : @bridge.V = @equipment_support.required(
            group_96789, "1",
          )
          let v_color : @bridge.V = @equipment_support.required(
            group_96789, "2",
          )
          let v_pocket : @bridge.V = @bridge.invoke(v_group.val, [
            v_backing,
            @bridge.value("CMP pressure chamber"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.457))),
            @bridge.value(0),
          ])
          let v_volume : @bridge.V = @bridge.invoke(v_section, [
            v_pocket,
            v_color,
            @bridge.list([
              @bridge.list([v_inner, @bridge.value(0)]),
              @bridge.list([v_inner, @bridge.value(0.105)]),
              @bridge.list([v_outer, @bridge.value(0.105)]),
              @bridge.list([v_outer, @bridge.value(0)]),
              @bridge.list([v_inner, @bridge.value(0)]),
            ]),
            @bridge.value(
              @bridge.number(@bridge.value(0.55)) * @bridge.number(v__p_i.val),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.9)) * @bridge.number(v__p_i.val),
            ),
          ])
          @bridge.put(
            @equipment_support.required(v_volume, "material"),
            "transparent",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_volume, "material"),
            "depthWrite",
            @bridge.value(false),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_volume, "material"),
            "opacity",
            @bridge.value(0.38),
          )
          |> ignore
          @bridge.invoke(v_section, [
            v_backing,
            @bridge.value("violet"),
            @bridge.list([
              @bridge.list([
                v_outer,
                @bridge.value(-@bridge.number(@bridge.value(0.468))),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_outer) - @bridge.number(@bridge.value(0.013)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.38))),
              ]),
              @bridge.list([
                @bridge.add(v_outer, @bridge.value(0.006)),
                @bridge.value(-@bridge.number(@bridge.value(0.351))),
              ]),
              @bridge.list([
                @bridge.add(v_outer, @bridge.value(0.017)),
                @bridge.value(-@bridge.number(@bridge.value(0.355))),
              ]),
              @bridge.list([
                @bridge.add(v_outer, @bridge.value(0.009)),
                @bridge.value(-@bridge.number(@bridge.value(0.468))),
              ]),
            ]),
            @bridge.value(
              @bridge.number(@bridge.value(0.51)) * @bridge.number(v__p_i.val),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.98)) * @bridge.number(v__p_i.val),
            ),
          ])
          |> ignore
          let v_feed_radius : @bridge.V = @bridge.value(
            @bridge.number(@bridge.add(v_inner, v_outer)) /
            @bridge.number(@bridge.value(2)),
          )
          @bridge.invoke(v_disc.val, [
            v_head.val,
            v_color,
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.319))),
            @bridge.value(-@bridge.number(v_feed_radius)),
            @bridge.value(0.045),
            @bridge.value(0.15),
          ])
          |> ignore
          @bridge.invoke(v_pipe.val, [
            v_head.val,
            v_color,
            @bridge.value(0.017),
            @bridge.list([
              @bridge.list([
                @bridge.add(
                  @bridge.value(0.14),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.08)) * @bridge.number(v_i),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.117))),
                @bridge.value(-@bridge.number(@bridge.value(0.13))),
              ]),
              @bridge.list([
                @bridge.add(
                  @bridge.value(0.14),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.08)) * @bridge.number(v_i),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.19))),
                @bridge.value(-@bridge.number(@bridge.value(0.26))),
              ]),
              @bridge.list([
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.25))),
                @bridge.value(-@bridge.number(v_feed_radius)),
              ]),
              @bridge.list([
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.335))),
                @bridge.value(-@bridge.number(v_feed_radius)),
              ]),
            ]),
          ])
          |> ignore
          return @bridge.object([("pocket", v_pocket), ("volume", v_volume)])
        }),
      ],
    )
    v_ring_bottom.val = @bridge.value(-@bridge.number(@bridge.value(0.497)))
    let v_ring_detail : @bridge.V = @bridge.invoke(v_cmp_retaining_ring.val, [
      v_head.val,
      v_ring_bottom.val,
    ])
    v_retaining_ring.val = @equipment_support.required(v_ring_detail, "carrier")
    v_wafer_bottom.val = @bridge.value(-@bridge.number(@bridge.value(0.5195)))
    v_sample.val = @bridge.invoke(v_disc.val, [
      v_backing,
      @bridge.value("wafer"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.505))),
      @bridge.value(0),
      @bridge.value(1.03),
      @bridge.value(0.029),
    ])
    @bridge.put(v_sample.val, "name", @bridge.value("CMP face-down wafer"))
    |> ignore
    v_profile.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("CMP film profile station"),
      @bridge.value(-@bridge.number(@bridge.value(0.89))),
      @bridge.value(0.85),
      @bridge.value(1.64),
    ])
    @bridge.invoke(v_box.val, [
      v_profile.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.12))),
      @bridge.value(0),
      @bridge.value(1.57),
      @bridge.value(0.22),
      @bridge.value(0.32),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_profile.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.017))),
      @bridge.value(0),
      @bridge.value(1.61),
      @bridge.value(0.034),
      @bridge.value(0.36),
    ])
    |> ignore
    v_initial.val = @bridge.list([
      @bridge.value(0.008),
      @bridge.value(0.0097),
      @bridge.value(0.0075),
      @bridge.value(0.0089),
      @bridge.value(0.0064),
    ])
    v_finished.val = @bridge.list([
      @bridge.value(0.0022),
      @bridge.value(0.0023),
      @bridge.value(0.0021),
      @bridge.value(0.0022),
      @bridge.value(0.0024),
    ])
    v_film_zones.val = @bridge.call(
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
        @bridge.list([@bridge.value(0.33), @bridge.value(0)]),
        @bridge.list([@bridge.value(0), @bridge.value(0.33)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_98096 : @bridge.V = arg_0
          let v_x : @bridge.V = @equipment_support.required(group_98096, "0")
          let v_z : @bridge.V = @equipment_support.required(group_98096, "1")
          let v_layer : @bridge.V = @bridge.invoke(v_disc.val, [
            v_sample.val,
            @bridge.value("teal"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.5))),
            v_z,
            @bridge.value(0.22),
            @bridge.value(0.2),
          ])
          @bridge.put(
            v_layer,
            "name",
            @bridge.value(
              "CMP process film zone " +
              @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_layer, "userData"),
            "moving",
            @bridge.value(true),
          )
          |> ignore
          let v_before : @bridge.V = @bridge.invoke(v_box.val, [
            v_profile.val,
            @bridge.value("light"),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.61))),
              @bridge.value(
                @bridge.number(@bridge.value(0.3)) * @bridge.number(v_index),
              ),
            ),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.091))),
            @bridge.value(0.119),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  v_initial.val,
                  @bridge.text(v_index),
                ),
              ) *
              @bridge.number(@bridge.value(32)),
            ),
            @bridge.value(0.094),
          ])
          @bridge.put(
            v_before,
            "name",
            @bridge.value(
              "CMP before profile reference " +
              @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_before, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_before, "scale"),
                  "y",
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_before, "userData"),
            "moving",
            @bridge.value(true),
          )
          |> ignore
          let v_height : @bridge.V = @bridge.invoke(v_box.val, [
            v_profile.val,
            @bridge.value("teal"),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.61))),
              @bridge.value(
                @bridge.number(@bridge.value(0.3)) * @bridge.number(v_index),
              ),
            ),
            @bridge.value(0),
            @bridge.value(0.074),
            @bridge.value(0.119),
            @bridge.value(0.21),
            @bridge.value(0.094),
          ])
          @bridge.put(
            @equipment_support.required(v_height, "userData"),
            "moving",
            @bridge.value(true),
          )
          |> ignore
          return @bridge.object([("layer", v_layer), ("height", v_height)])
        }),
      ],
    )
    let mut v_inspecting_head : @bridge.V = @bridge.value(false)
    @bridge.invoke(v_fastener_ring.val, [
      v_head.val,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.107))),
      @bridge.value(0.45),
      @bridge.value(8),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_head.val,
      @bridge.value("amber"),
      @bridge.value(0.48),
      @bridge.value(-@bridge.number(@bridge.value(0.26))),
      @bridge.value(0.21),
      @bridge.value(0.13),
      @bridge.value(0.13),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_bridge.val,
      @bridge.value("amber"),
      @bridge.value(0.033),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          @bridge.value(0.28),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          @bridge.value(0.28),
          @bridge.value(0.85),
        ]),
        @bridge.list([
          @bridge.value(0.46),
          @bridge.value(0.21),
          @bridge.value(0.85),
        ]),
      ]),
    ])
    |> ignore
    let v_head_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("载头与下压机构"),
      @bridge.value(
        "限位环先压住抛光垫，随后三个背压区通过同一张柔性膜压住晶圆。贴合后，载头和抛光盘各自旋转。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.62))),
        @bridge.value(1.39),
        @bridge.value(0.2),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        ({
          v_inspecting_head = v_selected
          v_inspecting_head
        })
        |> ignore
        @bridge.call(v_backing, "add", [v_sample.val]) |> ignore
        @bridge.call(
          @equipment_support.required(v_sample.val, "position"),
          "set",
          [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.505))),
            @bridge.value(0),
          ],
        )
        |> ignore
        @bridge.invoke(v_run_head.val, [v_phase, v_active]) |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.34),
        @bridge.value(0.76),
        @bridge.value(3.82),
      ]),
    ])
    @bridge.invoke(v_head_assembly, [
      v_head.val,
      @bridge.value(0.28),
      @bridge.value(0.52),
      @bridge.value(0.38),
    ])
    |> ignore
    @bridge.invoke(v_head_assembly, [
      v_backing,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.31))),
      @bridge.value(0.39),
    ])
    |> ignore
    @bridge.invoke(v_head_assembly, [
      v_retaining_ring.val,
      @bridge.value(-@bridge.number(@bridge.value(0.2))),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0.17),
    ])
    |> ignore
    let v_conditioner : @bridge.V = @bridge.invoke(v_cmp_conditioner.val, [
      v_root,
      v_pad_y.val,
    ])
    let v_conditioner_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("金刚石修整盘与冲洗杯"),
      @bridge.value(
        "球面支承承受下压力，传扭销带动修整盘转动。磨粒贴垫扫掠后抬起，再回杯冲洗。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.44))),
        @bridge.value(1.29),
        @bridge.value(0.94),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        if @bridge.truth(v_selected) {
          @bridge.put(
            @equipment_support.required(v_bridge.val, "rotation"),
            "y",
            @bridge.value(1.18),
          )
          |> ignore
        }
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_conditioner, "disk"),
            "rotation",
          ),
          "x",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1.32)))) *
            @bridge.number(v_exploded),
          ),
        )
        |> ignore
        @bridge.call(v_conditioner, "run", [v_phase, v_active]) |> ignore
        if @bridge.truth(v_active) {
          @bridge.put(
            @equipment_support.required(v_platen.val, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v__t_a_u.val))) *
                  @bridge.number(@bridge.value(1.5)),
                ),
              ) *
              @bridge.number(
                @bridge.invoke(v_smoothstep.val, [
                  v_phase,
                  @bridge.value(0.11),
                  @bridge.value(0.75),
                ]),
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.66),
        @bridge.value(0.76),
        @bridge.value(3.16),
      ]),
    ])
    @bridge.invoke(v_conditioner_assembly, [
      @equipment_support.required(v_conditioner, "sweep"),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0.48),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_conditioner_assembly, [
      @equipment_support.required(v_conditioner, "disk"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.28))),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(v_conditioner_assembly, [
      @equipment_support.required(v_conditioner, "actuator"),
      @bridge.value(0.21),
      @bridge.value(0.14),
      @bridge.value(0),
    ])
    |> ignore
    let v_scrub : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Separate brush scrub bay"),
      @bridge.value(2.19),
      @bridge.value(1.11),
      @bridge.value(0.33),
    ])
    @bridge.invoke(v_box.val, [
      v_scrub,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
      @bridge.value(0),
      @bridge.value(1.84),
      @bridge.value(0.47),
      @bridge.value(2.34),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_scrub,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.218))),
      @bridge.value(0),
      @bridge.value(1.71),
      @bridge.value(0.054),
      @bridge.value(2.2),
    ])
    |> ignore
    for
      item_101556 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
          @bridge.value(0.84),
        ]),
      ) {
      let v_x : @bridge.V = item_101556
      @bridge.invoke(v_box.val, [
        v_scrub,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.09))),
        @bridge.value(0),
        @bridge.value(0.1),
        @bridge.value(0.245),
        @bridge.value(2.2),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_scrub,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.124))),
      @bridge.value(-@bridge.number(@bridge.value(1.05))),
      @bridge.value(1.68),
      @bridge.value(0.183),
      @bridge.value(0.1),
    ])
    |> ignore
    for
      item_101680 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.58))),
          @bridge.value(0.58),
        ]),
      ) {
      let v_x : @bridge.V = item_101680
      @bridge.invoke(v_box.val, [
        v_scrub,
        @bridge.value("gasket"),
        v_x,
        @bridge.value(0.17),
        @bridge.value(0),
        @bridge.value(0.14),
        @bridge.value(0.13),
        @bridge.value(1.91),
      ])
      |> ignore
    }
    for
      item_101760 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(0.65),
        ]),
      ) {
      let v_x : @bridge.V = item_101760
      for
        item_101794 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.322))),
            @bridge.value(0.055),
          ]),
        ) {
        let v_z : @bridge.V = item_101794
        @bridge.invoke(v_disc.val, [
          v_scrub,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.39),
          v_z,
          @bridge.value(0.043),
          @bridge.value(0.75),
        ])
        |> ignore
      }
    }
    let v_top : @bridge.V = @bridge.invoke(v_brush_roller.val, [
      v_scrub,
      @bridge.value(0.65),
      @bridge.value("Upper PVA brush"),
    ])
    let v_bottom : @bridge.V = @bridge.invoke(v_brush_roller.val, [
      v_scrub,
      @bridge.value(0.025),
      @bridge.value("Lower PVA brush"),
    ])
    let v_wash_wafer : @bridge.V = @bridge.invoke(v_group.val, [
      v_scrub,
      @bridge.value("Post-polish wafer"),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.65),
    ])
    let v_handoff : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("CMP polish-to-brush fork"),
    ])
    for
      item_102110 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
          @bridge.value(0.33),
        ]),
      ) {
      let v_x : @bridge.V = item_102110
      @bridge.invoke(v_box.val, [
        v_handoff,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.105),
        @bridge.value(0.024),
        @bridge.value(0.65),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_handoff,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.054))),
      @bridge.value(0.36),
      @bridge.value(0.84),
      @bridge.value(0.09),
      @bridge.value(0.15),
    ])
    |> ignore
    let v_wash_guide : @bridge.V = @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("steel"),
      @bridge.value(0.77),
      @bridge.value(1.18),
      @bridge.value(1.44),
      @bridge.value(3.42),
      @bridge.value(0.075),
      @bridge.value(0.13),
    ])
    let v_pickup : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_brush_seat : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_wafer_radius : @bridge.V = @bridge.value(0.515)
    let v_edge_drives : @bridge.V = @bridge.invoke(v_group.val, [
      v_scrub,
      @bridge.value("Brush bay edge drive assembly"),
    ])
    let v_edge_rollers : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(0.29)),
        ),
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(0.71)),
        ),
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(1.5)),
        ),
      ]),
      "map",
      [
        @bridge.value((v_angle : @bridge.V, v_index : @bridge.V) => {
          let v_radius : @bridge.V = @bridge.add(
            v_wafer_radius,
            @bridge.value(0.099),
          )
          let v_wheel : @bridge.V = @bridge.invoke(v_group.val, [
            v_edge_drives,
            @bridge.value("Brush bay edge drive"),
            @bridge.value(
              @bridge.number(v_radius) *
              @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
            ),
            @bridge.value(0.29),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.14))),
              @bridge.value(
                @bridge.number(v_radius) *
                @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
              ),
            ),
          ])
          @bridge.invoke(v_disc.val, [
            v_wheel,
            @bridge.value("gasket"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.197),
            @bridge.value(0.065),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_wheel,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.055))),
            @bridge.value(0),
            @bridge.value(0.22),
            @bridge.value(0.033),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_wheel,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.054),
            @bridge.value(0),
            @bridge.value(0.21),
            @bridge.value(0.027),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_wheel,
            @bridge.value("gold"),
            @bridge.value(0.056),
            @bridge.value(0.078),
            @bridge.value(0),
            @bridge.value(0.039),
            @bridge.value(0.015),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_wheel,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.079))),
            @bridge.value(0),
            @bridge.value(0.069),
            @bridge.value(0.16),
          ])
          |> ignore
          let v_travel : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(2), "<")),
            ) {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [
                  @equipment_support.required(
                    @equipment_support.required(v_wheel, "position"),
                    "x",
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(0.255)),
            )
          } else {
            @bridge.value(0)
          }
          let v_seat : @bridge.V = if @bridge.truth(v_travel) {
            @bridge.invoke(v_brush_edge_clamp.val, [
              v_edge_drives,
              @equipment_support.required(
                @equipment_support.required(v_wheel, "position"),
                "x",
              ),
              @equipment_support.required(
                @equipment_support.required(v_wheel, "position"),
                "z",
              ),
              v_travel,
            ])
          } else {
            @bridge.null_value
          }
          return @bridge.object([
            ("wheel", v_wheel),
            (
              "x",
              @equipment_support.required(
                @equipment_support.required(v_wheel, "position"),
                "x",
              ),
            ),
            ("travel", v_travel),
            ("seat", v_seat),
          ])
        }),
      ],
    )
    @bridge.invoke(v_pipe.val, [
      v_scrub,
      @bridge.value("water"),
      @bridge.value(0.038),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(0.02),
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(0.58),
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
        ]),
        @bridge.list([
          @bridge.value(0.63),
          @bridge.value(0.58),
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
        ]),
      ]),
    ])
    |> ignore
    for
      item_103194 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
          @bridge.value(0),
          @bridge.value(0.42),
        ]),
      ) {
      let v_x : @bridge.V = item_103194
      @bridge.invoke(v_disc.val, [
        v_scrub,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.51),
        @bridge.value(-@bridge.number(@bridge.value(0.78))),
        @bridge.value(0.1),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_scrub,
        @bridge.value("water"),
        v_x,
        @bridge.value(0.435),
        @bridge.value(-@bridge.number(@bridge.value(0.78))),
        @bridge.value(0.065),
        @bridge.value(0.03),
      ])
      |> ignore
    }
    let v_wash_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("双面刷洗与边轮"),
      @bridge.value(
        "旋转接头向刷辊空心轴供液。气缸推动两个滑座夹住晶圆，上下刷辊贴合后，边轮驱动转动。",
      ),
      @bridge.list([
        @bridge.value(1.95),
        @bridge.value(1.43),
        @bridge.value(0.38),
      ]),
      @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
        let v_travel : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_load : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.2),
              @bridge.value(0.28),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.82),
              @bridge.value(0.99),
            ]),
          ),
        )
        let v_clamp : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.31),
              @bridge.value(0.42),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.71),
              @bridge.value(0.81),
            ]),
          ),
        )
        let v_spin : @bridge.V = @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.42),
          @bridge.value(0.7),
        ])
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_top, "holder"),
            "position",
          ),
          "y",
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.65),
            @bridge.value(0.4795),
            v_clamp,
          ]),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_bottom, "holder"),
            "position",
          ),
          "y",
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.025),
            @bridge.value(0.1005),
            v_clamp,
          ]),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_top, "roller"),
            "rotation",
          ),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(3)),
              ),
            ) *
            @bridge.number(v_spin),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_bottom, "roller"),
            "rotation",
          ),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v__t_a_u.val))) *
                @bridge.number(@bridge.value(3)),
              ),
            ) *
            @bridge.number(v_spin),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_wash_wafer, "position"),
          "z",
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.65),
            @bridge.value(-@bridge.number(@bridge.value(0.14))),
            v_load,
          ]),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_wash_wafer, "rotation"),
          "y",
          @bridge.value(@bridge.number(v__t_a_u.val) * @bridge.number(v_spin)),
        )
        |> ignore
        let v_engage : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.286),
              @bridge.value(0.39),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.72),
              @bridge.value(0.82),
            ]),
          ),
        )
        for item_104026 in @bridge.entries(v_edge_rollers) {
          let group_104037 : @bridge.V = item_104026
          let v_wheel : @bridge.V = @equipment_support.required(
            group_104037, "wheel",
          )
          let v_x : @bridge.V = @equipment_support.required(group_104037, "x")
          let v_travel : @bridge.V = @equipment_support.required(
            group_104037, "travel",
          )
          let v_seat : @bridge.V = @equipment_support.required(
            group_104037, "seat",
          )
          @bridge.put(
            @equipment_support.required(v_wheel, "position"),
            "x",
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(v_travel) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_engage),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_wheel, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(-@bridge.number(v__t_a_u.val)),
                      ) *
                      @bridge.number(v_spin),
                    ),
                  ) *
                  @bridge.number(v_wafer_radius),
                ),
              ) /
              @bridge.number(@bridge.value(0.099)),
            ),
          )
          |> ignore
          @bridge.invoke_if(v_seat, [
            @equipment_support.required(
              @equipment_support.required(v_wheel, "position"),
              "x",
            ),
          ])
          |> ignore
        }
        for item_104228 in @bridge.entries(@bridge.list([v_top, v_bottom])) {
          let v_brush : @bridge.V = item_104228
          @bridge.put(
            @equipment_support.required(v_brush, "tracer"),
            "visible",
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_clamp, @bridge.value(0.98), ">"))
            }),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_brush, "tracer"),
              "position",
            ),
            "x",
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.89))),
              @bridge.value(
                @bridge.number(@bridge.value(1.54)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_phase) *
                        @bridge.number(@bridge.value(5)),
                      ),
                    ) %
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            ),
          )
          |> ignore
        }
        @bridge.put(
          v_handoff,
          "visible",
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.285), "<"))
          }),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_handoff, "position"),
          "set",
          [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
        )
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
          return @bridge.missing
        }
        @bridge.invoke(v_update_film.val, [
          @bridge.value(1),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(v_root, "worldToLocal", [
          @bridge.call(v_sample.val, "getWorldPosition", [v_pickup]),
        ])
        |> ignore
        @bridge.call(v_root, "worldToLocal", [
          @bridge.call(v_scrub, "localToWorld", [
            @bridge.call(v_brush_seat, "set", [
              @bridge.value(0),
              @bridge.value(0.29),
              @bridge.value(0.65),
            ]),
          ]),
        ])
        |> ignore
        v_travel.val = @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.064),
          @bridge.value(0.172),
        ])
        @bridge.call(
          @equipment_support.required(v_handoff, "position"),
          "set",
          [
            @bridge.invoke(v_lerp.val, [
              @equipment_support.required(v_pickup, "x"),
              @equipment_support.required(v_brush_seat, "x"),
              v_travel.val,
            ]),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_lerp.val, [
                      @equipment_support.required(v_pickup, "y"),
                      @equipment_support.required(v_brush_seat, "y"),
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.16),
                        @bridge.value(0.2),
                      ]),
                    ]),
                  ) -
                  @bridge.number(@bridge.value(0.0265)),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.07)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.invoke(v_smoothstep.val, [
                          v_phase,
                          @bridge.value(0),
                          @bridge.value(0.024),
                        ]),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            @bridge.add(
              @bridge.invoke(v_lerp.val, [
                @equipment_support.required(v_pickup, "z"),
                @equipment_support.required(v_brush_seat, "z"),
                @bridge.invoke(v_smoothstep.val, [
                  v_phase,
                  @bridge.value(0.025),
                  @bridge.value(0.08),
                ]),
              ]),
              @bridge.value(
                @bridge.number(@bridge.value(0.29)) *
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.201),
                    @bridge.value(0.268),
                  ]),
                ),
              ),
            ),
          ],
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.2), ">=")),
          ) {
          @bridge.call(v_wash_wafer, "add", [v_sample.val]) |> ignore
          @bridge.call(
            @equipment_support.required(v_sample.val, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.024), ">=")),
          ) {
          @bridge.call(v_handoff, "add", [v_sample.val]) |> ignore
          @bridge.call(
            @equipment_support.required(v_sample.val, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0.0265), @bridge.value(0)],
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.35))),
        @bridge.value(1.48),
        @bridge.value(4.68),
      ]),
    ])
    @bridge.invoke(v_wash_assembly, [
      @equipment_support.required(v_top, "roller"),
      @bridge.value(0.2),
      @bridge.value(0.39),
      @bridge.value(0.27),
    ])
    |> ignore
    @bridge.invoke(v_wash_assembly, [
      @equipment_support.required(v_bottom, "roller"),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(-@bridge.number(@bridge.value(0.09))),
      @bridge.value(0.36),
    ])
    |> ignore
    let v_slurry : @bridge.V = @bridge.invoke(v_cmp_slurry.val, [
      v_root,
      v_platen.val,
      v_pad_y.val,
    ])
    let v_slurry_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("分段供浆与冲洗"),
      @bridge.value(
        "多只喷嘴覆盖抛光垫的不同半径，末端斜喷补到内圈。换水后，第二路冲垫，同时冲洗供浆通道。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.22))),
        @bridge.value(1.39),
        @bridge.value(0.43),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        if @bridge.truth(v_selected) {
          @bridge.put(
            @equipment_support.required(v_bridge.val, "rotation"),
            "y",
            @bridge.value(1.18),
          )
          |> ignore
        }
        @bridge.call(v_slurry, "run", [v_phase, v_active]) |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.4),
        @bridge.value(1.84),
        @bridge.value(3.45),
      ]),
    ])
    @bridge.invoke(v_slurry_assembly, [
      @equipment_support.required(v_slurry, "arm"),
      @bridge.value(0.18),
      @bridge.value(0.44),
      @bridge.value(0.29),
    ])
    |> ignore
    @bridge.call(v_rig, "add", [
      @bridge.value("限位环与导浆槽"),
      @bridge.value(
        "磨耗环移出后翻转，可见底部十二道斜槽。限位环贴垫时，浆料从槽口进入晶圆边缘。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.18))),
        @bridge.value(1.73),
        @bridge.value(0.46),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_slurry, "arm"),
            "rotation",
          ),
          "y",
          if @bridge.truth(
              @bridge.alternative(v_selected, () => v_inspecting_head),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1.12)))
          } else {
            @bridge.value(0)
          },
        )
        |> ignore
        if @bridge.truth(v_selected) {
          @bridge.invoke(v_run_head.val, [v_phase, v_active]) |> ignore
        }
        @bridge.call(v_ring_detail, "show", [
          v_phase,
          @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.36), ">="))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.81), "<="))
            },
          ),
          v_exploded,
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.74),
        @bridge.value(0.84),
        @bridge.value(4.1),
      ]),
    ])
    |> ignore
    let v_wafer_opaque : @bridge.V = @equipment_support.required(
      v_sample.val,
      "material",
    )
    let v_wafer_section : @bridge.V = @bridge.call(v_wafer_opaque, "clone", [])
    @bridge.put(v_wafer_section, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_wafer_section, "opacity", @bridge.value(0.51)) |> ignore
    @bridge.put(v_wafer_section, "depthWrite", @bridge.value(false)) |> ignore
    let v_section_materials : @bridge.V = @bridge.call(
      @bridge.list([
        @equipment_support.required(v_optics, "backing"),
        v_pad,
        v_outer_pad,
        @equipment_support.required(v_optics, "insertBand"),
      ]),
      "map",
      [
        @bridge.value((v_part : @bridge.V) => {
          let v_solid : @bridge.V = @equipment_support.required(
            v_part, "material",
          )
          let v_section : @bridge.V = @bridge.call(v_solid, "clone", [])
          @bridge.put(v_section, "transparent", @bridge.value(true)) |> ignore
          @bridge.put(v_section, "opacity", @bridge.value(0.3)) |> ignore
          @bridge.put(v_section, "depthWrite", @bridge.value(false)) |> ignore
          return @bridge.object([
            ("part", v_part),
            ("solid", v_solid),
            ("section", v_section),
          ])
        }),
      ],
    )
    @bridge.call(v_rig, "add", [
      @bridge.value("抛光窗与在位量测"),
      @bridge.value(
        "透光窗随抛光盘转动。晶圆贴垫且窗口经过固定光头时，入射光与回光穿过同一窗口。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.44))),
        @bridge.value(1.11),
        @bridge.value(0.15),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        @bridge.put(
          v_sample.val,
          "material",
          if @bridge.truth(v_selected) {
            v_wafer_section
          } else {
            v_wafer_opaque
          },
        )
        |> ignore
        for item_106606 in @bridge.entries(v_section_materials) {
          let group_106617 : @bridge.V = item_106606
          let v_part : @bridge.V = @equipment_support.required(
            group_106617, "part",
          )
          let v_solid : @bridge.V = @equipment_support.required(
            group_106617, "solid",
          )
          let v_section : @bridge.V = @equipment_support.required(
            group_106617, "section",
          )
          @bridge.put(
            v_part,
            "material",
            if @bridge.truth(v_selected) {
              v_section
            } else {
              v_solid
            },
          )
          |> ignore
        }
        @bridge.put(
          v_wash_guide,
          "visible",
          @bridge.put(
            v_scrub,
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          ),
        )
        |> ignore
        if @bridge.truth(v_selected) {
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_slurry, "arm"),
              "rotation",
            ),
            "y",
            @bridge.value(-@bridge.number(@bridge.value(1.12))),
          )
          |> ignore
          @bridge.invoke(v_run_head.val, [
            v_phase,
            v_active,
            @bridge.value(0.816),
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_platen.val, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.24)) * @bridge.number(v_exploded),
            ),
          )
          |> ignore
          @bridge.put(v_profile.val, "visible", @bridge.value(false)) |> ignore
        }
        @bridge.call(v_optics, "animate", [
          v_active,
          v_selected,
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.36), ">=")),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.81), "<="))
            },
          ),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(1.33),
        @bridge.value(1.35),
        @bridge.value(3.15),
      ]),
    ])
    |> ignore
    return @bridge.call(v_rig, "result", [
      @bridge.value(() => {
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(v_optics, "backing"),
            "rotation",
          ),
          "y",
          @equipment_support.required(
            @equipment_support.required(v_platen.val, "rotation"),
            "y",
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
  })
  v_build_cutaway.val = @bridge.value((v_id : @bridge.V) => {
    let checked_107147 = v_id
    if @bridge.equal(checked_107147, @bridge.value("WC-07")) {
      return @bridge.invoke(v_build_cleaner.val, [])
    } else if @bridge.equal(checked_107147, @bridge.value("CT-08")) {
      return @bridge.invoke(v_build_track.val, [])
    } else if @bridge.equal(checked_107147, @bridge.value("CP-10")) {
      return @bridge.invoke(v_build_polisher.val, [])
    } else {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.add(@bridge.value("Unknown wet process station: "), v_id),
        ]),
      )
    }
    @bridge.missing
  })
  let group_56 : @bridge.V = @bridge.global("Math")
  v__p_i.val = @equipment_support.required(group_56, "PI")
  v_sin.val = @equipment_support.required(group_56, "sin")
  v_cos.val = @equipment_support.required(group_56, "cos")
  v__t_a_u.val = @bridge.value(
    @bridge.number(@bridge.value(2)) * @bridge.number(v__p_i.val),
  )
  let group_107 : @bridge.V = @equipment_support.required(
    @equipment_support.required(bindings, "Rend"),
    "MathUtils",
  )
  v_smoothstep.val = @equipment_support.required(group_107, "smoothstep")
  v_lerp.val = @equipment_support.required(group_107, "lerp")
  v__v.val = @bridge.value((v_x : @bridge.V, v_y : @bridge.V, v_z : @bridge.V) => {
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Vector3",
      ),
      [v_x, v_y, v_z],
    )
  })
  v_box_geometry.val = @bridge.construct(
    @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "BoxGeometry",
    ),
    [],
  )
  v_cylinder_geometry.val = @bridge.construct(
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
  )
  v_particle_geometry.val = @equipment_shapes.sphere(
    @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "SphereGeometry",
    ),
    [@bridge.value(0.5), @bridge.value(8), @bridge.value(6)],
  )
  v_paint.val = @bridge.call(@bridge.global("Object"), "fromEntries", [
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "entries", [
        @bridge.object([
          ("enamel", @bridge.value(15460565)),
          ("panel", @bridge.value(11388094)),
          ("light", @bridge.value(15002855)),
          ("steel", @bridge.value(8493470)),
          ("dark", @bridge.value(2704970)),
          ("frame", @bridge.value(4745324)),
          ("rail", @bridge.value(6520454)),
          ("black", @bridge.value(2568504)),
          ("gasket", @bridge.value(3557968)),
          ("teal", @bridge.value(4430476)),
          ("water", @bridge.value(5819872)),
          ("waste", @bridge.value(5276320)),
          ("amber", @bridge.value(14326084)),
          ("gold", @bridge.value(16370547)),
          ("copper", @bridge.value(13207130)),
          ("violet", @bridge.value(8415650)),
          ("resist", @bridge.value(12555217)),
          ("wafer", @bridge.value(12507111)),
          ("pad", @bridge.value(7890528)),
          ("groove", @bridge.value(4799040)),
          ("brush", @bridge.value(10271695)),
          ("fascia", @bridge.value(7896751)),
          ("header", @bridge.value(6397132)),
          ("carrier", @bridge.value(11102265)),
          ("stop", @bridge.value(12539198)),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_868 : @bridge.V = arg_0
          let v_key : @bridge.V = @equipment_support.required(group_868, "0")
          let v_color : @bridge.V = @equipment_support.required(group_868, "1")
          @bridge.list([
            v_key,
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
                        @bridge.alternative(
                          @bridge.value(
                            @bridge.equal(v_key, @bridge.value("steel")),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(v_key, @bridge.value("wafer")),
                            )
                          },
                        ),
                      ) {
                      @bridge.value(0.36)
                    } else {
                      @bridge.value(0.68)
                    },
                  ),
                  (
                    "metalness",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_key, @bridge.value("steel")),
                        ),
                      ) {
                      @bridge.value(0.28)
                    } else {
                      @bridge.value(0.06)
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
  @bridge.object([("buildCutaway", v_build_cutaway.val)])
}

///|
fn install_wet_parts(
  bindings : @bridge.V,
  v__p_i : Ref[@bridge.V],
  v_sin : Ref[@bridge.V],
  v_cos : Ref[@bridge.V],
  v__t_a_u : Ref[@bridge.V],
  v_smoothstep : Ref[@bridge.V],
  v_lerp : Ref[@bridge.V],
  v__v : Ref[@bridge.V],
  v_box_geometry : Ref[@bridge.V],
  v_cylinder_geometry : Ref[@bridge.V],
  v_particle_geometry : Ref[@bridge.V],
  v_paint : Ref[@bridge.V],
  v_group : Ref[@bridge.V],
  v_part : Ref[@bridge.V],
  v_box : Ref[@bridge.V],
  v_rail_slider : Ref[@bridge.V],
  v_disc : Ref[@bridge.V],
  v_sphere : Ref[@bridge.V],
  v_ring : Ref[@bridge.V],
  v_curved_wall : Ref[@bridge.V],
  v_pipe : Ref[@bridge.V],
  v_hardware : Ref[@bridge.V],
  v_fastener_ring : Ref[@bridge.V],
  v_motor : Ref[@bridge.V],
  v_wafer : Ref[@bridge.V],
  v_jets : Ref[@bridge.V],
  v_batch_rigid_parts : Ref[@bridge.V],
  v_casework : Ref[@bridge.V],
  v_mechanical_rig : Ref[@bridge.V],
  v_wet_load_port : Ref[@bridge.V],
  v_spin_bowl : Ref[@bridge.V],
  v_diaphragm_valve : Ref[@bridge.V],
  v_cleaning_stream : Ref[@bridge.V],
  v_cleaner_nozzles : Ref[@bridge.V],
  v_cleaner_recovery : Ref[@bridge.V],
  v_cleaner_liquid_separation : Ref[@bridge.V],
  v_cleaner_cover : Ref[@bridge.V],
  v_build_cleaner : Ref[@bridge.V],
  v_module_frame : Ref[@bridge.V],
  v_bake_station : Ref[@bridge.V],
  v_track_spin : Ref[@bridge.V],
  v_track_back_rinse : Ref[@bridge.V],
  v_coat_recovery : Ref[@bridge.V],
  v_liquid_band : Ref[@bridge.V],
) -> Unit {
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
    let v_object : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_object, "name", v_name) |> ignore
    @bridge.call(@equipment_support.required(v_object, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_object]) |> ignore
    return v_object
  })
  v_part.val = @bridge.value((
    v_parent : @bridge.V,
    v_geometry : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    arg_6 : @bridge.V,
    arg_7 : @bridge.V,
    arg_8 : @bridge.V,
  ) => {
    let v_width : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(1))
    let v_height : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value(1))
    let v_depth : @bridge.V = @bridge.defaulted(arg_8, () => @bridge.value(1))
    let v_object : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        v_geometry,
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
      ],
    )
    @bridge.call(@equipment_support.required(v_object, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_object, "scale"), "set", [
      v_width, v_height, v_depth,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_object]) |> ignore
    return v_object
  })
  v_box.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    return @bridge.invoke(v_part.val, [
      v_parent,
      v_box_geometry.val,
      v_color,
      v_x,
      v_y,
      v_z,
      v_width,
      v_height,
      v_depth,
    ])
  })
  // THK SSR15XW has a 15 mm rail, 12.5 mm rail height and a 34 × 24 × 56.9 mm assembled block envelope.
  v_rail_slider.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_unit : @bridge.V,
  ) => {
    let v_slider : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent, v_name, v_x, v_y, v_z,
    ])
    for
      item_1827 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_sign : @bridge.V = item_1827
      @bridge.invoke(v_box.val, [
        v_slider,
        @bridge.value("rail"),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_sign) * @bridge.number(@bridge.value(12.325)),
            ),
          ) *
          @bridge.number(v_unit),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(12.9)) * @bridge.number(v_unit),
        ),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(9.35)) * @bridge.number(v_unit),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(22.2)) * @bridge.number(v_unit),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(56.9)) * @bridge.number(v_unit),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_slider,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.value(18.4)) * @bridge.number(v_unit),
      ),
      @bridge.value(0),
      @bridge.value(@bridge.number(@bridge.value(34)) * @bridge.number(v_unit)),
      @bridge.value(
        @bridge.number(@bridge.value(11.2)) * @bridge.number(v_unit),
      ),
      @bridge.value(
        @bridge.number(@bridge.value(56.9)) * @bridge.number(v_unit),
      ),
    ])
    |> ignore
    return v_slider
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
    let v_object : @bridge.V = @bridge.invoke(v_part.val, [
      v_parent,
      v_cylinder_geometry.val,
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
        @equipment_support.required(v_object, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("z")))) {
      @bridge.put(
        @equipment_support.required(v_object, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    return v_object
  })
  v_sphere.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_size : @bridge.V,
  ) => {
    return @bridge.invoke(v_part.val, [
      v_parent,
      v_particle_geometry.val,
      v_color,
      v_x,
      v_y,
      v_z,
      v_size,
      v_size,
      v_size,
    ])
  })
  v_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
    v_gauge : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_arc : @bridge.V = @bridge.defaulted(arg_7, () => v__t_a_u.val)
    let v_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TorusGeometry",
      ),
      [v_radius, v_gauge, @bridge.value(6), @bridge.value(44), v_arc],
    )
    let v_object : @bridge.V = @bridge.invoke(v_part.val, [
      v_parent, v_geometry, v_color, v_x, v_y, v_z,
    ])
    @bridge.put(
      @equipment_support.required(v_object, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    return v_object
  })
  v_curved_wall.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CylinderGeometry",
      ),
      [
        v_radius,
        v_radius,
        v_height,
        @bridge.value(42),
        @bridge.value(1),
        @bridge.value(true),
        @bridge.value(
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(3)),
        ),
        @bridge.value(
          @bridge.number(v__t_a_u.val) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v__p_i.val),
                ),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          ),
        ),
      ],
    )
    let v_material : @bridge.V = @bridge.call(
      @equipment_support.required(v_paint.val, @bridge.text(v_color)),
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
    let v_object : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [v_geometry, v_material],
    )
    @bridge.call(@equipment_support.required(v_object, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_object]) |> ignore
    return v_object
  })
  v_pipe.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_radius : @bridge.V,
    v_points : @bridge.V,
  ) => {
    let v_path : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CurvePath",
      ),
      [],
    )
    {
      let mut v_index : @bridge.V = @bridge.value(1)
      let mut first_3135 = true
      while true {
        if first_3135 {
          first_3135 = false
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
            @bridge.value(
              @bridge.compare(
                v_index,
                @equipment_support.required(v_points, "length"),
                "<",
              ),
            ),
          ) {
          break
        }
        @bridge.call(v_path, "add", [
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "LineCurve3",
            ),
            [
              @bridge.invoke(
                v__v.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_points,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_index) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ]),
                ]),
              ),
              @bridge.invoke(
                v__v.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(v_points, @bridge.text(v_index)),
                  ]),
                ]),
              ),
            ],
          ),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_part.val, [
      v_parent,
      @equipment_shapes.tube(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "TubeGeometry",
        ),
        [
          v_path,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@equipment_support.required(v_points, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ) *
            @bridge.number(@bridge.value(4)),
          ),
          v_radius,
          @bridge.value(7),
          @bridge.value(false),
        ],
      ),
      v_color,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    return v_path
  })
  v_hardware.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    for
      item_3449 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_width))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
          ),
        ]),
      ) {
      let v_dx : @bridge.V = item_3449
      for
        item_3497 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_depth))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
            ),
          ]),
        ) {
        let v_dz : @bridge.V = item_3497
        @bridge.invoke(v_disc.val, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(v_x, v_dx),
          v_y,
          @bridge.add(v_z, v_dz),
          @bridge.value(0.09),
          @bridge.value(0.041),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("black"),
          @bridge.add(v_x, v_dx),
          @bridge.add(v_y, @bridge.value(0.021)),
          @bridge.add(v_z, v_dz),
          @bridge.value(0.046),
          @bridge.value(0.006),
          @bridge.value(0.013),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_fastener_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_y : @bridge.V,
    v_radius : @bridge.V,
    v_count : @bridge.V,
  ) => {
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_3744 = true
      while true {
        if first_3744 {
          first_3744 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_index, v_count, "<"))) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_index) * @bridge.number(v__t_a_u.val),
            ),
          ) /
          @bridge.number(v_count),
        )
        @bridge.invoke(v_disc.val, [
          v_parent,
          v_color,
          @bridge.value(
            @bridge.number(@bridge.invoke(v_cos.val, [v_angle])) *
            @bridge.number(v_radius),
          ),
          v_y,
          @bridge.value(
            @bridge.number(@bridge.invoke(v_sin.val, [v_angle])) *
            @bridge.number(v_radius),
          ),
          @bridge.value(0.068),
          @bridge.value(0.045),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_motor.val = @bridge.value((
    v_parent : @bridge.V,
    v_y : @bridge.V,
    v_radius : @bridge.V,
    v_length : @bridge.V,
  ) => {
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("dark"),
      @bridge.value(0),
      v_y,
      @bridge.value(0),
      @bridge.value(@bridge.number(v_radius) * @bridge.number(@bridge.value(2))),
      v_length,
    ])
    |> ignore
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_4017 = true
      while true {
        if first_4017 {
          first_4017 = false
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
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_index) * @bridge.number(v__t_a_u.val),
            ),
          ) /
          @bridge.number(@bridge.value(8)),
        )
        let v_fin : @bridge.V = @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("frame"),
          @bridge.value(
            @bridge.number(@bridge.invoke(v_cos.val, [v_angle])) *
            @bridge.number(v_radius),
          ),
          v_y,
          @bridge.value(
            @bridge.number(@bridge.invoke(v_sin.val, [v_angle])) *
            @bridge.number(v_radius),
          ),
          @bridge.value(0.13),
          @bridge.value(
            @bridge.number(v_length) * @bridge.number(@bridge.value(0.79)),
          ),
          @bridge.value(0.047),
        ])
        @bridge.put(
          @equipment_support.required(v_fin, "rotation"),
          "y",
          @bridge.value(-@bridge.number(v_angle)),
        )
        |> ignore
      }
    }
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.add(
        v_y,
        @bridge.value(
          @bridge.number(v_length) / @bridge.number(@bridge.value(2)),
        ),
      ),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_radius) * @bridge.number(@bridge.value(2.1)),
      ),
      @bridge.value(0.085),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.add(
        @bridge.add(
          v_y,
          @bridge.value(
            @bridge.number(v_length) / @bridge.number(@bridge.value(2)),
          ),
        ),
        @bridge.value(0.085),
      ),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_radius) * @bridge.number(@bridge.value(0.65)),
      ),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.missing
  })
  v_wafer.val = @bridge.value((
    v_parent : @bridge.V,
    v_y : @bridge.V,
    v_radius : @bridge.V,
  ) => {
    let v_face : @bridge.V = @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("wafer"),
      @bridge.value(0),
      v_y,
      @bridge.value(0),
      @bridge.value(@bridge.number(v_radius) * @bridge.number(@bridge.value(2))),
      @bridge.value(0.032),
    ])
    let v_notch : @bridge.V = @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.add(v_y, @bridge.value(0.019)),
      @bridge.value(
        @bridge.number(v_radius) - @bridge.number(@bridge.value(0.04)),
      ),
      @bridge.value(0.1),
      @bridge.value(0.009),
      @bridge.value(0.058),
    ])
    @bridge.put(
      @equipment_support.required(v_notch, "rotation"),
      "y",
      @bridge.value(
        @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(8)),
      ),
    )
    |> ignore
    return v_face
  })
  v_jets.val = @bridge.value((
    v_parent : @bridge.V,
    v_count : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_color : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("water")
    })
    let v_drops : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", v_count)]),
      @bridge.value(() => {
        let v_drop : @bridge.V = @bridge.invoke(v_sphere.val, [
          v_parent,
          v_color,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.055),
        ])
        @bridge.put(
          @equipment_support.required(v_drop, "userData"),
          "moving",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(v_drop, "visible", @bridge.value(false)) |> ignore
        return v_drop
      }),
    ])
    return @bridge.value((
      v_phase : @bridge.V,
      v_enabled : @bridge.V,
      v_start : @bridge.V,
      v_end : @bridge.V,
    ) => {
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_4891 = true
        while true {
          if first_4891 {
            first_4891 = false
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
              @bridge.value(
                @bridge.compare(
                  v_index,
                  @equipment_support.required(v_drops, "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_drop : @bridge.V = @equipment_support.required(
            v_drops,
            @bridge.text(v_index),
          )
          @bridge.put(v_drop, "visible", v_enabled) |> ignore
          @bridge.call(
            @equipment_support.required(v_drop, "position"),
            "copy",
            [v_start],
          )
          |> ignore
          if @bridge.truth(v_enabled) {
            let v_distance : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_phase) * @bridge.number(@bridge.value(7)),
                  ),
                  @bridge.value(
                    @bridge.number(v_index) /
                    @bridge.number(
                      @equipment_support.required(v_drops, "length"),
                    ),
                  ),
                ),
              ) %
              @bridge.number(@bridge.value(1)),
            )
            @bridge.call(
              @equipment_support.required(v_drop, "position"),
              "lerp",
              [v_end, v_distance],
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_drop, "position"),
              "x",
              @bridge.add(
                @equipment_support.required(
                  @equipment_support.required(v_drop, "position"),
                  "x",
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_sin.val, [
                          @bridge.value(
                            @bridge.number(v_index) *
                            @bridge.number(@bridge.value(5)),
                          ),
                        ]),
                      ) *
                      @bridge.number(v_distance),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.08)),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_drop, "position"),
              "z",
              @bridge.add(
                @equipment_support.required(
                  @equipment_support.required(v_drop, "position"),
                  "z",
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_cos.val, [
                          @bridge.value(
                            @bridge.number(v_index) *
                            @bridge.number(@bridge.value(5)),
                          ),
                        ]),
                      ) *
                      @bridge.number(v_distance),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.08)),
                ),
              ),
            )
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_batch_rigid_parts.val = @bridge.value((v_object : @bridge.V) => {
    let v_families : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for
      item_5378 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @equipment_support.required(v_object, "children"),
            ]),
          ]),
        ),
      ) {
      let v_child : @bridge.V = item_5378
      if @bridge.truth(@equipment_support.required(v_child, "isGroup")) {
        @bridge.invoke(v_batch_rigid_parts.val, [v_child]) |> ignore
      } else if @bridge.truth(
          @bridge.and_then(@equipment_support.required(v_child, "isMesh"), () => {
            @bridge.value(
              !@bridge.truth(
                @equipment_support.required(
                  @equipment_support.required(v_child, "userData"),
                  "moving",
                ),
              ),
            )
          }),
        ) {
        let v_key : @bridge.V = @equipment_shapes.batch_key(v_child)
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_families, "has", [v_key])),
            ),
          ) {
          @bridge.call(v_families, "set", [v_key, @bridge.list([])]) |> ignore
        }
        @bridge.call(@bridge.call(v_families, "get", [v_key]), "push", [v_child])
        |> ignore
      }
    }
    for item_5699 in @bridge.entries(@bridge.call(v_families, "values", [])) {
      let v_parts : @bridge.V = item_5699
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
      let v_instances : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "InstancedMesh",
        ),
        [
          @equipment_support.required(
            @equipment_support.required(v_parts, @bridge.text(@bridge.value(0))),
            "geometry",
          ),
          @equipment_support.required(
            @equipment_support.required(v_parts, @bridge.text(@bridge.value(0))),
            "material",
          ),
          @equipment_support.required(v_parts, "length"),
        ],
      )
      for item_5878 in @bridge.entries(@bridge.call(v_parts, "entries", [])) {
        let group_5889 : @bridge.V = item_5878
        let v_index : @bridge.V = @equipment_support.required(group_5889, "0")
        let v_part : @bridge.V = @equipment_support.required(group_5889, "1")
        @bridge.call(v_part, "updateMatrix", []) |> ignore
        @bridge.call(v_instances, "setMatrixAt", [
          v_index,
          @equipment_support.required(v_part, "matrix"),
        ])
        |> ignore
        @bridge.call(v_part, "removeFromParent", []) |> ignore
      }
      @bridge.call(v_instances, "computeBoundingSphere", []) |> ignore
      @bridge.call(v_object, "add", [v_instances]) |> ignore
    }
    @bridge.missing
  })
  v_casework.val = @bridge.value((
    v_root : @bridge.V,
    v_top : @bridge.V,
    v_build_cover : @bridge.V,
  ) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Enclosure doors and roof"),
    ])
    let v_frame : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Machine base and supports"),
    ])
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0),
      @bridge.value(6.93),
      @bridge.value(0.27),
      @bridge.value(3.64),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0),
      @bridge.value(6.8),
      @bridge.value(0.07),
      @bridge.value(3.5),
    ])
    |> ignore
    for
      item_6370 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.08))),
          @bridge.value(0),
          @bridge.value(3.08),
        ]),
      ) {
      let v_x : @bridge.V = item_6370
      for
        item_6410 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.56))),
            @bridge.value(1.56),
          ]),
        ) {
        let v_z : @bridge.V = item_6410
        @bridge.invoke(v_box.val, [
          v_frame,
          @bridge.value("gasket"),
          v_x,
          @bridge.value(0.075),
          v_z,
          @bridge.value(0.25),
          @bridge.value(0.19),
          @bridge.value(0.25),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_build_cover, [v_shell, v_frame, v_top]) |> ignore
    return v_shell
  })
  v_mechanical_rig.val = @bridge.value((
    v_name : @bridge.V,
    v_height : @bridge.V,
    v_build_cover : @bridge.V,
  ) => {
    let v_root : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_root, "name", v_name) |> ignore
    let v_shell : @bridge.V = @bridge.invoke(v_casework.val, [
      v_root, v_height, v_build_cover,
    ])
    let v_rigs : @bridge.V = @bridge.list([])
    return @bridge.object([
      ("root", v_root),
      (
        "add",
        @bridge.value((
          v_name : @bridge.V,
          v_detail : @bridge.V,
          v_target : @bridge.V,
          v_run : @bridge.V,
          v_view : @bridge.V,
        ) => {
          let v_items : @bridge.V = @bridge.list([])
          @bridge.call(v_rigs, "push", [
            @bridge.object([
              ("name", v_name),
              ("detail", v_detail),
              (
                "target",
                @bridge.invoke(
                  v__v.val,
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_target]),
                  ]),
                ),
              ),
              ("items", v_items),
              ("run", v_run),
              ("view", v_view),
            ]),
          ])
          |> ignore
          return @bridge.value((
            v_object : @bridge.V,
            v_dx : @bridge.V,
            v_dy : @bridge.V,
            v_dz : @bridge.V,
          ) => {
            @bridge.call(v_items, "push", [
              @bridge.object([
                ("object", v_object),
                (
                  "seated",
                  @bridge.call(
                    @equipment_support.required(v_object, "position"),
                    "clone",
                    [],
                  ),
                ),
                ("exploded", @bridge.invoke(v__v.val, [v_dx, v_dy, v_dz])),
              ]),
            ])
            |> ignore
            @bridge.missing
          })
        }),
      ),
      (
        "result",
        @bridge.value((v_after_animate : @bridge.V) => {
          @bridge.invoke(v_batch_rigid_parts.val, [v_root]) |> ignore
          @bridge.put(v_shell, "visible", @bridge.value(false)) |> ignore
          return @bridge.object([
            ("root", v_root),
            ("shell", v_shell),
            (
              "assemblies",
              @bridge.call(v_rigs, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_7202 : @bridge.V = arg_0
                  let v_name : @bridge.V = @equipment_support.required(
                    group_7202, "name",
                  )
                  let v_detail : @bridge.V = @equipment_support.required(
                    group_7202, "detail",
                  )
                  let v_target : @bridge.V = @equipment_support.required(
                    group_7202, "target",
                  )
                  let v_view : @bridge.V = @equipment_support.required(
                    group_7202, "view",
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
                v_active : @bridge.V,
                v_mode : @bridge.V,
                v_phase : @bridge.V,
              ) => {
                for
                  item_7321 in @bridge.entries(
                    @bridge.call(v_rigs, "entries", []),
                  ) {
                  let group_7332 : @bridge.V = item_7321
                  let v_index : @bridge.V = @equipment_support.required(
                    group_7332, "0",
                  )
                  let v_rig : @bridge.V = @equipment_support.required(
                    group_7332, "1",
                  )
                  let v_selected : @bridge.V = @bridge.value(
                    @bridge.equal(v_index, v_active),
                  )
                  let v_exploded : @bridge.V = if @bridge.truth(
                      @bridge.and_then(v_selected, () => {
                        @bridge.value(
                          @bridge.equal(v_mode, @bridge.value("assemble")),
                        )
                      }),
                    ) {
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.invoke(v_smoothstep.val, [
                          v_phase,
                          @bridge.value(0),
                          @bridge.value(1),
                        ]),
                      ),
                    )
                  } else {
                    @bridge.value(0)
                  }
                  for
                    item_7521 in @bridge.entries(
                      @equipment_support.required(v_rig, "items"),
                    ) {
                    let group_7532 : @bridge.V = item_7521
                    let v_object : @bridge.V = @equipment_support.required(
                      group_7532, "object",
                    )
                    let v_seated : @bridge.V = @equipment_support.required(
                      group_7532, "seated",
                    )
                    let v_offset : @bridge.V = @equipment_support.required(
                      group_7532, "exploded",
                    )
                    @bridge.call(
                      @bridge.call(
                        @equipment_support.required(v_object, "position"),
                        "copy",
                        [v_seated],
                      ),
                      "addScaledVector",
                      [v_offset, v_exploded],
                    )
                    |> ignore
                  }
                  let v_operating : @bridge.V = @bridge.and_then(v_selected, () => {
                    @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                  })
                  @bridge.call(v_rig, "run", [
                    if @bridge.truth(v_operating) {
                      v_phase
                    } else {
                      @bridge.value(0)
                    },
                    v_operating,
                    @bridge.and_then(v_selected, () => {
                      @bridge.value(
                        !@bridge.equal(v_mode, @bridge.value("shell")),
                      )
                    }),
                    v_exploded,
                  ])
                  |> ignore
                }
                @bridge.invoke_if(v_after_animate, [v_active, v_mode, v_phase])
                |> ignore
                @bridge.missing
              }),
            ),
          ])
        }),
      ),
    ])
  })
  v_wet_load_port.val = @bridge.value((
    v_parent : @bridge.V,
    v_index : @bridge.V,
    v_x : @bridge.V,
    v_front : @bridge.V,
    v_installed_carrier : @bridge.V,
  ) => {
    let v_port : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("FOUP load port " + @bridge.text(v_index) + ""),
      v_x,
      @bridge.value(1.02),
      v_front,
    ])
    let v_door : @bridge.V = @bridge.invoke(v_group.val, [
      v_port,
      @bridge.value("Front-opening dock door"),
    ])
    @bridge.invoke(v_box.val, [
      v_door,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(0.44),
      @bridge.value(0),
      @bridge.value(1.34),
      @bridge.value(0.89),
      @bridge.value(0.06),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_door,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.045),
      @bridge.value(1.25),
      @bridge.value(0.8),
      @bridge.value(0.07),
    ])
    |> ignore
    for
      item_8219 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
          @bridge.value(0.41),
        ]),
      ) {
      let v_offset : @bridge.V = item_8219
      @bridge.invoke(v_disc.val, [
        v_door,
        @bridge.value("gasket"),
        v_offset,
        @bridge.value(0.53),
        @bridge.value(0.089),
        @bridge.value(0.074),
        @bridge.value(0.028),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_door,
        @bridge.value("steel"),
        v_offset,
        @bridge.value(0.53),
        @bridge.value(0.108),
        @bridge.value(0.031),
        @bridge.value(0.011),
        @bridge.value("z"),
      ])
      |> ignore
    }
    let v_seat_depth : @bridge.V = if @bridge.truth(v_installed_carrier) {
      @bridge.value(0.94)
    } else {
      @bridge.value(0.79)
    }
    let v_seat_z : @bridge.V = @bridge.value(
      @bridge.number(v_seat_depth) / @bridge.number(@bridge.value(2)),
    )
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      v_seat_z,
      @bridge.value(1.45),
      @bridge.value(0.68),
      v_seat_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0.015),
      @bridge.add(v_seat_z, @bridge.value(0.026)),
      @bridge.value(1.43),
      @bridge.value(0.085),
      @bridge.add(v_seat_depth, @bridge.value(0.06)),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.085),
      v_seat_z,
      @bridge.value(1.21),
      @bridge.value(0.077),
      @bridge.value(
        @bridge.number(v_seat_depth) - @bridge.number(@bridge.value(0.03)),
      ),
    ])
    |> ignore
    for
      item_8658 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(0.64),
          ]),
          @bridge.list([@bridge.value(0.38), @bridge.value(0.64)]),
          @bridge.list([@bridge.value(0), @bridge.value(0.25)]),
        ]),
      ) {
      let group_8669 : @bridge.V = item_8658
      let v_px : @bridge.V = @equipment_support.required(group_8669, "0")
      let v_pz : @bridge.V = @equipment_support.required(group_8669, "1")
      @bridge.invoke(v_disc.val, [
        v_port,
        @bridge.value("gasket"),
        v_px,
        @bridge.value(0.137),
        v_pz,
        @bridge.value(0.075),
        @bridge.value(0.03),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_installed_carrier))) {
      return @bridge.missing
    }
    let v_width : @bridge.V = @bridge.value(1.16)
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
    let v_carrier : @bridge.V = @bridge.invoke(v_group.val, [
      v_port,
      @bridge.value("Seated wafer carrier"),
      @bridge.value(0),
      @bridge.value(0.15),
      v_seat_z,
    ])
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("carrier"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_height) - @bridge.number(@bridge.value(0.055)),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0),
      v_width,
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.055)),
      ),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_height) * @bridge.number(@bridge.value(0.46)),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
          ),
        ) -
        @bridge.number(@bridge.value(0.012)),
      ),
      @bridge.value(1),
      @bridge.value(
        @bridge.number(v_height) * @bridge.number(@bridge.value(0.76)),
      ),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("carrier"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.089)),
      ),
      @bridge.value(0),
      @bridge.value(1.07),
      @bridge.value(0.07),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.037)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.0275)),
      ),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.055),
      @bridge.value(0.36),
    ])
    |> ignore
    for
      item_9299 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_offset : @bridge.V = item_9299
      let mut v_rib : @bridge.V = @bridge.value(0)
      let mut first_9334 = true
      while true {
        if first_9334 {
          first_9334 = false
        } else {
          ({
            let prior = v_rib
            ({
              v_rib = @bridge.add(v_rib, @bridge.value(1))
              v_rib
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_rib, @bridge.value(5), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_carrier,
          @bridge.value("copper"),
          @bridge.value(
            @bridge.number(v_offset) *
            @bridge.number(
              @bridge.add(
                @bridge.value(0.38),
                @bridge.value(
                  @bridge.number(@bridge.value(0.038)) * @bridge.number(v_rib),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_height) * @bridge.number(@bridge.value(0.46)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.012)),
          ),
          @bridge.value(0.013),
          @bridge.value(
            @bridge.number(v_height) * @bridge.number(@bridge.value(0.78)),
          ),
          @bridge.value(0.024),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_spin_bowl.val = @bridge.value((
    v_parent : @bridge.V,
    v_radius : @bridge.V,
    v_accent : @bridge.V,
  ) => {
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_radius, @bridge.value(0.12))) *
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.018))),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_radius, @bridge.value(0.015))) *
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(v_curved_wall.val, [
      v_parent,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(0),
      v_radius,
      @bridge.value(0.32),
    ])
    |> ignore
    for
      item_9776 in @bridge.entries(
        @bridge.list([@bridge.value(0.08), @bridge.value(0.34)]),
      ) {
      let v_y : @bridge.V = item_9776
      let v_rim : @bridge.V = @bridge.invoke(v_ring.val, [
        v_parent,
        @bridge.value("steel"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        v_radius,
        @bridge.value(0.025),
        @bridge.value(
          @bridge.number(v__t_a_u.val) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v__p_i.val),
                ),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          ),
        ),
      ])
      @bridge.put(
        @equipment_support.required(v_rim, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v__p_i.val),
            ),
          ) /
          @bridge.number(@bridge.value(6)),
        ),
      )
      |> ignore
    }
    @bridge.invoke(v_fastener_ring.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.008))),
      @bridge.add(v_radius, @bridge.value(0.07)),
      @bridge.value(10),
    ])
    |> ignore
    @bridge.missing
  })
  v_diaphragm_valve.val = @bridge.value((v_root : @bridge.V) => {
    let v_backplate : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Supply valve bracket"),
    ])
    @bridge.invoke(v_box.val, [
      v_backplate,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(1.34),
      @bridge.value(1.34),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_backplate,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.043))),
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(1.38),
      @bridge.value(0.1),
      @bridge.value(0.63),
    ])
    |> ignore
    @bridge.invoke(v_hardware.val, [
      v_backplate,
      @bridge.value(0),
      @bridge.value(0.017),
      @bridge.value(-@bridge.number(@bridge.value(0.06))),
      @bridge.value(1.21),
      @bridge.value(0.49),
    ])
    |> ignore
    let v_valve : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Sectioned pneumatic diaphragm valve"),
    ])
    @bridge.invoke(v_box.val, [
      v_valve,
      @bridge.value("panel"),
      @bridge.value(0),
      @bridge.value(0.036),
      @bridge.value(0),
      @bridge.value(0.84),
      @bridge.value(0.072),
      @bridge.value(0.32),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_valve,
      @bridge.value("panel"),
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0.6),
      @bridge.value(0.211),
      @bridge.value(0.054),
    ])
    |> ignore
    let v_shape : @bridge.V = @bridge.call(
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
          @bridge.value(-@bridge.number(@bridge.value(0.175))),
          @bridge.value(0.072),
        ],
      ),
      "lineTo",
      [@bridge.value(0.175), @bridge.value(0.072)],
    )
    @bridge.call(
      @bridge.call(
        @bridge.call(v_shape, "quadraticCurveTo", [
          @bridge.value(0.082),
          @bridge.value(0.072),
          @bridge.value(0.037),
          @bridge.value(0.153),
        ]),
        "lineTo",
        [
          @bridge.value(-@bridge.number(@bridge.value(0.037))),
          @bridge.value(0.153),
        ],
      ),
      "quadraticCurveTo",
      [
        @bridge.value(-@bridge.number(@bridge.value(0.082))),
        @bridge.value(0.072),
        @bridge.value(-@bridge.number(@bridge.value(0.175))),
        @bridge.value(0.072),
      ],
    )
    |> ignore
    let v_weir : @bridge.V = @bridge.invoke(v_part.val, [
      v_valve,
      @equipment_shapes.extrude(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "ExtrudeGeometry",
        ),
        [
          v_shape,
          @bridge.object([
            ("depth", @bridge.value(0.243)),
            ("bevelEnabled", @bridge.value(false)),
            ("curveSegments", @bridge.value(12)),
          ]),
        ],
      ),
      @bridge.value("enamel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.1215))),
    ])
    @bridge.put(v_weir, "name", @bridge.value("Diaphragm weir seat")) |> ignore
    let v_section_metal : @bridge.V = @bridge.call(
      @equipment_support.required(v_paint.val, "steel"),
      "clone",
      [],
    )
    @bridge.put(
      v_section_metal,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    for
      item_10901 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_10901
      for
        item_10933 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.295),
              @bridge.value(0.105),
              @bridge.value(0.11),
            ]),
            @bridge.list([
              @bridge.value(0.377),
              @bridge.value(0.094),
              @bridge.value(0.056),
            ]),
            @bridge.list([
              @bridge.value(0.44),
              @bridge.value(0.071),
              @bridge.value(0.082),
            ]),
          ]),
        ) {
        let group_10943 : @bridge.V = item_10933
        let v_offset : @bridge.V = @equipment_support.required(group_10943, "0")
        let v_radius : @bridge.V = @equipment_support.required(group_10943, "1")
        let v_width : @bridge.V = @equipment_support.required(group_10943, "2")
        let v_union : @bridge.V = @bridge.invoke(v_part.val, [
          v_valve,
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "CylinderGeometry",
            ),
            [
              v_radius,
              v_radius,
              v_width,
              @bridge.value(8),
              @bridge.value(1),
              @bridge.value(true),
              @bridge.value(
                @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
              ),
              v__p_i.val,
            ],
          ),
          @bridge.value("steel"),
          @bridge.value(@bridge.number(v_side) * @bridge.number(v_offset)),
          @bridge.value(0.15),
          @bridge.value(0),
        ])
        @bridge.put(v_union, "material", v_section_metal) |> ignore
        @bridge.put(
          @equipment_support.required(v_union, "rotation"),
          "z",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_valve,
        @bridge.value("panel"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.236)),
        ),
        @bridge.value(0.255),
        @bridge.value(0),
        @bridge.value(0.05),
        @bridge.value(0.056),
        @bridge.value(0.32),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_valve,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.257),
      @bridge.value(-@bridge.number(@bridge.value(0.167))),
      @bridge.value(0.49),
      @bridge.value(0.068),
      @bridge.value(0.065),
    ])
    |> ignore
    let v_diaphragm_geometry = @equipment_shapes.plane(
      @equipment_support.required(bindings, "Rend"),
      0.45,
      0.34,
      24,
      16,
    )
    @bridge.call(v_diaphragm_geometry, "rotateX", [
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    let v_membrane : @bridge.V = @bridge.invoke(v_part.val, [
      v_valve,
      v_diaphragm_geometry,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(v_membrane, "name", @bridge.value("Flexible valve diaphragm"))
    |> ignore
    @bridge.put(
      v_membrane,
      "material",
      @bridge.call(
        @equipment_support.required(v_membrane, "material"),
        "clone",
        [],
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_membrane, "material"),
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    @bridge.put(v_membrane, "frustumCulled", @bridge.value(false)) |> ignore
    let v_vertices : @bridge.V = @bridge.call(
      v_diaphragm_geometry,
      "getAttribute",
      [@bridge.value("position")],
    )
    @bridge.call(v_vertices, "setUsage", [
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DynamicDrawUsage",
      ),
    ])
    |> ignore
    let v_profile : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([
        ("length", @equipment_support.required(v_vertices, "count")),
      ]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_smoothstep.val, [
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.call(v_vertices, "getX", [v_i]),
                  ]),
                  @bridge.value(0.039),
                  @bridge.value(0.225),
                ]),
              ),
            ),
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_smoothstep.val, [
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.call(v_vertices, "getZ", [v_i]),
                  ]),
                  @bridge.value(0.122),
                  @bridge.value(0.17),
                ]),
              ),
            ),
          ),
        )
      }),
    ])
    let v_bonnet : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Sectioned actuator bonnet"),
    ])
    @bridge.invoke(v_curved_wall.val, [
      v_bonnet,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.56),
      @bridge.value(0),
      @bridge.value(0.214),
      @bridge.value(0.49),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_bonnet,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.813),
      @bridge.value(0),
      @bridge.value(0.459),
      @bridge.value(0.052),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_bonnet,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.852),
      @bridge.value(0),
      @bridge.value(0.212),
      @bridge.value(0.047),
    ])
    |> ignore
    @bridge.invoke(v_fastener_ring.val, [
      v_bonnet,
      @bridge.value("steel"),
      @bridge.value(0.849),
      @bridge.value(0.178),
      @bridge.value(6),
    ])
    |> ignore
    let v_piston : @bridge.V = @bridge.invoke(v_group.val, [
      v_valve,
      @bridge.value("Diaphragm piston and stem"),
    ])
    @bridge.invoke(v_disc.val, [
      v_piston,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(0.528),
      @bridge.value(0),
      @bridge.value(0.362),
      @bridge.value(0.069),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_piston,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.524),
      @bridge.value(0),
      @bridge.value(0.183),
      @bridge.value(0.014),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_piston,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.357),
      @bridge.value(0),
      @bridge.value(0.072),
      @bridge.value(0.34),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_piston,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.178),
      @bridge.value(0),
      @bridge.value(0.108),
      @bridge.value(0.05),
    ])
    |> ignore
    let v_coil : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(63))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_t : @bridge.V = @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(62)),
            )
            return @bridge.invoke(v__v.val, [
              @bridge.value(
                @bridge.number(@bridge.value(0.106)) *
                @bridge.number(
                  @bridge.invoke(v_cos.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) * @bridge.number(v__t_a_u.val),
                        ),
                      ) *
                      @bridge.number(@bridge.value(4)),
                    ),
                  ]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.216)) * @bridge.number(v_t),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.106)) *
                @bridge.number(
                  @bridge.invoke(v_sin.val, [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) * @bridge.number(v__t_a_u.val),
                        ),
                      ) *
                      @bridge.number(@bridge.value(4)),
                    ),
                  ]),
                ),
              ),
            ])
          }),
        ]),
      ],
    )
    let v_spring_geometry : @bridge.V = @equipment_shapes.tube(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TubeGeometry",
      ),
      [
        v_coil,
        @bridge.value(62),
        @bridge.value(0.008),
        @bridge.value(6),
        @bridge.value(false),
      ],
    )
    let v_spring : @bridge.V = @bridge.invoke(v_part.val, [
      v_valve,
      v_spring_geometry,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0.572),
      @bridge.value(0),
    ])
    @bridge.put(v_spring, "name", @bridge.value("Diaphragm return spring"))
    |> ignore
    @bridge.put(
      @equipment_support.required(v_spring, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    let v_wire : @bridge.V = @bridge.call(v_spring_geometry, "getAttribute", [
      @bridge.value("position"),
    ])
    let v_wire_rest : @bridge.V = @bridge.call(
      @equipment_support.required(v_wire, "array"),
      "slice",
      [],
    )
    @bridge.call(v_wire, "setUsage", [
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DynamicDrawUsage",
      ),
    ])
    |> ignore
    let v_inlet : @bridge.V = @bridge.invoke(v_pipe.val, [
      v_bonnet,
      @bridge.value("amber"),
      @bridge.value(0.027),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.53),
          @bridge.value(0.46),
          @bridge.value(-@bridge.number(@bridge.value(0.19))),
        ]),
        @bridge.list([
          @bridge.value(0.4),
          @bridge.value(0.46),
          @bridge.value(-@bridge.number(@bridge.value(0.19))),
        ]),
        @bridge.list([
          @bridge.value(0.28),
          @bridge.value(0.46),
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
        ]),
        @bridge.list([
          @bridge.value(0.17),
          @bridge.value(0.46),
          @bridge.value(0),
        ]),
      ]),
    ])
    let v_pilots : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(3))]),
      @bridge.value(() => {
        @bridge.invoke(v_sphere.val, [
          v_valve,
          @bridge.value("gold"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.032),
        ])
      }),
    ])
    let v_liquid : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(9))]),
      @bridge.value(() => {
        @bridge.invoke(v_sphere.val, [
          v_valve,
          @bridge.value("water"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.064),
          @bridge.value(0.041),
        ])
      }),
    ])
    for
      item_13188 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_pilots]),
            @bridge.call(@bridge.global("Array"), "from", [v_liquid]),
          ]),
        ),
      ) {
      let v_drop : @bridge.V = item_13188
      @bridge.put(
        @equipment_support.required(v_drop, "userData"),
        "moving",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.call(v_pilots, "forEach", [
      @bridge.value((v_drop : @bridge.V) => {
        @bridge.put(v_drop, "name", @bridge.value("Pilot air marker")) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_liquid, "forEach", [
      @bridge.value((v_drop : @bridge.V) => {
        @bridge.put(v_drop, "name", @bridge.value("Valve liquid marker"))
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    let v_pipes : @bridge.V = @bridge.invoke(v_group.val, [
      v_valve,
      @bridge.value("Inlet and outlet pipes"),
    ])
    @bridge.invoke(v_pipe.val, [
      v_pipes,
      @bridge.value("water"),
      @bridge.value(0.044),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.57))),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.57))),
          @bridge.value(0.15),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0.15),
          @bridge.value(0),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_pipes,
      @bridge.value("water"),
      @bridge.value(0.044),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(0.15),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.56),
          @bridge.value(0.15),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.56),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.66),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0),
        ]),
      ]),
    ])
    |> ignore
    let mut v_last_lift : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(1)),
    )
    return @bridge.object([
      ("valve", v_valve),
      ("bonnet", v_bonnet),
      (
        "run",
        @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
          let v_lift : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.137)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.19),
                    @bridge.value(0.37),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.67),
                    @bridge.value(0.85),
                  ]),
                ),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_piston, "position"),
            "y",
            v_lift,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_spring, "position"),
            "y",
            @bridge.add(@bridge.value(0.572), v_lift),
          )
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.equal(v_lift, v_last_lift))) {
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_13858 = true
              while true {
                if first_13858 {
                  first_13858 = false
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
                        @equipment_support.required(v_vertices, "count"),
                        "<",
                      ),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_vertices, "setY", [
                  v_i,
                  @bridge.value(
                    @bridge.number(@bridge.value(0.278)) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(0.125)) -
                            @bridge.number(v_lift),
                          ),
                        ) *
                        @bridge.number(
                          @equipment_support.required(
                            v_profile,
                            @bridge.text(v_i),
                          ),
                        ),
                      ),
                    ),
                  ),
                ])
                |> ignore
              }
            }
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_13947 = true
              while true {
                if first_13947 {
                  first_13947 = false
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
                        @equipment_support.required(v_wire, "count"),
                        "<",
                      ),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_wire, "setY", [
                  v_i,
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        v_wire_rest,
                        @bridge.text(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(@bridge.value(3)) *
                              @bridge.number(v_i),
                            ),
                            @bridge.value(1),
                          ),
                        ),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_lift) *
                            @bridge.number(
                              @bridge.call(@bridge.global("Math"), "floor", [
                                @bridge.value(
                                  @bridge.number(v_i) /
                                  @bridge.number(@bridge.value(7)),
                                ),
                              ]),
                            ),
                          ),
                        ) /
                        @bridge.number(@bridge.value(62)),
                      ),
                    ),
                  ),
                ])
                |> ignore
              }
            }
            @bridge.put(v_vertices, "needsUpdate", @bridge.value(true))
            |> ignore
            @bridge.put(v_wire, "needsUpdate", @bridge.value(true)) |> ignore
            @bridge.call(v_diaphragm_geometry, "computeVertexNormals", [])
            |> ignore
            @bridge.call(v_spring_geometry, "computeVertexNormals", [])
            |> ignore
            ({
              v_last_lift = v_lift
              v_last_lift
            })
            |> ignore
          }
          let v_air_on : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.11), ">"))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.71), "<"))
            },
          )
          @bridge.call(v_pilots, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
              let v_progress : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_phase) * @bridge.number(@bridge.value(5)),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(
                        @equipment_support.required(v_pilots, "length"),
                      ),
                    ),
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              )
              @bridge.put(v_dot, "visible", v_air_on) |> ignore
              @bridge.call(v_inlet, "getPoint", [
                v_progress,
                @equipment_support.required(v_dot, "position"),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_liquid, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
              let v_progress : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_phase) * @bridge.number(@bridge.value(3)),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(
                        @equipment_support.required(v_liquid, "length"),
                      ),
                    ),
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              )
              let v_open : @bridge.V = @bridge.value(
                @bridge.compare(v_lift, @bridge.value(0.061), ">"),
              )
              let v_x : @bridge.V = @bridge.invoke(v_lerp.val, [
                @bridge.value(-@bridge.number(@bridge.value(0.445))),
                if @bridge.truth(v_open) {
                  @bridge.value(0.445)
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(0.146)))
                },
                v_progress,
              ])
              @bridge.call(
                @equipment_support.required(v_dot, "position"),
                "set",
                [
                  v_x,
                  @bridge.add(
                    @bridge.value(0.15),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.034)) *
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "max", [
                          @bridge.value(0),
                          @bridge.value(
                            @bridge.number(@bridge.value(1)) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.call(@bridge.global("Math"), "abs", [
                                    v_x,
                                  ]),
                                ) /
                                @bridge.number(@bridge.value(0.19)),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ),
                  ),
                  @bridge.value(0.063),
                ],
              )
              |> ignore
              @bridge.put(
                v_dot,
                "visible",
                @bridge.and_then(
                  @bridge.and_then(v_active, () => {
                    @bridge.value(
                      @bridge.compare(v_phase, @bridge.value(0.03), ">"),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_phase, @bridge.value(0.96), "<"),
                    )
                  },
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_cleaning_stream.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_count : @bridge.V,
    v_color : @bridge.V,
    v_size : @bridge.V,
  ) => {
    let v_drops : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", v_count)]),
      @bridge.value(() => {
        let v_drop : @bridge.V = @bridge.invoke(v_sphere.val, [
          v_parent,
          v_color,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          v_size,
        ])
        @bridge.put(v_drop, "name", v_name) |> ignore
        @bridge.put(
          @equipment_support.required(v_drop, "userData"),
          "moving",
          @bridge.value(true),
        )
        |> ignore
        return v_drop
      }),
    ])
    return @bridge.value((
      v_phase : @bridge.V,
      v_on : @bridge.V,
      v_point_at : @bridge.V,
    ) => {
      for item_15057 in @bridge.entries(@bridge.call(v_drops, "entries", [])) {
        let group_15068 : @bridge.V = item_15057
        let v_i : @bridge.V = @equipment_support.required(group_15068, "0")
        let v_drop : @bridge.V = @equipment_support.required(group_15068, "1")
        @bridge.put(v_drop, "visible", v_on) |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_on))) {
          @bridge.call(@equipment_support.required(v_drop, "position"), "set", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
          ])
          |> ignore
          continue
        }
        @bridge.invoke(v_point_at, [
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(7)),
                ),
                @bridge.value(@bridge.number(v_i) / @bridge.number(v_count)),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          ),
          @equipment_support.required(v_drop, "position"),
          v_i,
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_cleaner_nozzles.val = @bridge.value((v_arm : @bridge.V, v_reach : @bridge.V) => {
    let v_head : @bridge.V = @bridge.invoke(v_group.val, [
      v_arm,
      @bridge.value("Internal mixing nozzle"),
      @bridge.value(-@bridge.number(v_reach)),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_section : @bridge.V = @bridge.invoke(v_part.val, [
      v_head,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.09),
              @bridge.value(-@bridge.number(@bridge.value(0.204))),
            ]),
            @bridge.list([
              @bridge.value(0.122),
              @bridge.value(-@bridge.number(@bridge.value(0.204))),
            ]),
            @bridge.list([
              @bridge.value(0.122),
              @bridge.value(-@bridge.number(@bridge.value(0.043))),
            ]),
            @bridge.list([
              @bridge.value(0.09),
              @bridge.value(-@bridge.number(@bridge.value(0.043))),
            ]),
            @bridge.list([
              @bridge.value(0.09),
              @bridge.value(-@bridge.number(@bridge.value(0.204))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_15491 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_15491, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_15491, "1",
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
        @bridge.value(36),
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(0.48)),
        ),
        @bridge.value(
          @bridge.number(v__p_i.val) * @bridge.number(@bridge.value(1.04)),
        ),
      ]),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      v_section,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "steel"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_section, "material"),
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    let v_cartridge : @bridge.V = @bridge.invoke(v_group.val, [
      v_head,
      @bridge.value("Sectioned atomizer outlet"),
    ])
    let v_mouth : @bridge.V = @bridge.invoke(v_part.val, [
      v_cartridge,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.021),
              @bridge.value(-@bridge.number(@bridge.value(0.298))),
            ]),
            @bridge.list([
              @bridge.value(0.053),
              @bridge.value(-@bridge.number(@bridge.value(0.298))),
            ]),
            @bridge.list([
              @bridge.value(0.105),
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
            ]),
            @bridge.list([
              @bridge.value(0.079),
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
            ]),
            @bridge.list([
              @bridge.value(0.021),
              @bridge.value(-@bridge.number(@bridge.value(0.298))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_15830 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_15830, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_15830, "1",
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
        @bridge.value(36),
      ]),
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(v_mouth, "name", @bridge.value("Atomizer outlet bore"))
    |> ignore
    let v_mixing : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.193))),
      @bridge.value(0),
    ])
    let v_inlet_routes : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value("water"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.058),
              @bridge.value(0.076),
              @bridge.value(-@bridge.number(@bridge.value(0.061))),
            ]),
            @bridge.list([
              @bridge.value(0.026),
              @bridge.value(0.005),
              @bridge.value(-@bridge.number(@bridge.value(0.047))),
            ]),
            @bridge.list([
              @bridge.value(0.023),
              @bridge.value(-@bridge.number(@bridge.value(0.138))),
              @bridge.value(-@bridge.number(@bridge.value(0.028))),
            ]),
          ]),
        ]),
        @bridge.list([
          @bridge.value("amber"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.043),
              @bridge.value(0.064),
              @bridge.value(0.071),
            ]),
            @bridge.list([
              @bridge.value(0.087),
              @bridge.value(-@bridge.number(@bridge.value(0.045))),
              @bridge.value(0.057),
            ]),
            @bridge.list([
              @bridge.value(0.066),
              @bridge.value(-@bridge.number(@bridge.value(0.152))),
              @bridge.value(0.038),
            ]),
          ]),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_16127 : @bridge.V = arg_0
          let v_color : @bridge.V = @equipment_support.required(
            group_16127, "0",
          )
          let v_path : @bridge.V = @equipment_support.required(group_16127, "1")
          let v_tail : @bridge.V = @bridge.call(v_path, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          @bridge.invoke(v_pipe.val, [
            v_head,
            v_color,
            @bridge.value(0.017),
            v_path,
          ])
          |> ignore
          return @bridge.invoke(v_pipe.val, [
            v_head,
            v_color,
            @bridge.value(0.009),
            @bridge.list([v_tail, @bridge.call(v_mixing, "toArray", [])]),
          ])
        }),
      ],
    )
    for
      item_16272 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.061))),
            @bridge.value("water"),
          ]),
          @bridge.list([@bridge.value(0.071), @bridge.value("amber")]),
        ]),
      ) {
      let group_16283 : @bridge.V = item_16272
      let v_z : @bridge.V = @equipment_support.required(group_16283, "0")
      let v_color : @bridge.V = @equipment_support.required(group_16283, "1")
      @bridge.invoke(v_pipe.val, [
        v_arm,
        v_color,
        @bridge.value(0.024),
        @bridge.list([
          @bridge.list([@bridge.value(0), @bridge.value(0.08), v_z]),
          @bridge.list([
            @bridge.add(
              @bridge.value(-@bridge.number(v_reach)),
              @bridge.value(0.086),
            ),
            @bridge.value(0.08),
            v_z,
          ]),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_head,
        @bridge.value("dark"),
        @bridge.value(0.06),
        @bridge.value(0.08),
        v_z,
        @bridge.value(0.066),
        @bridge.value(0.033),
        @bridge.value("x"),
      ])
      |> ignore
    }
    let v_rinse_head : @bridge.V = @bridge.invoke(v_group.val, [
      v_arm,
      @bridge.value("Independent front rinse nozzle"),
      @bridge.add(@bridge.value(-@bridge.number(v_reach)), @bridge.value(0.228)),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.invoke(v_pipe.val, [
      v_rinse_head,
      @bridge.value("water"),
      @bridge.value(0.018),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.02),
          @bridge.value(0.071),
          @bridge.value(-@bridge.number(@bridge.value(0.103))),
        ]),
        @bridge.list([
          @bridge.value(0.019),
          @bridge.value(-@bridge.number(@bridge.value(0.037))),
          @bridge.value(-@bridge.number(@bridge.value(0.103))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.156))),
          @bridge.value(0),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_part.val, [
      v_rinse_head,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.022),
              @bridge.value(-@bridge.number(@bridge.value(0.231))),
            ]),
            @bridge.list([
              @bridge.value(0.042),
              @bridge.value(-@bridge.number(@bridge.value(0.231))),
            ]),
            @bridge.list([
              @bridge.value(0.051),
              @bridge.value(-@bridge.number(@bridge.value(0.145))),
            ]),
            @bridge.list([
              @bridge.value(0.022),
              @bridge.value(-@bridge.number(@bridge.value(0.145))),
            ]),
            @bridge.list([
              @bridge.value(0.022),
              @bridge.value(-@bridge.number(@bridge.value(0.231))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_16722 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_16722, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_16722, "1",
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
        @bridge.value(28),
      ]),
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    let v_wetting : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
      v_rinse_head,
      @bridge.value("Front pre-rinse tracer"),
      @bridge.value(5),
      @bridge.value("water"),
      @bridge.value(0.028),
    ])
    let v_feeds : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value("water"), @bridge.value("amber")]),
      "map",
      [
        @bridge.value((v_color : @bridge.V, v_i : @bridge.V) => {
          @bridge.invoke(v_cleaning_stream.val, [
            v_head,
            @bridge.add(@bridge.value("Atomizer inlet tracer "), v_i),
            @bridge.value(4),
            v_color,
            @bridge.value(0.027),
          ])
        }),
      ],
    )
    let v_spray : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
      v_head,
      @bridge.value("Mixed spray tracer"),
      @bridge.value(11),
      @bridge.value("water"),
      @bridge.value(0.029),
    ])
    let v_active_impact : @bridge.V = @bridge.invoke(v_part.val, [
      v_arm,
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "RingGeometry",
        ),
        [@bridge.value(0.031), @bridge.value(0.067), @bridge.value(24)],
      ),
      @bridge.value("water"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_active_impact, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(v_active_impact, "name", @bridge.value("Front spray impact"))
    |> ignore
    let v_front_hit : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_rinse_hit : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_wafer_local : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_outlet : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.298))),
      @bridge.value(0),
    ])
    let v_rinse_outlet : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.231))),
      @bridge.value(0),
    ])
    return @bridge.value((
      v_phase : @bridge.V,
      v_rinsing : @bridge.V,
      v_mixing_on : @bridge.V,
      v_sample : @bridge.V,
      v_gap : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_cartridge, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.18)))) *
          @bridge.number(v_gap),
        ),
      )
      |> ignore
      @bridge.call(v_front_hit, "set", [
        @bridge.value(0),
        @bridge.add(
          @equipment_support.required(
            @bridge.call(v_head, "worldToLocal", [
              @bridge.call(v_sample, "getWorldPosition", [v_wafer_local]),
            ]),
            "y",
          ),
          @bridge.value(0.016),
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_rinse_hit, "set", [
        @bridge.value(0),
        @bridge.add(
          @equipment_support.required(
            @bridge.call(v_rinse_head, "worldToLocal", [
              @bridge.call(v_sample, "getWorldPosition", [v_wafer_local]),
            ]),
            "y",
          ),
          @bridge.value(0.016),
        ),
        @bridge.value(0),
      ])
      |> ignore
      for item_17629 in @bridge.entries(@bridge.call(v_feeds, "entries", [])) {
        let group_17640 : @bridge.V = item_17629
        let v_i : @bridge.V = @equipment_support.required(group_17640, "0")
        let v_feed : @bridge.V = @equipment_support.required(group_17640, "1")
        @bridge.invoke(v_feed, [
          v_phase,
          v_mixing_on,
          @bridge.value((v_t : @bridge.V, v_out : @bridge.V) => {
            @bridge.call(v_out, "copy", [
              @bridge.call(
                @equipment_support.required(v_inlet_routes, @bridge.text(v_i)),
                "getPoint",
                [v_t],
              ),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.invoke(v_spray, [
        v_phase,
        v_mixing_on,
        @bridge.value((v_t : @bridge.V, v_out : @bridge.V, v_i : @bridge.V) => {
          @bridge.call(v_out, "lerpVectors", [v_mixing, v_front_hit, v_t])
          |> ignore
          let v_fan : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.058)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@equipment_support.required(v_outlet, "y")) -
                      @bridge.number(@equipment_support.required(v_out, "y")),
                    ),
                  ) /
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@equipment_support.required(v_outlet, "y")) -
                      @bridge.number(
                        @equipment_support.required(v_front_hit, "y"),
                      ),
                    ),
                  ),
                ),
              ]),
            ),
          )
          @bridge.put(
            v_out,
            "x",
            @bridge.add(
              @equipment_support.required(v_out, "x"),
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_cos.val, [
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(2.4)),
                    ),
                  ]),
                ) *
                @bridge.number(v_fan),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_out,
            "z",
            @bridge.add(
              @equipment_support.required(v_out, "z"),
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_sin.val, [
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(2.4)),
                    ),
                  ]),
                ) *
                @bridge.number(v_fan),
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.invoke(v_wetting, [
        v_phase,
        v_rinsing,
        @bridge.value((v_t : @bridge.V, v_out : @bridge.V) => {
          @bridge.call(v_out, "lerpVectors", [v_rinse_outlet, v_rinse_hit, v_t])
        }),
      ])
      |> ignore
      @bridge.put(
        v_active_impact,
        "visible",
        @bridge.alternative(v_rinsing, () => v_mixing_on),
      )
      |> ignore
      @bridge.call(
        @equipment_support.required(v_active_impact, "position"),
        "copy",
        [if @bridge.truth(v_mixing_on) { v_front_hit } else { v_rinse_hit }],
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_active_impact, "position"),
        "x",
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_active_impact, "position"),
            "x",
          ),
          @equipment_support.required(
            @equipment_support.required(
              if @bridge.truth(v_mixing_on) {
                v_head
              } else {
                v_rinse_head
              },
              "position",
            ),
            "x",
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_active_impact, "position"),
        "y",
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_active_impact, "position"),
            "y",
          ),
          @bridge.value(0.003),
        ),
      )
      |> ignore
      return v_active_impact
    })
  })
  v_cleaner_recovery.val = @bridge.value((v_cup : @bridge.V) => {
    let v_section : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_plumbing : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
    v_section.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_profile : @bridge.V,
      arg_4 : @bridge.V,
      arg_5 : @bridge.V,
    ) => {
      let v_start : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.value(0.94)
      })
      let v_sweep : @bridge.V = @bridge.defaulted(arg_5, () => {
        @bridge.value(
          @bridge.number(v__t_a_u.val) - @bridge.number(@bridge.value(1.5)),
        )
      })
      let v_contour : @bridge.V = @bridge.call(v_profile, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_19076 : @bridge.V = arg_0
          let v_r : @bridge.V = @equipment_support.required(group_19076, "0")
          let v_y : @bridge.V = @equipment_support.required(group_19076, "1")
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            [v_r, v_y],
          )
        }),
      ])
      let v_surface : @bridge.V = @bridge.invoke(v_part.val, [
        v_parent,
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          v_contour,
          @bridge.value(36),
          v_start,
          v_sweep,
        ]),
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      @bridge.put(
        v_surface,
        "material",
        @bridge.call(
          @equipment_support.required(v_surface, "material"),
          "clone",
          [],
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_surface, "material"),
        "side",
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "DoubleSide",
        ),
      )
      |> ignore
      @bridge.put(v_surface, "name", v_name) |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_sweep, v__t_a_u.val, "<")),
        ) {
        let v_cap : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ShapeGeometry",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Shape",
              ),
              [v_contour],
            ),
          ],
        )
        for
          item_19421 in @bridge.entries(
            @bridge.list([v_start, @bridge.add(v_start, v_sweep)]),
          ) {
          let v_theta : @bridge.V = item_19421
          let v_face : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Mesh",
            ),
            [v_cap, @equipment_support.required(v_surface, "material")],
          )
          @bridge.put(
            @equipment_support.required(v_face, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v_theta) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_parent, "add", [v_face]) |> ignore
        }
      }
      @bridge.missing
    })
    v_plumbing.val = @bridge.value((
      v_color : @bridge.V,
      v_radius : @bridge.V,
      v_points : @bridge.V,
    ) => {
      @bridge.invoke(v_pipe.val, [v_cup, v_color, v_radius, v_points]) |> ignore
      let v_body : @bridge.V = @bridge.call(
        @equipment_support.required(v_cup, "children"),
        "at",
        [@bridge.value(-@bridge.number(@bridge.value(1)))],
      )
      @bridge.put(
        v_body,
        "material",
        @bridge.call(@equipment_support.required(v_body, "material"), "clone", []),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_body, "material"),
        "transparent",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_body, "material"),
        "opacity",
        @bridge.value(0.4),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_body, "material"),
        "depthWrite",
        @bridge.value(false),
      )
      |> ignore
      @bridge.missing
    })
    v_route.val = @bridge.value((v_points : @bridge.V) => {
      let v_path : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CurvePath",
        ),
        [],
      )
      @bridge.call(
        @bridge.call(v_points, "slice", [@bridge.value(1)]),
        "forEach",
        [
          @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_path, "add", [
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "LineCurve3",
                ),
                [
                  @bridge.invoke(
                    v__v.val,
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @equipment_support.required(v_points, @bridge.text(v_i)),
                      ]),
                    ]),
                  ),
                  @bridge.invoke(
                    v__v.val,
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_v]),
                    ]),
                  ),
                ],
              ),
            ])
          }),
        ],
      )
      |> ignore
      return v_path
    })
    let v_angle : @bridge.V = @bridge.value(0.81)
    let v_radial : @bridge.V = @bridge.value((v_r : @bridge.V, v_y : @bridge.V) => {
      @bridge.list([
        @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
        ),
        v_y,
        @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
        ),
      ])
    })
    let v_liquid_port : @bridge.V = @bridge.invoke(v_radial, [
      @bridge.value(1.096),
      @bridge.value(-@bridge.number(@bridge.value(0.187))),
    ])
    let v_air_port : @bridge.V = @bridge.invoke(v_radial, [
      @bridge.value(0.815),
      @bridge.value(-@bridge.number(@bridge.value(0.187))),
    ])
    let v_floor : @bridge.V = @bridge.call(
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
        @bridge.value(1.214),
        @bridge.value(0),
        v__t_a_u.val,
      ],
    )
    @bridge.call(@equipment_support.required(v_floor, "holes"), "push", [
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
          @bridge.value(0.516),
          @bridge.value(0),
          v__t_a_u.val,
          @bridge.value(true),
        ],
      ),
    ])
    |> ignore
    for
      item_18623 in @bridge.entries(
        @bridge.list([
          @bridge.list([v_liquid_port, @bridge.value(0.047)]),
          @bridge.list([v_air_port, @bridge.value(0.042)]),
        ]),
      ) {
      let group_18634 : @bridge.V = item_18623
      let group_18635 : @bridge.V = @equipment_support.required(
        group_18634, "0",
      )
      let v_x : @bridge.V = @equipment_support.required(group_18635, "0")
      let v_z : @bridge.V = @equipment_support.required(group_18635, "2")
      let v_r : @bridge.V = @equipment_support.required(group_18634, "1")
      @bridge.call(@equipment_support.required(v_floor, "holes"), "push", [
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
            v_x,
            @bridge.value(-@bridge.number(v_z)),
            v_r,
            @bridge.value(0),
            v__t_a_u.val,
            @bridge.value(true),
          ],
        ),
      ])
      |> ignore
    }
    let v_tray : @bridge.V = @bridge.invoke(v_part.val, [
      v_cup,
      @equipment_shapes.extrude(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "ExtrudeGeometry",
        ),
        [
          v_floor,
          @bridge.object([
            ("depth", @bridge.value(0.04)),
            ("bevelEnabled", @bridge.value(false)),
            ("curveSegments", @bridge.value(32)),
          ]),
        ],
      ),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.227))),
      @bridge.value(0),
    ])
    @bridge.put(
      v_tray,
      "name",
      @bridge.value("Cleaner recovery floor with two ports"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_tray, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    let v_outer : @bridge.V = @bridge.invoke(v_group.val, [
      v_cup,
      @bridge.value("Cleaner outer splash cup"),
    ])
    @bridge.invoke(v_section.val, [
      v_outer,
      @bridge.value("Turned outer splash hood"),
      @bridge.value("teal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(1.178),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([
          @bridge.value(1.214),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([@bridge.value(1.214), @bridge.value(0.323)]),
        @bridge.list([@bridge.value(1.088), @bridge.value(0.455)]),
        @bridge.list([@bridge.value(1.055), @bridge.value(0.455)]),
        @bridge.list([@bridge.value(1.178), @bridge.value(0.308)]),
        @bridge.list([
          @bridge.value(1.178),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_section.val, [
      v_outer,
      @bridge.value("Outer cup clamping flange"),
      @bridge.value("steel"),
      @bridge.list([
        @bridge.list([
          @bridge.value(1.183),
          @bridge.value(-@bridge.number(@bridge.value(0.137))),
        ]),
        @bridge.list([
          @bridge.value(1.274),
          @bridge.value(-@bridge.number(@bridge.value(0.137))),
        ]),
        @bridge.list([
          @bridge.value(1.274),
          @bridge.value(-@bridge.number(@bridge.value(0.088))),
        ]),
        @bridge.list([
          @bridge.value(1.183),
          @bridge.value(-@bridge.number(@bridge.value(0.088))),
        ]),
        @bridge.list([
          @bridge.value(1.183),
          @bridge.value(-@bridge.number(@bridge.value(0.137))),
        ]),
      ]),
    ])
    |> ignore
    let v_inner : @bridge.V = @bridge.invoke(v_group.val, [
      v_cup,
      @bridge.value("Cleaner chevron guide and hanging skirt"),
    ])
    @bridge.invoke(v_section.val, [
      v_inner,
      @bridge.value("Annular sloped drip guide"),
      @bridge.value("panel"),
      @bridge.list([
        @bridge.list([@bridge.value(0.64), @bridge.value(0.062)]),
        @bridge.list([@bridge.value(0.686), @bridge.value(0.108)]),
        @bridge.list([@bridge.value(1.026), @bridge.value(0.022)]),
        @bridge.list([
          @bridge.value(1.026),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
        ]),
        @bridge.list([
          @bridge.value(0.995),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
        ]),
        @bridge.list([@bridge.value(0.995), @bridge.value(0.001)]),
        @bridge.list([@bridge.value(0.686), @bridge.value(0.084)]),
        @bridge.list([@bridge.value(0.64), @bridge.value(0.039)]),
        @bridge.list([@bridge.value(0.64), @bridge.value(0.062)]),
      ]),
    ])
    |> ignore
    let v_weir : @bridge.V = @bridge.invoke(v_group.val, [
      v_cup,
      @bridge.value("Cleaner mist separation baffle"),
    ])
    @bridge.invoke(v_section.val, [
      v_weir,
      @bridge.value("Raised annular separating wall"),
      @bridge.value("amber"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.893),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([
          @bridge.value(0.93),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([
          @bridge.value(0.93),
          @bridge.value(-@bridge.number(@bridge.value(0.054))),
        ]),
        @bridge.list([
          @bridge.value(0.919),
          @bridge.value(-@bridge.number(@bridge.value(0.044))),
        ]),
        @bridge.list([
          @bridge.value(0.893),
          @bridge.value(-@bridge.number(@bridge.value(0.044))),
        ]),
        @bridge.list([
          @bridge.value(0.893),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_section.val, [
      v_cup,
      @bridge.value("Inner exhaust plenum wall"),
      @bridge.value("frame"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.635),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([
          @bridge.value(0.672),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
        @bridge.list([@bridge.value(0.672), @bridge.value(0.064)]),
        @bridge.list([@bridge.value(0.635), @bridge.value(0.064)]),
        @bridge.list([
          @bridge.value(0.635),
          @bridge.value(-@bridge.number(@bridge.value(0.187))),
        ]),
      ]),
    ])
    |> ignore
    for
      item_20550 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            v_liquid_port,
            @bridge.value(0.047),
            @bridge.value("waste"),
          ]),
          @bridge.list([v_air_port, @bridge.value(0.042), @bridge.value("teal")]),
        ]),
      ) {
      let group_20561 : @bridge.V = item_20550
      let group_20562 : @bridge.V = @equipment_support.required(
        group_20561, "0",
      )
      let v_x : @bridge.V = @equipment_support.required(group_20562, "0")
      let v_z : @bridge.V = @equipment_support.required(group_20562, "2")
      let v_r : @bridge.V = @equipment_support.required(group_20561, "1")
      let v_color : @bridge.V = @equipment_support.required(group_20561, "2")
      @bridge.invoke(v_section.val, [
        @bridge.invoke(v_group.val, [
          v_cup,
          @bridge.value("Port flange"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.228))),
          v_z,
        ]),
        @bridge.value("Bored outlet fitting"),
        v_color,
        @bridge.list([
          @bridge.list([
            v_r,
            @bridge.value(-@bridge.number(@bridge.value(0.071))),
          ]),
          @bridge.list([
            @bridge.add(v_r, @bridge.value(0.021)),
            @bridge.value(-@bridge.number(@bridge.value(0.071))),
          ]),
          @bridge.list([
            @bridge.add(v_r, @bridge.value(0.021)),
            @bridge.value(0.001),
          ]),
          @bridge.list([v_r, @bridge.value(0.001)]),
          @bridge.list([
            v_r,
            @bridge.value(-@bridge.number(@bridge.value(0.071))),
          ]),
        ]),
        @bridge.value(0),
        v__t_a_u.val,
      ])
      |> ignore
    }
    let v_gutter : @bridge.V = @bridge.invoke(v_radial, [
      @bridge.value(1.096),
      @bridge.value(-@bridge.number(@bridge.value(0.165))),
    ])
    let v_waste_line : @bridge.V = @bridge.list([
      v_gutter,
      v_liquid_port,
      @bridge.invoke(v_radial, [
        @bridge.value(1.096),
        @bridge.value(-@bridge.number(@bridge.value(0.315))),
      ]),
      @bridge.list([
        @bridge.value(1.25),
        @bridge.value(-@bridge.number(@bridge.value(0.316))),
        @bridge.value(0.751),
      ]),
      @bridge.list([
        @bridge.value(1.52),
        @bridge.value(-@bridge.number(@bridge.value(0.361))),
        @bridge.value(0.751),
      ]),
      @bridge.list([
        @bridge.value(2.47),
        @bridge.value(-@bridge.number(@bridge.value(0.361))),
        @bridge.value(0.751),
      ]),
    ])
    let v_exhaust_line : @bridge.V = @bridge.list([
      v_air_port,
      @bridge.invoke(v_radial, [
        @bridge.value(0.815),
        @bridge.value(-@bridge.number(@bridge.value(0.283))),
      ]),
      @bridge.list([
        @bridge.value(0.683),
        @bridge.value(-@bridge.number(@bridge.value(0.283))),
        @bridge.value(0.482),
      ]),
      @bridge.list([
        @bridge.value(1.14),
        @bridge.value(-@bridge.number(@bridge.value(0.283))),
        @bridge.value(0.38),
      ]),
      @bridge.list([
        @bridge.value(1.62),
        @bridge.value(-@bridge.number(@bridge.value(0.127))),
        @bridge.value(0.318),
      ]),
      @bridge.list([
        @bridge.value(2.47),
        @bridge.value(-@bridge.number(@bridge.value(0.127))),
        @bridge.value(0.318),
      ]),
    ])
    @bridge.invoke(v_plumbing.val, [
      @bridge.value("waste"),
      @bridge.value(0.054),
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(1.096),
              @bridge.value(-@bridge.number(@bridge.value(0.296))),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_waste_line, "slice", [@bridge.value(2)]),
          ]),
        ]),
      ),
    ])
    |> ignore
    @bridge.invoke(v_plumbing.val, [
      @bridge.value("teal"),
      @bridge.value(0.049),
      @bridge.call(v_exhaust_line, "slice", [@bridge.value(1)]),
    ])
    |> ignore
    for
      item_21473 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("Cleaner liquid outlet flange"),
            @bridge.value(-@bridge.number(@bridge.value(0.361))),
            @bridge.value(0.751),
            @bridge.value(0.077),
            @bridge.value("waste"),
          ]),
          @bridge.list([
            @bridge.value("Cleaner exhaust outlet flange"),
            @bridge.value(-@bridge.number(@bridge.value(0.127))),
            @bridge.value(0.318),
            @bridge.value(0.071),
            @bridge.value("teal"),
          ]),
        ]),
      ) {
      let group_21484 : @bridge.V = item_21473
      let v_name : @bridge.V = @equipment_support.required(group_21484, "0")
      let v_y : @bridge.V = @equipment_support.required(group_21484, "1")
      let v_z : @bridge.V = @equipment_support.required(group_21484, "2")
      let v_r : @bridge.V = @equipment_support.required(group_21484, "3")
      let v_color : @bridge.V = @equipment_support.required(group_21484, "4")
      let v_joint : @bridge.V = @bridge.invoke(v_group.val, [
        v_cup,
        v_name,
        @bridge.value(2.46),
        v_y,
        v_z,
      ])
      @bridge.put(
        @equipment_support.required(v_joint, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_section.val, [
        v_joint,
        @bridge.value("Through-bore downstream flange"),
        v_color,
        @bridge.list([
          @bridge.list([
            @bridge.value(
              @bridge.number(v_r) - @bridge.number(@bridge.value(0.022)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
          @bridge.list([
            v_r,
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
          @bridge.list([v_r, @bridge.value(0.045)]),
          @bridge.list([
            @bridge.value(
              @bridge.number(v_r) - @bridge.number(@bridge.value(0.022)),
            ),
            @bridge.value(0.045),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(v_r) - @bridge.number(@bridge.value(0.022)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
        ]),
        @bridge.value(0),
        v__t_a_u.val,
      ])
      |> ignore
    }
    let v_shed : @bridge.V = @bridge.invoke(v_route.val, [
      @bridge.list([
        @bridge.invoke(v_radial, [@bridge.value(0.76), @bridge.value(0.401)]),
        @bridge.invoke(v_radial, [@bridge.value(0.97), @bridge.value(0.363)]),
        @bridge.invoke(v_radial, [@bridge.value(1.166), @bridge.value(0.27)]),
        @bridge.invoke(v_radial, [
          @bridge.value(1.166),
          @bridge.value(-@bridge.number(@bridge.value(0.125))),
        ]),
        v_gutter,
      ]),
    ])
    let v_drain : @bridge.V = @bridge.invoke(v_route.val, [v_waste_line])
    let v_mist : @bridge.V = @bridge.invoke(v_route.val, [
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(1.085),
              @bridge.value(0.259),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(1.085),
              @bridge.value(-@bridge.number(@bridge.value(0.146))),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(0.962),
              @bridge.value(-@bridge.number(@bridge.value(0.146))),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(0.962),
              @bridge.value(-@bridge.number(@bridge.value(0.015))),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_radial, [
              @bridge.value(0.838),
              @bridge.value(-@bridge.number(@bridge.value(0.015))),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [v_exhaust_line]),
        ]),
      ),
    ])
    let v_routes : @bridge.V = @bridge.list([
      @bridge.list([
        v_shed,
        @bridge.invoke(v_cleaning_stream.val, [
          v_cup,
          @bridge.value("Cleaner shed liquid tracer"),
          @bridge.value(8),
          @bridge.value("water"),
          @bridge.value(0.033),
        ]),
        @bridge.value(0.13),
        @bridge.value(0.64),
      ]),
      @bridge.list([
        v_drain,
        @bridge.invoke(v_cleaning_stream.val, [
          v_cup,
          @bridge.value("Cleaner waste outlet tracer"),
          @bridge.value(11),
          @bridge.value("water"),
          @bridge.value(0.033),
        ]),
        @bridge.value(0.19),
        @bridge.value(0.82),
      ]),
      @bridge.list([
        v_mist,
        @bridge.invoke(v_cleaning_stream.val, [
          v_cup,
          @bridge.value("Cleaner exhaust tracer"),
          @bridge.value(16),
          @bridge.value("gold"),
          @bridge.value(0.029),
        ]),
        @bridge.value(0.035),
        @bridge.value(0.96),
      ]),
    ])
    return @bridge.object([
      ("outer", v_outer),
      ("inner", v_inner),
      ("weir", v_weir),
      (
        "run",
        @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
          for item_22683 in @bridge.entries(v_routes) {
            let group_22694 : @bridge.V = item_22683
            let v_path : @bridge.V = @equipment_support.required(
              group_22694, "0",
            )
            let v_drops : @bridge.V = @equipment_support.required(
              group_22694, "1",
            )
            let v_start : @bridge.V = @equipment_support.required(
              group_22694, "2",
            )
            let v_end : @bridge.V = @equipment_support.required(
              group_22694, "3",
            )
            @bridge.invoke(v_drops, [
              v_phase,
              @bridge.and_then(
                @bridge.and_then(v_active, () => {
                  @bridge.value(@bridge.compare(v_phase, v_start, ">"))
                }),
                () => @bridge.value(@bridge.compare(v_phase, v_end, "<")),
              ),
              @bridge.value((v_progress : @bridge.V, v_out : @bridge.V) => {
                @bridge.call(v_path, "getPoint", [v_progress, v_out])
              }),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_cleaner_liquid_separation.val = @bridge.value((v_parent : @bridge.V) => {
    let v_wall : Ref[@bridge.V] = Ref(@bridge.missing)
    v_wall.val = @bridge.value((
      v_owner : @bridge.V,
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_profile : @bridge.V,
      arg_4 : @bridge.V,
      arg_5 : @bridge.V,
    ) => {
      let v_start : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.value(0.94)
      })
      let v_sweep : @bridge.V = @bridge.defaulted(arg_5, () => {
        @bridge.value(
          @bridge.number(v__t_a_u.val) - @bridge.number(@bridge.value(1.5)),
        )
      })
      let v_face : @bridge.V = @bridge.invoke(v_part.val, [
        v_owner,
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_23104 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_23104, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_23104, "1",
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
          @bridge.value(32),
          v_start,
          v_sweep,
        ]),
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      @bridge.put(v_face, "name", v_name) |> ignore
      @bridge.put(
        v_face,
        "material",
        @bridge.call(
          @equipment_support.required(v_paint.val, @bridge.text(v_color)),
          "clone",
          [],
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_face, "material"),
        "side",
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "DoubleSide",
        ),
      )
      |> ignore
      @bridge.missing
    })
    let v_station : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("CELLESTA-i chemistry recovery study"),
    ])
    let v_selector : @bridge.V = @bridge.invoke(v_group.val, [
      v_station,
      @bridge.value("Cleaner lifted drain selector"),
    ])
    @bridge.invoke(v_wall.val, [
      v_selector,
      @bridge.value("Two-tier guard lip"),
      @bridge.value("panel"),
      @bridge.list([
        @bridge.list([@bridge.value(0.866), @bridge.value(0.378)]),
        @bridge.list([@bridge.value(0.937), @bridge.value(0.347)]),
        @bridge.list([@bridge.value(1.009), @bridge.value(0.28)]),
        @bridge.list([@bridge.value(1.009), @bridge.value(0.191)]),
        @bridge.list([@bridge.value(0.977), @bridge.value(0.191)]),
        @bridge.list([@bridge.value(0.977), @bridge.value(0.276)]),
        @bridge.list([@bridge.value(0.926), @bridge.value(0.32)]),
        @bridge.list([@bridge.value(0.866), @bridge.value(0.349)]),
        @bridge.list([@bridge.value(0.866), @bridge.value(0.378)]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_wall.val, [
      v_selector,
      @bridge.value("Guard lower return skirt"),
      @bridge.value("steel"),
      @bridge.list([
        @bridge.list([@bridge.value(0.981), @bridge.value(0.201)]),
        @bridge.list([@bridge.value(1.013), @bridge.value(0.201)]),
        @bridge.list([@bridge.value(1.013), @bridge.value(0.067)]),
        @bridge.list([@bridge.value(0.981), @bridge.value(0.067)]),
        @bridge.list([@bridge.value(0.981), @bridge.value(0.201)]),
      ]),
    ])
    |> ignore
    let v_selector_rods : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_cylinder : @bridge.V = @bridge.invoke(v_group.val, [
            v_station,
            @bridge.value("Cup selector cylinder"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(1.16)),
            ),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
          ])
          @bridge.invoke(v_disc.val, [
            v_cylinder,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.041))),
            @bridge.value(0),
            @bridge.value(0.112),
            @bridge.value(0.23),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_cylinder,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.067),
            @bridge.value(0),
            @bridge.value(0.134),
            @bridge.value(0.033),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_selector,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(1.04)),
            ),
            @bridge.value(0.278),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
            @bridge.value(0.31),
            @bridge.value(0.042),
            @bridge.value(0.106),
          ])
          |> ignore
          return @bridge.invoke(v_disc.val, [
            v_cylinder,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.16),
            @bridge.value(0),
            @bridge.value(0.043),
            @bridge.value(0.24),
          ])
        }),
      ],
    )
    let v_outlet_angle : @bridge.V = @bridge.value(0.81)
    let v_radial : @bridge.V = @bridge.value((v_r : @bridge.V, v_y : @bridge.V) => {
      @bridge.list([
        @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.invoke(v_sin.val, [v_outlet_angle])),
        ),
        v_y,
        @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.invoke(v_cos.val, [v_outlet_angle])),
        ),
      ])
    })
    let v_branches : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(0.887),
          @bridge.value("water"),
          @bridge.value("waste"),
        ]),
        @bridge.list([
          @bridge.value(1.108),
          @bridge.value("gold"),
          @bridge.value("teal"),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_24145 : @bridge.V = arg_0
          let v_r : @bridge.V = @equipment_support.required(group_24145, "0")
          let v_fluid : @bridge.V = @equipment_support.required(
            group_24145, "1",
          )
          let v_hardware : @bridge.V = @equipment_support.required(
            group_24145, "2",
          )
          let group_24184 : @bridge.V = @bridge.invoke(v_radial, [
            v_r,
            @bridge.value(-@bridge.number(@bridge.value(0.19))),
          ])
          let v_x : @bridge.V = @equipment_support.required(group_24184, "0")
          let v_z : @bridge.V = @equipment_support.required(group_24184, "2")
          let v_limits : @bridge.V = if @bridge.truth(v_index) {
            @bridge.list([@bridge.value(1.033), @bridge.value(1.198)])
          } else {
            @bridge.list([@bridge.value(0.809), @bridge.value(0.963)])
          }
          for
            item_24269 in @bridge.entries(
              @bridge.list([
                @bridge.list([
                  @equipment_support.required(
                    v_limits,
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.add(
                    @equipment_support.required(
                      v_limits,
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.value(0.023),
                  ),
                ]),
                @bridge.list([
                  @equipment_support.required(
                    v_limits,
                    @bridge.text(@bridge.value(1)),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        v_limits,
                        @bridge.text(@bridge.value(1)),
                      ),
                    ) -
                    @bridge.number(@bridge.value(0.023)),
                  ),
                ]),
              ]),
            ) {
            let group_24280 : @bridge.V = item_24269
            let v_edge : @bridge.V = @equipment_support.required(
              group_24280, "0",
            )
            let v_inner : @bridge.V = @equipment_support.required(
              group_24280, "1",
            )
            @bridge.invoke(v_wall.val, [
              v_station,
              @bridge.value("Gutter upstand"),
              v_hardware,
              @bridge.list([
                @bridge.list([
                  v_edge,
                  @bridge.value(-@bridge.number(@bridge.value(0.189))),
                ]),
                @bridge.list([v_edge, @bridge.value(0.031)]),
                @bridge.list([v_inner, @bridge.value(0.031)]),
                @bridge.list([
                  v_inner,
                  @bridge.value(-@bridge.number(@bridge.value(0.189))),
                ]),
                @bridge.list([
                  v_edge,
                  @bridge.value(-@bridge.number(@bridge.value(0.189))),
                ]),
              ]),
            ])
            |> ignore
          }
          let v_floor : @bridge.V = @bridge.call(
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
              @equipment_support.required(
                v_limits,
                @bridge.text(@bridge.value(1)),
              ),
              @bridge.value(0),
              v__t_a_u.val,
            ],
          )
          for
            item_24543 in @bridge.entries(
              @bridge.list([
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(0),
                  @equipment_support.required(
                    v_limits,
                    @bridge.text(@bridge.value(0)),
                  ),
                ]),
                @bridge.list([v_x, v_z, @bridge.value(0.037)]),
              ]),
            ) {
            let group_24554 : @bridge.V = item_24543
            let v_fx : @bridge.V = @equipment_support.required(group_24554, "0")
            let v_fz : @bridge.V = @equipment_support.required(group_24554, "1")
            let v_radius : @bridge.V = @equipment_support.required(
              group_24554, "2",
            )
            @bridge.call(
              @equipment_support.required(v_floor, "holes"),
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
                    v_fx,
                    @bridge.value(-@bridge.number(v_fz)),
                    v_radius,
                    @bridge.value(0),
                    v__t_a_u.val,
                    @bridge.value(true),
                  ],
                ),
              ],
            )
            |> ignore
          }
          let v_gutter : @bridge.V = @bridge.invoke(v_part.val, [
            v_station,
            @equipment_shapes.extrude(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "ExtrudeGeometry",
              ),
              [
                v_floor,
                @bridge.object([
                  ("depth", @bridge.value(0.035)),
                  ("bevelEnabled", @bridge.value(false)),
                  ("curveSegments", @bridge.value(24)),
                ]),
              ],
            ),
            v_hardware,
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.189))),
            @bridge.value(0),
          ])
          @bridge.put(
            @equipment_support.required(v_gutter, "rotation"),
            "x",
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.put(
            v_gutter,
            "name",
            if @bridge.truth(v_index) {
              @bridge.value("Cleaner reuse gutter")
            } else {
              @bridge.value("Cleaner rinse gutter")
            },
          )
          |> ignore
          let v_fitting : @bridge.V = @bridge.invoke(v_group.val, [
            v_station,
            if @bridge.truth(v_index) {
              @bridge.value("Cleaner reuse port")
            } else {
              @bridge.value("Cleaner rinse port")
            },
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.182))),
            v_z,
          ])
          @bridge.invoke(v_wall.val, [
            v_fitting,
            @bridge.value("Drain nipple with open bore"),
            v_hardware,
            @bridge.list([
              @bridge.list([
                @bridge.value(0.037),
                @bridge.value(-@bridge.number(@bridge.value(0.112))),
              ]),
              @bridge.list([
                @bridge.value(0.055),
                @bridge.value(-@bridge.number(@bridge.value(0.112))),
              ]),
              @bridge.list([@bridge.value(0.055), @bridge.value(0)]),
              @bridge.list([@bridge.value(0.037), @bridge.value(0)]),
              @bridge.list([
                @bridge.value(0.037),
                @bridge.value(-@bridge.number(@bridge.value(0.112))),
              ]),
            ]),
            @bridge.value(0),
            v__t_a_u.val,
          ])
          |> ignore
          let v_y : @bridge.V = if @bridge.truth(v_index) {
            @bridge.value(-@bridge.number(@bridge.value(0.34)))
          } else {
            @bridge.value(-@bridge.number(@bridge.value(0.424)))
          }
          let v_terminal : @bridge.V = if @bridge.truth(v_index) {
            @bridge.value(0.38)
          } else {
            @bridge.value(0.92)
          }
          let v_route : @bridge.V = @bridge.list([
            @bridge.invoke(v_radial, [
              v_r,
              @bridge.value(-@bridge.number(@bridge.value(0.285))),
            ]),
            @bridge.list([@bridge.value(1.19), v_y, v_z]),
            @bridge.list([@bridge.value(1.5), v_y, v_terminal]),
            @bridge.list([@bridge.value(2.13), v_y, v_terminal]),
          ])
          let v_line : @bridge.V = @bridge.invoke(v_pipe.val, [
            v_station,
            v_hardware,
            @bridge.value(0.045),
            v_route,
          ])
          let v_sleeve : @bridge.V = @bridge.call(
            @equipment_support.required(v_station, "children"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          @bridge.put(
            v_sleeve,
            "material",
            @bridge.call(
              @equipment_support.required(v_paint.val, @bridge.text(v_hardware)),
              "clone",
              [],
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_sleeve, "material"),
            "transparent",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_sleeve, "material"),
            "opacity",
            @bridge.value(0.45),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_sleeve, "material"),
            "depthWrite",
            @bridge.value(false),
          )
          |> ignore
          let v_joint : @bridge.V = @bridge.invoke(v_group.val, [
            v_station,
            if @bridge.truth(v_index) {
              @bridge.value("Cleaner chemistry return")
            } else {
              @bridge.value("Cleaner rinse discharge")
            },
            @bridge.value(2.12),
            v_y,
            v_terminal,
          ])
          @bridge.put(
            @equipment_support.required(v_joint, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.invoke(v_wall.val, [
            v_joint,
            @bridge.value("Bored hose union"),
            v_hardware,
            @bridge.list([
              @bridge.list([
                @bridge.value(0.044),
                @bridge.value(-@bridge.number(@bridge.value(0.06))),
              ]),
              @bridge.list([
                @bridge.value(0.072),
                @bridge.value(-@bridge.number(@bridge.value(0.06))),
              ]),
              @bridge.list([@bridge.value(0.072), @bridge.value(0.06)]),
              @bridge.list([@bridge.value(0.044), @bridge.value(0.06)]),
              @bridge.list([
                @bridge.value(0.044),
                @bridge.value(-@bridge.number(@bridge.value(0.06))),
              ]),
            ]),
            @bridge.value(0),
            v__t_a_u.val,
          ])
          |> ignore
          let v_flow : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
            v_station,
            if @bridge.truth(v_index) {
              @bridge.value("Cleaner reuse stream")
            } else {
              @bridge.value("Cleaner rinse stream")
            },
            @bridge.value(12),
            v_fluid,
            @bridge.value(0.042),
          ])
          let v_fall : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
            v_station,
            if @bridge.truth(v_index) {
              @bridge.value("Cleaner reuse falling liquid")
            } else {
              @bridge.value("Cleaner rinse falling liquid")
            },
            @bridge.value(7),
            v_fluid,
            @bridge.value(0.036),
          ])
          return @bridge.object([
            ("line", v_line),
            ("flow", v_flow),
            ("fall", v_fall),
            (
              "from",
              @bridge.invoke(
                v__v.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_radial, [
                      @bridge.value(0.76),
                      @bridge.value(0.403),
                    ]),
                  ]),
                ]),
              ),
            ),
            (
              "at",
              @bridge.invoke(
                v__v.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_radial, [
                      v_r,
                      if @bridge.truth(v_index) {
                        @bridge.value(0.32)
                      } else {
                        @bridge.value(0.35)
                      },
                    ]),
                  ]),
                ]),
              ),
            ),
            (
              "to",
              @bridge.invoke(
                v__v.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_radial, [
                      v_r,
                      @bridge.value(-@bridge.number(@bridge.value(0.285))),
                    ]),
                  ]),
                ]),
              ),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("station", v_station),
      ("selector", v_selector),
      (
        "animate",
        @bridge.value((
          v_phase : @bridge.V,
          v_active : @bridge.V,
          v_selected : @bridge.V,
          v_exploded : @bridge.V,
        ) => {
          @bridge.put(v_station, "visible", v_selected) |> ignore
          let v_raised : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.44),
                @bridge.value(0.57),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.86),
                @bridge.value(0.97),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_selector, "position"),
            "y",
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(0.13)) * @bridge.number(v_raised),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.44)) * @bridge.number(v_exploded),
              ),
            ),
          )
          |> ignore
          for item_26432 in @bridge.entries(v_selector_rods) {
            let v_rod : @bridge.V = item_26432
            @bridge.put(
              @equipment_support.required(v_rod, "scale"),
              "y",
              @bridge.add(
                @bridge.value(0.22),
                @equipment_support.required(
                  @equipment_support.required(v_selector, "position"),
                  "y",
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_rod, "position"),
              "y",
              @bridge.add(
                @bridge.value(0.061),
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_rod, "scale"),
                      "y",
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            )
            |> ignore
          }
          for
            item_26564 in @bridge.entries(
              @bridge.call(v_branches, "entries", []),
            ) {
            let group_26575 : @bridge.V = item_26564
            let v_index : @bridge.V = @equipment_support.required(
              group_26575, "0",
            )
            let group_26582 : @bridge.V = @equipment_support.required(
              group_26575, "1",
            )
            let v_line : @bridge.V = @equipment_support.required(
              group_26582, "line",
            )
            let v_flow : @bridge.V = @equipment_support.required(
              group_26582, "flow",
            )
            let v_fall : @bridge.V = @equipment_support.required(
              group_26582, "fall",
            )
            let v_from : @bridge.V = @equipment_support.required(
              group_26582, "from",
            )
            let v_at : @bridge.V = @equipment_support.required(
              group_26582, "at",
            )
            let v_to : @bridge.V = @equipment_support.required(
              group_26582, "to",
            )
            let v_enabled : @bridge.V = @bridge.and_then(v_active, () => {
              if @bridge.truth(v_index) {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_phase, @bridge.value(0.58), ">"),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_phase, @bridge.value(0.86), "<"),
                    )
                  },
                )
              } else {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_phase, @bridge.value(0.14), ">"),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_phase, @bridge.value(0.4), "<"),
                    )
                  },
                )
              }
            })
            @bridge.invoke(v_flow, [
              v_phase,
              v_enabled,
              @bridge.value((v_progress : @bridge.V, v_out : @bridge.V) => {
                @bridge.call(v_out, "copy", [
                  @bridge.call(v_line, "getPoint", [v_progress]),
                ])
              }),
            ])
            |> ignore
            @bridge.invoke(v_fall, [
              v_phase,
              v_enabled,
              @bridge.value((v_progress : @bridge.V, v_out : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_progress, @bridge.value(0.3), "<"),
                    ),
                  ) {
                  @bridge.call(v_out, "lerpVectors", [
                    v_from,
                    v_at,
                    @bridge.value(
                      @bridge.number(v_progress) /
                      @bridge.number(@bridge.value(0.3)),
                    ),
                  ])
                } else {
                  @bridge.call(v_out, "lerpVectors", [
                    v_at,
                    v_to,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_progress) -
                          @bridge.number(@bridge.value(0.3)),
                        ),
                      ) /
                      @bridge.number(@bridge.value(0.7)),
                    ),
                  ])
                }
              }),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_cleaner_cover.val = @bridge.value((
    v_shell : @bridge.V,
    v_frame : @bridge.V,
    v_top : @bridge.V,
  ) => {
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([@bridge.value(0.7), @bridge.value(0.22), @bridge.value(1)]),
    )
    |> ignore
    let v_front : @bridge.V = @bridge.value(2.88)
    let v_back : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(1.77)))
    let v_center : @bridge.V = @bridge.value(
      @bridge.number(@bridge.add(v_back, v_front)) /
      @bridge.number(@bridge.value(2)),
    )
    let v_depth : @bridge.V = @bridge.value(
      @bridge.number(v_front) - @bridge.number(v_back),
    )
    let v_outer : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("CELLESTA-i four-port enclosure"),
    ])
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(v_top, @bridge.value(0.045)),
      v_center,
      @bridge.value(6.79),
      @bridge.value(0.11),
      @bridge.add(v_depth, @bridge.value(0.085)),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(3.357))),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      v_center,
      @bridge.value(0.1),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(-@bridge.number(@bridge.value(1.73))),
      @bridge.value(6.7),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.43),
      @bridge.value(-@bridge.number(@bridge.value(1.66))),
      @bridge.value(6.62),
      @bridge.value(0.17),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.075)),
      ),
      @bridge.value(6.76),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(2.28),
      @bridge.value(6.76),
      @bridge.value(0.25),
      @bridge.value(1.05),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_outer,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.41))),
      v_front,
      @bridge.value(6.76),
      @bridge.value(0.83),
      @bridge.value(0.085),
    ])
    |> ignore
    for
      item_27839 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.7))),
          @bridge.value(1.7),
        ]),
      ) {
      let v_x : @bridge.V = item_27839
      @bridge.invoke(v_box.val, [
        v_outer,
        @bridge.value("light"),
        v_x,
        @bridge.value(
          @bridge.number(v_top) - @bridge.number(@bridge.value(1.03)),
        ),
        @bridge.add(v_front, @bridge.value(0.01)),
        @bridge.value(3.36),
        @bridge.value(0.5),
        @bridge.value(0.088),
      ])
      |> ignore
    }
    let v_loader : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("CELLESTA-i front load island"),
    ])
    for
      item_28011 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.52))),
            @bridge.value(-@bridge.number(@bridge.value(0.84))),
            @bridge.value(0.84),
            @bridge.value(2.52),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_28022 : @bridge.V = item_28011
      let v_index : @bridge.V = @equipment_support.required(group_28022, "0")
      let v_x : @bridge.V = @equipment_support.required(group_28022, "1")
      @bridge.invoke(v_wet_load_port.val, [
        v_loader,
        @bridge.add(v_index, @bridge.value(1)),
        v_x,
        v_front,
        @bridge.value(false),
      ])
      |> ignore
    }
    let v_bank : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("CELLESTA-i right process fascia"),
    ])
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("light"),
      @bridge.value(3.36),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.16),
      ),
      v_center,
      @bridge.value(0.09),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.28))),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("black"),
      @bridge.value(3.418),
      @bridge.add(
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.13),
      ),
      @bridge.value(1.28),
      @bridge.value(0.028),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(0.25))),
      @bridge.value(0.2),
    ])
    |> ignore
    for
      item_28340 in @bridge.entries(
        @bridge.list([
          @bridge.value(1.15),
          @bridge.value(1.8),
          @bridge.value(2.39),
        ]),
      ) {
      let v_y : @bridge.V = item_28340
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("fascia"),
        @bridge.value(3.42),
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(0.235))),
        @bridge.value(0.028),
        @bridge.value(0.59),
        @bridge.value(2.807),
      ])
      |> ignore
    }
    for
      item_28443 in @bridge.entries(
        @bridge.list([@bridge.value(1.47), @bridge.value(2.09)]),
      ) {
      let v_y : @bridge.V = item_28443
      let v_band : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Shape",
        ),
        [],
      )
      @bridge.call(v_band, "moveTo", [
        @bridge.value(-@bridge.number(@bridge.value(0.99))),
        @bridge.value(-@bridge.number(@bridge.value(0.09))),
      ])
      |> ignore
      @bridge.call(v_band, "quadraticCurveTo", [
        @bridge.value(0.04),
        @bridge.value(0.091),
        @bridge.value(0.99),
        @bridge.value(-@bridge.number(@bridge.value(0.068))),
      ])
      |> ignore
      @bridge.call(v_band, "lineTo", [@bridge.value(0.99), @bridge.value(0.071)])
      |> ignore
      @bridge.call(v_band, "quadraticCurveTo", [
        @bridge.value(0.06),
        @bridge.value(0.134),
        @bridge.value(-@bridge.number(@bridge.value(0.99))),
        @bridge.value(0.058),
      ])
      |> ignore
      @bridge.call(v_band, "closePath", []) |> ignore
      let v_insert : @bridge.V = @bridge.invoke(v_part.val, [
        v_bank,
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ShapeGeometry",
          ),
          [v_band, @bridge.value(8)],
        ),
        @bridge.value("black"),
        @bridge.value(3.44),
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(0.235))),
        @bridge.value(1.407),
      ])
      @bridge.put(
        @equipment_support.required(v_insert, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    let v_console : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("CELLESTA-i corner operator panel"),
      @bridge.value(3.425),
      @bridge.value(1.53),
      @bridge.value(2.15),
    ])
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.034),
      @bridge.value(0.73),
      @bridge.value(0.5),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_console,
      @bridge.value("gasket"),
      @bridge.value(0.025),
      @bridge.value(-@bridge.number(@bridge.value(0.15))),
      @bridge.value(0),
      @bridge.value(0.02),
      @bridge.value(0.28),
      @bridge.value(0.36),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_console,
      @bridge.value("gold"),
      @bridge.value(0.025),
      @bridge.value(0.243),
      @bridge.value(0.134),
      @bridge.value(0.114),
      @bridge.value(0.021),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_console,
      @bridge.value("stop"),
      @bridge.value(0.04),
      @bridge.value(0.243),
      @bridge.value(0.134),
      @bridge.value(0.07),
      @bridge.value(0.024),
      @bridge.value("x"),
    ])
    |> ignore
    for
      item_29124 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.125))),
          @bridge.value(-@bridge.number(@bridge.value(0.037))),
          @bridge.value(0.052),
        ]),
      ) {
      let v_z : @bridge.V = item_29124
      @bridge.invoke(v_box.val, [
        v_console,
        @bridge.value("panel"),
        @bridge.value(0.021),
        @bridge.value(0.135),
        v_z,
        @bridge.value(0.014),
        @bridge.value(0.037),
        @bridge.value(0.049),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_build_cleaner.val = @bridge.value(() => {
    let v_rig : @bridge.V = @bridge.invoke(v_mechanical_rig.val, [
      @bridge.value("WC-07 Single-wafer cleaner"),
      @bridge.value(2.77),
      v_cleaner_cover.val,
    ])
    let group_29325 : @bridge.V = v_rig
    let v_root : @bridge.V = @equipment_support.required(group_29325, "root")
    let v_pedestal : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Chamber base"),
      @bridge.value(-@bridge.number(@bridge.value(0.42))),
      @bridge.value(0.97),
      @bridge.value(0.14),
    ])
    @bridge.invoke(v_box.val, [
      v_pedestal,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.512))),
      @bridge.value(0),
      @bridge.value(2.72),
      @bridge.value(0.164),
      @bridge.value(2.49),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pedestal,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.326))),
      @bridge.value(-@bridge.number(@bridge.value(1.121))),
      @bridge.value(2.72),
      @bridge.value(0.26),
      @bridge.value(0.18),
    ])
    |> ignore
    for
      item_29525 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.246))),
          @bridge.value(1.246),
        ]),
      ) {
      let v_x : @bridge.V = item_29525
      @bridge.invoke(v_box.val, [
        v_pedestal,
        @bridge.value("rail"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.317))),
        @bridge.value(-@bridge.number(@bridge.value(0.754))),
        @bridge.value(0.18),
        @bridge.value(0.27),
        @bridge.value(0.66),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pedestal,
        @bridge.value("rail"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.317))),
        @bridge.value(1.03),
        @bridge.value(0.18),
        @bridge.value(0.27),
        @bridge.value(0.31),
      ])
      |> ignore
    }
    @bridge.invoke(v_hardware.val, [
      v_pedestal,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.203))),
      @bridge.value(0),
      @bridge.value(2.49),
      @bridge.value(2.01),
    ])
    |> ignore
    let v_cup : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Spin cup and seal"),
    ])
    let v_recovery : @bridge.V = @bridge.invoke(v_cleaner_recovery.val, [v_cup])
    let v_rotor_mount : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Spindle and motor cartridge"),
    ])
    @bridge.invoke(v_motor.val, [
      v_rotor_mount,
      @bridge.value(-@bridge.number(@bridge.value(0.35))),
      @bridge.value(0.32),
      @bridge.value(0.37),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_rotor_mount,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.017),
      @bridge.value(0),
      @bridge.value(0.8),
      @bridge.value(0.1),
    ])
    |> ignore
    let v_spindle : @bridge.V = @bridge.invoke(v_group.val, [
      v_rotor_mount,
      @bridge.value("Cleaner spin chuck"),
    ])
    @bridge.invoke(v_disc.val, [
      v_spindle,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.135),
      @bridge.value(0),
      @bridge.value(0.8),
      @bridge.value(0.15),
    ])
    |> ignore
    let v_chuck_rim : @bridge.V = @bridge.invoke(v_ring.val, [
      v_spindle,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.222),
      @bridge.value(0),
      @bridge.value(0.87),
      @bridge.value(0.053),
    ])
    let v_section_rim : @bridge.V = @bridge.call(
      @equipment_support.required(v_paint.val, "steel"),
      "clone",
      [],
    )
    @bridge.put(v_section_rim, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_section_rim, "opacity", @bridge.value(0.24)) |> ignore
    @bridge.put(v_section_rim, "depthWrite", @bridge.value(false)) |> ignore
    @bridge.invoke(v_ring.val, [
      v_spindle,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.159),
      @bridge.value(0),
      @bridge.value(0.87),
      @bridge.value(0.032),
    ])
    |> ignore
    let v_sample : @bridge.V = @bridge.invoke(v_group.val, [
      v_spindle,
      @bridge.value("Cleaner edge-held wafer"),
    ])
    @bridge.put(
      @bridge.invoke(v_wafer.val, [
        v_sample,
        @bridge.value(0),
        @bridge.value(0.76),
      ]),
      "name",
      @bridge.value("Cleaner wafer face"),
    )
    |> ignore
    @bridge.invoke(v_group.val, [
      v_spindle,
      @bridge.value("Cleaner chuck handoff datum"),
      @bridge.value(0),
      @bridge.value(0.387),
      @bridge.value(0),
    ])
    |> ignore
    let v_wet_film : @bridge.V = @bridge.invoke(v_disc.val, [
      v_sample,
      @bridge.value("water"),
      @bridge.value(0),
      @bridge.value(0.019),
      @bridge.value(0),
      @bridge.value(0.12),
      @bridge.value(0.004),
    ])
    @bridge.put(v_wet_film, "name", @bridge.value("Cleaner rotating wet film"))
    |> ignore
    @bridge.put(
      v_wet_film,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "water"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_wet_film, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_wet_film, "material"),
      "opacity",
      @bridge.value(0.28),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_wet_film, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_wet_film, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    let v_runout_gauge : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner spindle runout gauge"),
      @bridge.value(0),
      @bridge.value(0.387),
      @bridge.value(0),
    ])
    @bridge.invoke(v_group.val, [
      v_runout_gauge,
      @bridge.value("Cleaner runout probe tip"),
      @bridge.value(-@bridge.number(@bridge.value(0.76))),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_runout_gauge,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.97))),
      @bridge.value(-@bridge.number(@bridge.value(0.081))),
      @bridge.value(0.21),
      @bridge.value(0.18),
      @bridge.value(0.46),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_runout_gauge,
      @bridge.value("gold"),
      @bridge.value(-@bridge.number(@bridge.value(0.92))),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0.15),
      @bridge.value(0.05),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_runout_gauge,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.84))),
      @bridge.value(0),
      @bridge.value(0.092),
      @bridge.value(0.18),
      @bridge.value(0.025),
      @bridge.value(0.035),
    ])
    |> ignore
    let v_clamped_wafer_y : @bridge.V = @bridge.value(0.387)
    let v_pivots : @bridge.V = @bridge.list([])
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_31132 = true
      while true {
        if first_31132 {
          first_31132 = false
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
            @bridge.value(@bridge.compare(v_index, @bridge.value(3), "<")),
          ) {
          break
        }
        let v_bracket : @bridge.V = @bridge.invoke(v_group.val, [
          v_spindle,
          @bridge.value("Pin mount"),
        ])
        @bridge.put(
          @equipment_support.required(v_bracket, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_index, @bridge.value(0.14))) *
                @bridge.number(v__t_a_u.val),
              ),
            ) /
            @bridge.number(@bridge.value(3)),
          ),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_bracket,
          @bridge.value("frame"),
          @bridge.value(0.57),
          @bridge.value(0.164),
          @bridge.value(0.05),
          @bridge.value(0.62),
          @bridge.value(0.08),
          @bridge.value(0.14),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_bracket,
          @bridge.value("steel"),
          @bridge.value(0.854),
          @bridge.value(0.24),
          @bridge.value(0),
          @bridge.value(0.18),
          @bridge.value(0.101),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_bracket,
          @bridge.value("dark"),
          @bridge.value(0.854),
          @bridge.value(0.295),
          @bridge.value(0),
          @bridge.value(0.14),
          @bridge.value(0.028),
        ])
        |> ignore
        let v_pin : @bridge.V = @bridge.invoke(v_group.val, [
          v_bracket,
          @bridge.value("Cleaner eccentric pin"),
          @bridge.value(0.854),
          @bridge.value(0.27),
          @bridge.value(0),
        ])
        @bridge.invoke(v_disc.val, [
          v_pin,
          @bridge.value("gold"),
          @bridge.value(0),
          @bridge.value(0.028),
          @bridge.value(0),
          @bridge.value(0.103),
          @bridge.value(0.121),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_pin,
          @bridge.value("copper"),
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
          @bridge.value(0.069),
          @bridge.value(0.06),
          @bridge.value(0.19),
          @bridge.value(0.056),
          @bridge.value(0.116),
        ])
        |> ignore
        let v_ramp : @bridge.V = @bridge.invoke(v_box.val, [
          v_pin,
          @bridge.value("gold"),
          @bridge.value(-@bridge.number(@bridge.value(0.151))),
          @bridge.value(0.049),
          @bridge.value(0.117),
          @bridge.value(0.254),
          @bridge.value(0.032),
          @bridge.value(0.094),
        ])
        @bridge.put(
          @equipment_support.required(v_ramp, "rotation"),
          "z",
          @bridge.value(0.28),
        )
        |> ignore
        for
          item_31718 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_31718
          let v_lip : @bridge.V = @bridge.invoke(v_box.val, [
            v_pin,
            @bridge.value("gold"),
            @bridge.value(-@bridge.number(@bridge.value(0.05))),
            @bridge.add(
              @bridge.value(0.117),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.03)),
              ),
            ),
            @bridge.value(0.123),
            @bridge.value(0.096),
            @bridge.value(0.028),
            @bridge.value(0.098),
          ])
          @bridge.put(
            @equipment_support.required(v_lip, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_side))) *
              @bridge.number(@bridge.value(0.28)),
            ),
          )
          |> ignore
        }
        @bridge.put(
          @equipment_support.required(
            @bridge.invoke(v_box.val, [
              v_pin,
              @bridge.value("steel"),
              @bridge.value(-@bridge.number(@bridge.value(0.022))),
              @bridge.value(0.176),
              @bridge.value(0.138),
              @bridge.value(0.182),
              @bridge.value(0.034),
              @bridge.value(0.124),
            ]),
            "rotation",
          ),
          "z",
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
        )
        |> ignore
        @bridge.call(v_pivots, "push", [v_pin]) |> ignore
      }
    }
    let v_rotor_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("旋转卡盘与集液杯"),
      @bridge.value(
        "三枚偏心销先托片，再转入 V 槽夹住边缘。卡盘停稳后，销才松开晶圆。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(1.27),
        @bridge.value(0.29),
      ]),
      @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
        let v_grip : @bridge.V = if @bridge.truth(v_active) {
          @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.1),
                @bridge.value(0.27),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.83),
                @bridge.value(0.97),
              ]),
            ),
          )
        } else {
          @bridge.value(1)
        }
        for item_32225 in @bridge.entries(v_pivots) {
          let v_pin : @bridge.V = item_32225
          @bridge.put(
            @equipment_support.required(v_pin, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.92)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_grip),
                ),
              ),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @equipment_support.required(v_sample, "parent"),
                v_spindle,
              ),
            ),
          ) {
          @bridge.call(v_spindle, "add", [v_sample]) |> ignore
        }
        @bridge.call(@equipment_support.required(v_sample, "position"), "set", [
          @bridge.value(0),
          @bridge.invoke(v_lerp.val, [
            @bridge.value(0.317),
            v_clamped_wafer_y,
            v_grip,
          ]),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.put(
          @equipment_support.required(v_spindle, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.31),
                @bridge.value(0.79),
              ]),
            ),
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    @bridge.invoke(v_rotor_assembly, [
      v_cup,
      @bridge.value(0),
      @bridge.value(0.92),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_rotor_assembly, [
      v_rotor_mount,
      @bridge.value(0.53),
      @bridge.value(0.39),
      @bridge.value(0.48),
    ])
    |> ignore
    let v_cup_lift : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner splash cup lift drives"),
    ])
    let v_cup_rods : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.21))),
        @bridge.value(1.21),
      ]),
      "map",
      [
        @bridge.value((v_x : @bridge.V) => {
          let v_drive : @bridge.V = @bridge.invoke(v_group.val, [
            v_cup_lift,
            @bridge.value("Vertical cup actuator"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.39))),
            @bridge.value(-@bridge.number(@bridge.value(0.68))),
          ])
          @bridge.invoke(v_disc.val, [
            v_drive,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.166),
            @bridge.value(0.34),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_drive,
            @bridge.value("dark"),
            @bridge.value(0),
            @bridge.value(0.177),
            @bridge.value(0),
            @bridge.value(0.171),
            @bridge.value(0.045),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_drive,
            @bridge.value("steel"),
            @bridge.value(0.162),
            @bridge.value(0.3),
            @bridge.value(0),
            @bridge.value(0.041),
            @bridge.value(0.651),
          ])
          |> ignore
          let v_lift : @bridge.V = @bridge.invoke(v_group.val, [
            v_drive,
            @bridge.value("Cup piston and guide carriage"),
          ])
          @bridge.invoke(v_disc.val, [
            v_lift,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.157))),
            @bridge.value(0),
            @bridge.value(0.058),
            @bridge.value(0.39),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_lift,
            @bridge.value("rail"),
            @bridge.value(0.162),
            @bridge.value(0.027),
            @bridge.value(0),
            @bridge.value(0.07),
            @bridge.value(0.077),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_lift,
            @bridge.value("frame"),
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.122))),
              ) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [v_x]),
              ),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.39),
            @bridge.value(0.067),
            @bridge.value(0.116),
          ])
          |> ignore
          return v_lift
        }),
      ],
    )
    let v_arm_mount : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Spray arm motor"),
      @bridge.value(0.7),
      @bridge.value(1.19),
      @bridge.value(-@bridge.number(@bridge.value(0.47))),
    ])
    @bridge.invoke(v_disc.val, [
      v_arm_mount,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.1),
      @bridge.value(0),
      @bridge.value(0.61),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_fastener_ring.val, [
      v_arm_mount,
      @bridge.value("steel"),
      @bridge.value(0.21),
      @bridge.value(0.24),
      @bridge.value(6),
    ])
    |> ignore
    @bridge.invoke(v_motor.val, [
      v_arm_mount,
      @bridge.value(0.31),
      @bridge.value(0.19),
      @bridge.value(0.26),
    ])
    |> ignore
    let v_aligned : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
      @bridge.value(
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_pedestal, "position"),
            "z",
          ),
        ) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_arm_mount, "position"),
            "z",
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_arm_mount, "position"),
            "x",
          ),
        ) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_pedestal, "position"),
            "x",
          ),
        ),
      ),
    ])
    let v_reach : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_arm_mount, "position"),
            "x",
          ),
        ) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_pedestal, "position"),
            "x",
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_pedestal, "position"),
            "z",
          ),
        ) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_arm_mount, "position"),
            "z",
          ),
        ),
      ),
    ])
    let v_height_gauge : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner nozzle height gauge"),
      @bridge.value(0.96),
      @bridge.value(0.662),
      @bridge.value(0.25),
    ])
    @bridge.invoke(v_disc.val, [
      v_height_gauge,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.24))),
      @bridge.value(0),
      @bridge.value(0.045),
      @bridge.value(0.48),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_height_gauge,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.012))),
      @bridge.value(0),
      @bridge.value(0.22),
      @bridge.value(0.024),
      @bridge.value(0.11),
    ])
    |> ignore
    let v_parked : @bridge.V = @bridge.value(
      @bridge.number(v_aligned) - @bridge.number(@bridge.value(1.15)),
    )
    let v_arm : @bridge.V = @bridge.invoke(v_group.val, [
      v_arm_mount,
      @bridge.value("Swinging spray head"),
      @bridge.value(0),
      @bridge.value(0.74),
      @bridge.value(0),
    ])
    @bridge.invoke(v_disc.val, [
      v_arm,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0),
      @bridge.value(0.203),
      @bridge.value(0.282),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.017),
      @bridge.value(0),
      @bridge.value(0.258),
      @bridge.value(0.05),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_arm,
      @bridge.value("light"),
      @bridge.value(-@bridge.number(@bridge.value(0.59))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.17),
      @bridge.value(0.112),
      @bridge.value(0.185),
    ])
    |> ignore
    let v_front_spray : @bridge.V = @bridge.invoke(v_cleaner_nozzles.val, [
      v_arm, v_reach,
    ])
    let v_backside : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Backside and bevel nozzle"),
      @bridge.value(0.57),
      @bridge.value(0.109),
      @bridge.value(0.24),
    ])
    let v_outlet : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0.103),
      @bridge.value(0),
    ])
    let v_underside_hit : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0.077),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_clamped_wafer_y) -
            @bridge.number(@bridge.value(0.016)),
          ),
        ) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_backside, "position"),
            "y",
          ),
        ),
      ),
      @bridge.value(0.056),
    ])
    let v_body : @bridge.V = @bridge.invoke(
      v_group.val,
      @bridge.spread([
        @bridge.list([v_backside]),
        @bridge.list([@bridge.value("Angled back rinse tip")]),
        @bridge.call(v_outlet, "toArray", []),
      ]),
    )
    @bridge.call(
      @equipment_support.required(v_body, "quaternion"),
      "setFromUnitVectors",
      [
        @bridge.invoke(v__v.val, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ]),
        @equipment_shapes.dispatch_normalize(
          @bridge.call(@bridge.call(v_underside_hit, "clone", []), "sub", [
            v_outlet,
          ]),
          "normalize",
          [],
        ),
      ],
    )
    |> ignore
    @bridge.invoke(v_part.val, [
      v_body,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.019),
              @bridge.value(-@bridge.number(@bridge.value(0.085))),
            ]),
            @bridge.list([
              @bridge.value(0.052),
              @bridge.value(-@bridge.number(@bridge.value(0.085))),
            ]),
            @bridge.list([
              @bridge.value(0.052),
              @bridge.value(-@bridge.number(@bridge.value(0.032))),
            ]),
            @bridge.list([
              @bridge.value(0.019),
              @bridge.value(-@bridge.number(@bridge.value(0.032))),
            ]),
            @bridge.list([
              @bridge.value(0.019),
              @bridge.value(-@bridge.number(@bridge.value(0.085))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_34494 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_34494, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_34494, "1",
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
        @bridge.value(24),
      ]),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_part.val, [
      v_body,
      @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.019),
              @bridge.value(-@bridge.number(@bridge.value(0.03))),
            ]),
            @bridge.list([
              @bridge.value(0.039),
              @bridge.value(-@bridge.number(@bridge.value(0.03))),
            ]),
            @bridge.list([@bridge.value(0.03), @bridge.value(0)]),
            @bridge.list([@bridge.value(0.019), @bridge.value(0)]),
            @bridge.list([
              @bridge.value(0.019),
              @bridge.value(-@bridge.number(@bridge.value(0.03))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_34645 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_34645, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_34645, "1",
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
        @bridge.value(24),
      ]),
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_backside,
      @bridge.value("water"),
      @bridge.value(0.025),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.43),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
        ]),
        @bridge.list([
          @bridge.value(0.19),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(-@bridge.number(@bridge.value(0.04))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.06))),
          @bridge.value(0),
        ]),
        @bridge.list([@bridge.value(0), @bridge.value(0.041), @bridge.value(0)]),
      ]),
    ])
    |> ignore
    let v_underside : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
      v_backside,
      @bridge.value("Backside rinse tracer"),
      @bridge.value(7),
      @bridge.value("water"),
      @bridge.value(0.027),
    ])
    let v_back_origin : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_wet_footprint : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_spray_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("双流体喷头与背洗"),
      @bridge.value(
        "纯水先润湿片面。纯水与氮气在喷嘴内汇合，摆臂从中心扫向外缘。背洗走独立喷嘴，停液后转盘甩干。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.22))),
        @bridge.value(1.52),
        @bridge.value(0.3),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_gap : @bridge.V,
      ) => {
        let v_sweep : @bridge.V = @bridge.add(
          @bridge.value(0.56),
          @bridge.or_else(
            @equipment_support.required(
              @equipment_support.required(v_arm, "userData"),
              "sweepError",
            ),
            () => @bridge.value(0),
          ),
        )
        let v_swing : @bridge.V = @bridge.add(
          @bridge.invoke(v_lerp.val, [
            v_parked,
            v_aligned,
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.02),
              @bridge.value(0.13),
            ]),
          ]),
          @bridge.value(
            @bridge.number(v_sweep) *
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.24),
                @bridge.value(0.57),
              ]),
            ),
          ),
        )
        let v_operating : @bridge.V = if @bridge.truth(v_selected) {
          @bridge.invoke(v_lerp.val, [
            v_swing,
            v_parked,
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.58),
              @bridge.value(0.76),
            ]),
          ])
        } else {
          v_parked
        }
        @bridge.put(
          @equipment_support.required(v_arm, "rotation"),
          "y",
          @bridge.invoke(v_lerp.val, [
            v_operating,
            v_aligned,
            @bridge.invoke(v_smoothstep.val, [
              v_gap,
              @bridge.value(0),
              @bridge.value(0.21),
            ]),
          ]),
        )
        |> ignore
        let v_front_rinse : @bridge.V = @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.13), ">="))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.231), "<"))
          },
        )
        let v_mixed : @bridge.V = @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.24), ">="))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.578), "<"))
          },
        )
        let v_impact : @bridge.V = @bridge.invoke(v_front_spray, [
          v_phase, v_front_rinse, v_mixed, v_sample, v_gap,
        ])
        @bridge.put(v_wet_film, "visible", v_mixed) |> ignore
        if @bridge.truth(v_mixed) {
          @bridge.call(v_sample, "worldToLocal", [
            @bridge.call(v_impact, "getWorldPosition", [v_wet_footprint]),
          ])
          |> ignore
          let v_diameter : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(0.76),
                @bridge.add(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @equipment_support.required(v_wet_footprint, "x"),
                    @equipment_support.required(v_wet_footprint, "z"),
                  ]),
                  @bridge.value(0.058),
                ),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_wet_film, "scale"),
            "x",
            @bridge.put(
              @equipment_support.required(v_wet_film, "scale"),
              "z",
              v_diameter,
            ),
          )
          |> ignore
        } else {
          @bridge.put(
            @equipment_support.required(v_wet_film, "scale"),
            "x",
            @bridge.put(
              @equipment_support.required(v_wet_film, "scale"),
              "z",
              @bridge.value(0.12),
            ),
          )
          |> ignore
        }
        @bridge.put(
          v_underside_hit,
          "y",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @bridge.call(v_backside, "worldToLocal", [
                  @bridge.call(v_sample, "getWorldPosition", [v_back_origin]),
                ]),
                "y",
              ),
            ) -
            @bridge.number(@bridge.value(0.016)),
          ),
        )
        |> ignore
        @bridge.invoke(v_underside, [
          v_phase,
          @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(
                @bridge.compare(v_phase, @bridge.value(0.613), ">="),
              )
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.803), "<"))
            },
          ),
          @bridge.value((v_t : @bridge.V, v_out : @bridge.V) => {
            @bridge.call(v_out, "lerpVectors", [v_outlet, v_underside_hit, v_t])
          }),
        ])
        |> ignore
        if @bridge.truth(v_active) {
          @bridge.put(
            @equipment_support.required(v_spindle, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v__t_a_u.val) *
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(1.45)) *
                      @bridge.number(v_phase),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(9.5)) *
                      @bridge.number(
                        @bridge.invoke(v_smoothstep.val, [
                          v_phase,
                          @bridge.value(0.2),
                          @bridge.value(0.61),
                        ]),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(1.52)) *
                    @bridge.number(
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.8),
                        @bridge.value(0.97),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.75),
        @bridge.value(1.66),
        @bridge.value(4.61),
      ]),
    ])
    @bridge.invoke(v_spray_assembly, [
      v_arm,
      @bridge.value(0),
      @bridge.value(0.37),
      @bridge.value(0.19),
    ])
    |> ignore
    let v_supply : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Cleaner supply"),
      @bridge.value(-@bridge.number(@bridge.value(2.44))),
      @bridge.value(1.33),
      @bridge.value(0.2),
    ])
    let group_36377 : @bridge.V = @bridge.invoke(v_diaphragm_valve.val, [
      v_supply,
    ])
    let v_valve : @bridge.V = @equipment_support.required(group_36377, "valve")
    let v_bonnet : @bridge.V = @equipment_support.required(
      group_36377, "bonnet",
    )
    let v_run : @bridge.V = @equipment_support.required(group_36377, "run")
    let v_supply_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("气控隔膜阀与供液"),
      @bridge.value(
        "气压抬起活塞，压缩弹簧并带动隔膜离开阀座，液体才流到出口。卸压后弹簧压回隔膜。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(2.44))),
        @bridge.value(1.65),
        @bridge.value(0.23),
      ]),
      v_run,
      @bridge.invoke(v__v.val, [
        @bridge.value(0.42),
        @bridge.value(0.58),
        @bridge.value(2.98),
      ]),
    ])
    @bridge.invoke(v_supply_assembly, [
      v_bonnet,
      @bridge.value(0),
      @bridge.value(0.57),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
    ])
    |> ignore
    @bridge.invoke(v_supply_assembly, [
      v_valve,
      @bridge.value(-@bridge.number(@bridge.value(0.24))),
      @bridge.value(0),
      @bridge.value(0.2),
    ])
    |> ignore
    let v_drain_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("回液与气液分离"),
      @bridge.value(
        "蓝色废液落入外槽，金色气流绕过挡板进入独立排气口。停液后，晶圆继续甩干并排气。",
      ),
      @bridge.list([
        @bridge.value(0.59),
        @bridge.value(1.05),
        @bridge.value(0.47),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        @bridge.call(v_recovery, "run", [v_phase, v_active]) |> ignore
        @bridge.put(
          v_chuck_rim,
          "material",
          if @bridge.truth(v_selected) {
            v_section_rim
          } else {
            @equipment_support.required(v_paint.val, "steel")
          },
        )
        |> ignore
        if @bridge.truth(v_active) {
          @bridge.put(
            @equipment_support.required(v_spindle, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v__t_a_u.val) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(2.15)) *
                    @bridge.number(
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.06),
                        @bridge.value(0.68),
                      ]),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(1.1)) *
                    @bridge.number(
                      @bridge.invoke(v_smoothstep.val, [
                        v_phase,
                        @bridge.value(0.65),
                        @bridge.value(0.94),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_arm, "rotation"),
            "y",
            @bridge.invoke(v_lerp.val, [
              v_parked,
              v_aligned,
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.02),
                    @bridge.value(0.08),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_smoothstep.val, [
                    v_phase,
                    @bridge.value(0.6),
                    @bridge.value(0.68),
                  ]),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.invoke(v_front_spray, [
            v_phase,
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.09), ">")),
              () => {
                @bridge.value(@bridge.compare(v_phase, @bridge.value(0.6), "<"))
              },
            ),
            @bridge.value(false),
            v_sample,
            @bridge.value(0),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.94),
        @bridge.value(1.26),
        @bridge.value(4.88),
      ]),
    ])
    @bridge.invoke(v_drain_assembly, [
      @equipment_support.required(v_recovery, "outer"),
      @bridge.value(0.12),
      @bridge.value(0.69),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_drain_assembly, [
      @equipment_support.required(v_recovery, "inner"),
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(0.38),
      @bridge.value(0.06),
    ])
    |> ignore
    @bridge.invoke(v_drain_assembly, [
      @equipment_support.required(v_recovery, "weir"),
      @bridge.value(0),
      @bridge.value(0.13),
      @bridge.value(0),
    ])
    |> ignore
    let v_load_rails : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner wafer loader guide"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.28))),
      @bridge.value(0),
    ])
    let v_loader_unit : @bridge.V = @bridge.value(0.0055)
    let v_bridge : @bridge.V = @bridge.invoke(v_group.val, [
      v_load_rails,
      @bridge.value("Cleaner transfer bridge"),
    ])
    for
      item_37592 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0.48),
        ]),
      ) {
      let v_x : @bridge.V = item_37592
      @bridge.invoke(v_box.val, [
        v_load_rails,
        @bridge.value("frame"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.052))),
        @bridge.value(1.98),
        @bridge.value(0.13),
        @bridge.value(0.104),
        @bridge.value(1.5),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_load_rails,
        @bridge.value("steel"),
        v_x,
        @bridge.value(
          @bridge.number(@bridge.value(6.25)) * @bridge.number(v_loader_unit),
        ),
        @bridge.value(1.98),
        @bridge.value(
          @bridge.number(@bridge.value(15)) * @bridge.number(v_loader_unit),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(12.5)) * @bridge.number(v_loader_unit),
        ),
        @bridge.value(1.5),
      ])
      |> ignore
      @bridge.invoke(v_rail_slider.val, [
        v_bridge,
        @bridge.value("Cleaner transfer recirculating carriage"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        v_loader_unit,
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_bridge,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.167),
      @bridge.value(0),
      @bridge.value(1.14),
      @bridge.value(0.071),
      @bridge.value(0.19),
    ])
    |> ignore
    let v_fork_lift : @bridge.V = @bridge.invoke(v_group.val, [
      v_bridge,
      @bridge.value("Cleaner fork lift cylinder"),
    ])
    @bridge.invoke(v_disc.val, [
      v_fork_lift,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.3),
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0.23),
    ])
    |> ignore
    let v_fork_lift_rod : @bridge.V = @bridge.invoke(v_disc.val, [
      v_fork_lift,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.062),
      @bridge.value(1),
    ])
    @bridge.put(
      @equipment_support.required(v_fork_lift_rod, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    let v_fork_telescope : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner second-stage transfer slides"),
    ])
    for
      item_38181 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
          @bridge.value(0.45),
        ]),
      ) {
      let v_x : @bridge.V = item_38181
      @bridge.invoke(v_box.val, [
        v_fork_telescope,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.057),
        @bridge.value(0.041),
        @bridge.value(1),
      ])
      |> ignore
    }
    let v_load_fork : @bridge.V = @bridge.invoke(v_group.val, [
      v_pedestal,
      @bridge.value("Cleaner wafer delivery fork"),
      @bridge.value(0),
      @bridge.value(0.585),
      @bridge.value(2.04),
    ])
    @bridge.invoke(v_box.val, [
      v_load_fork,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.065))),
      @bridge.value(0.53),
      @bridge.value(1.14),
      @bridge.value(0.125),
      @bridge.value(0.22),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_load_fork,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.195))),
      @bridge.value(0.54),
      @bridge.value(0.31),
      @bridge.value(0.23),
      @bridge.value(0.18),
    ])
    |> ignore
    for
      item_38435 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.42))),
            @bridge.value(0.42),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_38446 : @bridge.V = item_38435
      let v_index : @bridge.V = @equipment_support.required(group_38446, "0")
      let v_x : @bridge.V = @equipment_support.required(group_38446, "1")
      @bridge.invoke(v_box.val, [
        v_load_fork,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.037))),
        @bridge.value(0.076),
        @bridge.value(0.115),
        @bridge.value(0.038),
        @bridge.value(0.91),
      ])
      |> ignore
      let v_support : @bridge.V = @bridge.invoke(v_box.val, [
        v_load_fork,
        @bridge.value("gold"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.01))),
        @bridge.value(-@bridge.number(@bridge.value(0.24))),
        @bridge.value(0.096),
        @bridge.value(0.02),
        @bridge.value(0.112),
      ])
      @bridge.put(
        v_support,
        "name",
        @bridge.value(
          "Cleaner transfer fork contact " +
          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
          "",
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_support, "userData"),
        "moving",
        @bridge.value(true),
      )
      |> ignore
    }
    let v_loader_assembly : @bridge.V = @bridge.call(v_rig, "add", [
      @bridge.value("送料叉与卡盘交接"),
      @bridge.value(
        "两只滑块沿固定导轨前进，伸缩叉把晶圆送过杯沿。升降缸随叉降到卡盘，再退出。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(1.37),
        @bridge.value(1.3),
      ]),
      @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
        if @bridge.truth(v_active) {
          let v_approach : @bridge.V = @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.14),
            @bridge.value(0.49),
          ])
          let v_seat : @bridge.V = @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.49),
            @bridge.value(0.61),
          ])
          let v_lower : @bridge.V = @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.61),
            @bridge.value(0.7),
          ])
          let v_retract : @bridge.V = @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.7),
            @bridge.value(0.93),
          ])
          @bridge.call(
            @equipment_support.required(v_load_fork, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_lerp.val, [
                    @bridge.value(0.585),
                    @bridge.value(0.371),
                    v_seat,
                  ]),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.083)) *
                    @bridge.number(v_lower),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(2.04)) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_approach),
                    ),
                    v_retract,
                  ),
                ),
              ),
            ],
          )
          |> ignore
        }
        @bridge.put(
          @equipment_support.required(v_bridge, "position"),
          "z",
          @bridge.invoke(v_lerp.val, [
            @bridge.value(1.45),
            @bridge.value(2.43),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_load_fork, "position"),
                    "z",
                  ),
                ) /
                @bridge.number(@bridge.value(2.04)),
              ),
            ]),
          ]),
        )
        |> ignore
        let v_lift_y : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_load_fork, "position"),
                  "y",
                ),
              ) -
              @bridge.number(@bridge.value(0.12)),
            ),
          ) -
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_load_rails, "position"),
              "y",
            ),
          ),
        )
        @bridge.put(
          @equipment_support.required(v_fork_lift_rod, "scale"),
          "y",
          @bridge.value(
            @bridge.number(v_lift_y) - @bridge.number(@bridge.value(0.34)),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_fork_lift_rod, "position"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.add(@bridge.value(0.34), v_lift_y)) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        let v_fork_end : @bridge.V = @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_load_fork, "position"),
            "z",
          ),
          @bridge.value(0.53),
        )
        let v_carriage_end : @bridge.V = @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_bridge, "position"),
            "z",
          ),
          @equipment_support.required(
            @equipment_support.required(v_load_rails, "position"),
            "z",
          ),
        )
        @bridge.call(
          @equipment_support.required(v_fork_telescope, "position"),
          "set",
          [
            @equipment_support.required(
              @equipment_support.required(v_load_fork, "position"),
              "x",
            ),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_load_fork, "position"),
                  "y",
                ),
              ) -
              @bridge.number(@bridge.value(0.12)),
            ),
            @bridge.value(
              @bridge.number(@bridge.add(v_fork_end, v_carriage_end)) /
              @bridge.number(@bridge.value(2)),
            ),
          ],
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_fork_telescope, "scale"),
          "z",
          @bridge.add(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.value(
                @bridge.number(v_fork_end) - @bridge.number(v_carriage_end),
              ),
            ]),
            @bridge.value(0.12),
          ),
        )
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
          return @bridge.missing
        }
        for item_39690 in @bridge.entries(v_pivots) {
          let v_pin : @bridge.V = item_39690
          @bridge.put(
            @equipment_support.required(v_pin, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.92)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.invoke(v_smoothstep.val, [
                      v_phase,
                      @bridge.value(0.59),
                      @bridge.value(0.65),
                    ]),
                  ),
                ),
              ),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.61), "<")),
          ) {
          @bridge.call(v_load_fork, "add", [v_sample]) |> ignore
          @bridge.call(
            @equipment_support.required(v_sample, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0.016), @bridge.value(0)],
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(0.65),
        @bridge.value(2.7),
        @bridge.value(5.73),
      ]),
    ])
    @bridge.invoke(v_loader_assembly, [
      v_load_rails,
      @bridge.value(0),
      @bridge.value(0.28),
      @bridge.value(0.23),
    ])
    |> ignore
    @bridge.invoke(v_loader_assembly, [
      v_load_fork,
      @bridge.value(0.24),
      @bridge.value(0.36),
      @bridge.value(0.16),
    ])
    |> ignore
    let v_separation : @bridge.V = @bridge.invoke(
      v_cleaner_liquid_separation.val,
      [v_pedestal],
    )
    @bridge.call(v_rig, "add", [
      @bridge.value("分类回收与排液"),
      @bridge.value(
        "提升导流杯切换集液槽。蓝色冲洗液和金色回收液依次进入各自的出口。",
      ),
      @bridge.list([
        @bridge.value(0.24),
        @bridge.value(1.13),
        @bridge.value(0.5),
      ]),
      @bridge.value((
        v_phase : @bridge.V,
        v_active : @bridge.V,
        v_selected : @bridge.V,
        v_exploded : @bridge.V,
      ) => {
        @bridge.call(v_separation, "animate", [
          v_phase, v_active, v_selected, v_exploded,
        ])
        |> ignore
        @bridge.put(v_cup, "visible", @bridge.value(!@bridge.truth(v_selected)))
        |> ignore
        @bridge.put(
          v_load_rails,
          "visible",
          @bridge.put(
            v_load_fork,
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          ),
        )
        |> ignore
        @bridge.put(
          v_cup_lift,
          "visible",
          @bridge.value(!@bridge.truth(v_selected)),
        )
        |> ignore
        if @bridge.truth(v_active) {
          @bridge.put(
            @equipment_support.required(v_spindle, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v__t_a_u.val) *
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @bridge.invoke(v_smoothstep.val, [
                  v_phase,
                  @bridge.value(0.1),
                  @bridge.value(0.9),
                ]),
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(v__v.val, [
        @bridge.value(1.58),
        @bridge.value(1.44),
        @bridge.value(4.51),
      ]),
    ])
    |> ignore
    return @bridge.call(v_rig, "result", [
      @bridge.value((
        v_index : @bridge.V,
        v_mode : @bridge.V,
        v_phase : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_index, @bridge.value(4))),
              () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
            ),
          ) {
          let v_retract : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.06),
                @bridge.value(0.14),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_smoothstep.val, [
                v_phase,
                @bridge.value(0.92),
                @bridge.value(0.99),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_recovery, "outer"),
              "position",
            ),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.145))),
              ) *
              @bridge.number(v_retract),
            ),
          )
          |> ignore
        }
        for item_40634 in @bridge.entries(v_cup_rods) {
          let v_rod : @bridge.V = item_40634
          @bridge.put(
            @equipment_support.required(v_rod, "position"),
            "y",
            @bridge.add(
              @bridge.add(
                @bridge.value(0.278),
                @equipment_support.required(
                  @equipment_support.required(v_cup, "position"),
                  "y",
                ),
              ),
              @equipment_support.required(
                @equipment_support.required(
                  @equipment_support.required(v_recovery, "outer"),
                  "position",
                ),
                "y",
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
  })
  v_module_frame.val = @bridge.value((
    v_parent : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_sectioned : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_frame_depth : @bridge.V = if @bridge.truth(v_sectioned) {
      @bridge.value(
        @bridge.number(v_depth) * @bridge.number(@bridge.value(0.56)),
      )
    } else {
      v_depth
    }
    let v_frame_z : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(v_frame_depth) - @bridge.number(v_depth)),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      v_frame_z,
      v_width,
      @bridge.value(0.34),
      v_frame_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      v_frame_z,
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.065)),
      ),
      @bridge.value(0.07),
      @bridge.value(
        @bridge.number(v_frame_depth) - @bridge.number(@bridge.value(0.065)),
      ),
    ])
    |> ignore
    if @bridge.truth(v_sectioned) {
      for
        item_41053 in @bridge.entries(
          @bridge.list([
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_width))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(0.06),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.06)),
            ),
          ]),
        ) {
        let v_x : @bridge.V = item_41053
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("steel"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.018))),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.19)),
          ),
          @bridge.value(0.1),
          @bridge.value(0.09),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.58)),
          ),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("frame"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.35)),
          ),
          @bridge.value(0.1),
          @bridge.value(0.32),
          @bridge.value(0.12),
        ])
        |> ignore
      }
    }
    for
      item_41230 in @bridge.entries(
        @bridge.list([
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_width))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0.13),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.13)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_41230
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("panel"),
        v_x,
        @bridge.value(0.22),
        @bridge.value(-@bridge.number(@bridge.value(0.16))),
        @bridge.value(0.1),
        @bridge.value(0.45),
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.3)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_hardware.val, [
      v_parent,
      @bridge.value(0),
      @bridge.value(0.045),
      v_frame_z,
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.2)),
      ),
      @bridge.value(
        @bridge.number(v_frame_depth) - @bridge.number(@bridge.value(0.19)),
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_bake_station.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_scale : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(1))
    let v_base : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Stacked hotplate module"),
      v_x,
      v_y,
      v_z,
    ])
    @bridge.call(@equipment_support.required(v_base, "scale"), "setScalar", [
      v_scale,
    ])
    |> ignore
    @bridge.invoke(v_module_frame.val, [
      v_base,
      @bridge.value(1.45),
      @bridge.value(1.55),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_base,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.106),
      @bridge.value(0),
      @bridge.value(0.595),
      @bridge.value(0.044),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_base,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.034),
      @bridge.value(0),
      @bridge.value(0.595),
      @bridge.value(0.055),
    ])
    |> ignore
    let v_plate_y : @bridge.V = @bridge.value(0.199)
    let v_plate_thickness : @bridge.V = @bridge.value(0.056)
    let v_plate : @bridge.V = @bridge.call(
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
        @bridge.value(0.58),
        @bridge.value(0),
        v__t_a_u.val,
        @bridge.value(false),
      ],
    )
    let v_lift : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Three hotplate lift pins"),
      @bridge.value(0),
      @bridge.value(0.187),
      @bridge.value(0),
    ])
    let v_sample : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Hotplate wafer"),
      @bridge.value(0),
      @bridge.add(v_plate_y, @bridge.value(0.016)),
      @bridge.value(0),
    ])
    @bridge.invoke(v_wafer.val, [
      v_sample,
      @bridge.value(0),
      @bridge.value(0.51),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_41954 = true
      while true {
        if first_41954 {
          first_41954 = false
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
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v__t_a_u.val)),
          ) /
          @bridge.number(@bridge.value(3)),
        )
        let v_px : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.32)) *
          @bridge.number(@bridge.invoke(v_cos.val, [v_a])),
        )
        let v_pz : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.32)) *
          @bridge.number(@bridge.invoke(v_sin.val, [v_a])),
        )
        @bridge.call(@equipment_support.required(v_plate, "holes"), "push", [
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
              v_px,
              @bridge.value(-@bridge.number(v_pz)),
              @bridge.value(0.026),
              @bridge.value(0),
              v__t_a_u.val,
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_lift,
          @bridge.value("steel"),
          v_px,
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
          v_pz,
          @bridge.value(0.025),
          @bridge.value(0.305),
        ])
        |> ignore
        let v_tip : @bridge.V = @bridge.invoke(v_disc.val, [
          v_lift,
          @bridge.value("light"),
          v_px,
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          v_pz,
          @bridge.value(0.032),
          @bridge.value(0.04),
        ])
        @bridge.put(
          v_tip,
          "name",
          @bridge.value(
            "Hotplate lift pin seat " +
            @bridge.text(@bridge.add(v_i, @bridge.value(1))) +
            "",
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_tip, "userData"),
          "moving",
          @bridge.value(true),
        )
        |> ignore
        for
          item_42302 in @bridge.entries(
            @bridge.list([@bridge.value(0.106), @bridge.value(0.127)]),
          ) {
          let v_y : @bridge.V = item_42302
          @bridge.invoke(v_ring.val, [
            v_base,
            @bridge.value("steel"),
            v_px,
            v_y,
            v_pz,
            @bridge.value(0.025),
            @bridge.value(0.007),
          ])
          |> ignore
        }
      }
    }
    @bridge.invoke(v_disc.val, [
      v_lift,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.334))),
      @bridge.value(0),
      @bridge.value(0.773),
      @bridge.value(0.032),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_lift,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.406))),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_motor.val, [
      v_base,
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
      @bridge.value(0.14),
      @bridge.value(0.24),
    ])
    |> ignore
    let v_plate_mesh : @bridge.V = @bridge.invoke(v_part.val, [
      v_base,
      @equipment_shapes.extrude(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "ExtrudeGeometry",
        ),
        [
          v_plate,
          @bridge.object([
            ("depth", v_plate_thickness),
            ("bevelEnabled", @bridge.value(false)),
            ("curveSegments", @bridge.value(12)),
          ]),
        ],
      ),
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_plate_y) - @bridge.number(v_plate_thickness),
      ),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_plate_mesh, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      v_plate_mesh,
      "name",
      @bridge.value("Hotplate with lift-pin bores"),
    )
    |> ignore
    for
      item_42730 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.15),
          @bridge.value(0.29),
          @bridge.value(0.43),
        ]),
      ) {
      let v_radius : @bridge.V = item_42730
      @bridge.invoke(v_ring.val, [
        v_base,
        @bridge.value("gold"),
        @bridge.value(0),
        @bridge.value(0.127),
        @bridge.value(0),
        v_radius,
        @bridge.value(0.016),
      ])
      |> ignore
    }
    let v_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Driven hotplate cover"),
      @bridge.value(0),
      @bridge.value(0.66),
      @bridge.value(0),
    ])
    @bridge.invoke(v_disc.val, [
      v_lid,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.055),
      @bridge.value(0),
      @bridge.value(1.24),
      @bridge.value(0.17),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_lid,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0),
      @bridge.value(0.47),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_fastener_ring.val, [
      v_lid,
      @bridge.value("steel"),
      @bridge.value(0.153),
      @bridge.value(0.46),
      @bridge.value(6),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_base,
      @bridge.value("amber"),
      @bridge.value(0.032),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.68))),
          @bridge.value(0.25),
          @bridge.value(-@bridge.number(@bridge.value(0.53))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.26),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_lid,
      @bridge.value("teal"),
      @bridge.value(0.043),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.25),
          @bridge.value(0.1),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
        @bridge.list([
          @bridge.value(0.3),
          @bridge.value(0.16),
          @bridge.value(-@bridge.number(@bridge.value(0.54))),
        ]),
        @bridge.list([
          @bridge.value(0.63),
          @bridge.value(0.16),
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
        ]),
      ]),
    ])
    |> ignore
    return @bridge.object([
      ("base", v_base),
      ("lid", v_lid),
      ("lift", v_lift),
      ("sample", v_sample),
      ("plateY", v_plate_y),
    ])
  })
  v_track_spin.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_accent : @bridge.V,
    v_label : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_sectioned : @bridge.V = @bridge.defaulted(arg_5, () => {
      @bridge.value(false)
    })
    let v_base : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      v_label,
      v_x,
      @bridge.value(0.94),
      v_z,
    ])
    @bridge.invoke(v_module_frame.val, [
      v_base,
      @bridge.value(1.65),
      @bridge.value(1.77),
      v_sectioned,
    ])
    |> ignore
    let v_bowl : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Cup with front inspection opening"),
      @bridge.value(0),
      @bridge.value(0.045),
      @bridge.value(0),
    ])
    @bridge.invoke(v_spin_bowl.val, [v_bowl, @bridge.value(0.69), v_accent])
    |> ignore
    let v_rotor : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Wafer and spindle"),
    ])
    @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(1.1),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.264),
      @bridge.value(0),
      @bridge.value(1.04),
      @bridge.value(0.02),
    ])
    |> ignore
    let v_sample : @bridge.V = @bridge.invoke(v_group.val, [
      v_rotor,
      @bridge.value("Track process wafer"),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0),
    ])
    @bridge.invoke(v_wafer.val, [
      v_sample,
      @bridge.value(0),
      @bridge.value(0.56),
    ])
    |> ignore
    let v_coating : @bridge.V = @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("resist"),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.012),
    ])
    @bridge.put(
      @equipment_support.required(v_coating, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    let v_tower : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value("Metered nozzle assembly"),
      @bridge.value(0.59),
      @bridge.value(0.47),
      @bridge.value(-@bridge.number(@bridge.value(0.53))),
    ])
    @bridge.invoke(v_box.val, [
      v_tower,
      @bridge.value("light"),
      @bridge.value(0),
      @bridge.value(0.06),
      @bridge.value(0.3),
      @bridge.value(0.15),
      @bridge.value(0.13),
      @bridge.value(0.67),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_tower,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.048))),
      @bridge.value(0.61),
      @bridge.value(0.12),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_tower,
      v_accent,
      @bridge.value(0.027),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.16),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.16),
          @bridge.value(0.57),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.01),
          @bridge.value(0.61),
        ]),
      ]),
    ])
    |> ignore
    let v_supply : @bridge.V = @bridge.invoke(v_jets.val, [
      v_tower,
      @bridge.value(6),
      v_accent,
    ])
    return @bridge.object([
      ("base", v_base),
      ("bowl", v_bowl),
      ("rotor", v_rotor),
      ("tower", v_tower),
      ("sample", v_sample),
      ("coating", v_coating),
      ("supply", v_supply),
    ])
  })
  v_track_back_rinse.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_station : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Pro Z alkali-develop backside rinse"),
      v_x,
      v_y,
      v_z,
    ])
    @bridge.invoke(v_module_frame.val, [
      v_station,
      @bridge.value(1.65),
      @bridge.value(1.77),
      @bridge.value(true),
    ])
    |> ignore
    let v_basin : @bridge.V = @bridge.invoke(v_group.val, [
      v_station,
      @bridge.value("Direct-drain developer cup"),
    ])
    let v_floor : @bridge.V = @bridge.call(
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
        @bridge.value(0.76),
        @bridge.value(0),
        v__t_a_u.val,
      ],
    )
    @bridge.call(@equipment_support.required(v_floor, "holes"), "push", [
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
          @bridge.value(0.48),
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
          @bridge.value(0.039),
          @bridge.value(0),
          v__t_a_u.val,
          @bridge.value(true),
        ],
      ),
    ])
    |> ignore
    let v_tray : @bridge.V = @bridge.invoke(v_part.val, [
      v_basin,
      @equipment_shapes.extrude(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "ExtrudeGeometry",
        ),
        [
          v_floor,
          @bridge.object([
            ("depth", @bridge.value(0.035)),
            ("bevelEnabled", @bridge.value(false)),
            ("curveSegments", @bridge.value(24)),
          ]),
        ],
      ),
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.066))),
      @bridge.value(0),
    ])
    @bridge.put(
      v_tray,
      "name",
      @bridge.value("Developer cup with direct outlet bore"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_tray, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v__p_i.val))) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.invoke(v_curved_wall.val, [
      v_basin,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(0),
      @bridge.value(0.739),
      @bridge.value(0.29),
    ])
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @bridge.invoke(v_ring.val, [
          v_basin,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.258),
          @bridge.value(0),
          @bridge.value(0.739),
          @bridge.value(0.018),
          @bridge.value(
            @bridge.number(v__t_a_u.val) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(v__p_i.val),
                  ),
                ) /
                @bridge.number(@bridge.value(3)),
              ),
            ),
          ),
        ]),
        "rotation",
      ),
      "z",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(5)) * @bridge.number(v__p_i.val),
          ),
        ) /
        @bridge.number(@bridge.value(6)),
      ),
    )
    |> ignore
    let v_drain : @bridge.V = @bridge.invoke(v_pipe.val, [
      v_station,
      @bridge.value("waste"),
      @bridge.value(0.044),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(-@bridge.number(@bridge.value(0.068))),
          @bridge.value(0.45),
        ]),
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0.45),
        ]),
        @bridge.list([
          @bridge.value(0.52),
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
          @bridge.value(0.73),
        ]),
        @bridge.list([
          @bridge.value(0.71),
          @bridge.value(-@bridge.number(@bridge.value(0.35))),
          @bridge.value(0.91),
        ]),
      ]),
    ])
    let v_drain_mesh : @bridge.V = @bridge.call(
      @equipment_support.required(v_station, "children"),
      "at",
      [@bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    @bridge.put(
      v_drain_mesh,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "waste"), "clone", []),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_drain_mesh, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_drain_mesh, "material"),
      "opacity",
      @bridge.value(0.55),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_drain_mesh, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    let v_drain_flow : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
      v_station,
      @bridge.value("Developer direct drain tracer"),
      @bridge.value(8),
      @bridge.value("water"),
      @bridge.value(0.038),
    ])
    let v_rotor : @bridge.V = @bridge.invoke(v_group.val, [
      v_station,
      @bridge.value("Back-rinse wafer and chuck"),
    ])
    @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("gasket"),
      @bridge.value(0),
      @bridge.value(0.08),
      @bridge.value(0),
      @bridge.value(0.33),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_rotor,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.216),
      @bridge.value(0),
      @bridge.value(0.53),
      @bridge.value(0.108),
    ])
    |> ignore
    @bridge.invoke(v_wafer.val, [
      v_rotor,
      @bridge.value(0.286),
      @bridge.value(0.56),
    ])
    |> ignore
    let v_support : @bridge.V = @bridge.invoke(v_group.val, [
      v_station,
      @bridge.value("Fixed dual rinse manifold"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.066))),
      @bridge.value(0.43),
    ])
    @bridge.invoke(v_box.val, [
      v_support,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.045))),
      @bridge.value(0),
      @bridge.value(0.66),
      @bridge.value(0.1),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_support,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.042),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.089),
      @bridge.value(0.11),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_support,
      @bridge.value("water"),
      @bridge.value(0.03),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0.055),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0.29),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          @bridge.value(0.5),
        ]),
      ]),
    ])
    |> ignore
    let v_nozzles : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_index : @bridge.V) => {
          let v_outlet : @bridge.V = @bridge.invoke(v__v.val, [
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.42)),
            ),
            @bridge.value(0.179),
            @bridge.value(0.225),
          ])
          let v_hit : @bridge.V = @bridge.invoke(v__v.val, [
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.315)),
            ),
            @bridge.value(0.27),
            @bridge.value(0.19),
          ])
          let v_mount : @bridge.V = @bridge.invoke(
            v_group.val,
            @bridge.spread([
              @bridge.list([v_station]),
              @bridge.list([
                @bridge.add(
                  @bridge.value("Fixed backside nozzle "),
                  @bridge.add(v_index, @bridge.value(1)),
                ),
              ]),
              @bridge.call(v_outlet, "toArray", []),
            ]),
          )
          @bridge.call(
            @equipment_support.required(v_mount, "quaternion"),
            "setFromUnitVectors",
            [
              @bridge.invoke(v__v.val, [
                @bridge.value(0),
                @bridge.value(1),
                @bridge.value(0),
              ]),
              @equipment_shapes.dispatch_normalize(
                @bridge.call(@bridge.call(v_hit, "clone", []), "sub", [v_outlet]),
                "normalize",
                [],
              ),
            ],
          )
          |> ignore
          let v_body : @bridge.V = @bridge.invoke(
            @bridge.value(@equipment_shapes.lathe),
            [
              @equipment_support.required(bindings, "Rend"),
              @bridge.call(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(0.017),
                    @bridge.value(-@bridge.number(@bridge.value(0.101))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.046),
                    @bridge.value(-@bridge.number(@bridge.value(0.101))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.046),
                    @bridge.value(-@bridge.number(@bridge.value(0.055))),
                  ]),
                  @bridge.list([@bridge.value(0.032), @bridge.value(0)]),
                  @bridge.list([@bridge.value(0.017), @bridge.value(0)]),
                  @bridge.list([
                    @bridge.value(0.017),
                    @bridge.value(-@bridge.number(@bridge.value(0.101))),
                  ]),
                ]),
                "map",
                [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_46058 : @bridge.V = arg_0
                    let v_r : @bridge.V = @equipment_support.required(
                      group_46058, "0",
                    )
                    let v_y : @bridge.V = @equipment_support.required(
                      group_46058, "1",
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
              @bridge.value(24),
            ],
          )
          let v_nipple : @bridge.V = @bridge.invoke(v_part.val, [
            v_mount,
            v_body,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
          ])
          @bridge.put(
            v_nipple,
            "name",
            @bridge.value("Through-bore backside nozzle tip"),
          )
          |> ignore
          let v_tail : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.invoke(v__v.val, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.1))),
                @bridge.value(0),
              ]),
              "applyQuaternion",
              [@equipment_support.required(v_mount, "quaternion")],
            ),
            "add",
            [v_outlet],
          )
          let v_supply : @bridge.V = @bridge.invoke(v_pipe.val, [
            v_station,
            @bridge.value("teal"),
            @bridge.value(0.028),
            @bridge.list([
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.21)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.024))),
                @bridge.value(0.43),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.4)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.024))),
                @bridge.value(0.43),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.45)),
                ),
                @bridge.value(0.049),
                @bridge.value(0.33),
              ]),
              @bridge.call(v_tail, "toArray", []),
            ]),
          ])
          let v_jets : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
            v_station,
            @bridge.add(
              @bridge.value("Developer backside spray "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
            @bridge.value(6),
            @bridge.value("water"),
            @bridge.value(0.034),
          ])
          let v_feed : @bridge.V = @bridge.invoke(v_cleaning_stream.val, [
            v_station,
            @bridge.add(
              @bridge.value("Backside nozzle feed "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
            @bridge.value(4),
            @bridge.value("water"),
            @bridge.value(0.033),
          ])
          return @bridge.object([
            ("outlet", v_outlet),
            ("hit", v_hit),
            ("mount", v_mount),
            ("supply", v_supply),
            ("jets", v_jets),
            ("feed", v_feed),
          ])
        }),
      ],
    )
    return @bridge.value((
      v_phase : @bridge.V,
      v_active : @bridge.V,
      v_selected : @bridge.V,
      v_exploded : @bridge.V,
    ) => {
      @bridge.put(v_station, "visible", v_selected) |> ignore
      @bridge.put(
        @equipment_support.required(v_rotor, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(2)),
            ),
          ) *
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.11),
              @bridge.value(0.94),
            ]),
          ),
        ),
      )
      |> ignore
      let v_wet : @bridge.V = @bridge.and_then(
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.18), ">"))
        }),
        () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.72), "<")),
      )
      @bridge.invoke(v_drain_flow, [
        v_phase,
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.24), ">"))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.89), "<"))
          },
        ),
        @bridge.value((v_p : @bridge.V, v_out : @bridge.V) => {
          @bridge.call(v_out, "copy", [@bridge.call(v_drain, "getPoint", [v_p])])
        }),
      ])
      |> ignore
      for item_46926 in @bridge.entries(@bridge.call(v_nozzles, "entries", [])) {
        let group_46937 : @bridge.V = item_46926
        let v_i : @bridge.V = @equipment_support.required(group_46937, "0")
        let group_46940 : @bridge.V = @equipment_support.required(
          group_46937, "1",
        )
        let v_outlet : @bridge.V = @equipment_support.required(
          group_46940, "outlet",
        )
        let v_hit : @bridge.V = @equipment_support.required(group_46940, "hit")
        let v_mount : @bridge.V = @equipment_support.required(
          group_46940, "mount",
        )
        let v_supply : @bridge.V = @equipment_support.required(
          group_46940, "supply",
        )
        let v_jets : @bridge.V = @equipment_support.required(
          group_46940, "jets",
        )
        let v_feed : @bridge.V = @equipment_support.required(
          group_46940, "feed",
        )
        @bridge.call(@equipment_support.required(v_mount, "position"), "set", [
          @bridge.add(
            @equipment_support.required(v_outlet, "x"),
            @bridge.value(
              @bridge.number(
                if @bridge.truth(v_i) {
                  @bridge.value(0.17)
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(0.17)))
                },
              ) *
              @bridge.number(v_exploded),
            ),
          ),
          @bridge.add(
            @equipment_support.required(v_outlet, "y"),
            @bridge.value(
              @bridge.number(@bridge.value(0.13)) * @bridge.number(v_exploded),
            ),
          ),
          @bridge.add(
            @equipment_support.required(v_outlet, "z"),
            @bridge.value(
              @bridge.number(@bridge.value(0.17)) * @bridge.number(v_exploded),
            ),
          ),
        ])
        |> ignore
        @bridge.invoke(v_jets, [
          v_phase,
          v_wet,
          @bridge.value((v_p : @bridge.V, v_out : @bridge.V) => {
            @bridge.call(v_out, "lerpVectors", [v_outlet, v_hit, v_p])
          }),
        ])
        |> ignore
        @bridge.invoke(v_feed, [
          v_phase,
          v_wet,
          @bridge.value((v_p : @bridge.V, v_out : @bridge.V) => {
            @bridge.call(v_out, "copy", [
              @bridge.call(v_supply, "getPoint", [v_p]),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_coat_recovery.val = @bridge.value((v_coat : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_coat, "bowl"),
      @bridge.value("Coat cup drain and exhaust section"),
    ])
    let v_profile : @bridge.V = @bridge.value((
      v_color : @bridge.V,
      v_coordinates : @bridge.V,
    ) => {
      @bridge.invoke(v_part.val, [
        v_shell,
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_coordinates, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_47513 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_47513, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_47513, "1",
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
          @bridge.value(36),
          @bridge.value(
            @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(3)),
          ),
          @bridge.value(
            @bridge.number(v__t_a_u.val) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(v__p_i.val),
                  ),
                ) /
                @bridge.number(@bridge.value(3)),
              ),
            ),
          ),
        ]),
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
    })
    @bridge.invoke(v_profile, [
      @bridge.value("steel"),
      @bridge.list([
        @bridge.list([@bridge.value(0.29), @bridge.value(0.12)]),
        @bridge.list([@bridge.value(0.4), @bridge.value(0.15)]),
        @bridge.list([@bridge.value(0.57), @bridge.value(0.075)]),
        @bridge.list([@bridge.value(0.6), @bridge.value(0.035)]),
        @bridge.list([
          @bridge.value(0.6),
          @bridge.value(-@bridge.number(@bridge.value(0.14))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_profile, [
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
        ]),
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(-@bridge.number(@bridge.value(0.23))),
        ]),
        @bridge.list([
          @bridge.value(0.72),
          @bridge.value(-@bridge.number(@bridge.value(0.23))),
        ]),
        @bridge.list([
          @bridge.value(0.72),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_profile, [
      @bridge.value("panel"),
      @bridge.list([
        @bridge.list([@bridge.value(0.68), @bridge.value(0.23)]),
        @bridge.list([@bridge.value(0.63), @bridge.value(0.27)]),
        @bridge.list([@bridge.value(0.59), @bridge.value(0.26)]),
      ]),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_47790 = true
      while true {
        if first_47790 {
          first_47790 = false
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
        let v_angle : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(v__p_i.val) / @bridge.number(@bridge.value(3)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(0.5))) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v__t_a_u.val) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(v__p_i.val),
                          ),
                        ) /
                        @bridge.number(@bridge.value(3)),
                      ),
                    ),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(12)),
          ),
        )
        let v_bridge : @bridge.V = @bridge.invoke(v_box.val, [
          v_shell,
          @bridge.value("steel"),
          @bridge.value(
            @bridge.number(@bridge.value(0.65)) *
            @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
          ),
          @bridge.value(0.081),
          @bridge.value(
            @bridge.number(@bridge.value(0.65)) *
            @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
          ),
          @bridge.value(0.057),
          @bridge.value(0.029),
          @bridge.value(0.105),
        ])
        @bridge.put(
          @equipment_support.required(v_bridge, "rotation"),
          "y",
          v_angle,
        )
        |> ignore
      }
    }
    let v_lines : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_coat, "base"),
      @bridge.value("Sight sections for coat recovery"),
    ])
    let v_drain : @bridge.V = @bridge.invoke(v_pipe.val, [
      v_lines,
      @bridge.value("violet"),
      @bridge.value(0.043),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.47),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0.4),
        ]),
        @bridge.list([
          @bridge.value(0.52),
          @bridge.value(-@bridge.number(@bridge.value(0.24))),
          @bridge.value(0.5),
        ]),
        @bridge.list([
          @bridge.value(0.52),
          @bridge.value(-@bridge.number(@bridge.value(0.4))),
          @bridge.value(0.69),
        ]),
        @bridge.list([
          @bridge.value(0.69),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(0.91),
        ]),
      ]),
    ])
    let v_exhaust : @bridge.V = @bridge.invoke(v_pipe.val, [
      v_lines,
      @bridge.value("teal"),
      @bridge.value(0.071),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.51))),
          @bridge.value(0.11),
          @bridge.value(0.41),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.66))),
          @bridge.value(0.03),
          @bridge.value(0.5),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0.65),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0.96),
        ]),
      ]),
    ])
    for
      item_48269 in @bridge.entries(
        @equipment_support.required(v_lines, "children"),
      ) {
      let v_line : @bridge.V = item_48269
      @bridge.put(
        v_line,
        "material",
        @bridge.call(@equipment_support.required(v_line, "material"), "clone", []),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_line, "material"),
        "transparent",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_line, "material"),
        "opacity",
        @bridge.value(0.53),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_line, "material"),
        "depthWrite",
        @bridge.value(false),
      )
      |> ignore
    }
    let v_connections : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_coat, "base"),
      @bridge.value("Separate liquid and exhaust bulkheads"),
    ])
    @bridge.invoke(v_box.val, [
      v_connections,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.31))),
      @bridge.value(1.05),
      @bridge.value(1.64),
      @bridge.value(0.39),
      @bridge.value(0.073),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_connections,
      @bridge.value("violet"),
      @bridge.value(0.043),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.69),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(0.91),
        ]),
        @bridge.list([
          @bridge.value(0.69),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(1.095),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_pipe.val, [
      v_connections,
      @bridge.value("teal"),
      @bridge.value(0.071),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0.96),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(1.095),
        ]),
      ]),
    ])
    |> ignore
    for
      item_48814 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(0.69),
            @bridge.value(-@bridge.number(@bridge.value(0.43))),
            @bridge.value(0.157),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.78))),
            @bridge.value(-@bridge.number(@bridge.value(0.2))),
            @bridge.value(0.205),
          ]),
        ]),
      ) {
      let group_48825 : @bridge.V = item_48814
      let v_x : @bridge.V = @equipment_support.required(group_48825, "0")
      let v_y : @bridge.V = @equipment_support.required(group_48825, "1")
      let v_diameter : @bridge.V = @equipment_support.required(group_48825, "2")
      @bridge.invoke(v_disc.val, [
        v_connections,
        @bridge.value("steel"),
        v_x,
        v_y,
        @bridge.value(1.095),
        v_diameter,
        @bridge.value(0.048),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_connections,
        @bridge.value("gasket"),
        v_x,
        v_y,
        @bridge.value(1.126),
        @bridge.value(
          @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.66)),
        ),
        @bridge.value(0.022),
        @bridge.value("z"),
      ])
      |> ignore
    }
    let v_drops : @bridge.V = @bridge.call(
      @bridge.list([v_drain, v_exhaust]),
      "map",
      [
        @bridge.value((v_route : @bridge.V, v_lane : @bridge.V) => {
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(4))]),
            @bridge.value(() => {
              let v_marker : @bridge.V = @bridge.invoke(v_sphere.val, [
                @equipment_support.required(v_coat, "base"),
                if @bridge.truth(v_lane) {
                  @bridge.value("water")
                } else {
                  @bridge.value("gold")
                },
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.048),
              ])
              @bridge.put(
                @equipment_support.required(v_marker, "userData"),
                "moving",
                @bridge.value(true),
              )
              |> ignore
              return @bridge.object([("route", v_route), ("marker", v_marker)])
            }),
          ])
        }),
      ],
    )
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_coat, "tower"),
        "position",
      ),
      "set",
      [
        @bridge.value(0.62),
        @bridge.value(0.47),
        @bridge.value(-@bridge.number(@bridge.value(0.52))),
      ],
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_coat, "tower"),
        "scale",
      ),
      "z",
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.value(0.62),
            @bridge.value(0.52),
          ]),
        ) /
        @bridge.number(@bridge.value(0.61)),
      ),
    )
    |> ignore
    let v_center_angle : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "atan2",
      [@bridge.value(-@bridge.number(@bridge.value(0.62))), @bridge.value(0.52)],
    )
    let v_tip : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.128))),
      @bridge.value(0.61),
    ])
    @bridge.invoke(
      v_group.val,
      @bridge.spread([
        @bridge.list([@equipment_support.required(v_coat, "tower")]),
        @bridge.list([@bridge.value("Coater nozzle outlet datum")]),
        @bridge.call(v_tip, "toArray", []),
      ]),
    )
    |> ignore
    let v_wafer_surface : @bridge.V = @bridge.invoke(v__v.val, [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.value(0.31)) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_coat, "tower"),
              "position",
            ),
            "y",
          ),
        ),
      ),
      @bridge.value(0.61),
    ])
    return @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
      let v_approach : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.04),
            @bridge.value(0.21),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smoothstep.val, [
            v_phase,
            @bridge.value(0.49),
            @bridge.value(0.67),
          ]),
        ),
      )
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_coat, "tower"),
          "rotation",
        ),
        "y",
        @bridge.invoke(v_lerp.val, [
          @bridge.value(0.39),
          v_center_angle,
          v_approach,
        ]),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_coat, "rotor"),
          "rotation",
        ),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v__t_a_u.val) * @bridge.number(@bridge.value(2.8)),
            ),
          ) *
          @bridge.number(
            @bridge.invoke(v_smoothstep.val, [
              v_phase,
              @bridge.value(0.37),
              @bridge.value(0.99),
            ]),
          ),
        ),
      )
      |> ignore
      let v_film : @bridge.V = @bridge.invoke(v_lerp.val, [
        @bridge.value(0.012),
        @bridge.value(1.08),
        @bridge.invoke(v_smoothstep.val, [
          v_phase,
          @bridge.value(0.26),
          @bridge.value(0.74),
        ]),
      ])
      @bridge.call(
        @equipment_support.required(
          @equipment_support.required(v_coat, "coating"),
          "scale",
        ),
        "set",
        [v_film, @bridge.value(0.012), v_film],
      )
      |> ignore
      @bridge.call(v_coat, "supply", [
        v_phase,
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.23), ">"))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.45), "<"))
          },
        ),
        v_tip,
        v_wafer_surface,
      ])
      |> ignore
      @bridge.call(v_drops, "forEach", [
        @bridge.value((v_lane : @bridge.V, v_index : @bridge.V) => {
          @bridge.call(v_lane, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_50072 : @bridge.V = arg_0
              let v_route : @bridge.V = @equipment_support.required(
                group_50072, "route",
              )
              let v_marker : @bridge.V = @equipment_support.required(
                group_50072, "marker",
              )
              @bridge.put(
                v_marker,
                "visible",
                @bridge.and_then(
                  @bridge.and_then(v_active, () => {
                    @bridge.value(
                      @bridge.compare(
                        v_phase,
                        if @bridge.truth(v_index) {
                          @bridge.value(0.25)
                        } else {
                          @bridge.value(0.53)
                        },
                        ">",
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_phase, @bridge.value(0.96), "<"),
                    )
                  },
                ),
              )
              |> ignore
              if @bridge.truth(@equipment_support.required(v_marker, "visible")) {
                @equipment_shapes.dispatch_get_point_at(v_route, "getPointAt", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_phase) *
                          @bridge.number(@bridge.value(3)),
                        ),
                        @bridge.value(
                          @bridge.number(v_i) /
                          @bridge.number(
                            @equipment_support.required(v_lane, "length"),
                          ),
                        ),
                      ),
                    ) %
                    @bridge.number(@bridge.value(1)),
                  ),
                  @equipment_support.required(v_marker, "position"),
                ])
                |> ignore
              } else {
                @bridge.call(
                  @equipment_support.required(v_marker, "position"),
                  "set",
                  [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
                )
                |> ignore
              }
              @bridge.missing
            }),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    })
  })
  // A circular band clipped by two scan lines. Reuse its vertex buffer when seeking.
  v_liquid_band.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_color : @bridge.V,
    v_radius : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferGeometry",
      ),
      [],
    )
    let v_positions : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferAttribute",
      ),
      [
        @bridge.construct(@bridge.global("Float32Array"), [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(33)) *
                @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(@bridge.value(3)),
          ),
        ]),
        @bridge.value(3),
      ],
    )
    let v_normals : @bridge.V = @bridge.construct(
      @bridge.global("Float32Array"),
      [
        @equipment_support.required(
          @equipment_support.required(v_positions, "array"),
          "length",
        ),
      ],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_50640 = true
      while true {
        if first_50640 {
          first_50640 = false
        } else {
          ({
            v_i = @bridge.add(v_i, @bridge.value(3))
            v_i
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_i,
                @equipment_support.required(v_normals, "length"),
                "<",
              ),
            ),
          ) {
          break
        }
        @bridge.put(v_normals, @bridge.text(v_i), @bridge.value(1)) |> ignore
      }
    }
    @bridge.call(v_geometry, "setAttribute", [
      @bridge.value("normal"),
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "BufferAttribute",
        ),
        [v_normals, @bridge.value(3)],
      ),
    ])
    |> ignore
    @bridge.call(v_positions, "setUsage", [
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DynamicDrawUsage",
      ),
    ])
    |> ignore
    @bridge.call(v_geometry, "setAttribute", [
      @bridge.value("position"),
      v_positions,
    ])
    |> ignore
    let v_indices : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_50878 = true
      while true {
        if first_50878 {
          first_50878 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(32), "<")),
          ) {
          break
        }
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(2)) * @bridge.number(v_i),
        )
        @bridge.call(v_indices, "push", [
          v_a,
          @bridge.add(v_a, @bridge.value(2)),
          @bridge.add(v_a, @bridge.value(1)),
          @bridge.add(v_a, @bridge.value(1)),
          @bridge.add(v_a, @bridge.value(2)),
          @bridge.add(v_a, @bridge.value(3)),
        ])
        |> ignore
      }
    }
    @bridge.call(v_geometry, "setIndex", [v_indices]) |> ignore
    let v_film : @bridge.V = @bridge.invoke(v_part.val, [
      v_parent,
      v_geometry,
      v_color,
      @bridge.value(0),
      v_height,
      @bridge.value(0),
    ])
    @bridge.put(
      v_film,
      "material",
      @bridge.call(
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
        "clone",
        [],
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_film, "material"),
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    @bridge.put(v_film, "name", v_name) |> ignore
    @bridge.put(v_film, "frustumCulled", @bridge.value(false)) |> ignore
    @bridge.put(
      @equipment_support.required(v_film, "userData"),
      "moving",
      @bridge.value(true),
    )
    |> ignore
    return @bridge.value((
      v_start : @bridge.V,
      v_end : @bridge.V,
      v_visible : @bridge.V,
    ) => {
      @bridge.put(
        v_film,
        "visible",
        @bridge.and_then(v_visible, () => {
          @bridge.value(
            @bridge.compare(
              @bridge.value(@bridge.number(v_end) - @bridge.number(v_start)),
              @bridge.value(0.0001),
              ">",
            ),
          )
        }),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@equipment_support.required(v_film, "visible")),
          ),
        ) {
        return @bridge.missing
      }
      let v_first : @bridge.V = @bridge.call(@bridge.global("Math"), "acos", [
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(@bridge.number(v_start) / @bridge.number(v_radius)),
          ]),
        ]),
      ])
      let v_last : @bridge.V = @bridge.call(@bridge.global("Math"), "acos", [
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(@bridge.number(v_end) / @bridge.number(v_radius)),
          ]),
        ]),
      ])
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_51462 = true
        while true {
          if first_51462 {
            first_51462 = false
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
              @bridge.value(@bridge.compare(v_i, @bridge.value(32), "<=")),
            ) {
            break
          }
          let v_angle : @bridge.V = @bridge.invoke(v_lerp.val, [
            v_first,
            v_last,
            @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(32)),
            ),
          ])
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(v_radius) *
            @bridge.number(@bridge.invoke(v_cos.val, [v_angle])),
          )
          let v_z : @bridge.V = @bridge.value(
            @bridge.number(v_radius) *
            @bridge.number(@bridge.invoke(v_sin.val, [v_angle])),
          )
          @bridge.call(v_positions, "setXYZ", [
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_i),
            ),
            v_x,
            @bridge.value(0),
            v_z,
          ])
          |> ignore
          @bridge.call(v_positions, "setXYZ", [
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_i),
              ),
              @bridge.value(1),
            ),
            v_x,
            @bridge.value(0),
            @bridge.value(-@bridge.number(v_z)),
          ])
          |> ignore
        }
      }
      @bridge.put(v_positions, "needsUpdate", @bridge.value(true)) |> ignore
      @bridge.missing
    })
  })
}
