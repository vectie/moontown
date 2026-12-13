///|
/// src/ui/landmark-studio/web/equipment-cutaway-test-cell.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_m4871_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tester_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tray_singulator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_thermal_pusher : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_instrument_rack : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_alignment_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_kelvin_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_at93000_dock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_test_cell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_m4871_parallel_bench : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  v_m4871_cover.val = @bridge.value((v_parent : @bridge.V, v_x : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_parent,
        @bridge.value("M4871 handler inspection windows and service doors"),
        v_x,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.05))),
      ],
    )
    let v_face : @bridge.V = @bridge.value(1.827)
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("skin"),
      @bridge.value(0),
      @bridge.value(1.575),
      @bridge.value(-@bridge.number(@bridge.value(1.751))),
      @bridge.value(4.59),
      @bridge.value(3),
      @bridge.value(0.11),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("skin"),
      @bridge.value(0),
      @bridge.value(3.04),
      @bridge.value(0),
      @bridge.value(4.59),
      @bridge.value(0.15),
      @bridge.value(3.62),
    ])
    |> ignore
    for
      item_544 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_544
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("skin"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(2.249)),
        ),
        @bridge.value(1.562),
        @bridge.value(0),
        @bridge.value(0.097),
        @bridge.value(2.94),
        @bridge.value(3.612),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("skin"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.147)),
        ),
        @bridge.value(0.413),
        v_face,
        @bridge.value(2.251),
        @bridge.value(0.65),
        @bridge.value(0.1),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("skin"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.147)),
        ),
        @bridge.value(1.093),
        v_face,
        @bridge.value(2.251),
        @bridge.value(0.64),
        @bridge.value(0.1),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "vents"), [
        v_shell,
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.147)),
        ),
        @bridge.value(1.093),
        @bridge.add(v_face, @bridge.value(0.061)),
        @bridge.value(1.835),
        @bridge.value(0.41),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "vents"), [
        v_shell,
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.147)),
        ),
        @bridge.value(0.561),
        @bridge.add(v_face, @bridge.value(0.062)),
        @bridge.value(1.85),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("charcoal"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.088)),
        ),
        @bridge.value(1.389),
        @bridge.add(v_face, @bridge.value(0.067)),
        @bridge.value(0.11),
        @bridge.value(0.029),
        @bridge.value(0.04),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("skin"),
      @bridge.value(0),
      @bridge.value(1.583),
      v_face,
      @bridge.value(4.57),
      @bridge.value(0.325),
      @bridge.value(0.102),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_988 = true
      while true {
        if first_988 {
          first_988 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(11), "<")),
          ) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("frame"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(1.96))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.385)),
            ),
          ),
          @bridge.value(1.615),
          @bridge.add(v_face, @bridge.value(0.062)),
          @bridge.value(0.05),
          @bridge.value(0.052),
          @bridge.value(0.027),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("skin"),
      @bridge.value(-@bridge.number(@bridge.value(1.64))),
      @bridge.value(2.351),
      v_face,
      @bridge.value(1.273),
      @bridge.value(1.209),
      @bridge.value(0.105),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "operatorScreen"), [
      v_shell,
      @bridge.value(-@bridge.number(@bridge.value(1.65))),
      @bridge.value(2.188),
      @bridge.add(v_face, @bridge.value(0.067)),
      @bridge.value(0.76),
      @bridge.value(0.49),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "emergencyStop"), [
      v_shell,
      @bridge.value(-@bridge.number(@bridge.value(2.1))),
      @bridge.value(2.573),
      @bridge.add(v_face, @bridge.value(0.055)),
    ])
    |> ignore
    for
      item_1239 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
          @bridge.value(1.265),
        ]),
      ) {
      let v_x : @bridge.V = item_1239
      for
        item_1275 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_1275
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("steelDark"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.744)),
            ),
          ),
          @bridge.value(2.373),
          v_face,
          @bridge.value(0.083),
          @bridge.value(1.214),
          @bridge.value(0.08),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("steelDark"),
          v_x,
          @bridge.add(
            @bridge.value(2.373),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.565)),
            ),
          ),
          v_face,
          @bridge.value(1.57),
          @bridge.value(0.084),
          @bridge.value(0.08),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "glazing"), [
        v_shell,
        v_x,
        @bridge.value(2.373),
        @bridge.add(v_face, @bridge.value(0.022)),
        @bridge.value(1.438),
        @bridge.value(1.092),
        @bridge.value(0.02),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("steel"),
      @bridge.value(0.483),
      @bridge.value(2.421),
      @bridge.add(v_face, @bridge.value(0.098)),
      @bridge.value(0.084),
      @bridge.value(0.51),
      @bridge.value(0.075),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "signalTower"), [
      v_shell,
      @bridge.value(1.98),
      @bridge.value(3.108),
      @bridge.value(1.23),
    ])
    |> ignore
    @bridge.missing
  })
  v_tester_cover.val = @bridge.value((v_parent : @bridge.V, v_x : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_parent,
        @bridge.value("Water-cooled tester service enclosure"),
        v_x,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.05))),
      ],
    )
    for
      item_1725 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_1725
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("white"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.872)),
        ),
        @bridge.value(1.66),
        @bridge.value(0),
        @bridge.value(0.112),
        @bridge.value(2.39),
        @bridge.value(3.11),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.879)),
        ),
        @bridge.value(0.405),
        @bridge.value(0),
        @bridge.value(0.126),
        @bridge.value(0.201),
        @bridge.value(3.16),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(1.66),
      @bridge.value(-@bridge.number(@bridge.value(1.567))),
      @bridge.value(1.851),
      @bridge.value(2.39),
      @bridge.value(0.113),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(2.894),
      @bridge.value(0),
      @bridge.value(1.95),
      @bridge.value(0.112),
      @bridge.value(3.18),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(1.63),
      @bridge.value(1.55),
      @bridge.value(1.8),
      @bridge.value(2.3),
      @bridge.value(0.083),
    ])
    |> ignore
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_2033 = true
      while true {
        if first_2033 {
          first_2033 = false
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
            @bridge.value(@bridge.compare(v_index, @bridge.value(4), "<")),
          ) {
          break
        }
        let v_y : @bridge.V = @bridge.add(
          @bridge.value(0.74),
          @bridge.value(
            @bridge.number(v_index) * @bridge.number(@bridge.value(0.47)),
          ),
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("steel"),
          @bridge.value(0),
          v_y,
          @bridge.value(1.605),
          @bridge.value(1.66),
          @bridge.value(0.429),
          @bridge.value(0.06),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("charcoal"),
          @bridge.value(-@bridge.number(@bridge.value(0.51))),
          v_y,
          @bridge.value(1.652),
          @bridge.value(0.168),
          @bridge.value(0.064),
          @bridge.value(0.072),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shell,
          @bridge.value("green"),
          @bridge.value(0.655),
          v_y,
          @bridge.value(1.654),
          @bridge.value(0.068),
          @bridge.value(0.058),
          @bridge.value(0.035),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(2.721),
      @bridge.value(1.618),
      @bridge.value(1.79),
      @bridge.value(0.254),
      @bridge.value(0.099),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("red"),
      @bridge.value(0),
      @bridge.value(2.746),
      @bridge.value(1.677),
      @bridge.value(1.19),
      @bridge.value(0.054),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.missing
  })
  v_tray_singulator.val = @bridge.value((v_root : @bridge.V, v_tray : @bridge.V) => {
    let group_2415 : @bridge.V = @equipment_support.required(v_tray, "position")
    let v_x : @bridge.V = @equipment_support.required(group_2415, "x")
    let v_feed_y : @bridge.V = @equipment_support.required(group_2415, "y")
    let v_feed_z : @bridge.V = @equipment_support.required(group_2415, "z")
    let v_magazine_z : @bridge.V = @bridge.value(0.23)
    let v_stack_y : @bridge.V = @bridge.value(1.417)
    let v_pitch : @bridge.V = @bridge.value(0.154)
    let v_tray_bottom : @bridge.V = @bridge.value(0.055)
    let v_finger_y : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(v_stack_y) - @bridge.number(v_tray_bottom)),
      ) -
      @bridge.number(@bridge.value(0.023)),
    )
    let v_machine : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("Input tray singulator"),
        v_x,
        @bridge.value(0),
        v_magazine_z,
      ],
    )
    let v_rack : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_machine, @bridge.value("Sectioned JEDEC magazine")],
    )
    for
      item_2721 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_2721
      for
        item_2754 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.36))),
            @bridge.value(0.36),
          ]),
        ) {
        let v_z : @bridge.V = item_2754
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_rack,
          @bridge.value("frame"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.5)),
          ),
          @bridge.value(1.58),
          v_z,
          @bridge.value(0.066),
          @bridge.value(0.76),
          @bridge.value(0.12),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_rack,
          @bridge.value("steel"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.466)),
          ),
          @bridge.value(1.59),
          v_z,
          @bridge.value(0.027),
          @bridge.value(0.76),
          @bridge.value(0.066),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_rack,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.514)),
        ),
        @bridge.value(1.875),
        @bridge.value(-@bridge.number(@bridge.value(0.045))),
        @bridge.value(0.061),
        @bridge.value(0.092),
        @bridge.value(0.74),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_rack,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.523)),
        ),
        @bridge.value(1.226),
        @bridge.value(-@bridge.number(@bridge.value(0.04))),
        @bridge.value(0.096),
        @bridge.value(0.09),
        @bridge.value(0.79),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rack,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(1.944),
      @bridge.value(-@bridge.number(@bridge.value(0.39))),
      @bridge.value(1.06),
      @bridge.value(0.088),
      @bridge.value(0.079),
    ])
    |> ignore
    let v_loaded : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_machine, @bridge.value("Retained device trays")],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_3138 = true
      while true {
        if first_3138 {
          first_3138 = false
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
        let v_level : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_loaded,
            @bridge.value("Upper JEDEC tray"),
            @bridge.value(0),
            @bridge.add(
              v_stack_y,
              @bridge.value(@bridge.number(v_i) * @bridge.number(v_pitch)),
            ),
            @bridge.value(0),
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_level,
          @bridge.value("blue"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.87),
          @bridge.value(0.11),
          @bridge.value(0.74),
        ])
        |> ignore
        for
          item_3282 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_3282
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_level,
            @bridge.value("steelDark"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.389)),
            ),
            @bridge.value(0.038),
            @bridge.value(0),
            @bridge.value(0.077),
            @bridge.value(0.052),
            @bridge.value(0.7),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_level,
            @bridge.value("charcoal"),
            @bridge.value(0),
            @bridge.value(0.062),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.328)),
            ),
            @bridge.value(0.67),
            @bridge.value(0.037),
            @bridge.value(0.054),
          ])
          |> ignore
        }
        let mut v_row : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(1)),
        )
        let mut first_3446 = true
        while true {
          if first_3446 {
            first_3446 = false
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
              @bridge.value(@bridge.compare(v_row, @bridge.value(1), "<=")),
            ) {
            break
          }
          let mut v_col : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(1)),
          )
          let mut first_3476 = true
          while true {
            if first_3476 {
              first_3476 = false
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
                @bridge.value(@bridge.compare(v_col, @bridge.value(1), "<=")),
              ) {
              break
            }
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_level,
              @bridge.value("charcoal"),
              @bridge.value(
                @bridge.number(v_col) * @bridge.number(@bridge.value(0.228)),
              ),
              @bridge.value(0.064),
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.204)),
              ),
              @bridge.value(0.136),
              @bridge.value(0.034),
              @bridge.value(0.139),
            ])
            |> ignore
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_level,
              @bridge.value("board"),
              @bridge.value(
                @bridge.number(v_col) * @bridge.number(@bridge.value(0.228)),
              ),
              @bridge.value(0.092),
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.204)),
              ),
              @bridge.value(0.115),
              @bridge.value(0.029),
              @bridge.value(0.111),
            ])
            |> ignore
          }
        }
      }
    }
    let v_fingers : @bridge.V = @bridge.list([])
    for
      item_3677 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_3677
      for
        item_3704 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.25))),
            @bridge.value(0.25),
          ]),
        ) {
        let v_z : @bridge.V = item_3704
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_machine,
          @bridge.value("steelDark"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.584)),
          ),
          v_finger_y,
          v_z,
          @bridge.value(0.164),
          @bridge.value(0.114),
          @bridge.value(0.145),
        ])
        |> ignore
        let v_slide : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_machine,
            @bridge.value("Tray singulator finger"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.507)),
            ),
            v_finger_y,
            v_z,
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_slide,
          @bridge.value("amber"),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_side))) *
            @bridge.number(@bridge.value(0.042)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.166),
          @bridge.value(0.046),
          @bridge.value(0.102),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_slide,
          @bridge.value("steel"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.1)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.045),
          @bridge.value(0.152),
          @bridge.value("x"),
        ])
        |> ignore
        @bridge.call(v_fingers, "push", [
          @bridge.object([("side", v_side), ("slide", v_slide)]),
        ])
        |> ignore
      }
    }
    let v_elevator : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_machine, @bridge.value("Input tray elevator")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_elevator,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.034))),
      @bridge.value(0),
      @bridge.value(0.522),
      @bridge.value(0.068),
      @bridge.value(0.6),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_elevator,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.112))),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.1),
      @bridge.value(0.46),
    ])
    |> ignore
    for
      item_4186 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.26),
        ]),
      ) {
      let v_z : @bridge.V = item_4186
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_machine,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0.971),
        v_z,
        @bridge.value(0.047),
        @bridge.value(0.72),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_elevator,
        @bridge.value("frame"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.091))),
        v_z,
        @bridge.value(0.139),
        @bridge.value(0.12),
        @bridge.value(0.114),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_machine,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0.91),
      @bridge.value(0),
      @bridge.value(0.063),
      @bridge.value(0.68),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "motor"), [
      v_machine,
      @bridge.value(0),
      @bridge.value(0.533),
      @bridge.value(0),
      @bridge.value(0.145),
      @bridge.value(0.179),
      @bridge.value("y"),
    ])
    |> ignore
    let v_conveyor : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("Infeed rollers"),
        v_x,
        @bridge.value(0),
        v_magazine_z,
      ],
    )
    for
      item_4467 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_4467
      let v_x_rail : @bridge.V = @bridge.value(
        @bridge.number(v_side) * @bridge.number(@bridge.value(0.35)),
      )
      let v_length : @bridge.V = @bridge.add(
        @bridge.value(@bridge.number(v_feed_z) - @bridge.number(v_magazine_z)),
        @bridge.value(0.67),
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_conveyor,
        @bridge.value("charcoal"),
        v_x_rail,
        @bridge.value(0.855),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_feed_z) - @bridge.number(v_magazine_z),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.078),
        @bridge.value(0.081),
        v_length,
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_conveyor,
        @bridge.value("frame"),
        v_x_rail,
        @bridge.value(0.66),
        @bridge.value(@bridge.number(v_feed_z) - @bridge.number(v_magazine_z)),
        @bridge.value(0.105),
        @bridge.value(0.33),
        @bridge.value(0.21),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_4716 = true
      while true {
        if first_4716 {
          first_4716 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(10), "<=")),
          ) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_conveyor,
          @bridge.value("steel"),
          v_x_rail,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_feed_y) - @bridge.number(v_tray_bottom),
              ),
            ) -
            @bridge.number(@bridge.value(0.026)),
          ),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.3))),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_length) -
                      @bridge.number(@bridge.value(0.056)),
                    ),
                  ) *
                  @bridge.number(v_i),
                ),
              ) /
              @bridge.number(@bridge.value(10)),
            ),
          ),
          @bridge.value(0.052),
          @bridge.value(0.079),
          @bridge.value("x"),
        ])
        |> ignore
      }
    }
    return @bridge.value((
      v_phase : @bridge.V,
      v_seated : @bridge.V,
      v_selected : @bridge.V,
    ) => {
      @bridge.put(v_machine, "visible", v_selected) |> ignore
      @bridge.put(
        @equipment_support.required(v_rack, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.38)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_seated),
            ),
          ),
        ),
      )
      |> ignore
      let v_catch_stack : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "ease"),
        [v_phase, @bridge.value(0.04), @bridge.value(0.19)],
      )
      let v_index_stack : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "ease"),
        [v_phase, @bridge.value(0.34), @bridge.value(0.49)],
      )
      let v_release : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_phase,
            @bridge.value(0.24),
            @bridge.value(0.32),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_phase,
            @bridge.value(0.51),
            @bridge.value(0.62),
          ]),
        ),
      )
      let v_descend : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "ease"),
        [v_phase, @bridge.value(0.65), @bridge.value(0.79)],
      )
      let v_feed : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "ease"),
        [v_phase, @bridge.value(0.83), @bridge.value(0.995)],
      )
      @bridge.put(
        @equipment_support.required(v_loaded, "position"),
        "y",
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_pitch))) *
            @bridge.number(v_index_stack),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.38)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_seated),
              ),
            ),
          ),
        ),
      )
      |> ignore
      let v_separation : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_stack_y) - @bridge.number(v_pitch)),
        ) -
        @bridge.number(v_feed_y),
      )
      let v_magazine_height : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_stack_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_pitch) * @bridge.number(v_index_stack),
              ),
            ),
          ),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_separation) * @bridge.number(v_descend),
          ),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_tray, "position"),
        "y",
        if @bridge.truth(v_selected) {
          v_magazine_height
        } else {
          v_feed_y
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_tray, "position"),
        "z",
        if @bridge.truth(v_selected) {
          @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
            v_magazine_z, v_feed_z, v_feed,
          ])
        } else {
          v_feed_z
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_elevator, "position"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_magazine_height) -
                  @bridge.number(v_tray_bottom),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.11)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_catch_stack),
                    ),
                  ),
                ),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.055)) * @bridge.number(v_feed),
            ),
          ),
        ),
      )
      |> ignore
      for item_5569 in @bridge.entries(v_fingers) {
        let group_5580 : @bridge.V = item_5569
        let v_side : @bridge.V = @equipment_support.required(group_5580, "side")
        let v_slide : @bridge.V = @equipment_support.required(
          group_5580, "slide",
        )
        @bridge.put(
          @equipment_support.required(v_slide, "position"),
          "x",
          @bridge.value(
            @bridge.number(v_side) *
            @bridge.number(
              @bridge.add(
                @bridge.value(0.507),
                @bridge.value(
                  @bridge.number(@bridge.value(0.188)) *
                  @bridge.number(v_release),
                ),
              ),
            ),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_thermal_pusher.val = @bridge.value((v_lid : @bridge.V) => {
    let v_shoe : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_lid, @bridge.value("Thermal contact shoe")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shoe,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.054))),
      @bridge.value(0),
      @bridge.value(0.177),
      @bridge.value(0.022),
      @bridge.value(0.177),
    ])
    |> ignore
    let v_rtd : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_shoe,
        @bridge.value("FT-12 RTD sensor"),
        @bridge.value(0.054),
        @bridge.value(-@bridge.number(@bridge.value(0.065))),
        @bridge.value(0.049),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_rtd, "userData"),
      "offsetC",
      @bridge.value(0),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rtd,
      @bridge.value("purple"),
      @bridge.value(0),
      @bridge.value(0.006),
      @bridge.value(0),
      @bridge.value(0.036),
      @bridge.value(0.012),
      @bridge.value(0.022),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_shoe,
      @bridge.value("purple"),
      @bridge.list([
        @bridge.value(0.054),
        @bridge.value(-@bridge.number(@bridge.value(0.059))),
        @bridge.value(0.055),
      ]),
      @bridge.list([
        @bridge.value(0.109),
        @bridge.value(-@bridge.number(@bridge.value(0.031))),
        @bridge.value(0.113),
      ]),
      @bridge.value(0.008),
    ])
    |> ignore
    let v_heater : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_lid, @bridge.value("Ceramic heater and RTD")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_heater,
      @bridge.value("skin"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.037))),
      @bridge.value(0),
      @bridge.value(0.204),
      @bridge.value(0.012),
      @bridge.value(0.188),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_6092 = true
      while true {
        if first_6092 {
          first_6092 = false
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
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_i) - @bridge.number(@bridge.value(3)),
            ),
          ) *
          @bridge.number(@bridge.value(0.02)),
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_heater,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.043))),
          v_z,
          @bridge.value(0.149),
          @bridge.value(0.003),
          @bridge.value(0.006),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<")),
          ) {
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_heater,
            @bridge.value("copper"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(0.073)))
            } else {
              @bridge.value(0.073)
            },
            @bridge.value(-@bridge.number(@bridge.value(0.043))),
            @bridge.add(v_z, @bridge.value(0.01)),
            @bridge.value(0.006),
            @bridge.value(0.003),
            @bridge.value(0.02),
          ])
          |> ignore
        }
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_heater,
      @bridge.value("gold"),
      @bridge.value(0.083),
      @bridge.value(-@bridge.number(@bridge.value(0.043))),
      @bridge.value(0.07),
      @bridge.value(0.017),
      @bridge.value(0.004),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_heater,
      @bridge.value("purple"),
      @bridge.list([
        @bridge.value(0.083),
        @bridge.value(-@bridge.number(@bridge.value(0.045))),
        @bridge.value(0.073),
      ]),
      @bridge.list([
        @bridge.value(0.135),
        @bridge.value(-@bridge.number(@bridge.value(0.029))),
        @bridge.value(0.115),
      ]),
      @bridge.value(0.009),
    ])
    |> ignore
    let v_core : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_lid, @bridge.value("Counterflow cold block")],
    )
    let v_floor : @bridge.V = @bridge.call(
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
                @bridge.value(-@bridge.number(@bridge.value(0.184))),
                @bridge.value(-@bridge.number(@bridge.value(0.141))),
              ],
            ),
            "lineTo",
            [
              @bridge.value(0.184),
              @bridge.value(-@bridge.number(@bridge.value(0.141))),
            ],
          ),
          "lineTo",
          [@bridge.value(0.184), @bridge.value(0.141)],
        ),
        "lineTo",
        [
          @bridge.value(-@bridge.number(@bridge.value(0.184))),
          @bridge.value(0.141),
        ],
      ),
      "closePath",
      [],
    )
    let v_channel_pitch : @bridge.V = @bridge.value(0.032)
    let v_channel_height : @bridge.V = @bridge.value(0.07)
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_6647 = true
      while true {
        if first_6647 {
          first_6647 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(8), "<=")),
          ) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_core,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(0.058),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(4)),
              ),
            ) *
            @bridge.number(v_channel_pitch),
          ),
          @bridge.value(0.352),
          @bridge.value(0.047),
          @bridge.value(0.009),
        ])
        |> ignore
      }
    }
    for
      item_6735 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.168))),
          @bridge.value(0.168),
        ]),
      ) {
      let v_x : @bridge.V = item_6735
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_core,
        @bridge.value("copper"),
        v_x,
        @bridge.value(0.058),
        @bridge.value(0),
        @bridge.value(0.024),
        @bridge.value(0.047),
        @bridge.value(0.265),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_core,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0.005),
      @bridge.value(0),
      @bridge.value(0.155),
      @bridge.value(0.072),
      @bridge.value(0.183),
    ])
    |> ignore
    let v_tracers : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value("cyan"), @bridge.value("purple")]),
      "flatMap",
      [
        @bridge.value((v_color : @bridge.V, v_index : @bridge.V) => {
          let v_circuit : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_core,
              @bridge.add(
                @bridge.value("Independent coolant circuit "),
                v_index,
              ),
            ],
          )
          let v_direction : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          }
          let v_inlet : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.147)))) *
            @bridge.number(v_direction),
          )
          let v_outlet : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.106)) * @bridge.number(v_direction),
          )
          for item_7111 in @bridge.entries(@bridge.list([v_inlet, v_outlet])) {
            let v_x : @bridge.V = item_7111
            @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
              v_circuit,
              @bridge.value("frame"),
              @bridge.list([
                v_x,
                @bridge.value(0.012),
                @bridge.value(-@bridge.number(@bridge.value(0.128))),
              ]),
              @bridge.list([v_x, @bridge.value(0.012), @bridge.value(0.159)]),
              @bridge.value(0.028),
            ])
            |> ignore
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_circuit,
              @bridge.value("steel"),
              v_x,
              @bridge.value(0.012),
              @bridge.value(0.155),
              @bridge.value(0.04),
              @bridge.value(0.032),
              @bridge.value("z"),
            ])
            |> ignore
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_circuit,
              v_color,
              v_x,
              @bridge.value(0.012),
              @bridge.value(0.174),
              @bridge.value(0.022),
              @bridge.value(0.009),
              @bridge.value("z"),
            ])
            |> ignore
          }
          return @bridge.call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(4))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              let v_z : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                        ),
                        v_index,
                      ),
                    ) -
                    @bridge.number(@bridge.value(3.5)),
                  ),
                ) *
                @bridge.number(v_channel_pitch),
              )
              for
                item_7419 in @bridge.entries(@bridge.list([v_inlet, v_outlet])) {
                let v_x : @bridge.V = item_7419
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
                        v_x,
                        @bridge.value(-@bridge.number(v_z)),
                        @bridge.value(0.009),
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
                @bridge.invoke(
                  @equipment_support.required(bindings, "conduit"),
                  [
                    v_circuit,
                    v_color,
                    @bridge.list([v_x, @bridge.value(0.018), v_z]),
                    @bridge.list([v_x, v_channel_height, v_z]),
                    @bridge.value(0.015),
                  ],
                )
                |> ignore
              }
              @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
                v_circuit,
                v_color,
                @bridge.list([v_inlet, v_channel_height, v_z]),
                @bridge.list([v_outlet, v_channel_height, v_z]),
                @bridge.value(0.017),
              ])
              |> ignore
              let v_drop : @bridge.V = @bridge.invoke(
                @equipment_support.required(bindings, "moving"),
                [
                  @bridge.invoke(
                    @equipment_support.required(bindings, "drum"),
                    [
                      v_circuit,
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_index, @bridge.value(0)),
                          ),
                        ) {
                        @bridge.value("white")
                      } else {
                        @bridge.value("gold")
                      },
                      v_inlet,
                      @bridge.value(0.012),
                      @bridge.value(0.159),
                      @bridge.value(0.021),
                      @bridge.value(0.018),
                    ],
                  ),
                ],
              )
              @bridge.put(
                v_drop,
                "name",
                @bridge.add(
                  @bridge.add(
                    @bridge.add(@bridge.value("Counterflow tracer "), v_index),
                    @bridge.value(" "),
                  ),
                  v_i,
                ),
              )
              |> ignore
              let v_route : @bridge.V = @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "CurvePath",
                ),
                [],
              )
              let v_points : @bridge.V = @bridge.call(
                @bridge.list([
                  @bridge.list([
                    v_inlet,
                    @bridge.value(0.012),
                    @bridge.value(0.159),
                  ]),
                  @bridge.list([v_inlet, @bridge.value(0.012), v_z]),
                  @bridge.list([v_inlet, v_channel_height, v_z]),
                  @bridge.list([v_outlet, v_channel_height, v_z]),
                  @bridge.list([v_outlet, @bridge.value(0.012), v_z]),
                  @bridge.list([
                    v_outlet,
                    @bridge.value(0.012),
                    @bridge.value(0.159),
                  ]),
                ]),
                "map",
                [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.invoke(
                      @equipment_support.required(bindings, "point"),
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_v]),
                      ]),
                    )
                  }),
                ],
              )
              {
                let mut v_j : @bridge.V = @bridge.value(1)
                let mut first_8061 = true
                while true {
                  if first_8061 {
                    first_8061 = false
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
                              @bridge.number(v_j) -
                              @bridge.number(@bridge.value(1)),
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
              return @bridge.object([
                ("drop", v_drop),
                ("route", v_route),
                (
                  "home",
                  @equipment_support.required(
                    v_points,
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              ])
            }),
          ])
        }),
      ],
    )
    let v_channel_floor : @bridge.V = @bridge.construct(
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
            v_floor,
            @bridge.object([
              ("depth", @bridge.value(0.016)),
              ("steps", @bridge.value(1)),
              ("curveSegments", @bridge.value(8)),
              ("bevelEnabled", @bridge.value(false)),
            ]),
          ],
        ),
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          "copper",
        ),
      ],
    )
    @bridge.put(
      v_channel_floor,
      "name",
      @bridge.value("Perforated cold block floor"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_channel_floor, "rotation"),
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
      @equipment_support.required(v_channel_floor, "position"),
      "y",
      @bridge.value(0.019),
    )
    |> ignore
    @bridge.call(v_core, "add", [v_channel_floor]) |> ignore
    let v_cover : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_lid, @bridge.value("Sealed coolant cover")],
    )
    let v_window : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_support.required(
          @equipment_support.required(bindings, "geometry"),
          "box",
        ),
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshStandardMaterial",
          ),
          [
            @bridge.object([
              ("color", @bridge.value(8828599)),
              ("transparent", @bridge.value(true)),
              ("opacity", @bridge.value(0.16)),
              ("roughness", @bridge.value(0.29)),
              ("depthWrite", @bridge.value(false)),
            ]),
          ],
        ),
      ],
    )
    @bridge.call(@equipment_support.required(v_window, "scale"), "set", [
      @bridge.value(0.354),
      @bridge.value(0.018),
      @bridge.value(0.258),
    ])
    |> ignore
    @bridge.put(
      @equipment_support.required(v_window, "position"),
      "y",
      @bridge.value(0.0905),
    )
    |> ignore
    @bridge.call(v_cover, "add", [v_window]) |> ignore
    for
      item_8814 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.132))),
          @bridge.value(0.132),
        ]),
      ) {
      let v_z : @bridge.V = item_8814
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_cover,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0.092),
        v_z,
        @bridge.value(0.369),
        @bridge.value(0.021),
        @bridge.value(0.013),
      ])
      |> ignore
    }
    for
      item_8892 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.177))),
          @bridge.value(0.177),
        ]),
      ) {
      let v_x : @bridge.V = item_8892
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_cover,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.092),
        @bridge.value(0),
        @bridge.value(0.017),
        @bridge.value(0.021),
        @bridge.value(0.264),
      ])
      |> ignore
      for
        item_8978 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.116))),
            @bridge.value(0.116),
          ]),
        ) {
        let v_z : @bridge.V = item_8978
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_cover,
          @bridge.value("steelDark"),
          v_x,
          @bridge.value(0.108),
          v_z,
          @bridge.value(0.028),
          @bridge.value(0.015),
        ])
        |> ignore
      }
    }
    for
      item_9058 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.227))),
          @bridge.value(0.227),
        ]),
      ) {
      let v_x : @bridge.V = item_9058
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_lid,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.064),
        @bridge.value(0),
        @bridge.value(0.059),
        @bridge.value(0.231),
      ])
      |> ignore
    }
    return @bridge.object([
      ("rtd", v_rtd),
      (
        "mount",
        @bridge.value((v_t : @bridge.V) => {
          @bridge.call(
            @equipment_support.required(v_cover, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.value(0.26)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.11)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_heater, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.092))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_shoe, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.168))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          for item_9293 in @bridge.entries(v_tracers) {
            let group_9304 : @bridge.V = item_9293
            let v_drop : @bridge.V = @equipment_support.required(
              group_9304, "drop",
            )
            let v_home : @bridge.V = @equipment_support.required(
              group_9304, "home",
            )
            @bridge.call(
              @equipment_support.required(v_drop, "position"),
              "copy",
              [v_home],
            )
            |> ignore
            @bridge.put(v_drop, "visible", @bridge.value(false)) |> ignore
          }
          @bridge.missing
        }),
      ),
      (
        "run",
        @bridge.value((v_p : @bridge.V, v_in_contact : @bridge.V) => {
          for
            item_9438 in @bridge.entries(@bridge.call(v_tracers, "entries", [])) {
            let group_9449 : @bridge.V = item_9438
            let v_i : @bridge.V = @equipment_support.required(group_9449, "0")
            let group_9452 : @bridge.V = @equipment_support.required(
              group_9449, "1",
            )
            let v_drop : @bridge.V = @equipment_support.required(
              group_9452, "drop",
            )
            let v_route : @bridge.V = @equipment_support.required(
              group_9452, "route",
            )
            @bridge.put(v_drop, "visible", v_in_contact) |> ignore
            if @bridge.truth(v_in_contact) {
              @bridge.call(
                @equipment_support.required(v_drop, "position"),
                "copy",
                [
                  @bridge.call(v_route, "getPoint", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_p) *
                            @bridge.number(@bridge.value(4)),
                          ),
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.027)),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
                    ),
                  ]),
                ],
              )
              |> ignore
            }
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_instrument_rack.val = @bridge.value((
    v_root : @bridge.V,
    v_rack_x : @bridge.V,
    v_socket : @bridge.V,
    v_ball : @bridge.V,
    v_pin_y : @bridge.V,
  ) => {
    let v_seated : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_capture : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cut_metal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_spring_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_coupling : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_join_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_slides : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_valves : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_coolant_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_coolant : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_trace : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pulse : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_connect : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_activity : Ref[@bridge.V] = Ref(@bridge.missing)
    v_coupling.val = @bridge.value((
      v_parent : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_rear : @bridge.V,
      v_name : @bridge.V,
    ) => {
      let v_fitting : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [v_parent, v_name, v_x, v_y, v_z],
      )
      @bridge.put(
        @equipment_support.required(v_fitting, "rotation"),
        "x",
        if @bridge.truth(v_rear) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                -@bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
        } else {
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(2)),
          )
        },
      )
      |> ignore
      let v_profile : @bridge.V = if @bridge.truth(v_rear) {
        @bridge.list([
          @bridge.list([
            @bridge.value(0.049),
            @bridge.value(-@bridge.number(@bridge.value(0.063))),
          ]),
          @bridge.list([
            @bridge.value(0.075),
            @bridge.value(-@bridge.number(@bridge.value(0.063))),
          ]),
          @bridge.list([@bridge.value(0.075), @bridge.value(0.093)]),
          @bridge.list([@bridge.value(0.062), @bridge.value(0.126)]),
          @bridge.list([@bridge.value(0.039), @bridge.value(0.126)]),
          @bridge.list([
            @bridge.value(0.049),
            @bridge.value(-@bridge.number(@bridge.value(0.063))),
          ]),
        ])
      } else {
        @bridge.list([
          @bridge.list([
            @bridge.value(0.035),
            @bridge.value(-@bridge.number(@bridge.value(0.055))),
          ]),
          @bridge.list([
            @bridge.value(0.046),
            @bridge.value(-@bridge.number(@bridge.value(0.055))),
          ]),
          @bridge.list([@bridge.value(0.046), @bridge.value(0.039)]),
          @bridge.list([@bridge.value(0.062), @bridge.value(0.047)]),
          @bridge.list([@bridge.value(0.062), @bridge.value(0.136)]),
          @bridge.list([@bridge.value(0.044), @bridge.value(0.136)]),
          @bridge.list([
            @bridge.value(0.035),
            @bridge.value(-@bridge.number(@bridge.value(0.055))),
          ]),
        ])
      }
      @bridge.call(v_fitting, "add", [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
              @equipment_support.required(bindings, "Rend"),
              @bridge.call(v_profile, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_10867 : @bridge.V = arg_0
                  let v_r : @bridge.V = @equipment_support.required(
                    group_10867, "0",
                  )
                  let v_h : @bridge.V = @equipment_support.required(
                    group_10867, "1",
                  )
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Vector2",
                    ),
                    [v_r, v_h],
                  )
                }),
              ]),
              @bridge.value(32),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(@bridge.value(0.3)),
              ),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(@bridge.value(1.4)),
              ),
            ]),
            v_cut_metal.val,
          ],
        ),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "rim"), [
        v_fitting,
        @bridge.value("charcoal"),
        @bridge.value(0),
        if @bridge.truth(v_rear) {
          @bridge.value(-@bridge.number(@bridge.value(0.034)))
        } else {
          @bridge.value(0.019)
        },
        @bridge.value(0),
        if @bridge.truth(v_rear) {
          @bridge.value(0.094)
        } else {
          @bridge.value(0.074)
        },
      ])
      |> ignore
      let v_seal : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "rim"),
        [
          v_fitting,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(0.009),
          @bridge.value(0),
          @bridge.value(0.065),
        ],
      )
      @bridge.put(
        v_seal,
        "name",
        @bridge.add(v_name, @bridge.value(" valve seat")),
      )
      |> ignore
      let v_poppet : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [v_fitting, @bridge.add(v_name, @bridge.value(" poppet"))],
      )
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_poppet,
        @bridge.value("gold"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.062),
        @bridge.value(0.018),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_poppet,
        @bridge.value("steelDark"),
        @bridge.value(0),
        @bridge.value(0.037),
        @bridge.value(0),
        @bridge.value(0.024),
        @bridge.value(0.073),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_poppet,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.0275))),
          @bridge.value(0),
          @bridge.value(0.018),
          @bridge.value(0.055),
        ]),
        "name",
        @bridge.add(v_name, @bridge.value(" pusher")),
      )
      |> ignore
      let v_spring : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "moving"),
        [
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Mesh",
            ),
            [
              v_spring_mesh.val,
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "steel",
              ),
            ],
          ),
        ],
      )
      @bridge.call(v_fitting, "add", [v_spring]) |> ignore
      return @bridge.value((v_lift : @bridge.V) => {
        @bridge.put(
          @equipment_support.required(v_poppet, "position"),
          "y",
          @bridge.add(@bridge.value(0.011), v_lift),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_spring, "position"),
          "y",
          @bridge.add(@bridge.value(0.028), v_lift),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_spring, "scale"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_lift) / @bridge.number(@bridge.value(0.078)),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.missing
      })
    })
    v_join_path.val = @bridge.value((v_points : @bridge.V) => {
      let v_route : @bridge.V = @bridge.construct(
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
          @bridge.value((v_end : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_route, "add", [
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "LineCurve3",
                ),
                [
                  @bridge.invoke(
                    @equipment_support.required(bindings, "point"),
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @equipment_support.required(v_points, @bridge.text(v_i)),
                      ]),
                    ]),
                  ),
                  @bridge.invoke(
                    @equipment_support.required(bindings, "point"),
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_end]),
                    ]),
                  ),
                ],
              ),
            ])
          }),
        ],
      )
      |> ignore
      return v_route
    })
    v_connect.val = @bridge.value((v_offset : @bridge.V, v_locked : @bridge.V) => {
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_active.val, "board"),
          "position",
        ),
        "z",
        @bridge.add(v_seated.val, v_offset),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_slides.val, "position"),
        "z",
        @bridge.add(
          v_seated.val,
          @bridge.value(
            @bridge.number(v_offset) / @bridge.number(@bridge.value(2)),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_active.val, "handle"),
          "rotation",
        ),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.88)))) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_locked),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_valves.val, "forEach", [
        @bridge.value((v_move : @bridge.V) => {
          @bridge.invoke(v_move, [
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_capture.val) - @bridge.number(v_offset),
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    })
    v_activity.val = @bridge.value((
      v_flowing : @bridge.V,
      v_p : @bridge.V,
      v_signal : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_active.val, "led"),
        "material",
        if @bridge.truth(v_flowing) {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "green",
          )
        } else {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "amber",
          )
        },
      )
      |> ignore
      @bridge.call(v_coolant.val, "forEach", [
        @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(v_dot, "visible", v_flowing) |> ignore
          if @bridge.truth(v_flowing) {
            @bridge.call(v_coolant_path.val, "getPoint", [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_p) * @bridge.number(@bridge.value(3.5)),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(
                        @equipment_support.required(v_coolant.val, "length"),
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
          let v_bore : @bridge.V = @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @equipment_support.required(
                  @equipment_support.required(v_dot, "position"),
                  "z",
                ),
                @bridge.value(-@bridge.number(@bridge.value(1.136))),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @equipment_support.required(
                    @equipment_support.required(v_dot, "position"),
                    "z",
                  ),
                  @bridge.value(-@bridge.number(@bridge.value(0.951))),
                  "<",
                ),
              )
            },
          )
          @bridge.call(@equipment_support.required(v_dot, "scale"), "set", [
            if @bridge.truth(v_bore) {
              @bridge.value(0.007)
            } else {
              @bridge.value(0.025)
            },
            if @bridge.truth(v_bore) {
              @bridge.value(0.012)
            } else {
              @bridge.value(0.03)
            },
            if @bridge.truth(v_bore) {
              @bridge.value(0.007)
            } else {
              @bridge.value(0.025)
            },
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.put(
        v_trace.val,
        "visible",
        @bridge.put(v_pulse.val, "visible", v_signal),
      )
      |> ignore
      if @bridge.truth(v_signal) {
        @bridge.call(v_route.val, "getPoint", [
          @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.555),
                @bridge.value(0.655),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.674),
                @bridge.value(0.78),
              ]),
            ),
          ),
          @equipment_support.required(v_pulse.val, "position"),
        ])
        |> ignore
      } else {
        @bridge.call(
          @equipment_support.required(v_pulse.val, "position"),
          "set",
          [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
        )
        |> ignore
      }
      @bridge.missing
    })
    let v_rack : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("FT-12 automatic test instrument rack"), v_rack_x],
    )
    v_seated.val = @bridge.value(-@bridge.number(@bridge.value(0.46)))
    let v_mate : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(1.044)),
    )
    v_capture.val = @bridge.value(0.088)
    let v_travel : @bridge.V = @bridge.value(1.24)
    let v_slot : @bridge.V = @bridge.value(1.75)
    v_cut_metal.val = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "steel",
      ),
      "clone",
      [],
    )
    @bridge.put(
      v_cut_metal.val,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    let v_window : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "cyan",
      ),
      "clone",
      [],
    )
    @bridge.put(v_window, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_window, "opacity", @bridge.value(0.29)) |> ignore
    @bridge.put(v_window, "depthWrite", @bridge.value(false)) |> ignore
    let v_pipe : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "blue",
      ),
      "clone",
      [],
    )
    @bridge.put(v_pipe, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_pipe, "opacity", @bridge.value(0.4)) |> ignore
    @bridge.put(v_pipe, "depthWrite", @bridge.value(false)) |> ignore
    let v_spring_shape : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(31))]),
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
              @bridge.number(@bridge.value(3)),
            )
            return @bridge.invoke(
              @equipment_support.required(bindings, "point"),
              [
                @bridge.value(
                  @bridge.number(@bridge.value(0.022)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.0026)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.022)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ),
                ),
              ],
            )
          }),
        ]),
      ],
    )
    v_spring_mesh.val = @equipment_shapes.tube(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TubeGeometry",
      ),
      [
        v_spring_shape,
        @bridge.value(30),
        @bridge.value(0.0032),
        @bridge.value(5),
        @bridge.value(false),
      ],
    )
    for
      item_11755 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(0.76),
        ]),
      ) {
      let v_x : @bridge.V = item_11755
      for
        item_11789 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.1))),
            @bridge.value(0.2),
          ]),
        ) {
        let v_z : @bridge.V = item_11789
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_rack,
          @bridge.value("frame"),
          v_x,
          @bridge.value(1.78),
          v_z,
          @bridge.value(0.085),
          @bridge.value(2.48),
          @bridge.value(0.085),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_rack,
        @bridge.value("steel"),
        @bridge.list([
          v_x,
          @bridge.value(0.57),
          @bridge.value(-@bridge.number(@bridge.value(1.09))),
        ]),
        @bridge.list([v_x, @bridge.value(2.94), @bridge.value(0.2)]),
        @bridge.value(0.041),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rack,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(0.57),
      @bridge.value(-@bridge.number(@bridge.value(0.44))),
      @bridge.value(1.59),
      @bridge.value(0.085),
      @bridge.value(1.45),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rack,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(3.03),
      @bridge.value(-@bridge.number(@bridge.value(0.44))),
      @bridge.value(1.58),
      @bridge.value(0.09),
      @bridge.value(1.47),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rack,
      @bridge.value("board"),
      @bridge.value(0),
      @bridge.value(1.65),
      @bridge.value(-@bridge.number(@bridge.value(1.197))),
      @bridge.value(0.7),
      @bridge.value(2.11),
      @bridge.value(0.075),
    ])
    |> ignore
    for
      item_12081 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value("blue"),
          ]),
          @bridge.list([@bridge.value(1), @bridge.value("copper")]),
        ]),
      ) {
      let group_12092 : @bridge.V = item_12081
      let v_side : @bridge.V = @equipment_support.required(group_12092, "0")
      let v_color : @bridge.V = @equipment_support.required(group_12092, "1")
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_rack,
        v_color,
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.489)),
          ),
          @bridge.value(0.56),
          @bridge.value(-@bridge.number(@bridge.value(1.302))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.489)),
          ),
          @bridge.value(2.49),
          @bridge.value(-@bridge.number(@bridge.value(1.302))),
        ]),
        @bridge.value(0.11),
      ])
      |> ignore
      for
        item_12218 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.64),
            @bridge.value(1.44),
            @bridge.value(2.39),
          ]),
        ) {
        let v_at : @bridge.V = item_12218
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_rack,
          @bridge.value("steelDark"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.489)),
          ),
          v_at,
          @bridge.value(-@bridge.number(@bridge.value(1.311))),
          @bridge.value(0.169),
          @bridge.value(0.065),
          @bridge.value(0.18),
        ])
        |> ignore
      }
    }
    let v_deck : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rack, @bridge.value("FT-12 instrument card guide")],
    )
    let v_trays : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(4))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_y : @bridge.V = @bridge.add(
          @bridge.value(0.79),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.48)),
          ),
        )
        for
          item_12449 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.648))),
              @bridge.value(0.648),
            ]),
          ) {
          let v_x : @bridge.V = item_12449
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_deck,
            @bridge.value("steel"),
            v_x,
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(0.032)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.44))),
            @bridge.value(0.079),
            @bridge.value(0.046),
            @bridge.value(1.34),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_deck,
            @bridge.value("charcoal"),
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(1.065)),
            ),
            @bridge.add(v_y, @bridge.value(0.012)),
            @bridge.value(-@bridge.number(@bridge.value(0.44))),
            @bridge.value(0.027),
            @bridge.value(0.066),
            @bridge.value(1.34),
          ])
          |> ignore
        }
        let v_receiver : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_rack,
            @bridge.add(@bridge.value("FT-12 fixed electrical socket "), v_i),
            @bridge.value(0),
            @bridge.add(v_y, @bridge.value(0.018)),
            v_mate,
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_receiver,
          @bridge.value("charcoal"),
          @bridge.value(0),
          @bridge.value(0.01),
          @bridge.value(-@bridge.number(@bridge.value(0.041))),
          @bridge.value(0.57),
          @bridge.value(0.097),
          @bridge.value(0.084),
        ])
        |> ignore
        for
          item_12754 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_12754
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_receiver,
            @bridge.value("steelDark"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.285)),
            ),
            @bridge.value(0.012),
            @bridge.value(0.009),
            @bridge.value(0.056),
            @bridge.value(0.079),
            @bridge.value(0.087),
          ])
          |> ignore
        }
        {
          let mut v_j : @bridge.V = @bridge.value(0)
          let mut first_12849 = true
          while true {
            if first_12849 {
              first_12849 = false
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
                @bridge.value(@bridge.compare(v_j, @bridge.value(12), "<")),
              ) {
              break
            }
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_receiver,
              @bridge.value("gold"),
              @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(0.236))),
                @bridge.value(
                  @bridge.number(v_j) * @bridge.number(@bridge.value(0.043)),
                ),
              ),
              @bridge.value(0.03),
              @bridge.value(0.007),
              @bridge.value(0.018),
              @bridge.value(0.012),
              @bridge.value(0.057),
            ])
            |> ignore
          }
        }
        let v_board : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_rack,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
              ) {
              @bridge.value("FT-12 service cassette")
            } else {
              @bridge.value("FT-12 seated cassette")
            },
            @bridge.value(0),
            v_y,
            v_seated.val,
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_board,
          @bridge.value("board"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.007))),
          @bridge.value(1.25),
          @bridge.value(0.043),
          @bridge.value(1.019),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_board,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.005))),
          @bridge.value(0.52),
          @bridge.value(1.4),
          @bridge.value(0.276),
          @bridge.value(0.086),
        ])
        |> ignore
        {
          let mut v_j : @bridge.V = @bridge.value(0)
          let mut first_13145 = true
          while true {
            if first_13145 {
              first_13145 = false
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
                @bridge.value(@bridge.compare(v_j, @bridge.value(12), "<")),
              ) {
              break
            }
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_board,
              @bridge.value("gold"),
              @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(0.236))),
                @bridge.value(
                  @bridge.number(v_j) * @bridge.number(@bridge.value(0.043)),
                ),
              ),
              @bridge.value(0.029),
              @bridge.value(-@bridge.number(@bridge.value(0.561))),
              @bridge.value(0.016),
              @bridge.value(0.019),
              @bridge.value(0.111),
            ])
            |> ignore
          }
        }
        for
          item_13232 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_13232
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_board,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.613)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.004))),
            @bridge.value(-@bridge.number(@bridge.value(0.016))),
            @bridge.value(0.038),
            @bridge.value(0.048),
            @bridge.value(1.034),
          ])
          |> ignore
        }
        let v_cover : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_board,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
              ) {
              @bridge.value("FT-12 cassette cold plate lid")
            } else {
              @bridge.value("Installed cold plate lid")
            },
          ],
        )
        let v_cap : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_cover,
              @bridge.value("steel"),
              @bridge.value(0),
              @bridge.value(0.162),
              @bridge.value(-@bridge.number(@bridge.value(0.022))),
              @bridge.value(1.08),
              @bridge.value(0.031),
              @bridge.value(0.71),
            ]),
          ],
        )
        for
          item_13497 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.49))),
              @bridge.value(0.49),
            ]),
          ) {
          let v_x : @bridge.V = item_13497
          for
            item_13525 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.34))),
                @bridge.value(0.3),
              ]),
            ) {
            let v_z : @bridge.V = item_13525
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_cover,
              @bridge.value("steelDark"),
              v_x,
              @bridge.value(0.178),
              v_z,
              @bridge.value(0.057),
              @bridge.value(0.026),
            ])
            |> ignore
          }
        }
        for
          item_13615 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.322))),
              @bridge.value(0),
              @bridge.value(0.322),
            ]),
          ) {
          let v_x : @bridge.V = item_13615
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_board,
            @bridge.value("charcoal"),
            v_x,
            @bridge.value(0.058),
            @bridge.value(-@bridge.number(@bridge.value(0.035))),
            @bridge.value(0.224),
            @bridge.value(0.072),
            @bridge.value(0.24),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_board,
            @bridge.value("copper"),
            v_x,
            @bridge.value(0.102),
            @bridge.value(-@bridge.number(@bridge.value(0.035))),
            @bridge.value(0.231),
            @bridge.value(0.016),
            @bridge.value(0.248),
          ])
          |> ignore
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_board,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(0.112),
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          @bridge.value(1.04),
          @bridge.value(0.018),
          @bridge.value(0.7),
        ])
        |> ignore
        let v_handle : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_board,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
              ) {
              @bridge.value("FT-12 cassette retaining lever")
            } else {
              @bridge.value("Installed retaining lever")
            },
            @bridge.value(-@bridge.number(@bridge.value(0.487))),
            @bridge.value(-@bridge.number(@bridge.value(0.037))),
            @bridge.value(0.575),
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_handle,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.07),
          @bridge.value(0.078),
          @bridge.value("x"),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_handle,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.027))),
          @bridge.value(0.053),
          @bridge.value(0.086),
          @bridge.value(0.062),
          @bridge.value(0.156),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_handle,
          @bridge.value("charcoal"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.027))),
          @bridge.value(0.139),
          @bridge.value(0.1),
          @bridge.value(0.08),
          @bridge.value(0.056),
        ])
        |> ignore
        let v_led : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_board,
              @bridge.value("green"),
              @bridge.value(0.482),
              @bridge.value(0.035),
              @bridge.value(0.569),
              @bridge.value(0.063),
              @bridge.value(0.047),
              @bridge.value(0.03),
            ]),
          ],
        )
        @bridge.put(
          v_led,
          "name",
          if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(2)))) {
            @bridge.value("FT-12 cassette link witness")
          } else {
            @bridge.value("FT-12 slot witness")
          },
        )
        |> ignore
        return @bridge.object([
          ("board", v_board),
          ("cover", v_cover),
          ("cap", v_cap),
          ("handle", v_handle),
          ("led", v_led),
        ])
      }),
    ])
    v_active.val = @equipment_support.required(
      v_trays,
      @bridge.text(@bridge.value(2)),
    )
    v_slides.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_rack,
        @bridge.value("FT-12 telescopic service guides"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_slot) - @bridge.number(@bridge.value(0.06)),
        ),
        v_seated.val,
      ],
    )
    for
      item_14415 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(0.65),
        ]),
      ) {
      let v_x : @bridge.V = item_14415
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_slides.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.042),
        @bridge.value(0.035),
        @bridge.value(1.29),
      ])
      |> ignore
    }
    v_valves.val = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.489))),
        @bridge.value(0.489),
      ]),
      "flatMap",
      [
        @bridge.value((v_x : @bridge.V, v_i : @bridge.V) => {
          @bridge.list([
            @bridge.invoke(v_coupling.val, [
              v_rack,
              v_x,
              @bridge.add(v_slot, @bridge.value(0.115)),
              v_mate,
              @bridge.value(true),
              if @bridge.truth(v_i) {
                @bridge.value("FT-12 rack return")
              } else {
                @bridge.value("FT-12 rack supply")
              },
            ]),
            @bridge.invoke(v_coupling.val, [
              @equipment_support.required(v_active.val, "board"),
              v_x,
              @bridge.value(0.115),
              @bridge.value(
                @bridge.number(v_mate) - @bridge.number(v_seated.val),
              ),
              @bridge.value(false),
              if @bridge.truth(v_i) {
                @bridge.value("FT-12 card return")
              } else {
                @bridge.value("FT-12 card supply")
              },
            ]),
          ])
        }),
      ],
    )
    for
      item_14721 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_14721
      for
        item_14754 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.79),
            @bridge.value(1.27),
            @bridge.value(2.23),
          ]),
        ) {
        let v_y : @bridge.V = item_14754
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_rack,
          @bridge.value("steel"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.489)),
          ),
          @bridge.add(v_y, @bridge.value(0.115)),
          @bridge.value(-@bridge.number(@bridge.value(1.171))),
          @bridge.value(0.102),
          @bridge.value(0.211),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_rack,
          @bridge.value("steelDark"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.489)),
          ),
          @bridge.add(v_y, @bridge.value(0.115)),
          v_mate,
          @bridge.value(0.082),
          @bridge.value(0.084),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    let v_water_local : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.489))),
        @bridge.value(0.115),
        @bridge.value(-@bridge.number(@bridge.value(0.448))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.489))),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.333))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.379))),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.268))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.379))),
        @bridge.value(0.132),
        @bridge.value(0.255),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.218))),
        @bridge.value(0.132),
        @bridge.value(0.255),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.218))),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.255))),
      ]),
      @bridge.list([
        @bridge.value(0.004),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.255))),
      ]),
      @bridge.list([
        @bridge.value(0.004),
        @bridge.value(0.132),
        @bridge.value(0.255),
      ]),
      @bridge.list([
        @bridge.value(0.226),
        @bridge.value(0.132),
        @bridge.value(0.255),
      ]),
      @bridge.list([
        @bridge.value(0.226),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.255))),
      ]),
      @bridge.list([
        @bridge.value(0.489),
        @bridge.value(0.132),
        @bridge.value(-@bridge.number(@bridge.value(0.255))),
      ]),
      @bridge.list([
        @bridge.value(0.489),
        @bridge.value(0.115),
        @bridge.value(-@bridge.number(@bridge.value(0.448))),
      ]),
    ])
    @bridge.call(
      @bridge.call(v_water_local, "slice", [@bridge.value(1)]),
      "forEach",
      [
        @bridge.value((v_end : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
              @equipment_support.required(v_active.val, "board"),
              @bridge.value("blue"),
              @equipment_support.required(v_water_local, @bridge.text(v_i)),
              v_end,
              @bridge.value(0.024),
            ]),
            "material",
            v_pipe,
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    let v_cool_points : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.489))),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.304))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.489))),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.169))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.451))),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.135))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.451))),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(0.953))),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_water_local, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_15449 : @bridge.V = arg_0
              let v_x : @bridge.V = @equipment_support.required(
                group_15449, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_15449, "1",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_15449, "2",
              )
              @bridge.list([
                v_x,
                @bridge.add(v_slot, v_y),
                @bridge.add(v_seated.val, v_z),
              ])
            }),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.527),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(0.953))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.527),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.135))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.489),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.169))),
          ]),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.489),
            @bridge.add(v_slot, @bridge.value(0.115)),
            @bridge.value(-@bridge.number(@bridge.value(1.304))),
          ]),
        ]),
      ]),
    )
    v_coolant_path.val = @bridge.invoke(v_join_path.val, [v_cool_points])
    v_coolant.val = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(14))]),
      @bridge.value(() => {
        let v_dot : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_rack,
              @bridge.value("cyan"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.025),
              @bridge.value(0.03),
            ]),
          ],
        )
        @bridge.put(
          v_dot,
          "name",
          @bridge.value("FT-12 instrument coolant tracer"),
        )
        |> ignore
        return v_dot
      }),
    ])
    let v_pcb : @bridge.V = @equipment_support.required(v_socket, "position")
    let v_terminal : @bridge.V = @bridge.list([
      @bridge.add(
        @bridge.value(
          @bridge.number(@equipment_support.required(v_pcb, "x")) -
          @bridge.number(v_rack_x),
        ),
        v_ball,
      ),
      @bridge.add(@equipment_support.required(v_pcb, "y"), v_pin_y),
      @bridge.add(@equipment_support.required(v_pcb, "z"), v_ball),
    ])
    let v_signal_points : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.add(v_slot, @bridge.value(0.034)),
        @bridge.value(-@bridge.number(@bridge.value(0.24))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.add(v_slot, @bridge.value(0.034)),
        @bridge.value(-@bridge.number(@bridge.value(0.544))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.add(v_slot, @bridge.value(0.031)),
        @bridge.value(
          @bridge.number(v_mate) - @bridge.number(@bridge.value(0.049)),
        ),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.add(v_slot, @bridge.value(0.031)),
        @bridge.value(-@bridge.number(@bridge.value(1.36))),
      ]),
      @bridge.list([
        @bridge.value(0.742),
        @bridge.add(v_slot, @bridge.value(0.031)),
        @bridge.value(-@bridge.number(@bridge.value(1.36))),
      ]),
      @bridge.list([
        @bridge.value(1.12),
        @bridge.value(
          @bridge.number(v_slot) - @bridge.number(@bridge.value(0.07)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.49))),
      ]),
      @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@equipment_support.required(v_pcb, "x")) -
              @bridge.number(v_rack_x),
            ),
          ) -
          @bridge.number(@bridge.value(0.34)),
        ),
        @bridge.value(
          @bridge.number(@equipment_support.required(v_pcb, "y")) -
          @bridge.number(@bridge.value(0.06)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.49))),
      ]),
      @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@equipment_support.required(v_pcb, "x")) -
              @bridge.number(v_rack_x),
            ),
          ) -
          @bridge.number(@bridge.value(0.34)),
        ),
        @bridge.add(
          @equipment_support.required(v_pcb, "y"),
          @bridge.value(0.02),
        ),
        @bridge.value(
          @bridge.number(@equipment_support.required(v_pcb, "z")) -
          @bridge.number(@bridge.value(0.267)),
        ),
      ]),
      @bridge.list([
        @equipment_support.required(v_terminal, @bridge.text(@bridge.value(0))),
        @bridge.add(
          @equipment_support.required(v_pcb, "y"),
          @bridge.value(0.02),
        ),
        @equipment_support.required(v_terminal, @bridge.text(@bridge.value(2))),
      ]),
      v_terminal,
    ])
    v_route.val = @bridge.invoke(v_join_path.val, [v_signal_points])
    {
      let mut v_i : @bridge.V = @bridge.value(3)
      let mut first_16245 = true
      while true {
        if first_16245 {
          first_16245 = false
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
                  @bridge.number(
                    @equipment_support.required(v_signal_points, "length"),
                  ) -
                  @bridge.number(@bridge.value(2)),
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
          v_rack,
          @bridge.value("blue"),
          @equipment_support.required(v_signal_points, @bridge.text(v_i)),
          @equipment_support.required(
            v_signal_points,
            @bridge.text(@bridge.add(v_i, @bridge.value(1))),
          ),
          @bridge.value(0.053),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      @equipment_support.required(v_active.val, "board"),
      @bridge.value("gold"),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.value(0.034),
        @bridge.value(0.22),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.236))),
        @bridge.value(0.034),
        @bridge.value(-@bridge.number(@bridge.value(0.124))),
      ]),
      @bridge.value(0.018),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_rack,
      @bridge.value("gold"),
      @bridge.call(v_signal_points, "at", [
        @bridge.value(-@bridge.number(@bridge.value(3))),
      ]),
      @bridge.call(v_signal_points, "at", [
        @bridge.value(-@bridge.number(@bridge.value(2))),
      ]),
      @bridge.value(0.015),
    ])
    |> ignore
    v_trace.val = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Line",
      ),
      [
        @bridge.call(
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "BufferGeometry",
            ),
            [],
          ),
          "setFromPoints",
          [
            @bridge.call(v_signal_points, "map", [
              @bridge.value((v_coordinates : @bridge.V) => {
                @bridge.invoke(
                  @equipment_support.required(bindings, "point"),
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      v_coordinates,
                    ]),
                  ]),
                )
              }),
            ]),
          ],
        ),
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "LineBasicMaterial",
          ),
          [
            @bridge.object([
              ("color", @bridge.value(16767368)),
              ("transparent", @bridge.value(true)),
              ("opacity", @bridge.value(0.48)),
              ("depthTest", @bridge.value(false)),
            ]),
          ],
        ),
      ],
    )
    @bridge.call(v_rack, "add", [v_trace.val]) |> ignore
    v_pulse.val = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_rack,
          @bridge.value("gold"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.066),
          @bridge.value(0.066),
        ]),
      ],
    )
    @bridge.put(v_pulse.val, "name", @bridge.value("FT-12 BGA test pulse"))
    |> ignore
    @bridge.put(
      v_pulse.val,
      "material",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MeshBasicMaterial",
        ),
        [@bridge.object([("color", @bridge.value(16764758))])],
      ),
    )
    |> ignore
    return @bridge.object([
      (
        "mount",
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          let v_offset : @bridge.V = @bridge.value(
            @bridge.number(v_travel) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
              ),
            ),
          )
          @bridge.invoke(v_connect.val, [v_offset, v_t]) |> ignore
          let v_lid_gap : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_offset, @bridge.value(0.61), v_travel],
          )
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(v_active.val, "cover"),
              "position",
            ),
            "set",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.value(0.17)) * @bridge.number(v_lid_gap),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.15))),
                ) *
                @bridge.number(v_lid_gap),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(
                v_trays,
                @bridge.text(@bridge.value(3)),
              ),
              "board",
            ),
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_active.val, "cap"),
            "material",
            @equipment_support.required(
              @equipment_support.required(bindings, "materials"),
              "steel",
            ),
          )
          |> ignore
          @bridge.invoke(v_activity.val, [
            @bridge.value(false),
            @bridge.value(0),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "run",
        @bridge.value((v_p : @bridge.V, v_contact : @bridge.V) => {
          let v_offset : @bridge.V = @bridge.value(
            @bridge.number(v_travel) *
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.invoke(
                      @equipment_support.required(bindings, "ease"),
                      [v_p, @bridge.value(0.06), @bridge.value(0.31)],
                    ),
                  ),
                ),
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.884),
                  @bridge.value(0.997),
                ]),
              ),
            ),
          )
          @bridge.invoke(v_connect.val, [
            v_offset,
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.289),
                  @bridge.value(0.343),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.818),
                  @bridge.value(0.875),
                ]),
              ),
            ),
          ])
          |> ignore
          let v_flowing : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_offset, @bridge.value(0.002), "<"),
              ),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.347), ">"))
              },
            ),
            () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.815), "<")),
          )
          @bridge.put(
            @equipment_support.required(v_active.val, "cap"),
            "material",
            if @bridge.truth(v_flowing) {
              v_window
            } else {
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "steel",
              )
            },
          )
          |> ignore
          @bridge.invoke(v_activity.val, [
            v_flowing,
            v_p,
            @bridge.and_then(
              @bridge.and_then(@bridge.and_then(v_flowing, () => v_contact), () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.555), ">"))
              }),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.78), "<"))
              },
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "test",
        @bridge.value((v_p : @bridge.V, v_contact : @bridge.V) => {
          let v_cycle : @bridge.V = @bridge.add(
            @bridge.value(0.555),
            @bridge.value(
              @bridge.number(@bridge.value(0.225)) *
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.605),
                  @bridge.value(0.638),
                ]),
              ),
            ),
          )
          @bridge.invoke(v_activity.val, [
            v_contact,
            v_cycle,
            @bridge.and_then(
              @bridge.and_then(v_contact, () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.605), ">="))
              }),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.638), "<="))
              },
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_alignment_camera.val = @bridge.value((
    v_root : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_ball : @bridge.V,
  ) => {
    let v_station : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("FT-12 upward alignment camera"),
        v_x,
        @bridge.value(0.98),
        v_z,
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.139))),
      @bridge.value(0),
      @bridge.value(0.32),
      @bridge.value(0.277),
      @bridge.value(0.28),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(0.029),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.124),
      @bridge.value(0.247),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_station,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.115),
      @bridge.value(0),
      @bridge.value(0.178),
      @bridge.value(0.057),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_station,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0.145),
      @bridge.value(0),
      @bridge.value(0.102),
      @bridge.value(0.025),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_station,
      @bridge.value("cyan"),
      @bridge.value(0),
      @bridge.value(0.159),
      @bridge.value(0),
      @bridge.value(0.066),
      @bridge.value(0.014),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_station,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.133),
      @bridge.value(0),
      @bridge.value(0.194),
    ])
    |> ignore
    for
      item_18981 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_18981
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_station,
        @bridge.value("amber"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.109)),
        ),
        @bridge.value(0.103),
        @bridge.value(0),
        @bridge.value(0.018),
        @bridge.value(0.018),
        @bridge.value(0.173),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_station,
        @bridge.value("blue"),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.1)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.099))),
          @bridge.value(-@bridge.number(@bridge.value(0.106))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.109)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.109))),
          @bridge.value(-@bridge.number(@bridge.value(0.199))),
        ]),
        @bridge.value(0.027),
      ])
      |> ignore
    }
    let v_reticle : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station,
        @bridge.value("FT-12 package alignment reticle"),
        @bridge.value(0),
        @bridge.value(0.542),
        @bridge.value(0),
      ],
    )
    let v_light : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(8972795))])],
    )
    let v_axis : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "LineSegments",
      ),
      [
        @bridge.call(
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "BufferGeometry",
            ),
            [],
          ),
          "setFromPoints",
          [
            @bridge.list([
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.344))),
                @bridge.value(0),
              ]),
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.06))),
                @bridge.value(0),
              ]),
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(-@bridge.number(@bridge.value(0.123))),
                @bridge.value(0),
                @bridge.value(0),
              ]),
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0.123),
                @bridge.value(0),
                @bridge.value(0),
              ]),
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.123))),
              ]),
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.123),
              ]),
            ]),
          ],
        ),
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "LineBasicMaterial",
          ),
          [
            @bridge.object([
              ("color", @bridge.value(8972795)),
              ("transparent", @bridge.value(true)),
              ("opacity", @bridge.value(0.72)),
            ]),
          ],
        ),
      ],
    )
    @bridge.call(v_reticle, "add", [v_axis]) |> ignore
    for
      item_19587 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_19587
      let v_target : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_reticle,
          @bridge.add(@bridge.value("FT-12 fiducial "), v_side),
          @bridge.value(@bridge.number(v_side) * @bridge.number(v_ball)),
          @bridge.value(0),
          @bridge.value(@bridge.number(v_side) * @bridge.number(v_ball)),
        ],
      )
      @bridge.put(
        @bridge.invoke(@equipment_support.required(bindings, "rim"), [
          v_target,
          @bridge.value("cyan"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.038),
        ]),
        "material",
        v_light,
      )
      |> ignore
    }
    @bridge.put(v_reticle, "visible", @bridge.value(false)) |> ignore
    return @bridge.object([("station", v_station), ("reticle", v_reticle)])
  })
  v_kelvin_fixture.val = @bridge.value((
    v_socket : @bridge.V,
    v_channels : @bridge.V,
  ) => {
    let v_board : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_socket, @bridge.value("FT-12 Kelvin reference load board")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_board,
      @bridge.value("board"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      @bridge.value(0.69),
      @bridge.value(0.068),
      @bridge.value(0.28),
    ])
    |> ignore
    let v_source : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_board,
        @bridge.value("FT-12 Kelvin force source"),
        @bridge.value(-@bridge.number(@bridge.value(0.19))),
        @bridge.value(0.012),
        @bridge.value(-@bridge.number(@bridge.value(0.43))),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_source, "userData"),
      "current",
      @bridge.value(0.01),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_source,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.028))),
      @bridge.value(0),
      @bridge.value(0.18),
      @bridge.value(0.062),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_sense : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_board,
        @bridge.value("FT-12 Kelvin sense amplifier"),
        @bridge.value(0.19),
        @bridge.value(0.012),
        @bridge.value(-@bridge.number(@bridge.value(0.43))),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_sense, "userData"),
      "gain",
      @bridge.value(1),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_sense,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.028))),
      @bridge.value(0),
      @bridge.value(0.18),
      @bridge.value(0.062),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_force : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_board,
        @bridge.value("FT-12 contact force bridge"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.131))),
        @bridge.value(0.36),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_force, "userData"),
      "offsetN",
      @bridge.value(0),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_force,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.044))),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(0.071),
      @bridge.value(0.25),
    ])
    |> ignore
    let v_load_plate : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_force,
        @bridge.value("FT-12 press force witness plate"),
        @bridge.value(0),
        @bridge.value(0.018),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_load_plate,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(0.038),
      @bridge.value(0.23),
    ])
    |> ignore
    for
      item_20542 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.103))),
          @bridge.value(0.103),
        ]),
      ) {
      let v_x : @bridge.V = item_20542
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_force,
        @bridge.value("gold"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.014))),
        @bridge.value(0),
        @bridge.value(0.07),
        @bridge.value(0.015),
        @bridge.value(0.21),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_load_plate,
        @bridge.value("copper"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.027))),
        @bridge.value(0),
        @bridge.value(0.045),
        @bridge.value(0.014),
        @bridge.value(0.091),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_force,
      @bridge.value("purple"),
      @bridge.list([
        @bridge.value(0.142),
        @bridge.value(-@bridge.number(@bridge.value(0.022))),
        @bridge.value(0.091),
      ]),
      @bridge.list([
        @bridge.value(0.24),
        @bridge.value(-@bridge.number(@bridge.value(0.022))),
        @bridge.value(0.156),
      ]),
      @bridge.value(0.015),
    ])
    |> ignore
    let v_leads : @bridge.V = @bridge.call(v_channels, "map", [
      @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
        let group_20777 : @bridge.V = arg_0
        let v_tip : @bridge.V = @equipment_support.required(group_20777, "tip")
        let v_kind : @bridge.V = @equipment_support.required(
          group_20777, "kind",
        )
        let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_from : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("force"))),
          ) {
          v_source
        } else {
          v_sense
        }
        v_x.val = @equipment_support.required(
          @equipment_support.required(v_tip, "position"),
          "x",
        )
        v_z.val = @equipment_support.required(
          @equipment_support.required(v_tip, "position"),
          "z",
        )
        let v_color : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("force"))),
          ) {
          @bridge.value("copper")
        } else {
          @bridge.value("cyan")
        }
        let v_path : @bridge.V = @bridge.list([
          @bridge.invoke(@equipment_support.required(bindings, "point"), [
            @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_from, "position"),
                "x",
              ),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                  ),
                ) {
                @bridge.value(0.055)
              } else {
                @bridge.value(-@bridge.number(@bridge.value(0.055)))
              },
            ),
            @bridge.value(0.012),
            @bridge.value(-@bridge.number(@bridge.value(0.385))),
          ]),
          @bridge.invoke(@equipment_support.required(bindings, "point"), [
            @bridge.value(
              @bridge.number(v_x.val) * @bridge.number(@bridge.value(2.4)),
            ),
            @bridge.value(0.017),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
          ]),
          @bridge.invoke(@equipment_support.required(bindings, "point"), [
            v_x.val,
            @bridge.value(0.022),
            v_z.val,
          ]),
          @bridge.invoke(@equipment_support.required(bindings, "point"), [
            v_x.val,
            @bridge.value(0.175),
            v_z.val,
          ]),
        ])
        {
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_21078 = true
          while true {
            if first_21078 {
              first_21078 = false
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
                    @equipment_support.required(v_path, "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
              v_board,
              v_color,
              @bridge.call(
                @equipment_support.required(
                  v_path,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                    ),
                  ),
                ),
                "toArray",
                [],
              ),
              @bridge.call(
                @equipment_support.required(v_path, @bridge.text(v_i)),
                "toArray",
                [],
              ),
              @bridge.value(0.012),
            ])
            |> ignore
          }
        }
        let v_pulse : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_board,
              v_color,
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.024),
              @bridge.value(0.021),
            ]),
          ],
        )
        @bridge.put(
          v_pulse,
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
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_kind, @bridge.value("force")),
                      ),
                    ) {
                    @bridge.value(16759149)
                  } else {
                    @bridge.value(7137018)
                  },
                ),
              ]),
            ],
          ),
        )
        |> ignore
        let v_route : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "CurvePath",
          ),
          [],
        )
        {
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_21363 = true
          while true {
            if first_21363 {
              first_21363 = false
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
                    @equipment_support.required(v_path, "length"),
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
                    v_path,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                  @equipment_support.required(v_path, @bridge.text(v_i)),
                ],
              ),
            ])
            |> ignore
          }
        }
        return @bridge.object([
          ("pulse", v_pulse),
          ("route", v_route),
          ("kind", v_kind),
        ])
      }),
    ])
    return @bridge.object([
      ("board", v_board),
      ("force", v_force),
      ("loadPlate", v_load_plate),
      (
        "trace",
        @bridge.value((v_p : @bridge.V, v_contact : @bridge.V) => {
          for item_21535 in @bridge.entries(v_leads) {
            let group_21545 : @bridge.V = item_21535
            let v_pulse : @bridge.V = @equipment_support.required(
              group_21545, "pulse",
            )
            let v_route : @bridge.V = @equipment_support.required(
              group_21545, "route",
            )
            let v_kind : @bridge.V = @equipment_support.required(
              group_21545, "kind",
            )
            @bridge.put(v_pulse, "visible", v_contact) |> ignore
            if @bridge.truth(v_contact) {
              @bridge.call(v_route, "getPoint", [
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value("force"))),
                  ) {
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_p) * @bridge.number(@bridge.value(4)),
                      ),
                    ) %
                    @bridge.number(@bridge.value(1)),
                  )
                } else {
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_p) *
                            @bridge.number(@bridge.value(4)),
                          ),
                        ) %
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  )
                },
                @equipment_support.required(v_pulse, "position"),
              ])
              |> ignore
            }
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_at93000_dock.val = @bridge.value((
    v_root : @bridge.V,
    v_teaching_model : @bridge.V,
    v_shell : @bridge.V,
  ) => {
    let v_mating_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cassettes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_board : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pose : Ref[@bridge.V] = Ref(@bridge.missing)
    v_pose.val = @bridge.value((
      v_lift : @bridge.V,
      v_board_gap : @bridge.V,
      v_card_lift : @bridge.V,
    ) => {
      @bridge.put(
        @equipment_support.required(v_frame.val, "position"),
        "y",
        @bridge.add(v_mating_y.val, v_lift),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_board.val, "position"),
        "y",
        @bridge.add(
          @bridge.add(
            @equipment_support.required(
              @equipment_support.required(v_frame.val, "position"),
              "y",
            ),
            v_height.val,
          ),
          v_board_gap,
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(
            v_cassettes.val,
            @bridge.text(@bridge.value(2)),
          ),
          "position",
        ),
        "y",
        @bridge.add(@bridge.value(0.378), v_card_lift),
      )
      |> ignore
      @bridge.missing
    })
    let v_station : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("AT93000 CTH docking station")],
    )
    @bridge.put(v_station, "visible", @bridge.value(false)) |> ignore
    v_mating_y.val = @bridge.value(0.93)
    let v_width : @bridge.V = @bridge.value(2.08)
    let v_depth : @bridge.V = @bridge.value(1.52)
    v_height.val = @bridge.value(0.64)
    let v_testhead : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_station, @bridge.value("V93000 CTH testhead docking surface")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_testhead,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.24),
      @bridge.value(0.18),
      @bridge.value(1.82),
      @bridge.value(0.48),
      @bridge.value(1.93),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_testhead,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0.63),
      @bridge.value(0),
      @bridge.value(2.55),
      @bridge.value(0.53),
      @bridge.value(1.81),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_testhead,
      @bridge.value("blue"),
      @bridge.value(0),
      @bridge.value(0.56),
      @bridge.value(0.917),
      @bridge.value(2.4),
      @bridge.value(0.24),
      @bridge.value(0.044),
    ])
    |> ignore
    let v_landing : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_testhead,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_mating_y.val) -
            @bridge.number(@bridge.value(0.014)),
          ),
          @bridge.value(0),
          @bridge.add(v_width, @bridge.value(0.12)),
          @bridge.value(0.028),
          @bridge.add(v_depth, @bridge.value(0.09)),
        ]),
      ],
    )
    @bridge.put(v_landing, "name", @bridge.value("AT93000 lower docking datum"))
    |> ignore
    v_frame.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_station, @bridge.value("AT93000 520×380×160 cage")],
    )
    let v_casing : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_frame.val, @bridge.value("AT93000 dimensioned cage enclosure")],
    )
    for
      item_22543 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_22543
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_casing,
        @bridge.value("frame"),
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
          @bridge.number(v_height.val) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0.09),
        v_height.val,
        v_depth,
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_casing,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height.val) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.037)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(0.18)),
        ),
        v_height.val,
        @bridge.value(0.074),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_frame.val,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.91)),
        ),
        @bridge.value(0.368),
        @bridge.value(0),
        @bridge.value(0.1),
        @bridge.value(0.23),
        @bridge.value(1.03),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_frame.val,
        @bridge.value("charcoal"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.925)),
        ),
        @bridge.value(0.425),
        @bridge.value(0),
        @bridge.value(0.049),
        @bridge.value(0.08),
        @bridge.value(0.75),
      ])
      |> ignore
    }
    let v_mounting_shoe : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_frame.val,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.014),
          @bridge.value(0),
          @bridge.value(1.71),
          @bridge.value(0.028),
          @bridge.value(1.3),
        ]),
      ],
    )
    @bridge.put(
      v_mounting_shoe,
      "name",
      @bridge.value("AT93000 cage bottom datum"),
    )
    |> ignore
    let v_sleeve_geometry : @bridge.V = @bridge.invoke(
      @bridge.value(@equipment_shapes.lathe),
      [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([@bridge.value(0.019), @bridge.value(0)]),
            @bridge.list([@bridge.value(0.033), @bridge.value(0)]),
            @bridge.list([@bridge.value(0.033), @bridge.value(0.076)]),
            @bridge.list([@bridge.value(0.019), @bridge.value(0.076)]),
            @bridge.list([@bridge.value(0.019), @bridge.value(0)]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_23083 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_23083, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_23083, "1",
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
        @bridge.value(16),
      ],
    )
    for
      item_23121 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.925))),
          @bridge.value(0.925),
        ]),
      ) {
      let v_x : @bridge.V = item_23121
      for
        item_23151 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.58))),
            @bridge.value(0.58),
          ]),
        ) {
        let v_z : @bridge.V = item_23151
        let v_pin : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_testhead,
            @bridge.value("CTH locating pin"),
            v_x,
            v_mating_y.val,
            v_z,
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_pin,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0),
          @bridge.value(0.031),
          @bridge.value(0.082),
        ])
        |> ignore
        let v_sleeve : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_frame.val,
            @bridge.value("AT93000 locating bore"),
            v_x,
            @bridge.value(0),
            v_z,
          ],
        )
        @bridge.call(v_sleeve, "add", [
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Mesh",
            ),
            [
              v_sleeve_geometry,
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "charcoal",
              ),
            ],
          ),
        ])
        |> ignore
      }
    }
    let v_family : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_frame.val, @bridge.value("AT93000 family board")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_family,
      @bridge.value("board"),
      @bridge.value(0),
      @bridge.value(0.076),
      @bridge.value(0),
      @bridge.value(1.88),
      @bridge.value(0.027),
      @bridge.value(1.29),
    ])
    |> ignore
    for
      item_23525 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0.34),
        ]),
      ) {
      let v_z : @bridge.V = item_23525
      let v_backplane : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_frame.val,
          @bridge.value("AT93000 power, clock and Ethernet backplane"),
          @bridge.value(0),
          @bridge.value(0.304),
          v_z,
        ],
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_backplane,
        @bridge.value("board"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1.64),
        @bridge.value(0.027),
        @bridge.value(0.142),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_backplane,
        @bridge.value("copper"),
        @bridge.value(-@bridge.number(@bridge.value(0.47))),
        @bridge.value(0.022),
        @bridge.value(0),
        @bridge.value(0.43),
        @bridge.value(0.009),
        @bridge.value(0.047),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_backplane,
        @bridge.value("copper"),
        @bridge.value(0.47),
        @bridge.value(0.022),
        @bridge.value(0),
        @bridge.value(0.43),
        @bridge.value(0.009),
        @bridge.value(0.047),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_backplane,
        @bridge.value("steelDark"),
        @bridge.value(0.753),
        @bridge.value(0.043),
        @bridge.value(0),
        @bridge.value(0.078),
        @bridge.value(0.063),
        @bridge.value(0.073),
      ])
      |> ignore
      for
        item_23873 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.71))),
            @bridge.value(-@bridge.number(@bridge.value(0.49))),
            @bridge.value(0.49),
            @bridge.value(0.71),
          ]),
        ) {
        let v_x : @bridge.V = item_23873
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_backplane,
          @bridge.value("charcoal"),
          v_x,
          @bridge.value(0.043),
          @bridge.value(0),
          @bridge.value(0.085),
          @bridge.value(0.036),
          @bridge.value(0.061),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_backplane,
          @bridge.value("gold"),
          v_x,
          @bridge.value(0.063),
          @bridge.value(0),
          @bridge.value(0.068),
          @bridge.value(0.011),
          @bridge.value(0.038),
        ])
        |> ignore
      }
    }
    let v_cassette_offsets : @bridge.V = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(-@bridge.number(@bridge.value(0.49))),
      @bridge.value(0.49),
      @bridge.value(0.71),
    ])
    v_cassettes.val = @bridge.call(v_cassette_offsets, "map", [
      @bridge.value((v_x : @bridge.V, v_index : @bridge.V) => {
        let v_cassette : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_frame.val,
            @bridge.add(
              @bridge.value("AT93000 cassette "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
            v_x,
            @bridge.value(0.378),
            @bridge.value(0),
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_cassette,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(0.097),
          @bridge.value(0),
          @bridge.value(0.155),
          @bridge.value(0.267),
          @bridge.value(0.54),
        ])
        |> ignore
        for
          item_24266 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.315))),
              @bridge.value(0.315),
            ]),
          ) {
          let v_z : @bridge.V = item_24266
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_cassette,
            @bridge.value("gold"),
            @bridge.value(0),
            @bridge.value(0.009),
            v_z,
            @bridge.value(0.088),
            @bridge.value(0.029),
            @bridge.value(0.076),
          ])
          |> ignore
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_cassette,
          @bridge.value("board"),
          @bridge.value(0.08),
          @bridge.value(0.093),
          @bridge.value(0),
          @bridge.value(0.025),
          @bridge.value(0.21),
          @bridge.value(0.479),
        ])
        |> ignore
        for
          item_24404 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              @bridge.value(0),
              @bridge.value(0.16),
            ]),
          ) {
          let v_z : @bridge.V = item_24404
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_cassette,
            @bridge.value("charcoal"),
            @bridge.value(0.096),
            @bridge.value(0.091),
            v_z,
            @bridge.value(0.02),
            @bridge.value(0.091),
            @bridge.value(0.075),
          ])
          |> ignore
        }
        return v_cassette
      }),
    ])
    let v_pitch : @bridge.V = @bridge.value(0.206)
    for
      item_24538 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_24538
      let v_pockets : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_frame.val,
          @bridge.value("AT93000 eight pogo segment cavities"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.521)),
          ),
        ],
      )
      {
        let mut v_row : @bridge.V = @bridge.value(0)
        let mut first_24655 = true
        while true {
          if first_24655 {
            first_24655 = false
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
              @bridge.value(@bridge.compare(v_row, @bridge.value(8), "<=")),
            ) {
            break
          }
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_pockets,
            @bridge.value("charcoal"),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_row) - @bridge.number(@bridge.value(4)),
                ),
              ) *
              @bridge.number(v_pitch),
            ),
            @bridge.value(0.52),
            @bridge.value(0),
            @bridge.value(0.034),
            @bridge.value(0.24),
            @bridge.value(0.272),
          ])
          |> ignore
        }
      }
      for
        item_24764 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.124))),
            @bridge.value(0.124),
          ]),
        ) {
        let v_z : @bridge.V = item_24764
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_pockets,
          @bridge.value("charcoal"),
          @bridge.value(0),
          @bridge.value(0.52),
          v_z,
          @bridge.value(
            @bridge.number(@bridge.value(8)) * @bridge.number(v_pitch),
          ),
          @bridge.value(0.24),
          @bridge.value(0.024),
        ])
        |> ignore
      }
    }
    let v_pogo_x : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.5)))) *
      @bridge.number(v_pitch),
    )
    let v_pogo_z : @bridge.V = @bridge.value(0.521)
    let v_pogo : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_frame.val,
        @bridge.value("E8028-PSD populated pogo segment"),
        v_pogo_x,
        @bridge.value(0.371),
        v_pogo_z,
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_pogo,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.117),
      @bridge.value(0),
      @bridge.value(0.158),
      @bridge.value(0.237),
      @bridge.value(0.198),
    ])
    |> ignore
    for
      item_25019 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.043))),
          @bridge.value(0),
          @bridge.value(0.043),
        ]),
      ) {
      let v_x : @bridge.V = item_25019
      for
        item_25050 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.055))),
            @bridge.value(0),
            @bridge.value(0.055),
          ]),
        ) {
        let v_z : @bridge.V = item_25050
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_pogo,
          @bridge.value("gold"),
          v_x,
          @bridge.value(0.2395),
          v_z,
          @bridge.value(0.015),
          @bridge.value(0.031),
        ])
        |> ignore
      }
    }
    let v_path : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_frame.val, @bridge.value("AT93000 utility inputs")],
    )
    for
      item_25183 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value("blue"),
            @bridge.value("copper"),
            @bridge.value("green"),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_25193 : @bridge.V = item_25183
      let v_index : @bridge.V = @equipment_support.required(group_25193, "0")
      let v_material : @bridge.V = @equipment_support.required(group_25193, "1")
      let v_z : @bridge.V = @bridge.add(
        @bridge.value(-@bridge.number(@bridge.value(0.19))),
        @bridge.value(
          @bridge.number(v_index) * @bridge.number(@bridge.value(0.19)),
        ),
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_path,
        @bridge.value("charcoal"),
        @bridge.value(
          @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.19),
        v_z,
        @bridge.value(0.025),
        @bridge.value(0.077),
        @bridge.value(0.08),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_path,
        v_material,
        @bridge.list([
          @bridge.value(
            @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(0.19),
          v_z,
        ]),
        @bridge.list([
          @bridge.add(
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0.135),
          ),
          @bridge.value(0.19),
          v_z,
        ]),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    v_board.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_station, @bridge.value("AT93000 removable DUT loadboard")],
    )
    let v_board_face : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_board.val,
          @bridge.value("board"),
          @bridge.value(0),
          @bridge.value(0.023),
          @bridge.value(0),
          @bridge.value(1.91),
          @bridge.value(0.046),
          @bridge.value(1.35),
        ]),
      ],
    )
    @bridge.put(
      v_board_face,
      "name",
      @bridge.value("AT93000 loadboard bottom datum"),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_board.val,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0.104),
      @bridge.value(0),
      @bridge.value(0.291),
      @bridge.value(0.121),
      @bridge.value(0.26),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_board.val,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0.172),
      @bridge.value(0),
      @bridge.value(0.209),
      @bridge.value(0.015),
      @bridge.value(0.198),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_board.val,
      @bridge.value("gold"),
      v_pogo_x,
      @bridge.value(-@bridge.number(@bridge.value(0.007))),
      v_pogo_z,
      @bridge.value(0.13),
      @bridge.value(0.014),
      @bridge.value(0.147),
    ])
    |> ignore
    for
      item_25756 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_25756
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_board.val,
        @bridge.value("gold"),
        @bridge.value(0),
        @bridge.value(0.049),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.56)),
        ),
        @bridge.value(1.41),
        @bridge.value(0.007),
        @bridge.value(0.029),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_board.val,
        @bridge.value("copper"),
        @bridge.list([v_pogo_x, @bridge.value(0.052), v_pogo_z]),
        @bridge.list([
          @bridge.value(0.18),
          @bridge.value(0.052),
          @bridge.value(0.14),
        ]),
        @bridge.value(0.012),
      ])
      |> ignore
    }
    return @bridge.invoke(@equipment_support.required(bindings, "part"), [
      @bridge.value("AT93000 测试头对接"),
      @bridge.value(
        "CTH 测试头托住四卡匣框，底部 Family Board 连到已装弹针段。框体沿定位销坐实，再让卡匣和上方 DUT 负载板落座。",
      ),
      @bridge.list([@bridge.value(0), @bridge.value(1.39), @bridge.value(0)]),
      @bridge.value((
        v_t : @bridge.V,
        _v__running : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        @bridge.put(
          v_station,
          "visible",
          @bridge.and_then(v_selected, () => {
            @bridge.value(
              !@bridge.truth(@equipment_support.required(v_shell, "visible")),
            )
          }),
        )
        |> ignore
        @bridge.put(
          v_teaching_model,
          "visible",
          @bridge.value(
            !@bridge.truth(@equipment_support.required(v_station, "visible")),
          ),
        )
        |> ignore
        @bridge.invoke(v_pose.val, [
          @bridge.value(
            @bridge.number(@bridge.value(0.68)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.67)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.31)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.value((v_p : @bridge.V) => {
        @bridge.invoke(v_pose.val, [
          @bridge.value(
            @bridge.number(@bridge.value(0.68)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.1), @bridge.value(0.37)],
                  ),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.67)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.66), @bridge.value(0.92)],
                  ),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.31)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.41), @bridge.value(0.62)],
                  ),
                ),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(1.55),
        @bridge.value(2.72),
        @bridge.value(4.46),
      ]),
    ])
  })
  v_test_cell.val = @bridge.value((v_root : @bridge.V, v_shell : @bridge.V) => {
    let v_trays : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_input_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_input_z : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tray_chip_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_socket_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_contact_chip_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_packages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_plungers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_springs : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_corrected_response : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_measured_bin : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lid : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_indicator : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_press_socket : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_reset_packages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place_infeed_packages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_record_result : Ref[@bridge.V] = Ref(@bridge.missing)
    v_press_socket.val = @bridge.value((
      v_approach : @bridge.V,
      v_compression : @bridge.V,
    ) => {
      let v_gap : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.add(v_socket_y.val, @bridge.value(0.44))) -
            @bridge.number(@bridge.value(0.065)),
          ),
        ) -
        @bridge.number(@bridge.add(v_contact_chip_y.val, @bridge.value(0.028))),
      )
      @bridge.put(
        @equipment_support.required(v_lid.val, "position"),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.44)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_gap) * @bridge.number(v_approach),
                ),
              ),
            ),
          ) -
          @bridge.number(v_compression),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_plungers.val, "position"),
        "y",
        @bridge.value(-@bridge.number(v_compression)),
      )
      |> ignore
      for item_32973 in @bridge.entries(v_springs.val) {
        let v_spring : @bridge.V = item_32973
        @bridge.put(
          @equipment_support.required(v_spring, "scale"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_compression) /
                @bridge.number(@bridge.value(0.098)),
              ),
            ),
          ),
        )
        |> ignore
      }
      @bridge.put(
        v_indicator.val,
        "material",
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_compression, @bridge.value(0.03), ">"),
            ),
          ) {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "green",
          )
        } else {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "amber",
          )
        },
      )
      |> ignore
      @bridge.missing
    })
    v_reset_packages.val = @bridge.value(() => {
      @bridge.call(v_packages.val, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_33181 : @bridge.V = arg_0
          let v_specimen : @bridge.V = @equipment_support.required(
            group_33181, "specimen",
          )
          let v_result : @bridge.V = @equipment_support.required(
            group_33181, "result",
          )
          @bridge.call(
            @equipment_support.required(v_specimen, "position"),
            "set",
            [
              v_input_x.val,
              v_tray_chip_y.val,
              @bridge.add(
                v_input_z.val,
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.22)),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_specimen, "rotation"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_specimen, "userData"),
            "testResult",
            @bridge.null_value,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_specimen, "userData"),
            "appliedReferenceGain",
            @bridge.null_value,
          )
          |> ignore
          @bridge.put(v_result, "visible", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
    v_place_infeed_packages.val = @bridge.value(() => {
      let group_33481 : @bridge.V = @equipment_support.required(
        @equipment_support.required(v_trays.val, @bridge.text(@bridge.value(0))),
        "position",
      )
      let v_y : @bridge.V = @equipment_support.required(group_33481, "y")
      let v_z : @bridge.V = @equipment_support.required(group_33481, "z")
      @bridge.call(v_packages.val, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_33530 : @bridge.V = arg_0
          let v_specimen : @bridge.V = @equipment_support.required(
            group_33530, "specimen",
          )
          @bridge.call(
            @equipment_support.required(v_specimen, "position"),
            "set",
            [
              v_input_x.val,
              @bridge.value(
                @bridge.number(@bridge.add(v_tray_chip_y.val, v_y)) -
                @bridge.number(@bridge.value(0.96)),
              ),
              @bridge.add(
                v_z,
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.22)),
                ),
              ),
            ],
          )
        }),
      ])
      |> ignore
      @bridge.missing
    })
    v_record_result.val = @bridge.value((v_sample : @bridge.V) => {
      let v_bin : @bridge.V = @bridge.invoke(v_measured_bin.val, [v_sample])
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_sample, "specimen"),
          "userData",
        ),
        "appliedReferenceGain",
        @equipment_support.required(
          @bridge.invoke(v_corrected_response.val, [v_sample]),
          "gain",
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(
          @equipment_support.required(v_sample, "specimen"),
          "userData",
        ),
        "testResult",
        if @bridge.truth(@bridge.value(@bridge.equal(v_bin, @bridge.value(1)))) {
          @bridge.value("pass")
        } else {
          @bridge.value("review")
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_sample, "result"),
        "material",
        if @bridge.truth(@bridge.value(@bridge.equal(v_bin, @bridge.value(1)))) {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "green",
          )
        } else {
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "amber",
          )
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_sample, "result"),
        "visible",
        @bridge.value(true),
      )
      |> ignore
      return @equipment_support.required(v_trays.val, @bridge.text(v_bin))
    })
    let v_rack_x : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(2.59)),
    )
    let v_handler_x : @bridge.V = @bridge.value(1.02)
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_root,
      v_rack_x,
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(1.89),
      @bridge.value(3.3),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_root,
      v_handler_x,
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(4.6),
      @bridge.value(3.65),
    ])
    |> ignore
    @bridge.invoke(v_m4871_cover.val, [v_shell, v_handler_x]) |> ignore
    @bridge.invoke(v_tester_cover.val, [v_shell, v_rack_x]) |> ignore
    v_trays.val = @bridge.list([])
    for
      item_26745 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(0),
            @bridge.value("上料盘"),
            @bridge.value("blue"),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("合格盘"),
            @bridge.value("green"),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("复核盘"),
            @bridge.value("red"),
          ]),
        ]),
      ) {
      let group_26756 : @bridge.V = item_26745
      let v_i : @bridge.V = @equipment_support.required(group_26756, "0")
      let v_name : @bridge.V = @equipment_support.required(group_26756, "1")
      let v_color : @bridge.V = @equipment_support.required(group_26756, "2")
      let v_x : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(v_handler_x) - @bridge.number(@bridge.value(1.17)),
        ),
        @bridge.value(@bridge.number(v_i) * @bridge.number(@bridge.value(1.17))),
      )
      let v_lift : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [v_root, v_name, v_x, @bridge.value(0.96), @bridge.value(0.96)],
      )
      if @bridge.truth(v_i) {
        @bridge.invoke(@equipment_support.required(bindings, "motor"), [
          v_root,
          v_x,
          @bridge.value(0.69),
          @bridge.value(1.06),
          @bridge.value(0.14),
          @bridge.value(0.34),
          @bridge.value("y"),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_lift,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0),
          @bridge.value(0.97),
          @bridge.value(0.13),
          @bridge.value(0.84),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_lift,
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.87),
        @bridge.value(0.11),
        @bridge.value(0.74),
      ])
      |> ignore
      {
        let mut v_col : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(1)),
        )
        let mut first_27114 = true
        while true {
          if first_27114 {
            first_27114 = false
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
              @bridge.value(@bridge.compare(v_col, @bridge.value(1), "<=")),
            ) {
            break
          }
          let mut v_row : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(1)),
          )
          let mut first_27158 = true
          while true {
            if first_27158 {
              first_27158 = false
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
                @bridge.value(@bridge.compare(v_row, @bridge.value(1), "<=")),
              ) {
              break
            }
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_lift,
              @bridge.value("steelDark"),
              @bridge.value(
                @bridge.number(v_col) * @bridge.number(@bridge.value(0.255)),
              ),
              @bridge.value(0.064),
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.22)),
              ),
              @bridge.value(0.17),
              @bridge.value(0.025),
              @bridge.value(0.15),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                  () => {
                    @bridge.alternative(
                      @bridge.value(!@bridge.equal(v_col, @bridge.value(0))),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            v_row,
                            @bridge.value(-@bridge.number(@bridge.value(1))),
                          ),
                        )
                      },
                    )
                  },
                ),
              ) {
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_lift,
                @bridge.value("charcoal"),
                @bridge.value(
                  @bridge.number(v_col) * @bridge.number(@bridge.value(0.255)),
                ),
                @bridge.value(0.1),
                @bridge.value(
                  @bridge.number(v_row) * @bridge.number(@bridge.value(0.22)),
                ),
                @bridge.value(0.12),
                @bridge.value(0.047),
                @bridge.value(0.12),
              ])
              |> ignore
            }
          }
        }
      }
      @bridge.call(v_trays.val, "push", [v_lift]) |> ignore
    }
    v_input_x.val = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(v_trays.val, @bridge.text(@bridge.value(0))),
        "position",
      ),
      "x",
    )
    v_input_z.val = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(v_trays.val, @bridge.text(@bridge.value(0))),
        "position",
      ),
      "z",
    )
    let v_singulate : @bridge.V = @bridge.invoke(v_tray_singulator.val, [
      v_root,
      @equipment_support.required(v_trays.val, @bridge.text(@bridge.value(0))),
    ])
    let v_socket_x : @bridge.V = @bridge.add(v_handler_x, @bridge.value(0.14))
    let v_socket_z : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.66)),
    )
    v_tray_chip_y.val = @bridge.value(1.091)
    v_socket_y.val = @bridge.value(1.18)
    let v_probe_tip_y : @bridge.V = @bridge.value(0.239)
    let v_ball_bottom : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.054)),
    )
    v_contact_chip_y.val = @bridge.value(
      @bridge.number(@bridge.add(v_socket_y.val, v_probe_tip_y)) -
      @bridge.number(v_ball_bottom),
    )
    let v_airborne_chip_y : @bridge.V = @bridge.value(1.576)
    let v_pitch : @bridge.V = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.value(0.063))),
      @bridge.value(-@bridge.number(@bridge.value(0.021))),
      @bridge.value(0.021),
      @bridge.value(0.063),
    ])
    let v_ball_geometry : @bridge.V = @equipment_shapes.sphere(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "SphereGeometry",
      ),
      [@bridge.value(0.012), @bridge.value(12), @bridge.value(8)],
    )
    v_packages.val = @bridge.call(
      @bridge.list([@bridge.value(0), @bridge.value(0.22)]),
      "map",
      [
        @bridge.value((v_offset : @bridge.V, v_index : @bridge.V) => {
          let v_specimen : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_root,
              @bridge.add(
                @bridge.value("Tracked BGA "),
                @bridge.add(v_index, @bridge.value(1)),
              ),
              v_input_x.val,
              v_tray_chip_y.val,
              @bridge.add(v_input_z.val, v_offset),
            ],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_specimen,
            @bridge.value("charcoal"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.168),
            @bridge.value(0.056),
            @bridge.value(0.168),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_specimen,
            @bridge.value("board"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.029))),
            @bridge.value(0),
            @bridge.value(0.168),
            @bridge.value(0.013),
            @bridge.value(0.168),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_specimen,
            @bridge.value("white"),
            @bridge.value(-@bridge.number(@bridge.value(0.052))),
            @bridge.value(0.029),
            @bridge.value(0.052),
            @bridge.value(0.025),
            @bridge.value(0.005),
            @bridge.value(0.025),
          ])
          |> ignore
          let v_balls : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "InstancedMesh",
            ),
            [
              v_ball_geometry,
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "steel",
              ),
              @bridge.value(16),
            ],
          )
          @bridge.put(v_balls, "name", @bridge.value("BGA solder ball array"))
          |> ignore
          let v_pose : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Matrix4",
            ),
            [],
          )
          let mut v_ball : @bridge.V = @bridge.value(0)
          for item_28412 in @bridge.entries(v_pitch) {
            let v_x : @bridge.V = item_28412
            for item_28435 in @bridge.entries(v_pitch) {
              let v_z : @bridge.V = item_28435
              @bridge.call(v_balls, "setMatrixAt", [
                {
                  let prior = v_ball
                  ({
                    v_ball = @bridge.add(v_ball, @bridge.value(1))
                    v_ball
                  })
                  |> ignore
                  prior
                },
                @bridge.call(v_pose, "makeTranslation", [
                  v_x,
                  @bridge.value(-@bridge.number(@bridge.value(0.042))),
                  v_z,
                ]),
              ])
              |> ignore
            }
          }
          @bridge.call(v_specimen, "add", [v_balls]) |> ignore
          let v_result : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_specimen,
                @bridge.value("green"),
                @bridge.value(0.047),
                @bridge.value(0.03),
                @bridge.value(0.046),
                @bridge.value(0.064),
                @bridge.value(0.006),
                @bridge.value(0.061),
              ]),
            ],
          )
          @bridge.put(
            v_result,
            "name",
            @bridge.add(
              @bridge.value("FT-12 package test result "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_specimen, "userData"),
            "simulatedReturn",
            @equipment_support.required(
              @bridge.list([@bridge.value(0.86), @bridge.value(0.19)]),
              @bridge.text(v_index),
            ),
          )
          |> ignore
          let v_standard : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_specimen,
              @bridge.add(
                @bridge.value("FT-12 reference resistor "),
                @bridge.add(v_index, @bridge.value(1)),
              ),
              @bridge.value(0),
              @bridge.value(0.032),
              @bridge.value(-@bridge.number(@bridge.value(0.028))),
            ],
          )
          @bridge.put(
            @equipment_support.required(v_standard, "userData"),
            "ohms",
            @equipment_support.required(
              @bridge.list([@bridge.value(10), @bridge.value(47)]),
              @bridge.text(v_index),
            ),
          )
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_standard,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
              ) {
              @bridge.value("copper")
            } else {
              @bridge.value("purple")
            },
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.061),
            @bridge.value(0.013),
            @bridge.value(0.024),
          ])
          |> ignore
          for
            item_29015 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.031))),
                @bridge.value(0.031),
              ]),
            ) {
            let v_x : @bridge.V = item_29015
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_standard,
              @bridge.value("steel"),
              v_x,
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.008),
              @bridge.value(0.014),
              @bridge.value(0.025),
            ])
            |> ignore
          }
          return @bridge.object([("specimen", v_specimen), ("result", v_result)])
        }),
      ],
    )
    let v_socket : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("温控插座"),
        v_socket_x,
        v_socket_y.val,
        v_socket_z,
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_root,
      @bridge.value("blue"),
      v_socket_x,
      @bridge.value(0.77),
      v_socket_z,
      @bridge.value(1.12),
      @bridge.value(0.48),
      @bridge.value(0.89),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_socket,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.13))),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.17),
      @bridge.value(0.77),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_socket,
      @bridge.value("board"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.025))),
      @bridge.value(0),
      @bridge.value(0.78),
      @bridge.value(0.082),
      @bridge.value(0.62),
    ])
    |> ignore
    let v_guide_frame : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_socket, @bridge.value("Sectioned socket guide")],
    )
    for
      item_29424 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.218))),
          @bridge.value(0.218),
        ]),
      ) {
      let v_x : @bridge.V = item_29424
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_guide_frame,
        @bridge.value("charcoal"),
        v_x,
        @bridge.value(0.104),
        @bridge.value(0),
        @bridge.value(0.088),
        @bridge.value(0.177),
        @bridge.value(0.42),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_guide_frame,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0.104),
      @bridge.value(-@bridge.number(@bridge.value(0.174))),
      @bridge.value(0.36),
      @bridge.value(0.177),
      @bridge.value(0.075),
    ])
    |> ignore
    for
      item_29568 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.175))),
          @bridge.value(0.175),
        ]),
      ) {
      let v_x : @bridge.V = item_29568
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_guide_frame,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.199),
        @bridge.value(-@bridge.number(@bridge.value(0.137))),
        @bridge.value(0.052),
        @bridge.value(0.024),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_guide_frame,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.199),
        @bridge.value(0.137),
        @bridge.value(0.052),
        @bridge.value(0.024),
      ])
      |> ignore
    }
    v_plungers.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_socket, @bridge.value("BGA upper plungers")],
    )
    v_springs.val = @bridge.list([])
    let v_helix : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(33))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_fraction : @bridge.V = @bridge.value(
              @bridge.number(v_i) / @bridge.number(@bridge.value(32)),
            )
            let v_angle : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_fraction) * @bridge.number(@bridge.value(8)),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            )
            return @bridge.invoke(
              @equipment_support.required(bindings, "point"),
              [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                  ) *
                  @bridge.number(@bridge.value(0.013)),
                ),
                @bridge.value(
                  @bridge.number(v_fraction) *
                  @bridge.number(@bridge.value(0.098)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ) *
                  @bridge.number(@bridge.value(0.013)),
                ),
              ],
            )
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
        v_helix,
        @bridge.value(32),
        @bridge.value(0.0032),
        @bridge.value(5),
        @bridge.value(false),
      ],
    )
    let v_kelvin_channels : @bridge.V = @bridge.list([])
    for item_30112 in @bridge.entries(v_pitch) {
      let v_x : @bridge.V = item_30112
      for item_30135 in @bridge.entries(v_pitch) {
        let v_z : @bridge.V = item_30135
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_socket,
          @bridge.value("gold"),
          v_x,
          @bridge.value(0.02),
          v_z,
          @bridge.value(0.029),
          @bridge.value(0.008),
          @bridge.value(0.029),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_socket,
          @bridge.value("steelDark"),
          v_x,
          @bridge.value(0.047),
          v_z,
          @bridge.value(0.025),
          @bridge.value(0.05),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_z,
                @bridge.call(v_pitch, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ),
            ),
          ) {
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_socket,
            @bridge.value("steelDark"),
            v_x,
            @bridge.value(0.124),
            v_z,
            @bridge.value(0.027),
            @bridge.value(0.105),
          ])
          |> ignore
        } else {
          let v_spring : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Mesh",
                ),
                [
                  v_spring_geometry,
                  @equipment_support.required(
                    @equipment_support.required(bindings, "materials"),
                    "copper",
                  ),
                ],
              ),
            ],
          )
          @bridge.put(v_spring, "name", @bridge.value("BGA witness spring"))
          |> ignore
          @bridge.call(
            @equipment_support.required(v_spring, "position"),
            "set",
            [v_x, @bridge.value(0.075), v_z],
          )
          |> ignore
          @bridge.call(v_springs.val, "push", [v_spring]) |> ignore
          @bridge.call(v_socket, "add", [v_spring]) |> ignore
        }
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_plungers.val,
          @bridge.value("gold"),
          v_x,
          @bridge.value(0.185),
          v_z,
          @bridge.value(0.019),
          @bridge.value(0.096),
        ])
        |> ignore
        let v_tip : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "drum"),
          [
            v_plungers.val,
            @bridge.value("gold"),
            v_x,
            @bridge.value(0.234),
            v_z,
            @bridge.value(0.023),
            @bridge.value(0.01),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.global("Math"), "abs", [v_x]),
                  @bridge.call(v_pitch, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.global("Math"), "abs", [v_z]),
                    @bridge.call(v_pitch, "at", [
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ]),
                  ),
                )
              },
            ),
          ) {
          let v_index : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.call(v_pitch, "indexOf", [v_x])) *
              @bridge.number(@equipment_support.required(v_pitch, "length")),
            ),
            @bridge.call(v_pitch, "indexOf", [v_z]),
          )
          @bridge.put(
            @bridge.invoke(@equipment_support.required(bindings, "moving"), [
              v_tip,
            ]),
            "name",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(15))),
              ) {
              @bridge.value("FT-12 reference pogo tip")
            } else {
              @bridge.add(@bridge.value("FT-12 Kelvin pogo "), v_index)
            },
          )
          |> ignore
          @bridge.call(v_kelvin_channels, "push", [
            @bridge.object([
              ("tip", v_tip),
              (
                "kind",
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                      () => {
                        @bridge.value(@bridge.equal(v_index, @bridge.value(15)))
                      },
                    ),
                  ) {
                  @bridge.value("force")
                } else {
                  @bridge.value("sense")
                },
              ),
            ]),
          ])
          |> ignore
        }
      }
    }
    let v_kelvin : @bridge.V = @bridge.invoke(v_kelvin_fixture.val, [
      v_socket, v_kelvin_channels,
    ])
    v_corrected_response.val = @bridge.value((arg_0 : @bridge.V) => {
      let group_31052 : @bridge.V = arg_0
      let v_specimen : @bridge.V = @equipment_support.required(
        group_31052, "specimen",
      )
      let v_gain : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_amplifier : @bridge.V = @bridge.call(
        @equipment_support.required(v_kelvin, "board"),
        "getObjectByName",
        [@bridge.value("FT-12 Kelvin sense amplifier")],
      )
      let v_reference : @bridge.V = @bridge.call(
        @equipment_support.required(
          @equipment_support.required(
            v_packages.val,
            @bridge.text(@bridge.value(1)),
          ),
          "specimen",
        ),
        "getObjectByName",
        [@bridge.value("FT-12 reference resistor 2")],
      )
      v_gain.val = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_reference, "userData"),
                "ohms",
              ),
            ) *
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_amplifier, "userData"),
                "gain",
              ),
            ),
          ),
        ) /
        @bridge.number(@bridge.value(47)),
      )
      return @bridge.object([
        ("gain", v_gain.val),
        (
          "value",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_specimen, "userData"),
                    "simulatedReturn",
                  ),
                ) *
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_amplifier, "userData"),
                    "gain",
                  ),
                ),
              ),
            ) /
            @bridge.number(v_gain.val),
          ),
        ),
      ])
    })
    v_measured_bin.val = @bridge.value((v_sample : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @equipment_support.required(
                @bridge.invoke(v_corrected_response.val, [v_sample]),
                "value",
              ),
              @bridge.value(0.6),
              ">=",
            ),
          ),
        ) {
        @bridge.value(1)
      } else {
        @bridge.value(2)
      }
    })
    v_lid.val = @bridge.invoke(@equipment_support.required(bindings, "group"), [
      v_socket,
      @bridge.value("压接头"),
      @bridge.value(0),
      @bridge.value(0.44),
      @bridge.value(0),
    ])
    let v_thermal : @bridge.V = @bridge.invoke(v_thermal_pusher.val, [v_lid.val])
    v_indicator.val = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_socket,
          @bridge.value("amber"),
          @bridge.value(0.37),
          @bridge.value(0.17),
          @bridge.value(0.26),
          @bridge.value(0.12),
          @bridge.value(0.1),
          @bridge.value(0.08),
        ]),
      ],
    )
    let v_rack : @bridge.V = @bridge.invoke(v_instrument_rack.val, [
      v_root,
      v_rack_x,
      v_socket,
      @bridge.call(v_pitch, "at", [
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
      @bridge.value(
        @bridge.number(v_probe_tip_y) - @bridge.number(@bridge.value(0.035)),
      ),
    ])
    for
      item_31719 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_31719
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_root,
        @bridge.value("frame"),
        @bridge.add(
          v_handler_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.85)),
          ),
        ),
        @bridge.value(1.47),
        @bridge.value(-@bridge.number(@bridge.value(0.83))),
        @bridge.value(0.19),
        @bridge.value(1.87),
        @bridge.value(0.25),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_root,
        @bridge.value("frame"),
        @bridge.add(
          v_handler_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.85)),
          ),
        ),
        @bridge.value(1.47),
        @bridge.value(1.38),
        @bridge.value(0.19),
        @bridge.value(1.87),
        @bridge.value(0.25),
      ])
      |> ignore
    }
    let v_gantry_rails : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("Handler gantry rails")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
      v_gantry_rails,
      v_handler_x,
      @bridge.value(2.36),
      @bridge.value(0.24),
      @bridge.value(2.21),
      @bridge.value(3.95),
      @bridge.value("x"),
    ])
    |> ignore
    let v_bridge : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("XY 取放桥"),
        v_input_x.val,
        @bridge.value(2.31),
        @bridge.value(0.21),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
      v_bridge,
      @bridge.value(0),
      @bridge.value(0.015),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(2.48),
    ])
    |> ignore
    for
      item_32134 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.1))),
          @bridge.value(1.1),
        ]),
      ) {
      let v_z : @bridge.V = item_32134
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_bridge,
        @bridge.value("steelDark"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.017))),
        v_z,
        @bridge.value(0.5),
        @bridge.value(0.19),
        @bridge.value(0.32),
      ])
      |> ignore
    }
    let v_head : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_bridge,
        @bridge.value("取放滑块"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.21))),
        @bridge.value(
          @bridge.number(v_input_z.val) - @bridge.number(@bridge.value(0.21)),
        ),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_head,
      @bridge.value("purple"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(0.27),
      @bridge.value(0.41),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "motor"), [
      v_head,
      @bridge.value(0.18),
      @bridge.value(0.1),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.24),
      @bridge.value("y"),
    ])
    |> ignore
    let v_pickup : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_head,
        @bridge.value("Z 轴"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.19))),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_pickup,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0),
      @bridge.value(0.095),
      @bridge.value(0.28),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_pickup,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.26))),
      @bridge.value(0),
      @bridge.value(0.155),
      @bridge.value(0.091),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_pickup,
      @bridge.value("cyan"),
      @bridge.value(-@bridge.number(@bridge.value(0.12))),
      @bridge.value(-@bridge.number(@bridge.value(0.02))),
      @bridge.value(0),
      @bridge.value(0.062),
      @bridge.value(0.14),
      @bridge.value(0.13),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_32589 = true
      while true {
        if first_32589 {
          first_32589 = false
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
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_head,
          @bridge.value("frame"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.13))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.04)),
            ),
          ),
          @bridge.value(0.149),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0.028),
          @bridge.value(0.05),
          @bridge.value(0.09),
        ])
        |> ignore
      }
    }
    let v_vision : @bridge.V = @bridge.invoke(v_alignment_camera.val, [
      v_root,
      @bridge.value(
        @bridge.number(v_handler_x) - @bridge.number(@bridge.value(0.42)),
      ),
      @bridge.add(v_socket_z, @bridge.value(0.19)),
      @bridge.call(v_pitch, "at", [
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
    ])
    return @bridge.list([
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("料盘堆栈与逐盘上料"),
        @bridge.value(
          "升降台先托住整叠。挡爪退出让堆栈降一盘，再伸回托住倒数第二盘。最底一盘降到滚轮上，再送到取料位。",
        ),
        @bridge.list([v_input_x.val, @bridge.value(1.31), @bridge.value(0.45)]),
        @bridge.value((
          v_t : @bridge.V,
          _v__ : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.call(v_trays.val, "forEach", [
            @bridge.value((v_tray : @bridge.V, _v_i : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_tray, "position"),
                "y",
                @bridge.value(0.96),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_tray, "position"),
                "z",
                @bridge.value(0.96),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.invoke(v_singulate, [@bridge.value(0), v_t, v_selected])
          |> ignore
          @bridge.invoke(v_place_infeed_packages.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.invoke(v_singulate, [
            v_p,
            @bridge.value(1),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_bridge, "position"),
            "x",
            @bridge.add(
              v_input_x.val,
              @bridge.value(
                @bridge.number(@bridge.value(0.61)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.invoke(
                        @equipment_support.required(bindings, "ease"),
                        [v_p, @bridge.value(0.94), @bridge.value(1)],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_place_infeed_packages.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.62),
          @bridge.value(0.91),
          @bridge.value(3.31),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("测试结果与分流"),
        @bridge.value(
          "吸头把器件送入插座。演示回测完成后，器件亮起合格或复核标记，再进入对应料盘。",
        ),
        @bridge.list([v_handler_x, @bridge.value(1.77), @bridge.value(0.32)]),
        @bridge.value((v_t : @bridge.V) => {
          @bridge.call(
            @equipment_support.required(v_bridge, "position"),
            "set",
            [
              v_input_x.val,
              @bridge.add(
                @bridge.value(2.31),
                @bridge.value(
                  @bridge.number(@bridge.value(0.59)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
              @bridge.value(0.21),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_head, "position"),
            "z",
            @bridge.value(
              @bridge.number(v_input_z.val) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "z",
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pickup, "position"),
            "y",
            @bridge.value(-@bridge.number(@bridge.value(0.19))),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pickup, "rotation"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          @bridge.invoke(v_reset_packages.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.value((v_phase : @bridge.V) => {
          let v_index : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.5), ">=")),
          ])
          let v_p : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_phase) * @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(v_index),
          )
          let v_sample : @bridge.V = @equipment_support.required(
            v_packages.val,
            @bridge.text(v_index),
          )
          let group_34914 : @bridge.V = v_sample
          let v_specimen : @bridge.V = @equipment_support.required(
            group_34914, "specimen",
          )
          let v_output : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.638), ">=")),
            ) {
            @bridge.invoke(v_record_result.val, [v_sample])
          } else {
            v_socket
          }
          let v_output_z : @bridge.V = @bridge.add(
            @equipment_support.required(
              @equipment_support.required(v_output, "position"),
              "z",
            ),
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(v_index, () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.638), ">="),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.invoke(v_measured_bin.val, [v_sample]),
                        @bridge.invoke(v_measured_bin.val, [
                          @equipment_support.required(
                            v_packages.val,
                            @bridge.text(@bridge.value(0)),
                          ),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.value(0.22)
            } else {
              @bridge.value(0)
            },
          )
          let v_source_z : @bridge.V = @bridge.add(
            v_input_z.val,
            @bridge.value(
              @bridge.number(v_index) * @bridge.number(@bridge.value(0.22)),
            ),
          )
          if @bridge.truth(v_index) {
            let v_first : @bridge.V = @bridge.invoke(v_record_result.val, [
              @equipment_support.required(
                v_packages.val,
                @bridge.text(@bridge.value(0)),
              ),
            ])
            @bridge.call(
              @equipment_support.required(
                @equipment_support.required(
                  @equipment_support.required(
                    v_packages.val,
                    @bridge.text(@bridge.value(0)),
                  ),
                  "specimen",
                ),
                "position",
              ),
              "set",
              [
                @equipment_support.required(
                  @equipment_support.required(v_first, "position"),
                  "x",
                ),
                v_tray_chip_y.val,
                @equipment_support.required(
                  @equipment_support.required(v_first, "position"),
                  "z",
                ),
              ],
            )
            |> ignore
          }
          let v_into_test : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.16), @bridge.value(0.33)],
          )
          let v_to_output : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.84), @bridge.value(0.93)],
          )
          let v_clearance : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.44),
                @bridge.value(0.49),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.72),
                @bridge.value(0.77),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_bridge, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
                  @bridge.invoke(
                    @equipment_support.required(bindings, "lerp"),
                    [v_input_x.val, v_socket_x, v_into_test],
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_output, "position"),
                    "x",
                  ),
                  v_to_output,
                ]),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.46)) *
                  @bridge.number(v_clearance),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_head, "position"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
                  @bridge.invoke(
                    @equipment_support.required(bindings, "lerp"),
                    [v_source_z, v_socket_z, v_into_test],
                  ),
                  v_output_z,
                  v_to_output,
                ]),
              ) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "z",
                ),
              ),
            ),
          )
          |> ignore
          let v_tray_stroke : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(
                          @equipment_support.required(bindings, "ease"),
                          [v_p, @bridge.value(0.01), @bridge.value(0.08)],
                        ),
                      ) -
                      @bridge.number(
                        @bridge.invoke(
                          @equipment_support.required(bindings, "ease"),
                          [v_p, @bridge.value(0.09), @bridge.value(0.16)],
                        ),
                      ),
                    ),
                    @bridge.invoke(
                      @equipment_support.required(bindings, "ease"),
                      [v_p, @bridge.value(0.93), @bridge.value(0.97)],
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.97), @bridge.value(1)],
                  ),
                ),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_airborne_chip_y) -
                @bridge.number(v_tray_chip_y.val),
              ),
            ),
          )
          let v_socket_stroke : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(
                          @equipment_support.required(bindings, "ease"),
                          [v_p, @bridge.value(0.33), @bridge.value(0.41)],
                        ),
                      ) -
                      @bridge.number(
                        @bridge.invoke(
                          @equipment_support.required(bindings, "ease"),
                          [v_p, @bridge.value(0.41), @bridge.value(0.44)],
                        ),
                      ),
                    ),
                    @bridge.invoke(
                      @equipment_support.required(bindings, "ease"),
                      [v_p, @bridge.value(0.77), @bridge.value(0.81)],
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.81), @bridge.value(0.84)],
                  ),
                ),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_airborne_chip_y) -
                @bridge.number(v_contact_chip_y.val),
              ),
            ),
          )
          let v_dip : @bridge.V = @bridge.add(v_tray_stroke, v_socket_stroke)
          @bridge.put(
            @equipment_support.required(v_pickup, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.19))),
              ) -
              @bridge.number(v_dip),
            ),
          )
          |> ignore
          let v_lid_aligned : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.49),
                @bridge.value(0.54),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.69),
                @bridge.value(0.72),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_lid.val, "position"),
            "z",
            @bridge.value(
              @bridge.number(@bridge.value(0.62)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(v_lid_aligned),
                ),
              ),
            ),
          )
          |> ignore
          let v_approach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.54),
                @bridge.value(0.575),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.665),
                @bridge.value(0.69),
              ]),
            ),
          )
          let v_compression : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.035)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.575), @bridge.value(0.605)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.64), @bridge.value(0.665)],
                  ),
                ),
              ),
            ),
          )
          @bridge.invoke(v_press_socket.val, [v_approach, v_compression])
          |> ignore
          @bridge.call(v_thermal, "run", [
            v_p,
            @bridge.value(@bridge.compare(v_compression, @bridge.value(0), ">")),
          ])
          |> ignore
          @bridge.call(v_rack, "test", [
            v_p,
            @bridge.value(
              @bridge.compare(v_compression, @bridge.value(0.034), ">="),
            ),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.08), ">=")),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.41), "<"),
                    )
                  },
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.81), ">="),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_p, @bridge.value(0.97), "<"),
                      )
                    },
                  )
                },
              ),
            ) {
            @bridge.call(
              @equipment_support.required(v_specimen, "position"),
              "set",
              [
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "x",
                ),
                @bridge.value(
                  @bridge.number(v_airborne_chip_y) - @bridge.number(v_dip),
                ),
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_bridge, "position"),
                    "z",
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_head, "position"),
                    "z",
                  ),
                ),
              ],
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.41), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.81), "<"))
                },
              ),
            ) {
            @bridge.call(
              @equipment_support.required(v_specimen, "position"),
              "set",
              [
                v_socket_x,
                @bridge.value(
                  @bridge.number(v_contact_chip_y.val) -
                  @bridge.number(v_compression),
                ),
                v_socket_z,
              ],
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.97), ">=")),
            ) {
            @bridge.call(
              @equipment_support.required(v_specimen, "position"),
              "set",
              [
                @equipment_support.required(
                  @equipment_support.required(v_output, "position"),
                  "x",
                ),
                v_tray_chip_y.val,
                v_output_z,
              ],
            )
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.69),
          @bridge.value(1.09),
          @bridge.value(4.57),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("温控压头与弹簧触针"),
        @bridge.value(
          "压头贴合封装，焊球压缩触针。压头内两路冷却液沿交错槽逆向流过，陶瓷加热片靠近接触面。",
        ),
        @bridge.list([v_socket_x, @bridge.value(1.67), v_socket_z]),
        @bridge.value((v_t : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_socket, "position"),
            "y",
            @bridge.add(
              v_socket_y.val,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ) *
                @bridge.number(@bridge.value(0.39)),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_lid.val, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.add(
                @bridge.value(0.44),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.39)),
                ),
              ),
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_plungers.val, "position"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          for item_37163 in @bridge.entries(v_springs.val) {
            let v_spring : @bridge.V = item_37163
            @bridge.put(
              @equipment_support.required(v_spring, "scale"),
              "y",
              @bridge.value(1),
            )
            |> ignore
          }
          @bridge.call(v_thermal, "mount", [v_t]) |> ignore
          @bridge.put(
            v_indicator.val,
            "material",
            @equipment_support.required(
              @equipment_support.required(bindings, "materials"),
              "amber",
            ),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_approach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.09),
                @bridge.value(0.33),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.76),
                @bridge.value(0.95),
              ]),
            ),
          )
          let v_compression : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.035)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.33), @bridge.value(0.46)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.63), @bridge.value(0.76)],
                  ),
                ),
              ),
            ),
          )
          @bridge.invoke(v_press_socket.val, [v_approach, v_compression])
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(
                  v_packages.val,
                  @bridge.text(@bridge.value(0)),
                ),
                "specimen",
              ),
              "position",
            ),
            "set",
            [
              v_socket_x,
              @bridge.value(
                @bridge.number(v_contact_chip_y.val) -
                @bridge.number(v_compression),
              ),
              v_socket_z,
            ],
          )
          |> ignore
          @bridge.call(v_thermal, "run", [
            v_p,
            @bridge.value(@bridge.compare(v_compression, @bridge.value(0), ">")),
          ])
          |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(1.16),
          @bridge.value(1.61),
          @bridge.value(2.94),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("测试卡与液冷快接"),
        @bridge.value(
          "测试卡沿导轨插入，供回液阀再开启。器件压接后，测试信号经背板和负载板到达焊球。",
        ),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(1.67),
          @bridge.value(-@bridge.number(@bridge.value(0.29))),
        ]),
        @bridge.value((
          v_t : @bridge.V,
          v_running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.call(v_rack, "mount", [v_t, v_running, v_selected]) |> ignore
          @bridge.put(
            v_gantry_rails,
            "visible",
            @bridge.put(
              v_bridge,
              "visible",
              @bridge.value(!@bridge.truth(v_selected)),
            ),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_approach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.38),
                @bridge.value(0.48),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.807),
                @bridge.value(0.859),
              ]),
            ),
          )
          let v_compression : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.035)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.48), @bridge.value(0.55)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.782), @bridge.value(0.808)],
                  ),
                ),
              ),
            ),
          )
          @bridge.invoke(v_press_socket.val, [v_approach, v_compression])
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(
                  v_packages.val,
                  @bridge.text(@bridge.value(0)),
                ),
                "specimen",
              ),
              "position",
            ),
            "set",
            [
              v_socket_x,
              @bridge.value(
                @bridge.number(v_contact_chip_y.val) -
                @bridge.number(v_compression),
              ),
              v_socket_z,
            ],
          )
          |> ignore
          @bridge.call(v_rack, "run", [
            v_p,
            @bridge.value(
              @bridge.compare(v_compression, @bridge.value(0.034), ">="),
            ),
          ])
          |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(1.17),
          @bridge.value(2.76),
          @bridge.value(6.04),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("取放头与仰视标定相机"),
        @bridge.value(
          "校准样件经过向上的照明与镜头。用两处焊球对准靶标，同时修正横向偏移与旋转误差。",
        ),
        @bridge.list([
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_vision, "station"),
              "position",
            ),
            "x",
          ),
          @bridge.value(1.34),
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_vision, "station"),
              "position",
            ),
            "z",
          ),
        ]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_vision, "station"),
              "position",
            ),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.98)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.31)),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_vision, "reticle"),
            "visible",
            @bridge.value(false),
          )
          |> ignore
          if @bridge.truth(v_selected) {
            @bridge.put(
              @equipment_support.required(v_bridge, "position"),
              "x",
              @bridge.add(
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(v_vision, "station"),
                    "position",
                  ),
                  "x",
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.15)) *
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
              @equipment_support.required(v_head, "position"),
              "z",
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(
                      @equipment_support.required(v_vision, "station"),
                      "position",
                    ),
                    "z",
                  ),
                ) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_bridge, "position"),
                    "z",
                  ),
                ),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_arrival : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.19), @bridge.value(0.52)],
          )
          let v_correction : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.55), @bridge.value(0.88)],
          )
          let group_38752 : @bridge.V = v_vision
          let v_station : @bridge.V = @equipment_support.required(
            group_38752, "station",
          )
          let v_reticle : @bridge.V = @equipment_support.required(
            group_38752, "reticle",
          )
          @bridge.put(
            @equipment_support.required(v_bridge, "position"),
            "x",
            @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
              v_input_x.val,
              @bridge.add(
                @equipment_support.required(
                  @equipment_support.required(v_station, "position"),
                  "x",
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.103)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_correction),
                    ),
                  ),
                ),
              ),
              v_arrival,
            ]),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_head, "position"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
                  v_input_z.val,
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_station, "position"),
                      "z",
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.063)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) -
                          @bridge.number(v_correction),
                        ),
                      ),
                    ),
                  ),
                  v_arrival,
                ]),
              ) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "z",
                ),
              ),
            ),
          )
          |> ignore
          let v_lift : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.09), @bridge.value(0.19)],
          )
          let v_reach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.01), @bridge.value(0.09)],
                  ),
                ) -
                @bridge.number(v_lift),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_airborne_chip_y) -
                @bridge.number(v_tray_chip_y.val),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_pickup, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.19))),
              ) -
              @bridge.number(v_reach),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pickup, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.22)) *
                  @bridge.number(v_arrival),
                ),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(v_correction),
                ),
              ),
            ),
          )
          |> ignore
          let group_39194 : @bridge.V = @equipment_support.required(
            v_packages.val,
            @bridge.text(@bridge.value(0)),
          )
          let v_specimen : @bridge.V = @equipment_support.required(
            group_39194, "specimen",
          )
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.09), ">=")),
            ) {
            @bridge.call(
              @equipment_support.required(v_specimen, "position"),
              "set",
              [
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "x",
                ),
                @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
                  v_tray_chip_y.val,
                  v_airborne_chip_y,
                  v_lift,
                ]),
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_bridge, "position"),
                    "z",
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_head, "position"),
                    "z",
                  ),
                ),
              ],
            )
            |> ignore
          }
          @bridge.put(
            @equipment_support.required(v_specimen, "rotation"),
            "y",
            @equipment_support.required(
              @equipment_support.required(v_pickup, "rotation"),
              "y",
            ),
          )
          |> ignore
          @bridge.put(
            v_reticle,
            "visible",
            @bridge.value(@bridge.compare(v_arrival, @bridge.value(0.8), ">")),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.6),
          @bridge.value(1.03),
          @bridge.value(2.96),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("四线参考负载与温控读回"),
        @bridge.value(
          "同一插座逐次压接两颗参考件。四条线路分开输送测试电流和读取电压，热靴内的 RTD 在保温阶段回读温度。",
        ),
        @bridge.list([v_socket_x, @bridge.value(1.59), v_socket_z]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_kelvin, "board"),
            "visible",
            v_selected,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_kelvin, "board"),
              "position",
            ),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.46))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_kelvin, "loadPlate"),
              "position",
            ),
            "y",
            @bridge.value(0.018),
          )
          |> ignore
          @bridge.call(v_kelvin, "trace", [
            @bridge.value(0),
            @bridge.value(false),
          ])
          |> ignore
          if @bridge.truth(v_selected) {
            @bridge.put(
              v_gantry_rails,
              "visible",
              @bridge.put(v_bridge, "visible", @bridge.value(false)),
            )
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_sample_index : @bridge.V = @bridge.invoke(
            @bridge.global("Number"),
            [@bridge.value(@bridge.compare(v_p, @bridge.value(0.5), ">="))],
          )
          let v_phase : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_p),
              ),
            ) -
            @bridge.number(v_sample_index),
          )
          let v_outgoing : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_phase, @bridge.value(0.15), @bridge.value(0.28)],
          )
          let v_returning : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_phase, @bridge.value(0.89), @bridge.value(0.96)],
          )
          let v_travel : @bridge.V = @bridge.value(
            @bridge.number(v_outgoing) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_returning),
              ),
            ),
          )
          let v_first_lift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.074),
                @bridge.value(0.15),
              ]),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0.28), @bridge.value(0.37)],
                  ),
                ),
              ),
            ),
          )
          let v_last_lift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.83),
                @bridge.value(0.89),
              ]),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0.96), @bridge.value(1)],
                  ),
                ),
              ),
            ),
          )
          let v_lift : @bridge.V = @bridge.add(v_first_lift, v_last_lift)
          let v_away : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.37),
                @bridge.value(0.43),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.81),
                @bridge.value(0.84),
              ]),
            ),
          )
          let v_align : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.43),
                @bridge.value(0.49),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.81),
                @bridge.value(0.84),
              ]),
            ),
          )
          let v_approach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.49),
                @bridge.value(0.53),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_phase,
                @bridge.value(0.8),
                @bridge.value(0.81),
              ]),
            ),
          )
          let v_compression : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.035)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0.53), @bridge.value(0.59)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0.78), @bridge.value(0.8)],
                  ),
                ),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_lid.val, "position"),
            "z",
            @bridge.value(
              @bridge.number(@bridge.value(0.62)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_align),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_press_socket.val, [v_approach, v_compression])
          |> ignore
          let group_40596 : @bridge.V = @equipment_support.required(
            v_packages.val,
            @bridge.text(v_sample_index),
          )
          let v_specimen : @bridge.V = @equipment_support.required(
            group_40596, "specimen",
          )
          let v_x : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [v_input_x.val, v_socket_x, v_travel],
          )
          v_z.val = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [
              @bridge.add(
                v_input_z.val,
                @bridge.value(
                  @bridge.number(v_sample_index) *
                  @bridge.number(@bridge.value(0.22)),
                ),
              ),
              v_socket_z,
              v_travel,
            ],
          )
          let v_seated_y : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [
              v_tray_chip_y.val,
              @bridge.value(
                @bridge.number(v_contact_chip_y.val) -
                @bridge.number(v_compression),
              ),
              v_travel,
            ],
          )
          let v_y : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [v_seated_y, v_airborne_chip_y, v_lift],
          )
          @bridge.put(
            @equipment_support.required(v_bridge, "position"),
            "x",
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.46)) * @bridge.number(v_away),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_head, "position"),
            "z",
            @bridge.value(
              @bridge.number(v_z.val) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_bridge, "position"),
                  "z",
                ),
              ),
            ),
          )
          |> ignore
          let v_dip : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0), @bridge.value(0.074)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_phase, @bridge.value(0.074), @bridge.value(0.15)],
                  ),
                ),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_airborne_chip_y) -
                @bridge.number(v_tray_chip_y.val),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_pickup, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.19))),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_away),
                    ),
                  ) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      v_dip,
                      @bridge.value(
                        @bridge.number(v_airborne_chip_y) - @bridge.number(v_y),
                      ),
                    ]),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_specimen, "position"),
            "set",
            [v_x, v_y, v_z.val],
          )
          |> ignore
          let v_contact : @bridge.V = @bridge.value(
            @bridge.compare(v_compression, @bridge.value(0.034), ">="),
          )
          @bridge.put(
            v_gantry_rails,
            "visible",
            @bridge.put(
              v_bridge,
              "visible",
              @bridge.value(!@bridge.truth(v_contact)),
            ),
          )
          |> ignore
          @bridge.call(v_thermal, "run", [v_phase, v_contact]) |> ignore
          @bridge.call(v_kelvin, "trace", [v_phase, v_contact]) |> ignore
          let v_setpoint : @bridge.V = @equipment_support.required(
            @bridge.list([@bridge.value(36), @bridge.value(54)]),
            @bridge.text(v_sample_index),
          )
          let v_target : @bridge.V = @bridge.add(
            @bridge.value(22),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_setpoint) - @bridge.number(@bridge.value(22)),
                ),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "exp", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(28))),
                        ) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "max", [
                            @bridge.value(0),
                            @bridge.value(
                              @bridge.number(v_phase) -
                              @bridge.number(@bridge.value(0.56)),
                            ),
                          ]),
                        ),
                      ),
                    ]),
                  ),
                ),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_kelvin, "board"),
              "userData",
            ),
            "sample",
            @bridge.add(v_sample_index, @bridge.value(1)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_kelvin, "board"),
              "userData",
            ),
            "contact",
            v_contact,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_kelvin, "loadPlate"),
              "position",
            ),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.018)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.24)) *
                  @bridge.number(v_compression),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_specimen, "userData"),
            "witnessTemperature",
            if @bridge.truth(v_contact) {
              v_target
            } else {
              @bridge.value(22)
            },
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_thermal, "rtd"),
              "userData",
            ),
            "temperatureC",
            @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_specimen, "userData"),
                "witnessTemperature",
              ),
              @equipment_support.required(
                @equipment_support.required(
                  @equipment_support.required(v_thermal, "rtd"),
                  "userData",
                ),
                "offsetC",
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(2.05),
          @bridge.value(1.54),
          @bridge.value(3.42),
        ]),
      ]),
    ])
  })
  v_m4871_parallel_bench.val = @bridge.value((
    v_root : @bridge.V,
    v_trainer : @bridge.V,
    v_shell : @bridge.V,
  ) => {
    let v_station : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_head : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_carrier : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pose : Ref[@bridge.V] = Ref(@bridge.missing)
    v_pose.val = @bridge.value((v_attach : @bridge.V, v_press : @bridge.V) => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_head.val))) {
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_station.val,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.43),
          @bridge.value(0),
          @bridge.value(1.76),
          @bridge.value(0.24),
          @bridge.value(1.14),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_station.val,
          @bridge.value("board"),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
          @bridge.value(1.58),
          @bridge.value(0.065),
          @bridge.value(0.94),
        ])
        |> ignore
        for
          item_42118 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.756))),
              @bridge.value(0.756),
            ]),
          ) {
          let v_x : @bridge.V = item_42118
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_station.val,
            @bridge.value("frame"),
            v_x,
            @bridge.value(0.759),
            @bridge.value(0),
            @bridge.value(0.106),
            @bridge.value(0.419),
            @bridge.value(0.89),
          ])
          |> ignore
        }
        ({
          v_carrier.val = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [v_station.val, @bridge.value("M4871 eight-device carrier")],
          )
          v_carrier.val
        })
        |> ignore
        ({
          v_head.val = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [v_station.val, @bridge.value("M4871 common pressure head")],
          )
          v_head.val
        })
        |> ignore
        let v_rectangle : @bridge.V = @bridge.value((
          v_path : @bridge.V,
          v_x : @bridge.V,
          v_z : @bridge.V,
          v_w : @bridge.V,
          v_d : @bridge.V,
        ) => {
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.call(v_path, "moveTo", [
                    @bridge.value(
                      @bridge.number(v_x) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                    @bridge.add(
                      @bridge.value(-@bridge.number(v_z)),
                      @bridge.value(
                        @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ]),
                  "lineTo",
                  [
                    @bridge.add(
                      v_x,
                      @bridge.value(
                        @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                      ),
                    ),
                    @bridge.add(
                      @bridge.value(-@bridge.number(v_z)),
                      @bridge.value(
                        @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ],
                ),
                "lineTo",
                [
                  @bridge.add(
                    v_x,
                    @bridge.value(
                      @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(-@bridge.number(v_z))) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ),
                ],
              ),
              "lineTo",
              [
                @bridge.value(
                  @bridge.number(v_x) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_z))) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ],
            ),
            "closePath",
            [],
          )
        })
        let v_tray : @bridge.V = @bridge.invoke(v_rectangle, [
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Shape",
            ),
            [],
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(1.49),
          @bridge.value(0.82),
        ])
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_head.val,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(0.185),
          @bridge.value(0),
          @bridge.value(1.64),
          @bridge.value(0.132),
          @bridge.value(0.88),
        ])
        |> ignore
        for
          item_42578 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.56))),
              @bridge.value(-@bridge.number(@bridge.value(0.187))),
              @bridge.value(0.187),
              @bridge.value(0.56),
            ]),
          ) {
          let v_x : @bridge.V = item_42578
          for
            item_42617 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.205))),
                @bridge.value(0.205),
              ]),
            ) {
            let v_z : @bridge.V = item_42617
            @bridge.call(@equipment_support.required(v_tray, "holes"), "push", [
              @bridge.invoke(v_rectangle, [
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "Path",
                  ),
                  [],
                ),
                v_x,
                v_z,
                @bridge.value(0.211),
                @bridge.value(0.2),
              ]),
            ])
            |> ignore
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_station.val,
              @bridge.value("steelDark"),
              v_x,
              @bridge.value(1.045),
              v_z,
              @bridge.value(0.155),
              @bridge.value(0.025),
              @bridge.value(0.153),
            ])
            |> ignore
            @bridge.put(
              @bridge.invoke(@equipment_support.required(bindings, "moving"), [
                @bridge.invoke(@equipment_support.required(bindings, "block"), [
                  v_station.val,
                  @bridge.value("gold"),
                  v_x,
                  @bridge.value(1.084),
                  v_z,
                  @bridge.value(0.152),
                  @bridge.value(0.052),
                  @bridge.value(0.145),
                ]),
              ]),
              "name",
              @bridge.value("M4871 fixed socket contact"),
            )
            |> ignore
            for
              item_42883 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(1),
                ]),
              ) {
              let v_side : @bridge.V = item_42883
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_carrier.val,
                @bridge.value("steel"),
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(v_side) *
                    @bridge.number(@bridge.value(0.091)),
                  ),
                ),
                @bridge.value(1.0875),
                v_z,
                @bridge.value(0.024),
                @bridge.value(0.045),
                @bridge.value(0.12),
              ])
              |> ignore
            }
            @bridge.put(
              @bridge.invoke(@equipment_support.required(bindings, "moving"), [
                @bridge.invoke(@equipment_support.required(bindings, "block"), [
                  v_carrier.val,
                  @bridge.value("charcoal"),
                  v_x,
                  @bridge.value(1.142),
                  v_z,
                  @bridge.value(0.174),
                  @bridge.value(0.064),
                  @bridge.value(0.171),
                ]),
              ]),
              "name",
              @bridge.value("M4871 seated DUT"),
            )
            |> ignore
            @bridge.put(
              @bridge.invoke(@equipment_support.required(bindings, "moving"), [
                @bridge.invoke(@equipment_support.required(bindings, "block"), [
                  v_head.val,
                  @bridge.value("copper"),
                  v_x,
                  @bridge.value(0.055),
                  v_z,
                  @bridge.value(0.169),
                  @bridge.value(0.11),
                  @bridge.value(0.165),
                ]),
              ]),
              "name",
              @bridge.value("M4871 pressure shoe"),
            )
            |> ignore
          }
        }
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
                v_tray,
                @bridge.object([
                  ("depth", @bridge.value(0.028)),
                  ("bevelEnabled", @bridge.value(false)),
                ]),
              ],
            ),
            @equipment_support.required(
              @equipment_support.required(bindings, "materials"),
              "steel",
            ),
          ],
        )
        @bridge.put(
          v_plate,
          "name",
          @bridge.value("M4871 carrier with eight open socket bores"),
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
        @bridge.put(
          @equipment_support.required(v_plate, "position"),
          "y",
          @bridge.value(1.065),
        )
        |> ignore
        @bridge.call(v_carrier.val, "add", [v_plate]) |> ignore
        for
          item_43432 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.83))),
              @bridge.value(0.83),
            ]),
          ) {
          let v_x : @bridge.V = item_43432
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_station.val,
            @bridge.value("steel"),
            v_x,
            @bridge.value(0.956),
            @bridge.value(0),
            @bridge.value(0.055),
            @bridge.value(1.27),
          ])
          |> ignore
        }
      }
      @bridge.put(
        @equipment_support.required(v_carrier.val, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(0.34)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_attach),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_head.val, "position"),
        "y",
        @bridge.add(
          @bridge.add(
            @bridge.value(1.174),
            @equipment_support.required(
              @equipment_support.required(v_carrier.val, "position"),
              "y",
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.42)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_press),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.missing
    })
    v_station.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("M4871 basic eight-site inspection")],
    )
    @bridge.put(v_station.val, "visible", @bridge.value(false)) |> ignore
    v_head.val = @bridge.missing
    v_carrier.val = @bridge.missing
    return @bridge.invoke(@equipment_support.required(bindings, "part"), [
      @bridge.value("M4871 基础八工位压接"),
      @bridge.value(
        "按 Advantest 基础配置同时放置八颗器件。独立剖视展示载台和共用压头落座，工位排布为示意。",
      ),
      @bridge.list([@bridge.value(0), @bridge.value(1.17), @bridge.value(0)]),
      @bridge.value((
        v_t : @bridge.V,
        _v__running : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        @bridge.put(
          v_station.val,
          "visible",
          @bridge.and_then(v_selected, () => {
            @bridge.value(
              !@bridge.truth(@equipment_support.required(v_shell, "visible")),
            )
          }),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @equipment_support.required(v_station.val, "visible"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_trainer, "visible", @bridge.value(false)) |> ignore
        @bridge.invoke(v_pose.val, [v_t, v_t]) |> ignore
        @bridge.missing
      }),
      @bridge.value((v_p : @bridge.V) => {
        let v_attach : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.08),
              @bridge.value(0.42),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.82),
              @bridge.value(0.98),
            ]),
          ),
        )
        let v_press : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.48),
              @bridge.value(0.64),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.73),
              @bridge.value(0.81),
            ]),
          ),
        )
        @bridge.invoke(v_pose.val, [v_attach, v_press]) |> ignore
        @bridge.missing
      }),
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(1.26),
        @bridge.value(1.83),
        @bridge.value(3.28),
      ]),
    ])
  })
  v_build_cutaway.val = @bridge.value((v_id : @bridge.V) => {
    let v_root : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_root, "name", v_id) |> ignore
    let v_shell : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("面板和上盖")],
    )
    @bridge.put(v_shell, "visible", @bridge.value(false)) |> ignore
    let v_trainer : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("FT-12 handler and service trainer")],
    )
    let v_parts : @bridge.V = @bridge.invoke(v_test_cell.val, [
      v_trainer, v_shell,
    ])
    @bridge.call(v_parts, "push", [
      @bridge.invoke(v_at93000_dock.val, [v_root, v_trainer, v_shell]),
      @bridge.invoke(v_m4871_parallel_bench.val, [v_root, v_trainer, v_shell]),
    ])
    |> ignore
    return @bridge.invoke(
      @equipment_support.required(bindings, "makeInspection"),
      [v_root, v_shell, v_parts],
    )
  })
  @bridge.object([("buildCutaway", v_build_cutaway.val)])
}
