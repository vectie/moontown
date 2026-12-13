///|
/// src/ui/landmark-studio/web/equipment-cutaway-vacuum.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_tau : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_palette : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_point : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wave : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_live : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apart : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bore : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rectangle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_circular_profile : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_extrude : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_horizontal_plate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disk : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tube : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_arc : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_beam_flange : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flange : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mounts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cabinet : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_base : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_port : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_deposition_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pump : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_throttle_flanges : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch_exhaust : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_transfer_gate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shower_face : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zoned_showerhead : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_single_wafer_load_lock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_heated_pedestal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_indexing_collar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_deposition_index_drive : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_deposition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exhaust_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_variable_match_capacitor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch_rf_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch_chuck : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_etch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_beam_line : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_beam_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_analyzer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_scan_offset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_scanner : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ion_source_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_transfer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_angle_monitor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_dose_map : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_scan_arm : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_matching_lenses : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant_beam_tunnel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_implant : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  install_vacuum_parts(
    bindings, v_tau, v_paint, v_geometry, v_point, v_wave, v_step, v_live, v_apart,
    v_focus, v_group, v_mesh, v_box, v_bore, v_rectangle, v_circular_profile, v_extrude,
    v_horizontal_plate, v_disk, v_tube, v_arc, v_beam_flange, v_flange, v_mounts,
    v_cabinet, v_base, v_load_port, v_deposition_cover, v_etch_cover, v_implant_cover,
    v_wafer, v_pump, v_throttle_flanges, v_etch_exhaust, v_transfer_gate, v_shower_face,
    v_zoned_showerhead, v_single_wafer_load_lock, v_heated_pedestal, v_indexing_collar,
    v_deposition_index_drive, v_make_deposition,
  )
  v_exhaust_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_height : @bridge.V,
    v_geometry : @bridge.V,
  ) => {
    let v_plate : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        v_geometry,
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
      ],
    )
    @bridge.put(@equipment_support.required(v_plate, "position"), "y", v_height)
    |> ignore
    @bridge.put(
      @equipment_support.required(v_plate, "rotation"),
      "order",
      @bridge.value("YXZ"),
    )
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
    @bridge.call(v_parent, "add", [v_plate]) |> ignore
    return v_plate
  })
  v_variable_match_capacitor.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_profile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cap : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      v_name,
      v_x,
      @bridge.value(0.08),
      v_z,
    ])
    let v_cut : @bridge.V = @bridge.value(
      @bridge.number(@equipment_support.required(@bridge.global("Math"), "PI")) *
      @bridge.number(@bridge.value(0.48)),
    )
    let v_sweep : @bridge.V = @bridge.value(
      @bridge.number(@equipment_support.required(@bridge.global("Math"), "PI")) *
      @bridge.number(@bridge.value(1.04)),
    )
    let v_section : @bridge.V = @bridge.value((
      v_anchor : @bridge.V,
      v_color : @bridge.V,
      v_y : @bridge.V,
      v_r : @bridge.V,
      v_h : @bridge.V,
      v_wall : @bridge.V,
    ) => {
      let v_profile : @bridge.V = @bridge.list([
        @bridge.list([
          v_r,
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_h))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
        @bridge.list([
          @bridge.add(v_r, v_wall),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_h))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
        @bridge.list([
          @bridge.add(v_r, v_wall),
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ]),
        @bridge.list([
          v_r,
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ]),
        @bridge.list([
          v_r,
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_h))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
      ])
      let v_mesh : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            @bridge.call(v_profile, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_54467 : @bridge.V = arg_0
                let v_a : @bridge.V = @equipment_support.required(
                  group_54467, "0",
                )
                let v_b : @bridge.V = @equipment_support.required(
                  group_54467, "1",
                )
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "Vector2",
                  ),
                  [v_a, v_b],
                )
              }),
            ]),
            @bridge.value(32),
            v_cut,
            v_sweep,
          ]),
          @equipment_support.required(v_paint.val, @bridge.text(v_color)),
        ],
      )
      @bridge.put(@equipment_support.required(v_mesh, "position"), "y", v_y)
      |> ignore
      @bridge.call(v_anchor, "add", [v_mesh]) |> ignore
      for
        item_54584 in @bridge.entries(
          @bridge.list([v_cut, @bridge.add(v_cut, v_sweep)]),
        ) {
        let v_a : @bridge.V = item_54584
        let v_center : @bridge.V = @bridge.add(
          v_r,
          @bridge.value(
            @bridge.number(v_wall) / @bridge.number(@bridge.value(2)),
          ),
        )
        let v_end : @bridge.V = @bridge.invoke(v_box.val, [
          v_anchor,
          v_color,
          @bridge.value(
            @bridge.number(v_center) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          v_y,
          @bridge.value(
            @bridge.number(v_center) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(0.001),
          v_h,
          v_wall,
        ])
        @bridge.put(@equipment_support.required(v_end, "rotation"), "y", v_a)
        |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_section, [
      v_cap,
      @bridge.value("ceramic"),
      @bridge.value(0.201),
      @bridge.value(0.155),
      @bridge.value(0.333),
      @bridge.value(0.025),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cap,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0.035),
      @bridge.value(0),
      @bridge.value(0.337),
      @bridge.value(0.044),
    ])
    |> ignore
    let v_lower : @bridge.V = @bridge.invoke(v_group.val, [
      v_cap,
      @bridge.add(v_name, @bridge.value(" fixed electrode bank")),
    ])
    for
      item_54922 in @bridge.entries(
        @bridge.list([@bridge.value(0.046), @bridge.value(0.101)]),
      ) {
      let v_r : @bridge.V = item_54922
      @bridge.invoke(v_section, [
        v_lower,
        @bridge.value("copper"),
        @bridge.value(0.133),
        v_r,
        @bridge.value(0.16),
        @bridge.value(0.012),
      ])
      |> ignore
    }
    let v_upper : @bridge.V = @bridge.invoke(v_group.val, [
      v_cap,
      @bridge.add(v_name, @bridge.value(" moving electrode bank")),
    ])
    @bridge.put(
      @equipment_support.required(v_upper, "userData"),
      "trimError",
      @bridge.value(0),
    )
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_upper,
      @bridge.value("brass"),
      @bridge.value(0),
      @bridge.value(0.325),
      @bridge.value(0),
      @bridge.value(0.286),
      @bridge.value(0.031),
    ])
    |> ignore
    for
      item_55125 in @bridge.entries(
        @bridge.list([@bridge.value(0.072), @bridge.value(0.128)]),
      ) {
      let v_r : @bridge.V = item_55125
      @bridge.invoke(v_section, [
        v_upper,
        @bridge.value("brass"),
        @bridge.value(0.253),
        v_r,
        @bridge.value(0.144),
        @bridge.value(0.011),
      ])
      |> ignore
    }
    @bridge.invoke(v_disk.val, [
      v_cap,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.391),
      @bridge.value(0),
      @bridge.value(0.361),
      @bridge.value(0.035),
    ])
    |> ignore
    v_profile.val = @bridge.list([
      @bridge.list([@bridge.value(0.076), @bridge.value(0)]),
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_55267 = true
      while true {
        if first_55267 {
          first_55267 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(16), "<=")),
          ) {
          break
        }
        @bridge.call(v_profile.val, "push", [
          @bridge.list([
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0),
                  ),
                ),
              ) {
              @bridge.value(0.08)
            } else {
              @bridge.value(0.103)
            },
            @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(16)),
            ),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.call(v_profile.val, "push", [
      @bridge.list([@bridge.value(0.076), @bridge.value(1)]),
      @bridge.list([@bridge.value(0.076), @bridge.value(0)]),
    ])
    |> ignore
    let v_bellows : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile.val, "map", [
            @bridge.value((v_v : @bridge.V) => {
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Vector2",
                ),
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_v]),
                ]),
              )
            }),
          ]),
          @bridge.value(32),
        ]),
        @equipment_support.required(v_paint.val, "metal"),
      ],
    )
    @bridge.put(
      v_bellows,
      "name",
      @bridge.add(v_name, @bridge.value(" vacuum bellows")),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_bellows, "position"),
      "y",
      @bridge.value(0.339),
    )
    |> ignore
    @bridge.call(v_cap, "add", [v_bellows]) |> ignore
    let v_screw : @bridge.V = @bridge.invoke(v_group.val, [
      v_cap,
      @bridge.add(v_name, @bridge.value(" adjuster screw")),
      @bridge.value(0),
      @bridge.value(0.405),
      @bridge.value(0),
    ])
    @bridge.invoke(v_disk.val, [
      v_screw,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.04),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_screw,
      @bridge.value("brass"),
      @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(33))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_tau.val) * @bridge.number(@bridge.value(4)),
                  ),
                ) *
                @bridge.number(v_i),
              ),
            ) /
            @bridge.number(@bridge.value(32)),
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(0.02)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.071))),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.0038)),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.02)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
          ])
        }),
      ]),
      @bridge.value(0.004),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_screw,
      @bridge.value("brass"),
      @bridge.value(0),
      @bridge.value(0.071),
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0.025),
      @bridge.value(0.03),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cap,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.507),
      @bridge.value(0),
      @bridge.value(0.187),
      @bridge.value(0.137),
      @bridge.value(0.168),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cap,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.505),
      @bridge.value(0.088),
      @bridge.value(0.118),
      @bridge.value(0.085),
      @bridge.value(0.035),
    ])
    |> ignore
    return @bridge.value((v_phase : @bridge.V) => {
      let v_stroke : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.value(0.087)) * @bridge.number(v_phase),
        ),
        @equipment_support.required(
          @equipment_support.required(v_upper, "userData"),
          "trimError",
        ),
      )
      @bridge.put(
        @equipment_support.required(v_upper, "position"),
        "y",
        @bridge.value(-@bridge.number(v_stroke)),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_bellows, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.339)) - @bridge.number(v_stroke),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_bellows, "scale"),
        "y",
        @bridge.add(@bridge.value(0.037), v_stroke),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_screw, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_phase) * @bridge.number(v_tau.val)),
          ) *
          @bridge.number(@bridge.value(2.4)),
        ),
      )
      |> ignore
      return @bridge.value(
        @bridge.number(v_stroke) / @bridge.number(@bridge.value(0.087)),
      )
    })
  })
  v_etch_rf_source.val = @bridge.value((v_lid : @bridge.V) => {
    let v_window : @bridge.V = @bridge.invoke(v_disk.val, [
      v_lid,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.088))),
      @bridge.value(0),
      @bridge.value(2.68),
      @bridge.value(0.159),
    ])
    @bridge.put(v_window, "name", @bridge.value("Etch dielectric window"))
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_lid,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0),
      @bridge.value(1.3),
      @bridge.value(0.123),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.175),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_lid,
      @bridge.value(0),
      @bridge.value(0.085),
      @bridge.value(0),
      @bridge.value(2.94),
      @bridge.value("y"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    let v_antenna : @bridge.V = @bridge.invoke(v_group.val, [
      v_lid,
      @bridge.value("TCP antenna assembly"),
      @bridge.value(0),
      @bridge.value(0.177),
      @bridge.value(0),
    ])
    let v_wiring : @bridge.V = @bridge.invoke(v_group.val, [
      v_lid,
      @bridge.value("TCP coax and return connections"),
    ])
    let v_board : @bridge.V = @bridge.invoke(v_group.val, [
      v_lid,
      @bridge.value("Open RF matching chassis"),
      @bridge.value(-@bridge.number(@bridge.value(2.14))),
      @bridge.value(0.04),
      @bridge.value(0.1),
    ])
    @bridge.invoke(v_box.val, [
      v_board,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.33),
      @bridge.value(0.075),
      @bridge.value(1.33),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_board,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.015))),
      @bridge.value(0.062),
      @bridge.value(-@bridge.number(@bridge.value(0.635))),
      @bridge.value(1.31),
      @bridge.value(0.105),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_board,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
      @bridge.value(0.062),
      @bridge.value(0),
      @bridge.value(0.08),
      @bridge.value(0.105),
      @bridge.value(1.26),
    ])
    |> ignore
    @bridge.invoke(v_mounts.val, [
      v_board,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.57))),
        @bridge.value(0.57),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.54))),
        @bridge.value(0.54),
      ]),
      @bridge.value(0.062),
    ])
    |> ignore
    let v_inner_cap : @bridge.V = @bridge.invoke(
      v_variable_match_capacitor.val,
      [
        v_board,
        @bridge.value("Inner branch C5"),
        @bridge.value(0.06),
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
      ],
    )
    let v_outer_cap : @bridge.V = @bridge.invoke(
      v_variable_match_capacitor.val,
      [
        v_board,
        @bridge.value("Outer branch C4"),
        @bridge.value(0.42),
        @bridge.value(0.37),
      ],
    )
    let v_source : @bridge.V = @bridge.invoke(v_group.val, [
      v_board,
      @bridge.value("RF input and matching stage"),
      @bridge.value(-@bridge.number(@bridge.value(0.43))),
      @bridge.value(0.186),
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
    ])
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(0.28),
      @bridge.value(0.38),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_source,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.181))),
      @bridge.value(0.015),
      @bridge.value(0),
      @bridge.value(0.133),
      @bridge.value(0.055),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_source,
      @bridge.value("ceramic"),
      @bridge.value(-@bridge.number(@bridge.value(0.219))),
      @bridge.value(0.015),
      @bridge.value(0),
      @bridge.value(0.082),
      @bridge.value(0.044),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_source,
      @bridge.value("brass"),
      @bridge.value(-@bridge.number(@bridge.value(0.242))),
      @bridge.value(0.015),
      @bridge.value(0),
      @bridge.value(0.028),
      @bridge.value(0.028),
      @bridge.value("x"),
    ])
    |> ignore
    let v_ground : @bridge.V = @bridge.invoke(v_box.val, [
      v_board,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.125),
      @bridge.value(0.617),
      @bridge.value(1.05),
      @bridge.value(0.114),
      @bridge.value(0.076),
    ])
    @bridge.put(v_ground, "name", @bridge.value("Matching chassis ground bar"))
    |> ignore
    let v_coupler : @bridge.V = @bridge.invoke(v_group.val, [
      v_board,
      @bridge.value("RF directional coupler"),
      @bridge.value(-@bridge.number(@bridge.value(0.49))),
      @bridge.value(0.41),
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
    ])
    @bridge.invoke(v_box.val, [
      v_coupler,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.28),
      @bridge.value(0.16),
      @bridge.value(0.25),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_coupler,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.093),
      @bridge.value(0),
      @bridge.value(0.24),
      @bridge.value(0.025),
      @bridge.value(0.14),
    ])
    |> ignore
    let v_reflected : @bridge.V = @bridge.invoke(v_box.val, [
      v_coupler,
      @bridge.value("orange"),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0.021),
      @bridge.value(0.1),
    ])
    let v_series : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_57590 = true
      while true {
        if first_57590 {
          first_57590 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(46), "<=")),
          ) {
          break
        }
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_tau.val) * @bridge.number(@bridge.value(3)),
                ),
              ) *
              @bridge.number(v_i),
            ),
          ) /
          @bridge.number(@bridge.value(46)),
        )
        @bridge.call(v_series, "push", [
          @bridge.list([
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.26))),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.32)) * @bridge.number(v_i),
                  ),
                ) /
                @bridge.number(@bridge.value(46)),
              ),
            ),
            @bridge.add(
              @bridge.value(0.235),
              @bridge.value(
                @bridge.number(@bridge.value(0.072)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              ),
            ),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.27))),
              @bridge.value(
                @bridge.number(@bridge.value(0.072)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              ),
            ),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.325),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
        ]),
        @equipment_support.required(v_series, @bridge.text(@bridge.value(0))),
      ]),
      @bridge.value(0.02),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("copper"),
      v_series,
      @bridge.value(0.023),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.call(v_series, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.list([
          @bridge.value(0.06),
          @bridge.value(0.195),
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
        ]),
        @bridge.list([
          @bridge.value(0.06),
          @bridge.value(0.115),
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
        ]),
      ]),
      @bridge.value(0.022),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.28))),
          @bridge.value(0.22),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.205))),
          @bridge.value(0.19),
          @bridge.value(0.04),
        ]),
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(0.19),
          @bridge.value(0.06),
        ]),
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(0.119),
          @bridge.value(0.37),
        ]),
      ]),
      @bridge.value(0.022),
    ])
    |> ignore
    let v_return_cap : @bridge.V = @bridge.invoke(v_group.val, [
      v_board,
      @bridge.value("Outer return C7"),
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      @bridge.value(0.205),
      @bridge.value(0.32),
    ])
    @bridge.invoke(v_disk.val, [
      v_return_cap,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.186),
      @bridge.value(0.175),
    ])
    |> ignore
    for
      item_58103 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_sign : @bridge.V = item_58103
      @bridge.invoke(v_disk.val, [
        v_return_cap,
        @bridge.value("copper"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_sign) * @bridge.number(@bridge.value(0.096)),
        ),
        @bridge.value(0),
        @bridge.value(0.194),
        @bridge.value(0.034),
      ])
      |> ignore
    }
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("brass"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(0.104),
          @bridge.value(0.32),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.103),
          @bridge.value(0.51),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.13),
          @bridge.value(0.58),
        ]),
      ]),
      @bridge.value(0.023),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_board,
      @bridge.value("metal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.18),
          @bridge.value(0.13),
          @bridge.value(0.58),
        ]),
        @bridge.list([
          @bridge.value(0.18),
          @bridge.value(0.13),
          @bridge.value(0.45),
        ]),
        @bridge.list([
          @bridge.value(0.2),
          @bridge.value(0.113),
          @bridge.value(0.42),
        ]),
      ]),
      @bridge.value(0.022),
    ])
    |> ignore
    let v_traces : @bridge.V = @bridge.list([])
    for
      item_58357 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(0.18),
              @bridge.value(0.571),
              @bridge.value("brass"),
            ]),
            @bridge.list([
              @bridge.value(0.71),
              @bridge.value(1.197),
              @bridge.value("copper"),
            ]),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_58368 : @bridge.V = item_58357
      let v_zone : @bridge.V = @equipment_support.required(group_58368, "0")
      let group_58374 : @bridge.V = @equipment_support.required(
        group_58368, "1",
      )
      let v_start : @bridge.V = @equipment_support.required(group_58374, "0")
      let v_end : @bridge.V = @equipment_support.required(group_58374, "1")
      let v_color : @bridge.V = @equipment_support.required(group_58374, "2")
      let v_span_y : @bridge.V = @bridge.add(
        @bridge.value(0.58),
        @bridge.value(
          @bridge.number(v_zone) * @bridge.number(@bridge.value(0.154)),
        ),
      )
      let v_departure : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_zone, @bridge.value(0))),
        ) {
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.08))),
          @bridge.value(0.477),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
        ])
      } else {
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.72))),
          @bridge.value(0.477),
          @bridge.value(0.47),
        ])
      }
      let v_return_to : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_zone, @bridge.value(0))),
        ) {
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.96))),
          @bridge.value(0.172),
          @bridge.value(0.685),
        ])
      } else {
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.51))),
          @bridge.value(0.343),
          @bridge.value(0.42),
        ])
      }
      for
        item_58633 in @bridge.entries(
          @bridge.list([@bridge.value(0), @bridge.value(1)]),
        ) {
        let v_turn : @bridge.V = item_58633
        let v_name : @bridge.V = @bridge.add(
          @bridge.add(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_zone, @bridge.value(0))),
              ) {
              @bridge.value("Inner")
            } else {
              @bridge.value("Outer")
            },
            @bridge.value(" TCP winding "),
          ),
          v_turn,
        )
        let v_winding : @bridge.V = @bridge.invoke(v_group.val, [
          v_antenna, v_name,
        ])
        let v_path : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(49))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_a : @bridge.V = @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(
                @bridge.add(
                  v_turn,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(3)) * @bridge.number(v_i),
                      ),
                    ) /
                    @bridge.number(@bridge.value(48)),
                  ),
                ),
              ),
            )
            let v_radius : @bridge.V = @bridge.call(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "lerp",
              [
                v_start,
                v_end,
                @bridge.value(
                  @bridge.number(v_i) / @bridge.number(@bridge.value(48)),
                ),
              ],
            )
            return @bridge.list([
              @bridge.value(
                @bridge.number(v_radius) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_radius) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              ),
            ])
          }),
        ])
        let v_curve : @bridge.V = @bridge.invoke(v_tube.val, [
          v_winding,
          v_color,
          v_path,
          @bridge.value(0.028),
        ])
        for
          item_59055 in @bridge.entries(
            @bridge.call(
              @bridge.list([
                @equipment_support.required(
                  v_path,
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.call(v_path, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ]),
              "entries",
              [],
            ),
          ) {
          let group_59066 : @bridge.V = item_59055
          let v_index : @bridge.V = @equipment_support.required(
            group_59066, "0",
          )
          let group_59073 : @bridge.V = @equipment_support.required(
            group_59066, "1",
          )
          let v_x : @bridge.V = @equipment_support.required(group_59073, "0")
          let v_z : @bridge.V = @equipment_support.required(group_59073, "2")
          @bridge.invoke(v_disk.val, [
            v_winding,
            @bridge.value("brass"),
            v_x,
            @bridge.value(0.07),
            v_z,
            @bridge.value(0.091),
            @bridge.value(0.141),
          ])
          |> ignore
          let v_collar : @bridge.V = @bridge.invoke(v_disk.val, [
            v_winding,
            @bridge.value("ceramic"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.081))),
            v_z,
            @bridge.value(0.105),
            @bridge.value(0.155),
          ])
          @bridge.put(
            v_collar,
            "name",
            @bridge.add(
              v_name,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                ) {
                @bridge.value(" feed post")
              } else {
                @bridge.value(" return post")
              },
            ),
          )
          |> ignore
        }
        let group_59331 : @bridge.V = @equipment_support.required(
          v_path,
          @bridge.text(@bridge.value(0)),
        )
        let v_sx : @bridge.V = @equipment_support.required(group_59331, "0")
        let v_sz : @bridge.V = @equipment_support.required(group_59331, "2")
        let group_59363 : @bridge.V = @bridge.call(v_path, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ])
        let v_ex : @bridge.V = @equipment_support.required(group_59363, "0")
        let v_ez : @bridge.V = @equipment_support.required(group_59363, "2")
        let v_branch_z : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.38))),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.19)) * @bridge.number(v_turn),
                ),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.18)) * @bridge.number(v_zone),
            ),
          ),
        )
        let v_rz : @bridge.V = @bridge.add(
          @bridge.add(
            @bridge.value(0.38),
            @bridge.value(
              @bridge.number(@bridge.value(0.17)) * @bridge.number(v_turn),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.19)) * @bridge.number(v_zone),
          ),
        )
        @bridge.invoke(v_tube.val, [
          v_wiring,
          v_color,
          @bridge.list([
            v_departure,
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1.47))),
              v_span_y,
              v_branch_z,
            ]),
            @bridge.list([v_sx, v_span_y, v_branch_z]),
            @bridge.list([v_sx, v_span_y, v_sz]),
            @bridge.list([v_sx, @bridge.value(0.247), v_sz]),
          ]),
          @bridge.value(0.021),
        ])
        |> ignore
        @bridge.invoke(v_tube.val, [
          v_wiring,
          @bridge.value("edge"),
          @bridge.list([
            @bridge.list([v_ex, @bridge.value(0.247), v_ez]),
            @bridge.list([
              v_ex,
              @bridge.add(
                @bridge.value(0.275),
                @bridge.value(
                  @bridge.number(@bridge.value(0.062)) * @bridge.number(v_zone),
                ),
              ),
              v_rz,
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1.46))),
              @bridge.add(
                @bridge.value(0.275),
                @bridge.value(
                  @bridge.number(@bridge.value(0.062)) * @bridge.number(v_zone),
                ),
              ),
              v_rz,
            ]),
            v_return_to,
          ]),
          @bridge.value(0.021),
        ])
        |> ignore
        let v_signal : @bridge.V = @bridge.invoke(v_mesh.val, [
          v_winding,
          @bridge.value("dot"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_zone, @bridge.value(0))),
            ) {
            @bridge.value("lime")
          } else {
            @bridge.value("purple")
          },
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.08),
          @bridge.value(0.08),
          @bridge.value(0.08),
        ])
        @bridge.put(
          v_signal,
          "name",
          @bridge.add(v_name, @bridge.value(" current witness")),
        )
        |> ignore
        @bridge.call(v_traces, "push", [
          @bridge.object([
            ("curve", v_curve),
            ("signal", v_signal),
            ("zone", v_zone),
            ("turn", v_turn),
            ("home", @bridge.call(v_curve, "getPoint", [@bridge.value(0)])),
          ]),
        ])
        |> ignore
      }
      for
        item_59906 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.64),
            @bridge.value(2.71),
            @bridge.value(4.71),
          ]),
        ) {
        let v_a : @bridge.V = item_59906
        let v_r : @bridge.V = @bridge.add(
          v_start,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_end) - @bridge.number(v_start)),
            ) *
            @bridge.number(@bridge.value(0.5)),
          ),
        )
        @bridge.invoke(v_disk.val, [
          v_antenna,
          @bridge.value("ceramic"),
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.118))),
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(0.075),
          @bridge.value(0.109),
        ])
        |> ignore
      }
    }
    return @bridge.value((
      v_t : @bridge.V,
      v_active : @bridge.V,
      v_gap : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_antenna, "position"),
        "y",
        @bridge.add(
          @bridge.value(0.177),
          @bridge.value(
            @bridge.number(@bridge.value(0.35)) * @bridge.number(v_gap),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_wiring,
        "visible",
        @bridge.value(@bridge.compare(v_gap, @bridge.value(0.018), "<")),
      )
      |> ignore
      let v_inner : @bridge.V = if @bridge.truth(v_active) {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.87)) *
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_t,
                  @bridge.value(0.22),
                  @bridge.value(0.48),
                ]),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.51)) *
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_t,
                  @bridge.value(0.6),
                  @bridge.value(0.84),
                ]),
              ),
            ),
          ),
        )
      } else {
        @bridge.value(0)
      }
      let v_outer : @bridge.V = if @bridge.truth(v_active) {
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.value(0.29)) *
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.22),
                @bridge.value(0.48),
              ]),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.65)) *
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.6),
                @bridge.value(0.84),
              ]),
            ),
          ),
        )
      } else {
        @bridge.value(0)
      }
      let v_match_error : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "hypot",
        [
          @bridge.value(
            @bridge.number(@bridge.invoke(v_inner_cap, [v_inner])) -
            @bridge.number(@bridge.value(0.36)),
          ),
          @bridge.value(
            @bridge.number(@bridge.invoke(v_outer_cap, [v_outer])) -
            @bridge.number(@bridge.value(0.94)),
          ),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_coupler, "userData"),
        "reflection",
        if @bridge.truth(v_active) {
          @bridge.value(
            @bridge.number(v_match_error) /
            @bridge.number(@bridge.add(@bridge.value(2), v_match_error)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_reflected, "scale"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(0.2)) *
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_coupler, "userData"),
              "reflection",
            ),
          ),
        ),
      )
      |> ignore
      for item_60515 in @bridge.entries(v_traces) {
        let group_60526 : @bridge.V = item_60515
        let v_curve : @bridge.V = @equipment_support.required(
          group_60526, "curve",
        )
        let v_signal : @bridge.V = @equipment_support.required(
          group_60526, "signal",
        )
        let v_zone : @bridge.V = @equipment_support.required(
          group_60526, "zone",
        )
        let v_turn : @bridge.V = @equipment_support.required(
          group_60526, "turn",
        )
        let v_home : @bridge.V = @equipment_support.required(
          group_60526, "home",
        )
        @bridge.put(
          v_signal,
          "visible",
          @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_t, @bridge.value(0.21), ">"))
            }),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.93), "<")),
          ),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_signal, "position"),
          "copy",
          [
            if @bridge.truth(@equipment_support.required(v_signal, "visible")) {
              @equipment_shapes.dispatch_get_point_at(v_curve, "getPointAt", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_t) *
                        @bridge.number(
                          if @bridge.truth(v_zone) {
                            @bridge.value(2)
                          } else {
                            @bridge.value(2.6)
                          },
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(v_turn) *
                        @bridge.number(@bridge.value(0.31)),
                      ),
                    ),
                  ) %
                  @bridge.number(@bridge.value(1)),
                ),
              ])
            } else {
              v_home
            },
          ],
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_etch_chuck.val = @bridge.value((v_chuck : @bridge.V) => {
    let v_plate : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_face : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fluid_line : Ref[@bridge.V] = Ref(@bridge.missing)
    v_plate.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_radius : @bridge.V,
      v_y : @bridge.V,
      v_depth : @bridge.V,
      v_bores : @bridge.V,
      arg_7 : @bridge.V,
    ) => {
      let v_inner_radius : @bridge.V = @bridge.defaulted(arg_7, () => {
        @bridge.value(0)
      })
      let v_face : @bridge.V = @bridge.invoke(v_circular_profile.val, [v_radius])
      if @bridge.truth(v_inner_radius) {
        @bridge.invoke(v_bore.val, [
          v_face,
          @bridge.value(0),
          @bridge.value(0),
          v_inner_radius,
        ])
        |> ignore
      }
      for item_61419 in @bridge.entries(v_bores) {
        let group_61430 : @bridge.V = item_61419
        let v_x : @bridge.V = @equipment_support.required(group_61430, "0")
        let v_z : @bridge.V = @equipment_support.required(group_61430, "1")
        let v_r : @bridge.V = @equipment_support.required(group_61430, "2")
        @bridge.invoke(v_bore.val, [v_face, v_x, v_z, v_r]) |> ignore
      }
      return @bridge.invoke(v_horizontal_plate.val, [
        v_parent,
        v_name,
        v_color,
        v_face,
        v_y,
        v_depth,
        @bridge.value(24),
      ])
    })
    v_fluid_line.val = @bridge.value((
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_coordinates : @bridge.V,
      v_radius : @bridge.V,
    ) => {
      let v_path : @bridge.V = @bridge.invoke(v_tube.val, [
        v_chuck, v_color, v_coordinates, v_radius,
      ])
      let v_pipe : @bridge.V = @bridge.call(
        @equipment_support.required(v_chuck, "children"),
        "at",
        [@bridge.value(-@bridge.number(@bridge.value(1)))],
      )
      @bridge.put(v_pipe, "name", v_name) |> ignore
      let v_solid : @bridge.V = @equipment_support.required(v_pipe, "material")
      let v_section : @bridge.V = @bridge.call(v_solid, "clone", [])
      @bridge.put(v_section, "transparent", @bridge.value(true)) |> ignore
      @bridge.put(v_section, "opacity", @bridge.value(0.36)) |> ignore
      @bridge.put(v_section, "depthWrite", @bridge.value(false)) |> ignore
      @bridge.put(
        @equipment_support.required(v_pipe, "userData"),
        "conductance",
        @bridge.value(1),
      )
      |> ignore
      return @bridge.object([
        ("path", v_path),
        ("pipe", v_pipe),
        (
          "sectioned",
          @bridge.value((v_open : @bridge.V) => {
            @bridge.put(
              v_pipe,
              "material",
              if @bridge.truth(v_open) {
                v_section
              } else {
                v_solid
              },
            )
            |> ignore
            @bridge.missing
          }),
        ),
      ])
    })
    let v_pin_sites : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(3))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_angle : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(0.46)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.46)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
          ])
        }),
      ],
    )
    let v_zones : @bridge.V = @bridge.list([
      @bridge.object([
        ("name", @bridge.value("Inner")),
        ("radius", @bridge.value(0.19)),
        ("side", @bridge.value(-@bridge.number(@bridge.value(1)))),
        ("color", @bridge.value("lime")),
      ]),
      @bridge.object([
        ("name", @bridge.value("Outer")),
        ("radius", @bridge.value(0.54)),
        ("side", @bridge.value(1)),
        ("color", @bridge.value("lavender")),
      ]),
    ])
    let v_pin_top : @bridge.V = @bridge.value(0.099)
    let v_pin_bores : @bridge.V = @bridge.call(v_pin_sites, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_61115 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_61115, "0")
        let v_z : @bridge.V = @equipment_support.required(group_61115, "1")
        @bridge.list([v_x, v_z, @bridge.value(0.044)])
      }),
    ])
    let v_gas_bores : @bridge.V = @bridge.call(v_zones, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_61168 : @bridge.V = arg_0
        let v_radius : @bridge.V = @equipment_support.required(
          group_61168, "radius",
        )
        @bridge.list([@bridge.value(0), v_radius, @bridge.value(0.023)])
      }),
    ])
    let v_ports : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_pin_bores]),
        @bridge.call(@bridge.global("Array"), "from", [v_gas_bores]),
      ]),
    )
    v_face.val = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Perforated ceramic puck"),
    ])
    @bridge.invoke(v_plate.val, [
      v_face.val,
      @bridge.value("Dielectric face with lift-pin and helium bores"),
      @bridge.value("ceramic"),
      @bridge.value(0.639),
      @bridge.value(0.075),
      @bridge.value(0.056),
      v_ports,
    ])
    |> ignore
    let v_seals : @bridge.V = @bridge.invoke(v_group.val, [
      v_face.val,
      @bridge.value("Helium zone and pin seals"),
    ])
    for
      item_61742 in @bridge.entries(
        @bridge.list([@bridge.value(0.386), @bridge.value(0.605)]),
      ) {
      let v_r : @bridge.V = item_61742
      @bridge.invoke(v_arc.val, [
        v_seals,
        @bridge.value("ceramic"),
        @bridge.value(0),
        @bridge.value(0.142),
        @bridge.value(0),
        v_r,
        @bridge.value(0.022),
        @bridge.value(0),
        v_tau.val,
        @bridge.value(0.023),
      ])
      |> ignore
    }
    for item_61822 in @bridge.entries(v_pin_sites) {
      let group_61833 : @bridge.V = item_61822
      let v_x : @bridge.V = @equipment_support.required(group_61833, "0")
      let v_z : @bridge.V = @equipment_support.required(group_61833, "1")
      @bridge.invoke(v_arc.val, [
        v_seals,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(0.142),
        v_z,
        @bridge.value(0.044),
        @bridge.value(0.022),
        @bridge.value(0),
        v_tau.val,
        @bridge.value(0.014),
      ])
      |> ignore
    }
    let v_mesa_sites : @bridge.V = @bridge.list([])
    for
      item_61930 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.09),
          @bridge.value(0.24),
          @bridge.value(0.32),
          @bridge.value(0.49),
          @bridge.value(0.575),
        ]),
      ) {
      let v_r : @bridge.V = item_61930
      let v_count : @bridge.V = @bridge.call(@bridge.global("Math"), "round", [
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(52))),
      ])
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_62012 = true
      while true {
        if first_62012 {
          first_62012 = false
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
              @bridge.number(@bridge.add(v_i, @bridge.value(0.5))) *
              @bridge.number(v_tau.val),
            ),
          ) /
          @bridge.number(v_count),
        )
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_angle])),
        )
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(v_r) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_angle])),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_ports, "some", [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_62165 : @bridge.V = arg_0
                    let v_px : @bridge.V = @equipment_support.required(
                      group_62165, "0",
                    )
                    let v_pz : @bridge.V = @equipment_support.required(
                      group_62165, "1",
                    )
                    let v_hole : @bridge.V = @equipment_support.required(
                      group_62165, "2",
                    )
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(v_x) - @bridge.number(v_px),
                          ),
                          @bridge.value(
                            @bridge.number(v_z) - @bridge.number(v_pz),
                          ),
                        ]),
                        @bridge.add(v_hole, @bridge.value(0.03)),
                        "<",
                      ),
                    )
                  }),
                ]),
              ),
            ),
          ) {
          @bridge.call(v_mesa_sites, "push", [@bridge.list([v_x, v_z])])
          |> ignore
        }
      }
    }
    let v_mesas : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_geometry.val, "pin"),
        @equipment_support.required(v_paint.val, "shell"),
        @equipment_support.required(v_mesa_sites, "length"),
      ],
    )
    @bridge.put(v_mesas, "name", @bridge.value("Ceramic contact mesas"))
    |> ignore
    let v_matrix : @bridge.V = @bridge.call(
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Matrix4",
        ),
        [],
      ),
      "makeScale",
      [@bridge.value(0.031), @bridge.value(0.022), @bridge.value(0.031)],
    )
    @bridge.call(v_mesa_sites, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_62458 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_62458, "0")
        let v_z : @bridge.V = @equipment_support.required(group_62458, "1")
        @bridge.call(v_mesas, "setMatrixAt", [
          v_i,
          @bridge.call(v_matrix, "setPosition", [v_x, @bridge.value(0.142), v_z]),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_face.val, "add", [v_mesas]) |> ignore
    let v_electrodes : @bridge.V = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Buried bipolar clamp electrodes"),
    ])
    let v_center : @bridge.V = @bridge.invoke(v_plate.val, [
      v_electrodes,
      @bridge.value("Inner clamping electrode"),
      @bridge.value("copper"),
      @bridge.value(0.352),
      @bridge.value(0.063),
      @bridge.value(0.012),
      @bridge.list([
        @equipment_support.required(v_gas_bores, @bridge.text(@bridge.value(0))),
      ]),
    ])
    let v_outer : @bridge.V = @bridge.invoke(v_plate.val, [
      v_electrodes,
      @bridge.value("Outer clamping electrode"),
      @bridge.value("brass"),
      @bridge.value(0.595),
      @bridge.value(0.063),
      @bridge.value(0.012),
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_pin_bores]),
          @bridge.list([
            @equipment_support.required(
              v_gas_bores,
              @bridge.text(@bridge.value(1)),
            ),
          ]),
        ]),
      ),
      @bridge.value(0.397),
    ])
    for item_62830 in @bridge.entries(@bridge.list([v_center, v_outer])) {
      let v_conductor : @bridge.V = item_62830
      @bridge.put(
        v_conductor,
        "material",
        @bridge.call(
          @equipment_support.required(v_conductor, "material"),
          "clone",
          [],
        ),
      )
      |> ignore
    }
    let v_leads : @bridge.V = @bridge.invoke(v_group.val, [
      v_electrodes,
      @bridge.value("Insulated clamp feedthroughs"),
    ])
    for
      item_62987 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.164))),
            @bridge.value(-@bridge.number(@bridge.value(0.133))),
          ]),
          @bridge.list([
            @bridge.value(0.275),
            @bridge.value(-@bridge.number(@bridge.value(0.409))),
          ]),
        ]),
      ) {
      let group_62998 : @bridge.V = item_62987
      let v_x : @bridge.V = @equipment_support.required(group_62998, "0")
      let v_z : @bridge.V = @equipment_support.required(group_62998, "1")
      @bridge.invoke(v_disk.val, [
        v_leads,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(0.022),
        v_z,
        @bridge.value(0.064),
        @bridge.value(0.075),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_leads,
        @bridge.value("copper"),
        v_x,
        @bridge.value(0.032),
        v_z,
        @bridge.value(0.026),
        @bridge.value(0.072),
      ])
      |> ignore
    }
    let v_support : @bridge.V = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Ceramic support and bond"),
    ])
    @bridge.invoke(v_plate.val, [
      v_support,
      @bridge.value("Perforated ceramic support layer"),
      @bridge.value("ceramic"),
      @bridge.value(0.789),
      @bridge.value(0.016),
      @bridge.value(0.047),
      v_ports,
    ])
    |> ignore
    @bridge.invoke(v_plate.val, [
      v_support,
      @bridge.value("Bond layer at the cooling plate"),
      @bridge.value("rubber"),
      @bridge.value(0.789),
      @bridge.value(0.002),
      @bridge.value(0.014),
      v_ports,
    ])
    |> ignore
    let v_cover : @bridge.V = @bridge.invoke(v_plate.val, [
      v_chuck,
      @bridge.value("Bored aluminum cold plate cover"),
      @bridge.value("edge"),
      @bridge.value(0.812),
      @bridge.value(-@bridge.number(@bridge.value(0.046))),
      @bridge.value(0.048),
      v_ports,
    ])
    @bridge.invoke(v_plate.val, [
      v_chuck,
      @bridge.value("Cold plate base and pin passages"),
      @bridge.value("metal"),
      @bridge.value(0.814),
      @bridge.value(-@bridge.number(@bridge.value(0.231))),
      @bridge.value(0.039),
      v_pin_bores,
    ])
    |> ignore
    let v_foreground : @bridge.V = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Cold plate section wall"),
    ])
    @bridge.invoke(v_arc.val, [
      v_chuck,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.119))),
      @bridge.value(0),
      @bridge.value(0.788),
      @bridge.value(0.146),
      @bridge.value(1.35),
      @bridge.value(
        @bridge.number(v_tau.val) - @bridge.number(@bridge.value(2.7)),
      ),
      @bridge.value(0.026),
    ])
    |> ignore
    for
      item_63658 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.12))),
            @bridge.value(-@bridge.number(@bridge.value(0.72))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.54))),
            @bridge.value(0.54),
          ]),
          @bridge.list([@bridge.value(0.72), @bridge.value(1.12)]),
        ]),
      ) {
      let group_63669 : @bridge.V = item_63658
      let v_start : @bridge.V = @equipment_support.required(group_63669, "0")
      let v_end : @bridge.V = @equipment_support.required(group_63669, "1")
      @bridge.invoke(v_arc.val, [
        v_foreground,
        @bridge.value("teal"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.119))),
        @bridge.value(0),
        @bridge.value(0.788),
        @bridge.value(0.146),
        v_start,
        @bridge.value(@bridge.number(v_end) - @bridge.number(v_start)),
        @bridge.value(0.026),
      ])
      |> ignore
    }
    let v_coolant_route : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(25))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_angle : @bridge.V = @bridge.add(
            @bridge.value(0.48),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_tau.val) -
                      @bridge.number(@bridge.value(0.96)),
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(24)),
            ),
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(0.714)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.135))),
            @bridge.value(
              @bridge.number(@bridge.value(0.714)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
          ])
        }),
      ],
    )
    let v_coolant : @bridge.V = @bridge.invoke(v_fluid_line.val, [
      @bridge.value("Cold plate liquid coolant circuit"),
      @bridge.value("blue"),
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.list([
              @bridge.value(0.48),
              @bridge.value(-@bridge.number(@bridge.value(0.135))),
              @bridge.value(0.96),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.48),
              @bridge.value(-@bridge.number(@bridge.value(0.135))),
              @bridge.value(0.86),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [v_coolant_route]),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.48))),
              @bridge.value(-@bridge.number(@bridge.value(0.135))),
              @bridge.value(0.86),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.48))),
              @bridge.value(-@bridge.number(@bridge.value(0.135))),
              @bridge.value(0.96),
            ]),
          ]),
        ]),
      ),
      @bridge.value(0.028),
    ])
    for
      item_64584 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0.48),
        ]),
      ) {
      let v_x : @bridge.V = item_64584
      let v_fitting : @bridge.V = @bridge.invoke(v_group.val, [
        v_chuck,
        @bridge.value("Liquid coolant fitting"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.135))),
        @bridge.value(0.891),
      ])
      @bridge.put(
        @equipment_support.required(v_fitting, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_arc.val, [
        v_fitting,
        @bridge.value("metal"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.029),
        @bridge.value(0.098),
        @bridge.value(0),
        v_tau.val,
        @bridge.value(0.015),
      ])
      |> ignore
    }
    let v_tracer_paint : @bridge.V = @bridge.object([
      (
        "lime",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshBasicMaterial",
          ),
          [@bridge.object([("color", @bridge.value(3328657))])],
        ),
      ),
      (
        "lavender",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshBasicMaterial",
          ),
          [@bridge.object([("color", @bridge.value(12159992))])],
        ),
      ),
      (
        "blue",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshBasicMaterial",
          ),
          [@bridge.object([("color", @bridge.value(5353197))])],
        ),
      ),
    ])
    let v_tracer : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_size : @bridge.V,
    ) => {
      let v_dot : @bridge.V = @bridge.invoke(v_mesh.val, [
        v_chuck,
        @bridge.value("dot"),
        @equipment_support.required(v_tracer_paint, @bridge.text(v_color)),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        v_size,
        v_size,
        v_size,
      ])
      @bridge.put(v_dot, "name", v_name) |> ignore
      return v_dot
    })
    let v_coolant_dots : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(14))]),
        @bridge.value(() => {
          @bridge.invoke(v_tracer, [
            @bridge.value("Liquid coolant tracer"),
            @bridge.value("blue"),
            @bridge.value(0.046),
          ])
        }),
      ],
    )
    let v_gas : @bridge.V = @bridge.call(v_zones, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_65258 : @bridge.V = arg_0
        let v_name : @bridge.V = @equipment_support.required(
          group_65258, "name",
        )
        let v_radius : @bridge.V = @equipment_support.required(
          group_65258, "radius",
        )
        let v_side : @bridge.V = @equipment_support.required(
          group_65258, "side",
        )
        let v_color : @bridge.V = @equipment_support.required(
          group_65258, "color",
        )
        let v_inlet : @bridge.V = @bridge.invoke(v_fluid_line.val, [
          @bridge.add(v_name, @bridge.value(" helium supply line")),
          v_color,
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.86)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.075))),
              @bridge.value(0.31),
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.56)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.075))),
              @bridge.value(0.25),
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.136)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.075))),
              v_radius,
            ]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.053))),
              v_radius,
            ]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.021))),
              v_radius,
            ]),
          ]),
          @bridge.value(0.016),
        ])
        let v_feed : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(6))]),
          @bridge.value(() => {
            @bridge.invoke(v_tracer, [
              @bridge.add(v_name, @bridge.value(" helium feed tracer")),
              v_color,
              @bridge.value(0.024),
            ])
          }),
        ])
        let v_surface : @bridge.V = @bridge.call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(14))]),
            @bridge.value(() => {
              @bridge.invoke(v_tracer, [
                @bridge.add(v_name, @bridge.value(" helium surface tracer")),
                v_color,
                @bridge.value(0.016),
              ])
            }),
          ],
        )
        return @bridge.object([
          ("inlet", v_inlet),
          ("feed", v_feed),
          ("surface", v_surface),
          ("radius", v_radius),
          ("side", v_side),
        ])
      }),
    ])
    let v_pins : @bridge.V = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Three etch lift pins"),
    ])
    let v_lift_ring : @bridge.V = @bridge.invoke(v_group.val, [
      v_pins,
      @bridge.value("Common lift ring"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.498))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_lift_ring,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.385),
      @bridge.value(0.038),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.142),
    ])
    |> ignore
    let v_lifter : @bridge.V = @bridge.invoke(v_group.val, [
      v_chuck,
      @bridge.value("Lift actuator body"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.631))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_lifter,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.066),
      @bridge.value(0.206),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.102),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_lifter,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.097))),
      @bridge.value(0),
      @bridge.value(0.4),
      @bridge.value(0.038),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v_disk.val, [
        v_pins,
        @bridge.value("metal"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.621))),
        @bridge.value(0),
        @bridge.value(0.108),
        @bridge.value(0.252),
      ]),
      "name",
      @bridge.value("Lift actuator rod"),
    )
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_66101 = true
      while true {
        if first_66101 {
          first_66101 = false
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
        let v_spoke : @bridge.V = @bridge.invoke(v_group.val, [
          v_lift_ring,
          @bridge.value("Drive spider spoke"),
        ])
        @bridge.put(
          @equipment_support.required(v_spoke, "rotation"),
          "y",
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          ),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_spoke,
          @bridge.value("metal"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.242),
          @bridge.value(0.082),
          @bridge.value(0.033),
          @bridge.value(0.46),
        ])
        |> ignore
      }
    }
    for item_66282 in @bridge.entries(v_pin_sites) {
      let group_66293 : @bridge.V = item_66282
      let v_x : @bridge.V = @equipment_support.required(group_66293, "0")
      let v_z : @bridge.V = @equipment_support.required(group_66293, "1")
      let v_pin : @bridge.V = @bridge.invoke(v_disk.val, [
        v_pins,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(
          @bridge.number(v_pin_top) - @bridge.number(@bridge.value(0.29)),
        ),
        v_z,
        @bridge.value(0.059),
        @bridge.value(0.58),
      ])
      @bridge.put(v_pin, "name", @bridge.value("ESC ceramic lift pin"))
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_pins,
        @bridge.value("metal"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.481))),
        v_z,
        @bridge.value(0.082),
        @bridge.value(0.042),
        @bridge.value("y"),
        @bridge.value("pin"),
      ])
      |> ignore
    }
    return @bridge.object([
      ("pinTop", v_pin_top),
      (
        "animate",
        @bridge.value((
          v_t : @bridge.V,
          v_gap : @bridge.V,
          v_inspecting : @bridge.V,
          v_running : @bridge.V,
          v_lift : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_pins, "position"),
            "y",
            v_lift,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_face.val, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.32)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_electrodes, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.19)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_support, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.092)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_cover, "position"),
            "y",
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.046))),
              @bridge.value(
                @bridge.number(@bridge.value(0.04)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_foreground,
            "visible",
            @bridge.value(!@bridge.truth(v_inspecting)),
          )
          |> ignore
          @bridge.call(v_coolant, "sectioned", [v_running]) |> ignore
          let v_clamped : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_running, () => {
              @bridge.value(@bridge.compare(v_t, @bridge.value(0.235), ">"))
            }),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.76), "<")),
          )
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(v_center, "material"),
              "emissive",
            ),
            "setHex",
            [
              if @bridge.truth(v_clamped) {
                @bridge.value(7356451)
              } else {
                @bridge.value(0)
              },
            ],
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(v_outer, "material"),
              "emissive",
            ),
            "setHex",
            [
              if @bridge.truth(v_clamped) {
                @bridge.value(7557157)
              } else {
                @bridge.value(0)
              },
            ],
          )
          |> ignore
          @bridge.call(v_gas, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_zone : @bridge.V) => {
              let group_66999 : @bridge.V = arg_0
              let v_inlet : @bridge.V = @equipment_support.required(
                group_66999, "inlet",
              )
              let v_feed : @bridge.V = @equipment_support.required(
                group_66999, "feed",
              )
              let v_surface : @bridge.V = @equipment_support.required(
                group_66999, "surface",
              )
              let v_radius : @bridge.V = @equipment_support.required(
                group_66999, "radius",
              )
              let v_side : @bridge.V = @equipment_support.required(
                group_66999, "side",
              )
              @bridge.call(v_inlet, "sectioned", [v_running]) |> ignore
              let v_supply : @bridge.V = @bridge.add(
                @bridge.value(0.29),
                @bridge.value(
                  @bridge.number(v_zone) * @bridge.number(@bridge.value(0.055)),
                ),
              )
              let v_requested : @bridge.V = @bridge.and_then(
                @bridge.and_then(v_clamped, () => {
                  @bridge.value(@bridge.compare(v_t, v_supply, ">"))
                }),
                () => {
                  @bridge.value(@bridge.compare(v_t, @bridge.value(0.7), "<"))
                },
              )
              let v_pressure : @bridge.V = if @bridge.truth(v_requested) {
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(
                        @equipment_support.required(v_inlet, "pipe"),
                        "userData",
                      ),
                      "conductance",
                    ),
                  ) *
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_t,
                      v_supply,
                      @bridge.add(v_supply, @bridge.value(0.07)),
                    ]),
                  ),
                )
              } else {
                @bridge.value(0)
              }
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_inlet, "pipe"),
                  "userData",
                ),
                "pressure",
                v_pressure,
              )
              |> ignore
              let v_active : @bridge.V = @bridge.and_then(v_requested, () => {
                @bridge.value(
                  @bridge.compare(v_pressure, @bridge.value(0.015), ">"),
                )
              })
              @bridge.call(v_feed, "forEach", [
                @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
                  @bridge.put(v_dot, "visible", v_active) |> ignore
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                    @bridge.call(
                      @equipment_support.required(v_dot, "position"),
                      "set",
                      [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
                    )
                    |> ignore
                    return @bridge.missing
                  }
                  let v_progress : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_t) *
                              @bridge.number(@bridge.value(3)),
                            ),
                          ) *
                          @bridge.number(
                            @equipment_support.required(
                              @equipment_support.required(
                                @equipment_support.required(v_inlet, "pipe"),
                                "userData",
                              ),
                              "conductance",
                            ),
                          ),
                        ),
                        @bridge.value(
                          @bridge.number(v_i) /
                          @bridge.number(
                            @equipment_support.required(v_feed, "length"),
                          ),
                        ),
                      ),
                    ) %
                    @bridge.number(@bridge.value(1)),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_progress, @bridge.value(0.72), "<"),
                      ),
                    ) {
                    @equipment_shapes.dispatch_get_point_at(
                      @equipment_support.required(v_inlet, "path"),
                      "getPointAt",
                      [
                        @bridge.value(
                          @bridge.number(v_progress) /
                          @bridge.number(@bridge.value(0.72)),
                        ),
                        @equipment_support.required(v_dot, "position"),
                      ],
                    )
                    |> ignore
                  } else {
                    @bridge.call(
                      @equipment_support.required(v_dot, "position"),
                      "set",
                      [
                        @bridge.value(0),
                        @bridge.call(
                          @equipment_support.required(
                            @equipment_support.required(bindings, "Rend"),
                            "MathUtils",
                          ),
                          "lerp",
                          [
                            @bridge.value(-@bridge.number(@bridge.value(0.021))),
                            @bridge.value(0.14),
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(v_progress) -
                                  @bridge.number(@bridge.value(0.72)),
                                ),
                              ) /
                              @bridge.number(@bridge.value(0.28)),
                            ),
                          ],
                        ),
                        v_radius,
                      ],
                    )
                    |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.call(v_surface, "forEach", [
                @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
                  @bridge.put(v_dot, "visible", v_active) |> ignore
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                    @bridge.call(
                      @equipment_support.required(v_dot, "position"),
                      "set",
                      [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
                    )
                    |> ignore
                    return @bridge.missing
                  }
                  let v_angle : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_side) *
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.add(
                                @bridge.value(
                                  @bridge.number(v_t) *
                                  @bridge.number(@bridge.value(1.45)),
                                ),
                                @bridge.value(
                                  @bridge.number(v_i) /
                                  @bridge.number(
                                    @equipment_support.required(
                                      v_surface, "length",
                                    ),
                                  ),
                                ),
                              ),
                            ) %
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ) *
                    @bridge.number(v_tau.val),
                  )
                  @bridge.call(
                    @equipment_support.required(v_dot, "position"),
                    "set",
                    [
                      @bridge.value(
                        @bridge.number(v_radius) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                        ),
                      ),
                      @bridge.value(0.142),
                      @bridge.value(
                        @bridge.number(v_radius) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                        ),
                      ),
                    ],
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_coolant_dots, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
              @bridge.put(
                v_dot,
                "visible",
                @bridge.and_then(
                  @bridge.and_then(v_running, () => {
                    @bridge.value(
                      @bridge.compare(v_t, @bridge.value(0.06), ">"),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_t, @bridge.value(0.92), "<"),
                    )
                  },
                ),
              )
              |> ignore
              if @bridge.truth(@equipment_support.required(v_dot, "visible")) {
                @equipment_shapes.dispatch_get_point_at(
                  @equipment_support.required(v_coolant, "path"),
                  "getPointAt",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_t) *
                            @bridge.number(@bridge.value(1.65)),
                          ),
                          @bridge.value(
                            @bridge.number(v_i) /
                            @bridge.number(
                              @equipment_support.required(
                                v_coolant_dots, "length",
                              ),
                            ),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
                    ),
                    @equipment_support.required(v_dot, "position"),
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
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_make_etch.val = @bridge.value(() => {
    let v_root : @bridge.V = @bridge.invoke(v_group.val, [
      @bridge.null_value,
      @bridge.value("ET-04 · Plasma etch"),
    ])
    let v_x : @bridge.V = @bridge.value(0.38)
    let v_shell : @bridge.V = @bridge.invoke(v_etch_cover.val, [v_root, v_x])
    @bridge.invoke(v_base.val, [v_root, @bridge.value(7.4), @bridge.value(4.64)])
    |> ignore
    let v_chamber : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Symmetric chamber"),
      v_x,
    ])
    let v_vessel : @bridge.V = @bridge.invoke(v_group.val, [
      v_chamber,
      @bridge.value("Sectioned etch chamber vessel"),
    ])
    @bridge.invoke(v_arc.val, [
      v_vessel,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.68),
      @bridge.value(0),
      @bridge.value(0.88),
      @bridge.value(0.45),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.635),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_vessel,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.95),
      @bridge.value(0),
      @bridge.value(0.88),
      @bridge.value(0.2),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.68),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_vessel,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(1.47),
      @bridge.value(0),
      @bridge.value(1.39),
      @bridge.value(1.02),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.53)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.78)),
      ),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_vessel,
      @bridge.value(0),
      @bridge.value(1.02),
      @bridge.value(0),
      @bridge.value(3.08),
      @bridge.value("y"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    let v_view_port : @bridge.V = @bridge.invoke(v_group.val, [
      v_vessel,
      @bridge.value("Kiyo optical emission viewport"),
      @bridge.value(1.46),
      @bridge.value(1.84),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_view_port, "rotation"),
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
    @bridge.invoke(v_arc.val, [
      v_view_port,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.006),
      @bridge.value(0),
      @bridge.value(0.087),
      @bridge.value(0.19),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.051),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_view_port,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(0.107),
      @bridge.value(0),
      @bridge.value(0.084),
      @bridge.value(0.014),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.032),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v_disk.val, [
        v_view_port,
        @bridge.value("glass"),
        @bridge.value(0),
        @bridge.value(0.094),
        @bridge.value(0),
        @bridge.value(0.171),
        @bridge.value(0.02),
      ]),
      "name",
      @bridge.value("Quartz viewport window"),
    )
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_view_port,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.158),
      @bridge.value(0),
      @bridge.value(0.059),
      @bridge.value(0.09),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.038),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_view_port,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.218),
      @bridge.value(0),
      @bridge.value(0.092),
      @bridge.value(0.086),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_view_port,
      @bridge.value("lavender"),
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0.256), @bridge.value(0)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.08))),
          @bridge.value(0.34),
          @bridge.value(0.05),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.31))),
          @bridge.value(0.37),
          @bridge.value(0.16),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
          @bridge.value(0.68),
          @bridge.value(0.22),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          @bridge.value(0.82),
          @bridge.value(0.57),
        ]),
      ]),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v_box.val, [
        v_view_port,
        @bridge.value("frame"),
        @bridge.value(-@bridge.number(@bridge.value(0.69))),
        @bridge.value(0.84),
        @bridge.value(0.64),
        @bridge.value(0.21),
        @bridge.value(0.235),
        @bridge.value(0.16),
      ]),
      "name",
      @bridge.value("Optical emission receiver"),
    )
    |> ignore
    for
      item_69421 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.37))),
          @bridge.value(1.37),
        ]),
      ) {
      let v_u : @bridge.V = item_69421
      @bridge.invoke(v_box.val, [
        v_vessel,
        @bridge.value("edge"),
        v_u,
        @bridge.value(2.2),
        @bridge.value(-@bridge.number(@bridge.value(1.05))),
        @bridge.value(0.14),
        @bridge.value(2.36),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(v_mounts.val, [
        v_vessel,
        @bridge.list([v_u]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.17))),
          @bridge.value(-@bridge.number(@bridge.value(0.93))),
        ]),
        @bridge.value(1.06),
      ])
      |> ignore
    }
    for
      item_69562 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.138))),
          @bridge.value(1.138),
        ]),
      ) {
      let v_z : @bridge.V = item_69562
      let v_handle : @bridge.V = @bridge.invoke(v_group.val, [
        v_vessel,
        @bridge.value("Chamber deck lifting handle"),
        @bridge.value(0),
        @bridge.value(1.075),
        v_z,
      ])
      for
        item_69678 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.358))),
            @bridge.value(0.358),
          ]),
        ) {
        let v_ox : @bridge.V = item_69678
        @bridge.invoke(v_box.val, [
          v_handle,
          @bridge.value("metal"),
          v_ox,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.151),
          @bridge.value(0.053),
          @bridge.value(0.198),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_handle,
          @bridge.value("rubber"),
          v_ox,
          @bridge.value(0.145),
          @bridge.value(0),
          @bridge.value(0.078),
          @bridge.value(0.246),
          @bridge.value(0.106),
        ])
        |> ignore
        @bridge.invoke(v_mounts.val, [
          v_handle,
          @bridge.list([v_ox]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.073))),
            @bridge.value(0.073),
          ]),
          @bridge.value(0.035),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_handle,
        @bridge.value("rubber"),
        @bridge.value(0),
        @bridge.value(0.267),
        @bridge.value(0),
        @bridge.value(0.791),
        @bridge.value(0.074),
        @bridge.value(0.12),
      ])
      |> ignore
    }
    let v_electrode : @bridge.V = @bridge.invoke(v_group.val, [
      v_chamber,
      @bridge.value("Inductive source lid"),
      @bridge.value(0),
      @bridge.value(2.32),
      @bridge.value(0),
    ])
    let v_rf : @bridge.V = @bridge.invoke(v_etch_rf_source.val, [v_electrode])
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(1.22))),
      @bridge.value(2.75),
      @bridge.value(-@bridge.number(@bridge.value(1.63))),
      @bridge.value(0.97),
      @bridge.value(0.84),
      @bridge.value(0.68),
      @bridge.value("lavender"),
    ])
    |> ignore
    let v_chuck : @bridge.V = @bridge.invoke(v_group.val, [
      v_chamber,
      @bridge.value("Electrostatic chuck"),
      @bridge.value(0),
      @bridge.value(1.16),
      @bridge.value(0),
    ])
    let v_esc : @bridge.V = @bridge.invoke(v_etch_chuck.val, [v_chuck])
    let v_ring : @bridge.V = @bridge.invoke(v_group.val, [
      v_chamber,
      @bridge.value("Replaceable edge ring"),
      @bridge.value(0),
      @bridge.value(1.306),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_ring,
      @bridge.value("olive"),
      @bridge.value(0),
      @bridge.value(0.011),
      @bridge.value(0),
      @bridge.value(0.641),
      @bridge.value(0.077),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.204),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_ring,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.052))),
      @bridge.value(0),
      @bridge.value(0.681),
      @bridge.value(0.06),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.164),
    ])
    |> ignore
    let v_notch : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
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
            @bridge.value(0.63),
            @bridge.add(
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
              @bridge.value(0.048),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(3)) *
                      @bridge.number(
                        @equipment_support.required(
                          @bridge.global("Math"),
                          "PI",
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.048)),
            ),
          ],
        ),
        "lineTo",
        [@bridge.value(0), @bridge.value(-@bridge.number(@bridge.value(0.613)))],
      ),
      "closePath",
      [],
    )
    let v_etch_wafer : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Etch transfer wafer"),
      @bridge.value(0.38),
      @bridge.value(1.335),
      @bridge.value(0),
    ])
    let v_wafer_body : @bridge.V = @bridge.invoke(v_horizontal_plate.val, [
      v_etch_wafer,
      @bridge.value(""),
      @bridge.value("wafer"),
      v_notch,
      @bridge.value(-@bridge.number(@bridge.value(0.022))),
      @bridge.value(0.044),
      @bridge.value(42),
    ])
    let v_pattern : @bridge.V = @bridge.invoke(v_group.val, [
      v_etch_wafer,
      @bridge.value("Pattern-transfer witness on wafer"),
      @bridge.value(0),
      @bridge.value(0.023),
      @bridge.value(0.32),
    ])
    let v_unmasked : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(3)))
      let mut first_70749 = true
      while true {
        if first_70749 {
          first_70749 = false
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
        let v_masked : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.value(
              @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0),
          ),
        )
        let v_surface : @bridge.V = @bridge.invoke(v_box.val, [
          v_pattern,
          if @bridge.truth(v_masked) {
            @bridge.value("orange")
          } else {
            @bridge.value("teal")
          },
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.107)),
          ),
          @bridge.value(0.021),
          @bridge.value(0),
          @bridge.value(0.1),
          @bridge.value(0.042),
          @bridge.value(0.235),
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_masked))) {
          @bridge.put(
            v_surface,
            "name",
            @bridge.value("Etch exposed film segment"),
          )
          |> ignore
          @bridge.call(v_unmasked, "push", [v_surface]) |> ignore
        } else {
          @bridge.put(
            v_surface,
            "name",
            @bridge.value("Etch protected film segment"),
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_pattern,
            @bridge.value("lavender"),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.107)),
            ),
            @bridge.value(0.049),
            @bridge.value(0),
            @bridge.value(0.1),
            @bridge.value(0.015),
            @bridge.value(0.235),
          ])
          |> ignore
        }
      }
    }
    let v_depth_map : @bridge.V = @bridge.invoke(v_group.val, [
      v_etch_wafer,
      @bridge.value("Etch coupon profile"),
      @bridge.value(0),
      @bridge.value(0.023),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_depth_map, "userData"),
      "edgeBias",
      @bridge.value(0.018),
    )
    |> ignore
    let v_profile_coupons : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
        ]),
        @bridge.list([
          @bridge.value(0.42),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_71311 : @bridge.V = arg_0
          let v_cx : @bridge.V = @equipment_support.required(group_71311, "0")
          let v_cz : @bridge.V = @equipment_support.required(group_71311, "1")
          let v_support : @bridge.V = @bridge.invoke(v_box.val, [
            v_depth_map,
            @bridge.value("lavender"),
            v_cx,
            @bridge.value(0.021),
            v_cz,
            @bridge.value(0.102),
            @bridge.value(0.042),
            @bridge.value(0.086),
          ])
          let v_trench : @bridge.V = @bridge.invoke(v_box.val, [
            v_depth_map,
            @bridge.value("teal"),
            @bridge.add(v_cx, @bridge.value(0.067)),
            @bridge.value(0.021),
            v_cz,
            @bridge.value(0.03),
            @bridge.value(0.042),
            @bridge.value(0.086),
          ])
          @bridge.put(
            v_support,
            "name",
            @bridge.add(@bridge.value("Etch coupon protected "), v_i),
          )
          |> ignore
          @bridge.put(
            v_trench,
            "name",
            @bridge.add(@bridge.value("Etch coupon exposed "), v_i),
          )
          |> ignore
          return v_trench
        }),
      ],
    )
    let v_section_wafer : @bridge.V = @bridge.call(
      @equipment_support.required(v_paint.val, "wafer"),
      "clone",
      [],
    )
    @bridge.put(v_section_wafer, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_section_wafer, "opacity", @bridge.value(0.29)) |> ignore
    @bridge.put(v_section_wafer, "depthWrite", @bridge.value(false)) |> ignore
    let v_glow_material : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [
        @bridge.object([
          ("color", @bridge.value(13792255)),
          ("opacity", @bridge.value(0.21)),
          ("transparent", @bridge.value(true)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    )
    let v_plasma : @bridge.V = @bridge.invoke(v_disk.val, [
      v_chamber,
      v_glow_material,
      @bridge.value(0),
      @bridge.value(1.84),
      @bridge.value(0),
      @bridge.value(2.17),
      @bridge.value(0.22),
    ])
    @bridge.put(v_plasma, "name", @bridge.value("Etch plasma below window"))
    |> ignore
    let v_particles : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(16))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          let v_a : @bridge.V = @bridge.value(
            @bridge.number(v_index) * @bridge.number(@bridge.value(2.39996)),
          )
          let v_r : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sqrt", [
                @bridge.value(
                  @bridge.number(v_index) / @bridge.number(@bridge.value(16)),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.67)),
          )
          return @bridge.invoke(v_mesh.val, [
            v_chamber,
            @bridge.value("dot"),
            @bridge.value("purple"),
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
            @bridge.value(1.76),
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
            @bridge.value(0.038),
            @bridge.value(0.11),
            @bridge.value(0.038),
          ])
        }),
      ],
    )
    let v_shutter : @bridge.V = @bridge.invoke(v_transfer_gate.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(1.24))),
      @bridge.value(1.26),
      @bridge.value(0),
    ])
    @bridge.put(v_shutter, "name", @bridge.value("Etch isolation valve blade"))
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shutter, "parent"),
      "name",
      @bridge.value("Etch wafer transfer slit"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_shutter, "parent"),
        "scale",
      ),
      "z",
      @bridge.value(1.48),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(2.32))),
      @bridge.value(0.91),
      @bridge.value(0),
      @bridge.value(1.62),
      @bridge.value(0.59),
      @bridge.value(1.34),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("rail"),
      @bridge.value(-@bridge.number(@bridge.value(2.32))),
      @bridge.value(1.21),
      @bridge.value(0),
      @bridge.value(1.59),
      @bridge.value(0.09),
      @bridge.value(1.37),
    ])
    |> ignore
    let v_fork : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Etch load fork"),
      @bridge.value(-@bridge.number(@bridge.value(2.77))),
      @bridge.value(1.414),
      @bridge.value(0),
    ])
    for
      item_72560 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.17))),
            @bridge.value(0.17),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_72571 : @bridge.V = item_72560
      let v_side : @bridge.V = @equipment_support.required(group_72571, "0")
      let v_z : @bridge.V = @equipment_support.required(group_72571, "1")
      @bridge.invoke(v_box.val, [
        v_fork,
        @bridge.value("metal"),
        @bridge.value(0.52),
        @bridge.value(0),
        v_z,
        @bridge.value(1.24),
        @bridge.value(0.046),
        @bridge.value(0.091),
      ])
      |> ignore
      for
        item_72664 in @bridge.entries(
          @bridge.call(
            @bridge.list([@bridge.value(0.43), @bridge.value(0.91)]),
            "entries",
            [],
          ),
        ) {
        let group_72675 : @bridge.V = item_72664
        let v_index : @bridge.V = @equipment_support.required(group_72675, "0")
        let v_tip : @bridge.V = @equipment_support.required(group_72675, "1")
        @bridge.put(
          @bridge.invoke(v_disk.val, [
            v_fork,
            @bridge.value("ceramic"),
            v_tip,
            @bridge.value(0.029),
            v_z,
            @bridge.value(0.07),
            @bridge.value(0.012),
          ]),
          "name",
          @bridge.add(
            @bridge.value("Etch fork contact pad "),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(2)),
              ),
              v_index,
            ),
          ),
        )
        |> ignore
      }
    }
    @bridge.invoke(v_mounts.val, [
      v_root,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(3.03))),
        @bridge.value(-@bridge.number(@bridge.value(1.6))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.59))),
        @bridge.value(0.59),
      ]),
      @bridge.value(1.29),
    ])
    |> ignore
    let v_exhaust : @bridge.V = @bridge.invoke(v_etch_exhaust.val, [v_root])
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(2.71),
      @bridge.value(1.19),
      @bridge.value(-@bridge.number(@bridge.value(1.45))),
      @bridge.value(0.78),
      @bridge.value(1.31),
      @bridge.value(0.78),
      @bridge.value("blue"),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_root,
      @bridge.value("orange"),
      @bridge.list([
        @bridge.list([
          @bridge.value(2.57),
          @bridge.value(1.36),
          @bridge.value(-@bridge.number(@bridge.value(1.15))),
        ]),
        @bridge.list([
          @bridge.value(2.43),
          @bridge.value(1.43),
          @bridge.value(-@bridge.number(@bridge.value(1.03))),
        ]),
        @bridge.list([
          @bridge.value(1.85),
          @bridge.value(1.02),
          @bridge.value(-@bridge.number(@bridge.value(0.89))),
        ]),
        @bridge.list([
          @bridge.value(1.51),
          @bridge.value(1.02),
          @bridge.value(-@bridge.number(@bridge.value(0.56))),
        ]),
      ]),
    ])
    |> ignore
    let v_slot_count : @bridge.V = @bridge.value(24)
    let v_slot_width : @bridge.V = @bridge.value(0.128)
    let v_ring_section : @bridge.V = @bridge.invoke(v_circular_profile.val, [
      @bridge.value(1.32),
    ])
    @bridge.invoke(v_bore.val, [
      v_ring_section,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.94),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_73270 = true
      while true {
        if first_73270 {
          first_73270 = false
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
            @bridge.value(@bridge.compare(v_i, v_slot_count, "<")),
          ) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
          ) /
          @bridge.number(v_slot_count),
        )
        let v_half : @bridge.V = @bridge.value(
          @bridge.number(v_slot_width) / @bridge.number(@bridge.value(2)),
        )
        let v_slot : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Path",
          ),
          [],
        )
        @bridge.call(v_slot, "moveTo", [
          @bridge.value(
            @bridge.number(@bridge.value(1.254)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [
                @bridge.add(v_angle, v_half),
              ]),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(1.254)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.add(v_angle, v_half),
              ]),
            ),
          ),
        ])
        |> ignore
        {
          let mut v_segment : @bridge.V = @bridge.value(1)
          let mut first_73498 = true
          while true {
            if first_73498 {
              first_73498 = false
            } else {
              ({
                let prior = v_segment
                ({
                  v_segment = @bridge.add(v_segment, @bridge.value(1))
                  v_segment
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_segment, @bridge.value(4), "<="),
                ),
              ) {
              break
            }
            let v_a : @bridge.V = @bridge.value(
              @bridge.number(@bridge.add(v_angle, v_half)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_slot_width) * @bridge.number(v_segment),
                    ),
                  ) /
                  @bridge.number(@bridge.value(4)),
                ),
              ),
            )
            @bridge.call(v_slot, "lineTo", [
              @bridge.value(
                @bridge.number(@bridge.value(1.254)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(1.254)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              ),
            ])
            |> ignore
          }
        }
        {
          let mut v_segment : @bridge.V = @bridge.value(0)
          let mut first_73674 = true
          while true {
            if first_73674 {
              first_73674 = false
            } else {
              ({
                let prior = v_segment
                ({
                  v_segment = @bridge.add(v_segment, @bridge.value(1))
                  v_segment
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_segment, @bridge.value(4), "<="),
                ),
              ) {
              break
            }
            let v_a : @bridge.V = @bridge.add(
              @bridge.value(@bridge.number(v_angle) - @bridge.number(v_half)),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_slot_width) * @bridge.number(v_segment),
                  ),
                ) /
                @bridge.number(@bridge.value(4)),
              ),
            )
            @bridge.call(v_slot, "lineTo", [
              @bridge.value(
                @bridge.number(@bridge.value(1.008)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(1.008)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(v_slot, "closePath", []) |> ignore
        @bridge.call(
          @equipment_support.required(v_ring_section, "holes"),
          "push",
          [v_slot],
        )
        |> ignore
      }
    }
    let v_ring_geometry : @bridge.V = @bridge.invoke(v_extrude.val, [
      v_ring_section,
      @bridge.value(0.055),
      @bridge.value(36),
    ])
    let v_fixed_ring : @bridge.V = @bridge.invoke(v_exhaust_ring.val, [
      v_chamber,
      @bridge.value("metal"),
      @bridge.value(1.175),
      v_ring_geometry,
    ])
    @bridge.put(v_fixed_ring, "name", @bridge.value("Fixed confinement ring"))
    |> ignore
    let v_control_ring : @bridge.V = @bridge.invoke(v_exhaust_ring.val, [
      v_chamber,
      @bridge.value("brass"),
      @bridge.value(1.102),
      v_ring_geometry,
    ])
    @bridge.put(
      v_control_ring,
      "name",
      @bridge.value("Indexed pressure control ring"),
    )
    |> ignore
    let v_actuator : @bridge.V = @bridge.invoke(v_group.val, [
      v_chamber,
      @bridge.value("Pressure ring motor"),
      @bridge.value(1.18),
      @bridge.value(1.39),
      @bridge.value(0.64),
    ])
    @bridge.invoke(v_disk.val, [
      v_actuator,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.244),
      @bridge.value(0.25),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_actuator,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(0.142),
      @bridge.value(0),
      @bridge.value(0.216),
      @bridge.value(0.055),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_actuator,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.154))),
      @bridge.value(0),
      @bridge.value(0.086),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_actuator,
      @bridge.value("orange"),
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0.15), @bridge.value(0)]),
        @bridge.list([
          @bridge.value(0.09),
          @bridge.value(0.19),
          @bridge.value(0.06),
        ]),
        @bridge.list([
          @bridge.value(0.23),
          @bridge.value(0.14),
          @bridge.value(0.16),
        ]),
        @bridge.list([
          @bridge.value(0.33),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
          @bridge.value(0.17),
        ]),
      ]),
      @bridge.value(0.025),
    ])
    |> ignore
    let v_exhaust_witnesses : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(6))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_dot : @bridge.V = @bridge.invoke(v_mesh.val, [
            v_chamber,
            @bridge.value("dot"),
            @bridge.value("blue"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.042),
            @bridge.value(0.042),
            @bridge.value(0.042),
          ])
          @bridge.put(
            v_dot,
            "name",
            @bridge.value("Confinement exhaust tracer"),
          )
          |> ignore
          return @bridge.object([
            ("dot", v_dot),
            (
              "angle",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.add(v_i, @bridge.value(15))) *
                    @bridge.number(v_tau.val),
                  ),
                ) /
                @bridge.number(v_slot_count),
              ),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      (
        "assemblies",
        @bridge.list([
          @bridge.invoke(v_focus.val, [
            @bridge.value("狭缝阀与传片臂"),
            @bridge.value(
              "阀片抬起后托叉进腔，顶针接住晶圆。托叉退出后，顶针把晶圆落到吸盘。",
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.85))),
            @bridge.value(1.43),
            @bridge.value(0.06),
          ]),
          {
            let object_74888 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_74888,
              @bridge.invoke(v_focus.val, [
                @bridge.value("双区感应线圈与射频匹配"),
                @bridge.value(
                  "内外线圈各有两条交错绕组。电机改变真空电容的电极重叠量，介质窗下方显示等离子体。",
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.43))),
                @bridge.value(2.44),
                @bridge.value(0.04),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_74888,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(0.63))),
                @bridge.value(2.61),
                @bridge.value(5.95),
              ]),
            )
            |> ignore
            object_74888
          },
          {
            let object_75035 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_75035,
              @bridge.invoke(v_focus.val, [
                @bridge.value("静电吸盘与背氦冷却"),
                @bridge.value(
                  "顶针落下后吸盘夹持晶圆。绿色和紫色显示晶圆背面的两路氦气，蓝色显示底座液冷。",
                ),
                @bridge.value(0.38),
                @bridge.value(1.34),
                @bridge.value(0.16),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_75035,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(1.32),
                @bridge.value(1.69),
                @bridge.value(3.61),
              ]),
            )
            |> ignore
            object_75035
          },
          {
            let object_75177 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_75177,
              @bridge.invoke(v_focus.val, [
                @bridge.value("蝶阀与涡轮分子泵"),
                @bridge.value(
                  "步进电机经夹紧联轴器带动阀片，双轴封保持真空。阀片打开后，排气经过泵的动叶和静叶。",
                ),
                @bridge.value(2.36),
                @bridge.value(1.22),
                @bridge.value(-@bridge.number(@bridge.value(0.33))),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_75177,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(1.34),
                @bridge.value(0.93),
                @bridge.value(3.4),
              ]),
            )
            |> ignore
            object_75177
          },
          @bridge.invoke(v_focus.val, [
            @bridge.value("限域环与排气槽"),
            @bridge.value(
              "外侧电机转动下环。两层槽孔对齐时气体可向下排出，错开后通道逐渐收窄。",
            ),
            @bridge.value(0.38),
            @bridge.value(1.22),
            @bridge.value(0.5),
          ]),
          {
            let object_75401 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_75401,
              @bridge.invoke(v_focus.val, [
                @bridge.value("刻蚀与整段排气"),
                @bridge.value(
                  "排气建立后点亮等离子体。露出的材料逐渐移除，绿色尾气经限域环和蝶阀进入泵。",
                ),
                @bridge.value(1.46),
                @bridge.value(1.5),
                @bridge.value(0.17),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_75401,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(0.77),
                @bridge.value(2.91),
                @bridge.value(6.2),
              ]),
            )
            |> ignore
            object_75401
          },
          {
            let object_75537 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_75537,
              @bridge.invoke(v_focus.val, [
                @bridge.value("同片上料、刻蚀与退料"),
                @bridge.value(
                  "同一片试片由托叉交给顶针，落座后闭阀刻蚀。等离子体停止后重新开阀，取回保留刻蚀轮廓的试片。",
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.24))),
                @bridge.value(1.52),
                @bridge.value(0.24),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_75537,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(0.74),
                @bridge.value(3.33),
                @bridge.value(6.3),
              ]),
            )
            |> ignore
            object_75537
          },
        ]),
      ),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          let v_t : @bridge.V = @bridge.invoke(v_live.val, [v_mode, v_phase])
          let v_gap : @bridge.V = @bridge.invoke(v_apart.val, [v_mode, v_phase])
          let v_transport_cycle : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(6))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_whole_cycle : @bridge.V = @bridge.and_then(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_index, @bridge.value(5))),
              () => v_transport_cycle,
            ),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_processing : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_whole_cycle, () => {
              @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
            }),
            () => {
              @bridge.alternative(
                @bridge.value(!@bridge.truth(v_transport_cycle)),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_t, @bridge.value(0.28), ">="),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_t, @bridge.value(0.78), "<"),
                      )
                    },
                  )
                },
              )
            },
          )
          let v_process_phase : @bridge.V = if @bridge.truth(v_transport_cycle) {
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
                      @bridge.number(v_t) - @bridge.number(@bridge.value(0.28)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(0.5)),
                ),
                @bridge.value(0),
                @bridge.value(1),
              ],
            )
          } else {
            v_t
          }
          let v_transferring : @bridge.V = @bridge.alternative(
            @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            () => v_transport_cycle,
          )
          let v_transfer_phase : @bridge.V = if @bridge.truth(v_transport_cycle) {
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_t) / @bridge.number(@bridge.value(0.28)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ) /
                @bridge.number(@bridge.value(0.22)),
              ),
            ])
          } else {
            v_t
          }
          @bridge.put(
            @equipment_support.required(v_shutter, "position"),
            "y",
            if @bridge.truth(v_transferring) {
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(0.63)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_step.val, [
                          v_transfer_phase,
                          @bridge.value(0.04),
                          @bridge.value(0.18),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step.val, [
                          v_transfer_phase,
                          @bridge.value(0.91),
                          @bridge.value(1),
                        ]),
                      ),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.78)) * @bridge.number(v_gap),
                ),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_fork, "position"),
            "x",
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(2.77))),
              if @bridge.truth(v_transferring) {
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2.5)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.invoke(v_step.val, [
                              v_transfer_phase,
                              @bridge.value(0.23),
                              @bridge.value(0.44),
                            ]),
                          ) -
                          @bridge.number(
                            @bridge.invoke(v_step.val, [
                              v_transfer_phase,
                              @bridge.value(0.59),
                              @bridge.value(0.78),
                            ]),
                          ),
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.54)) *
                      @bridge.number(v_gap),
                    ),
                  ),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          let v_inspecting_chuck : @bridge.V = @bridge.value(
            @bridge.equal(v_index, @bridge.value(2)),
          )
          let v_chuck_running : @bridge.V = @bridge.and_then(
            v_inspecting_chuck,
            () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
          )
          let v_ring_clearance : @bridge.V = if @bridge.truth(
              v_inspecting_chuck,
            ) {
            @bridge.invoke(v_step.val, [
              v_gap,
              @bridge.value(0.64),
              @bridge.value(1),
            ])
          } else {
            @bridge.value(0)
          }
          let v_pin_lift : @bridge.V = if @bridge.truth(v_transferring) {
            @bridge.value(
              @bridge.number(@bridge.value(0.19)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_transfer_phase,
                      @bridge.value(0.45),
                      @bridge.value(0.57),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_transfer_phase,
                      @bridge.value(0.8),
                      @bridge.value(0.9),
                    ]),
                  ),
                ),
              ),
            )
          } else if @bridge.truth(v_chuck_running) {
            @bridge.value(
              @bridge.number(@bridge.value(0.157)) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.invoke(v_step.val, [
                        v_t,
                        @bridge.value(0.035),
                        @bridge.value(0.2),
                      ]),
                    ),
                  ),
                  @bridge.invoke(v_step.val, [
                    v_t,
                    @bridge.value(0.82),
                    @bridge.value(0.94),
                  ]),
                ),
              ),
            )
          } else {
            @bridge.value(0)
          }
          @bridge.call(v_esc, "animate", [
            v_t,
            if @bridge.truth(v_inspecting_chuck) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_inspecting_chuck,
            v_chuck_running,
            v_pin_lift,
          ])
          |> ignore
          let v_on_fork : @bridge.V = @bridge.and_then(v_transferring, () => {
            @bridge.value(
              @bridge.compare(v_transfer_phase, @bridge.value(0.57), "<"),
            )
          })
          let v_fork_wafer_y : @bridge.V = @bridge.add(
            @equipment_support.required(
              @equipment_support.required(v_fork, "position"),
              "y",
            ),
            @bridge.value(0.057),
          )
          let v_pin_wafer_y : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(1.335),
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_chuck, "position"),
                      "y",
                    ),
                    @equipment_support.required(v_esc, "pinTop"),
                  ),
                  @bridge.value(0.022),
                ),
                v_pin_lift,
              ),
            ],
          )
          @bridge.call(
            @equipment_support.required(v_etch_wafer, "position"),
            "set",
            [
              if @bridge.truth(v_on_fork) {
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_fork, "position"),
                    "x",
                  ),
                  @bridge.value(0.65),
                )
              } else {
                @bridge.value(0.38)
              },
              if @bridge.truth(v_on_fork) {
                v_fork_wafer_y
              } else {
                @bridge.add(
                  v_pin_wafer_y,
                  if @bridge.truth(v_inspecting_chuck) {
                    @bridge.value(
                      @bridge.number(@bridge.value(0.71)) *
                      @bridge.number(v_gap),
                    )
                  } else {
                    @bridge.value(0)
                  },
                )
              },
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.12))),
                ) *
                @bridge.number(v_ring_clearance),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            v_wafer_body,
            "material",
            if @bridge.truth(v_chuck_running) {
              v_section_wafer
            } else {
              @equipment_support.required(v_paint.val, "wafer")
            },
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_electrode, "position"),
            "y",
            @bridge.add(
              @bridge.value(2.32),
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
                    () => v_whole_cycle,
                  ),
                ) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.46)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.put(
            v_electrode,
            "visible",
            @bridge.value(!@bridge.truth(v_inspecting_chuck)),
          )
          |> ignore
          @bridge.put(
            v_vessel,
            "visible",
            @bridge.value(!@bridge.truth(v_inspecting_chuck)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_ring, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.32))),
              ) *
              @bridge.number(v_ring_clearance),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_ring, "position"),
            "y",
            @bridge.add(
              @bridge.value(1.306),
              if @bridge.truth(v_inspecting_chuck) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.46)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.invoke(v_exhaust, [
            v_process_phase,
            @bridge.alternative(v_processing, () => {
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
                () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
              )
            }),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_whole_cycle,
          ])
          |> ignore
          let v_inspecting_ring : @bridge.V = @bridge.value(
            @bridge.equal(v_index, @bridge.value(4)),
          )
          @bridge.put(
            v_fixed_ring,
            "visible",
            @bridge.put(
              v_control_ring,
              "visible",
              @bridge.put(
                v_actuator,
                "visible",
                @bridge.value(!@bridge.truth(v_inspecting_chuck)),
              ),
            ),
          )
          |> ignore
          let v_offset : @bridge.V = if @bridge.truth(v_inspecting_ring) {
            @bridge.value(
              @bridge.number(v_slot_width) *
              @bridge.number(@bridge.invoke(v_wave.val, [v_t])),
            )
          } else {
            @bridge.value(0)
          }
          @bridge.put(
            @equipment_support.required(v_fixed_ring, "position"),
            "y",
            @bridge.add(
              @bridge.value(1.175),
              if @bridge.truth(v_inspecting_ring) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.45)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_control_ring, "rotation"),
            "y",
            v_offset,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_actuator, "position"),
            "y",
            @bridge.add(
              @bridge.value(1.39),
              if @bridge.truth(v_inspecting_ring) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.42)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.call(v_exhaust_witnesses, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_78124 : @bridge.V = arg_0
              let v_dot : @bridge.V = @equipment_support.required(
                group_78124, "dot",
              )
              let v_angle : @bridge.V = @equipment_support.required(
                group_78124, "angle",
              )
              @bridge.put(
                v_dot,
                "visible",
                @bridge.and_then(
                  @bridge.and_then(v_inspecting_ring, () => {
                    @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(v_slot_width) -
                          @bridge.number(v_offset),
                        ),
                        @bridge.value(0.015),
                        ">",
                      ),
                    )
                  },
                ),
              )
              |> ignore
              let v_open_center : @bridge.V = @bridge.add(
                v_angle,
                @bridge.value(
                  @bridge.number(v_offset) / @bridge.number(@bridge.value(2)),
                ),
              )
              let v_fall : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_t) * @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(
                        @equipment_support.required(
                          v_exhaust_witnesses, "length",
                        ),
                      ),
                    ),
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              )
              @bridge.call(
                @equipment_support.required(v_dot, "position"),
                "set",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(1.13)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "cos", [
                        v_open_center,
                      ]),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(1.34)) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.31)) *
                        @bridge.number(v_fall),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(1.13))),
                    ) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [
                        v_open_center,
                      ]),
                    ),
                  ),
                ],
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_tuning : @bridge.V = @bridge.alternative(v_processing, () => {
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
              () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
            )
          })
          @bridge.invoke(v_rf, [
            v_process_phase,
            v_tuning,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
          ])
          |> ignore
          @bridge.put(
            v_plasma,
            "visible",
            @bridge.and_then(
              @bridge.and_then(v_tuning, () => {
                @bridge.value(
                  @bridge.compare(
                    v_process_phase,
                    if @bridge.truth(v_whole_cycle) {
                      @bridge.value(0.24)
                    } else {
                      @bridge.value(0.21)
                    },
                    ">",
                  ),
                )
              }),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_process_phase,
                    if @bridge.truth(v_whole_cycle) {
                      @bridge.value(0.79)
                    } else {
                      @bridge.value(0.93)
                    },
                    "<",
                  ),
                )
              },
            ),
          )
          |> ignore
          @bridge.put(
            v_glow_material,
            "opacity",
            @bridge.add(
              @bridge.value(0.12),
              @bridge.value(
                @bridge.number(@bridge.value(0.2)) *
                @bridge.number(@bridge.invoke(v_wave.val, [v_t])),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_particles, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
              @bridge.put(
                v_dot,
                "visible",
                @equipment_support.required(v_plasma, "visible"),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_dot, "position"),
                "y",
                @bridge.value(
                  @bridge.number(@bridge.value(2.02)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.55)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_t) *
                                @bridge.number(@bridge.value(2.2)),
                              ),
                              @bridge.value(
                                @bridge.number(v_i) *
                                @bridge.number(@bridge.value(0.321)),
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
          @bridge.put(v_pattern, "visible", v_whole_cycle) |> ignore
          @bridge.put(v_depth_map, "visible", v_whole_cycle) |> ignore
          let v_film_depth : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.042)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.036)) *
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_process_phase,
                    @bridge.value(0.3),
                    @bridge.value(0.77),
                  ]),
                ),
              ),
            ),
          )
          for item_79037 in @bridge.entries(v_unmasked) {
            let v_segment : @bridge.V = item_79037
            @bridge.put(
              @equipment_support.required(v_segment, "position"),
              "y",
              @bridge.value(
                @bridge.number(v_film_depth) / @bridge.number(@bridge.value(2)),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_segment, "scale"),
              "y",
              v_film_depth,
            )
            |> ignore
          }
          @bridge.call(v_profile_coupons, "forEach", [
            @bridge.value((v_coupon : @bridge.V, v_i : @bridge.V) => {
              let v_removal : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.042)) -
                    @bridge.number(v_film_depth),
                  ),
                ) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(1),
                    if @bridge.truth(v_i) {
                      @equipment_support.required(
                        @equipment_support.required(v_depth_map, "userData"),
                        "edgeBias",
                      )
                    } else {
                      @bridge.value(0)
                    },
                  ),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_coupon, "scale"),
                "y",
                @bridge.value(
                  @bridge.number(@bridge.value(0.042)) -
                  @bridge.number(v_removal),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_coupon, "position"),
                "y",
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_coupon, "scale"),
                      "y",
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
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
  v_beam_line.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_color : @bridge.V,
    v_points : @bridge.V,
    v_opacity : @bridge.V,
  ) => {
    let v_contour : @bridge.V = @bridge.call(
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "BufferGeometry",
        ),
        [],
      ),
      "setFromPoints",
      [v_points],
    )
    let v_line : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Line",
      ),
      [
        v_contour,
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "LineBasicMaterial",
          ),
          [
            @bridge.object([
              (
                "color",
                @equipment_support.required(
                  v_palette.val,
                  @bridge.text(v_color),
                ),
              ),
              ("transparent", @bridge.value(true)),
              ("opacity", v_opacity),
              ("depthWrite", @bridge.value(false)),
            ]),
          ],
        ),
      ],
    )
    @bridge.put(v_line, "name", v_name) |> ignore
    @bridge.call(v_parent, "add", [v_line]) |> ignore
    return v_line
  })
  v_beam_inspection.val = @bridge.value((v_parent : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.list([])
    let v_translucent : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    @bridge.call(v_parent, "traverse", [
      @bridge.value((v_part : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@equipment_support.required(v_part, "isMesh")),
            ),
          ) {
          return @bridge.missing
        }
        let v_solid : @bridge.V = @equipment_support.required(
          v_part, "material",
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_translucent, "has", [v_solid])),
            ),
          ) {
          let v_sight : @bridge.V = @bridge.call(v_solid, "clone", [])
          @bridge.put(v_sight, "transparent", @bridge.value(true)) |> ignore
          @bridge.put(v_sight, "opacity", @bridge.value(0.25)) |> ignore
          @bridge.put(v_sight, "depthWrite", @bridge.value(false)) |> ignore
          @bridge.call(v_translucent, "set", [v_solid, v_sight]) |> ignore
        }
        @bridge.call(v_parts, "push", [
          @bridge.object([
            ("part", v_part),
            ("solid", v_solid),
            ("sight", @bridge.call(v_translucent, "get", [v_solid])),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    let mut v_viewing : @bridge.V = @bridge.value(false)
    return @bridge.value((v_enabled : @bridge.V) => {
      if @bridge.truth(@bridge.value(@bridge.equal(v_viewing, v_enabled))) {
        return @bridge.missing
      }
      ({
        v_viewing = v_enabled
        v_viewing
      })
      |> ignore
      for item_80253 in @bridge.entries(v_parts) {
        let group_80264 : @bridge.V = item_80253
        let v_part : @bridge.V = @equipment_support.required(
          group_80264, "part",
        )
        let v_solid : @bridge.V = @equipment_support.required(
          group_80264, "solid",
        )
        let v_sight : @bridge.V = @equipment_support.required(
          group_80264, "sight",
        )
        @bridge.put(
          v_part,
          "material",
          if @bridge.truth(v_viewing) {
            v_sight
          } else {
            v_solid
          },
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_implant_analyzer.val = @bridge.value((
    v_root : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_radius : @bridge.V = @bridge.value(0.92)
    let v_turn : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "degToRad",
      [@bridge.value(110)],
    )
    let v_segments : @bridge.V = @bridge.value(36)
    let v_end_x : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.57)),
    )
    let v_axis_z : @bridge.V = @bridge.value(
      @bridge.number(v_z) - @bridge.number(v_radius),
    )
    let v_curved : @bridge.V = @bridge.value((v_r : @bridge.V, v_a : @bridge.V) => {
      @bridge.invoke(v_point.val, [
        @bridge.add(
          v_end_x,
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
        ),
        v_y,
        @bridge.add(
          v_axis_z,
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
        ),
      ])
    })
    let v_entrance : @bridge.V = @bridge.invoke(v_curved, [
      v_radius,
      @bridge.value(-@bridge.number(v_turn)),
    ])
    let v_along : @bridge.V = @bridge.invoke(v_point.val, [
      @bridge.call(@bridge.global("Math"), "cos", [v_turn]),
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "sin", [v_turn]),
    ])
    let v_source_at : @bridge.V = @bridge.call(
      @bridge.call(v_entrance, "clone", []),
      "addScaledVector",
      [v_along, @bridge.value(-@bridge.number(@bridge.value(1.13)))],
    )
    let v_magnet : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Curved analysis dipole"),
      v_end_x,
      v_y,
      v_axis_z,
    ])
    let v_sector : @bridge.V = @bridge.value((
      v_parent : @bridge.V,
      v_color : @bridge.V,
      v_inner : @bridge.V,
      v_outer : @bridge.V,
      v_from : @bridge.V,
      v_to : @bridge.V,
      v_height : @bridge.V,
      v_at_y : @bridge.V,
    ) => {
      let v_profile : @bridge.V = @bridge.list([])
      for item_80991 in @bridge.entries(@bridge.list([v_outer, v_inner])) {
        let v_r : @bridge.V = item_80991
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_81022 = true
        while true {
          if first_81022 {
            first_81022 = false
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
              @bridge.value(@bridge.compare(v_i, v_segments, "<=")),
            ) {
            break
          }
          let v_a : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "lerp",
            [
              v_from,
              v_to,
              @bridge.value(
                @bridge.number(
                  if @bridge.truth(@bridge.value(@bridge.equal(v_r, v_outer))) {
                    v_i
                  } else {
                    @bridge.value(
                      @bridge.number(v_segments) - @bridge.number(v_i),
                    )
                  },
                ) /
                @bridge.number(v_segments),
              ),
            ],
          )
          @bridge.call(v_profile, "push", [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [
                @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_r))) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                  ),
                ),
              ],
            ),
          ])
          |> ignore
        }
      }
      @bridge.invoke(v_horizontal_plate.val, [
        v_parent,
        @bridge.value(""),
        v_color,
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Shape",
          ),
          [v_profile],
        ),
        v_at_y,
        v_height,
      ])
      |> ignore
      @bridge.missing
    })
    let v_upper : @bridge.V = @bridge.invoke(v_group.val, [
      v_magnet,
      @bridge.value("Upper curved pole and winding"),
      @bridge.value(0),
      @bridge.value(0.208),
      @bridge.value(0),
    ])
    @bridge.invoke(v_sector, [
      v_upper,
      @bridge.value("metal"),
      @bridge.value(0.48),
      @bridge.value(1.36),
      @bridge.value(-@bridge.number(v_turn)),
      @bridge.value(0),
      @bridge.value(0.101),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_sector, [
      v_upper,
      @bridge.value("edge"),
      @bridge.value(0.54),
      @bridge.value(1.3),
      @bridge.value(-@bridge.number(v_turn)),
      @bridge.value(0),
      @bridge.value(0.151),
      @bridge.value(0.101),
    ])
    |> ignore
    @bridge.invoke(v_sector, [
      v_magnet,
      @bridge.value("metal"),
      @bridge.value(0.48),
      @bridge.value(1.36),
      @bridge.value(-@bridge.number(v_turn)),
      @bridge.value(0),
      @bridge.value(0.101),
      @bridge.value(-@bridge.number(@bridge.value(0.309))),
    ])
    |> ignore
    @bridge.invoke(v_sector, [
      v_magnet,
      @bridge.value("edge"),
      @bridge.value(0.54),
      @bridge.value(1.3),
      @bridge.value(-@bridge.number(v_turn)),
      @bridge.value(0),
      @bridge.value(0.151),
      @bridge.value(-@bridge.number(@bridge.value(0.46))),
    ])
    |> ignore
    @bridge.invoke(v_sector, [
      v_magnet,
      @bridge.value("frame"),
      @bridge.value(0.35),
      @bridge.value(0.48),
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_turn))) -
        @bridge.number(@bridge.value(0.07)),
      ),
      @bridge.value(0.06),
      @bridge.value(0.82),
      @bridge.value(-@bridge.number(@bridge.value(0.42))),
    ])
    |> ignore
    for
      item_81627 in @bridge.entries(
        @bridge.list([
          @bridge.list([v_upper, @bridge.value(0.12)]),
          @bridge.list([
            v_magnet,
            @bridge.value(-@bridge.number(@bridge.value(0.449))),
          ]),
        ]),
      ) {
      let group_81638 : @bridge.V = item_81627
      let v_parent : @bridge.V = @equipment_support.required(group_81638, "0")
      let v_base : @bridge.V = @equipment_support.required(group_81638, "1")
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_81685 = true
      while true {
        if first_81685 {
          first_81685 = false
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
        let v_height : @bridge.V = @bridge.add(
          v_base,
          @bridge.value(
            @bridge.number(@bridge.value(0.044)) * @bridge.number(v_i),
          ),
        )
        for
          item_81744 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value(0.5),
                @bridge.value(0.55),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_turn))) -
                  @bridge.number(@bridge.value(0.08)),
                ),
                @bridge.value(0.08),
              ]),
              @bridge.list([
                @bridge.value(1.29),
                @bridge.value(1.35),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_turn))) -
                  @bridge.number(@bridge.value(0.08)),
                ),
                @bridge.value(0.08),
              ]),
              @bridge.list([
                @bridge.value(0.54),
                @bridge.value(1.3),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_turn))) -
                  @bridge.number(@bridge.value(0.08)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_turn))) -
                  @bridge.number(@bridge.value(0.015)),
                ),
              ]),
              @bridge.list([
                @bridge.value(0.54),
                @bridge.value(1.3),
                @bridge.value(0.015),
                @bridge.value(0.08),
              ]),
            ]),
          ) {
          let group_81755 : @bridge.V = item_81744
          let v_inner : @bridge.V = @equipment_support.required(
            group_81755, "0",
          )
          let v_outer : @bridge.V = @equipment_support.required(
            group_81755, "1",
          )
          let v_from : @bridge.V = @equipment_support.required(group_81755, "2")
          let v_to : @bridge.V = @equipment_support.required(group_81755, "3")
          @bridge.invoke(v_sector, [
            v_parent,
            @bridge.value("copper"),
            v_inner,
            v_outer,
            v_from,
            v_to,
            @bridge.value(0.028),
            v_height,
          ])
          |> ignore
        }
      }
    }
    let v_show_gap : @bridge.V = @bridge.invoke(v_beam_inspection.val, [v_upper])
    for
      item_82023 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.91),
          @bridge.value(0.5),
          @bridge.value(0.09),
        ]),
      ) {
      let v_fraction : @bridge.V = item_82023
      let v_a : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_turn))) *
        @bridge.number(v_fraction),
      )
      let v_at : @bridge.V = @bridge.invoke(v_curved, [@bridge.value(0.77), v_a])
      let v_stem : @bridge.V = @bridge.invoke(v_group.val, [
        v_root,
        @bridge.value("Dipole support"),
        @equipment_support.required(v_at, "x"),
        @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.93))),
        @equipment_support.required(v_at, "z"),
      ])
      @bridge.put(@equipment_support.required(v_stem, "rotation"), "y", v_a)
      |> ignore
      @bridge.invoke(v_box.val, [
        v_stem,
        @bridge.value("rail"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.16),
        @bridge.value(0.8),
        @bridge.value(0.33),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_stem,
        @bridge.value("metal"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.4))),
        @bridge.value(0),
        @bridge.value(0.39),
        @bridge.value(0.064),
        @bridge.value(0.47),
      ])
      |> ignore
      @bridge.invoke(v_mounts.val, [
        v_stem,
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.13))),
          @bridge.value(0.13),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0.16),
        ]),
        @bridge.value(-@bridge.number(@bridge.value(0.37))),
      ])
      |> ignore
    }
    let v_mask_x : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.083)),
    )
    let v_mask : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Resolving aperture frame"),
      v_mask_x,
      v_y,
      v_z,
    ])
    let v_jaws : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.invoke(v_box.val, [
            v_mask,
            @bridge.value("rail"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.255))),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.177)),
            ),
            @bridge.value(0.29),
            @bridge.value(0.1),
            @bridge.value(0.46),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_mask,
            @bridge.value("metal"),
            @bridge.value(0),
            @bridge.value(0.247),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.172)),
            ),
            @bridge.value(0.21),
            @bridge.value(0.095),
            @bridge.value(0.4),
          ])
          |> ignore
          @bridge.invoke(v_disk.val, [
            v_mask,
            @bridge.value("metal"),
            @bridge.value(0.02),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.408)),
            ),
            @bridge.value(0.12),
            @bridge.value(0.26),
            @bridge.value("z"),
          ])
          |> ignore
          let v_jaw : @bridge.V = @bridge.invoke(v_group.val, [
            v_mask,
            @bridge.value("Resolving slit jaw"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.179)),
            ),
          ])
          @bridge.invoke(v_box.val, [
            v_jaw,
            @bridge.value("rubber"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.085),
            @bridge.value(0.388),
            @bridge.value(0.244),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_jaw,
            @bridge.value("metal"),
            @bridge.value(0.061),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.038),
            @bridge.value(0.432),
            @bridge.value(0.254),
          ])
          |> ignore
          return @bridge.object([("side", v_side), ("jaw", v_jaw)])
        }),
      ],
    )
    let v_start : @bridge.V = @bridge.call(
      @bridge.call(v_source_at, "clone", []),
      "addScaledVector",
      [v_along, @bridge.value(-@bridge.number(@bridge.value(0.04)))],
    )
    let v_route : @bridge.V = @bridge.value((v_r : @bridge.V, v_end : @bridge.V) => {
      @bridge.list(
        @bridge.spread([
          @bridge.list([v_start]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.object([
                ("length", @bridge.add(v_segments, @bridge.value(1))),
              ]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                let v_angle : @bridge.V = @bridge.add(
                  @bridge.value(-@bridge.number(v_turn)),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_turn) * @bridge.number(v_i),
                      ),
                    ) /
                    @bridge.number(v_segments),
                  ),
                )
                let v_delta_x : @bridge.V = @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.add(
                      @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                      @bridge.call(@bridge.global("Math"), "sin", [v_turn]),
                    ),
                  ),
                )
                let v_delta_z : @bridge.V = @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                      ) -
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_turn]),
                      ),
                    ),
                  ),
                )
                return @bridge.invoke(v_point.val, [
                  @bridge.add(
                    @equipment_support.required(v_entrance, "x"),
                    v_delta_x,
                  ),
                  v_y,
                  @bridge.add(
                    @equipment_support.required(v_entrance, "z"),
                    v_delta_z,
                  ),
                ])
              }),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_point.val, [
              v_end,
              v_y,
              @bridge.add(
                @equipment_support.required(v_entrance, "z"),
                @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_turn]),
                      ),
                    ),
                  ),
                ),
              ),
            ]),
          ]),
        ]),
      )
    })
    let v_success : @bridge.V = @bridge.invoke(v_route, [
      v_radius,
      @bridge.value(0.245),
    ])
    let v_rejects : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.12))),
        @bridge.value(0.13),
      ]),
      "map",
      [
        @bridge.value((v_displacement : @bridge.V) => {
          @bridge.invoke(v_route, [
            @bridge.add(
              v_radius,
              @bridge.value(
                @bridge.number(v_displacement) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "cos", [v_turn]),
                    ),
                  ),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_mask_x) - @bridge.number(@bridge.value(0.043)),
            ),
          ])
        }),
      ],
    )
    let v_paths : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([v_success]),
          @bridge.call(@bridge.global("Array"), "from", [v_rejects]),
        ]),
      ),
      "map",
      [
        @bridge.value((v_points : @bridge.V, v_i : @bridge.V) => {
          let v_line : @bridge.V = @bridge.invoke(v_beam_line.val, [
            v_root,
            if @bridge.truth(v_i) {
              @bridge.value("Rejected ion path")
            } else {
              @bridge.value("Selected ion path")
            },
            if @bridge.truth(v_i) {
              @bridge.value("orange")
            } else {
              @bridge.value("lime")
            },
            v_points,
            if @bridge.truth(v_i) {
              @bridge.value(0.69)
            } else {
              @bridge.value(0.78)
            },
          ])
          let v_route : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "CurvePath",
            ),
            [],
          )
          {
            let mut v_j : @bridge.V = @bridge.value(1)
            let mut first_83679 = true
            while true {
              if first_83679 {
                first_83679 = false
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
                  @bridge.value(
                    @bridge.compare(
                      v_j,
                      @equipment_support.required(v_points, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              @bridge.call(v_route, "add", [
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "LineCurve3",
                  ),
                  [
                    @equipment_support.required(
                      v_points,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_j) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @equipment_support.required(v_points, @bridge.text(v_j)),
                  ],
                ),
              ])
              |> ignore
            }
          }
          let v_dots : @bridge.V = @bridge.call(
            @bridge.global("Array"),
            "from",
            [
              @bridge.object([
                (
                  "length",
                  if @bridge.truth(v_i) {
                    @bridge.value(4)
                  } else {
                    @bridge.value(9)
                  },
                ),
              ]),
              @bridge.value(() => {
                @bridge.invoke(v_mesh.val, [
                  v_root,
                  @bridge.value("dot"),
                  if @bridge.truth(v_i) {
                    @bridge.value("orange")
                  } else {
                    @bridge.value("lime")
                  },
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0.042),
                  @bridge.value(0.042),
                  @bridge.value(0.042),
                ])
              }),
            ],
          )
          return @bridge.object([
            ("line", v_line),
            ("route", v_route),
            ("dots", v_dots),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("sourceAt", v_source_at),
      ("turn", v_turn),
      (
        "animate",
        @bridge.value((
          v_phase : @bridge.V,
          v_gap : @bridge.V,
          v_enabled : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_upper, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.208),
              @bridge.value(
                @bridge.number(@bridge.value(0.62)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_show_gap, [v_enabled]) |> ignore
          for item_84047 in @bridge.entries(v_jaws) {
            let group_84058 : @bridge.V = item_84047
            let v_side : @bridge.V = @equipment_support.required(
              group_84058, "side",
            )
            let v_jaw : @bridge.V = @equipment_support.required(
              group_84058, "jaw",
            )
            @bridge.put(
              @equipment_support.required(v_jaw, "position"),
              "z",
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(
                  @bridge.add(
                    @bridge.add(
                      @bridge.value(0.179),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.13)) *
                        @bridge.number(v_gap),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.016)) *
                      @bridge.number(@bridge.invoke(v_wave.val, [v_phase])),
                    ),
                  ),
                ),
              ),
            )
            |> ignore
          }
          for item_84157 in @bridge.entries(v_paths) {
            let group_84168 : @bridge.V = item_84157
            let v_line : @bridge.V = @equipment_support.required(
              group_84168, "line",
            )
            let v_route : @bridge.V = @equipment_support.required(
              group_84168, "route",
            )
            let v_dots : @bridge.V = @equipment_support.required(
              group_84168, "dots",
            )
            @bridge.put(v_line, "visible", v_enabled) |> ignore
            @bridge.call(v_dots, "forEach", [
              @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
                @bridge.put(v_dot, "visible", v_enabled) |> ignore
                if @bridge.truth(v_enabled) {
                  @bridge.call(v_route, "getPoint", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_phase) *
                            @bridge.number(@bridge.value(2.3)),
                          ),
                          @bridge.value(
                            @bridge.number(v_i) /
                            @bridge.number(
                              @equipment_support.required(v_dots, "length"),
                            ),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
                    ),
                    @equipment_support.required(v_dot, "position"),
                  ])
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
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_implant_scan_offset.val = @bridge.value((
    v_x : @bridge.V,
    v_offset : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.value(0.25)
    let v_scan_end : @bridge.V = @bridge.value(0.68)
    let v_first : @bridge.V = @bridge.value(1.21)
    let v_first_end : @bridge.V = @bridge.value(1.705)
    let v_second : @bridge.V = @bridge.value(1.715)
    let v_finish : @bridge.V = @bridge.value(2.21)
    let v_scan_length : @bridge.V = @bridge.value(
      @bridge.number(v_scan_end) - @bridge.number(v_start),
    )
    let v_first_length : @bridge.V = @bridge.value(
      @bridge.number(v_first_end) - @bridge.number(v_first),
    )
    let v_second_length : @bridge.V = @bridge.value(
      @bridge.number(v_finish) - @bridge.number(v_second),
    )
    let v_counter_bend : @bridge.V = @bridge.value(0.18)
    let v_at_first : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.add(
          @bridge.value(
            @bridge.number(v_scan_length) / @bridge.number(@bridge.value(2)),
          ),
          v_first,
        ),
      ) -
      @bridge.number(v_scan_end),
    )
    let v_at_first_end : @bridge.V = @bridge.add(
      v_at_first,
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_first_length) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(v_counter_bend),
              ),
            ),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    let v_at_second : @bridge.V = @bridge.value(
      @bridge.number(v_at_first_end) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_counter_bend) *
          @bridge.number(
            @bridge.value(
              @bridge.number(v_second) - @bridge.number(v_first_end),
            ),
          ),
        ),
      ),
    )
    let v_normalizer : @bridge.V = @bridge.value(
      @bridge.number(v_at_second) -
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_counter_bend) * @bridge.number(v_second_length),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
    )
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_start, "<="))) {
      return @bridge.value(0)
    }
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_scan_end, "<"))) {
      return @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_offset) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "pow", [
                @bridge.value(@bridge.number(v_x) - @bridge.number(v_start)),
                @bridge.value(2),
              ]),
            ),
          ),
        ) /
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_scan_length),
              ),
            ) *
            @bridge.number(v_normalizer),
          ),
        ),
      )
    }
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_first, "<"))) {
      return @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_offset) *
            @bridge.number(
              @bridge.add(
                @bridge.value(@bridge.number(v_x) - @bridge.number(v_scan_end)),
                @bridge.value(
                  @bridge.number(v_scan_length) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          ),
        ) /
        @bridge.number(v_normalizer),
      )
    }
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_first_end, "<"))) {
      let v_travel : @bridge.V = @bridge.value(
        @bridge.number(v_x) - @bridge.number(v_first),
      )
      return @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_offset) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_at_first, v_travel)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(@bridge.value(1), v_counter_bend),
                        ) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "pow", [
                            v_travel,
                            @bridge.value(2),
                          ]),
                        ),
                      ),
                    ) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(2)) *
                        @bridge.number(v_first_length),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ) /
        @bridge.number(v_normalizer),
      )
    }
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_second, "<"))) {
      return @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_offset) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_at_first_end) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_counter_bend) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_x) - @bridge.number(v_first_end),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ) /
        @bridge.number(v_normalizer),
      )
    }
    if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_finish, "<"))) {
      return @bridge.value(
        @bridge.number(v_offset) *
        @bridge.number(
          @bridge.add(
            @bridge.value(1),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_counter_bend) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "pow", [
                      @bridge.value(
                        @bridge.number(v_finish) - @bridge.number(v_x),
                      ),
                      @bridge.value(2),
                    ]),
                  ),
                ),
              ) /
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(v_second_length),
                    ),
                  ) *
                  @bridge.number(v_normalizer),
                ),
              ),
            ),
          ),
        ),
      )
    }
    return v_offset
  })
  v_implant_scanner.val = @bridge.value((
    v_root : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_scanner : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Magnetic scanner and corrector"),
      @bridge.value(0),
      v_y,
      v_z,
    ])
    let v_units : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(0.465),
        @bridge.value(0.43),
        @bridge.value(0.52),
        @bridge.value("Magnetic scan pole"),
      ]),
      @bridge.list([
        @bridge.value(1.46),
        @bridge.value(0.49),
        @bridge.value(1.66),
        @bridge.value("First correction dipole"),
      ]),
      @bridge.list([
        @bridge.value(1.96),
        @bridge.value(0.49),
        @bridge.value(1.67),
        @bridge.value("Opposed correction dipole"),
      ]),
    ])
    let v_upper : @bridge.V = @bridge.call(v_units, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_85674 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_85674, "0")
        let v_length : @bridge.V = @equipment_support.required(group_85674, "1")
        let v_width : @bridge.V = @equipment_support.required(group_85674, "2")
        let v_name : @bridge.V = @equipment_support.required(group_85674, "3")
        let v_shoe : @bridge.V = @bridge.invoke(v_group.val, [
          v_scanner,
          v_name,
          v_x,
          @bridge.value(0.158),
          @bridge.value(0),
        ])
        for
          item_85753 in @bridge.entries(
            @bridge.list([
              @bridge.list([v_shoe, @bridge.value(1)]),
              @bridge.list([
                v_scanner,
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ]),
          ) {
          let group_85764 : @bridge.V = item_85753
          let v_parent : @bridge.V = @equipment_support.required(
            group_85764, "0",
          )
          let v_polarity : @bridge.V = @equipment_support.required(
            group_85764, "1",
          )
          let v_px : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_polarity, @bridge.value(1))),
            ) {
            @bridge.value(0)
          } else {
            v_x
          }
          let v_py : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_polarity, @bridge.value(1))),
            ) {
            @bridge.value(0)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(0.158)))
          }
          @bridge.invoke(v_box.val, [
            v_parent,
            @bridge.value("metal"),
            v_px,
            @bridge.add(
              v_py,
              @bridge.value(
                @bridge.number(v_polarity) *
                @bridge.number(@bridge.value(0.065)),
              ),
            ),
            @bridge.value(0),
            v_length,
            @bridge.value(0.13),
            v_width,
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_parent,
            @bridge.value("edge"),
            v_px,
            @bridge.add(
              v_py,
              @bridge.value(
                @bridge.number(v_polarity) *
                @bridge.number(@bridge.value(0.183)),
              ),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_length) * @bridge.number(@bridge.value(0.86)),
            ),
            @bridge.value(0.21),
            @bridge.value(
              @bridge.number(v_width) * @bridge.number(@bridge.value(0.81)),
            ),
          ])
          |> ignore
          for
            item_86039 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.035))),
                @bridge.value(0.035),
              ]),
            ) {
            let v_dz : @bridge.V = item_86039
            let v_coil_width : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(v_width) - @bridge.number(@bridge.value(0.06)),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_dz),
              ),
            )
            @bridge.invoke(v_box.val, [
              v_parent,
              @bridge.value("copper"),
              v_px,
              @bridge.add(
                v_py,
                @bridge.value(
                  @bridge.number(v_polarity) *
                  @bridge.number(@bridge.value(0.162)),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_coil_width))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.add(v_length, @bridge.value(0.07)),
              @bridge.value(0.065),
              @bridge.value(0.032),
            ])
            |> ignore
            @bridge.invoke(v_box.val, [
              v_parent,
              @bridge.value("copper"),
              v_px,
              @bridge.add(
                v_py,
                @bridge.value(
                  @bridge.number(v_polarity) *
                  @bridge.number(@bridge.value(0.162)),
                ),
              ),
              @bridge.value(
                @bridge.number(v_coil_width) / @bridge.number(@bridge.value(2)),
              ),
              @bridge.add(v_length, @bridge.value(0.07)),
              @bridge.value(0.065),
              @bridge.value(0.032),
            ])
            |> ignore
            for
              item_86289 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(1),
                ]),
              ) {
              let v_side : @bridge.V = item_86289
              @bridge.invoke(v_box.val, [
                v_parent,
                @bridge.value("copper"),
                @bridge.add(
                  v_px,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_side) * @bridge.number(v_length),
                      ),
                    ) *
                    @bridge.number(@bridge.value(0.53)),
                  ),
                ),
                @bridge.add(
                  v_py,
                  @bridge.value(
                    @bridge.number(v_polarity) *
                    @bridge.number(@bridge.value(0.162)),
                  ),
                ),
                @bridge.value(0),
                @bridge.value(0.033),
                @bridge.value(0.065),
                v_coil_width,
              ])
              |> ignore
            }
          }
        }
        @bridge.invoke(v_box.val, [
          v_scanner,
          @bridge.value("rail"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0),
          @bridge.add(v_length, @bridge.value(0.04)),
          @bridge.value(0.12),
          @bridge.add(v_width, @bridge.value(0.08)),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_scanner,
          @bridge.value("frame"),
          v_x,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_width))) *
            @bridge.number(@bridge.value(0.56)),
          ),
          @bridge.add(v_length, @bridge.value(0.16)),
          @bridge.value(0.74),
          @bridge.value(0.16),
        ])
        |> ignore
        @bridge.invoke(v_mounts.val, [
          v_shoe,
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_length))) *
              @bridge.number(@bridge.value(0.35)),
            ),
            @bridge.value(
              @bridge.number(v_length) * @bridge.number(@bridge.value(0.35)),
            ),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_width))) *
              @bridge.number(@bridge.value(0.32)),
            ),
            @bridge.value(
              @bridge.number(v_width) * @bridge.number(@bridge.value(0.32)),
            ),
          ]),
          @bridge.value(0.3),
        ])
        |> ignore
        return v_shoe
      }),
    ])
    let v_envelope : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.71))),
        @bridge.value(0.71),
      ]),
      "map",
      [
        @bridge.value((v_offset : @bridge.V) => {
          @bridge.invoke(v_beam_line.val, [
            v_scanner,
            @bridge.value("Scan limit"),
            @bridge.value("blue"),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.object([("length", @bridge.value(36))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                let v_x : @bridge.V = @bridge.add(
                  @bridge.value(0.25),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(@bridge.value(2.26)),
                      ),
                    ) /
                    @bridge.number(@bridge.value(35)),
                  ),
                )
                return @bridge.invoke(v_point.val, [
                  v_x,
                  @bridge.value(0),
                  @bridge.invoke(v_implant_scan_offset.val, [v_x, v_offset]),
                ])
              }),
            ]),
            @bridge.value(0.66),
          ])
        }),
      ],
    )
    let v_see_through : @bridge.V = @bridge.call(v_upper, "map", [
      v_beam_inspection.val,
    ])
    return @bridge.value((v_gap : @bridge.V, v_active : @bridge.V) => {
      @bridge.call(v_upper, "forEach", [
        @bridge.value((v_shoe : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_shoe, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.158),
              @bridge.value(
                @bridge.number(v_gap) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(0.59),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.12)) * @bridge.number(v_i),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_see_through, @bridge.text(v_i), [v_active]) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_envelope, "forEach", [
        @bridge.value((v_line : @bridge.V) => {
          @bridge.put(v_line, "visible", v_active) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_ion_source_cutaway.val = @bridge.value((v_source : @bridge.V) => {
    let v_slit : Ref[@bridge.V] = Ref(@bridge.missing)
    v_slit.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_x : @bridge.V,
      v_width : @bridge.V,
      v_height : @bridge.V,
      v_bore_width : @bridge.V,
      v_bore_height : @bridge.V,
      v_depth : @bridge.V,
      v_color : @bridge.V,
    ) => {
      let v_form : @bridge.V = @bridge.invoke(v_rectangle.val, [
        @bridge.value(-@bridge.number(v_width)),
        v_width,
        v_height,
      ])
      let v_cut : @bridge.V = @bridge.call(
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
                  @bridge.value(-@bridge.number(v_bore_width)),
                  @bridge.value(-@bridge.number(v_bore_height)),
                ],
              ),
              "lineTo",
              [@bridge.value(-@bridge.number(v_bore_width)), v_bore_height],
            ),
            "lineTo",
            [v_bore_width, v_bore_height],
          ),
          "lineTo",
          [v_bore_width, @bridge.value(-@bridge.number(v_bore_height))],
        ),
        "closePath",
        [],
      )
      @bridge.call(@equipment_support.required(v_form, "holes"), "push", [v_cut])
      |> ignore
      let v_plate : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(v_extrude.val, [v_form, v_depth]),
          @equipment_support.required(v_paint.val, @bridge.text(v_color)),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_plate, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(@equipment_support.required(v_plate, "position"), "x", v_x)
      |> ignore
      @bridge.put(v_plate, "name", v_name) |> ignore
      @bridge.call(v_parent, "add", [v_plate]) |> ignore
      @bridge.missing
    })
    let v_cell : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Sectioned ion-source arc chamber"),
    ])
    @bridge.invoke(v_box.val, [
      v_cell,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.332))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.086),
      @bridge.value(0.57),
      @bridge.value(0.74),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cell,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.28))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.023),
      @bridge.value(0.47),
      @bridge.value(0.67),
    ])
    |> ignore
    let v_base_plate : @bridge.V = @bridge.invoke(v_rectangle.val, [
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(0.16),
      @bridge.value(0.375),
    ])
    @bridge.invoke(v_bore.val, [
      v_base_plate,
      @bridge.value(-@bridge.number(@bridge.value(0.057))),
      @bridge.value(-@bridge.number(@bridge.value(0.155))),
      @bridge.value(0.033),
    ])
    |> ignore
    @bridge.invoke(v_horizontal_plate.val, [
      v_cell,
      @bridge.value("Arc chamber floor with gas inlet"),
      @bridge.value("metal"),
      v_base_plate,
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(0.086),
      @bridge.value(15),
    ])
    |> ignore
    let v_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_cell,
      @bridge.value("Removable arc chamber cover"),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0.248),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_lid,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.5),
      @bridge.value(0.085),
      @bridge.value(0.74),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lid,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.012))),
      @bridge.value(-@bridge.number(@bridge.value(0.046))),
      @bridge.value(0),
      @bridge.value(0.413),
      @bridge.value(0.03),
      @bridge.value(0.66),
    ])
    |> ignore
    @bridge.invoke(v_mounts.val, [
      v_lid,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.191))),
        @bridge.value(0.191),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.282))),
        @bridge.value(0.282),
      ]),
      @bridge.value(0.061),
    ])
    |> ignore
    for
      item_87676 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.288))),
          @bridge.value(0.288),
        ]),
      ) {
      let v_z : @bridge.V = item_87676
      @bridge.invoke(v_box.val, [
        v_cell,
        @bridge.value("rail"),
        @bridge.value(-@bridge.number(@bridge.value(0.295))),
        @bridge.value(-@bridge.number(@bridge.value(0.295))),
        v_z,
        @bridge.value(0.43),
        @bridge.value(0.092),
        @bridge.value(0.1),
      ])
      |> ignore
    }
    let v_cathode : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Ceramic-insulated ion source"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.363))),
    ])
    let v_collar : @bridge.V = @bridge.value((
      v_parent : @bridge.V,
      v_color : @bridge.V,
      v_z : @bridge.V,
      v_r : @bridge.V,
      v_wall : @bridge.V,
      v_l : @bridge.V,
    ) => {
      let v_hub : @bridge.V = @bridge.invoke(v_group.val, [
        v_parent,
        @bridge.value("Insulating collar"),
        @bridge.value(-@bridge.number(@bridge.value(0.058))),
        @bridge.value(0),
        v_z,
      ])
      @bridge.put(
        @equipment_support.required(v_hub, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_arc.val, [
        v_hub,
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        v_r,
        v_l,
        @bridge.value(0),
        v_tau.val,
        v_wall,
      ])
      |> ignore
      return v_hub
    })
    @bridge.invoke(v_collar, [
      v_cathode,
      @bridge.value("ceramic"),
      @bridge.value(-@bridge.number(@bridge.value(0.031))),
      @bridge.value(0.139),
      @bridge.value(0.076),
      @bridge.value(0.088),
    ])
    |> ignore
    @bridge.invoke(v_collar, [
      v_cathode,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.074))),
      @bridge.value(0.155),
      @bridge.value(0.083),
      @bridge.value(0.036),
    ])
    |> ignore
    let v_emitting_face : @bridge.V = @bridge.invoke(v_disk.val, [
      v_cathode,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0.266),
      @bridge.value(0.066),
      @bridge.value("z"),
    ])
    @bridge.put(
      v_emitting_face,
      "name",
      @bridge.value("Indirectly heated cathode face"),
    )
    |> ignore
    @bridge.put(
      v_emitting_face,
      "material",
      @bridge.call(@equipment_support.required(v_paint.val, "metal"), "clone", []),
    )
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cathode,
      @bridge.value("copper"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.068))),
      @bridge.value(0.164),
      @bridge.value(0.109),
      @bridge.value("z"),
    ])
    |> ignore
    let v_filament_bay : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Filament cartridge outside the chamber"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.558))),
    ])
    for
      item_88450 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.101))),
          @bridge.value(0.101),
        ]),
      ) {
      let v_x : @bridge.V = item_88450
      @bridge.invoke(v_disk.val, [
        v_filament_bay,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.084))),
        @bridge.value(0.092),
        @bridge.value(0.137),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_filament_bay,
        @bridge.value("brass"),
        v_x,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.046))),
        @bridge.value(0.047),
        @bridge.value(0.22),
        @bridge.value("z"),
      ])
      |> ignore
    }
    let v_coil : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(47))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_t : @bridge.V = @bridge.value(
          @bridge.number(v_i) / @bridge.number(@bridge.value(46)),
        )
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_t) * @bridge.number(v_tau.val)),
          ) *
          @bridge.number(@bridge.value(5)),
        )
        return @bridge.list([
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_t) * @bridge.number(@bridge.value(0.188)),
              ),
            ) -
            @bridge.number(@bridge.value(0.094)),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.057)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.add(
            @bridge.value(0.072),
            @bridge.value(
              @bridge.number(@bridge.value(0.057)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ),
        ])
      }),
    ])
    @bridge.invoke(v_tube.val, [
      v_filament_bay,
      @bridge.value("copper"),
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.101))),
              @bridge.value(0),
              @bridge.value(0.064),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [v_coil]),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.101),
              @bridge.value(0),
              @bridge.value(0.064),
            ]),
          ]),
        ]),
      ),
      @bridge.value(0.013),
    ])
    |> ignore
    let v_filament : @bridge.V = @bridge.call(
      @equipment_support.required(v_filament_bay, "children"),
      "at",
      [@bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    @bridge.put(v_filament, "name", @bridge.value("External filament winding"))
    |> ignore
    @bridge.put(
      v_filament,
      "material",
      @bridge.call(
        @equipment_support.required(v_paint.val, "copper"),
        "clone",
        [],
      ),
    )
    |> ignore
    let v_shield : @bridge.V = @bridge.invoke(v_group.val, [
      v_filament_bay,
      @bridge.value("Sectioned filament heat shield"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.02),
    ])
    @bridge.put(
      @equipment_support.required(v_shield, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_shield,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.166),
      @bridge.value(0.172),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.38)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.14)),
      ),
      @bridge.value(0.026),
    ])
    |> ignore
    let v_repeller : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Opposed repeller cartridge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.363),
    ])
    @bridge.invoke(v_collar, [
      v_repeller,
      @bridge.value("ceramic"),
      @bridge.value(0.025),
      @bridge.value(0.139),
      @bridge.value(0.076),
      @bridge.value(0.084),
    ])
    |> ignore
    let v_repeller_face : @bridge.V = @bridge.invoke(v_disk.val, [
      v_repeller,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.026))),
      @bridge.value(0.266),
      @bridge.value(0.063),
      @bridge.value("z"),
    ])
    @bridge.put(
      v_repeller_face,
      "name",
      @bridge.value("Arc chamber repeller face"),
    )
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_repeller,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(0.097),
      @bridge.value(0.156),
      @bridge.value(0.149),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_repeller,
      @bridge.value("brass"),
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.074),
      @bridge.value(0.1),
      @bridge.value("z"),
    ])
    |> ignore
    let v_electrodes : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Extraction electrodes"),
    ])
    @bridge.invoke(v_slit.val, [
      v_cell,
      @bridge.value("Arc extraction slit plate"),
      @bridge.value(0.161),
      @bridge.value(0.354),
      @bridge.value(0.275),
      @bridge.value(0.059),
      @bridge.value(0.157),
      @bridge.value(0.073),
      @bridge.value("metal"),
    ])
    |> ignore
    @bridge.invoke(v_slit.val, [
      v_electrodes,
      @bridge.value("Extraction lens plate"),
      @bridge.value(0.323),
      @bridge.value(0.281),
      @bridge.value(0.247),
      @bridge.value(0.069),
      @bridge.value(0.162),
      @bridge.value(0.052),
      @bridge.value("edge"),
    ])
    |> ignore
    @bridge.invoke(v_slit.val, [
      v_electrodes,
      @bridge.value("Suppression slit plate"),
      @bridge.value(0.451),
      @bridge.value(0.265),
      @bridge.value(0.23),
      @bridge.value(0.077),
      @bridge.value(0.166),
      @bridge.value(0.047),
      @bridge.value("metal"),
    ])
    |> ignore
    @bridge.invoke(v_slit.val, [
      v_electrodes,
      @bridge.value("Grounded exit slit plate"),
      @bridge.value(0.593),
      @bridge.value(0.248),
      @bridge.value(0.218),
      @bridge.value(0.084),
      @bridge.value(0.173),
      @bridge.value(0.059),
      @bridge.value("edge"),
    ])
    |> ignore
    let v_holder : @bridge.V = @bridge.invoke(v_group.val, [
      v_electrodes,
      @bridge.value("Extraction frame and insulators"),
    ])
    for
      item_90467 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.202))),
          @bridge.value(0.202),
        ]),
      ) {
      let v_y : @bridge.V = item_90467
      for
        item_90497 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.224))),
            @bridge.value(0.224),
          ]),
        ) {
        let v_z : @bridge.V = item_90497
        @bridge.invoke(v_disk.val, [
          v_holder,
          @bridge.value("metal"),
          @bridge.value(0.501),
          v_y,
          v_z,
          @bridge.value(0.039),
          @bridge.value(0.382),
          @bridge.value("x"),
        ])
        |> ignore
        for
          item_90582 in @bridge.entries(
            @bridge.list([@bridge.value(0.395), @bridge.value(0.547)]),
          ) {
          let v_x : @bridge.V = item_90582
          @bridge.invoke(v_disk.val, [
            v_holder,
            @bridge.value("ceramic"),
            v_x,
            v_y,
            v_z,
            @bridge.value(0.073),
            @bridge.value(0.045),
            @bridge.value("x"),
          ])
          |> ignore
        }
      }
    }
    let v_exit : @bridge.V = @bridge.invoke(v_group.val, [
      v_source,
      @bridge.value("Grounded beamline flange"),
    ])
    @bridge.invoke(v_beam_flange.val, [
      v_exit,
      @bridge.value(0.86),
      @bridge.value(0.555),
      @bridge.value(0.62),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("frame"),
      @bridge.value(0.67),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(0),
      @bridge.value(0.48),
      @bridge.value(0.089),
      @bridge.value(0.53),
    ])
    |> ignore
    let v_inlet : @bridge.V = @bridge.invoke(v_tube.val, [
      v_cell,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.432))),
          @bridge.value(-@bridge.number(@bridge.value(0.353))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.231))),
          @bridge.value(-@bridge.number(@bridge.value(0.353))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.088))),
          @bridge.value(-@bridge.number(@bridge.value(0.353))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.057))),
          @bridge.value(-@bridge.number(@bridge.value(0.286))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.057))),
          @bridge.value(-@bridge.number(@bridge.value(0.161))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
      ]),
      @bridge.value(0.029),
    ])
    @bridge.invoke(v_arc.val, [
      v_cell,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.057))),
      @bridge.value(-@bridge.number(@bridge.value(0.276))),
      @bridge.value(-@bridge.number(@bridge.value(0.155))),
      @bridge.value(0.033),
      @bridge.value(0.059),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.023),
    ])
    |> ignore
    let v_gas : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(4))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_drop : @bridge.V = @bridge.invoke(v_mesh.val, [
          v_cell,
          @bridge.value("dot"),
          @bridge.value("blue"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0.041),
          @bridge.value(0.041),
        ])
        @bridge.put(
          v_drop,
          "name",
          @bridge.add(@bridge.value("Source gas tracer "), v_i),
        )
        |> ignore
        return v_drop
      }),
    ])
    let v_electron : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(9))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_drop : @bridge.V = @bridge.invoke(v_mesh.val, [
          v_cell,
          @bridge.value("dot"),
          @bridge.value("lavender"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.035),
          @bridge.value(0.035),
          @bridge.value(0.035),
        ])
        @bridge.put(
          v_drop,
          "name",
          @bridge.add(@bridge.value("Arc electron tracer "), v_i),
        )
        |> ignore
        return v_drop
      }),
    ])
    let v_ions : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(9))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_drop : @bridge.V = @bridge.invoke(v_mesh.val, [
          v_source,
          @bridge.value("dot"),
          @bridge.value("lime"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.043),
          @bridge.value(0.043),
          @bridge.value(0.043),
        ])
        @bridge.put(
          v_drop,
          "name",
          @bridge.add(@bridge.value("Extracted ion tracer "), v_i),
        )
        |> ignore
        return v_drop
      }),
    ])
    let v_glow : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [
        @bridge.object([
          ("color", @bridge.value(11757032)),
          ("opacity", @bridge.value(0.22)),
          ("transparent", @bridge.value(true)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    )
    let v_column : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_cell,
      @bridge.value("dot"),
      v_glow,
      @bridge.value(-@bridge.number(@bridge.value(0.059))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.255),
      @bridge.value(0.245),
      @bridge.value(0.61),
    ])
    @bridge.put(v_column, "name", @bridge.value("Arc plasma column")) |> ignore
    return @bridge.value((
      v_p : @bridge.V,
      v_gap : @bridge.V,
      v_active : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_filament_bay, "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.558)))) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.59)) * @bridge.number(v_gap),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_cathode, "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.363)))) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) * @bridge.number(v_gap),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_repeller, "position"),
        "z",
        @bridge.add(
          @bridge.value(0.363),
          @bridge.value(
            @bridge.number(@bridge.value(0.42)) * @bridge.number(v_gap),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_electrodes, "position"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(0.38)) * @bridge.number(v_gap),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_exit, "position"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(0.42)) * @bridge.number(v_gap),
        ),
      )
      |> ignore
      @bridge.put(v_lid, "visible", @bridge.value(!@bridge.truth(v_active)))
      |> ignore
      @bridge.put(
        @equipment_support.required(v_lid, "position"),
        "y",
        @bridge.add(
          @bridge.value(0.248),
          @bridge.value(
            @bridge.number(@bridge.value(0.39)) * @bridge.number(v_gap),
          ),
        ),
      )
      |> ignore
      let v_heating : @bridge.V = @bridge.and_then(
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_p, @bridge.value(0.065), ">"))
        }),
        () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.96), "<")),
      )
      let v_arc_on : @bridge.V = @bridge.and_then(
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_p, @bridge.value(0.225), ">"))
        }),
        () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.925), "<")),
      )
      let v_extracting : @bridge.V = @bridge.and_then(
        @bridge.and_then(v_active, () => {
          @bridge.value(@bridge.compare(v_p, @bridge.value(0.395), ">"))
        }),
        () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.865), "<")),
      )
      @bridge.call(
        @equipment_support.required(
          @equipment_support.required(v_filament, "material"),
          "emissive",
        ),
        "setHex",
        [
          if @bridge.truth(v_heating) {
            @bridge.value(13001240)
          } else {
            @bridge.value(0)
          },
        ],
      )
      |> ignore
      @bridge.call(
        @equipment_support.required(
          @equipment_support.required(v_emitting_face, "material"),
          "emissive",
        ),
        "setHex",
        [
          if @bridge.truth(v_arc_on) {
            @bridge.value(5907347)
          } else {
            @bridge.value(0)
          },
        ],
      )
      |> ignore
      @bridge.put(v_column, "visible", v_arc_on) |> ignore
      let v_phase_at : @bridge.V = @bridge.value((
        v_speed : @bridge.V,
        v_i : @bridge.V,
        v_count : @bridge.V,
      ) => {
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(@bridge.number(v_p) * @bridge.number(v_speed)),
              @bridge.value(@bridge.number(v_i) / @bridge.number(v_count)),
            ),
          ) %
          @bridge.number(@bridge.value(1)),
        )
      })
      @bridge.call(v_gas, "forEach", [
        @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            v_dot,
            "visible",
            @bridge.and_then(
              @bridge.and_then(v_active, () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.135), ">"))
              }),
              () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.9), "<")),
            ),
          )
          |> ignore
          if @bridge.truth(@equipment_support.required(v_dot, "visible")) {
            @bridge.call(v_inlet, "getPoint", [
              @bridge.invoke(v_phase_at, [
                @bridge.value(2.6),
                v_i,
                @equipment_support.required(v_gas, "length"),
              ]),
              @equipment_support.required(v_dot, "position"),
            ])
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
      |> ignore
      @bridge.call(v_electron, "forEach", [
        @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(v_dot, "visible", v_arc_on) |> ignore
          let v_t : @bridge.V = @bridge.invoke(v_phase_at, [
            @bridge.value(1.8),
            v_i,
            @equipment_support.required(v_electron, "length"),
          ])
          let v_drift : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) * @bridge.number(v_t),
                    ),
                  ),
                ),
              ]),
            ),
          )
          @bridge.call(@equipment_support.required(v_dot, "position"), "set", [
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.058))),
              @bridge.value(
                @bridge.number(@bridge.value(0.052)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_t) * @bridge.number(v_tau.val),
                          ),
                        ) *
                        @bridge.number(@bridge.value(2)),
                      ),
                      v_i,
                    ),
                  ]),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.051)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) * @bridge.number(v_tau.val),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                    v_i,
                  ),
                ]),
              ),
            ),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.306))),
              @bridge.value(
                @bridge.number(@bridge.value(0.6)) * @bridge.number(v_drift),
              ),
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_ions, "forEach", [
        @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(v_dot, "visible", v_extracting) |> ignore
          let v_travel : @bridge.V = @bridge.invoke(v_phase_at, [
            @bridge.value(2.45),
            v_i,
            @equipment_support.required(v_ions, "length"),
          ])
          @bridge.call(@equipment_support.required(v_dot, "position"), "set", [
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.037))),
              @bridge.value(
                @bridge.number(@bridge.value(1.16)) * @bridge.number(v_travel),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.112)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.value(
                        @bridge.number(v_i) * @bridge.number(@bridge.value(2.4)),
                      ),
                    ]),
                  ),
                ),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.68)) *
                      @bridge.number(v_travel),
                    ),
                  ),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.027)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [
                      @bridge.value(
                        @bridge.number(v_i) * @bridge.number(@bridge.value(2.4)),
                      ),
                    ]),
                  ),
                ),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.68)) *
                      @bridge.number(v_travel),
                    ),
                  ),
                ),
              ),
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_implant_transfer.val = @bridge.value((
    v_terminal : @bridge.V,
    v_end_y : @bridge.V,
    v_wafer_x : @bridge.V,
  ) => {
    let v_home : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(1.67)))
    let v_housing : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Implant terminal handling module"),
      v_wafer_x,
      v_end_y,
      @bridge.value(0),
    ])
    let v_gate : @bridge.V = @bridge.invoke(v_group.val, [
      v_housing,
      @bridge.value("Implant transfer slit gate"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(1.06))),
    ])
    @bridge.invoke(v_box.val, [
      v_gate,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(1.31),
      @bridge.value(0.083),
    ])
    |> ignore
    for
      item_93361 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_93361
      @bridge.invoke(v_box.val, [
        v_housing,
        @bridge.value("edge"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.18)),
        ),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1.06))),
        @bridge.value(0.11),
        @bridge.value(1.35),
        @bridge.value(0.21),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_housing,
        @bridge.value("frame"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.64)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.06))),
        @bridge.value(0.46),
        @bridge.value(0.1),
        @bridge.value(0.22),
      ])
      |> ignore
    }
    for
      item_93505 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.82))),
          @bridge.value(-@bridge.number(@bridge.value(1.31))),
        ]),
      ) {
      let v_z : @bridge.V = item_93505
      @bridge.invoke(v_box.val, [
        v_housing,
        @bridge.value("metal"),
        @bridge.value(0.2),
        @bridge.value(-@bridge.number(@bridge.value(0.67))),
        v_z,
        @bridge.value(0.35),
        @bridge.value(0.1),
        @bridge.value(0.4),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_housing,
      @bridge.value("rail"),
      @bridge.value(0.23),
      @bridge.value(-@bridge.number(@bridge.value(0.59))),
      @bridge.value(-@bridge.number(@bridge.value(1.43))),
      @bridge.value(0.13),
      @bridge.value(0.085),
      @bridge.value(0.87),
    ])
    |> ignore
    let v_shuttle : @bridge.V = @bridge.invoke(v_group.val, [
      v_housing,
      @bridge.value("Implant transfer fork"),
      @bridge.value(-@bridge.number(@bridge.value(0.09))),
      @bridge.value(-@bridge.number(@bridge.value(0.56))),
      v_home,
    ])
    @bridge.invoke(v_box.val, [
      v_shuttle,
      @bridge.value("frame"),
      @bridge.value(0.18),
      @bridge.value(-@bridge.number(@bridge.value(0.065))),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.08),
      @bridge.value(0.59),
    ])
    |> ignore
    for
      item_93750 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_93750
      @bridge.invoke(v_box.val, [
        v_shuttle,
        @bridge.value("metal"),
        @bridge.value(0.05),
        @bridge.value(0.086),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.25)),
        ),
        @bridge.value(0.072),
        @bridge.value(0.23),
        @bridge.value(0.083),
      ])
      |> ignore
      let v_pad : @bridge.V = @bridge.invoke(v_box.val, [
        v_shuttle,
        @bridge.value("ceramic"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.56)) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sqrt", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "pow", [
                        @bridge.value(0.575),
                        @bridge.value(2),
                      ]),
                    ) -
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "pow", [
                        @bridge.value(0.2),
                        @bridge.value(2),
                      ]),
                    ),
                  ),
                ]),
              ),
            ),
          ) -
          @bridge.number(@bridge.value(0.023)),
        ),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.2)),
        ),
        @bridge.value(0.072),
        @bridge.value(0.046),
        @bridge.value(0.072),
      ])
      @bridge.put(
        v_pad,
        "name",
        if @bridge.truth(@bridge.value(@bridge.equal(v_side, @bridge.value(1)))) {
          @bridge.value("Implant fork edge pad")
        } else {
          @bridge.value("Implant opposite edge pad")
        },
      )
      |> ignore
    }
    let v_dock : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Implant handoff datum"),
      v_wafer_x,
      v_end_y,
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_dock, "userData"),
      "transferHeight",
      @bridge.value(0),
    )
    |> ignore
    let v_wafer_target : @bridge.V = @bridge.invoke(v_point.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    return @bridge.value((
      v_phase : @bridge.V,
      v_gap : @bridge.V,
      v_selected : @bridge.V,
      v_sample : @bridge.V,
    ) => {
      let v_travel : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.5), "<=")),
        ) {
        @bridge.value(
          @bridge.number(v_phase) * @bridge.number(@bridge.value(2)),
        )
      } else {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_phase),
            ),
          ) *
          @bridge.number(@bridge.value(2)),
        )
      }
      let v_reach : @bridge.V = @bridge.invoke(v_step.val, [
        v_travel,
        @bridge.value(0.2),
        @bridge.value(0.76),
      ])
      let v_approach : @bridge.V = @bridge.invoke(v_step.val, [
        v_travel,
        @bridge.value(0.75),
        @bridge.value(0.89),
      ])
      let v_withdraw : @bridge.V = @bridge.invoke(v_step.val, [
        v_travel,
        @bridge.value(0.88),
        @bridge.value(1),
      ])
      @bridge.put(
        @equipment_support.required(v_gate, "position"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(0.31)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_travel,
                  @bridge.value(0.07),
                  @bridge.value(0.19),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_travel,
                  @bridge.value(0.9),
                  @bridge.value(1),
                ]),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_shuttle, "position"),
        "x",
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.09))),
              @bridge.value(
                @bridge.number(@bridge.value(0.13)) * @bridge.number(v_approach),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.25)) * @bridge.number(v_withdraw),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_shuttle, "position"),
        "z",
        if @bridge.truth(v_selected) {
          @bridge.value(
            @bridge.number(v_home) *
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_reach),
                ),
                v_withdraw,
              ),
            ),
          )
        } else {
          v_home
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_housing, "position"),
        "y",
        @bridge.add(
          v_end_y,
          @bridge.value(
            @bridge.number(@bridge.value(0.24)) * @bridge.number(v_gap),
          ),
        ),
      )
      |> ignore
      if @bridge.truth(v_selected) {
        @bridge.call(v_wafer_target, "set", [
          @bridge.value(
            @bridge.number(v_wafer_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.09)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(v_approach),
                  ),
                ),
              ),
            ),
          ),
          @bridge.add(
            v_end_y,
            @equipment_support.required(
              @equipment_support.required(v_dock, "userData"),
              "transferHeight",
            ),
          ),
          @bridge.value(
            @bridge.number(v_home) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_reach),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(
          @equipment_support.required(v_sample, "position"),
          "copy",
          [
            @bridge.call(
              @equipment_support.required(v_sample, "parent"),
              "worldToLocal",
              [@bridge.call(v_terminal, "localToWorld", [v_wafer_target])],
            ),
          ],
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_implant_angle_monitor.val = @bridge.value((
    v_terminal : @bridge.V,
    v_end_y : @bridge.V,
  ) => {
    let v_mount : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Implant vertical angle monitor"),
      @bridge.value(-@bridge.number(@bridge.value(0.315))),
      v_end_y,
      @bridge.value(0),
    ])
    let v_plates : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.065))),
        @bridge.value(0.065),
      ]),
      "map",
      [
        @bridge.value((v_x : @bridge.V, v_i : @bridge.V) => {
          let v_slit : @bridge.V = @bridge.invoke(v_group.val, [
            v_mount,
            if @bridge.truth(v_i) {
              @bridge.value("Implant vertical exit slit")
            } else {
              @bridge.value("Implant vertical entry slit")
            },
            v_x,
            @bridge.value(0),
            @bridge.value(0),
          ])
          for
            item_95067 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(1),
              ]),
            ) {
            let v_side : @bridge.V = item_95067
            @bridge.invoke(v_box.val, [
              v_slit,
              @bridge.value("metal"),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.061)),
              ),
              @bridge.value(0),
              @bridge.value(0.022),
              @bridge.value(0.088),
              @bridge.value(0.22),
            ])
            |> ignore
          }
          for
            item_95143 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(1),
              ]),
            ) {
            let v_side : @bridge.V = item_95143
            @bridge.invoke(v_box.val, [
              v_slit,
              @bridge.value("rail"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.105)),
              ),
              @bridge.value(0.027),
              @bridge.value(0.21),
              @bridge.value(0.026),
            ])
            |> ignore
          }
          return v_slit
        }),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_mount,
      @bridge.value("copper"),
      @bridge.value(0.1),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.025),
      @bridge.value(0.17),
      @bridge.value(0.2),
    ])
    |> ignore
    let v_witness : @bridge.V = @bridge.invoke(v_box.val, [
      v_mount,
      @bridge.value("lime"),
      @bridge.value(0.085),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.016),
      @bridge.value(0.05),
      @bridge.value(0.06),
    ])
    return @bridge.value((
      v_t : @bridge.V,
      v_active : @bridge.V,
      v_gap : @bridge.V,
      v_selected : @bridge.V,
    ) => {
      @bridge.put(v_mount, "visible", v_selected) |> ignore
      @bridge.put(
        @equipment_support.required(v_mount, "position"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.315)))) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.42)) * @bridge.number(v_gap),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_mount, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(0.18)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_t,
                  @bridge.value(0.17),
                  @bridge.value(0.8),
                ]),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_plates, @bridge.text(@bridge.value(0))),
          "position",
        ),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.065)))) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.12)) * @bridge.number(v_gap),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_plates, @bridge.text(@bridge.value(1))),
          "position",
        ),
        "x",
        @bridge.add(
          @bridge.value(0.065),
          @bridge.value(
            @bridge.number(@bridge.value(0.1)) * @bridge.number(v_gap),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_witness,
        "visible",
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @equipment_support.required(
                    @equipment_support.required(v_mount, "rotation"),
                    "z",
                  ),
                ]),
                @bridge.value(0.012),
                "<",
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @equipment_support.required(
                    @equipment_support.required(
                      @equipment_support.required(
                        v_plates,
                        @bridge.text(@bridge.value(1)),
                      ),
                      "position",
                    ),
                    "y",
                  ),
                ]),
                @bridge.value(0.016),
                "<",
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_implant_dose_map.val = @bridge.value((v_sample : @bridge.V) => {
    let v_record : @bridge.V = @bridge.invoke(v_group.val, [
      v_sample,
      @bridge.value("Implant dose profile"),
    ])
    @bridge.put(
      @equipment_support.required(v_record, "userData"),
      "lateralSlope",
      @bridge.value(0.028),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_record, "userData"),
      "verticalSlope",
      @bridge.value(0.022),
    )
    |> ignore
    let v_sites : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
        @bridge.value(0),
        @bridge.value(0.27),
      ]),
      "flatMap",
      [
        @bridge.value((v_y : @bridge.V, v_row : @bridge.V) => {
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(0),
              @bridge.value(1),
            ]),
            "map",
            [
              @bridge.value((v_column : @bridge.V) => {
                @bridge.list([
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.number(v_row) %
                                @bridge.number(@bridge.value(2)),
                              ),
                            ) {
                            @bridge.value(-@bridge.number(@bridge.value(1)))
                          } else {
                            @bridge.value(1)
                          },
                        ) *
                        @bridge.number(v_column),
                      ),
                    ) *
                    @bridge.number(@bridge.value(0.28)),
                  ),
                  v_y,
                ])
              }),
            ],
          )
        }),
      ],
    )
    let v_cells : @bridge.V = @bridge.call(v_sites, "map", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_95954 : @bridge.V = arg_0
        let v_z : @bridge.V = @equipment_support.required(group_95954, "0")
        let v_y : @bridge.V = @equipment_support.required(group_95954, "1")
        let v_cell : @bridge.V = @bridge.invoke(v_box.val, [
          v_record,
          @bridge.value("lime"),
          v_y,
          @bridge.value(0.047),
          v_z,
          @bridge.value(0.119),
          @bridge.value(0.01),
          @bridge.value(0.119),
        ])
        @bridge.put(
          v_cell,
          "name",
          @bridge.add(@bridge.value("Implant dose zone "), v_i),
        )
        |> ignore
        @bridge.put(
          v_cell,
          "material",
          @bridge.call(
            @equipment_support.required(v_cell, "material"),
            "clone",
            [],
          ),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(
            @equipment_support.required(v_cell, "material"),
            "emissive",
          ),
          "setHex",
          [@bridge.value(2309915)],
        )
        |> ignore
        return v_cell
      }),
    ])
    return @bridge.value((
      v_t : @bridge.V,
      v_active : @bridge.V,
      v_gap : @bridge.V,
      v_selected : @bridge.V,
    ) => {
      let v_sweep : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(9)) *
        @bridge.number(
          @bridge.invoke(v_step.val, [
            v_t,
            @bridge.value(0.02),
            @bridge.value(0.91),
          ]),
        ),
      )
      @bridge.put(v_record, "visible", v_selected) |> ignore
      @bridge.put(
        @equipment_support.required(v_record, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.26)) * @bridge.number(v_gap),
        ),
      )
      |> ignore
      for item_96307 in @bridge.entries(@bridge.call(v_cells, "entries", [])) {
        let group_96317 : @bridge.V = item_96307
        let v_i : @bridge.V = @equipment_support.required(group_96317, "0")
        let v_cell : @bridge.V = @equipment_support.required(group_96317, "1")
        let group_96360 : @bridge.V = @equipment_support.required(
          v_sites,
          @bridge.text(v_i),
        )
        let v_z : @bridge.V = @equipment_support.required(group_96360, "0")
        let v_y : @bridge.V = @equipment_support.required(group_96360, "1")
        let v_dose : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.add(
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_z) *
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_record, "userData"),
                      "lateralSlope",
                    ),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_y) *
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_record, "userData"),
                    "verticalSlope",
                  ),
                ),
              ),
            ),
          ) *
          @bridge.number(
            @bridge.call(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "clamp",
              [
                @bridge.value(@bridge.number(v_sweep) - @bridge.number(v_i)),
                @bridge.value(0),
                @bridge.value(1),
              ],
            ),
          ),
        )
        @bridge.put(
          @equipment_support.required(v_cell, "userData"),
          "normalizedDose",
          v_dose,
        )
        |> ignore
        @bridge.put(
          v_cell,
          "visible",
          @bridge.and_then(v_selected, () => {
            @bridge.alternative(@bridge.value(!@bridge.truth(v_active)), () => {
              @bridge.value(@bridge.compare(v_dose, @bridge.value(0), ">"))
            })
          }),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_cell, "material"),
          "emissiveIntensity",
          v_dose,
        )
        |> ignore
      }
      return @equipment_support.required(
        v_sites,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(8),
            @bridge.call(@bridge.global("Math"), "floor", [v_sweep]),
          ]),
        ),
      )
    })
  })
  // rotates to keep the chuck face square to the incident beam.
  v_implant_scan_arm.val = @bridge.value((
    v_terminal : @bridge.V,
    v_scan_center_y : @bridge.V,
  ) => {
    let v_shoulder : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Purion SCARA base joint"),
      @bridge.value(0.72),
      v_scan_center_y,
      @bridge.value(-@bridge.number(@bridge.value(0.89))),
    ])
    let v_upper_length : @bridge.V = @bridge.value(0.77)
    let v_lower_length : @bridge.V = @bridge.value(0.72)
    let v_upper : @bridge.V = @bridge.invoke(v_group.val, [
      v_shoulder,
      @bridge.value("Direct-drive upper scan link"),
    ])
    let v_elbow : @bridge.V = @bridge.invoke(v_group.val, [
      v_upper,
      @bridge.value("Direct-drive elbow joint"),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0),
      v_upper_length,
    ])
    let v_wrist : @bridge.V = @bridge.invoke(v_group.val, [
      v_elbow,
      @bridge.value("SCARA wrist tilt housing"),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0),
      v_lower_length,
    ])
    let v_datum : @bridge.V = @bridge.invoke(v_group.val, [
      v_wrist,
      @bridge.value("SCARA chuck attachment datum"),
      @bridge.value(-@bridge.number(@bridge.value(0.45))),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_shoulder,
      @bridge.value("frame"),
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0.205),
      @bridge.value(0.61),
      @bridge.value(0.49),
    ])
    |> ignore
    for
      item_97445 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.268))),
          @bridge.value(0.043),
        ]),
      ) {
      let v_z : @bridge.V = item_97445
      for
        item_97481 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.211))),
            @bridge.value(0.211),
          ]),
        ) {
        let v_y : @bridge.V = item_97481
        @bridge.invoke(v_disk.val, [
          v_shoulder,
          @bridge.value("metal"),
          @bridge.value(0.039),
          v_y,
          v_z,
          @bridge.value(0.048),
          @bridge.value(0.045),
          @bridge.value("x"),
          @bridge.value("pin"),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_disk.val, [
      v_shoulder,
      @bridge.value("edge"),
      @bridge.value(0.05),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.516),
      @bridge.value(0.15),
      @bridge.value("x"),
    ])
    |> ignore
    for
      item_97616 in @bridge.entries(
        @bridge.list([
          @bridge.list([v_upper, v_upper_length]),
          @bridge.list([v_elbow, v_lower_length]),
        ]),
      ) {
      let group_97627 : @bridge.V = item_97616
      let v_joint : @bridge.V = @equipment_support.required(group_97627, "0")
      let v_length : @bridge.V = @equipment_support.required(group_97627, "1")
      @bridge.invoke(v_disk.val, [
        v_joint,
        @bridge.value("metal"),
        @bridge.value(-@bridge.number(@bridge.value(0.01))),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.456),
        @bridge.value(0.194),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_joint,
        @bridge.value("edge"),
        @bridge.value(-@bridge.number(@bridge.value(0.122))),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.3),
        @bridge.value(0.047),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_joint,
        @bridge.value("rail"),
        @bridge.value(-@bridge.number(@bridge.value(0.155))),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.157),
        @bridge.value(0.041),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_joint,
        @bridge.value("edge"),
        @bridge.value(-@bridge.number(@bridge.value(0.025))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_length) * @bridge.number(@bridge.value(0.48)),
        ),
        @bridge.value(0.145),
        @bridge.value(0.251),
        @bridge.value(
          @bridge.number(v_length) * @bridge.number(@bridge.value(0.94)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_joint,
        @bridge.value("metal"),
        @bridge.value(-@bridge.number(@bridge.value(0.107))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_length) * @bridge.number(@bridge.value(0.51)),
        ),
        @bridge.value(0.045),
        @bridge.value(0.161),
        @bridge.value(
          @bridge.number(v_length) * @bridge.number(@bridge.value(0.85)),
        ),
      ])
      |> ignore
      for
        item_97965 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.19),
            @bridge.value(
              @bridge.number(v_length) - @bridge.number(@bridge.value(0.19)),
            ),
          ]),
        ) {
        let v_z : @bridge.V = item_97965
        @bridge.invoke(v_disk.val, [
          v_joint,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.138))),
          @bridge.value(0),
          v_z,
          @bridge.value(0.034),
          @bridge.value(0.02),
          @bridge.value("x"),
          @bridge.value("pin"),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_disk.val, [
      v_wrist,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.061))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.19),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_wrist,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.222))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.35),
      @bridge.value(0.169),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_wrist,
      @bridge.value("rail"),
      @bridge.value(-@bridge.number(@bridge.value(0.359))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.255),
      @bridge.value(0.115),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_wrist,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.42))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.281),
      @bridge.value(0.062),
      @bridge.value("x"),
    ])
    |> ignore
    return @bridge.value((v_target : @bridge.V) => {
      let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
      v_y.val = @bridge.value(
        @bridge.number(@equipment_support.required(v_target, "y")) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_shoulder, "position"),
            "y",
          ),
        ),
      )
      v_z.val = @bridge.value(
        @bridge.number(@equipment_support.required(v_target, "z")) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_shoulder, "position"),
            "z",
          ),
        ),
      )
      let v_d_squared : @bridge.V = @bridge.add(
        @bridge.value(@bridge.number(v_y.val) * @bridge.number(v_y.val)),
        @bridge.value(@bridge.number(v_z.val) * @bridge.number(v_z.val)),
      )
      let v_bend : @bridge.V = @bridge.value(
        -@bridge.number(
          @bridge.call(@bridge.global("Math"), "acos", [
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
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_d_squared) -
                          @bridge.number(
                            @bridge.call(@bridge.global("Math"), "pow", [
                              v_upper_length,
                              @bridge.value(2),
                            ]),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "pow", [
                          v_lower_length,
                          @bridge.value(2),
                        ]),
                      ),
                    ),
                  ) /
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(v_upper_length),
                        ),
                      ) *
                      @bridge.number(v_lower_length),
                    ),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(1),
              ],
            ),
          ]),
        ),
      )
      let v_lift : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "atan2", [v_y.val, v_z.val]),
        ) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "atan2", [
            @bridge.value(
              @bridge.number(v_lower_length) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_bend]),
              ),
            ),
            @bridge.add(
              v_upper_length,
              @bridge.value(
                @bridge.number(v_lower_length) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_bend]),
                ),
              ),
            ),
          ]),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_upper, "rotation"),
        "x",
        @bridge.value(-@bridge.number(v_lift)),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_elbow, "rotation"),
        "x",
        @bridge.value(-@bridge.number(v_bend)),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_wrist, "rotation"),
        "x",
        @bridge.add(v_lift, v_bend),
      )
      |> ignore
      return v_datum
    })
  })
  v_implant_matching_lenses.val = @bridge.value((
    v_parent : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_body : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Quadrupole doublet between analyzer and scanner"),
      @bridge.value(0.031),
      v_y,
      v_z,
    ])
    for
      item_98897 in @bridge.entries(
        @bridge.list([@bridge.value(0.02), @bridge.value(0.121)]),
      ) {
      let v_x : @bridge.V = item_98897
      let v_lens : @bridge.V = @bridge.invoke(v_group.val, [
        v_body,
        @bridge.value("Four-pole matching lens"),
        v_x,
      ])
      let v_yoke : @bridge.V = @bridge.invoke(v_group.val, [
        v_lens,
        @bridge.value("Quadrupole yoke ring"),
      ])
      @bridge.put(
        @equipment_support.required(v_yoke, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_arc.val, [
        v_yoke,
        @bridge.value("edge"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.203),
        @bridge.value(0.06),
        @bridge.value(0),
        v_tau.val,
        @bridge.value(0.062),
      ])
      |> ignore
      for
        item_99126 in @bridge.entries(
          @bridge.list([
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_tau.val) / @bridge.number(@bridge.value(4)),
            ),
            @bridge.value(
              @bridge.number(v_tau.val) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_tau.val),
                ),
              ) /
              @bridge.number(@bridge.value(4)),
            ),
          ]),
        ) {
        let v_a : @bridge.V = item_99126
        let v_pole : @bridge.V = @bridge.invoke(v_group.val, [
          v_lens,
          @bridge.value("Magnetic yoke pole"),
        ])
        @bridge.put(@equipment_support.required(v_pole, "rotation"), "x", v_a)
        |> ignore
        @bridge.invoke(v_box.val, [
          v_pole,
          @bridge.value("metal"),
          @bridge.value(0),
          @bridge.value(0.201),
          @bridge.value(0),
          @bridge.value(0.081),
          @bridge.value(0.083),
          @bridge.value(0.095),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_pole,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(0.226),
          @bridge.value(0),
          @bridge.value(0.087),
          @bridge.value(0.062),
          @bridge.value(0.141),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  // electron-flood cavity underneath; the chamber wall is sectioned here.
  v_implant_beam_tunnel.val = @bridge.value((
    v_terminal : @bridge.V,
    v_end_y : @bridge.V,
  ) => {
    let v_tunnel : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Sectioned process beam tunnel"),
      @bridge.value(-@bridge.number(@bridge.value(0.267))),
      v_end_y,
      @bridge.value(0),
    ])
    for
      item_99637 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
          @bridge.value(0.84),
        ]),
      ) {
      let v_z : @bridge.V = item_99637
      @bridge.invoke(v_box.val, [
        v_tunnel,
        @bridge.value("edge"),
        @bridge.value(-@bridge.number(@bridge.value(0.022))),
        @bridge.value(-@bridge.number(@bridge.value(0.057))),
        v_z,
        @bridge.value(0.323),
        @bridge.value(0.279),
        @bridge.value(0.066),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_tunnel,
        @bridge.value("metal"),
        @bridge.value(-@bridge.number(@bridge.value(0.006))),
        @bridge.value(0.091),
        v_z,
        @bridge.value(0.355),
        @bridge.value(0.082),
        @bridge.value(0.153),
      ])
      |> ignore
      for
        item_99777 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.13))),
            @bridge.value(0.13),
          ]),
        ) {
        let v_x : @bridge.V = item_99777
        @bridge.invoke(v_disk.val, [
          v_tunnel,
          @bridge.value("rail"),
          v_x,
          @bridge.value(0.142),
          v_z,
          @bridge.value(0.049),
          @bridge.value(0.041),
          @bridge.value("y"),
          @bridge.value("pin"),
        ])
        |> ignore
      }
    }
    let v_floor : @bridge.V = @bridge.invoke(v_rectangle.val, [
      @bridge.value(-@bridge.number(@bridge.value(0.181))),
      @bridge.value(0.119),
      @bridge.value(0.835),
    ])
    @bridge.invoke(v_bore.val, [
      v_floor,
      @bridge.value(-@bridge.number(@bridge.value(0.018))),
      @bridge.value(0),
      @bridge.value(0.075),
    ])
    |> ignore
    @bridge.invoke(v_horizontal_plate.val, [
      v_tunnel,
      @bridge.value("Beam tunnel floor with electron flood aperture"),
      @bridge.value("metal"),
      v_floor,
      @bridge.value(-@bridge.number(@bridge.value(0.195))),
      @bridge.value(0.052),
      @bridge.value(16),
    ])
    |> ignore
    let v_flood : @bridge.V = @bridge.invoke(v_group.val, [
      v_tunnel,
      @bridge.value("Shielded electron flood assembly"),
      @bridge.value(-@bridge.number(@bridge.value(0.018))),
      @bridge.value(-@bridge.number(@bridge.value(0.373))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_flood,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.088),
      @bridge.value(0.32),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.072),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_flood,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(0.131),
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0.057),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.0315),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_flood,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.159),
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0.038),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.0725),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_flood,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0.087),
      @bridge.value(0.141),
      @bridge.value(0.2),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_flood,
      @bridge.value("orange"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.22))),
          @bridge.value(0.196),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
          @bridge.value(0.27),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
          @bridge.value(-@bridge.number(@bridge.value(0.32))),
          @bridge.value(0.37),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.31))),
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
          @bridge.value(0.45),
        ]),
      ]),
      @bridge.value(0.027),
    ])
    |> ignore
    @bridge.missing
  })
  v_make_implant.val = @bridge.value(() => {
    let v_root : @bridge.V = @bridge.invoke(v_group.val, [
      @bridge.null_value,
      @bridge.value("IM-09 · Ion implantation"),
    ])
    let v_shell : @bridge.V = @bridge.invoke(v_implant_cover.val, [v_root])
    @bridge.invoke(v_base.val, [v_root, @bridge.value(7.7), @bridge.value(4)])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(1.17))),
      @bridge.value(0.26),
      @bridge.value(-@bridge.number(@bridge.value(2.382))),
      @bridge.value(2.64),
      @bridge.value(0.26),
      @bridge.value(0.84),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("rail"),
      @bridge.value(-@bridge.number(@bridge.value(1.17))),
      @bridge.value(0.41),
      @bridge.value(-@bridge.number(@bridge.value(2.382))),
      @bridge.value(2.54),
      @bridge.value(0.078),
      @bridge.value(0.84),
    ])
    |> ignore
    for
      item_100657 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.28))),
          @bridge.value(-@bridge.number(@bridge.value(0.06))),
        ]),
      ) {
      let v_x : @bridge.V = item_100657
      @bridge.invoke(v_disk.val, [
        v_root,
        @bridge.value("rubber"),
        v_x,
        @bridge.value(0.1),
        @bridge.value(-@bridge.number(@bridge.value(2.62))),
        @bridge.value(0.34),
        @bridge.value(0.17),
      ])
      |> ignore
    }
    let v_beam_y : @bridge.V = @bridge.value(1.88)
    let v_beam_z : @bridge.V = @bridge.value(0.45)
    let v_analyzer : @bridge.V = @bridge.invoke(v_implant_analyzer.val, [
      v_root, v_beam_y, v_beam_z,
    ])
    let v_source : @bridge.V = @bridge.invoke(
      v_group.val,
      @bridge.spread([
        @bridge.list([v_root]),
        @bridge.list([@bridge.value("Source and extraction stack")]),
        @bridge.call(
          @equipment_support.required(v_analyzer, "sourceAt"),
          "toArray",
          [],
        ),
      ]),
    )
    @bridge.put(
      @equipment_support.required(v_source, "rotation"),
      "y",
      @bridge.value(
        -@bridge.number(@equipment_support.required(v_analyzer, "turn")),
      ),
    )
    |> ignore
    @bridge.invoke(v_cabinet.val, [
      v_source,
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
      @bridge.value(-@bridge.number(@bridge.value(1.02))),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.83),
      @bridge.value(0.95),
      @bridge.value("orange"),
    ])
    |> ignore
    for
      item_101000 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.32))),
          @bridge.value(0.32),
        ]),
      ) {
      let v_z : @bridge.V = item_101000
      @bridge.invoke(v_box.val, [
        v_source,
        @bridge.value("rail"),
        @bridge.value(-@bridge.number(@bridge.value(0.21))),
        @bridge.value(-@bridge.number(@bridge.value(0.47))),
        v_z,
        @bridge.value(0.64),
        @bridge.value(0.3),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_source,
        @bridge.value("metal"),
        @bridge.value(-@bridge.number(@bridge.value(0.21))),
        @bridge.value(-@bridge.number(@bridge.value(0.62))),
        v_z,
        @bridge.value(0.74),
        @bridge.value(0.09),
        @bridge.value(0.2),
      ])
      |> ignore
      @bridge.invoke(v_mounts.val, [
        v_source,
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
          @bridge.value(0.03),
        ]),
        @bridge.list([v_z]),
        @bridge.value(-@bridge.number(@bridge.value(0.56))),
      ])
      |> ignore
    }
    let v_ion_source : @bridge.V = @bridge.invoke(v_ion_source_cutaway.val, [
      v_source,
    ])
    @bridge.invoke(v_implant_matching_lenses.val, [v_root, v_beam_y, v_beam_z])
    |> ignore
    let v_scan : @bridge.V = @bridge.invoke(v_implant_scanner.val, [
      v_root, v_beam_y, v_beam_z,
    ])
    let v_end_y : @bridge.V = @bridge.value(
      @bridge.number(v_beam_y) - @bridge.number(@bridge.value(0.235)),
    )
    let v_energy_filter : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Deceleration gap and angular energy filter"),
      @bridge.value(2.41),
      v_beam_y,
      v_beam_z,
    ])
    let v_upper_filter : @bridge.V = @bridge.invoke(v_group.val, [
      v_energy_filter,
      @bridge.value("Upper angular filter electrode"),
    ])
    for
      item_101512 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.172))),
          @bridge.value(-@bridge.number(@bridge.value(0.096))),
        ]),
      ) {
      let v_x : @bridge.V = item_101512
      for
        item_101549 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_101549
        @bridge.invoke(v_box.val, [
          v_energy_filter,
          @bridge.value("ceramic"),
          v_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.105)),
          ),
          @bridge.value(0),
          @bridge.value(0.03),
          @bridge.value(0.062),
          @bridge.value(1.66),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_energy_filter,
          @bridge.value("steel"),
          v_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.156)),
          ),
          @bridge.value(0),
          @bridge.value(0.037),
          @bridge.value(0.042),
          @bridge.value(1.74),
        ])
        |> ignore
      }
    }
    let v_lower_plate : @bridge.V = @bridge.invoke(v_box.val, [
      v_energy_filter,
      @bridge.value("copper"),
      @bridge.value(0.032),
      @bridge.value(-@bridge.number(@bridge.value(0.215))),
      @bridge.value(0),
      @bridge.value(0.249),
      @bridge.value(0.038),
      @bridge.value(1.65),
    ])
    @bridge.put(
      @equipment_support.required(v_lower_plate, "rotation"),
      "z",
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @bridge.invoke(v_box.val, [
          v_upper_filter,
          @bridge.value("copper"),
          @bridge.value(0.032),
          @bridge.value(0.072),
          @bridge.value(0),
          @bridge.value(0.249),
          @bridge.value(0.038),
          @bridge.value(1.65),
        ]),
        "rotation",
      ),
      "z",
      @bridge.value(-@bridge.number(@bridge.value(0.58))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_box.val, [
        v_energy_filter,
        @bridge.value("rubber"),
        @bridge.value(0.177),
        @bridge.value(0.029),
        @bridge.value(0),
        @bridge.value(0.072),
        @bridge.value(0.137),
        @bridge.value(1.65),
      ]),
      "name",
      @bridge.value("Undeflected neutral catcher"),
    )
    |> ignore
    for
      item_101993 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.859))),
          @bridge.value(0.859),
        ]),
      ) {
      let v_z : @bridge.V = item_101993
      @bridge.invoke(v_box.val, [
        v_energy_filter,
        @bridge.value("rail"),
        @bridge.value(0.004),
        @bridge.value(-@bridge.number(@bridge.value(0.064))),
        v_z,
        @bridge.value(0.37),
        @bridge.value(0.51),
        @bridge.value(0.077),
      ])
      |> ignore
    }
    let v_rejected_neutral : @bridge.V = @bridge.invoke(v_beam_line.val, [
      v_energy_filter,
      @bridge.value("Neutral path through deceleration gap"),
      @bridge.value("orange"),
      @bridge.list([
        @bridge.invoke(v_point.val, [
          @bridge.value(-@bridge.number(@bridge.value(0.202))),
          @bridge.value(0),
          @bridge.value(0),
        ]),
        @bridge.invoke(v_point.val, [
          @bridge.value(0.141),
          @bridge.value(0),
          @bridge.value(0),
        ]),
      ]),
      @bridge.value(0.85),
    ])
    @bridge.put(v_rejected_neutral, "frustumCulled", @bridge.value(false))
    |> ignore
    let v_neutral_positions : @bridge.V = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(v_rejected_neutral, "geometry"),
        "attributes",
      ),
      "position",
    )
    let v_neutral : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_energy_filter,
      @bridge.value("dot"),
      @bridge.value("orange"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.052),
      @bridge.value(0.052),
      @bridge.value(0.052),
    ])
    @bridge.put(v_neutral, "name", @bridge.value("Undeflected neutral witness"))
    |> ignore
    let v_vacuum : @bridge.V = @bridge.invoke(v_pump.val, [
      v_root,
      @bridge.value(0.96),
      @bridge.value(0.99),
      @bridge.value(0.46),
      @bridge.value(0.66),
    ])
    @bridge.invoke(v_tube.val, [
      v_root,
      @bridge.value("metal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.97),
          @bridge.value(0.98),
          @bridge.value(0.47),
        ]),
        @bridge.list([
          @bridge.value(0.97),
          @bridge.value(1.14),
          @bridge.value(0.47),
        ]),
        @bridge.list([
          @bridge.value(0.62),
          @bridge.value(1.32),
          @bridge.value(0.47),
        ]),
        @bridge.list([
          @bridge.value(0.6),
          @bridge.value(1.57),
          @bridge.value(0.44),
        ]),
      ]),
      @bridge.value(0.086),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_root,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.list([
          @bridge.value(1.15),
          @bridge.value(0.76),
          @bridge.value(0.58),
        ]),
        @bridge.list([
          @bridge.value(1.55),
          @bridge.value(0.64),
          @bridge.value(0.14),
        ]),
        @bridge.list([
          @bridge.value(1.84),
          @bridge.value(0.62),
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
        ]),
        @bridge.list([
          @bridge.value(2.21),
          @bridge.value(0.65),
          @bridge.value(-@bridge.number(@bridge.value(1.39))),
        ]),
      ]),
      @bridge.value(0.056),
    ])
    |> ignore
    let v_terminal : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Wafer end station"),
      @bridge.value(2.9),
      @bridge.value(0),
      @bridge.value(0.45),
    ])
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(2.65),
      @bridge.value(1),
      @bridge.value(-@bridge.number(@bridge.value(1.23))),
      @bridge.value(1.08),
      @bridge.value(1.1),
      @bridge.value(0.84),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_terminal,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.89),
      @bridge.value(0),
      @bridge.value(1.4),
      @bridge.value(0.83),
      @bridge.value(1.92),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_terminal,
      @bridge.value("rail"),
      @bridge.value(0.86),
      @bridge.value(1.73),
      @bridge.value(-@bridge.number(@bridge.value(0.9))),
      @bridge.value(0.17),
      @bridge.value(1.72),
      @bridge.value(0.36),
    ])
    |> ignore
    let v_carriage : @bridge.V = @bridge.invoke(v_group.val, [
      v_terminal,
      @bridge.value("Linear wafer stage"),
      @bridge.value(0.05),
      v_end_y,
      @bridge.value(0),
    ])
    @bridge.invoke(v_disk.val, [
      v_carriage,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.23),
      @bridge.value(0.26),
      @bridge.value("x"),
    ])
    |> ignore
    let v_sample : @bridge.V = @bridge.invoke(v_wafer.val, [
      v_carriage,
      @bridge.value(-@bridge.number(@bridge.value(0.155))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.15),
      @bridge.value("x"),
    ])
    @bridge.put(v_sample, "name", @bridge.value("Implant wafer")) |> ignore
    let v_surface : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_sample, "children"),
      @bridge.text(@bridge.value(1)),
    )
    let v_wafer_face_x : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_sample, "position"),
              "x",
            ),
          ) -
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_surface, "position"),
              "y",
            ),
          ),
        ),
      ) -
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_surface, "scale"),
              "y",
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
    )
    let v_wafer_radius : @bridge.V = @bridge.value(
      @bridge.number(
        @equipment_support.required(
          @equipment_support.required(v_surface, "scale"),
          "x",
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    let v_loading : @bridge.V = @bridge.invoke(v_implant_transfer.val, [
      v_terminal,
      v_end_y,
      @bridge.add(
        @equipment_support.required(
          @equipment_support.required(v_carriage, "position"),
          "x",
        ),
        @equipment_support.required(
          @equipment_support.required(v_sample, "position"),
          "x",
        ),
      ),
    ])
    let v_angle_monitor : @bridge.V = @bridge.invoke(
      v_implant_angle_monitor.val,
      [v_terminal, v_end_y],
    )
    let v_dose_map : @bridge.V = @bridge.invoke(v_implant_dose_map.val, [
      v_sample,
    ])
    let v_scan_arm : @bridge.V = @bridge.invoke(v_implant_scan_arm.val, [
      v_terminal, v_end_y,
    ])
    @bridge.invoke(v_scan_arm, [
      @equipment_support.required(v_carriage, "position"),
    ])
    |> ignore
    @bridge.invoke(v_implant_beam_tunnel.val, [v_terminal, v_end_y]) |> ignore
    let v_cup_x : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.25)),
    )
    let v_cup_offset : @bridge.V = @bridge.value(0.71)
    let v_dose_cups : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_z : @bridge.V = @bridge.value(
            @bridge.number(v_side) * @bridge.number(v_cup_offset),
          )
          let v_cup : @bridge.V = @bridge.invoke(v_group.val, [
            v_terminal,
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_side, @bridge.value(0), "<")),
              ) {
              @bridge.value("Negative-side Faraday cup")
            } else {
              @bridge.value("Positive-side Faraday cup")
            },
            v_cup_x,
            v_end_y,
            v_z,
          ])
          @bridge.put(
            @equipment_support.required(v_cup, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.invoke(v_disk.val, [
            v_cup,
            @bridge.value("edge"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.095))),
            @bridge.value(0),
            @bridge.value(0.21),
            @bridge.value(0.1),
          ])
          |> ignore
          @bridge.invoke(v_arc.val, [
            v_cup,
            @bridge.value("ceramic"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.004))),
            @bridge.value(0),
            @bridge.value(0.083),
            @bridge.value(0.08),
            @bridge.value(0),
            v_tau.val,
            @bridge.value(0.034),
          ])
          |> ignore
          @bridge.invoke(v_arc.val, [
            v_cup,
            @bridge.value("metal"),
            @bridge.value(0),
            @bridge.value(0.043),
            @bridge.value(0),
            @bridge.value(0.083),
            @bridge.value(0.037),
            @bridge.value(0),
            v_tau.val,
            @bridge.value(0.036),
          ])
          |> ignore
          let v_collector : @bridge.V = @bridge.invoke(v_disk.val, [
            v_cup,
            @bridge.value("copper"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.05))),
            @bridge.value(0),
            @bridge.value(0.155),
            @bridge.value(0.02),
          ])
          @bridge.put(
            v_collector,
            "name",
            @bridge.value("Faraday collector electrode"),
          )
          |> ignore
          let v_hit : @bridge.V = @bridge.invoke(v_disk.val, [
            v_cup,
            @bridge.value("lime"),
            @bridge.value(0),
            @bridge.value(0.016),
            @bridge.value(0),
            @bridge.value(0.087),
            @bridge.value(0.018),
            @bridge.value("y"),
            @bridge.value("pin"),
          ])
          @bridge.put(
            v_hit,
            "name",
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_side, @bridge.value(0), "<")),
              ) {
              @bridge.value("Negative side current sample")
            } else {
              @bridge.value("Positive side current sample")
            },
          )
          |> ignore
          @bridge.invoke(v_tube.val, [
            v_terminal,
            @bridge.value("copper"),
            @bridge.list([
              @bridge.list([
                @bridge.add(v_cup_x, @bridge.value(0.1)),
                v_end_y,
                v_z,
              ]),
              @bridge.list([
                @bridge.value(0.03),
                @bridge.value(
                  @bridge.number(v_end_y) - @bridge.number(@bridge.value(0.18)),
                ),
                v_z,
              ]),
              @bridge.list([@bridge.value(0.38), @bridge.value(1.36), v_z]),
              @bridge.list([
                @bridge.value(0.43),
                @bridge.value(1.13),
                @bridge.value(
                  @bridge.number(v_z) * @bridge.number(@bridge.value(0.71)),
                ),
              ]),
            ]),
            @bridge.value(0.033),
          ])
          |> ignore
          return v_hit
        }),
      ],
    )
    let v_dump_x : @bridge.V = @bridge.value(0.4)
    @bridge.invoke(v_box.val, [
      v_terminal,
      @bridge.value("rubber"),
      @bridge.add(v_dump_x, @bridge.value(0.08)),
      v_end_y,
      @bridge.value(0),
      @bridge.value(0.17),
      @bridge.value(0.33),
      @bridge.value(1.72),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_terminal,
      @bridge.value("ceramic"),
      v_dump_x,
      v_end_y,
      @bridge.value(0),
      @bridge.value(0.048),
      @bridge.value(0.16),
      @bridge.value(1.58),
    ])
    |> ignore
    let v_wafer_hit : @bridge.V = @bridge.invoke(v_disk.val, [
      v_terminal,
      @bridge.value("lime"),
      @bridge.value(0),
      v_end_y,
      @bridge.value(0),
      @bridge.value(0.061),
      @bridge.value(0.012),
      @bridge.value("x"),
      @bridge.value("pin"),
    ])
    @bridge.put(v_wafer_hit, "name", @bridge.value("Wafer scan spot")) |> ignore
    let v_scan_path : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferGeometry",
      ),
      [],
    )
    let v_scan_positions : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferAttribute",
      ),
      [
        @bridge.construct(@bridge.global("Float32Array"), [@bridge.value(126)]),
        @bridge.value(3),
      ],
    )
    @bridge.call(v_scan_path, "setAttribute", [
      @bridge.value("position"),
      v_scan_positions,
    ])
    |> ignore
    let v_scan_trace : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Line",
      ),
      [
        v_scan_path,
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "LineBasicMaterial",
          ),
          [
            @bridge.object([
              ("color", @equipment_support.required(v_palette.val, "lime")),
              ("transparent", @bridge.value(true)),
              ("opacity", @bridge.value(0.65)),
            ]),
          ],
        ),
      ],
    )
    @bridge.put(v_scan_trace, "frustumCulled", @bridge.value(false)) |> ignore
    @bridge.put(v_scan_trace, "name", @bridge.value("Terminal scan beam"))
    |> ignore
    @bridge.call(v_terminal, "add", [v_scan_trace]) |> ignore
    let v_moving_beam : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(14))]),
        @bridge.value(() => {
          @bridge.invoke(v_mesh.val, [
            v_terminal,
            @bridge.value("dot"),
            @bridge.value("lime"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.041),
            @bridge.value(0.041),
            @bridge.value(0.041),
          ])
        }),
      ],
    )
    @bridge.invoke(v_tube.val, [
      v_terminal,
      @bridge.value("orange"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.49),
          @bridge.value(1.38),
          @bridge.value(-@bridge.number(@bridge.value(0.57))),
        ]),
        @bridge.list([
          @bridge.value(0.57),
          @bridge.value(1.14),
          @bridge.value(-@bridge.number(@bridge.value(0.72))),
        ]),
        @bridge.list([
          @bridge.value(0.2),
          @bridge.value(0.67),
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(0.69),
          @bridge.value(-@bridge.number(@bridge.value(1.22))),
        ]),
      ]),
      @bridge.value(0.064),
    ])
    |> ignore
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      (
        "assemblies",
        @bridge.list([
          {
            let object_105365 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_105365,
              @bridge.invoke(v_focus.val, [
                @bridge.value("间接加热阴极与离子引出"),
                @bridge.value(
                  "灯丝在弧腔外加热阴极。电子在阴极与反射极之间运动，离子从侧缝经过引出、抑制和接地极。",
                ),
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_analyzer, "sourceAt"),
                    "x",
                  ),
                  @bridge.value(0.1),
                ),
                v_beam_y,
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_analyzer, "sourceAt"),
                    "z",
                  ),
                  @bridge.value(0.07),
                ),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_105365,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(1.88),
                @bridge.value(2.56),
                @bridge.value(-@bridge.number(@bridge.value(2.67))),
              ]),
            )
            |> ignore
            object_105365
          },
          {
            let object_105553 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_105553,
              @bridge.invoke(v_focus.val, [
                @bridge.value("110° 分析磁铁与解析狭缝"),
                @bridge.value(
                  "不同轨迹随弯道分开。绿色束流通过中心狭缝，橙色轨迹碰到两侧石墨挡片。",
                ),
                @bridge.value(-@bridge.number(@bridge.value(1.02))),
                v_beam_y,
                @bridge.value(-@bridge.number(@bridge.value(0.25))),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_105553,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(0.48),
                @bridge.value(3.24),
                @bridge.value(3.68),
              ]),
            )
            |> ignore
            object_105553
          },
          {
            let object_105695 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_105695,
              @bridge.invoke(v_focus.val, [
                @bridge.value("四极聚焦、扫描与平行校正"),
                @bridge.value(
                  "两组四极镜先整形束斑。扫描磁铁把束流扫成扇形，之后的两段磁铁以相反方向偏转，使束流平行出射。",
                ),
                @bridge.value(1.05),
                v_beam_y,
                @bridge.value(0.48),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_105695,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(0.63))),
                @bridge.value(2.98),
                @bridge.value(3.7),
              ]),
            )
            |> ignore
            object_105695
          },
          {
            let object_105846 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_105846,
              @bridge.invoke(v_focus.val, [
                @bridge.value("双连杆承片台与剂量监测"),
                @bridge.value(
                  "合格束流经屏蔽束道进入终端。双连杆带动晶圆上下扫描并保持片面朝向束流，两侧法拉第杯在片外取样。",
                ),
                @bridge.value(2.59),
                v_end_y,
                @bridge.value(0.45),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_105846,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(4.21),
                @bridge.value(3),
                @bridge.value(5.15),
              ]),
            )
            |> ignore
            object_105846
          },
          {
            let object_106003 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_106003,
              @bridge.invoke(v_focus.val, [
                @bridge.value("全束线与末端能量筛选"),
                @bridge.value(
                  "从离子源追踪到选质狭缝、两级校正和能量筛选。绿色束流向下偏转，橙色直行中性粒子被挡住。",
                ),
                @bridge.value(0.12),
                v_beam_y,
                @bridge.value(0.11),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_106003,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(0.31))),
                @bridge.value(5.1),
                @bridge.value(7.59),
              ]),
            )
            |> ignore
            object_106003
          },
          {
            let object_106147 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_106147,
              @bridge.invoke(v_focus.val, [
                @bridge.value("终端传片、落座与退叉"),
                @bridge.value(
                  "狭缝阀打开后托叉沿导向送片。片面与终端基准合拢后，托叉撤回，离开前关阀。",
                ),
                @bridge.value(2.79),
                @bridge.value(1.45),
                @bridge.value(-@bridge.number(@bridge.value(0.17))),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_106147,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(4))),
                @bridge.value(3.6),
                @bridge.value(4.2),
              ]),
            )
            |> ignore
            object_106147
          },
          {
            let object_106284 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_106284,
              @bridge.invoke(v_focus.val, [
                @bridge.value("纵向束角与双狭缝"),
                @bridge.value(
                  "转动两道窄缝，比较收集极前的束线方向与纵向基准。量规位置为模拟值。",
                ),
                @bridge.value(2.64),
                v_end_y,
                @bridge.value(0.45),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_106284,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(3.8))),
                @bridge.value(2.6),
                @bridge.value(3.8),
              ]),
            )
            |> ignore
            object_106284
          },
          {
            let object_106415 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_106415,
              @bridge.invoke(v_focus.val, [
                @bridge.value("九点剂量轮廓"),
                @bridge.value(
                  "按三条扫描带读出各点的归一化注入剂量。亮度表示模拟剂量。",
                ),
                @bridge.value(2.75),
                v_end_y,
                @bridge.value(0.45),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_106415,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(4.5))),
                @bridge.value(2.25),
                @bridge.value(4.2),
              ]),
            )
            |> ignore
            object_106415
          },
        ]),
      ),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          let v_t : @bridge.V = @bridge.invoke(v_live.val, [v_mode, v_phase])
          let v_gap : @bridge.V = @bridge.invoke(v_apart.val, [v_mode, v_phase])
          let v_whole : @bridge.V = @bridge.value(
            @bridge.equal(v_index, @bridge.value(4)),
          )
          let v_beam_on : @bridge.V = @bridge.value(
            @bridge.equal(v_mode, @bridge.value("run")),
          )
          let v_handling : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(5))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_angular : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(6))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_dose : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(7))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_vertical_test : @bridge.V = @bridge.and_then(v_angular, () =>
            v_beam_on)
          let v_dose_test : @bridge.V = @bridge.and_then(v_dose, () => v_beam_on)
          let group_106954 : @bridge.V = @bridge.invoke(v_dose_map, [
            v_t,
            v_dose_test,
            if @bridge.truth(v_dose) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_dose,
          ])
          let v_dose_z : @bridge.V = @equipment_support.required(
            group_106954, "0",
          )
          let v_dose_y : @bridge.V = @equipment_support.required(
            group_106954, "1",
          )
          @bridge.invoke(v_ion_source, [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
              ) {
              v_t
            } else if @bridge.truth(v_whole) {
              @bridge.value(0.55)
            } else {
              @bridge.value(0)
            },
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
            @bridge.and_then(v_beam_on, () => {
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                () => v_whole,
              )
            }),
          ])
          |> ignore
          @bridge.call(v_analyzer, "animate", [
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
                  () => v_whole,
                ),
              ) {
              v_t
            } else {
              @bridge.value(0)
            },
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
            @bridge.and_then(v_beam_on, () => {
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
                () => v_whole,
              )
            }),
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_vacuum, "rotation"),
            "y",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
              ) {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_tau.val) * @bridge.number(@bridge.value(3)),
                  ),
                ) *
                @bridge.number(v_t),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          let v_scan_height : @bridge.V = if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
                () => v_whole,
              ),
            ) {
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(0.42)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(v_t) * @bridge.number(v_tau.val),
                    ),
                  ]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.62)) * @bridge.number(v_gap),
              ),
            )
          } else {
            @bridge.value(0)
          }
          @bridge.put(
            @equipment_support.required(v_carriage, "position"),
            "y",
            @bridge.add(
              v_end_y,
              if @bridge.truth(v_dose_test) {
                @bridge.value(-@bridge.number(v_dose_y))
              } else {
                v_scan_height
              },
            ),
          )
          |> ignore
          @bridge.invoke(v_scan_arm, [
            @equipment_support.required(v_carriage, "position"),
          ])
          |> ignore
          @bridge.call(
            @equipment_support.required(v_sample, "position"),
            "set",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.155))),
              @bridge.value(0),
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.invoke(v_loading, [
            v_t,
            if @bridge.truth(v_handling) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_handling,
            v_sample,
          ])
          |> ignore
          @bridge.invoke(v_angle_monitor, [
            v_t,
            v_vertical_test,
            if @bridge.truth(v_angular) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_angular,
          ])
          |> ignore
          for item_107607 in @bridge.entries(v_dose_cups) {
            let v_reading : @bridge.V = item_107607
            @bridge.put(
              @equipment_support.required(
                @equipment_support.required(v_reading, "parent"),
                "position",
              ),
              "x",
              @bridge.value(
                @bridge.number(v_cup_x) -
                @bridge.number(
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
                    ) {
                    @bridge.value(
                      @bridge.number(@bridge.value(0.32)) *
                      @bridge.number(v_gap),
                    )
                  } else {
                    @bridge.value(0)
                  },
                ),
              ),
            )
            |> ignore
          }
          let v_scanning : @bridge.V = @bridge.alternative(
            @bridge.alternative(
              @bridge.and_then(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
                  () => v_whole,
                ),
                () => v_beam_on,
              ),
              () => v_vertical_test,
            ),
            () => v_dose_test,
          )
          let v_show_scan : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
            () => v_beam_on,
          )
          @bridge.invoke(v_scan, [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
            @bridge.alternative(v_show_scan, () => {
              @bridge.and_then(v_whole, () => v_beam_on)
            }),
          ])
          |> ignore
          let v_lateral : @bridge.V = if @bridge.truth(v_vertical_test) {
            @bridge.value(0)
          } else if @bridge.truth(v_dose_test) {
            v_dose_z
          } else {
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_cup_offset))) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_t) * @bridge.number(v_tau.val),
                      ),
                    ) *
                    @bridge.number(@bridge.value(4)),
                  ),
                ]),
              ),
            )
          }
          @bridge.put(
            @equipment_support.required(v_upper_filter, "position"),
            "y",
            if @bridge.truth(v_whole) {
              @bridge.value(
                @bridge.number(@bridge.value(0.48)) * @bridge.number(v_gap),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.put(
            v_rejected_neutral,
            "visible",
            @bridge.put(v_neutral, "visible", v_scanning),
          )
          |> ignore
          let v_neutral_z : @bridge.V = if @bridge.truth(v_scanning) {
            v_lateral
          } else {
            @bridge.value(0)
          }
          @equipment_shapes.dispatch_set_z(v_neutral_positions, "setZ", [
            @bridge.value(0),
            v_neutral_z,
          ])
          |> ignore
          @equipment_shapes.dispatch_set_z(v_neutral_positions, "setZ", [
            @bridge.value(1),
            v_neutral_z,
          ])
          |> ignore
          @bridge.put(v_neutral_positions, "needsUpdate", @bridge.value(true))
          |> ignore
          @bridge.call(
            @equipment_support.required(v_neutral, "position"),
            "set",
            [
              if @bridge.truth(v_scanning) {
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.202))),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.343)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_t) *
                            @bridge.number(@bridge.value(3)),
                          ),
                        ) %
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                )
              } else {
                @bridge.value(0)
              },
              @bridge.value(0),
              v_neutral_z,
            ],
          )
          |> ignore
          let v_y_at : @bridge.V = @bridge.value((v_x : @bridge.V) => {
            @bridge.value(
              @bridge.number(v_beam_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.235)) *
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_x,
                      @bridge.value(2.32),
                      @bridge.value(2.55),
                    ]),
                  ),
                ),
              ),
            )
          })
          let v_relative_y : @bridge.V = @bridge.value(
            @bridge.number(v_end_y) -
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_carriage, "position"),
                "y",
              ),
            ),
          )
          let v_hits_wafer : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "hypot", [
                v_relative_y, v_lateral,
              ]),
              v_wafer_radius,
              "<=",
            ),
          )
          let v_hits_cup : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "abs", [v_lateral]),
                  ) -
                  @bridge.number(v_cup_offset),
                ),
              ]),
              @bridge.value(0.08),
              "<",
            ),
          )
          let v_end_x : @bridge.V = if @bridge.truth(v_vertical_test) {
            @bridge.value(-@bridge.number(@bridge.value(0.215)))
          } else if @bridge.truth(v_hits_cup) {
            @bridge.add(v_cup_x, @bridge.value(0.04))
          } else if @bridge.truth(v_hits_wafer) {
            @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_carriage, "position"),
                "x",
              ),
              v_wafer_face_x,
            )
          } else {
            @bridge.value(
              @bridge.number(v_dump_x) - @bridge.number(@bridge.value(0.025)),
            )
          }
          @bridge.put(
            v_wafer_hit,
            "visible",
            @bridge.and_then(@bridge.and_then(v_scanning, () => v_hits_wafer), () => {
              @bridge.value(!@bridge.truth(v_vertical_test))
            }),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_wafer_hit, "position"),
            "set",
            [
              @bridge.value(
                @bridge.number(v_end_x) - @bridge.number(@bridge.value(0.013)),
              ),
              v_end_y,
              v_lateral,
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              v_dose_cups,
              @bridge.text(@bridge.value(0)),
            ),
            "visible",
            @bridge.and_then(@bridge.and_then(v_scanning, () => v_hits_cup), () => {
              @bridge.value(@bridge.compare(v_lateral, @bridge.value(0), "<"))
            }),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              v_dose_cups,
              @bridge.text(@bridge.value(1)),
            ),
            "visible",
            @bridge.and_then(@bridge.and_then(v_scanning, () => v_hits_cup), () => {
              @bridge.value(@bridge.compare(v_lateral, @bridge.value(0), ">"))
            }),
          )
          |> ignore
          @bridge.put(
            v_scan_trace,
            "visible",
            @bridge.alternative(v_scanning, () => v_show_scan),
          )
          |> ignore
          let v_start_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.25)) -
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_terminal, "position"),
                "x",
              ),
            ),
          )
          let v_finish_x : @bridge.V = if @bridge.truth(v_show_scan) {
            @bridge.value(
              @bridge.number(@bridge.value(2.48)) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_terminal, "position"),
                  "x",
                ),
              ),
            )
          } else {
            v_end_x
          }
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_109094 = true
            while true {
              if first_109094 {
                first_109094 = false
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
                      @equipment_support.required(v_scan_positions, "count"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_x : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "lerp",
                [
                  v_start_x,
                  v_finish_x,
                  @bridge.value(
                    @bridge.number(v_i) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @equipment_support.required(v_scan_positions, "count"),
                        ) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                ],
              )
              @bridge.call(v_scan_positions, "setXYZ", [
                v_i,
                v_x,
                @bridge.invoke(v_y_at, [
                  @bridge.add(
                    v_x,
                    @equipment_support.required(
                      @equipment_support.required(v_terminal, "position"),
                      "x",
                    ),
                  ),
                ]),
                @bridge.invoke(v_implant_scan_offset.val, [
                  @bridge.add(
                    v_x,
                    @equipment_support.required(
                      @equipment_support.required(v_terminal, "position"),
                      "x",
                    ),
                  ),
                  v_lateral,
                ]),
              ])
              |> ignore
            }
          }
          @bridge.put(v_scan_positions, "needsUpdate", @bridge.value(true))
          |> ignore
          @bridge.call(v_moving_beam, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
              let v_x : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "lerp",
                [
                  v_start_x,
                  v_finish_x,
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_t) *
                          @bridge.number(@bridge.value(2.4)),
                        ),
                        @bridge.value(
                          @bridge.number(v_i) /
                          @bridge.number(
                            @equipment_support.required(v_moving_beam, "length"),
                          ),
                        ),
                      ),
                    ) %
                    @bridge.number(@bridge.value(1)),
                  ),
                ],
              )
              @bridge.put(
                v_dot,
                "visible",
                @equipment_support.required(v_scan_trace, "visible"),
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(v_dot, "position"),
                "set",
                [
                  v_x,
                  @bridge.invoke(v_y_at, [
                    @bridge.add(
                      v_x,
                      @equipment_support.required(
                        @equipment_support.required(v_terminal, "position"),
                        "x",
                      ),
                    ),
                  ]),
                  @bridge.invoke(v_implant_scan_offset.val, [
                    @bridge.add(
                      v_x,
                      @equipment_support.required(
                        @equipment_support.required(v_terminal, "position"),
                        "x",
                      ),
                    ),
                    v_lateral,
                  ]),
                ],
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
  v_build_cutaway.val = @bridge.value((v_id : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("DP-02")))) {
      return @bridge.invoke(v_make_deposition.val, [])
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("ET-04")))) {
      return @bridge.invoke(v_make_etch.val, [])
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("IM-09")))) {
      return @bridge.invoke(v_make_implant.val, [])
    }
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("RangeError"), [
        @bridge.add(@bridge.value("Unknown vacuum-tool workshop "), v_id),
      ]),
    )
  })
  v_tau.val = @bridge.value(
    @bridge.number(@bridge.value(2)) *
    @bridge.number(@equipment_support.required(@bridge.global("Math"), "PI")),
  )
  v_palette.val = @bridge.object([
    ("shell", @bridge.value(15001306)),
    ("glass", @bridge.value(9418939)),
    ("enamel", @bridge.value(7574163)),
    ("frame", @bridge.value(4084825)),
    ("rail", @bridge.value(7771031)),
    ("metal", @bridge.value(11386050)),
    ("edge", @bridge.value(6651527)),
    ("rubber", @bridge.value(3161163)),
    ("ceramic", @bridge.value(15063485)),
    ("wafer", @bridge.value(9350606)),
    ("copper", @bridge.value(13533777)),
    ("orange", @bridge.value(13202760)),
    ("olive", @bridge.value(9083774)),
    ("teal", @bridge.value(5672595)),
    ("lavender", @bridge.value(9868990)),
    ("brass", @bridge.value(14201960)),
    ("blue", @bridge.value(4823504)),
    ("lime", @bridge.value(7920565)),
    ("purple", @bridge.value(11814865)),
  ])
  v_paint.val = @bridge.call(@bridge.global("Object"), "fromEntries", [
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "entries", [v_palette.val]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_658 : @bridge.V = arg_0
          let v_key : @bridge.V = @equipment_support.required(group_658, "0")
          let v_color : @bridge.V = @equipment_support.required(group_658, "1")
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
                  ("roughness", @bridge.value(0.63)),
                  (
                    "metalness",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_key, @bridge.value("metal")),
                        ),
                      ) {
                      @bridge.value(0.33)
                    } else {
                      @bridge.value(0.14)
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
          @bridge.value(40),
        ],
      ),
    ),
    (
      "pin",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CylinderGeometry",
        ),
        [
          @bridge.value(0.5),
          @bridge.value(0.5),
          @bridge.value(1),
          @bridge.value(8),
        ],
      ),
    ),
    (
      "dot",
      @equipment_shapes.sphere(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "SphereGeometry",
        ),
        [@bridge.value(0.5), @bridge.value(8), @bridge.value(6)],
      ),
    ),
  ])
  let _v_horizontal : @bridge.V = @bridge.construct(
    @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "Vector3",
    ),
    [@bridge.value(1), @bridge.value(0), @bridge.value(0)],
  )
  let _v_up : @bridge.V = @bridge.construct(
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
  let v_ease : @bridge.V = @bridge.value((v_t : @bridge.V) => {
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
      [v_t, @bridge.value(0), @bridge.value(1)],
    )
  })
  v_wave.val = @bridge.value((v_t : @bridge.V) => {
    @bridge.call(@bridge.global("Math"), "pow", [
      @bridge.call(@bridge.global("Math"), "sin", [
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(v_t),
        ),
      ]),
      @bridge.value(2),
    ])
  })
  v_step.val = @bridge.value((
    v_t : @bridge.V,
    v_start : @bridge.V,
    v_finish : @bridge.V,
  ) => {
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
      [v_t, v_start, v_finish],
    )
  })
  v_live.val = @bridge.value((v_mode : @bridge.V, v_phase : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.equal(v_mode, @bridge.value("run")))) {
      v_phase
    } else {
      @bridge.value(0)
    }
  })
  v_apart.val = @bridge.value((v_mode : @bridge.V, v_phase : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode, @bridge.value("assemble"))),
      ) {
      @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(@bridge.invoke(v_ease, [v_phase])),
      )
    } else {
      @bridge.value(0)
    }
  })
  v_focus.val = @bridge.value((
    v_name : @bridge.V,
    v_detail : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.object([
      ("name", v_name),
      ("detail", v_detail),
      ("target", @bridge.invoke(v_point.val, [v_x, v_y, v_z])),
    ])
  })
  @bridge.object([("buildCutaway", v_build_cutaway.val)])
}

///|
fn install_vacuum_parts(
  bindings : @bridge.V,
  v_tau : Ref[@bridge.V],
  v_paint : Ref[@bridge.V],
  v_geometry : Ref[@bridge.V],
  v_point : Ref[@bridge.V],
  v_wave : Ref[@bridge.V],
  v_step : Ref[@bridge.V],
  v_live : Ref[@bridge.V],
  v_apart : Ref[@bridge.V],
  v_focus : Ref[@bridge.V],
  v_group : Ref[@bridge.V],
  v_mesh : Ref[@bridge.V],
  v_box : Ref[@bridge.V],
  v_bore : Ref[@bridge.V],
  v_rectangle : Ref[@bridge.V],
  v_circular_profile : Ref[@bridge.V],
  v_extrude : Ref[@bridge.V],
  v_horizontal_plate : Ref[@bridge.V],
  v_disk : Ref[@bridge.V],
  v_tube : Ref[@bridge.V],
  v_arc : Ref[@bridge.V],
  v_beam_flange : Ref[@bridge.V],
  v_flange : Ref[@bridge.V],
  v_mounts : Ref[@bridge.V],
  v_cabinet : Ref[@bridge.V],
  v_base : Ref[@bridge.V],
  v_load_port : Ref[@bridge.V],
  v_deposition_cover : Ref[@bridge.V],
  v_etch_cover : Ref[@bridge.V],
  v_implant_cover : Ref[@bridge.V],
  v_wafer : Ref[@bridge.V],
  v_pump : Ref[@bridge.V],
  v_throttle_flanges : Ref[@bridge.V],
  v_etch_exhaust : Ref[@bridge.V],
  v_transfer_gate : Ref[@bridge.V],
  v_shower_face : Ref[@bridge.V],
  v_zoned_showerhead : Ref[@bridge.V],
  v_single_wafer_load_lock : Ref[@bridge.V],
  v_heated_pedestal : Ref[@bridge.V],
  v_indexing_collar : Ref[@bridge.V],
  v_deposition_index_drive : Ref[@bridge.V],
  v_make_deposition : Ref[@bridge.V],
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
    @bridge.method_if(v_parent, "add", [v_node]) |> ignore
    return v_node
  })
  v_mesh.val = @bridge.value((
    v_parent : @bridge.V,
    v_shape : @bridge.V,
    v_color : @bridge.V,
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
        @equipment_support.required(v_geometry.val, @bridge.text(v_shape)),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_color)),
                @bridge.value("string"),
              ),
            ),
          ) {
          @equipment_support.required(v_paint.val, @bridge.text(v_color))
        } else {
          v_color
        },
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
  v_bore.val = @bridge.value((
    v_shape : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
  ) => {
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
          v_x,
          @bridge.value(-@bridge.number(v_z)),
          v_radius,
          @bridge.value(0),
          v_tau.val,
          @bridge.value(true),
        ],
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_rectangle.val = @bridge.value((
    v_left : @bridge.V,
    v_right : @bridge.V,
    v_half_depth : @bridge.V,
  ) => {
    return @bridge.call(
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
              [v_left, @bridge.value(-@bridge.number(v_half_depth))],
            ),
            "lineTo",
            [v_right, @bridge.value(-@bridge.number(v_half_depth))],
          ),
          "lineTo",
          [v_right, v_half_depth],
        ),
        "lineTo",
        [v_left, v_half_depth],
      ),
      "closePath",
      [],
    )
  })
  v_circular_profile.val = @bridge.value((v_radius : @bridge.V) => {
    return @bridge.call(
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
        v_tau.val,
      ],
    )
  })
  v_extrude.val = @bridge.value((
    v_shape : @bridge.V,
    v_depth : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_curve_segments : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(12)
    })
    return @equipment_shapes.extrude(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        v_shape,
        @bridge.object([
          ("depth", v_depth),
          ("curveSegments", v_curve_segments),
          ("bevelEnabled", @bridge.value(false)),
        ]),
      ],
    )
  })
  v_horizontal_plate.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_color : @bridge.V,
    v_shape : @bridge.V,
    v_y : @bridge.V,
    v_depth : @bridge.V,
    v_segments : @bridge.V,
  ) => {
    let v_plate : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(v_extrude.val, [v_shape, v_depth, v_segments]),
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
      ],
    )
    @bridge.put(v_plate, "name", v_name) |> ignore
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
    @bridge.put(@equipment_support.required(v_plate, "position"), "y", v_y)
    |> ignore
    @bridge.call(v_parent, "add", [v_plate]) |> ignore
    return v_plate
  })
  v_disk.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_thickness : @bridge.V,
    arg_7 : @bridge.V,
    arg_8 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value("y"))
    let v_shape : @bridge.V = @bridge.defaulted(arg_8, () => {
      @bridge.value("drum")
    })
    let v_item : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_parent, v_shape, v_color, v_x, v_y, v_z, v_diameter, v_thickness, v_diameter,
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
  v_tube.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_path : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_radius : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(0.045)
    })
    let v_curve : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(v_path, "map", [
          @bridge.value((v_coords : @bridge.V) => {
            @bridge.invoke(
              v_point.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_coords]),
              ]),
            )
          }),
        ]),
      ],
    )
    let v_item : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_shapes.tube(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "TubeGeometry",
          ),
          [
            v_curve,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(8),
              @bridge.value(
                @bridge.number(@equipment_support.required(v_path, "length")) *
                @bridge.number(@bridge.value(5)),
              ),
            ]),
            v_radius,
            @bridge.value(8),
          ],
        ),
        @equipment_support.required(v_paint.val, @bridge.text(v_color)),
      ],
    )
    @bridge.call(v_parent, "add", [v_item]) |> ignore
    return v_curve
  })
  v_arc.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
    v_depth : @bridge.V,
    arg_7 : @bridge.V,
    arg_8 : @bridge.V,
    arg_9 : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value(0))
    let v_length : @bridge.V = @bridge.defaulted(arg_8, () => v_tau.val)
    let v_wall : @bridge.V = @bridge.defaulted(arg_9, () => @bridge.value(0.085))
    let v_core : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CylinderGeometry",
      ),
      [
        v_radius,
        v_radius,
        v_depth,
        @bridge.value(48),
        @bridge.value(1),
        @bridge.value(true),
        v_start,
        v_length,
      ],
    )
    let v_outer : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CylinderGeometry",
      ),
      [
        @bridge.add(v_radius, v_wall),
        @bridge.add(v_radius, v_wall),
        v_depth,
        @bridge.value(48),
        @bridge.value(1),
        @bridge.value(true),
        v_start,
        v_length,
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
    for item_3785 in @bridge.entries(@bridge.list([v_core, v_outer])) {
      let v_surface : @bridge.V = item_3785
      let v_node : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_surface, v_material],
      )
      @bridge.call(@equipment_support.required(v_node, "position"), "set", [
        v_x, v_y, v_z,
      ])
      |> ignore
      @bridge.call(v_parent, "add", [v_node]) |> ignore
    }
    let v_rim : @bridge.V = @bridge.construct(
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
            v_radius,
            @bridge.add(v_radius, v_wall),
            @bridge.value(48),
            @bridge.value(1),
            @bridge.value(
              @bridge.number(v_start) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            v_length,
          ],
        ),
        v_material,
      ],
    )
    @bridge.put(
      @equipment_support.required(v_rim, "rotation"),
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
    @bridge.call(@equipment_support.required(v_rim, "position"), "set", [
      v_x,
      @bridge.add(
        v_y,
        @bridge.value(
          @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
        ),
      ),
      v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_rim]) |> ignore
    return v_rim
  })
  v_beam_flange.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_diameter : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_bore_ratio : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(0.59)
    })
    let v_radius : @bridge.V = @bridge.value(
      @bridge.number(v_diameter) / @bridge.number(@bridge.value(2)),
    )
    let v_face : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "RingGeometry",
      ),
      [
        @bridge.value(@bridge.number(v_radius) * @bridge.number(v_bore_ratio)),
        v_radius,
        @bridge.value(28),
      ],
    )
    for
      item_4327 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_4327
      let v_rim : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_face, @equipment_support.required(v_paint.val, "edge")],
      )
      @bridge.put(
        @equipment_support.required(v_rim, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(v_side),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rim, "position"),
        "x",
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.059)),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_parent, "add", [v_rim]) |> ignore
    }
    let v_wall : @bridge.V = @bridge.construct(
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
            v_radius,
            v_radius,
            @bridge.value(0.118),
            @bridge.value(28),
            @bridge.value(1),
            @bridge.value(true),
          ],
        ),
        @equipment_support.required(v_paint.val, "edge"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_wall, "rotation"),
      "z",
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(@equipment_support.required(v_wall, "position"), "x", v_x)
    |> ignore
    @bridge.call(v_parent, "add", [v_wall]) |> ignore
    @bridge.invoke(v_flange.val, [
      v_parent,
      v_x,
      @bridge.value(0),
      @bridge.value(0),
      v_diameter,
      @bridge.value("x"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    @bridge.missing
  })
  v_flange.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    arg_5 : @bridge.V,
    arg_6 : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_5, () => @bridge.value("y"))
    let v_color : @bridge.V = @bridge.defaulted(arg_6, () => {
      @bridge.value("metal")
    })
    let v_with_face : @bridge.V = @bridge.defaulted(arg_7, () => {
      @bridge.value(true)
    })
    if @bridge.truth(v_with_face) {
      @bridge.invoke(v_disk.val, [
        v_parent,
        v_color,
        v_x,
        v_y,
        v_z,
        v_diameter,
        @bridge.value(0.095),
        v_axis,
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_parent,
        @bridge.value("rubber"),
        v_x,
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
          ) {
          @bridge.add(v_y, @bridge.value(0.06))
        } else {
          v_y
        },
        v_z,
        @bridge.value(
          @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.83)),
        ),
        @bridge.value(0.04),
        v_axis,
      ])
      |> ignore
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_5011 = true
      while true {
        if first_5011 {
          first_5011 = false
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
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_tau.val) * @bridge.number(v_i)),
          ) /
          @bridge.number(@bridge.value(12)),
        )
        let v_u : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])) *
              @bridge.number(v_diameter),
            ),
          ) *
          @bridge.number(@bridge.value(0.445)),
        )
        let v_v : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])) *
              @bridge.number(v_diameter),
            ),
          ) *
          @bridge.number(@bridge.value(0.445)),
        )
        let v_dx : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
          ) {
          @bridge.value(0.059)
        } else {
          v_u
        }
        let v_dy : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
          ) {
          @bridge.value(0.059)
        } else {
          v_v
        }
        let v_dz : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
          ) {
          @bridge.value(0.059)
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
          ) {
          v_u
        } else {
          v_v
        }
        @bridge.invoke(v_disk.val, [
          v_parent,
          @bridge.value("edge"),
          @bridge.add(v_x, v_dx),
          @bridge.add(v_y, v_dy),
          @bridge.add(v_z, v_dz),
          @bridge.value(0.065),
          @bridge.value(0.046),
          v_axis,
          @bridge.value("pin"),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_mounts.val = @bridge.value((
    v_parent : @bridge.V,
    v_xs : @bridge.V,
    v_zs : @bridge.V,
    v_y : @bridge.V,
  ) => {
    for item_5420 in @bridge.entries(v_xs) {
      let v_x : @bridge.V = item_5420
      for item_5440 in @bridge.entries(v_zs) {
        let v_z : @bridge.V = item_5440
        @bridge.invoke(v_disk.val, [
          v_parent,
          @bridge.value("metal"),
          v_x,
          v_y,
          v_z,
          @bridge.value(0.088),
          @bridge.value(0.045),
          @bridge.value("y"),
          @bridge.value("pin"),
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
    arg_7 : @bridge.V,
  ) => {
    let v_indicator : @bridge.V = @bridge.defaulted(arg_7, () => {
      @bridge.value("teal")
    })
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("frame"),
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
      @bridge.value("enamel"),
      v_x,
      v_y,
      @bridge.add(
        @bridge.add(
          v_z,
          @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.value(0.02),
      ),
      @bridge.value(@bridge.number(v_w) - @bridge.number(@bridge.value(0.085))),
      @bridge.value(@bridge.number(v_h) - @bridge.number(@bridge.value(0.1))),
      @bridge.value(0.055),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("rubber"),
      @bridge.value(
        @bridge.number(v_x) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_w) * @bridge.number(@bridge.value(0.15)),
          ),
        ),
      ),
      @bridge.add(
        v_y,
        @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.21))),
      ),
      @bridge.add(
        @bridge.add(
          v_z,
          @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.value(0.055),
      ),
      @bridge.value(@bridge.number(v_w) * @bridge.number(@bridge.value(0.52))),
      @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.2))),
      @bridge.value(0.033),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      v_indicator,
      @bridge.value(
        @bridge.number(v_x) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_w) * @bridge.number(@bridge.value(0.15)),
          ),
        ),
      ),
      @bridge.add(
        v_y,
        @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.21))),
      ),
      @bridge.add(
        @bridge.add(
          v_z,
          @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.value(0.081),
      ),
      @bridge.value(@bridge.number(v_w) * @bridge.number(@bridge.value(0.41))),
      @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.11))),
      @bridge.value(0.025),
    ])
    |> ignore
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_5888 = true
      while true {
        if first_5888 {
          first_5888 = false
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
            @bridge.value(@bridge.compare(v_index, @bridge.value(7), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("edge"),
          @bridge.add(
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_w) * @bridge.number(@bridge.value(0.26)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_index) * @bridge.number(v_w)),
              ) *
              @bridge.number(@bridge.value(0.085)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) * @bridge.number(@bridge.value(0.19)),
              ),
            ),
          ),
          @bridge.add(
            @bridge.add(
              v_z,
              @bridge.value(
                @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.value(0.063),
          ),
          @bridge.value(
            @bridge.number(v_w) * @bridge.number(@bridge.value(0.045)),
          ),
          @bridge.value(
            @bridge.number(v_h) * @bridge.number(@bridge.value(0.2)),
          ),
          @bridge.value(0.029),
        ])
        |> ignore
      }
    }
    for
      item_6049 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_v : @bridge.V = item_6049
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("metal"),
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_v) * @bridge.number(v_w)),
            ) *
            @bridge.number(@bridge.value(0.39)),
          ),
        ),
        v_y,
        @bridge.add(
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
            ),
          ),
          @bridge.value(0.091),
        ),
        @bridge.value(0.058),
        @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.24))),
        @bridge.value(0.062),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_base.val = @bridge.value((
    v_parent : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.26),
      @bridge.value(0),
      v_width,
      @bridge.value(0.26),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.41),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.09)),
      ),
      @bridge.value(0.078),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.09)),
      ),
    ])
    |> ignore
    for
      item_6318 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_x : @bridge.V = item_6318
      for
        item_6343 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_z : @bridge.V = item_6343
        @bridge.invoke(v_disk.val, [
          v_parent,
          @bridge.value("rubber"),
          @bridge.value(
            @bridge.number(v_x) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.25)),
              ),
            ),
          ),
          @bridge.value(0.1),
          @bridge.value(
            @bridge.number(v_z) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.22)),
              ),
            ),
          ),
          @bridge.value(0.46),
          @bridge.value(0.17),
        ])
        |> ignore
        @bridge.invoke(v_disk.val, [
          v_parent,
          @bridge.value("metal"),
          @bridge.value(
            @bridge.number(v_x) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.25)),
              ),
            ),
          ),
          @bridge.value(0.19),
          @bridge.value(
            @bridge.number(v_z) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.22)),
              ),
            ),
          ),
          @bridge.value(0.25),
          @bridge.value(0.042),
        ])
        |> ignore
      }
    }
    for
      item_6554 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_z : @bridge.V = item_6554
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("teal"),
        @bridge.value(0),
        @bridge.value(0.295),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_z) * @bridge.number(v_depth)),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.93)),
        ),
        @bridge.value(0.12),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_load_port.val = @bridge.value((
    v_bank : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_tone : @bridge.V,
  ) => {
    let v_port : @bridge.V = @bridge.invoke(v_group.val, [
      v_bank,
      @bridge.value("FOUP load port"),
      @bridge.value(0),
      @bridge.value(0),
      v_z,
    ])
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("frame"),
      @bridge.value(0.04),
      @bridge.value(1.34),
      @bridge.value(0),
      @bridge.value(0.115),
      @bridge.value(1.42),
      v_width,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("metal"),
      @bridge.value(0.18),
      @bridge.value(1.39),
      @bridge.value(0),
      @bridge.value(0.38),
      @bridge.value(0.05),
      @bridge.add(v_width, @bridge.value(0.055)),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("shell"),
      @bridge.value(0.09),
      @bridge.value(0.87),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0.7),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.9)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("rubber"),
      @bridge.value(0.11),
      @bridge.value(1.81),
      @bridge.value(0),
      @bridge.value(0.038),
      @bridge.value(0.59),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.9)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("edge"),
      @bridge.value(0.16),
      @bridge.value(1.73),
      @bridge.value(0),
      @bridge.value(0.065),
      @bridge.value(0.58),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.77)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      v_tone,
      @bridge.value(0.3),
      @bridge.value(1.68),
      @bridge.value(0),
      @bridge.value(0.25),
      @bridge.value(0.46),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.61)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("rubber"),
      @bridge.value(0.44),
      @bridge.value(1.67),
      @bridge.value(0),
      @bridge.value(0.035),
      @bridge.value(0.37),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.49)),
      ),
    ])
    |> ignore
    for
      item_7148 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_7148
      for
        item_7181 in @bridge.entries(
          @bridge.list([
            @bridge.value(1.51),
            @bridge.value(1.63),
            @bridge.value(1.75),
            @bridge.value(1.87),
          ]),
        ) {
        let v_y : @bridge.V = item_7181
        @bridge.invoke(v_box.val, [
          v_port,
          @bridge.value("edge"),
          @bridge.value(0.31),
          v_y,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_side) * @bridge.number(v_width)),
            ) *
            @bridge.number(@bridge.value(0.31)),
          ),
          @bridge.value(0.225),
          @bridge.value(0.027),
          @bridge.value(0.027),
        ])
        |> ignore
      }
      @bridge.invoke(v_disk.val, [
        v_port,
        @bridge.value("metal"),
        @bridge.value(0.164),
        @bridge.value(1.42),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_side) * @bridge.number(v_width)),
          ) *
          @bridge.number(@bridge.value(0.393)),
        ),
        @bridge.value(0.055),
        @bridge.value(0.029),
        @bridge.value("y"),
        @bridge.value("pin"),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("frame"),
      @bridge.value(0.33),
      @bridge.value(1.944),
      @bridge.value(0),
      @bridge.value(0.147),
      @bridge.value(0.05),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.21)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("lime"),
      @bridge.value(0.117),
      @bridge.value(2.065),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.31)),
      ),
      @bridge.value(0.022),
      @bridge.value(0.026),
      @bridge.value(0.073),
    ])
    |> ignore
    @bridge.missing
  })
  // process cabinets and upper utility elbows. This closes the modeled QSM.
  v_deposition_cover.val = @bridge.value((v_parent : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("VECTOR QSM enclosure and EFEM"),
    ])
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(0.25),
        @bridge.value(0.75),
      ]),
    )
    |> ignore
    let v_bank : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Front-end handling module"),
      @bridge.value(-@bridge.number(@bridge.value(3.52))),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_bank, "rotation"),
      "y",
      @equipment_support.required(@bridge.global("Math"), "PI"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(1.87),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(2.69),
      @bridge.value(3.92),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(0.45))),
      @bridge.value(3.23),
      @bridge.value(0),
      @bridge.value(1.14),
      @bridge.value(0.145),
      @bridge.value(3.99),
    ])
    |> ignore
    for
      item_8010 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.8))),
          @bridge.value(1.8),
        ]),
      ) {
      let v_z : @bridge.V = item_8010
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("shell"),
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(1.88),
        v_z,
        @bridge.value(0.94),
        @bridge.value(2.7),
        @bridge.value(0.31),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("orange"),
        @bridge.value(0),
        @bridge.value(1.89),
        v_z,
        @bridge.value(0.032),
        @bridge.value(0.79),
        @bridge.value(0.15),
      ])
      |> ignore
    }
    for
      item_8158 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.06))),
          @bridge.value(0),
          @bridge.value(1.06),
        ]),
      ) {
      let v_z : @bridge.V = item_8158
      @bridge.invoke(v_load_port.val, [
        v_bank,
        v_z,
        @bridge.value(0.91),
        @bridge.value("orange"),
      ])
      |> ignore
    }
    let v_qsm : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Quad-station process service panels"),
      @bridge.value(0.51),
    ])
    @bridge.invoke(v_box.val, [
      v_qsm,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(3.03),
      @bridge.value(0),
      @bridge.value(5.64),
      @bridge.value(0.15),
      @bridge.value(4.38),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_qsm,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(1.78),
      @bridge.value(-@bridge.number(@bridge.value(2.16))),
      @bridge.value(5.61),
      @bridge.value(2.53),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_qsm,
      @bridge.value("frame"),
      @bridge.value(2.78),
      @bridge.value(1.78),
      @bridge.value(0),
      @bridge.value(0.12),
      @bridge.value(2.53),
      @bridge.value(4.34),
    ])
    |> ignore
    for
      item_8451 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.11))),
          @bridge.value(2.11),
        ]),
      ) {
      let v_z : @bridge.V = item_8451
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("shell"),
        @bridge.value(-@bridge.number(@bridge.value(3.18))),
        @bridge.value(1.777),
        v_z,
        @bridge.value(0.81),
        @bridge.value(2.5),
        @bridge.value(0.13),
      ])
      |> ignore
    }
    for
      item_8528 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.82))),
            @bridge.value(1.73),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.01))),
            @bridge.value(1.8),
          ]),
          @bridge.list([@bridge.value(1.82), @bridge.value(1.74)]),
        ]),
      ) {
      let group_8539 : @bridge.V = item_8528
      let v_x : @bridge.V = @equipment_support.required(group_8539, "0")
      let v_width : @bridge.V = @equipment_support.required(group_8539, "1")
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("frame"),
        v_x,
        @bridge.value(1.8),
        @bridge.value(2.117),
        v_width,
        @bridge.value(2.46),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("metal"),
        v_x,
        @bridge.value(2.56),
        @bridge.value(2.21),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.79)),
        ),
        @bridge.value(0.47),
        @bridge.value(0.052),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("edge"),
        v_x,
        @bridge.value(0.875),
        @bridge.value(2.213),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.71)),
        ),
        @bridge.value(0.45),
        @bridge.value(0.057),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("rubber"),
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.34)),
          ),
        ),
        @bridge.value(1.72),
        @bridge.value(2.243),
        @bridge.value(0.078),
        @bridge.value(0.31),
        @bridge.value(0.076),
      ])
      |> ignore
      let mut v_slot : @bridge.V = @bridge.value(0)
      let mut first_8841 = true
      while true {
        if first_8841 {
          first_8841 = false
        } else {
          ({
            let prior = v_slot
            ({
              v_slot = @bridge.add(v_slot, @bridge.value(1))
              v_slot
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_slot, @bridge.value(5), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_qsm,
          @bridge.value("frame"),
          v_x,
          @bridge.add(
            @bridge.value(0.744),
            @bridge.value(
              @bridge.number(v_slot) * @bridge.number(@bridge.value(0.065)),
            ),
          ),
          @bridge.value(2.246),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.58)),
          ),
          @bridge.value(0.018),
          @bridge.value(0.027),
        ])
        |> ignore
      }
    }
    for
      item_8939 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.19))),
          @bridge.value(1.22),
        ]),
      ) {
      let v_x : @bridge.V = item_8939
      @bridge.invoke(v_box.val, [
        v_qsm,
        @bridge.value("frame"),
        v_x,
        @bridge.value(3.23),
        @bridge.value(-@bridge.number(@bridge.value(0.66))),
        @bridge.value(1.17),
        @bridge.value(0.32),
        @bridge.value(0.73),
      ])
      |> ignore
      for
        item_9029 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.89))),
            @bridge.value(-@bridge.number(@bridge.value(0.39))),
          ]),
        ) {
        let v_z : @bridge.V = item_9029
        @bridge.invoke(v_tube.val, [
          v_qsm,
          @bridge.value("metal"),
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.34)),
              ),
              @bridge.value(3.16),
              v_z,
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.34)),
              ),
              @bridge.value(3.44),
              v_z,
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.21)),
              ),
              @bridge.value(3.6),
              v_z,
            ]),
            @bridge.list([
              @bridge.add(v_x, @bridge.value(0.18)),
              @bridge.value(3.6),
              v_z,
            ]),
            @bridge.list([
              @bridge.add(v_x, @bridge.value(0.36)),
              @bridge.value(3.45),
              v_z,
            ]),
            @bridge.list([
              @bridge.add(v_x, @bridge.value(0.39)),
              @bridge.value(3.24),
              v_z,
            ]),
          ]),
          @bridge.value(0.071),
        ])
        |> ignore
      }
    }
    return v_shell
  })
  v_etch_cover.val = @bridge.value((v_parent : @bridge.V, v_center : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Kiyo process module covers"),
    ])
    let v_cover : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Symmetric process head enclosure"),
      v_center,
    ])
    @bridge.invoke(v_disk.val, [
      v_cover,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(2.08),
      @bridge.value(0),
      @bridge.value(3.14),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cover,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(2.37),
      @bridge.value(0),
      @bridge.value(2.9),
      @bridge.value(0.46),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cover,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(2.63),
      @bridge.value(0),
      @bridge.value(2.97),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cover,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(2.82),
      @bridge.value(0),
      @bridge.value(2.63),
      @bridge.value(0.34),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_cover,
      @bridge.value(0),
      @bridge.value(2.653),
      @bridge.value(0),
      @bridge.value(2.82),
      @bridge.value("y"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    @bridge.invoke(v_mounts.val, [
      v_cover,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0.64),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.61))),
        @bridge.value(0.61),
      ]),
      @bridge.value(3.17),
    ])
    |> ignore
    for
      item_9666 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
          @bridge.value(0.84),
        ]),
      ) {
      let v_z : @bridge.V = item_9666
      @bridge.invoke(v_box.val, [
        v_cover,
        @bridge.value("edge"),
        @bridge.value(0),
        @bridge.value(3.07),
        v_z,
        @bridge.value(1.71),
        @bridge.value(0.22),
        @bridge.value(0.34),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        @bridge.value("shell"),
        @bridge.value(0),
        @bridge.value(3.47),
        v_z,
        @bridge.value(0.63),
        @bridge.value(0.69),
        @bridge.value(0.44),
      ])
      |> ignore
      for
        item_9804 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.56))),
            @bridge.value(0.56),
          ]),
        ) {
        let v_x : @bridge.V = item_9804
        @bridge.invoke(v_box.val, [
          v_cover,
          @bridge.value("rubber"),
          v_x,
          @bridge.value(3.24),
          v_z,
          @bridge.value(0.11),
          @bridge.value(0.24),
          @bridge.value(0.084),
        ])
        |> ignore
      }
    }
    for
      item_9888 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_z : @bridge.V = item_9888
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("frame"),
        v_center,
        @bridge.value(1.18),
        @bridge.value(@bridge.number(v_z) * @bridge.number(@bridge.value(1.48))),
        @bridge.value(3.26),
        @bridge.value(1.46),
        @bridge.value(0.092),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("metal"),
        v_center,
        @bridge.value(1.82),
        @bridge.value(
          @bridge.number(v_z) * @bridge.number(@bridge.value(1.548)),
        ),
        @bridge.value(3.18),
        @bridge.value(0.23),
        @bridge.value(0.067),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("edge"),
        v_center,
        @bridge.value(1.05),
        @bridge.value(
          @bridge.number(v_z) * @bridge.number(@bridge.value(1.531)),
        ),
        @bridge.value(2.67),
        @bridge.value(0.73),
        @bridge.value(0.043),
      ])
      |> ignore
    }
    let v_transfer : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Vacuum transfer and front control panel"),
      @bridge.value(-@bridge.number(@bridge.value(2.49))),
    ])
    @bridge.invoke(v_box.val, [
      v_transfer,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(1.49),
      @bridge.value(0),
      @bridge.value(2.1),
      @bridge.value(2.09),
      @bridge.value(2.72),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_transfer,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(2.55),
      @bridge.value(0),
      @bridge.value(2.13),
      @bridge.value(0.14),
      @bridge.value(2.76),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_transfer,
      @bridge.value("rubber"),
      @bridge.value(-@bridge.number(@bridge.value(0.47))),
      @bridge.value(2.06),
      @bridge.value(1.382),
      @bridge.value(0.85),
      @bridge.value(0.47),
      @bridge.value(0.051),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_transfer,
      @bridge.value("glass"),
      @bridge.value(-@bridge.number(@bridge.value(0.47))),
      @bridge.value(2.06),
      @bridge.value(1.414),
      @bridge.value(0.71),
      @bridge.value(0.35),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_transfer,
      @bridge.value("orange"),
      @bridge.value(0.51),
      @bridge.value(2.06),
      @bridge.value(1.4),
      @bridge.value(0.106),
      @bridge.value(0.11),
      @bridge.value(0.064),
    ])
    |> ignore
    let v_services : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("RF and vacuum service cabinet"),
      @bridge.value(2.91),
    ])
    @bridge.invoke(v_box.val, [
      v_services,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(1.72),
      @bridge.value(0),
      @bridge.value(0.96),
      @bridge.value(2.57),
      @bridge.value(3.22),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_services,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(3.01),
      @bridge.value(0),
      @bridge.value(1.01),
      @bridge.value(0.15),
      @bridge.value(3.24),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_services,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(1.22),
      @bridge.value(1.634),
      @bridge.value(0.74),
      @bridge.value(1.03),
      @bridge.value(0.056),
    ])
    |> ignore
    {
      let mut v_slot : @bridge.V = @bridge.value(0)
      let mut first_10655 = true
      while true {
        if first_10655 {
          first_10655 = false
        } else {
          ({
            let prior = v_slot
            ({
              v_slot = @bridge.add(v_slot, @bridge.value(1))
              v_slot
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_slot, @bridge.value(7), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_services,
          @bridge.value("rail"),
          @bridge.value(0),
          @bridge.add(
            @bridge.value(0.84),
            @bridge.value(
              @bridge.number(v_slot) * @bridge.number(@bridge.value(0.105)),
            ),
          ),
          @bridge.value(1.673),
          @bridge.value(0.61),
          @bridge.value(0.027),
          @bridge.value(0.029),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_services,
      @bridge.value("rubber"),
      @bridge.value(0.31),
      @bridge.value(2.14),
      @bridge.value(1.634),
      @bridge.value(0.075),
      @bridge.value(0.32),
      @bridge.value(0.045),
    ])
    |> ignore
    return v_shell
  })
  // front-facing FOUPs. Its rear skid houses the long, separately clad beamline.
  v_implant_cover.val = @bridge.value((v_parent : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Purion H end station and beamline cover"),
    ])
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([@bridge.value(1), @bridge.value(0.24), @bridge.value(0.76)]),
    )
    |> ignore
    let v_bank : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("Purion common four-port station"),
      @bridge.value(3.86),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(0.112))),
      @bridge.value(1.99),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(3.06),
      @bridge.value(3.9),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(3.52),
      @bridge.value(0),
      @bridge.value(1.32),
      @bridge.value(0.135),
      @bridge.value(3.96),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bank,
      @bridge.value("frame"),
      @bridge.value(0.01),
      @bridge.value(2.69),
      @bridge.value(0),
      @bridge.value(0.074),
      @bridge.value(0.69),
      @bridge.value(3.38),
    ])
    |> ignore
    for
      item_11350 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.29))),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(0.43),
          @bridge.value(1.29),
        ]),
      ) {
      let v_z : @bridge.V = item_11350
      @bridge.invoke(v_load_port.val, [
        v_bank,
        v_z,
        @bridge.value(0.77),
        @bridge.value("lavender"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("rubber"),
        @bridge.value(0.06),
        @bridge.value(2.62),
        v_z,
        @bridge.value(0.052),
        @bridge.value(0.47),
        @bridge.value(0.66),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("blue"),
        @bridge.value(0.097),
        @bridge.value(2.62),
        v_z,
        @bridge.value(0.022),
        @bridge.value(0.34),
        @bridge.value(0.51),
      ])
      |> ignore
    }
    for
      item_11529 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.76))),
          @bridge.value(1.76),
        ]),
      ) {
      let v_z : @bridge.V = item_11529
      @bridge.invoke(v_box.val, [
        v_bank,
        @bridge.value("shell"),
        @bridge.value(-@bridge.number(@bridge.value(0.49))),
        @bridge.value(1.98),
        v_z,
        @bridge.value(0.94),
        @bridge.value(3),
        @bridge.value(0.31),
      ])
      |> ignore
    }
    let v_control : @bridge.V = @bridge.invoke(v_group.val, [
      v_bank,
      @bridge.value("End station operator display"),
      @bridge.value(0.12),
      @bridge.value(2.14),
      @bridge.value(-@bridge.number(@bridge.value(1.84))),
    ])
    @bridge.invoke(v_box.val, [
      v_control,
      @bridge.value("edge"),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.08),
      @bridge.value(0.105),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_control,
      @bridge.value("rubber"),
      @bridge.value(0.38),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0.072),
      @bridge.value(0.43),
      @bridge.value(0.37),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_control,
      @bridge.value("glass"),
      @bridge.value(0.427),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0.02),
      @bridge.value(0.35),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_control,
      @bridge.value("metal"),
      @bridge.value(0.365),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0),
      @bridge.value(0.33),
      @bridge.value(0.04),
      @bridge.value(0.37),
    ])
    |> ignore
    for
      item_11874 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value("lime"),
            @bridge.value("brass"),
            @bridge.value("orange"),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_11885 : @bridge.V = item_11874
      let v_i : @bridge.V = @equipment_support.required(group_11885, "0")
      let v_color : @bridge.V = @equipment_support.required(group_11885, "1")
      @bridge.invoke(v_disk.val, [
        v_bank,
        v_color,
        @bridge.value(-@bridge.number(@bridge.value(0.38))),
        @bridge.add(
          @bridge.value(3.66),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.075)),
          ),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.71))),
        @bridge.value(0.097),
        @bridge.value(0.068),
      ])
      |> ignore
    }
    let v_source : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value("High-voltage source and scan cabinets"),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
    ])
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(1.25))),
      @bridge.value(2.77),
      @bridge.value(-@bridge.number(@bridge.value(0.09))),
      @bridge.value(3.72),
      @bridge.value(0.13),
      @bridge.value(3.76),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("shell"),
      @bridge.value(1.91),
      @bridge.value(3.08),
      @bridge.value(-@bridge.number(@bridge.value(0.09))),
      @bridge.value(2.7),
      @bridge.value(0.14),
      @bridge.value(3.76),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(3.14))),
      @bridge.value(1.61),
      @bridge.value(-@bridge.number(@bridge.value(0.07))),
      @bridge.value(0.11),
      @bridge.value(2.26),
      @bridge.value(3.7),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_source,
      @bridge.value("shell"),
      @bridge.value(-@bridge.number(@bridge.value(0.53))),
      @bridge.value(2.77),
      @bridge.value(-@bridge.number(@bridge.value(2.35))),
      @bridge.value(2.49),
      @bridge.value(0.13),
      @bridge.value(0.81),
    ])
    |> ignore
    for
      item_12435 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.79))),
          @bridge.value(0.725),
        ]),
      ) {
      let v_x : @bridge.V = item_12435
      @bridge.invoke(v_box.val, [
        v_source,
        @bridge.value("shell"),
        v_x,
        @bridge.value(1.575),
        @bridge.value(-@bridge.number(@bridge.value(2.35))),
        @bridge.value(0.09),
        @bridge.value(2.29),
        @bridge.value(0.81),
      ])
      |> ignore
    }
    for
      item_12515 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.94))),
          @bridge.value(1.79),
        ]),
      ) {
      let v_z : @bridge.V = item_12515
      for
        item_12551 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(2.45))),
              @bridge.value(1.29),
              @bridge.value(2.72),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1.15))),
              @bridge.value(1.24),
              @bridge.value(2.72),
            ]),
            @bridge.list([
              @bridge.value(0.09),
              @bridge.value(1.19),
              @bridge.value(2.72),
            ]),
            @bridge.list([
              @bridge.value(1.39),
              @bridge.value(1.32),
              @bridge.value(3.04),
            ]),
            @bridge.list([
              @bridge.value(2.69),
              @bridge.value(1.2),
              @bridge.value(3.04),
            ]),
          ]),
        ) {
        let group_12562 : @bridge.V = item_12551
        let v_x : @bridge.V = @equipment_support.required(group_12562, "0")
        let v_w : @bridge.V = @equipment_support.required(group_12562, "1")
        let v_top : @bridge.V = @equipment_support.required(group_12562, "2")
        let v_normal : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "sign",
          [v_z],
        )
        let v_door_z : @bridge.V = if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_z, @bridge.value(0), "<")),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_x,
                      @bridge.value(-@bridge.number(@bridge.value(1.15))),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_x, @bridge.value(0.09), "<="))
              },
            ),
          ) {
          @bridge.value(-@bridge.number(@bridge.value(2.74)))
        } else {
          v_z
        }
        @bridge.invoke(v_box.val, [
          v_source,
          @bridge.value("shell"),
          v_x,
          @bridge.value(
            @bridge.number(@bridge.add(@bridge.value(0.43), v_top)) *
            @bridge.number(@bridge.value(0.5)),
          ),
          v_door_z,
          v_w,
          @bridge.value(
            @bridge.number(v_top) - @bridge.number(@bridge.value(0.43)),
          ),
          @bridge.value(0.107),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_source,
          @bridge.value("edge"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_w) * @bridge.number(@bridge.value(0.33)),
            ),
          ),
          @bridge.value(1.54),
          @bridge.add(
            v_door_z,
            @bridge.value(
              @bridge.number(v_normal) * @bridge.number(@bridge.value(0.071)),
            ),
          ),
          @bridge.value(0.062),
          @bridge.value(0.32),
          @bridge.value(0.047),
        ])
        |> ignore
        let mut v_slot : @bridge.V = @bridge.value(0)
        let mut first_12900 = true
        while true {
          if first_12900 {
            first_12900 = false
          } else {
            ({
              let prior = v_slot
              ({
                v_slot = @bridge.add(v_slot, @bridge.value(1))
                v_slot
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_slot, @bridge.value(4), "<")),
            ) {
            break
          }
          @bridge.invoke(v_box.val, [
            v_source,
            @bridge.value("frame"),
            v_x,
            @bridge.add(
              @bridge.value(0.68),
              @bridge.value(
                @bridge.number(v_slot) * @bridge.number(@bridge.value(0.056)),
              ),
            ),
            @bridge.add(
              v_door_z,
              @bridge.value(
                @bridge.number(v_normal) * @bridge.number(@bridge.value(0.057)),
              ),
            ),
            @bridge.value(0.64),
            @bridge.value(0.019),
            @bridge.value(0.013),
          ])
          |> ignore
        }
      }
    }
    return v_shell
  })
  v_wafer.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_5, () => @bridge.value("y"))
    let v_puck : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Wafer"),
      v_x,
      v_y,
      v_z,
    ])
    @bridge.invoke(v_disk.val, [
      v_puck,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      v_diameter,
      @bridge.value(0.044),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_puck,
      @bridge.value("wafer"),
      @bridge.value(0),
      @bridge.value(0.03),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.97)),
      ),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_puck,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(0.048),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.435)),
      ),
      @bridge.value(0.057),
      @bridge.value(0.015),
      @bridge.value(0.06),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("x")))) {
      @bridge.put(
        @equipment_support.required(v_puck, "rotation"),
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
    return v_puck
  })
  v_pump.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_diameter : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(0.56)
    })
    let v_rotor : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Turbo rotor"),
      v_x,
      v_y,
      v_z,
    ])
    @bridge.invoke(v_disk.val, [
      v_parent,
      @bridge.value("edge"),
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.21))),
      v_z,
      @bridge.add(v_diameter, @bridge.value(0.12)),
      @bridge.value(0.28),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_parent,
      @bridge.value("metal"),
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.046))),
      v_z,
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.98)),
      ),
      @bridge.value(0.066),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_rotor,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(0.044),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.34)),
      ),
      @bridge.value(0.09),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_13661 = true
      while true {
        if first_13661 {
          first_13661 = false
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
        let v_blade : @bridge.V = @bridge.invoke(v_group.val, [
          v_rotor,
          @bridge.value("Rotor blade"),
        ])
        @bridge.put(
          @equipment_support.required(v_blade, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
            ) /
            @bridge.number(@bridge.value(10)),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(
            @bridge.invoke(v_box.val, [
              v_blade,
              @bridge.value("rail"),
              @bridge.value(
                @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.3)),
              ),
              @bridge.value(0.03),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.27)),
              ),
              @bridge.value(0.04),
              @bridge.value(0.037),
            ]),
            "rotation",
          ),
          "y",
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
        )
        |> ignore
      }
    }
    return v_rotor
  })
  v_throttle_flanges.val = @bridge.value((
    v_valve : @bridge.V,
    v_bore_radius : @bridge.V,
  ) => {
    let v_mm : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(2)) * @bridge.number(v_bore_radius),
        ),
      ) /
      @bridge.number(@bridge.value(160)),
    )
    let v_profile : @bridge.V = @bridge.invoke(v_circular_profile.val, [
      @bridge.value(@bridge.number(@bridge.value(112.5)) * @bridge.number(v_mm)),
    ])
    @bridge.invoke(v_bore.val, [
      v_profile,
      @bridge.value(0),
      @bridge.value(0),
      v_bore_radius,
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_14133 = true
      while true {
        if first_14133 {
          first_14133 = false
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
              @bridge.number(v_tau.val) *
              @bridge.number(@bridge.add(v_i, @bridge.value(0.5))),
            ),
          ) /
          @bridge.number(@bridge.value(8)),
        )
        @bridge.invoke(v_bore.val, [
          v_profile,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(100)) * @bridge.number(v_mm),
              ),
            ) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(100)) * @bridge.number(v_mm),
              ),
            ) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(5.5)) * @bridge.number(v_mm),
          ),
        ])
        |> ignore
      }
    }
    let v_ring : @bridge.V = @bridge.invoke(v_extrude.val, [
      v_profile,
      @bridge.value(@bridge.number(@bridge.value(16)) * @bridge.number(v_mm)),
      @bridge.value(24),
    ])
    for
      item_14297 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.158))),
          @bridge.value(0.158),
        ]),
      ) {
      let v_x : @bridge.V = item_14297
      let v_flange : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_ring, @equipment_support.required(v_paint.val, "metal")],
      )
      @bridge.put(
        v_flange,
        "name",
        @bridge.value("DN160 ISO-F throttle flange"),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_flange, "rotation"),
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
        @equipment_support.required(v_flange, "position"),
        "x",
        @bridge.value(
          @bridge.number(v_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_mm),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_valve, "add", [v_flange]) |> ignore
    }
    @bridge.missing
  })
  v_etch_exhaust.val = @bridge.value((v_root : @bridge.V) => {
    let v_duct : Ref[@bridge.V] = Ref(@bridge.missing)
    v_duct.val = @bridge.value((
      v_parent : @bridge.V,
      v_x : @bridge.V,
      v_length : @bridge.V,
      v_radius : @bridge.V,
    ) => {
      let v_material : @bridge.V = @bridge.call(
        @equipment_support.required(v_paint.val, "edge"),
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
      let v_wall : @bridge.V = @bridge.construct(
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
              v_radius,
              v_radius,
              v_length,
              @bridge.value(28),
              @bridge.value(1),
              @bridge.value(true),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ],
          ),
          v_material,
        ],
      )
      @bridge.put(
        @equipment_support.required(v_wall, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(@equipment_support.required(v_wall, "position"), "x", v_x)
      |> ignore
      @bridge.call(v_parent, "add", [v_wall]) |> ignore
      @bridge.missing
    })
    let v_axis_y : @bridge.V = @bridge.value(1.224)
    let v_axis_z : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.36)),
    )
    let v_valve_x : @bridge.V = @bridge.value(2.02)
    let v_pump_x : @bridge.V = @bridge.value(2.91)
    let v_inlet_z : @bridge.V = v_axis_z
    let v_collector : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Confinement ring outlet to throttle"),
    ])
    let v_plenum_path : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(1.51), @bridge.value(1.335), @bridge.value(0)]),
      @bridge.list([@bridge.value(1.51), @bridge.value(1.039), @bridge.value(0)]),
      @bridge.list([
        @bridge.value(1.59),
        @bridge.value(1.011),
        @bridge.value(-@bridge.number(@bridge.value(0.14))),
      ]),
      @bridge.list([
        @bridge.value(1.565),
        @bridge.value(1.125),
        @bridge.value(-@bridge.number(@bridge.value(0.28))),
      ]),
      @bridge.list([@bridge.value(1.565), v_axis_y, v_axis_z]),
    ])
    @bridge.invoke(v_tube.val, [
      v_collector,
      @bridge.value("blue"),
      @bridge.call(v_plenum_path, "slice", [@bridge.value(1)]),
      @bridge.value(0.092),
    ])
    |> ignore
    let v_sight : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(
          @equipment_support.required(v_collector, "children"),
          @bridge.text(@bridge.value(0)),
        ),
        "material",
      ),
      "clone",
      [],
    )
    @bridge.put(v_sight, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_sight, "opacity", @bridge.value(0.32)) |> ignore
    @bridge.put(v_sight, "depthWrite", @bridge.value(false)) |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_collector, "children"),
        @bridge.text(@bridge.value(0)),
      ),
      "material",
      v_sight,
    )
    |> ignore
    let v_valve : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Sectioned butterfly valve"),
      v_valve_x,
      v_axis_y,
      v_axis_z,
    ])
    let v_bore : @bridge.V = @bridge.value(0.147)
    @bridge.invoke(v_duct.val, [
      v_valve,
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
      @bridge.value(0.45),
      v_bore,
    ])
    |> ignore
    @bridge.invoke(v_duct.val, [
      v_valve,
      @bridge.value(0.45),
      @bridge.value(0.82),
      v_bore,
    ])
    |> ignore
    @bridge.invoke(v_throttle_flanges.val, [v_valve, v_bore]) |> ignore
    let v_gate : @bridge.V = @bridge.invoke(v_group.val, [
      v_valve,
      @bridge.value("Butterfly plate and stem"),
    ])
    let v_seal : @bridge.V = @bridge.invoke(v_disk.val, [
      v_gate,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.026),
      @bridge.value("x"),
    ])
    @bridge.put(v_seal, "name", @bridge.value("Butterfly shutoff disc"))
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_gate,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.079),
      @bridge.value(0),
      @bridge.value(0.037),
      @bridge.value(0.526),
    ])
    |> ignore
    for
      item_15788 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.081))),
          @bridge.value(0),
          @bridge.value(0.081),
        ]),
      ) {
      let v_y : @bridge.V = item_15788
      @bridge.invoke(v_disk.val, [
        v_gate,
        @bridge.value("rail"),
        @bridge.value(-@bridge.number(@bridge.value(0.023))),
        v_y,
        @bridge.value(0),
        @bridge.value(0.026),
        @bridge.value(0.025),
        @bridge.value("x"),
        @bridge.value("pin"),
      ])
      |> ignore
    }
    for
      item_15871 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.168))),
          @bridge.value(0.169),
        ]),
      ) {
      let v_y : @bridge.V = item_15871
      @bridge.invoke(v_disk.val, [
        v_valve,
        @bridge.value("edge"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        @bridge.value(0.094),
        @bridge.value(0.043),
      ])
      |> ignore
    }
    for
      item_15939 in @bridge.entries(
        @bridge.list([@bridge.value(0.199), @bridge.value(0.224)]),
      ) {
      let v_y : @bridge.V = item_15939
      @bridge.put(
        @bridge.invoke(v_arc.val, [
          v_valve,
          @bridge.value("rubber"),
          @bridge.value(0),
          v_y,
          @bridge.value(0),
          @bridge.value(0.018),
          @bridge.value(0.016),
          @bridge.value(0),
          v_tau.val,
          @bridge.value(0.014),
        ]),
        "name",
        @bridge.value("Rotary feedthrough seal"),
      )
      |> ignore
    }
    let v_coupling : @bridge.V = @bridge.invoke(v_group.val, [
      v_gate,
      @bridge.value("Split clamp shaft coupling"),
      @bridge.value(0),
      @bridge.value(0.259),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_coupling,
      @bridge.value("brass"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0.063),
      @bridge.value(0.08),
      @bridge.value(
        @bridge.number(v_tau.val) - @bridge.number(@bridge.value(0.16)),
      ),
      @bridge.value(0.037),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_coupling,
      @bridge.value("metal"),
      @bridge.value(0.036),
      @bridge.value(0.011),
      @bridge.value(0),
      @bridge.value(0.023),
      @bridge.value(0.061),
      @bridge.value("z"),
      @bridge.value("pin"),
    ])
    |> ignore
    let v_encoder : @bridge.V = @bridge.invoke(v_group.val, [
      v_gate,
      @bridge.value("Stepper encoder rotor"),
      @bridge.value(0),
      @bridge.value(0.348),
      @bridge.value(0),
    ])
    @bridge.invoke(v_disk.val, [
      v_encoder,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.118),
      @bridge.value(0.031),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_encoder,
      @bridge.value("brass"),
      @bridge.value(0.044),
      @bridge.value(0.019),
      @bridge.value(0),
      @bridge.value(0.023),
      @bridge.value(0.008),
      @bridge.value(0.025),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_valve,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.425),
      @bridge.value(-@bridge.number(@bridge.value(0.054))),
      @bridge.value(0.205),
      @bridge.value(0.163),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_valve,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.511),
      @bridge.value(-@bridge.number(@bridge.value(0.054))),
      @bridge.value(0.21),
      @bridge.value(0.025),
      @bridge.value(0.133),
    ])
    |> ignore
    for
      item_16501 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
          @bridge.value(0.07),
        ]),
      ) {
      let v_x : @bridge.V = item_16501
      @bridge.invoke(v_disk.val, [
        v_valve,
        @bridge.value("edge"),
        v_x,
        @bridge.value(0.459),
        @bridge.value(-@bridge.number(@bridge.value(0.13))),
        @bridge.value(0.047),
        @bridge.value(0.048),
        @bridge.value("z"),
        @bridge.value("pin"),
      ])
      |> ignore
    }
    let v_pump : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Turbomolecular pump section"),
      v_pump_x,
      @bridge.value(0.69),
      v_inlet_z,
    ])
    @bridge.put(
      @equipment_support.required(v_pump, "userData"),
      "efficiency",
      @bridge.value(1),
    )
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_pump,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.246),
      @bridge.value(0),
      @bridge.value(0.375),
      @bridge.value(0.576),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.52)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.96)),
      ),
      @bridge.value(0.053),
    ])
    |> ignore
    let v_inlet : @bridge.V = @bridge.invoke(v_group.val, [
      v_pump,
      @bridge.value("Top inlet flange"),
      @bridge.value(0),
      @bridge.value(0.526),
      @bridge.value(0),
    ])
    @bridge.invoke(v_arc.val, [
      v_inlet,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.369),
      @bridge.value(0.052),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.072),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_inlet,
      @bridge.value(0),
      @bridge.value(0.007),
      @bridge.value(0),
      @bridge.value(0.862),
      @bridge.value("y"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_pump,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.155))),
      @bridge.value(0),
      @bridge.value(0.79),
      @bridge.value(0.182),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_pump,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.059))),
      @bridge.value(0),
      @bridge.value(0.659),
      @bridge.value(0.06),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_pump,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.074))),
      @bridge.value(0),
      @bridge.value(0.246),
      @bridge.value(0.297),
    ])
    |> ignore
    for
      item_17041 in @bridge.entries(
        @bridge.list([@bridge.value(0), @bridge.value(0.43)]),
      ) {
      let v_y : @bridge.V = item_17041
      @bridge.invoke(v_disk.val, [
        v_pump,
        @bridge.value("metal"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        @bridge.value(0.188),
        @bridge.value(0.052),
      ])
      |> ignore
    }
    let v_rotor : @bridge.V = @bridge.invoke(v_group.val, [
      v_pump,
      @bridge.value("ET turbo rotor shaft"),
    ])
    let v_stator : @bridge.V = @bridge.invoke(v_group.val, [
      v_pump,
      @bridge.value("ET turbo fixed stator"),
    ])
    @bridge.invoke(v_disk.val, [
      v_rotor,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.215),
      @bridge.value(0),
      @bridge.value(0.078),
      @bridge.value(0.586),
    ])
    |> ignore
    let v_rotor_blades : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_geometry.val, "box"),
        @equipment_support.required(v_paint.val, "rail"),
        @bridge.value(36),
      ],
    )
    let v_stator_blades : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_geometry.val, "box"),
        @equipment_support.required(v_paint.val, "brass"),
        @bridge.value(36),
      ],
    )
    let v_blade : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Object3D",
      ),
      [],
    )
    {
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_17439 = true
      while true {
        if first_17439 {
          first_17439 = false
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
            @bridge.value(@bridge.compare(v_row, @bridge.value(3), "<")),
          ) {
          break
        }
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.394)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_row) * @bridge.number(@bridge.value(0.139)),
            ),
          ),
        )
        let v_inner : @bridge.V = @bridge.add(
          @bridge.value(0.105),
          @bridge.value(
            @bridge.number(v_row) * @bridge.number(@bridge.value(0.025)),
          ),
        )
        let v_outer : @bridge.V = @bridge.value(0.351)
        @bridge.invoke(v_disk.val, [
          v_rotor,
          @bridge.value("metal"),
          @bridge.value(0),
          v_y,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_inner) * @bridge.number(@bridge.value(2.08)),
          ),
          @bridge.value(0.039),
        ])
        |> ignore
        @bridge.invoke(v_arc.val, [
          v_stator,
          @bridge.value("metal"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_y) - @bridge.number(@bridge.value(0.066)),
          ),
          @bridge.value(0),
          @bridge.value(0.352),
          @bridge.value(0.035),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(0.51)),
          ),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(0.98)),
          ),
          @bridge.value(0.022),
        ])
        |> ignore
        for
          item_17681 in @bridge.entries(
            @bridge.list([
              @bridge.list([v_rotor_blades, @bridge.value(1)]),
              @bridge.list([
                v_stator_blades,
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ]),
          ) {
          let group_17692 : @bridge.V = item_17681
          let v_pack : @bridge.V = @equipment_support.required(group_17692, "0")
          let v_side : @bridge.V = @equipment_support.required(group_17692, "1")
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_17752 = true
          while true {
            if first_17752 {
              first_17752 = false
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
            let v_angle : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_tau.val) *
                  @bridge.number(
                    @bridge.add(
                      v_i,
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.compare(v_side, @bridge.value(0), "<"),
                          ),
                        ) {
                        @bridge.value(0.5)
                      } else {
                        @bridge.value(0)
                      },
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(12)),
            )
            let v_radius : @bridge.V = @bridge.value(
              @bridge.number(@bridge.add(v_inner, v_outer)) /
              @bridge.number(@bridge.value(2)),
            )
            @bridge.call(
              @equipment_support.required(v_blade, "position"),
              "set",
              [
                @bridge.value(
                  @bridge.number(v_radius) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                  ),
                ),
                @bridge.add(
                  v_y,
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_side, @bridge.value(0), "<"),
                      ),
                    ) {
                    @bridge.value(-@bridge.number(@bridge.value(0.066)))
                  } else {
                    @bridge.value(0)
                  },
                ),
                @bridge.value(
                  @bridge.number(v_radius) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ),
                ),
              ],
            )
            |> ignore
            @bridge.call(
              @equipment_support.required(v_blade, "rotation"),
              "set",
              [
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.53)),
                ),
                @bridge.value(-@bridge.number(v_angle)),
                @bridge.value(0),
                @bridge.value("YXZ"),
              ],
            )
            |> ignore
            @bridge.call(@equipment_support.required(v_blade, "scale"), "set", [
              @bridge.value(@bridge.number(v_outer) - @bridge.number(v_inner)),
              @bridge.value(0.018),
              @bridge.value(
                @bridge.number(@bridge.value(0.079)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_row) * @bridge.number(@bridge.value(0.008)),
                  ),
                ),
              ),
            ])
            |> ignore
            @bridge.call(v_blade, "updateMatrix", []) |> ignore
            @bridge.call(v_pack, "setMatrixAt", [
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_row) * @bridge.number(@bridge.value(12)),
                ),
                v_i,
              ),
              @equipment_support.required(v_blade, "matrix"),
            ])
            |> ignore
          }
        }
      }
    }
    @bridge.call(v_rotor, "add", [v_rotor_blades]) |> ignore
    @bridge.call(v_stator, "add", [v_stator_blades]) |> ignore
    @bridge.invoke(v_tube.val, [
      v_root,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.list([
          @bridge.add(v_pump_x, @bridge.value(0.314)),
          @bridge.value(0.58),
          @bridge.add(v_inlet_z, @bridge.value(0.12)),
        ]),
        @bridge.list([
          @bridge.value(3.44),
          @bridge.value(0.58),
          @bridge.add(v_inlet_z, @bridge.value(0.12)),
        ]),
        @bridge.list([
          @bridge.value(3.54),
          @bridge.value(0.545),
          @bridge.value(0.09),
        ]),
        @bridge.list([
          @bridge.value(3.54),
          @bridge.value(0.545),
          @bridge.value(0.55),
        ]),
      ]),
      @bridge.value(0.059),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_root,
      @bridge.value(3.54),
      @bridge.value(0.546),
      @bridge.value(0.53),
      @bridge.value(0.22),
      @bridge.value("z"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    let v_route : @bridge.V = @bridge.value((v_vertices : @bridge.V) => {
      let v_trace : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CurvePath",
        ),
        [],
      )
      let v_points : @bridge.V = @bridge.call(v_vertices, "map", [
        @bridge.value((v_coords : @bridge.V) => {
          @bridge.invoke(
            v_point.val,
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_coords]),
            ]),
          )
        }),
      ])
      {
        let mut v_i : @bridge.V = @bridge.value(1)
        let mut first_18523 = true
        while true {
          if first_18523 {
            first_18523 = false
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
                  @equipment_support.required(v_points, "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          @bridge.call(v_trace, "add", [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "LineCurve3",
              ),
              [
                @equipment_support.required(
                  v_points,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                    ),
                  ),
                ),
                @equipment_support.required(v_points, @bridge.text(v_i)),
              ],
            ),
          ])
          |> ignore
        }
      }
      return v_trace
    })
    let v_witnesses : @bridge.V = @bridge.list([])
    for
      item_18661 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.088))),
          @bridge.value(0.088),
        ]),
      ) {
      let v_lane : @bridge.V = item_18661
      let v_feed : @bridge.V = @bridge.list([
        @bridge.list([
          @bridge.value(1.55),
          v_axis_y,
          @bridge.add(v_axis_z, v_lane),
        ]),
        @bridge.list([
          @bridge.value(1.95),
          v_axis_y,
          @bridge.add(v_axis_z, v_lane),
        ]),
      ])
      let v_before : @bridge.V = @bridge.invoke(v_route, [v_feed])
      let v_outlet : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_feed]),
          @bridge.list([
            @bridge.list([
              @bridge.value(2.22),
              v_axis_y,
              @bridge.add(v_axis_z, v_lane),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(2.66),
              v_axis_y,
              @bridge.add(v_axis_z, v_lane),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_pump_x) - @bridge.number(@bridge.value(0.16)),
              ),
              @bridge.value(
                @bridge.number(v_axis_y) - @bridge.number(@bridge.value(0.106)),
              ),
              @bridge.add(v_inlet_z, v_lane),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_pump_x) - @bridge.number(@bridge.value(0.16)),
              ),
              @bridge.value(0.746),
              @bridge.add(v_inlet_z, v_lane),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_pump_x) - @bridge.number(@bridge.value(0.12)),
              ),
              @bridge.value(0.585),
              @bridge.add(v_inlet_z, @bridge.value(0.12)),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.add(v_pump_x, @bridge.value(0.314)),
              @bridge.value(0.58),
              @bridge.add(v_inlet_z, @bridge.value(0.12)),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(3.44),
              @bridge.value(0.58),
              @bridge.add(v_inlet_z, @bridge.value(0.12)),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(3.54),
              @bridge.value(0.545),
              @bridge.value(0.55),
            ]),
          ]),
        ]),
      )
      let v_after : @bridge.V = @bridge.invoke(v_route, [v_outlet])
      let v_connected : @bridge.V = @bridge.invoke(v_route, [
        @bridge.list(
          @bridge.spread([
            @bridge.list([
              @bridge.list([
                @bridge.value(1.015),
                @bridge.value(1.49),
                @bridge.value(0),
              ]),
            ]),
            @bridge.list([
              @bridge.list([
                @bridge.value(1.39),
                @bridge.value(1.354),
                @bridge.value(0),
              ]),
            ]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_plenum_path, "slice", [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ]),
            @bridge.call(@bridge.global("Array"), "from", [v_outlet]),
          ]),
        ),
      ])
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_19183 = true
      while true {
        if first_19183 {
          first_19183 = false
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
        let v_dot : @bridge.V = @bridge.invoke(v_mesh.val, [
          v_root,
          @bridge.value("dot"),
          @bridge.value("blue"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.044),
          @bridge.value(0.044),
          @bridge.value(0.044),
        ])
        @bridge.put(v_dot, "name", @bridge.value("Throttle exhaust tracer"))
        |> ignore
        @bridge.call(v_witnesses, "push", [
          @bridge.object([
            ("dot", v_dot),
            ("before", v_before),
            ("after", v_after),
            ("connected", v_connected),
            (
              "offset",
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_i) / @bridge.number(@bridge.value(6)),
                    ),
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.compare(v_lane, @bridge.value(0), ">"),
                        ),
                      ) {
                      @bridge.value(0.075)
                    } else {
                      @bridge.value(0)
                    },
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
            ),
          ]),
        ])
        |> ignore
      }
    }
    return @bridge.value((
      v_phase : @bridge.V,
      v_active : @bridge.V,
      v_gap : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      let v_joined : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value(false)
      })
      let v_opening : @bridge.V = if @bridge.truth(v_active) {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ) *
          @bridge.number(
            if @bridge.truth(v_joined) {
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_phase,
                    @bridge.value(0.05),
                    @bridge.value(0.2),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_phase,
                    @bridge.value(0.83),
                    @bridge.value(0.96),
                  ]),
                ),
              )
            } else {
              @bridge.invoke(v_wave.val, [v_phase])
            },
          ),
        )
      } else {
        @bridge.value(0)
      }
      @bridge.put(v_collector, "visible", v_joined) |> ignore
      @bridge.put(
        @equipment_support.required(v_gate, "rotation"),
        "y",
        v_opening,
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rotor, "rotation"),
        "y",
        if @bridge.truth(v_active) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_tau.val) *
                    @bridge.number(@bridge.value(3.6)),
                  ),
                ) *
                @bridge.number(v_phase),
              ),
            ) *
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_pump, "userData"),
                "efficiency",
              ),
            ),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rotor, "position"),
        "y",
        @bridge.value(
          @bridge.number(v_gap) * @bridge.number(@bridge.value(0.32)),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_inlet, "position"),
        "y",
        @bridge.add(
          @bridge.value(0.526),
          @bridge.value(
            @bridge.number(v_gap) * @bridge.number(@bridge.value(0.66)),
          ),
        ),
      )
      |> ignore
      let v_disc_opening : @bridge.V = @bridge.add(
        v_opening,
        @equipment_support.required(
          @equipment_support.required(v_seal, "rotation"),
          "y",
        ),
      )
      let v_projected : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.value(0.145)) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.call(@bridge.global("Math"), "cos", [v_disc_opening]),
            ]),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.013)) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.call(@bridge.global("Math"), "sin", [v_disc_opening]),
            ]),
          ),
        ),
      )
      let v_throughput : @bridge.V = if @bridge.truth(v_active) {
        @bridge.value(
          @bridge.number(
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
                      @bridge.number(@bridge.value(0.145)) -
                      @bridge.number(v_projected),
                    ),
                  ) /
                  @bridge.number(@bridge.value(0.132)),
                ),
                @bridge.value(0),
                @bridge.value(1),
              ],
            ),
          ) *
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_pump, "userData"),
              "efficiency",
            ),
          ),
        )
      } else {
        @bridge.value(0)
      }
      @bridge.put(
        @equipment_support.required(v_pump, "userData"),
        "throughput",
        v_throughput,
      )
      |> ignore
      let v_pass : @bridge.V = @bridge.and_then(
        @bridge.value(@bridge.compare(v_projected, @bridge.value(0.088), "<")),
        () => {
          @bridge.value(@bridge.compare(v_throughput, @bridge.value(0.2), ">"))
        },
      )
      for item_20111 in @bridge.entries(v_witnesses) {
        let group_20122 : @bridge.V = item_20111
        let v_dot : @bridge.V = @equipment_support.required(group_20122, "dot")
        let v_before : @bridge.V = @equipment_support.required(
          group_20122, "before",
        )
        let v_after : @bridge.V = @equipment_support.required(
          group_20122, "after",
        )
        let v_connected : @bridge.V = @equipment_support.required(
          group_20122, "connected",
        )
        let v_offset : @bridge.V = @equipment_support.required(
          group_20122, "offset",
        )
        @bridge.put(
          v_dot,
          "visible",
          @bridge.and_then(v_active, () => {
            @bridge.alternative(@bridge.value(!@bridge.truth(v_joined)), () =>
              v_pass)
          }),
        )
        |> ignore
        @bridge.put(
          v_dot,
          "material",
          if @bridge.truth(v_joined) {
            @equipment_support.required(v_paint.val, "lime")
          } else {
            @equipment_support.required(v_paint.val, "blue")
          },
        )
        |> ignore
        if @bridge.truth(@equipment_support.required(v_dot, "visible")) {
          @bridge.call(
            if @bridge.truth(v_joined) {
              v_connected
            } else if @bridge.truth(v_pass) {
              v_after
            } else {
              v_before
            },
            "getPoint",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_phase) *
                      @bridge.number(@bridge.value(2.3)),
                    ),
                    v_offset,
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
              @equipment_support.required(v_dot, "position"),
            ],
          )
          |> ignore
        } else {
          @bridge.call(@equipment_support.required(v_dot, "position"), "set", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_transfer_gate.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_y : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(1.35))
    let v_z : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    let v_gate : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Slit valve"),
      v_x,
      v_y,
      v_z,
    ])
    for
      item_20548 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_20548
      @bridge.invoke(v_box.val, [
        v_gate,
        @bridge.value("rail"),
        @bridge.value(0),
        @bridge.value(0.19),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.48)),
        ),
        @bridge.value(0.19),
        @bridge.value(0.89),
        @bridge.value(0.105),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_gate,
        @bridge.value("metal"),
        @bridge.value(0),
        @bridge.value(0.64),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.48)),
        ),
        @bridge.value(0.085),
        @bridge.value(0.16),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_gate,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0),
      @bridge.value(0.23),
      @bridge.value(0.12),
      @bridge.value(0.94),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_gate,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.51),
      @bridge.value(0),
      @bridge.value(0.26),
      @bridge.value(0.11),
      @bridge.value(1.08),
    ])
    |> ignore
    let v_shutter : @bridge.V = @bridge.invoke(v_group.val, [
      v_gate,
      @bridge.value("Valve blade"),
    ])
    @bridge.invoke(v_box.val, [
      v_shutter,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.05),
      @bridge.value(0),
      @bridge.value(0.12),
      @bridge.value(0.46),
      @bridge.value(0.89),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shutter,
      @bridge.value("rubber"),
      @bridge.value(0.069),
      @bridge.value(0.02),
      @bridge.value(0),
      @bridge.value(0.03),
      @bridge.value(0.29),
      @bridge.value(0.79),
    ])
    |> ignore
    return v_shutter
  })
  v_shower_face.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_rings : @bridge.V = @bridge.list([
      @bridge.value(6),
      @bridge.value(12),
      @bridge.value(18),
      @bridge.value(24),
    ])
    let v_holes : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_geometry.val, "pin"),
        @equipment_support.required(v_paint.val, "rail"),
        @bridge.value(61),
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
      @bridge.value(0.029),
      @bridge.value(0.012),
      @bridge.value(0.029),
    ])
    |> ignore
    let mut v_count : @bridge.V = @bridge.value(0)
    for
      item_21192 in @bridge.entries(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.list([@bridge.value(1)]),
              @bridge.call(@bridge.global("Array"), "from", [v_rings]),
            ]),
          ),
          "entries",
          [],
        ),
      ) {
      let group_21203 : @bridge.V = item_21192
      let v_ring : @bridge.V = @equipment_support.required(group_21203, "0")
      let v_length : @bridge.V = @equipment_support.required(group_21203, "1")
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_21251 = true
      while true {
        if first_21251 {
          first_21251 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_length, "<"))) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_tau.val) *
              @bridge.number(
                @bridge.add(
                  v_i,
                  @bridge.value(
                    @bridge.number(@bridge.value(0.5)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_ring) %
                        @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ) /
          @bridge.number(v_length),
        )
        @bridge.call(@equipment_support.required(v_pose, "position"), "set", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.103)) * @bridge.number(v_ring),
                ),
              ) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
          ),
          v_y,
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.103)) * @bridge.number(v_ring),
                ),
              ) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_pose, "updateMatrix", []) |> ignore
        @bridge.call(v_holes, "setMatrixAt", [
          {
            let prior = v_count
            ({
              v_count = @bridge.add(v_count, @bridge.value(1))
              v_count
            })
            |> ignore
            prior
          },
          @equipment_support.required(v_pose, "matrix"),
        ])
        |> ignore
      }
    }
    @bridge.call(v_parent, "add", [v_holes]) |> ignore
    @bridge.missing
  })
  v_zoned_showerhead.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_head : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sample_flow : Ref[@bridge.V] = Ref(@bridge.missing)
    v_sample_flow.val = @bridge.value((
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_inlet : @bridge.V,
      v_outlets : @bridge.V,
    ) => {
      let v_routes : @bridge.V = @bridge.call(v_outlets, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_23562 : @bridge.V = arg_0
          let v_px : @bridge.V = @equipment_support.required(group_23562, "0")
          let v_pz : @bridge.V = @equipment_support.required(group_23562, "1")
          let v_route : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "CurvePath",
            ),
            [],
          )
          let v_supply : @bridge.V = @bridge.call(v_inlet, "map", [
            @bridge.value((v_coords : @bridge.V) => {
              @bridge.invoke(
                v_point.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_coords]),
                ]),
              )
            }),
          ])
          @bridge.call(v_supply, "push", [
            @bridge.invoke(v_point.val, [
              v_px,
              @bridge.value(-@bridge.number(@bridge.value(0.123))),
              v_pz,
            ]),
            @bridge.invoke(v_point.val, [
              v_px,
              @bridge.value(-@bridge.number(@bridge.value(0.199))),
              v_pz,
            ]),
            @bridge.invoke(v_point.val, [
              v_px,
              @bridge.value(-@bridge.number(@bridge.value(0.62))),
              v_pz,
            ]),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_23760 = true
            while true {
              if first_23760 {
                first_23760 = false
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
                      @equipment_support.required(v_supply, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              @bridge.call(v_route, "add", [
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "LineCurve3",
                  ),
                  [
                    @equipment_support.required(
                      v_supply,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @equipment_support.required(v_supply, @bridge.text(v_i)),
                  ],
                ),
              ])
              |> ignore
            }
          }
          return v_route
        }),
      ])
      let v_dots : @bridge.V = @bridge.call(v_routes, "flatMap", [
        @bridge.value((v_route : @bridge.V, v_i : @bridge.V) => {
          @bridge.call(
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
            "map",
            [
              @bridge.value((v_sample : @bridge.V) => {
                let v_dot : @bridge.V = @bridge.invoke(v_mesh.val, [
                  v_head.val,
                  @bridge.value("dot"),
                  v_color,
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0.041),
                  @bridge.value(0.052),
                  @bridge.value(0.041),
                ])
                @bridge.put(v_dot, "name", v_name) |> ignore
                return @bridge.object([
                  ("dot", v_dot),
                  ("route", v_route),
                  (
                    "offset",
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.16)),
                          ),
                          @bridge.value(
                            @bridge.number(v_sample) *
                            @bridge.number(@bridge.value(0.5)),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
                    ),
                  ),
                ])
              }),
            ],
          )
        }),
      ])
      return @bridge.value((v_phase : @bridge.V, v_active : @bridge.V) => {
        for item_24129 in @bridge.entries(v_dots) {
          let group_24140 : @bridge.V = item_24129
          let v_dot : @bridge.V = @equipment_support.required(
            group_24140, "dot",
          )
          let v_route : @bridge.V = @equipment_support.required(
            group_24140, "route",
          )
          let v_offset : @bridge.V = @equipment_support.required(
            group_24140, "offset",
          )
          @bridge.put(v_dot, "visible", v_active) |> ignore
          if @bridge.truth(v_active) {
            @bridge.call(v_route, "getPoint", [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_phase) *
                      @bridge.number(@bridge.value(3.2)),
                    ),
                    v_offset,
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
              @equipment_support.required(v_dot, "position"),
            ])
            |> ignore
          } else {
            @bridge.call(
              @equipment_support.required(v_dot, "position"),
              "set",
              [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
            )
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    v_head.val = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Dual-zone showerhead"),
      v_x,
      @bridge.value(0),
      v_z,
    ])
    let v_hole_positions : @bridge.V = @bridge.value((
      v_r : @bridge.V,
      v_count : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_offset : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
      @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", v_count)]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_tau.val) * @bridge.number(v_i)),
              ) /
              @bridge.number(v_count),
            ),
            v_offset,
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
          ])
        }),
      ])
    })
    let v_inner : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([@bridge.list([@bridge.value(0), @bridge.value(0)])]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_hole_positions, [
            @bridge.value(0.132),
            @bridge.value(6),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_hole_positions, [
            @bridge.value(0.234),
            @bridge.value(10),
            @bridge.value(0.09),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_hole_positions, [
            @bridge.value(0.333),
            @bridge.value(14),
            @bridge.value(0.04),
          ]),
        ]),
      ]),
    )
    let v_edge : @bridge.V = @bridge.invoke(v_hole_positions, [
      @bridge.value(0.463),
      @bridge.value(20),
    ])
    let v_face : @bridge.V = @bridge.invoke(v_circular_profile.val, [
      @bridge.value(0.528),
    ])
    for
      item_21977 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_inner]),
            @bridge.call(@bridge.global("Array"), "from", [v_edge]),
          ]),
        ),
      ) {
      let group_21988 : @bridge.V = item_21977
      let v_px : @bridge.V = @equipment_support.required(group_21988, "0")
      let v_pz : @bridge.V = @equipment_support.required(group_21988, "1")
      @bridge.invoke(v_bore.val, [v_face, v_px, v_pz, @bridge.value(0.014)])
      |> ignore
    }
    let v_plate : @bridge.V = @bridge.invoke(v_horizontal_plate.val, [
      v_head.val,
      @bridge.value("Perforated showerhead face"),
      @bridge.value("ceramic"),
      v_face,
      @bridge.value(-@bridge.number(@bridge.value(0.199))),
      @bridge.value(0.048),
      @bridge.value(8),
    ])
    let v_back : @bridge.V = @bridge.invoke(v_group.val, [
      v_head.val,
      @bridge.value("Showerhead back plate"),
    ])
    @bridge.invoke(v_arc.val, [
      v_back,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.09),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.059),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.04)),
      ),
      @bridge.value(0.342),
    ])
    |> ignore
    for
      item_22261 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value(0.393), @bridge.value("metal")]),
          @bridge.list([@bridge.value(0.511), @bridge.value("brass")]),
        ]),
      ) {
      let group_22272 : @bridge.V = item_22261
      let v_radius : @bridge.V = @equipment_support.required(group_22272, "0")
      let v_color : @bridge.V = @equipment_support.required(group_22272, "1")
      @bridge.invoke(v_arc.val, [
        v_head.val,
        v_color,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.06))),
        @bridge.value(0),
        v_radius,
        @bridge.value(0.185),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(@bridge.value(0.46)),
        ),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(@bridge.value(1.08)),
        ),
        @bridge.value(0.014),
      ])
      |> ignore
    }
    @bridge.invoke(v_arc.val, [
      v_head.val,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.141))),
      @bridge.value(0),
      @bridge.value(0.397),
      @bridge.value(0.024),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.46)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.08)),
      ),
      @bridge.value(0.014),
    ])
    |> ignore
    for
      item_22476 in @bridge.entries(
        @bridge.list([
          @bridge.value(1.82),
          @bridge.value(2.51),
          @bridge.value(3.14),
          @bridge.value(4.08),
          @bridge.value(4.49),
        ]),
      ) {
      let v_angle : @bridge.V = item_22476
      @bridge.invoke(v_disk.val, [
        v_head.val,
        @bridge.value("metal"),
        @bridge.value(
          @bridge.number(@bridge.value(0.298)) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_angle])),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.061))),
        @bridge.value(
          @bridge.number(@bridge.value(0.298)) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_angle])),
        ),
        @bridge.value(0.046),
        @bridge.value(0.166),
        @bridge.value("y"),
        @bridge.value("pin"),
      ])
      |> ignore
    }
    let v_inner_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_back,
      @bridge.value("Center plenum inlet and baffle"),
    ])
    @bridge.invoke(v_disk.val, [
      v_inner_lid,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.095))),
      @bridge.value(0.294),
      @bridge.value(-@bridge.number(@bridge.value(0.033))),
      @bridge.value(0.16),
      @bridge.value(0.34),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_inner_lid,
      @bridge.value("brass"),
      @bridge.value(-@bridge.number(@bridge.value(0.095))),
      @bridge.value(0.479),
      @bridge.value(-@bridge.number(@bridge.value(0.033))),
      @bridge.value(0.179),
      @bridge.value(0.066),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_inner_lid,
      @bridge.value("brass"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.035))),
      @bridge.value(0),
      @bridge.value(0.357),
      @bridge.value(0.029),
    ])
    |> ignore
    let v_edge_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_back,
      @bridge.value("Edge plenum radial supply"),
    ])
    @bridge.invoke(v_disk.val, [
      v_edge_lid,
      @bridge.value("teal"),
      @bridge.value(0.105),
      @bridge.value(0.303),
      @bridge.value(-@bridge.number(@bridge.value(0.032))),
      @bridge.value(0.158),
      @bridge.value(0.326),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_edge_lid,
      @bridge.value("metal"),
      @bridge.value(0.105),
      @bridge.value(0.479),
      @bridge.value(-@bridge.number(@bridge.value(0.032))),
      @bridge.value(0.177),
      @bridge.value(0.067),
    ])
    |> ignore
    let v_central_inlet : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.095))),
        @bridge.value(0.519),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.095))),
        @bridge.value(0.34),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.095))),
        @bridge.value(0.146),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.095))),
        @bridge.value(0.018),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
      @bridge.list([
        @bridge.value(0.211),
        @bridge.value(0.007),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
      @bridge.list([
        @bridge.value(0.211),
        @bridge.value(-@bridge.number(@bridge.value(0.087))),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
      ]),
    ])
    let v_edge_inlet : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(0.105),
        @bridge.value(0.51),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
      @bridge.list([
        @bridge.value(0.105),
        @bridge.value(0.284),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
      @bridge.list([
        @bridge.value(0.105),
        @bridge.value(0.117),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
      @bridge.list([
        @bridge.value(0.337),
        @bridge.value(0.117),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
      @bridge.list([
        @bridge.value(0.463),
        @bridge.value(0.065),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
      @bridge.list([
        @bridge.value(0.463),
        @bridge.value(-@bridge.number(@bridge.value(0.124))),
        @bridge.value(-@bridge.number(@bridge.value(0.032))),
      ]),
    ])
    @bridge.invoke(v_tube.val, [
      v_back,
      @bridge.value("brass"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.095))),
          @bridge.value(0.486),
          @bridge.value(-@bridge.number(@bridge.value(0.033))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.14))),
          @bridge.value(0.61),
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0.61),
          @bridge.value(-@bridge.number(@bridge.value(0.97))),
        ]),
      ]),
      @bridge.value(0.033),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_back,
      @bridge.value("teal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.105),
          @bridge.value(0.486),
          @bridge.value(-@bridge.number(@bridge.value(0.032))),
        ]),
        @bridge.list([
          @bridge.value(0.21),
          @bridge.value(0.61),
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
        ]),
        @bridge.list([
          @bridge.value(0.31),
          @bridge.value(0.61),
          @bridge.value(-@bridge.number(@bridge.value(0.97))),
        ]),
      ]),
      @bridge.value(0.031),
    ])
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_edge_lid,
      @bridge.value("teal"),
      @bridge.call(v_edge_inlet, "slice", [@bridge.value(2)]),
      @bridge.value(0.025),
    ])
    |> ignore
    let v_central_flow : @bridge.V = @bridge.invoke(v_sample_flow.val, [
      @bridge.value("Center plenum tracer"),
      @bridge.value("lime"),
      v_central_inlet,
      @bridge.list([
        @equipment_support.required(v_inner, @bridge.text(@bridge.value(0))),
        @equipment_support.required(v_inner, @bridge.text(@bridge.value(2))),
        @equipment_support.required(v_inner, @bridge.text(@bridge.value(8))),
        @equipment_support.required(v_inner, @bridge.text(@bridge.value(17))),
      ]),
    ])
    let v_edge_outlets : @bridge.V = @bridge.list([
      @equipment_support.required(v_edge, @bridge.text(@bridge.value(0))),
      @equipment_support.required(v_edge, @bridge.text(@bridge.value(2))),
      @equipment_support.required(v_edge, @bridge.text(@bridge.value(4))),
      @equipment_support.required(v_edge, @bridge.text(@bridge.value(6))),
    ])
    let v_edge_flow : @bridge.V = @bridge.call(v_edge_outlets, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_24673 : @bridge.V = arg_0
        let v_px : @bridge.V = @equipment_support.required(group_24673, "0")
        let v_pz : @bridge.V = @equipment_support.required(group_24673, "1")
        let v_angle : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "atan2",
          [v_pz, v_px],
        )
        let v_path : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_edge_inlet]),
          ]),
        )
        {
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_24761 = true
          while true {
            if first_24761 {
              first_24761 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<=")),
              ) {
              break
            }
            @bridge.call(v_path, "push", [
              @bridge.list([
                @bridge.value(
                  @bridge.number(@bridge.value(0.463)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_angle) * @bridge.number(v_i),
                          ),
                        ) /
                        @bridge.number(@bridge.value(5)),
                      ),
                    ]),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.123))),
                @bridge.value(
                  @bridge.number(@bridge.value(0.463)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_angle) * @bridge.number(v_i),
                          ),
                        ) /
                        @bridge.number(@bridge.value(5)),
                      ),
                    ]),
                  ),
                ),
              ]),
            ])
            |> ignore
          }
        }
        return @bridge.invoke(v_sample_flow.val, [
          @bridge.value("Edge plenum tracer"),
          @bridge.value("blue"),
          v_path,
          @bridge.list([@bridge.list([v_px, v_pz])]),
        ])
      }),
    ])
    return @bridge.value((
      v_phase : @bridge.V,
      v_active : @bridge.V,
      v_exploded : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_back, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.3)) * @bridge.number(v_exploded),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_plate, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.199)))) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.21)) * @bridge.number(v_exploded),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.invoke(v_central_flow, [
        v_phase,
        @bridge.and_then(
          @bridge.and_then(v_active, () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.08), ">"))
          }),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.65), "<"))
          },
        ),
      ])
      |> ignore
      for item_25105 in @bridge.entries(v_edge_flow) {
        let v_trace : @bridge.V = item_25105
        @bridge.invoke(v_trace, [
          v_phase,
          @bridge.and_then(
            @bridge.and_then(v_active, () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.38), ">"))
            }),
            () => {
              @bridge.value(@bridge.compare(v_phase, @bridge.value(0.94), "<"))
            },
          ),
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_single_wafer_load_lock.val = @bridge.value((v_root : @bridge.V) => {
    let v_bay : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Single wafer load lock"),
      @bridge.value(-@bridge.number(@bridge.value(2.25))),
      @bridge.value(1.54),
      @bridge.value(0),
    ])
    let v_floor : @bridge.V = @bridge.invoke(v_rectangle.val, [
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
      @bridge.value(0.66),
      @bridge.value(0.59),
    ])
    for
      item_25335 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.083),
          ]),
          @bridge.list([
            @bridge.value(0.29),
            @bridge.value(0.39),
            @bridge.value(0.051),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(0.37),
            @bridge.value(0.047),
          ]),
        ]),
      ) {
      let group_25346 : @bridge.V = item_25335
      let v_x : @bridge.V = @equipment_support.required(group_25346, "0")
      let v_z : @bridge.V = @equipment_support.required(group_25346, "1")
      let v_radius : @bridge.V = @equipment_support.required(group_25346, "2")
      @bridge.invoke(v_bore.val, [v_floor, v_x, v_z, v_radius]) |> ignore
    }
    @bridge.invoke(v_horizontal_plate.val, [
      v_bay,
      @bridge.value("Load lock floor with through ports"),
      @bridge.value("metal"),
      v_floor,
      @bridge.value(-@bridge.number(@bridge.value(0.45))),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_bay,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.055),
      @bridge.value(-@bridge.number(@bridge.value(0.57))),
      @bridge.value(1.22),
      @bridge.value(0.76),
      @bridge.value(0.13),
    ])
    |> ignore
    let v_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_bay,
      @bridge.value("Load lock lid"),
      @bridge.value(0),
      @bridge.value(0.431),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_lid,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.28),
      @bridge.value(0.12),
      @bridge.value(1.22),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lid,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.079),
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
      @bridge.value(0.66),
      @bridge.value(0.045),
      @bridge.value(0.49),
    ])
    |> ignore
    for
      item_25706 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.5))),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
          @bridge.value(0),
          @bridge.value(0.25),
          @bridge.value(0.5),
        ]),
      ) {
      let v_x : @bridge.V = item_25706
      for
        item_25745 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.5))),
            @bridge.value(0.5),
          ]),
        ) {
        let v_z : @bridge.V = item_25745
        @bridge.invoke(v_disk.val, [
          v_lid,
          @bridge.value("rail"),
          v_x,
          @bridge.value(0.073),
          v_z,
          @bridge.value(0.067),
          @bridge.value(0.043),
          @bridge.value("y"),
          @bridge.value("pin"),
        ])
        |> ignore
      }
    }
    let v_valves : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_i : @bridge.V) => {
          let v_frame : @bridge.V = @bridge.invoke(v_group.val, [
            v_bay,
            @bridge.value("Sectioned gate housing"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.645)),
            ),
            @bridge.value(0.015),
            @bridge.value(0),
          ])
          for
            item_25948 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.533))),
                @bridge.value(0.533),
              ]),
            ) {
            let v_z : @bridge.V = item_25948
            @bridge.invoke(v_box.val, [
              v_frame,
              @bridge.value("rail"),
              @bridge.value(0),
              @bridge.value(0),
              v_z,
              @bridge.value(0.22),
              @bridge.value(0.74),
              @bridge.value(0.14),
            ])
            |> ignore
            @bridge.invoke(v_disk.val, [
              v_frame,
              @bridge.value("metal"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.126)),
              ),
              @bridge.value(0.22),
              v_z,
              @bridge.value(0.067),
              @bridge.value(0.035),
              @bridge.value("x"),
              @bridge.value("pin"),
            ])
            |> ignore
            @bridge.invoke(v_disk.val, [
              v_frame,
              @bridge.value("metal"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.126)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.22))),
              v_z,
              @bridge.value(0.067),
              @bridge.value(0.035),
              @bridge.value("x"),
              @bridge.value("pin"),
            ])
            |> ignore
          }
          @bridge.invoke(v_box.val, [
            v_frame,
            @bridge.value("edge"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.077)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.251))),
            @bridge.value(0),
            @bridge.value(0.067),
            @bridge.value(0.204),
            @bridge.value(1.22),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_frame,
            @bridge.value("edge"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.077)),
            ),
            @bridge.value(0.244),
            @bridge.value(0),
            @bridge.value(0.067),
            @bridge.value(0.183),
            @bridge.value(1.22),
          ])
          |> ignore
          let v_blade : @bridge.V = @bridge.invoke(v_group.val, [
            v_frame,
            if @bridge.truth(v_i) {
              @bridge.value("Vacuum-side gate")
            } else {
              @bridge.value("Atmosphere-side gate")
            },
          ])
          let v_plate : @bridge.V = @bridge.invoke(v_box.val, [
            v_blade,
            if @bridge.truth(v_i) {
              @bridge.value("teal")
            } else {
              @bridge.value("brass")
            },
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.105),
            @bridge.value(0.34),
            @bridge.value(1.01),
          ])
          @bridge.put(
            v_plate,
            "name",
            if @bridge.truth(v_i) {
              @bridge.value("Vacuum-side valve plate")
            } else {
              @bridge.value("Atmosphere-side valve plate")
            },
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_blade,
            @bridge.value("rubber"),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_side))) *
              @bridge.number(@bridge.value(0.058)),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.018),
            @bridge.value(0.263),
            @bridge.value(0.93),
          ])
          |> ignore
          let v_stem : @bridge.V = @bridge.invoke(v_group.val, [
            v_frame,
            @bridge.value("Gate actuator stem"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.242))),
            @bridge.value(0.46),
          ])
          @bridge.invoke(v_disk.val, [
            v_stem,
            @bridge.value("metal"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.25))),
            @bridge.value(0),
            @bridge.value(0.057),
            @bridge.value(0.5),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_stem,
            @bridge.value("rail"),
            @bridge.value(0),
            @bridge.value(0.017),
            @bridge.value(0.035),
            @bridge.value(0.089),
            @bridge.value(0.053),
            @bridge.value(0.15),
          ])
          |> ignore
          @bridge.invoke(v_disk.val, [
            v_frame,
            @bridge.value("edge"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.765))),
            @bridge.value(0.46),
            @bridge.value(0.19),
            @bridge.value(0.4),
          ])
          |> ignore
          @bridge.invoke(v_disk.val, [
            v_frame,
            @bridge.value("metal"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.546))),
            @bridge.value(0.46),
            @bridge.value(0.17),
            @bridge.value(0.055),
          ])
          |> ignore
          return @bridge.object([
            ("blade", v_blade),
            ("stem", v_stem),
            ("plate", v_plate),
          ])
        }),
      ],
    )
    let v_cold_plate : @bridge.V = @bridge.invoke(v_group.val, [
      v_bay,
      @bridge.value("Lifted cooling pedestal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0),
    ])
    @bridge.invoke(v_disk.val, [
      v_cold_plate,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.035))),
      @bridge.value(0),
      @bridge.value(0.56),
      @bridge.value(0.069),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cold_plate,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.066))),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.032),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_cold_plate,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.3))),
      @bridge.value(0),
      @bridge.value(0.13),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_bay,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.515))),
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0.21),
    ])
    |> ignore
    for
      item_27074 in @bridge.entries(
        @bridge.list([
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_tau.val) / @bridge.number(@bridge.value(3)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_tau.val),
              ),
            ) /
            @bridge.number(@bridge.value(3)),
          ),
        ]),
      ) {
      let v_a : @bridge.V = item_27074
      @bridge.invoke(v_disk.val, [
        v_bay,
        @bridge.value("ceramic"),
        @bridge.value(
          @bridge.number(@bridge.value(0.326)) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.15))),
        @bridge.value(
          @bridge.number(@bridge.value(0.326)) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
        ),
        @bridge.value(0.047),
        @bridge.value(0.3),
      ])
      |> ignore
    }
    let v_wafer_top : @bridge.V = @bridge.value(0.022)
    let v_sample : @bridge.V = @bridge.invoke(v_wafer.val, [
      v_bay,
      @bridge.value(-@bridge.number(@bridge.value(1.22))),
      @bridge.add(v_wafer_top, @bridge.value(0.08)),
      @bridge.value(0),
      @bridge.value(0.768),
    ])
    @bridge.put(v_sample, "name", @bridge.value("Load lock tracked wafer"))
    |> ignore
    let v_forks : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_i : @bridge.V) => {
          let v_base : @bridge.V = @bridge.invoke(v_group.val, [
            v_bay,
            if @bridge.truth(v_i) {
              @bridge.value("Vacuum-side fork")
            } else {
              @bridge.value("Atmosphere-side fork")
            },
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(1.22)),
            ),
            @bridge.value(0),
            @bridge.value(0),
          ])
          @bridge.invoke(v_box.val, [
            v_base,
            @bridge.value("edge"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.46)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.072))),
            @bridge.value(0),
            @bridge.value(0.17),
            @bridge.value(0.063),
            @bridge.value(0.54),
          ])
          |> ignore
          for
            item_27499 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.2))),
                @bridge.value(0.2),
              ]),
            ) {
            let v_z : @bridge.V = item_27499
            @bridge.invoke(v_box.val, [
              v_base,
              if @bridge.truth(v_i) {
                @bridge.value("teal")
              } else {
                @bridge.value("olive")
              },
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.17)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.037))),
              v_z,
              @bridge.value(0.65),
              @bridge.value(0.048),
              @bridge.value(0.09),
            ])
            |> ignore
            @bridge.invoke(v_disk.val, [
              v_base,
              @bridge.value("ceramic"),
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.009))),
              v_z,
              @bridge.value(0.063),
              @bridge.value(0.018),
            ])
            |> ignore
          }
          return v_base
        }),
      ],
    )
    let v_sight_lines : @bridge.V = @bridge.invoke(v_group.val, [
      v_bay,
      @bridge.value("Pump and vent sight sections"),
    ])
    let v_pump_path : @bridge.V = @bridge.invoke(v_tube.val, [
      v_sight_lines,
      @bridge.value("teal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.39),
        ]),
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(-@bridge.number(@bridge.value(0.52))),
          @bridge.value(0.39),
        ]),
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(0.71),
        ]),
        @bridge.list([
          @bridge.value(0.39),
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          @bridge.value(0.85),
        ]),
        @bridge.list([
          @bridge.value(0.69),
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          @bridge.value(0.85),
        ]),
      ]),
      @bridge.value(0.043),
    ])
    let v_vent_path : @bridge.V = @bridge.invoke(v_tube.val, [
      v_sight_lines,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.73))),
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(0.88),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(0.88),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(-@bridge.number(@bridge.value(0.57))),
          @bridge.value(0.64),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(-@bridge.number(@bridge.value(0.57))),
          @bridge.value(0.37),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.37),
        ]),
      ]),
      @bridge.value(0.036),
    ])
    for
      item_28009 in @bridge.entries(
        @equipment_support.required(v_sight_lines, "children"),
      ) {
      let v_line : @bridge.V = item_28009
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
        @bridge.value(0.55),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_line, "material"),
        "depthWrite",
        @bridge.value(false),
      )
      |> ignore
    }
    @bridge.invoke(v_disk.val, [
      v_bay,
      @bridge.value("rail"),
      @bridge.value(0.71),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(0.85),
      @bridge.value(0.26),
      @bridge.value(0.21),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_bay,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
      @bridge.value(-@bridge.number(@bridge.value(0.38))),
      @bridge.value(0.88),
      @bridge.value(0.18),
      @bridge.value(0.21),
      @bridge.value("x"),
    ])
    |> ignore
    let v_gauge : @bridge.V = @bridge.invoke(v_group.val, [
      v_bay,
      @bridge.value("Load lock pressure status"),
      @bridge.value(-@bridge.number(@bridge.value(0.07))),
      @bridge.value(0.574),
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
    ])
    @bridge.invoke(v_box.val, [
      v_gauge,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.46),
      @bridge.value(0.19),
      @bridge.value(0.14),
    ])
    |> ignore
    let v_pressure : @bridge.V = @bridge.invoke(v_box.val, [
      v_gauge,
      @bridge.value("blue"),
      @bridge.value(0),
      @bridge.value(0.05),
      @bridge.value(0.078),
      @bridge.value(0.36),
      @bridge.value(0.032),
      @bridge.value(0.016),
    ])
    @bridge.put(
      @equipment_support.required(v_gauge, "userData"),
      "pumpCapacity",
      @bridge.value(1),
    )
    |> ignore
    let v_lamps : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value("orange"),
        @bridge.value("brass"),
        @bridge.value("lime"),
      ]),
      "map",
      [
        @bridge.value((v_color : @bridge.V, v_i : @bridge.V) => {
          @bridge.invoke(v_disk.val, [
            v_gauge,
            v_color,
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.14))),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.14)),
              ),
            ),
            @bridge.value(0),
            @bridge.value(0.08),
            @bridge.value(0.071),
            @bridge.value(0.031),
            @bridge.value("z"),
            @bridge.value("pin"),
          ])
        }),
      ],
    )
    let v_traces : @bridge.V = @bridge.call(
      @bridge.list([v_pump_path, v_vent_path]),
      "map",
      [
        @bridge.value((v_path : @bridge.V, v_i : @bridge.V) => {
          @bridge.object([
            ("path", v_path),
            (
              "dots",
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.object([("length", @bridge.value(5))]),
                @bridge.value(() => {
                  let v_dot : @bridge.V = @bridge.invoke(v_mesh.val, [
                    v_bay,
                    @bridge.value("dot"),
                    if @bridge.truth(v_i) {
                      @bridge.value("brass")
                    } else {
                      @bridge.value("lime")
                    },
                    @bridge.value(0),
                    @bridge.value(0),
                    @bridge.value(0),
                    @bridge.value(0.051),
                    @bridge.value(0.051),
                    @bridge.value(0.051),
                  ])
                  @bridge.put(
                    v_dot,
                    "name",
                    if @bridge.truth(v_i) {
                      @bridge.value("Vent trace")
                    } else {
                      @bridge.value("Pumpdown trace")
                    },
                  )
                  |> ignore
                  return v_dot
                }),
              ]),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("bay", v_bay),
      ("sample", v_sample),
      (
        "vacuumFork",
        @equipment_support.required(v_forks, @bridge.text(@bridge.value(1))),
      ),
      (
        "animate",
        @bridge.value((
          v_t : @bridge.V,
          v_gap : @bridge.V,
          v_running : @bridge.V,
        ) => {
          let v_intake : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.057),
                @bridge.value(0.09),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.3),
                @bridge.value(0.35),
              ]),
            ),
          )
          let v_intact : @bridge.V = @bridge.call(v_valves, "every", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_29062 : @bridge.V = arg_0
              let v_plate : @bridge.V = @equipment_support.required(
                group_29062, "plate",
              )
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(
                      @equipment_support.required(v_plate, "position"),
                      "length",
                      [],
                    ),
                    @bridge.value(0.01),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @equipment_support.required(
                          @equipment_support.required(v_plate, "rotation"),
                          "z",
                        ),
                      ]),
                      @bridge.value(0.015),
                      "<",
                    ),
                  )
                },
              )
            }),
          ])
          let v_permitted : @bridge.V = @bridge.and_then(v_intact, () => {
            @bridge.value(@bridge.equal(v_intake, @bridge.value(0)))
          })
          let v_evacuated : @bridge.V = if @bridge.truth(v_permitted) {
            @bridge.call(@bridge.global("Math"), "exp", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(6))),
                    ) *
                    @bridge.number(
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
                                @bridge.number(v_t) -
                                @bridge.number(@bridge.value(0.36)),
                              ),
                            ) /
                            @bridge.number(@bridge.value(0.2)),
                          ),
                          @bridge.value(0),
                          @bridge.value(1),
                        ],
                      ),
                    ),
                  ),
                ) *
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_gauge, "userData"),
                    "pumpCapacity",
                  ),
                ),
              ),
            ])
          } else {
            @bridge.value(1)
          }
          let v_matching : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_running, () => v_permitted),
            () => {
              @bridge.value(
                @bridge.compare(v_evacuated, @bridge.value(0.04), "<"),
              )
            },
          )
          let v_vacuum : @bridge.V = if @bridge.truth(v_matching) {
            @bridge.value(
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_t,
                  @bridge.value(0.58),
                  @bridge.value(0.64),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_t,
                  @bridge.value(0.88),
                  @bridge.value(0.925),
                ]),
              ),
            )
          } else {
            @bridge.value(0)
          }
          let v_pumpdown : @bridge.V = @bridge.and_then(
            @bridge.and_then(@bridge.and_then(v_running, () => v_permitted), () => {
              @bridge.value(@bridge.compare(v_t, @bridge.value(0.36), ">="))
            }),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.56), "<")),
          )
          let v_venting : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(@bridge.and_then(v_running, () => v_permitted), () => {
                @bridge.value(@bridge.equal(v_vacuum, @bridge.value(0)))
              }),
              () => {
                @bridge.value(@bridge.compare(v_t, @bridge.value(0.932), ">="))
              },
            ),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.985), "<")),
          )
          @bridge.put(
            @equipment_support.required(v_gauge, "userData"),
            "state",
            @bridge.object([
              ("pumping", v_pumpdown),
              ("venting", v_venting),
              (
                "ratio",
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "lerp",
                  [
                    v_evacuated,
                    @bridge.value(1),
                    @bridge.invoke(v_step.val, [
                      v_t,
                      @bridge.value(0.932),
                      @bridge.value(0.985),
                    ]),
                  ],
                ),
              ),
              (
                "vacuumOpen",
                @bridge.value(@bridge.compare(v_vacuum, @bridge.value(0), ">")),
              ),
              (
                "intakeOpen",
                @bridge.value(@bridge.compare(v_intake, @bridge.value(0), ">")),
              ),
            ]),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pressure, "scale"),
            "x",
            @bridge.value(
              @bridge.number(@bridge.value(0.36)) *
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(v_gauge, "userData"),
                    "state",
                  ),
                  "ratio",
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_lid, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.431),
              @bridge.value(
                @bridge.number(@bridge.value(0.58)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_valves, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_29820 : @bridge.V = arg_0
              let v_blade : @bridge.V = @equipment_support.required(
                group_29820, "blade",
              )
              let v_stem : @bridge.V = @equipment_support.required(
                group_29820, "stem",
              )
              let v_travel : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.38)) *
                @bridge.number(
                  if @bridge.truth(v_i) {
                    v_vacuum
                  } else {
                    v_intake
                  },
                ),
              )
              @bridge.call(
                @equipment_support.required(v_blade, "position"),
                "set",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          if @bridge.truth(v_i) {
                            @bridge.value(1)
                          } else {
                            @bridge.value(-@bridge.number(@bridge.value(1)))
                          },
                        ) *
                        @bridge.number(@bridge.value(0.14)),
                      ),
                    ) *
                    @bridge.number(v_gap),
                  ),
                  @bridge.value(-@bridge.number(v_travel)),
                  @bridge.value(0),
                ],
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_stem, "position"),
                "y",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.242))),
                  ) -
                  @bridge.number(v_travel),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_entry : @bridge.V = @bridge.invoke(v_step.val, [
            v_t,
            @bridge.value(0.1),
            @bridge.value(0.185),
          ])
          let v_air_retract : @bridge.V = @bridge.invoke(v_step.val, [
            v_t,
            @bridge.value(0.235),
            @bridge.value(0.289),
          ])
          let v_vacuum_entry : @bridge.V = if @bridge.truth(v_matching) {
            @bridge.invoke(v_step.val, [
              v_t,
              @bridge.value(0.65),
              @bridge.value(0.725),
            ])
          } else {
            @bridge.value(0)
          }
          let v_vacuum_retract : @bridge.V = if @bridge.truth(v_matching) {
            @bridge.invoke(v_step.val, [
              v_t,
              @bridge.value(0.774),
              @bridge.value(0.872),
            ])
          } else {
            @bridge.value(0)
          }
          let v_air_height : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.075)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.133)) *
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_t,
                    @bridge.value(0.185),
                    @bridge.value(0.235),
                  ]),
                ),
              ),
            ),
          )
          let v_vac_height : @bridge.V = @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.058))),
            @bridge.value(
              @bridge.number(@bridge.value(0.133)) *
              @bridge.number(
                if @bridge.truth(v_matching) {
                  @bridge.invoke(v_step.val, [
                    v_t,
                    @bridge.value(0.725),
                    @bridge.value(0.774),
                  ])
                } else {
                  @bridge.value(0)
                },
              ),
            ),
          )
          let v_pedestal_height : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.235)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_t,
                    @bridge.value(0.353),
                    @bridge.value(0.4),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step.val, [
                    v_t,
                    @bridge.value(0.57),
                    @bridge.value(0.629),
                  ]),
                ),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_cold_plate, "position"),
            "y",
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              v_pedestal_height,
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(
                v_forks,
                @bridge.text(@bridge.value(0)),
              ),
              "position",
            ),
            "set",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(1.22))),
                ) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_entry),
                    ),
                    v_air_retract,
                  ),
                ),
              ),
              v_air_height,
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(
                v_forks,
                @bridge.text(@bridge.value(1)),
              ),
              "position",
            ),
            "set",
            [
              @bridge.value(
                @bridge.number(@bridge.value(1.22)) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_vacuum_entry),
                    ),
                    v_vacuum_retract,
                  ),
                ),
              ),
              v_vac_height,
              @bridge.value(0),
            ],
          )
          |> ignore
          let v_stage_height : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_cold_plate, "position"),
                    "y",
                  ),
                ) -
                @bridge.number(@bridge.value(0.0005)),
              ),
            ],
          )
          @bridge.call(
            @equipment_support.required(v_sample, "position"),
            "set",
            [
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(1.22))),
                  ) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_entry),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(1.22)) *
                  @bridge.number(v_vacuum_retract),
                ),
              ),
              @bridge.add(
                v_wafer_top,
                @bridge.call(@bridge.global("Math"), "max", [
                  v_stage_height,
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_t, @bridge.value(0.235), "<"),
                      ),
                    ) {
                    v_air_height
                  } else {
                    @bridge.value(0)
                  },
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_t, @bridge.value(0.725), ">"),
                      ),
                    ) {
                    v_vac_height
                  } else {
                    @bridge.value(0)
                  },
                ]),
              ),
              @bridge.value(0),
            ],
          )
          |> ignore
          let v_status : @bridge.V = if @bridge.truth(
              @bridge.alternative(v_pumpdown, () => v_venting),
            ) {
            @bridge.value(1)
          } else if @bridge.truth(
              @bridge.and_then(v_matching, () => {
                @bridge.value(@bridge.compare(v_t, @bridge.value(0.932), "<"))
              }),
            ) {
            @bridge.value(2)
          } else {
            @bridge.value(0)
          }
          @bridge.call(v_lamps, "forEach", [
            @bridge.value((v_lamp : @bridge.V, v_i : @bridge.V) => {
              let v_diameter : @bridge.V = if @bridge.truth(
                  @bridge.value(@bridge.equal(v_i, v_status)),
                ) {
                @bridge.value(0.071)
              } else {
                @bridge.value(0.04)
              }
              @bridge.call(
                @equipment_support.required(v_lamp, "scale"),
                "set",
                [v_diameter, @bridge.value(0.031), v_diameter],
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_traces, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_31040 : @bridge.V = arg_0
              let v_path : @bridge.V = @equipment_support.required(
                group_31040, "path",
              )
              let v_dots : @bridge.V = @equipment_support.required(
                group_31040, "dots",
              )
              @bridge.call(v_dots, "forEach", [
                @bridge.value((v_dot : @bridge.V, v_j : @bridge.V) => {
                  @bridge.put(
                    v_dot,
                    "visible",
                    @bridge.and_then(v_running, () => {
                      if @bridge.truth(v_i) {
                        v_venting
                      } else {
                        v_pumpdown
                      }
                    }),
                  )
                  |> ignore
                  if @bridge.truth(
                      @equipment_support.required(v_dot, "visible"),
                    ) {
                    @equipment_shapes.dispatch_get_point_at(
                      v_path,
                      "getPointAt",
                      [
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_t) *
                                @bridge.number(@bridge.value(9)),
                              ),
                              @bridge.value(
                                @bridge.number(v_j) /
                                @bridge.number(
                                  @equipment_support.required(v_dots, "length"),
                                ),
                              ),
                            ),
                          ) %
                          @bridge.number(@bridge.value(1)),
                        ),
                        @equipment_support.required(v_dot, "position"),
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
              ])
            }),
          ])
          |> ignore
          return v_matching
        }),
      ),
    ])
  })
  v_heated_pedestal.val = @bridge.value((v_parent : @bridge.V) => {
    let v_seat : @bridge.V = @bridge.value(0.278)
    let v_pin_sites : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(3))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
            ) /
            @bridge.number(@bridge.value(3)),
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(0.269)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.269)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ])
        }),
      ],
    )
    let v_perforated : @bridge.V = @bridge.invoke(v_circular_profile.val, [
      @bridge.value(0.377),
    ])
    for item_31536 in @bridge.entries(v_pin_sites) {
      let group_31547 : @bridge.V = item_31536
      let v_x : @bridge.V = @equipment_support.required(group_31547, "0")
      let v_z : @bridge.V = @equipment_support.required(group_31547, "1")
      @bridge.invoke(v_bore.val, [v_perforated, v_x, v_z, @bridge.value(0.034)])
      |> ignore
    }
    let v_face : @bridge.V = @bridge.invoke(v_horizontal_plate.val, [
      v_parent,
      @bridge.value("AlN wafer seat"),
      @bridge.value("ceramic"),
      v_perforated,
      @bridge.value(0.212),
      @bridge.value(
        @bridge.number(v_seat) - @bridge.number(@bridge.value(0.212)),
      ),
      @bridge.value(24),
    ])
    let v_carrier : @bridge.V = @bridge.invoke(v_horizontal_plate.val, [
      v_parent,
      @bridge.value("Perforated ceramic heater carrier"),
      @bridge.value("metal"),
      v_perforated,
      @bridge.value(0.132),
      @bridge.value(0.08),
      @bridge.value(24),
    ])
    let v_wiring : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Heater routing and terminals"),
    ])
    let v_elements : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Embedded heater traces"),
    ])
    let v_leads : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Heater feedthrough shaft"),
    ])
    @bridge.invoke(v_arc.val, [
      v_leads,
      @bridge.value("ceramic"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.157))),
      @bridge.value(0),
      @bridge.value(0.104),
      @bridge.value(0.565),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.47)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.05)),
      ),
      @bridge.value(0.027),
    ])
    |> ignore
    let v_feeds : @bridge.V = @bridge.list([])
    for
      item_32076 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value("brass"),
              @bridge.list([
                @bridge.value(0.087),
                @bridge.value(0.132),
                @bridge.value(0.177),
                @bridge.value(0.216),
              ]),
            ]),
            @bridge.list([
              @bridge.value("copper"),
              @bridge.list([@bridge.value(0.323), @bridge.value(0.35)]),
            ]),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_32087 : @bridge.V = item_32076
      let v_zone : @bridge.V = @equipment_support.required(group_32087, "0")
      let group_32093 : @bridge.V = @equipment_support.required(
        group_32087, "1",
      )
      let v_color : @bridge.V = @equipment_support.required(group_32093, "0")
      let v_radii : @bridge.V = @equipment_support.required(group_32093, "1")
      let v_path : @bridge.V = @bridge.call(v_radii, "flatMap", [
        @bridge.value((v_r : @bridge.V, v_k : @bridge.V) => {
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(31))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              let v_a : @bridge.V = @bridge.add(
                @bridge.value(0.54),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.value(
                                  @bridge.number(v_k) %
                                  @bridge.number(@bridge.value(2)),
                                ),
                                @bridge.value(0),
                              ),
                            ),
                          ) {
                          v_i
                        } else {
                          @bridge.value(
                            @bridge.number(@bridge.value(30)) -
                            @bridge.number(v_i),
                          )
                        },
                      ) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_tau.val) -
                          @bridge.number(@bridge.value(1.08)),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.value(30)),
                ),
              )
              return @bridge.list([
                @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                  ),
                ),
                @bridge.value(0.209),
                @bridge.value(
                  @bridge.number(v_r) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                  ),
                ),
              ])
            }),
          ])
        }),
      ])
      let v_trace_curve : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CatmullRomCurve3",
        ),
        [
          @bridge.call(v_path, "map", [
            @bridge.value((v_v : @bridge.V) => {
              @bridge.invoke(
                v_point.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_v]),
                ]),
              )
            }),
          ]),
          @bridge.value(false),
          @bridge.value("centripetal"),
        ],
      )
      let v_trace : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @equipment_shapes.tube(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "TubeGeometry",
            ),
            [
              v_trace_curve,
              @bridge.value(
                @bridge.number(@equipment_support.required(v_path, "length")) *
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(0.008),
              @bridge.value(6),
              @bridge.value(false),
            ],
          ),
          @bridge.call(
            @equipment_support.required(v_paint.val, @bridge.text(v_color)),
            "clone",
            [],
          ),
        ],
      )
      @bridge.put(
        v_trace,
        "name",
        @bridge.add(@bridge.value("Heater resistive circuit "), v_zone),
      )
      |> ignore
      @bridge.call(v_elements, "add", [v_trace]) |> ignore
      let v_indicators : @bridge.V = @bridge.list([])
      for
        item_32695 in @bridge.entries(
          @bridge.call(
            @bridge.list([
              @equipment_support.required(
                v_path,
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.call(v_path, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ]),
            "entries",
            [],
          ),
        ) {
        let group_32706 : @bridge.V = item_32695
        let v_i : @bridge.V = @equipment_support.required(group_32706, "0")
        let group_32709 : @bridge.V = @equipment_support.required(
          group_32706, "1",
        )
        let v_x : @bridge.V = @equipment_support.required(group_32709, "0")
        let v_z : @bridge.V = @equipment_support.required(group_32709, "2")
        let v_terminal_x : @bridge.V = @bridge.value(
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
            @bridge.add(
              @bridge.value(0.035),
              @bridge.value(
                @bridge.number(v_zone) * @bridge.number(@bridge.value(0.027)),
              ),
            ),
          ),
        )
        let v_routing_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(0.122)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.034)) * @bridge.number(v_zone),
            ),
          ),
        )
        @bridge.invoke(v_disk.val, [
          v_wiring,
          v_color,
          v_x,
          @bridge.value(
            @bridge.number(@bridge.add(@bridge.value(0.205), v_routing_y)) /
            @bridge.number(@bridge.value(2)),
          ),
          v_z,
          @bridge.value(0.02),
          @bridge.value(
            @bridge.number(@bridge.value(0.205)) - @bridge.number(v_routing_y),
          ),
        ])
        |> ignore
        @bridge.invoke(v_tube.val, [
          v_wiring,
          v_color,
          @bridge.list([
            @bridge.list([v_x, v_routing_y, v_z]),
            @bridge.list([v_terminal_x, v_routing_y, @bridge.value(0.042)]),
            @bridge.list([
              v_terminal_x,
              @bridge.value(0.074),
              @bridge.value(0.042),
            ]),
          ]),
          @bridge.value(0.009),
        ])
        |> ignore
        @bridge.invoke(v_disk.val, [
          v_leads,
          v_color,
          v_terminal_x,
          @bridge.value(-@bridge.number(@bridge.value(0.128))),
          @bridge.value(0.042),
          @bridge.value(0.02),
          @bridge.value(0.405),
        ])
        |> ignore
        let v_terminal : @bridge.V = @bridge.invoke(v_disk.val, [
          v_leads,
          @bridge.value("metal"),
          v_terminal_x,
          @bridge.value(-@bridge.number(@bridge.value(0.342))),
          @bridge.value(0.042),
          @bridge.value(0.03),
          @bridge.value(0.052),
        ])
        @bridge.put(
          v_terminal,
          "name",
          @bridge.add(
            @bridge.add(
              @bridge.add(@bridge.value("Heater circuit terminal "), v_zone),
              @bridge.value(" "),
            ),
            v_i,
          ),
        )
        |> ignore
        let v_light : @bridge.V = @bridge.invoke(v_disk.val, [
          v_leads,
          @bridge.value("lime"),
          v_terminal_x,
          @bridge.value(-@bridge.number(@bridge.value(0.372))),
          @bridge.value(0.042),
          @bridge.value(0.024),
          @bridge.value(0.01),
        ])
        @bridge.put(v_light, "visible", @bridge.value(false)) |> ignore
        @bridge.call(v_indicators, "push", [v_light]) |> ignore
      }
      @bridge.call(v_feeds, "push", [
        @bridge.object([("trace", v_trace), ("indicators", v_indicators)]),
      ])
      |> ignore
    }
    @bridge.invoke(v_tube.val, [
      v_leads,
      @bridge.value("teal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.38))),
          @bridge.value(-@bridge.number(@bridge.value(0.023))),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.079),
          @bridge.value(-@bridge.number(@bridge.value(0.023))),
        ]),
        @bridge.list([@bridge.value(0), @bridge.value(0.194), @bridge.value(0)]),
      ]),
      @bridge.value(0.012),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_leads,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0),
      @bridge.value(0.03),
      @bridge.value(0.026),
    ])
    |> ignore
    let v_lift : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Heater pin lift ring and actuator flange"),
    ])
    @bridge.invoke(v_arc.val, [
      v_lift,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.103))),
      @bridge.value(0),
      @bridge.value(0.209),
      @bridge.value(0.038),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.135),
    ])
    |> ignore
    @bridge.invoke(v_arc.val, [
      v_lift,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.151))),
      @bridge.value(0),
      @bridge.value(0.133),
      @bridge.value(0.033),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.079),
    ])
    |> ignore
    let v_bellows_base : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.402)),
    )
    let v_bellows_end : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.167)),
    )
    let v_profile : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0.163), @bridge.value(0)]),
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_33764 = true
      while true {
        if first_33764 {
          first_33764 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(24), "<=")),
          ) {
          break
        }
        @bridge.call(v_profile, "push", [
          @bridge.list([
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0),
                  ),
                ),
              ) {
              @bridge.value(0.172)
            } else {
              @bridge.value(0.206)
            },
            @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(24)),
            ),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.call(v_profile, "push", [
      @bridge.list([@bridge.value(0.163), @bridge.value(1)]),
      @bridge.list([@bridge.value(0.163), @bridge.value(0)]),
    ])
    |> ignore
    let v_bellows : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile, "map", [
            @bridge.value((v_v : @bridge.V) => {
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Vector2",
                ),
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_v]),
                ]),
              )
            }),
          ]),
          @bridge.value(40),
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
        @equipment_support.required(v_paint.val, "rail"),
      ],
    )
    @bridge.put(v_bellows, "name", @bridge.value("Sectioned pedestal bellows"))
    |> ignore
    @bridge.put(
      @equipment_support.required(v_bellows, "position"),
      "y",
      v_bellows_base,
    )
    |> ignore
    @bridge.call(v_parent, "add", [v_bellows]) |> ignore
    @bridge.invoke(v_arc.val, [
      v_parent,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_bellows_base) - @bridge.number(@bridge.value(0.018)),
      ),
      @bridge.value(0),
      @bridge.value(0.128),
      @bridge.value(0.035),
      @bridge.value(0),
      v_tau.val,
      @bridge.value(0.095),
    ])
    |> ignore
    for item_34179 in @bridge.entries(@bridge.call(v_pin_sites, "entries", [])) {
      let group_34190 : @bridge.V = item_34179
      let v_i : @bridge.V = @equipment_support.required(group_34190, "0")
      let group_34193 : @bridge.V = @equipment_support.required(
        group_34190, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_34193, "0")
      let v_z : @bridge.V = @equipment_support.required(group_34193, "1")
      @bridge.invoke(v_disk.val, [
        v_lift,
        @bridge.value("metal"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.096))),
        v_z,
        @bridge.value(0.062),
        @bridge.value(0.049),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_lift,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(0.076),
        v_z,
        @bridge.value(0.039),
        @bridge.value(0.35),
      ])
      |> ignore
      let v_tip : @bridge.V = @bridge.invoke(v_disk.val, [
        v_lift,
        @bridge.value("ceramic"),
        v_x,
        @bridge.value(
          @bridge.number(v_seat) - @bridge.number(@bridge.value(0.023)),
        ),
        v_z,
        @bridge.value(0.051),
        @bridge.value(0.014),
      ])
      @bridge.put(
        v_tip,
        "name",
        @bridge.add(@bridge.value("Heater lift pin tip "), v_i),
      )
      |> ignore
      let v_link : @bridge.V = @bridge.invoke(v_box.val, [
        v_lift,
        @bridge.value("edge"),
        @bridge.value(
          @bridge.number(v_x) * @bridge.number(@bridge.value(0.775)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.129))),
        @bridge.value(
          @bridge.number(v_z) * @bridge.number(@bridge.value(0.775)),
        ),
        @bridge.value(0.056),
        @bridge.value(0.037),
        @bridge.value(0.174),
      ])
      @bridge.put(
        @equipment_support.required(v_link, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_tau.val)),
          ) /
          @bridge.number(@bridge.value(3)),
        ),
      )
      |> ignore
    }
    let v_sample : @bridge.V = @bridge.invoke(v_wafer.val, [
      v_parent,
      @bridge.value(0),
      @bridge.add(v_seat, @bridge.value(0.022)),
      @bridge.value(0),
      @bridge.value(0.84),
    ])
    @bridge.put(v_sample, "name", @bridge.value("Tracked heated wafer"))
    |> ignore
    return @bridge.object([
      ("sample", v_sample),
      (
        "animate",
        @bridge.value((
          v_t : @bridge.V,
          v_gap : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          let v_stroke : @bridge.V = if @bridge.truth(v_selected) {
            @bridge.value(
              @bridge.number(@bridge.value(0.178)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_t,
                      @bridge.value(0.12),
                      @bridge.value(0.33),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_t,
                      @bridge.value(0.49),
                      @bridge.value(0.72),
                    ]),
                  ),
                ),
              ),
            )
          } else {
            @bridge.value(0)
          }
          @bridge.put(
            @equipment_support.required(v_face, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.212),
              @bridge.value(
                @bridge.number(@bridge.value(0.31)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_carrier, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.132),
              @bridge.value(
                @bridge.number(@bridge.value(0.05)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_elements, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.177)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_wiring, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.082)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_lift, "position"),
            "y",
            v_stroke,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_bellows, "scale"),
            "y",
            @bridge.add(
              @bridge.value(
                @bridge.number(v_bellows_end) - @bridge.number(v_bellows_base),
              ),
              v_stroke,
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_sample, "position"),
            "y",
            @bridge.add(
              @bridge.add(
                @bridge.add(v_seat, @bridge.value(0.022)),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  @bridge.value(
                    @bridge.number(v_stroke) -
                    @bridge.number(@bridge.value(0.016)),
                  ),
                ]),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.42)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          for
            item_35056 in @bridge.entries(@bridge.call(v_feeds, "entries", [])) {
            let group_35067 : @bridge.V = item_35056
            let v_i : @bridge.V = @equipment_support.required(group_35067, "0")
            let group_35070 : @bridge.V = @equipment_support.required(
              group_35067, "1",
            )
            let v_trace : @bridge.V = @equipment_support.required(
              group_35070, "trace",
            )
            let v_indicators : @bridge.V = @equipment_support.required(
              group_35070, "indicators",
            )
            let v_active : @bridge.V = @bridge.and_then(
              @bridge.and_then(v_selected, () => {
                @bridge.value(
                  @bridge.compare(
                    v_t,
                    @bridge.add(
                      @bridge.value(0.74),
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(@bridge.value(0.08)),
                      ),
                    ),
                    ">",
                  ),
                )
              }),
              () => {
                @bridge.value(@bridge.compare(v_t, @bridge.value(0.99), "<"))
              },
            )
            @bridge.call(
              @equipment_support.required(
                @equipment_support.required(v_trace, "material"),
                "emissive",
              ),
              "setHex",
              [
                if @bridge.truth(v_active) {
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                    ) {
                    @bridge.value(9397543)
                  } else {
                    @bridge.value(9977889)
                  }
                } else {
                  @bridge.value(0)
                },
              ],
            )
            |> ignore
            for item_35267 in @bridge.entries(v_indicators) {
              let v_light : @bridge.V = item_35267
              @bridge.put(v_light, "visible", v_active) |> ignore
            }
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_indexing_collar.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_color : @bridge.V,
    v_profile : @bridge.V,
    arg_4 : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
    let v_sweep : @bridge.V = @bridge.defaulted(arg_5, () => v_tau.val)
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
    let v_geometry : @bridge.V = @bridge.invoke(
      @bridge.value(@equipment_shapes.lathe),
      [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(v_profile, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_35549 : @bridge.V = arg_0
            let v_r : @bridge.V = @equipment_support.required(group_35549, "0")
            let v_y : @bridge.V = @equipment_support.required(group_35549, "1")
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [v_r, v_y],
            )
          }),
        ]),
        @bridge.call(@bridge.global("Math"), "ceil", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(36)) * @bridge.number(v_sweep),
              ),
            ) /
            @bridge.number(v_tau.val),
          ),
        ]),
        v_start,
        v_sweep,
      ],
    )
    let v_piece : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [v_geometry, v_material],
    )
    @bridge.put(v_piece, "name", v_name) |> ignore
    @bridge.call(v_parent, "add", [v_piece]) |> ignore
    return v_piece
  })
  v_deposition_index_drive.val = @bridge.value((v_body : @bridge.V) => {
    let v_drive : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Indexer lift and rotary drive"),
    ])
    let v_seal_y : @bridge.V = @bridge.value(0.965)
    let v_seal_foot_y : @bridge.V = @bridge.value(0.635)
    let v_screw_lead : @bridge.V = @bridge.value(0.049)
    @bridge.invoke(v_box.val, [
      v_drive,
      @bridge.value("edge"),
      @bridge.value(0.042),
      @bridge.value(0.46),
      @bridge.value(-@bridge.number(@bridge.value(0.031))),
      @bridge.value(0.956),
      @bridge.value(0.028),
      @bridge.value(0.53),
    ])
    |> ignore
    @bridge.invoke(v_mounts.val, [
      v_drive,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.356))),
        @bridge.value(0.435),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.257))),
        @bridge.value(0.184),
      ]),
      @bridge.value(0.478),
    ])
    |> ignore
    @bridge.invoke(v_indexing_collar.val, [
      v_drive,
      @bridge.value("Fixed chamber seal flange"),
      @bridge.value("metal"),
      @bridge.list([
        @bridge.list([@bridge.value(0.128), @bridge.value(0.949)]),
        @bridge.list([@bridge.value(0.252), @bridge.value(0.949)]),
        @bridge.list([@bridge.value(0.252), @bridge.value(0.982)]),
        @bridge.list([@bridge.value(0.128), @bridge.value(0.982)]),
        @bridge.list([@bridge.value(0.128), @bridge.value(0.949)]),
      ]),
    ])
    |> ignore
    let v_lifts : @bridge.V = @bridge.invoke(v_group.val, [
      v_drive,
      @bridge.value("Indexer Z carriage"),
    ])
    let v_lower_seal : @bridge.V = @bridge.invoke(v_group.val, [
      v_lifts,
      @bridge.value("Moving lower seal flange"),
      @bridge.value(0),
      v_seal_foot_y,
      @bridge.value(0),
    ])
    @bridge.invoke(v_indexing_collar.val, [
      v_lower_seal,
      @bridge.value("Lower bellows mounting face"),
      @bridge.value("edge"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.084),
          @bridge.value(-@bridge.number(@bridge.value(0.024))),
        ]),
        @bridge.list([
          @bridge.value(0.181),
          @bridge.value(-@bridge.number(@bridge.value(0.024))),
        ]),
        @bridge.list([@bridge.value(0.181), @bridge.value(0)]),
        @bridge.list([@bridge.value(0.084), @bridge.value(0)]),
        @bridge.list([
          @bridge.value(0.084),
          @bridge.value(-@bridge.number(@bridge.value(0.024))),
        ]),
      ]),
    ])
    |> ignore
    let v_folds : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(41))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_r : @bridge.V = if @bridge.truth(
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
          @bridge.value(0.177)
        } else {
          @bridge.value(0.147)
        }
        return @bridge.list([
          v_r,
          @bridge.value(@bridge.number(v_i) / @bridge.number(@bridge.value(40))),
        ])
      }),
    ])
    let v_bellows : @bridge.V = @bridge.invoke(v_indexing_collar.val, [
      v_drive,
      @bridge.value("Axial vacuum bellows"),
      @bridge.value("metal"),
      v_folds,
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.33)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.34)),
      ),
    ])
    let v_front_folds : @bridge.V = @bridge.invoke(v_indexing_collar.val, [
      v_drive,
      @bridge.value("Bellows front section"),
      @bridge.value("metal"),
      v_folds,
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.33)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.66)),
      ),
    ])
    for
      item_36740 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.275))),
          @bridge.value(0.275),
        ]),
      ) {
      let v_x : @bridge.V = item_36740
      @bridge.invoke(v_disk.val, [
        v_drive,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.477),
        @bridge.value(0.066),
        @bridge.value(0.131),
        @bridge.value(0.057),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_drive,
        @bridge.value("metal"),
        v_x,
        @bridge.value(0.719),
        @bridge.value(0.066),
        @bridge.value(0.048),
        @bridge.value(0.434),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_drive,
        @bridge.value("edge"),
        v_x,
        @bridge.value(0.939),
        @bridge.value(0.066),
        @bridge.value(0.111),
        @bridge.value(0.024),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_lifts,
        @bridge.value("rail"),
        @bridge.value(@bridge.number(v_x) * @bridge.number(@bridge.value(0.67))),
        @bridge.value(0.574),
        @bridge.value(0.066),
        @bridge.value(0.192),
        @bridge.value(0.058),
        @bridge.value(0.109),
      ])
      |> ignore
      @bridge.invoke(v_indexing_collar.val, [
        @bridge.invoke(v_group.val, [
          v_lifts,
          @bridge.value("Lift guide bushing"),
          v_x,
          @bridge.value(0.572),
          @bridge.value(0.066),
        ]),
        @bridge.value("Guide housing"),
        @bridge.value("edge"),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.025),
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
          @bridge.list([
            @bridge.value(0.061),
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
          @bridge.list([@bridge.value(0.061), @bridge.value(0.045)]),
          @bridge.list([@bridge.value(0.025), @bridge.value(0.045)]),
          @bridge.list([
            @bridge.value(0.025),
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
          ]),
        ]),
      ])
      |> ignore
    }
    let v_drive_x : @bridge.V = @bridge.value(0.369)
    let v_drive_z : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.117)),
    )
    let v_screw : @bridge.V = @bridge.invoke(v_group.val, [
      v_drive,
      @bridge.value("Indexer Z lead screw"),
      v_drive_x,
      @bridge.value(0.528),
      v_drive_z,
    ])
    @bridge.invoke(v_disk.val, [
      v_screw,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.203),
      @bridge.value(0),
      @bridge.value(0.063),
      @bridge.value(0.409),
    ])
    |> ignore
    let v_helix : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(133))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_y : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(0.392)),
                  ),
                ) /
                @bridge.number(@bridge.value(132)),
              ),
              @bridge.value(0.017),
            )
            let v_angle : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_y) * @bridge.number(v_tau.val)),
              ) /
              @bridge.number(v_screw_lead),
            )
            return @bridge.invoke(v_point.val, [
              @bridge.value(
                @bridge.number(@bridge.value(0.042)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                ),
              ),
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(0.042)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                ),
              ),
            ])
          }),
        ]),
      ],
    )
    @bridge.call(v_screw, "add", [
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @equipment_shapes.tube(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "TubeGeometry",
            ),
            [
              v_helix,
              @bridge.value(132),
              @bridge.value(0.007),
              @bridge.value(6),
            ],
          ),
          @equipment_support.required(v_paint.val, "rail"),
        ],
      ),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_drive,
      @bridge.value("frame"),
      v_drive_x,
      @bridge.value(0.501),
      v_drive_z,
      @bridge.value(0.177),
      @bridge.value(0.097),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_drive,
      @bridge.value("brass"),
      v_drive_x,
      @bridge.value(0.941),
      v_drive_z,
      @bridge.value(0.105),
      @bridge.value(0.028),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lifts,
      @bridge.value("rail"),
      @bridge.value(0.226),
      @bridge.value(0.59),
      v_drive_z,
      @bridge.value(0.25),
      @bridge.value(0.045),
      @bridge.value(0.103),
    ])
    |> ignore
    @bridge.invoke(v_indexing_collar.val, [
      @bridge.invoke(v_group.val, [
        v_lifts,
        @bridge.value("Indexer brass lift nut"),
        v_drive_x,
        @bridge.value(0.59),
        v_drive_z,
      ]),
      @bridge.value("Lift nut threaded sleeve"),
      @bridge.value("brass"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.049),
          @bridge.value(-@bridge.number(@bridge.value(0.026))),
        ]),
        @bridge.list([
          @bridge.value(0.075),
          @bridge.value(-@bridge.number(@bridge.value(0.026))),
        ]),
        @bridge.list([@bridge.value(0.075), @bridge.value(0.026)]),
        @bridge.list([@bridge.value(0.049), @bridge.value(0.026)]),
        @bridge.list([
          @bridge.value(0.049),
          @bridge.value(-@bridge.number(@bridge.value(0.026))),
        ]),
      ]),
    ])
    |> ignore
    let v_motor : @bridge.V = @bridge.invoke(v_group.val, [
      v_lifts,
      @bridge.value("Elevating theta stator"),
      @bridge.value(0),
      @bridge.value(0.547),
      @bridge.value(0),
    ])
    @bridge.invoke(v_indexing_collar.val, [
      v_motor,
      @bridge.value("Sectioned theta motor stator"),
      @bridge.value("edge"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.081),
          @bridge.value(-@bridge.number(@bridge.value(0.063))),
        ]),
        @bridge.list([
          @bridge.value(0.156),
          @bridge.value(-@bridge.number(@bridge.value(0.063))),
        ]),
        @bridge.list([@bridge.value(0.156), @bridge.value(0.048)]),
        @bridge.list([@bridge.value(0.081), @bridge.value(0.048)]),
        @bridge.list([
          @bridge.value(0.081),
          @bridge.value(-@bridge.number(@bridge.value(0.063))),
        ]),
      ]),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.41)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.18)),
      ),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_38149 = true
      while true {
        if first_38149 {
          first_38149 = false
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
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.add(v_i, @bridge.value(1))) *
              @bridge.number(v_tau.val),
            ),
          ) /
          @bridge.number(@bridge.value(12)),
        )
        let v_coil : @bridge.V = @bridge.invoke(v_box.val, [
          v_motor,
          @bridge.value("copper"),
          @bridge.value(
            @bridge.number(@bridge.value(0.101)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(0.101)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(0.044),
          @bridge.value(0.061),
          @bridge.value(0.038),
        ])
        @bridge.put(@equipment_support.required(v_coil, "rotation"), "y", v_a)
        |> ignore
      }
    }
    let v_bearing_heights : @bridge.V = @bridge.list([
      @bridge.value(0.601),
      @bridge.value(0.626),
    ])
    let v_balls : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_geometry.val, "dot"),
        @equipment_support.required(v_paint.val, "metal"),
        @bridge.value(20),
      ],
    )
    @bridge.put(v_balls, "name", @bridge.value("Indexer rotary bearing balls"))
    |> ignore
    @bridge.call(v_lifts, "add", [v_balls]) |> ignore
    let v_ball_pose : @bridge.V = @bridge.call(
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Matrix4",
        ),
        [],
      ),
      "makeScale",
      [@bridge.value(0.021), @bridge.value(0.021), @bridge.value(0.021)],
    )
    for
      item_38560 in @bridge.entries(
        @bridge.call(v_bearing_heights, "entries", []),
      ) {
      let group_38571 : @bridge.V = item_38560
      let v_row : @bridge.V = @equipment_support.required(group_38571, "0")
      let v_height : @bridge.V = @equipment_support.required(group_38571, "1")
      @bridge.invoke(v_indexing_collar.val, [
        v_lifts,
        @bridge.value("Rotating shaft bearing outer race"),
        @bridge.value("metal"),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.091),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.01)),
            ),
          ]),
          @bridge.list([
            @bridge.value(0.109),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.01)),
            ),
          ]),
          @bridge.list([
            @bridge.value(0.109),
            @bridge.add(v_height, @bridge.value(0.01)),
          ]),
          @bridge.list([
            @bridge.value(0.091),
            @bridge.add(v_height, @bridge.value(0.01)),
          ]),
          @bridge.list([
            @bridge.value(0.091),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.01)),
            ),
          ]),
        ]),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_38800 = true
      while true {
        if first_38800 {
          first_38800 = false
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
              @bridge.number(v_tau.val) *
              @bridge.number(
                @bridge.add(
                  v_i,
                  @bridge.value(
                    @bridge.number(v_row) / @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(10)),
        )
        @bridge.call(v_balls, "setMatrixAt", [
          @bridge.add(
            v_i,
            @bridge.value(
              @bridge.number(v_row) * @bridge.number(@bridge.value(10)),
            ),
          ),
          @bridge.call(v_ball_pose, "setPosition", [
            @bridge.value(
              @bridge.number(@bridge.value(0.0795)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
            v_height,
            @bridge.value(
              @bridge.number(@bridge.value(0.0795)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
          ]),
        ])
        |> ignore
      }
    }
    let v_shaft : @bridge.V = @bridge.invoke(v_group.val, [
      v_drive,
      @bridge.value("Indexer through-shaft"),
    ])
    for item_39037 in @bridge.entries(v_bearing_heights) {
      let v_height : @bridge.V = item_39037
      @bridge.invoke(v_indexing_collar.val, [
        v_shaft,
        @bridge.value("Rotating shaft bearing inner race"),
        @bridge.value("edge"),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.056),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.009)),
            ),
          ]),
          @bridge.list([
            @bridge.value(0.067),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.009)),
            ),
          ]),
          @bridge.list([
            @bridge.value(0.067),
            @bridge.add(v_height, @bridge.value(0.009)),
          ]),
          @bridge.list([
            @bridge.value(0.056),
            @bridge.add(v_height, @bridge.value(0.009)),
          ]),
          @bridge.list([
            @bridge.value(0.056),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.009)),
            ),
          ]),
        ]),
      ])
      |> ignore
    }
    @bridge.invoke(v_disk.val, [
      v_shaft,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.918),
      @bridge.value(0),
      @bridge.value(0.113),
      @bridge.value(0.798),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_shaft,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0.548),
      @bridge.value(0),
      @bridge.value(0.145),
      @bridge.value(0.084),
    ])
    |> ignore
    for
      item_39345 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_39345
      @bridge.invoke(v_box.val, [
        v_shaft,
        @bridge.value("brass"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.046)),
        ),
        @bridge.value(0.555),
        @bridge.value(0),
        @bridge.value(0.055),
        @bridge.value(0.065),
        @bridge.value(0.022),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_shaft,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(1.301),
      @bridge.value(0),
      @bridge.value(0.203),
      @bridge.value(0.079),
      @bridge.value(0.099),
    ])
    |> ignore
    @bridge.invoke(v_disk.val, [
      v_shaft,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(1.271),
      @bridge.value(0),
      @bridge.value(0.24),
      @bridge.value(0.043),
    ])
    |> ignore
    return @bridge.object([
      (
        "animate",
        @bridge.value((
          v_stroke : @bridge.V,
          v_angle : @bridge.V,
          v_gap : @bridge.V,
          v_open : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_lifts, "position"),
            "y",
            v_stroke,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shaft, "position"),
            "y",
            @bridge.add(
              v_stroke,
              @bridge.value(
                @bridge.number(@bridge.value(0.6)) * @bridge.number(v_gap),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shaft, "rotation"),
            "y",
            v_angle,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_screw, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_tau.val) * @bridge.number(v_stroke),
                ),
              ) /
              @bridge.number(v_screw_lead),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_balls, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v_angle) / @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          for
            item_39754 in @bridge.entries(
              @bridge.list([v_bellows, v_front_folds]),
            ) {
            let v_section : @bridge.V = item_39754
            @bridge.put(
              @equipment_support.required(v_section, "position"),
              "y",
              @bridge.add(v_seal_foot_y, v_stroke),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_section, "scale"),
              "y",
              @bridge.value(
                @bridge.number(v_seal_y) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_section, "position"),
                    "y",
                  ),
                ),
              ),
            )
            |> ignore
          }
          @bridge.put(
            v_front_folds,
            "visible",
            @bridge.value(!@bridge.truth(v_open)),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_make_deposition.val = @bridge.value(() => {
    let v_root : @bridge.V = @bridge.invoke(v_group.val, [
      @bridge.null_value,
      @bridge.value("DP-02 · Deposition platform"),
    ])
    let v_shell : @bridge.V = @bridge.invoke(v_deposition_cover.val, [v_root])
    @bridge.invoke(v_base.val, [v_root, @bridge.value(7.34), @bridge.value(4.8)])
    |> ignore
    let v_body : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Shared vacuum chamber"),
      @bridge.value(0.97),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_belly : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(1.77), @bridge.value(0.45)]),
      @bridge.list([@bridge.value(1.99), @bridge.value(0.45)]),
      @bridge.list([@bridge.value(1.99), @bridge.value(0.98)]),
      @bridge.list([@bridge.value(1.77), @bridge.value(0.98)]),
      @bridge.list([@bridge.value(1.77), @bridge.value(0.45)]),
    ])
    @bridge.invoke(v_indexing_collar.val, [
      v_body,
      @bridge.value("Sectioned chamber lower skirt"),
      @bridge.value("frame"),
      v_belly,
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.04)),
      ),
    ])
    |> ignore
    let v_chamber_cover : @bridge.V = @bridge.invoke(v_indexing_collar.val, [
      v_body,
      @bridge.value("Lower chamber front skirt"),
      @bridge.value("frame"),
      v_belly,
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.48)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.96)),
      ),
    ])
    let v_floor_profile : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0.164), @bridge.value(0.98)]),
      @bridge.list([@bridge.value(2.01), @bridge.value(0.98)]),
      @bridge.list([@bridge.value(2.01), @bridge.value(1.12)]),
      @bridge.list([@bridge.value(0.164), @bridge.value(1.12)]),
      @bridge.list([@bridge.value(0.164), @bridge.value(0.98)]),
    ])
    let v_cut_start : @bridge.V = @bridge.value(0.425)
    let v_cut_end : @bridge.V = @bridge.value(1.14)
    @bridge.invoke(v_indexing_collar.val, [
      v_body,
      @bridge.value("Chamber floor with indexer bore"),
      @bridge.value("metal"),
      v_floor_profile,
      v_cut_end,
      @bridge.add(
        @bridge.value(@bridge.number(v_tau.val) - @bridge.number(v_cut_end)),
        v_cut_start,
      ),
    ])
    |> ignore
    let v_solid_sector : @bridge.V = @bridge.invoke(v_indexing_collar.val, [
      v_body,
      @bridge.value("Chamber floor sightline sector"),
      @bridge.value("metal"),
      v_floor_profile,
      v_cut_start,
      @bridge.value(@bridge.number(v_cut_end) - @bridge.number(v_cut_start)),
    ])
    let v_cut_faces : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Chamber floor cut faces"),
    ])
    for item_40954 in @bridge.entries(@bridge.list([v_cut_start, v_cut_end])) {
      let v_angle : @bridge.V = item_40954
      let v_side : @bridge.V = @bridge.invoke(v_group.val, [
        v_cut_faces,
        @bridge.value("Cut surface"),
        @bridge.value(0),
        @bridge.value(1.05),
        @bridge.value(0),
      ])
      @bridge.put(@equipment_support.required(v_side, "rotation"), "y", v_angle)
      |> ignore
      @bridge.invoke(v_box.val, [
        v_side,
        @bridge.value("edge"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1.087),
        @bridge.value(0.003),
        @bridge.value(0.14),
        @bridge.value(1.846),
      ])
      |> ignore
    }
    @bridge.invoke(v_arc.val, [
      v_body,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(1.48),
      @bridge.value(0),
      @bridge.value(1.92),
      @bridge.value(0.86),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.56)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.95)),
      ),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_body,
      @bridge.value(0),
      @bridge.value(1.04),
      @bridge.value(0),
      @bridge.value(4.02),
      @bridge.value("y"),
      @bridge.value("metal"),
      @bridge.value(false),
    ])
    |> ignore
    let v_carousel : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Lift-and-rotate indexing spider"),
      @bridge.value(0),
      @bridge.value(1.18),
      @bridge.value(0),
    ])
    let v_drive : @bridge.V = @bridge.invoke(v_deposition_index_drive.val, [
      v_body,
    ])
    @bridge.invoke(v_disk.val, [
      v_carousel,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(0.59),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_flange.val, [
      v_carousel,
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(0.57),
      @bridge.value("y"),
      @bridge.value("ceramic"),
      @bridge.value(false),
    ])
    |> ignore
    let v_heads : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Gas showerheads and manifold"),
      @bridge.value(0),
      @bridge.value(2.18),
      @bridge.value(0),
    ])
    let v_cups : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0), @bridge.value(1.12)]),
      @bridge.list([@bridge.value(1.12), @bridge.value(0)]),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1.12))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.12))),
        @bridge.value(0),
      ]),
    ])
    let v_lid : @bridge.V = @bridge.invoke(v_group.val, [
      v_heads,
      @bridge.value("QSM lid and station seals"),
    ])
    let v_plate : @bridge.V = @bridge.invoke(v_circular_profile.val, [
      @bridge.value(1.99),
    ])
    for item_41730 in @bridge.entries(v_cups) {
      let group_41741 : @bridge.V = item_41730
      let v_x : @bridge.V = @equipment_support.required(group_41741, "0")
      let v_z : @bridge.V = @equipment_support.required(group_41741, "1")
      @bridge.invoke(v_bore.val, [v_plate, v_x, v_z, @bridge.value(0.53)])
      |> ignore
    }
    @bridge.invoke(v_horizontal_plate.val, [
      v_lid,
      @bridge.value("QSM shared four-opening top plate"),
      @bridge.value("edge"),
      v_plate,
      @bridge.value(0.154),
      @bridge.value(0.064),
      @bridge.value(24),
    ])
    |> ignore
    for item_41865 in @bridge.entries(v_cups) {
      let group_41876 : @bridge.V = item_41865
      let v_x : @bridge.V = @equipment_support.required(group_41876, "0")
      let v_z : @bridge.V = @equipment_support.required(group_41876, "1")
      @bridge.invoke(v_arc.val, [
        v_lid,
        @bridge.value("rubber"),
        v_x,
        @bridge.value(0.146),
        v_z,
        @bridge.value(0.525),
        @bridge.value(0.016),
        @bridge.value(0),
        v_tau.val,
        @bridge.value(0.035),
      ])
      |> ignore
    }
    let v_front : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Fixed heated chuck"),
      @bridge.value(0),
      @bridge.value(1.18),
      @bridge.value(1.12),
    ])
    let v_pedestal : @bridge.V = @bridge.invoke(v_heated_pedestal.val, [v_front])
    let v_pedestal_fixture : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Pedestal inspection mount"),
      @bridge.value(0),
      @bridge.value(0.895),
      @bridge.value(2.16),
    ])
    @bridge.invoke(v_box.val, [
      v_pedestal_fixture,
      @bridge.value("metal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.61),
      @bridge.value(0.055),
      @bridge.value(0.49),
    ])
    |> ignore
    for
      item_42180 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.23))),
          @bridge.value(0.23),
        ]),
      ) {
      let v_x : @bridge.V = item_42180
      @bridge.invoke(v_box.val, [
        v_pedestal_fixture,
        @bridge.value("frame"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.163))),
        @bridge.value(-@bridge.number(@bridge.value(0.07))),
        @bridge.value(0.1),
        @bridge.value(0.29),
        @bridge.value(0.33),
      ])
      |> ignore
    }
    let mut v_shower : @bridge.V = @bridge.missing
    let mut v_receiving_wafer : @bridge.V = @bridge.missing
    let mut v_receiver_pins : @bridge.V = @bridge.missing
    let v_carriers : @bridge.V = @bridge.list([])
    let v_station_wafers : @bridge.V = @bridge.list([])
    let v_indexed_samples : @bridge.V = @bridge.list([])
    let v_carrier_rest : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0.353), @bridge.value(0.201)]),
      @bridge.list([@bridge.value(0.43), @bridge.value(0.201)]),
      @bridge.list([@bridge.value(0.43), @bridge.value(0.236)]),
      @bridge.list([@bridge.value(0.353), @bridge.value(0.236)]),
      @bridge.list([@bridge.value(0.353), @bridge.value(0.201)]),
    ])
    for item_42470 in @bridge.entries(@bridge.call(v_cups, "entries", [])) {
      let group_42481 : @bridge.V = item_42470
      let v_index : @bridge.V = @equipment_support.required(group_42481, "0")
      let group_42489 : @bridge.V = @equipment_support.required(
        group_42481, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_42489, "0")
      let v_z : @bridge.V = @equipment_support.required(group_42489, "1")
      let v_seat : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
        ) {
        v_front
      } else {
        @bridge.invoke(v_group.val, [
          v_body,
          @bridge.add(
            @bridge.value("Fixed station "),
            @bridge.add(v_index, @bridge.value(1)),
          ),
          v_x,
          @bridge.value(1.18),
          v_z,
        ])
      }
      @bridge.invoke(v_indexing_collar.val, [
        v_seat,
        @bridge.value("Station ring landing shoulder"),
        @bridge.value("metal"),
        v_carrier_rest,
      ])
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.equal(v_index, @bridge.value(0)))) {
        let v_station : @bridge.V = v_seat
        @bridge.invoke(v_disk.val, [
          v_station,
          @bridge.value("rail"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.065))),
          @bridge.value(0),
          @bridge.value(0.56),
          @bridge.value(0.25),
        ])
        |> ignore
        @bridge.invoke(v_disk.val, [
          v_station,
          @bridge.value("olive"),
          @bridge.value(0),
          @bridge.value(0.15),
          @bridge.value(0),
          @bridge.value(0.77),
          @bridge.value(0.17),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v_disk.val, [
            v_station,
            @bridge.value("ceramic"),
            @bridge.value(0),
            @bridge.value(0.24),
            @bridge.value(0),
            @bridge.value(0.73),
            @bridge.value(0.074),
          ]),
          "name",
          @bridge.add(@bridge.value("Deposition pedestal face "), v_index),
        )
        |> ignore
        for
          item_42947 in @bridge.entries(
            @bridge.list([
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_tau.val) / @bridge.number(@bridge.value(3)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_tau.val) * @bridge.number(@bridge.value(2)),
                  ),
                ) /
                @bridge.number(@bridge.value(3)),
              ),
            ]),
          ) {
          let v_a : @bridge.V = item_42947
          let v_px : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
            ) {
            @bridge.value(
              @bridge.number(@bridge.value(0.29)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            )
          } else {
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            )
          }
          let v_pz : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
            ) {
            @bridge.value(
              @bridge.number(@bridge.value(0.29)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            )
          } else {
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            )
          }
          @bridge.invoke(v_disk.val, [
            v_station,
            @bridge.value("frame"),
            v_px,
            @bridge.value(0.276),
            v_pz,
            @bridge.value(0.07),
            @bridge.value(0.012),
          ])
          |> ignore
        }
        let v_cargo : @bridge.V = @bridge.invoke(v_wafer.val, [
          v_station,
          @bridge.value(0),
          @bridge.value(0.3),
          @bridge.value(0),
          @bridge.value(0.84),
        ])
        @bridge.call(v_station_wafers, "push", [v_cargo]) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
          ) {
          ({
            v_receiving_wafer = v_cargo
            v_receiving_wafer
          })
          |> ignore
          ({
            v_receiver_pins = @bridge.invoke(v_group.val, [
              v_station,
              @bridge.value("Receiving lift pins"),
            ])
            v_receiver_pins
          })
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_43398 = true
            while true {
              if first_43398 {
                first_43398 = false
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
              let v_angle : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_tau.val) * @bridge.number(v_i)),
                ) /
                @bridge.number(@bridge.value(3)),
              )
              let v_px : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.29)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                ),
              )
              let v_pz : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.29)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                ),
              )
              @bridge.invoke(v_disk.val, [
                v_receiver_pins,
                @bridge.value("metal"),
                v_px,
                @bridge.value(0.199),
                v_pz,
                @bridge.value(0.039),
                @bridge.value(0.156),
              ])
              |> ignore
              @bridge.invoke(v_disk.val, [
                v_receiver_pins,
                @bridge.value("ceramic"),
                v_px,
                @bridge.value(0.272),
                v_pz,
                @bridge.value(0.059),
                @bridge.value(0.012),
              ])
              |> ignore
            }
          }
          @bridge.invoke(v_disk.val, [
            v_station,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(0.02),
            @bridge.value(0),
            @bridge.value(0.37),
            @bridge.value(0.062),
          ])
          |> ignore
          @bridge.invoke(v_disk.val, [
            v_station,
            @bridge.value("metal"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.075))),
            @bridge.value(0),
            @bridge.value(0.114),
            @bridge.value(0.21),
          ])
          |> ignore
        }
      }
      let v_spider : @bridge.V = @bridge.invoke(v_group.val, [
        v_carousel,
        @bridge.value("Rim-contact lifting fork"),
      ])
      @bridge.put(
        @equipment_support.required(v_spider, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_index) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_box.val, [
        v_spider,
        @bridge.value("edge"),
        @bridge.value(0),
        @bridge.value(0.117),
        @bridge.value(0.427),
        @bridge.value(0.139),
        @bridge.value(0.066),
        @bridge.value(0.45),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_spider,
        @bridge.value("ceramic"),
        @bridge.value(0),
        @bridge.value(0.139),
        @bridge.value(0.646),
        @bridge.value(0.98),
        @bridge.value(0.051),
        @bridge.value(0.104),
      ])
      |> ignore
      for
        item_43979 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_43979
        @bridge.invoke(v_box.val, [
          v_spider,
          @bridge.value("ceramic"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.458)),
          ),
          @bridge.value(0.149),
          @bridge.value(0.944),
          @bridge.value(0.076),
          @bridge.value(0.072),
          @bridge.value(0.58),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_spider,
          @bridge.value("edge"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.452)),
          ),
          @bridge.value(0.189),
          @bridge.value(1.2),
          @bridge.value(0.076),
          @bridge.value(0.022),
          @bridge.value(0.084),
        ])
        |> ignore
      }
      for
        item_44142 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.452))),
              @bridge.value(1.2),
            ]),
            @bridge.list([@bridge.value(0.452), @bridge.value(1.2)]),
            @bridge.list([@bridge.value(0), @bridge.value(0.662)]),
          ]),
        ) {
        let group_44153 : @bridge.V = item_44142
        let v_px : @bridge.V = @equipment_support.required(group_44153, "0")
        let v_pz : @bridge.V = @equipment_support.required(group_44153, "1")
        let v_button : @bridge.V = @bridge.invoke(v_disk.val, [
          v_spider,
          @bridge.value("brass"),
          v_px,
          @bridge.value(0.202),
          v_pz,
          @bridge.value(0.051),
          @bridge.value(0.028),
          @bridge.value("y"),
          @bridge.value("pin"),
        ])
        @bridge.put(
          v_button,
          "name",
          @bridge.value("Indexer ring support contact"),
        )
        |> ignore
      }
      let v_carrier : @bridge.V = @bridge.invoke(v_group.val, [
        v_carousel,
        @bridge.add(@bridge.value("Indexed wafer carrier "), v_index),
        v_x,
        @bridge.value(0),
        v_z,
      ])
      @bridge.invoke(v_indexing_collar.val, [
        v_carrier,
        @bridge.add(@bridge.value("Carrier ring supporting lip "), v_index),
        @bridge.value("olive"),
        @bridge.list([
          @bridge.list([@bridge.value(0.397), @bridge.value(0.236)]),
          @bridge.list([@bridge.value(0.502), @bridge.value(0.236)]),
          @bridge.list([@bridge.value(0.502), @bridge.value(0.325)]),
          @bridge.list([@bridge.value(0.427), @bridge.value(0.325)]),
          @bridge.list([@bridge.value(0.427), @bridge.value(0.278)]),
          @bridge.list([@bridge.value(0.397), @bridge.value(0.278)]),
          @bridge.list([@bridge.value(0.397), @bridge.value(0.236)]),
        ]),
      ])
      |> ignore
      let v_indexed : @bridge.V = @bridge.invoke(v_wafer.val, [
        v_carrier,
        @bridge.value(0),
        @bridge.value(0.3),
        @bridge.value(0),
        @bridge.value(0.84),
      ])
      @bridge.put(
        v_indexed,
        "name",
        @bridge.add(@bridge.value("Indexed wafer "), v_index),
      )
      |> ignore
      @bridge.call(v_indexed_samples, "push", [v_indexed]) |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_index, @bridge.value(0)))) {
        @bridge.invoke(v_box.val, [
          v_carrier,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(0.328),
          @bridge.value(0.476),
          @bridge.value(0.093),
          @bridge.value(0.014),
          @bridge.value(0.032),
        ])
        |> ignore
      }
      @bridge.call(v_carriers, "push", [v_carrier]) |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_index, @bridge.value(0)))) {
        ({
          v_shower = @bridge.invoke(v_zoned_showerhead.val, [v_heads, v_x, v_z])
          v_shower
        })
        |> ignore
      } else {
        @bridge.invoke(v_disk.val, [
          v_heads,
          @bridge.value("edge"),
          v_x,
          @bridge.value(0),
          v_z,
          @bridge.value(1.07),
          @bridge.value(0.19),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v_disk.val, [
            v_heads,
            @bridge.value("ceramic"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.1615))),
            v_z,
            @bridge.value(0.94),
            @bridge.value(0.075),
          ]),
          "name",
          @bridge.add(@bridge.value("Deposition shower face "), v_index),
        )
        |> ignore
        @bridge.invoke(v_shower_face.val, [
          v_heads,
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.206))),
          v_z,
        ])
        |> ignore
        @bridge.invoke(v_arc.val, [
          v_heads,
          @bridge.value("brass"),
          v_x,
          @bridge.value(0.125),
          v_z,
          @bridge.value(0.43),
          @bridge.value(0.09),
          @bridge.value(0),
          v_tau.val,
          @bridge.value(0.033),
        ])
        |> ignore
        @bridge.invoke(v_flange.val, [
          v_heads,
          v_x,
          @bridge.value(0.105),
          v_z,
          @bridge.value(1.06),
          @bridge.value("y"),
          @bridge.value("metal"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.invoke(v_disk.val, [
          v_heads,
          @bridge.value("rail"),
          v_x,
          @bridge.value(0.23),
          v_z,
          @bridge.value(0.31),
          @bridge.value(0.33),
        ])
        |> ignore
        @bridge.invoke(v_tube.val, [
          v_heads,
          @bridge.value("brass"),
          @bridge.list([
            @bridge.list([v_x, @bridge.value(0.41), v_z]),
            @bridge.list([v_x, @bridge.value(0.58), v_z]),
            @bridge.list([
              @bridge.add(v_x, @bridge.value(0.12)),
              @bridge.value(0.65),
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.12)),
              ),
            ]),
            @bridge.list([
              @bridge.add(v_x, @bridge.value(0.12)),
              @bridge.value(0.65),
              @bridge.value(-@bridge.number(@bridge.value(1.72))),
            ]),
          ]),
        ])
        |> ignore
      }
    }
    let v_manifold : @bridge.V = @bridge.invoke(v_group.val, [
      v_heads,
      @bridge.value("Station supply bulkhead"),
    ])
    @bridge.invoke(v_box.val, [
      v_manifold,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.67),
      @bridge.value(-@bridge.number(@bridge.value(1.76))),
      @bridge.value(2.92),
      @bridge.value(0.18),
      @bridge.value(0.18),
    ])
    |> ignore
    for
      item_45616 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value("brass"),
            @bridge.value("Station 4"),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.49))),
            @bridge.value(-@bridge.number(@bridge.value(0.2))),
            @bridge.value("brass"),
            @bridge.value("Station 1 center"),
          ]),
          @bridge.list([
            @bridge.value(0.12),
            @bridge.value(0.12),
            @bridge.value("brass"),
            @bridge.value("Station 3"),
          ]),
          @bridge.list([
            @bridge.value(0.62),
            @bridge.value(0.31),
            @bridge.value("teal"),
            @bridge.value("Station 1 edge"),
          ]),
          @bridge.list([
            @bridge.value(1.24),
            @bridge.value(1.24),
            @bridge.value("brass"),
            @bridge.value("Station 2"),
          ]),
        ]),
      ) {
      let group_45627 : @bridge.V = item_45616
      let v_x : @bridge.V = @equipment_support.required(group_45627, "0")
      let v_start : @bridge.V = @equipment_support.required(group_45627, "1")
      let v_color : @bridge.V = @equipment_support.required(group_45627, "2")
      let v_name : @bridge.V = @equipment_support.required(group_45627, "3")
      let v_branch : @bridge.V = @bridge.invoke(v_group.val, [
        v_manifold,
        @bridge.add(v_name, @bridge.value(" gas metering branch")),
      ])
      if @bridge.truth(@bridge.value(!@bridge.equal(v_start, v_x))) {
        @bridge.invoke(v_tube.val, [
          v_branch,
          v_color,
          @bridge.list([
            @bridge.list([v_start, @bridge.value(0.61), @bridge.value(0.15)]),
            @bridge.list([
              v_start,
              @bridge.value(0.74),
              @bridge.value(-@bridge.number(@bridge.value(0.26))),
            ]),
            @bridge.list([
              v_x,
              @bridge.value(0.74),
              @bridge.value(-@bridge.number(@bridge.value(0.64))),
            ]),
            @bridge.list([
              v_x,
              @bridge.value(0.65),
              @bridge.value(-@bridge.number(@bridge.value(1.72))),
            ]),
          ]),
          @bridge.value(0.031),
        ])
        |> ignore
      }
      @bridge.invoke(v_disk.val, [
        v_branch,
        v_color,
        v_x,
        @bridge.value(0.65),
        @bridge.value(-@bridge.number(@bridge.value(1.713))),
        @bridge.value(0.118),
        @bridge.value(0.113),
        @bridge.value("z"),
        @bridge.value("pin"),
      ])
      |> ignore
      @bridge.invoke(v_disk.val, [
        v_branch,
        @bridge.value("edge"),
        v_x,
        @bridge.value(0.65),
        @bridge.value(-@bridge.number(@bridge.value(1.826))),
        @bridge.value(0.102),
        @bridge.value(0.12),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_branch,
        @bridge.value("metal"),
        v_x,
        @bridge.value(0.65),
        @bridge.value(-@bridge.number(@bridge.value(1.97))),
        @bridge.value(0.186),
        @bridge.value(0.134),
        @bridge.value(0.19),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_branch,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.744),
        @bridge.value(-@bridge.number(@bridge.value(1.967))),
        @bridge.value(0.145),
        @bridge.value(0.064),
        @bridge.value(0.147),
      ])
      |> ignore
      @bridge.invoke(v_tube.val, [
        v_branch,
        v_color,
        @bridge.list([
          @bridge.list([
            v_x,
            @bridge.value(0.65),
            @bridge.value(-@bridge.number(@bridge.value(2.065))),
          ]),
          @bridge.list([
            v_x,
            @bridge.value(0.71),
            @bridge.value(-@bridge.number(@bridge.value(2.105))),
          ]),
          @bridge.list([
            v_x,
            @bridge.value(0.813),
            @bridge.value(-@bridge.number(@bridge.value(2.15))),
          ]),
        ]),
        @bridge.value(0.031),
      ])
      |> ignore
    }
    let v_supply : @bridge.V = @bridge.invoke(v_group.val, [
      v_manifold,
      @bridge.value("Upstream station gas header"),
    ])
    @bridge.invoke(v_tube.val, [
      v_supply,
      @bridge.value("metal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.42))),
          @bridge.value(0.813),
          @bridge.value(-@bridge.number(@bridge.value(2.15))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.5))),
          @bridge.value(0.813),
          @bridge.value(-@bridge.number(@bridge.value(2.15))),
        ]),
        @bridge.list([
          @bridge.value(0.55),
          @bridge.value(0.813),
          @bridge.value(-@bridge.number(@bridge.value(2.15))),
        ]),
        @bridge.list([
          @bridge.value(1.24),
          @bridge.value(0.813),
          @bridge.value(-@bridge.number(@bridge.value(2.15))),
        ]),
      ]),
      @bridge.value(0.051),
    ])
    |> ignore
    for
      item_46469 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.7))),
          @bridge.value(1.7),
        ]),
      ) {
      let v_x : @bridge.V = item_46469
      @bridge.invoke(v_box.val, [
        v_body,
        @bridge.value("rail"),
        v_x,
        @bridge.value(2.1),
        @bridge.value(-@bridge.number(@bridge.value(1.7))),
        @bridge.value(0.14),
        @bridge.value(2.02),
        @bridge.value(0.15),
      ])
      |> ignore
    }
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(2.72))),
      @bridge.value(0.89),
      @bridge.value(-@bridge.number(@bridge.value(1.6))),
      @bridge.value(0.97),
      @bridge.value(0.9),
      @bridge.value(0.61),
    ])
    |> ignore
    let v_feed : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Process chamber transfer hardware"),
    ])
    @bridge.invoke(v_box.val, [
      v_feed,
      @bridge.value("metal"),
      @bridge.value(-@bridge.number(@bridge.value(2.51))),
      @bridge.value(1.2),
      @bridge.value(0),
      @bridge.value(1.28),
      @bridge.value(0.38),
      @bridge.value(1.08),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_feed,
      @bridge.value("rail"),
      @bridge.value(-@bridge.number(@bridge.value(2.52))),
      @bridge.value(1.36),
      @bridge.value(-@bridge.number(@bridge.value(0.52))),
      @bridge.value(1.43),
      @bridge.value(0.29),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_mounts.val, [
      v_feed,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(3.09))),
        @bridge.value(-@bridge.number(@bridge.value(1.96))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.46))),
        @bridge.value(0.45),
      ]),
      @bridge.value(1.41),
    ])
    |> ignore
    let v_blade : @bridge.V = @bridge.invoke(v_group.val, [
      v_feed,
      @bridge.value("Twin-prong transfer fork"),
      @bridge.value(-@bridge.number(@bridge.value(2.63))),
      @bridge.value(1.49),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_blade,
      @bridge.value("edge"),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(-@bridge.number(@bridge.value(0.034))),
      @bridge.value(0),
      @bridge.value(0.63),
      @bridge.value(0.067),
      @bridge.value(0.22),
    ])
    |> ignore
    for
      item_46947 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_46947
      @bridge.invoke(v_box.val, [
        v_blade,
        @bridge.value("rail"),
        @bridge.value(0.11),
        @bridge.value(-@bridge.number(@bridge.value(0.035))),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.175)),
        ),
        @bridge.value(0.31),
        @bridge.value(0.052),
        @bridge.value(0.093),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_blade,
        @bridge.value("metal"),
        @bridge.value(0.435),
        @bridge.value(-@bridge.number(@bridge.value(0.017))),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.175)),
        ),
        @bridge.value(0.58),
        @bridge.value(0.037),
        @bridge.value(0.064),
      ])
      |> ignore
      for
        item_47096 in @bridge.entries(
          @bridge.list([@bridge.value(0.3), @bridge.value(0.62)]),
        ) {
        let v_x : @bridge.V = item_47096
        @bridge.invoke(v_disk.val, [
          v_blade,
          @bridge.value("ceramic"),
          v_x,
          @bridge.value(0.009),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.175)),
          ),
          @bridge.value(0.064),
          @bridge.value(0.015),
        ])
        |> ignore
      }
    }
    let v_incoming_wafer : @bridge.V = @bridge.invoke(v_wafer.val, [
      v_feed,
      @bridge.value(-@bridge.number(@bridge.value(2.15))),
      @bridge.value(1.528),
      @bridge.value(0),
      @bridge.value(0.84),
    ])
    @bridge.put(
      v_incoming_wafer,
      "name",
      @bridge.value("Tracked transfer wafer"),
    )
    |> ignore
    let v_shutter : @bridge.V = @bridge.invoke(v_transfer_gate.val, [
      v_feed,
      @bridge.value(-@bridge.number(@bridge.value(1.43))),
      @bridge.value(1.29),
    ])
    @bridge.put(v_shutter, "name", @bridge.value("Isolation valve blade"))
    |> ignore
    @bridge.invoke(v_tube.val, [
      v_root,
      @bridge.value("teal"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.65),
          @bridge.value(-@bridge.number(@bridge.value(1.48))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.98))),
          @bridge.value(0.63),
          @bridge.value(-@bridge.number(@bridge.value(1.51))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.58))),
          @bridge.value(0.63),
          @bridge.value(-@bridge.number(@bridge.value(1.51))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.73))),
          @bridge.value(0.66),
          @bridge.value(-@bridge.number(@bridge.value(1.33))),
        ]),
      ]),
      @bridge.value(0.083),
    ])
    |> ignore
    let v_load_lock : @bridge.V = @bridge.invoke(v_single_wafer_load_lock.val, [
      v_root,
    ])
    @bridge.put(
      @equipment_support.required(v_load_lock, "bay"),
      "visible",
      @bridge.value(false),
    )
    |> ignore
    let v_continuous_wafer : @bridge.V = @bridge.invoke(v_wafer.val, [
      v_root,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.84),
    ])
    @bridge.put(
      v_continuous_wafer,
      "name",
      @bridge.value("Wafer through load lock and deposition"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_continuous_wafer, "children"),
        @bridge.text(@bridge.value(1)),
      ),
      "name",
      @bridge.value("Deposition witness wafer surface"),
    )
    |> ignore
    let v_film : @bridge.V = @bridge.invoke(v_disk.val, [
      v_continuous_wafer,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.049),
      @bridge.value(0),
      @bridge.value(0.8),
      @bridge.value(0.014),
    ])
    @bridge.put(
      v_film,
      "name",
      @bridge.value("Deposited film on tracked wafer"),
    )
    |> ignore
    let v_profile : @bridge.V = @bridge.invoke(v_group.val, [
      v_continuous_wafer,
      @bridge.value("Deposition film profile"),
    ])
    @bridge.put(
      @equipment_support.required(v_profile, "userData"),
      "edgeBias",
      @bridge.value(0.018),
    )
    |> ignore
    let v_film_gauges : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
        @bridge.list([@bridge.value(0.3), @bridge.value(0)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
          @bridge.value(0),
        ]),
        @bridge.list([@bridge.value(0), @bridge.value(0.3)]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_48037 : @bridge.V = arg_0
          let v_x : @bridge.V = @equipment_support.required(group_48037, "0")
          let v_z : @bridge.V = @equipment_support.required(group_48037, "1")
          let v_section : @bridge.V = @bridge.invoke(v_disk.val, [
            v_profile,
            if @bridge.truth(v_i) {
              @bridge.value("blue")
            } else {
              @bridge.value("lime")
            },
            v_x,
            @bridge.value(0.049),
            v_z,
            @bridge.value(0.037),
            @bridge.value(0.014),
            @bridge.value("y"),
            @bridge.value("pin"),
          ])
          @bridge.put(
            v_section,
            "name",
            @bridge.add(@bridge.value("Deposition profile thickness "), v_i),
          )
          |> ignore
          return v_section
        }),
      ],
    )
    let v_sleeve : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("Load lock to chamber sleeve"),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(1.51),
      @bridge.value(0),
    ])
    for
      item_48280 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.245))),
          @bridge.value(0.278),
        ]),
      ) {
      let v_y : @bridge.V = item_48280
      @bridge.invoke(v_box.val, [
        v_sleeve,
        @bridge.value("edge"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        @bridge.value(0.58),
        @bridge.value(0.083),
        @bridge.value(1.06),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_sleeve,
      @bridge.value("edge"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.515))),
      @bridge.value(0.58),
      @bridge.value(0.49),
      @bridge.value(0.064),
    ])
    |> ignore
    let v_position : @bridge.V = @bridge.invoke(v_point.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      (
        "assemblies",
        @bridge.list([
          @bridge.invoke(v_focus.val, [
            @bridge.value("装载与隔离阀"),
            @bridge.value(
              "隔离阀先打开。托叉进腔后，三根顶针接起同一片晶圆；托叉退出后，晶圆才落到加热台。",
            ),
            @bridge.value(-@bridge.number(@bridge.value(1.4))),
            @bridge.value(1.51),
            @bridge.value(0.08),
          ]),
          {
            let object_48565 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_48565,
              @bridge.invoke(v_focus.val, [
                @bridge.value("四工位转位与真空传动"),
                @bridge.value(
                  "叉臂托起四个承载环，晶圆随环转 90° 后落到下一工位。腔下丝杆负责升降，波纹管随行程伸缩。",
                ),
                @bridge.value(0.97),
                @bridge.value(1.16),
                @bridge.value(0.08),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_48565,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(2.94),
                @bridge.value(3.52),
                @bridge.value(5.06),
              ]),
            )
            |> ignore
            object_48565
          },
          {
            let object_48714 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_48714,
              @bridge.invoke(v_focus.val, [
                @bridge.value("中央与边缘分气盘"),
                @bridge.value(
                  "两路供气分别进入中央腔和边缘环腔，各从自己的孔排到晶圆上方。绿色和蓝色分别追踪两路气体。",
                ),
                @bridge.value(0.97),
                @bridge.value(2.15),
                @bridge.value(1.12),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_48714,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(1),
                @bridge.value(0.91),
                @bridge.value(3.7),
              ]),
            )
            |> ignore
            object_48714
          },
          {
            let object_48860 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_48860,
              @bridge.invoke(v_focus.val, [
                @bridge.value("分区加热承片与顶针"),
                @bridge.value(
                  "顶针穿过陶瓷盘，由同一升降环托举。晶圆落座后，中央与外环的加热回路分别供电。",
                ),
                @bridge.value(0.97),
                @bridge.value(1.41),
                @bridge.value(2.24),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_48860,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(1.03),
                @bridge.value(1.16),
                @bridge.value(3.12),
              ]),
            )
            |> ignore
            object_48860
          },
          {
            let object_49003 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_49003,
              @bridge.invoke(v_focus.val, [
                @bridge.value("单片装载锁"),
                @bridge.value(
                  "常压侧托叉把晶圆交给固定支销。两门关闭后抽气，压力匹配后真空侧才开门取片。",
                ),
                @bridge.value(-@bridge.number(@bridge.value(2.25))),
                @bridge.value(1.45),
                @bridge.value(0.1),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_49003,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(-@bridge.number(@bridge.value(0.63))),
                @bridge.value(1.22),
                @bridge.value(4.05),
              ]),
            )
            |> ignore
            object_49003
          },
          {
            let object_49140 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_49140,
              @bridge.invoke(v_focus.val, [
                @bridge.value("从装载到沉积"),
                @bridge.value(
                  "同一片晶圆经过装载锁抽气，由真空叉交给工位顶针，转位后在双区分气盘下成膜。",
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.46))),
                @bridge.value(1.53),
                @bridge.value(0.32),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_49140,
              "view",
              @bridge.invoke(v_point.val, [
                @bridge.value(0.49),
                @bridge.value(3.7),
                @bridge.value(7.3),
              ]),
            )
            |> ignore
            object_49140
          },
        ]),
      ),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          let v_t : @bridge.V = @bridge.invoke(v_live.val, [v_mode, v_phase])
          let v_gap : @bridge.V = @bridge.invoke(v_apart.val, [v_mode, v_phase])
          let v_sequence : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(5))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          let v_lock_selected : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(4))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          @bridge.put(
            @equipment_support.required(v_load_lock, "bay"),
            "visible",
            @bridge.alternative(v_lock_selected, () => v_sequence),
          )
          |> ignore
          @bridge.put(
            v_feed,
            "visible",
            @bridge.value(
              !@bridge.truth(
                @equipment_support.required(
                  @equipment_support.required(v_load_lock, "bay"),
                  "visible",
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(v_sleeve, "visible", v_sequence) |> ignore
          let mut v_transfer_ready : @bridge.V = @bridge.value(false)
          if @bridge.truth(
              @bridge.alternative(v_lock_selected, () => v_sequence),
            ) {
            let v_lock_phase : @bridge.V = if @bridge.truth(v_sequence) {
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(0.871),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_t) *
                        @bridge.number(@bridge.value(0.871)),
                      ),
                    ) /
                    @bridge.number(@bridge.value(0.255)),
                  ),
                ]),
                @bridge.value(
                  @bridge.number(@bridge.value(0.129)) *
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_t,
                      @bridge.value(0.423),
                      @bridge.value(0.51),
                    ]),
                  ),
                ),
              )
            } else {
              v_t
            }
            ({
              v_transfer_ready = @bridge.call(v_load_lock, "animate", [
                v_lock_phase,
                v_gap,
                @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
              ])
              v_transfer_ready
            })
            |> ignore
          }
          let v_running : @bridge.V = @bridge.and_then(v_sequence, () =>
            v_transfer_ready)
          @bridge.put(
            @equipment_support.required(v_load_lock, "sample"),
            "visible",
            @bridge.value(!@bridge.truth(v_sequence)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shutter, "position"),
            "y",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
              ) {
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(0.55)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_step.val, [
                          v_t,
                          @bridge.value(0.02),
                          @bridge.value(0.18),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step.val, [
                          v_t,
                          @bridge.value(0.84),
                          @bridge.value(0.98),
                        ]),
                      ),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.79)) * @bridge.number(v_gap),
                ),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          let v_entry : @bridge.V = @bridge.invoke(v_step.val, [
            v_t,
            @bridge.value(0.19),
            @bridge.value(0.46),
          ])
          let v_withdrawal : @bridge.V = @bridge.invoke(v_step.val, [
            v_t,
            @bridge.value(0.56),
            @bridge.value(0.81),
          ])
          @bridge.put(
            @equipment_support.required(v_blade, "position"),
            "x",
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(2.63))),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                ) {
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_entry) - @bridge.number(v_withdrawal),
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.66)) *
                      @bridge.number(v_gap),
                    ),
                  ),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          let v_loading : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
          )
          let v_indexing : @bridge.V = @bridge.alternative(
            @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
            () => {
              @bridge.and_then(v_running, () => {
                @bridge.value(@bridge.compare(v_t, @bridge.value(0.475), ">="))
              })
            },
          )
          let v_indexed_phase : @bridge.V = if @bridge.truth(v_sequence) {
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
                      @bridge.number(v_t) - @bridge.number(@bridge.value(0.475)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(0.28)),
                ),
                @bridge.value(0),
                @bridge.value(1),
              ],
            )
          } else {
            v_t
          }
          let v_pickup : @bridge.V = if @bridge.truth(v_loading) {
            @bridge.invoke(v_step.val, [
              v_t,
              @bridge.value(0.46),
              @bridge.value(0.55),
            ])
          } else {
            @bridge.value(0)
          }
          let v_deposit : @bridge.V = if @bridge.truth(v_loading) {
            @bridge.invoke(v_step.val, [
              v_t,
              @bridge.value(0.81),
              @bridge.value(0.945),
            ])
          } else {
            @bridge.value(0)
          }
          let v_seated_y : @bridge.V = @bridge.value(1.48)
          let v_transfer_y : @bridge.V = @bridge.value(1.528)
          let v_lifted_y : @bridge.V = @bridge.add(
            v_transfer_y,
            @bridge.value(0.117),
          )
          let v_pins_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_lifted_y) - @bridge.number(v_seated_y),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_pickup) - @bridge.number(v_deposit),
              ),
            ),
          )
          let v_wafer_y : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_deposit, @bridge.value(0), ">")),
            ) {
            @bridge.add(v_seated_y, v_pins_y)
          } else {
            @bridge.call(@bridge.global("Math"), "max", [
              v_transfer_y,
              @bridge.add(v_seated_y, v_pins_y),
            ])
          }
          @bridge.put(
            @equipment_support.required(v_receiver_pins, "position"),
            "y",
            v_pins_y,
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_incoming_wafer, "position"),
            "set",
            [
              if @bridge.truth(v_loading) {
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(2.15))),
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) * @bridge.number(v_entry),
                  ),
                )
              } else {
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_blade, "position"),
                    "x",
                  ),
                  @bridge.value(0.48),
                )
              },
              v_wafer_y,
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pedestal, "sample"),
            "visible",
            @bridge.and_then(@bridge.value(!@bridge.truth(v_indexing)), () => {
              @bridge.value(!@bridge.truth(v_sequence))
            }),
          )
          |> ignore
          @bridge.call(v_station_wafers, "forEach", [
            @bridge.value((v_wafer : @bridge.V) => {
              @bridge.put(
                v_wafer,
                "visible",
                @bridge.and_then(@bridge.value(!@bridge.truth(v_indexing)), () => {
                  @bridge.value(!@bridge.truth(v_sequence))
                }),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.put(
            v_receiving_wafer,
            "visible",
            @bridge.and_then(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_indexing)), () => {
                @bridge.value(!@bridge.truth(v_loading))
              }),
              () => @bridge.value(!@bridge.truth(v_sequence)),
            ),
          )
          |> ignore
          let v_lift : @bridge.V = if @bridge.truth(v_indexing) {
            @bridge.value(
              @bridge.number(@bridge.value(0.254)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_indexed_phase,
                      @bridge.value(0.03),
                      @bridge.value(0.24),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step.val, [
                      v_indexed_phase,
                      @bridge.value(0.7),
                      @bridge.value(0.91),
                    ]),
                  ),
                ),
              ),
            )
          } else {
            @bridge.value(0)
          }
          let v_angle : @bridge.V = if @bridge.truth(v_indexing) {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @bridge.invoke(v_step.val, [
                  v_indexed_phase,
                  @bridge.value(0.27),
                  @bridge.value(0.68),
                ]),
              ),
            )
          } else {
            @bridge.value(0)
          }
          for item_51272 in @bridge.entries(v_carriers) {
            let v_carrier : @bridge.V = item_51272
            @bridge.put(
              v_carrier,
              "visible",
              @bridge.alternative(v_indexing, () => v_sequence),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_carrier, "position"),
              "y",
              @bridge.add(
                @bridge.value(
                  -@bridge.number(
                    @bridge.call(@bridge.global("Math"), "min", [
                      v_lift,
                      @bridge.value(0.02),
                    ]),
                  ),
                ),
                if @bridge.truth(v_indexing) {
                  @bridge.value(
                    @bridge.number(@bridge.value(0.16)) * @bridge.number(v_gap),
                  )
                } else {
                  @bridge.value(0)
                },
              ),
            )
            |> ignore
          }
          for item_51444 in @bridge.entries(v_indexed_samples) {
            let v_sample : @bridge.V = item_51444
            @bridge.put(
              v_sample,
              "visible",
              @bridge.value(!@bridge.truth(v_sequence)),
            )
            |> ignore
          }
          @bridge.put(
            @equipment_support.required(v_carousel, "rotation"),
            "y",
            v_angle,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_carousel, "position"),
            "y",
            @bridge.add(
              @bridge.add(@bridge.value(1.18), v_lift),
              if @bridge.truth(v_indexing) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.62)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.put(
            v_chamber_cover,
            "visible",
            @bridge.value(!@bridge.truth(v_indexing)),
          )
          |> ignore
          @bridge.put(
            v_solid_sector,
            "visible",
            @bridge.value(!@bridge.truth(v_indexing)),
          )
          |> ignore
          @bridge.put(v_cut_faces, "visible", v_indexing) |> ignore
          @bridge.call(v_drive, "animate", [
            v_lift,
            v_angle,
            if @bridge.truth(v_indexing) {
              v_gap
            } else {
              @bridge.value(0)
            },
            v_indexing,
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_heads, "position"),
            "y",
            @bridge.add(
              @bridge.value(2.18),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
                ) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.93)) * @bridge.number(v_gap),
                )
              } else if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
                    () => v_sequence,
                  ),
                ) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.38)) * @bridge.number(v_gap),
                )
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.put(
            v_lid,
            "visible",
            @bridge.value(@bridge.equal(v_index, @bridge.value(1))),
          )
          |> ignore
          let v_pedestal_selected : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_index, @bridge.value(3))),
            () => @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell"))),
          )
          @bridge.put(v_pedestal_fixture, "visible", v_pedestal_selected)
          |> ignore
          @bridge.call(
            @equipment_support.required(v_front, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.add(
                @bridge.value(1.18),
                if @bridge.truth(v_pedestal_selected) {
                  @bridge.value(0.18)
                } else {
                  @bridge.value(0)
                },
              ),
              if @bridge.truth(v_pedestal_selected) {
                @bridge.value(2.24)
              } else {
                @bridge.value(1.12)
              },
            ],
          )
          |> ignore
          @bridge.call(v_pedestal, "animate", [
            v_t,
            if @bridge.truth(v_pedestal_selected) {
              v_gap
            } else {
              @bridge.value(0)
            },
            @bridge.and_then(v_pedestal_selected, () => {
              @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
            }),
          ])
          |> ignore
          let v_deposition_phase : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "clamp",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_t) - @bridge.number(@bridge.value(0.752)),
                  ),
                ) /
                @bridge.number(@bridge.value(0.238)),
              ),
              @bridge.value(0),
              @bridge.value(1),
            ],
          )
          @bridge.invoke(v_shower, [
            if @bridge.truth(v_sequence) {
              v_deposition_phase
            } else {
              v_t
            },
            @bridge.alternative(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
                () => @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
              ),
              () => v_running,
            ),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
              ) {
              v_gap
            } else {
              @bridge.value(0)
            },
          ])
          |> ignore
          @bridge.put(v_continuous_wafer, "visible", v_sequence) |> ignore
          @bridge.put(
            v_film,
            "visible",
            @bridge.and_then(v_running, () => {
              @bridge.value(
                @bridge.compare(v_deposition_phase, @bridge.value(0.14), ">"),
              )
            }),
          )
          |> ignore
          let v_film_radius : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.8)) *
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_deposition_phase,
                @bridge.value(0.14),
                @bridge.value(0.91),
              ]),
            ),
          )
          let v_film_depth : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.014)) *
            @bridge.number(
              @bridge.invoke(v_step.val, [
                v_deposition_phase,
                @bridge.value(0.14),
                @bridge.value(0.91),
              ]),
            ),
          )
          @bridge.call(@equipment_support.required(v_film, "scale"), "set", [
            v_film_radius, v_film_depth, v_film_radius,
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_film, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.042),
              @bridge.value(
                @bridge.number(v_film_depth) / @bridge.number(@bridge.value(2)),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_profile,
            "visible",
            @bridge.and_then(@equipment_support.required(v_film, "visible"), () => {
              @bridge.value(
                @bridge.compare(v_deposition_phase, @bridge.value(0.9), ">"),
              )
            }),
          )
          |> ignore
          @bridge.call(v_film_gauges, "forEach", [
            @bridge.value((v_section : @bridge.V, v_i : @bridge.V) => {
              let v_thickness : @bridge.V = @bridge.value(
                @bridge.number(v_film_depth) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(1),
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @equipment_support.required(v_profile, "userData"),
                          "edgeBias",
                        ),
                      ) *
                      @bridge.number(
                        if @bridge.truth(
                            @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                          ) {
                          @bridge.value(0)
                        } else if @bridge.truth(
                            @bridge.value(
                              @bridge.number(v_i) %
                              @bridge.number(@bridge.value(2)),
                            ),
                          ) {
                          @bridge.value(0.6)
                        } else {
                          @bridge.value(1)
                        },
                      ),
                    ),
                  ),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_section, "scale"),
                "y",
                v_thickness,
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_section, "position"),
                "y",
                @bridge.add(
                  @bridge.value(0.042),
                  @bridge.value(
                    @bridge.number(v_thickness) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(
            @equipment_support.required(v_continuous_wafer, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
          )
          |> ignore
          if @bridge.truth(v_sequence) {
            let v_fork : @bridge.V = @equipment_support.required(
              v_load_lock, "vacuumFork",
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(@bridge.compare(v_t, @bridge.value(0.255), "<")),
                  () => @bridge.value(!@bridge.truth(v_transfer_ready)),
                ),
              ) {
              @bridge.call(v_root, "worldToLocal", [
                @bridge.call(
                  @equipment_support.required(v_load_lock, "bay"),
                  "localToWorld",
                  [
                    @bridge.call(v_position, "copy", [
                      @equipment_support.required(
                        @equipment_support.required(v_load_lock, "sample"),
                        "position",
                      ),
                    ]),
                  ],
                ),
              ])
              |> ignore
            } else if @bridge.truth(
                @bridge.value(@bridge.compare(v_t, @bridge.value(0.475), "<")),
              ) {
              let v_incoming : @bridge.V = @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.255),
                @bridge.value(0.337),
              ])
              let v_withdraw : @bridge.V = @bridge.invoke(v_step.val, [
                v_t,
                @bridge.value(0.355),
                @bridge.value(0.42),
              ])
              let v_lift : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.157)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(v_step.val, [
                        v_t,
                        @bridge.value(0.3),
                        @bridge.value(0.346),
                      ]),
                    ) -
                    @bridge.number(
                      @bridge.invoke(v_step.val, [
                        v_t,
                        @bridge.value(0.425),
                        @bridge.value(0.475),
                      ]),
                    ),
                  ),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_receiver_pins, "position"),
                "y",
                v_lift,
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_fork, "position"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(1.22),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.88)) *
                        @bridge.number(v_incoming),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1.02)) *
                      @bridge.number(v_withdraw),
                    ),
                  ),
                ),
              )
              |> ignore
              let v_on_fork : @bridge.V = @bridge.value(
                @bridge.compare(v_t, @bridge.value(0.346), "<"),
              )
              @bridge.call(v_position, "set", [
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(1.03))),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.88)) *
                    @bridge.number(v_incoming),
                  ),
                ),
                if @bridge.truth(v_on_fork) {
                  @bridge.value(1.637)
                } else {
                  @bridge.add(@bridge.value(1.48), v_lift)
                },
                @bridge.value(0),
              ])
              |> ignore
            } else {
              @bridge.call(v_root, "worldToLocal", [
                @bridge.call(
                  @equipment_support.required(
                    v_carriers,
                    @bridge.text(@bridge.value(3)),
                  ),
                  "localToWorld",
                  [
                    @bridge.call(v_position, "set", [
                      @bridge.value(0),
                      @bridge.value(0.3),
                      @bridge.value(0),
                    ]),
                  ],
                ),
              ])
              |> ignore
            }
            @bridge.call(
              @equipment_support.required(v_continuous_wafer, "position"),
              "copy",
              [v_position],
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
}
