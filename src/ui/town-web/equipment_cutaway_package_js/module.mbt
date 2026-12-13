///|
/// src/ui/landmark-studio/web/equipment-cutaway-package.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_dfd6363_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ad830_plus_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ad830_plus_controller : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dfd_frame_handling : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dfd_rated_axes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_blade_changer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dfd_blade_changer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_die_tape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blade_radius : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blade_face : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blade_offset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spindle_spacing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spindle_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dicing_spindle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blade_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dicing_chuck : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame_transfer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_groove_profiler : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dicing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  v_dfd6363_cover.val = @bridge.value((v_parent : @bridge.V, v_x : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_parent, @bridge.value("DFD6363 cabinet and operator face"), v_x],
    )
    let v_scale : @bridge.V = @bridge.value(2.86)
    let v_width : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(1.2)) * @bridge.number(v_scale),
    )
    let v_depth : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(1.55)) * @bridge.number(v_scale),
    )
    let v_roof : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(1.8)) * @bridge.number(v_scale),
    )
    let v_face : @bridge.V = @bridge.value(
      @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
    )
    let v_bottom : @bridge.V = @bridge.value(0.08)
    let v_deck : @bridge.V = @bridge.value(
      @bridge.number(v_roof) * @bridge.number(@bridge.value(0.355)),
    )
    let v_left : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_width))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.205)),
      ),
    )
    let v_right : @bridge.V = @bridge.value(
      @bridge.number(v_width) * @bridge.number(@bridge.value(0.205)),
    )
    let v_side : @bridge.V = @bridge.value(
      @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
    )
    let v_enclosure : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_shell, @bridge.value("DFD6363 1200×1550×1800 body datum")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_enclosure,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_bottom, v_deck)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_face)), @bridge.value(0.055)),
      v_width,
      @bridge.value(@bridge.number(v_deck) - @bridge.number(v_bottom)),
      @bridge.value(0.11),
    ])
    |> ignore
    for
      item_956 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_panel : @bridge.V = item_956
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_enclosure,
        @bridge.value("white"),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_panel) * @bridge.number(v_width)),
          ) *
          @bridge.number(@bridge.value(0.25)),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_bottom, v_deck)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_face) - @bridge.number(@bridge.value(0.055)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.493)),
        ),
        @bridge.value(@bridge.number(v_deck) - @bridge.number(v_bottom)),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_panel) * @bridge.number(v_width)),
          ) *
          @bridge.number(@bridge.value(0.25)),
        ),
        @bridge.value(
          @bridge.number(v_deck) - @bridge.number(@bridge.value(0.15)),
        ),
        @bridge.add(v_face, @bridge.value(0.013)),
        @bridge.value(0.14),
        @bridge.value(0.041),
        @bridge.value(0.021),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_enclosure,
        @bridge.value("white"),
        @bridge.value(
          @bridge.number(v_panel) *
          @bridge.number(
            @bridge.value(
              @bridge.number(v_side) - @bridge.number(@bridge.value(0.038)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_bottom, v_deck)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0.076),
        @bridge.value(@bridge.number(v_deck) - @bridge.number(v_bottom)),
        v_depth,
      ])
      |> ignore
      for
        item_1257 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
              @bridge.number(@bridge.value(0.395)),
            ),
            @bridge.value(
              @bridge.number(v_depth) * @bridge.number(@bridge.value(0.395)),
            ),
          ]),
        ) {
        let v_z : @bridge.V = item_1257
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_enclosure,
          @bridge.value("steelDark"),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_panel) * @bridge.number(v_width)),
            ) *
            @bridge.number(@bridge.value(0.408)),
          ),
          @bridge.value(0.075),
          v_z,
          @bridge.value(0.121),
          @bridge.value(0.15),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_enclosure,
          @bridge.value("charcoal"),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_panel) * @bridge.number(v_width)),
            ) *
            @bridge.number(@bridge.value(0.408)),
          ),
          @bridge.value(0.025),
          v_z,
          @bridge.value(0.213),
          @bridge.value(0.05),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_enclosure,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_roof) - @bridge.number(@bridge.value(0.075)),
      ),
      @bridge.value(0),
      v_width,
      @bridge.value(0.15),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_enclosure,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_deck, v_roof)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_face)), @bridge.value(0.045)),
      v_width,
      @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_roof) - @bridge.number(v_deck)),
        ) -
        @bridge.number(@bridge.value(0.13)),
      ),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_fascia_top : @bridge.V = @bridge.value(
      @bridge.number(v_roof) - @bridge.number(@bridge.value(0.151)),
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("charcoal"),
      v_left,
      @bridge.value(
        @bridge.number(@bridge.add(v_deck, v_fascia_top)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(v_face) - @bridge.number(@bridge.value(0.05)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.365)),
      ),
      @bridge.value(@bridge.number(v_fascia_top) - @bridge.number(v_deck)),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.add(
        v_left,
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.213)),
        ),
      ),
      @bridge.value(
        @bridge.number(@bridge.add(v_deck, v_fascia_top)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(v_face) - @bridge.number(@bridge.value(0.04)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.055)),
      ),
      @bridge.value(@bridge.number(v_fascia_top) - @bridge.number(v_deck)),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("frame"),
      v_left,
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.842)),
      ),
      @bridge.add(v_face, @bridge.value(0.015)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.377)),
      ),
      @bridge.value(0.092),
      @bridge.value(0.05),
    ])
    |> ignore
    let v_diagonal : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(19)) *
          @bridge.number(@bridge.value(0.0254)),
        ),
      ) *
      @bridge.number(v_scale),
    )
    @bridge.invoke(@equipment_support.required(bindings, "operatorScreen"), [
      v_shell,
      v_left,
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.637)),
      ),
      @bridge.add(v_face, @bridge.value(0.049)),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_diagonal) * @bridge.number(@bridge.value(5)),
          ),
        ) /
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.value(5),
            @bridge.value(4),
          ]),
        ),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_diagonal) * @bridge.number(@bridge.value(4)),
          ),
        ) /
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.value(5),
            @bridge.value(4),
          ]),
        ),
      ),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "emergencyStop"), [
      v_shell,
      @bridge.add(
        v_left,
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.215)),
        ),
      ),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.689)),
      ),
      @bridge.add(v_face, @bridge.value(0.02)),
    ])
    |> ignore
    for
      item_2073 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(v_roof) * @bridge.number(@bridge.value(0.625)),
          ),
          @bridge.value(
            @bridge.number(v_roof) * @bridge.number(@bridge.value(0.585)),
          ),
          @bridge.value(
            @bridge.number(v_roof) * @bridge.number(@bridge.value(0.548)),
          ),
        ]),
      ) {
      let v_y : @bridge.V = item_2073
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_shell,
        @bridge.value("steelDark"),
        @bridge.add(
          v_left,
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.215)),
          ),
        ),
        v_y,
        @bridge.add(v_face, @bridge.value(0.019)),
        @bridge.value(0.057),
        @bridge.value(0.023),
        @bridge.value("z"),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      v_right,
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.849)),
      ),
      @bridge.value(
        @bridge.number(v_face) - @bridge.number(@bridge.value(0.055)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.585)),
      ),
      @bridge.value(@bridge.number(v_roof) * @bridge.number(@bridge.value(0.3))),
      @bridge.value(0.11),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      v_right,
      @bridge.add(v_deck, @bridge.value(0.18)),
      @bridge.value(
        @bridge.number(v_face) - @bridge.number(@bridge.value(0.057)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.585)),
      ),
      @bridge.value(0.36),
      @bridge.value(0.116),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("steel"),
      v_right,
      @bridge.add(v_deck, @bridge.value(0.334)),
      @bridge.add(v_face, @bridge.value(0.039)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.55)),
      ),
      @bridge.value(0.091),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "glazing"), [
      v_shell,
      v_right,
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.546)),
      ),
      @bridge.value(
        @bridge.number(v_face) - @bridge.number(@bridge.value(0.119)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.55)),
      ),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.283)),
      ),
      @bridge.value(0.033),
    ])
    |> ignore
    for
      item_2568 in @bridge.entries(
        @bridge.list([
          @bridge.add(
            @bridge.value(-@bridge.number(v_face)),
            @bridge.value(0.062),
          ),
          @bridge.value(0.12),
          @bridge.value(
            @bridge.number(v_face) - @bridge.number(@bridge.value(0.06)),
          ),
        ]),
      ) {
      let v_z : @bridge.V = item_2568
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_side) - @bridge.number(@bridge.value(0.047)),
        ),
        @bridge.value(
          @bridge.number(v_roof) * @bridge.number(@bridge.value(0.54)),
        ),
        v_z,
        @bridge.value(0.095),
        @bridge.value(
          @bridge.number(v_roof) * @bridge.number(@bridge.value(0.341)),
        ),
        @bridge.value(0.081),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(
        @bridge.number(v_side) - @bridge.number(@bridge.value(0.046)),
      ),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.85)),
      ),
      @bridge.value(0),
      @bridge.value(0.093),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.294)),
      ),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "glazing"), [
      v_shell,
      @bridge.value(
        @bridge.number(v_side) - @bridge.number(@bridge.value(0.05)),
      ),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.547)),
      ),
      @bridge.value(0),
      @bridge.value(0.037),
      @bridge.value(
        @bridge.number(v_roof) * @bridge.number(@bridge.value(0.281)),
      ),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.15)),
      ),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.add(@bridge.value(-@bridge.number(v_side)), @bridge.value(0.043)),
      @bridge.value(
        @bridge.number(@bridge.add(v_roof, v_deck)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0),
      @bridge.value(0.086),
      @bridge.value(@bridge.number(v_roof) - @bridge.number(v_deck)),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "signalTower"), [
      v_shell,
      v_left,
      v_roof,
      @bridge.value(-@bridge.number(@bridge.value(0.43))),
    ])
    |> ignore
    @bridge.missing
  })
  v_ad830_plus_cover.val = @bridge.value((v_parent : @bridge.V, v_x : @bridge.V) => {
    let v_center : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_envelope : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_parent, @bridge.value("AD830Plus 1740×1240×2080 envelope"), v_x],
    )
    let v_shell : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_envelope, @bridge.value("AD830Plus angled head cover and side feed")],
    )
    let v_front : @bridge.V = @bridge.value(1.78)
    let v_roof : @bridge.V = @bridge.value(2.97)
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(2.235),
      @bridge.value(-@bridge.number(@bridge.value(1.72))),
      @bridge.value(3.35),
      @bridge.value(1.53),
      @bridge.value(0.092),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0.435),
      @bridge.value(-@bridge.number(@bridge.value(1.72))),
      @bridge.value(3.35),
      @bridge.value(0.11),
      @bridge.value(0.092),
    ])
    |> ignore
    for
      item_3264 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.55))),
          @bridge.value(1.55),
        ]),
      ) {
      let v_x : @bridge.V = item_3264
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("white"),
        v_x,
        @bridge.value(0.98),
        @bridge.value(-@bridge.number(@bridge.value(1.72))),
        @bridge.value(0.25),
        @bridge.value(0.98),
        @bridge.value(0.092),
      ])
      |> ignore
    }
    let v_rear_door : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_shell,
        @bridge.value("AD830Plus removable controller access panel"),
        @bridge.value(0),
        @bridge.value(0.98),
        @bridge.value(-@bridge.number(@bridge.value(1.72))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rear_door,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(2.82),
      @bridge.value(0.95),
      @bridge.value(0.092),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rear_door,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(0.334),
      @bridge.value(-@bridge.number(@bridge.value(0.052))),
      @bridge.value(0.267),
      @bridge.value(0.047),
      @bridge.value(0.026),
    ])
    |> ignore
    for
      item_3536 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
          @bridge.value(0.86),
        ]),
      ) {
      let v_x : @bridge.V = item_3536
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_rear_door,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.476))),
        @bridge.value(-@bridge.number(@bridge.value(0.045))),
        @bridge.value(0.158),
        @bridge.value(0.054),
        @bridge.value(0.057),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_roof) - @bridge.number(@bridge.value(0.035)),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(3.35),
      @bridge.value(0.1),
      @bridge.value(3.18),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0.97),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.03)),
      ),
      @bridge.value(3.31),
      @bridge.value(1.85),
      @bridge.value(0.11),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(1.968),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.03)),
      ),
      @bridge.value(3.31),
      @bridge.value(0.152),
      @bridge.value(0.11),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(2.055),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.036)),
      ),
      @bridge.value(3.29),
      @bridge.value(0.028),
      @bridge.value(0.071),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("frame"),
      @bridge.value(0.16),
      @bridge.value(0.97),
      @bridge.add(v_front, @bridge.value(0.03)),
      @bridge.value(0.014),
      @bridge.value(1.71),
      @bridge.value(0.023),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_shell,
      @bridge.value("charcoal"),
      @bridge.value(0.066),
      @bridge.value(1.34),
      @bridge.add(v_front, @bridge.value(0.039)),
      @bridge.value(0.061),
      @bridge.value(0.018),
      @bridge.value("z"),
    ])
    |> ignore
    for
      item_3965 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_3965
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("white"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.625)),
        ),
        @bridge.value(1.06),
        @bridge.value(-@bridge.number(@bridge.value(0.02))),
        @bridge.value(0.1),
        @bridge.value(1.99),
        @bridge.value(3.45),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("white"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.625)),
        ),
        @bridge.value(2.58),
        @bridge.value(-@bridge.number(@bridge.value(0.36))),
        @bridge.value(0.1),
        @bridge.value(0.745),
        @bridge.value(2.79),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("blue"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.68)),
        ),
        @bridge.value(1.77),
        @bridge.value(0.42),
        @bridge.value(0.25),
        @bridge.value(0.19),
        @bridge.value(1.71),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("blue"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.68)),
        ),
        @bridge.value(2.29),
        @bridge.value(0.42),
        @bridge.value(0.25),
        @bridge.value(0.15),
        @bridge.value(1.71),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("charcoal"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.619)),
        ),
        @bridge.value(2.02),
        @bridge.value(0.48),
        @bridge.value(0.024),
        @bridge.value(0.35),
        @bridge.value(1.58),
      ])
      |> ignore
      let v_load_end : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_shell,
          @bridge.value("AD830Plus magazine guide and crosshead"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.668)),
          ),
          @bridge.value(1.884),
          @bridge.value(0.5),
        ],
      )
      for
        item_4536 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.032))),
            @bridge.value(0.057),
          ]),
        ) {
        let v_dx : @bridge.V = item_4536
        for
          item_4565 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
              @bridge.value(0.2),
            ]),
          ) {
          let v_z : @bridge.V = item_4565
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_load_end,
            @bridge.value("steel"),
            @bridge.value(@bridge.number(v_side) * @bridge.number(v_dx)),
            @bridge.value(0.44),
            v_z,
            @bridge.value(0.034),
            @bridge.value(0.918),
            @bridge.value(0.049),
          ])
          |> ignore
        }
      }
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_load_end,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.035)),
        ),
        @bridge.value(0.208),
        @bridge.value(0),
        @bridge.value(0.147),
        @bridge.value(0.112),
        @bridge.value(0.43),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_load_end,
        @bridge.value("charcoal"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.124)),
        ),
        @bridge.value(0.205),
        @bridge.value(0),
        @bridge.value(0.123),
        @bridge.value(0.048),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_load_end,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.024)),
        ),
        @bridge.value(0.179),
        @bridge.value(0.145),
        @bridge.value(0.032),
        @bridge.value(0.38),
      ])
      |> ignore
    }
    let v_hood : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_shell,
        @bridge.value("AD830Plus two sloped window panels"),
        @bridge.value(0),
        @bridge.value(2.515),
        @bridge.value(1.61),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_hood, "rotation"),
      "x",
      @bridge.value(-@bridge.number(@bridge.value(0.42))),
    )
    |> ignore
    for
      item_4950 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.1))),
            @bridge.value(1.04),
          ]),
          @bridge.list([@bridge.value(0.37), @bridge.value(1.84)]),
        ]),
      ) {
      let group_4961 : @bridge.V = item_4950
      let v_center : @bridge.V = @equipment_support.required(group_4961, "0")
      let v_width : @bridge.V = @equipment_support.required(group_4961, "1")
      let v_window : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [v_hood, @bridge.value("Hinged observation panel"), v_center],
      )
      let v_lower_sill : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(0.385)),
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_window,
        @bridge.value("white"),
        @bridge.value(0),
        @bridge.value(0.396),
        @bridge.value(0),
        v_width,
        @bridge.value(0.124),
        @bridge.value(0.085),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_window,
        @bridge.value("white"),
        @bridge.value(0),
        v_lower_sill,
        @bridge.value(0),
        v_width,
        @bridge.value(0.181),
        @bridge.value(0.085),
      ])
      |> ignore
      for
        item_5218 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_5218
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_window,
          @bridge.value("white"),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) -
                    @bridge.number(@bridge.value(0.168)),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.168),
          @bridge.value(0.78),
          @bridge.value(0.085),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "glazing"), [
        v_window,
        @bridge.value(0),
        @bridge.value(0.045),
        @bridge.value(-@bridge.number(@bridge.value(0.016))),
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(0.319)),
        ),
        @bridge.value(0.595),
        @bridge.value(0.031),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_window,
        @bridge.value("charcoal"),
        @bridge.value(0),
        v_lower_sill,
        @bridge.value(0.06),
        @bridge.value(0.32),
        @bridge.value(0.051),
        @bridge.value(0.048),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_hood,
      @bridge.value("white"),
      @bridge.value(1.461),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.37),
      @bridge.value(0.92),
      @bridge.value(0.085),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("blue"),
      @bridge.value(1.07),
      @bridge.value(1.743),
      @bridge.add(v_front, @bridge.value(0.085)),
      @bridge.value(0.94),
      @bridge.value(0.44),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "emergencyStop"), [
      v_shell,
      @bridge.value(1.41),
      @bridge.value(1.802),
      @bridge.add(v_front, @bridge.value(0.165)),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_shell,
      @bridge.value("green"),
      @bridge.value(1.41),
      @bridge.value(1.661),
      @bridge.add(v_front, @bridge.value(0.182)),
      @bridge.value(0.055),
      @bridge.value(0.064),
      @bridge.value(0.025),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "operatorScreen"), [
      v_shell,
      @bridge.value(0.61),
      @bridge.value(3.231),
      @bridge.value(0.92),
      @bridge.value(0.73),
      @bridge.value(0.45),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "signalTower"), [
      v_shell,
      @bridge.value(0.47),
      @bridge.value(3.513),
      @bridge.value(0.84),
    ])
    |> ignore
    for
      item_5735 in @bridge.entries(
        @bridge.list([@bridge.value(0.64), @bridge.value(0.89)]),
      ) {
      let v_y : @bridge.V = item_5735
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_shell,
        @bridge.value("steelDark"),
        @bridge.value(-@bridge.number(@bridge.value(1.686))),
        v_y,
        @bridge.value(0.03),
        @bridge.value(0.03),
        @bridge.value(0.088),
        @bridge.value(1.52),
      ])
      |> ignore
    }
    let v_scale : @bridge.V = @bridge.value(2.04)
    let v_shape : @bridge.V = @bridge.call(
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Box3",
        ),
        [],
      ),
      "setFromObject",
      [v_shell],
    )
    v_center.val = @bridge.call(v_shape, "getCenter", [
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ]),
    ])
    let v_size : @bridge.V = @bridge.call(v_shape, "getSize", [
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ]),
    ])
    @bridge.call(@equipment_support.required(v_shell, "scale"), "set", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(1.74)) * @bridge.number(v_scale),
          ),
        ) /
        @bridge.number(@equipment_support.required(v_size, "x")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(2.08)) * @bridge.number(v_scale),
          ),
        ) /
        @bridge.number(@equipment_support.required(v_size, "y")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(1.24)) * @bridge.number(v_scale),
          ),
        ) /
        @bridge.number(@equipment_support.required(v_size, "z")),
      ),
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_shell, "position"), "set", [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_shape, "min"),
                "y",
              ),
            ),
          ),
        ) *
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_shell, "scale"),
            "y",
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@equipment_support.required(v_center.val, "z")),
          ),
        ) *
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_shell, "scale"),
            "z",
          ),
        ),
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_ad830_plus_controller.val = @bridge.value((
    v_root : @bridge.V,
    v_x : @bridge.V,
  ) => {
    let v_seated_z : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.685)),
    )
    let v_station : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("AD830Plus visible controller service bay"),
        v_x,
        @bridge.value(0.5),
        v_seated_z,
      ],
    )
    let v_cable : @bridge.V = @bridge.value((
      v_parent : @bridge.V,
      v_paint : @bridge.V,
      v_route : @bridge.V,
      v_radius : @bridge.V,
    ) => {
      let v_path : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CatmullRomCurve3",
        ),
        [
          @bridge.call(v_route, "map", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.invoke(
                @equipment_support.required(bindings, "point"),
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_p]),
                ]),
              )
            }),
          ]),
        ],
      )
      let v_tube : @bridge.V = @bridge.construct(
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
              v_path,
              @bridge.value(18),
              v_radius,
              @bridge.value(7),
              @bridge.value(false),
            ],
          ),
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            @bridge.text(v_paint),
          ),
        ],
      )
      @bridge.call(v_parent, "add", [v_tube]) |> ignore
      return v_tube
    })
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(0.061),
      @bridge.value(0.016),
      @bridge.value(2.43),
      @bridge.value(0.127),
      @bridge.value(0.7),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(-@bridge.number(@bridge.value(0.115))),
      @bridge.value(2.44),
      @bridge.value(0.052),
      @bridge.value(0.6),
    ])
    |> ignore
    let v_supply : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station,
        @bridge.value("AD830Plus enclosed dual-fan supply"),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
        @bridge.value(0.431),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_supply,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.13),
      @bridge.value(0.535),
      @bridge.value(0.61),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_supply,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.272),
      @bridge.value(0),
      @bridge.value(1.135),
      @bridge.value(0.028),
      @bridge.value(0.612),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_supply,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(0.035))),
      @bridge.value(0.292),
      @bridge.value(0.037),
      @bridge.value(0.262),
      @bridge.value(0.014),
      @bridge.value(0.097),
    ])
    |> ignore
    let v_grille_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CylinderGeometry",
      ),
      [
        @bridge.value(0.107),
        @bridge.value(0.107),
        @bridge.value(0.015),
        @bridge.value(8),
      ],
    )
    for
      item_7324 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.045))),
          @bridge.value(0.225),
        ]),
      ) {
      let v_x_fan : @bridge.V = item_7324
      let v_grille : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          v_grille_geometry,
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "charcoal",
          ),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_grille, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_grille, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(8)),
        ),
      )
      |> ignore
      @bridge.call(@equipment_support.required(v_grille, "position"), "set", [
        v_x_fan,
        @bridge.value(0.028),
        @bridge.value(-@bridge.number(@bridge.value(0.314))),
      ])
      |> ignore
      @bridge.call(v_supply, "add", [v_grille]) |> ignore
      {
        let mut v_row : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(2)),
        )
        let mut first_7561 = true
        while true {
          if first_7561 {
            first_7561 = false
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
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_supply,
            @bridge.value("steelDark"),
            v_x_fan,
            @bridge.add(
              @bridge.value(0.028),
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.031)),
              ),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.324))),
            @bridge.value(
              @bridge.number(@bridge.value(0.154)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.012)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "abs", [v_row]),
                  ),
                ),
              ),
            ),
            @bridge.value(0.006),
            @bridge.value(0.012),
          ])
          |> ignore
        }
      }
      for
        item_7694 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.103))),
            @bridge.value(0.103),
          ]),
        ) {
        let v_dx : @bridge.V = item_7694
        for
          item_7723 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.097))),
              @bridge.value(0.097),
            ]),
          ) {
          let v_dy : @bridge.V = item_7723
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_supply,
            @bridge.value("steelDark"),
            @bridge.add(v_x_fan, v_dx),
            @bridge.add(@bridge.value(0.028), v_dy),
            @bridge.value(-@bridge.number(@bridge.value(0.315))),
            @bridge.value(0.022),
            @bridge.value(0.017),
            @bridge.value("z"),
          ])
          |> ignore
        }
      }
    }
    for
      item_7835 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.49))),
            @bridge.value(12),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.419))),
            @bridge.value(12),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.305))),
            @bridge.value(8),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.239))),
            @bridge.value(8),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.173))),
            @bridge.value(8),
          ]),
        ]),
      ) {
      let group_7845 : @bridge.V = item_7835
      let v_x_vent : @bridge.V = @equipment_support.required(group_7845, "0")
      let v_count : @bridge.V = @equipment_support.required(group_7845, "1")
      let mut v_slot : @bridge.V = @bridge.value(0)
      let mut first_7923 = true
      while true {
        if first_7923 {
          first_7923 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_slot, v_count, "<"))) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_supply,
          @bridge.value("charcoal"),
          v_x_vent,
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.085))),
            @bridge.value(
              @bridge.number(v_slot) * @bridge.number(@bridge.value(0.017)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.313))),
          @bridge.value(0.041),
          @bridge.value(0.009),
          @bridge.value(0.015),
        ])
        |> ignore
      }
    }
    for
      item_8046 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.015))),
          @bridge.value(0.015),
        ]),
      ) {
      let v_offset : @bridge.V = item_8046
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_supply,
        @bridge.value("charcoal"),
        @bridge.value(-@bridge.number(@bridge.value(0.364))),
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.171))),
          v_offset,
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.316))),
        @bridge.value(0.062),
        @bridge.value(0.022),
        @bridge.value(0.023),
      ])
      |> ignore
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_8158 = true
      while true {
        if first_8158 {
          first_8158 = false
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
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_supply,
          @bridge.value("steelDark"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.506))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.035)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.209))),
          @bridge.value(-@bridge.number(@bridge.value(0.317))),
          @bridge.value(0.014),
          @bridge.value(0.016),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    let v_drives : @bridge.V = @bridge.list([
      @bridge.value(0.036),
      @bridge.value(0.191),
      @bridge.value(0.346),
      @bridge.value(0.594),
      @bridge.value(0.754),
      @bridge.value(0.914),
    ])
    let v_handles : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
        @bridge.value(0.29),
      ]),
      @bridge.list([@bridge.value(0.191), @bridge.value(0.211)]),
      @bridge.list([@bridge.value(0.754), @bridge.value(0.214)]),
    ])
    for item_8349 in @bridge.entries(v_handles) {
      let group_8359 : @bridge.V = item_8349
      let v_handle_x : @bridge.V = @equipment_support.required(group_8359, "0")
      let v_span : @bridge.V = @equipment_support.required(group_8359, "1")
      @bridge.invoke(v_cable, [
        v_station,
        @bridge.value("steel"),
        @bridge.list([
          @bridge.list([
            @bridge.value(@bridge.number(v_handle_x) - @bridge.number(v_span)),
            @bridge.value(0.205),
            @bridge.value(-@bridge.number(@bridge.value(0.282))),
          ]),
          @bridge.list([
            @bridge.value(@bridge.number(v_handle_x) - @bridge.number(v_span)),
            @bridge.value(0.155),
            @bridge.value(-@bridge.number(@bridge.value(0.358))),
          ]),
          @bridge.list([
            @bridge.add(v_handle_x, v_span),
            @bridge.value(0.155),
            @bridge.value(-@bridge.number(@bridge.value(0.358))),
          ]),
          @bridge.list([
            @bridge.add(v_handle_x, v_span),
            @bridge.value(0.205),
            @bridge.value(-@bridge.number(@bridge.value(0.282))),
          ]),
        ]),
        @bridge.value(0.016),
      ])
      |> ignore
    }
    for item_8540 in @bridge.entries(v_drives) {
      let v_drive_x : @bridge.V = item_8540
      let v_drive : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_station,
          @bridge.value("AD830Plus slotted vertical drive"),
          v_drive_x,
          @bridge.value(0.468),
        ],
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_drive,
        @bridge.value("steelDark"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.139),
        @bridge.value(0.593),
        @bridge.value(0.451),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_drive,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.234))),
        @bridge.value(0.132),
        @bridge.value(0.581),
        @bridge.value(0.03),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_drive,
        @bridge.value("charcoal"),
        @bridge.value(0),
        @bridge.value(0.211),
        @bridge.value(-@bridge.number(@bridge.value(0.254))),
        @bridge.value(0.112),
        @bridge.value(0.016),
        @bridge.value("z"),
      ])
      |> ignore
      {
        let mut v_spoke : @bridge.V = @bridge.value(0)
        let mut first_8810 = true
        while true {
          if first_8810 {
            first_8810 = false
          } else {
            ({
              let prior = v_spoke
              ({
                v_spoke = @bridge.add(v_spoke, @bridge.value(1))
                v_spoke
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_spoke, @bridge.value(3), "<")),
            ) {
            break
          }
          let v_guard : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "block"),
            [
              v_drive,
              @bridge.value("steel"),
              @bridge.value(0),
              @bridge.value(0.211),
              @bridge.value(-@bridge.number(@bridge.value(0.266))),
              @bridge.value(0.088),
              @bridge.value(0.008),
              @bridge.value(0.012),
            ],
          )
          @bridge.put(
            @equipment_support.required(v_guard, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_spoke) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          )
          |> ignore
        }
      }
      for
        item_8963 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.22))),
            @bridge.value(-@bridge.number(@bridge.value(0.145))),
            @bridge.value(-@bridge.number(@bridge.value(0.07))),
            @bridge.value(0.005),
            @bridge.value(0.08),
          ]),
        ) {
        let v_port_y : @bridge.V = item_8963
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_drive,
          @bridge.value("frame"),
          @bridge.value(0.02),
          v_port_y,
          @bridge.value(-@bridge.number(@bridge.value(0.255))),
          @bridge.value(0.085),
          @bridge.value(0.048),
          @bridge.value(0.016),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_drive,
          @bridge.value("white"),
          @bridge.value(0.02),
          v_port_y,
          @bridge.value(-@bridge.number(@bridge.value(0.266))),
          @bridge.value(0.058),
          @bridge.value(0.038),
          @bridge.value(0.025),
        ])
        |> ignore
      }
    }
    let v_comb : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station,
        @bridge.value("AD830Plus open upper wiring comb"),
        @bridge.value(0.499),
        @bridge.value(0.867),
        @bridge.value(-@bridge.number(@bridge.value(0.215))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_comb,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.056))),
      @bridge.value(0.014),
      @bridge.value(1.215),
      @bridge.value(0.051),
      @bridge.value(0.225),
    ])
    |> ignore
    {
      let mut v_slot : @bridge.V = @bridge.value(0)
      let mut first_9277 = true
      while true {
        if first_9277 {
          first_9277 = false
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
            @bridge.value(@bridge.compare(v_slot, @bridge.value(13), "<")),
          ) {
          break
        }
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_comb,
          @bridge.value("steelDark"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.57))),
            @bridge.value(
              @bridge.number(v_slot) * @bridge.number(@bridge.value(0.094)),
            ),
          ),
          @bridge.value(0.013),
          @bridge.value(-@bridge.number(@bridge.value(0.088))),
          @bridge.value(0.043),
          @bridge.value(0.135),
          @bridge.value(0.07),
        ])
        |> ignore
      }
    }
    let v_harnesses : @bridge.V = @bridge.call(v_drives, "map", [
      @bridge.value((v_drive_x : @bridge.V, v_index : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_station,
            @bridge.add(
              @bridge.value("AD830Plus service cable bundle "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
          ],
        )
        let v_branch : @bridge.V = @bridge.add(v_drive_x, @bridge.value(0.019))
        let v_cross : @bridge.V = @bridge.add(
          @bridge.value(0.023),
          @bridge.value(
            @bridge.number(v_index) * @bridge.number(@bridge.value(0.178)),
          ),
        )
        let v_port : @bridge.V = @bridge.list([
          v_branch,
          @bridge.value(0.323),
          @bridge.value(-@bridge.number(@bridge.value(0.275))),
        ])
        let v_terminal : @bridge.V = @bridge.list([
          v_cross,
          @bridge.value(0.888),
          @bridge.value(-@bridge.number(@bridge.value(0.267))),
        ])
        let v_from : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          @bridge.spread([
            @bridge.list([v_harness]),
            @bridge.list([@bridge.value("white")]),
            @bridge.call(@bridge.global("Array"), "from", [v_port]),
            @bridge.list([@bridge.value(0.058)]),
            @bridge.list([@bridge.value(0.056)]),
            @bridge.list([@bridge.value(0.047)]),
          ]),
        )
        let v_to : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          @bridge.spread([
            @bridge.list([v_harness]),
            @bridge.list([@bridge.value("steel")]),
            @bridge.call(@bridge.global("Array"), "from", [v_terminal]),
            @bridge.list([@bridge.value(0.065)]),
            @bridge.list([@bridge.value(0.05)]),
            @bridge.list([@bridge.value(0.06)]),
          ]),
        )
        @bridge.put(v_from, "name", @bridge.value("Drive-side plug")) |> ignore
        @bridge.put(v_to, "name", @bridge.value("Terminal-bank plug")) |> ignore
        let v_sweep : @bridge.V = @bridge.list([
          v_port,
          @bridge.list([
            @bridge.value(
              @bridge.number(v_branch) - @bridge.number(@bridge.value(0.023)),
            ),
            @bridge.value(0.265),
            @bridge.value(-@bridge.number(@bridge.value(0.336))),
          ]),
          @bridge.list([
            @bridge.add(v_cross, @bridge.value(0.059)),
            @bridge.value(0.49),
            @bridge.value(-@bridge.number(@bridge.value(0.412))),
          ]),
          @bridge.list([
            @bridge.add(v_cross, @bridge.value(0.038)),
            @bridge.value(0.726),
            @bridge.value(-@bridge.number(@bridge.value(0.386))),
          ]),
          v_terminal,
        ])
        let v_tube : @bridge.V = @bridge.invoke(v_cable, [
          v_harness,
          @bridge.value("white"),
          v_sweep,
          @bridge.value(0.019),
        ])
        @bridge.put(
          v_tube,
          "name",
          @bridge.value("Visible joined wiring bundle"),
        )
        |> ignore
        for
          item_10050 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_10050
          let v_offset : @bridge.V = @bridge.call(v_sweep, "map", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_10108 : @bridge.V = arg_0
              let v_a : @bridge.V = @equipment_support.required(
                group_10108, "0",
              )
              let v_b : @bridge.V = @equipment_support.required(
                group_10108, "1",
              )
              let v_c : @bridge.V = @equipment_support.required(
                group_10108, "2",
              )
              @bridge.list([
                @bridge.add(
                  v_a,
                  @bridge.value(
                    @bridge.number(v_side) *
                    @bridge.number(
                      if @bridge.truth(
                          @bridge.alternative(
                            @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                            () => {
                              @bridge.value(
                                @bridge.equal(v_i, @bridge.value(4)),
                              )
                            },
                          ),
                        ) {
                        @bridge.value(0.008)
                      } else {
                        @bridge.value(0.024)
                      },
                    ),
                  ),
                ),
                v_b,
                @bridge.add(v_c, @bridge.value(0.008)),
              ])
            }),
          ])
          @bridge.invoke(v_cable, [
            v_harness,
            @bridge.value("white"),
            v_offset,
            @bridge.value(0.014),
          ])
          |> ignore
        }
        let v_curve : @bridge.V = @equipment_support.required(
          @equipment_support.required(
            @equipment_support.required(v_tube, "geometry"),
            "parameters",
          ),
          "path",
        )
        for
          item_10264 in @bridge.entries(
            @bridge.list([@bridge.value(0.4), @bridge.value(0.67)]),
          ) {
          let v_phase : @bridge.V = item_10264
          let v_tie_spot : @bridge.V = @equipment_shapes.dispatch_get_point_at(
            v_curve,
            "getPointAt",
            [v_phase],
          )
          let v_tie : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "mesh"),
            @bridge.spread([
              @bridge.list([v_harness]),
              @bridge.list([@bridge.value("torus")]),
              @bridge.list([@bridge.value("white")]),
              @bridge.call(v_tie_spot, "toArray", []),
              @bridge.list([@bridge.value(0.076)]),
              @bridge.list([@bridge.value(0.054)]),
              @bridge.list([@bridge.value(0.076)]),
            ]),
          )
          @bridge.call(
            @equipment_support.required(v_tie, "quaternion"),
            "setFromUnitVectors",
            [
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(1),
              ]),
              @equipment_shapes.dispatch_get_tangent_at(
                v_curve,
                "getTangentAt",
                [v_phase],
              ),
            ],
          )
          |> ignore
        }
        return v_curve
      }),
    ])
    let v_top : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station,
        @bridge.value("AD830Plus four upper metal plugs"),
        @bridge.value(0.56),
        @bridge.value(1.03),
        @bridge.value(-@bridge.number(@bridge.value(0.11))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_top,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0.082),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.328),
      @bridge.value(0.118),
    ])
    |> ignore
    for
      item_10653 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value(0), @bridge.value(0.025)]),
          @bridge.list([@bridge.value(1), @bridge.value(0.175)]),
        ]),
      ) {
      let group_10663 : @bridge.V = item_10653
      let v_row : @bridge.V = @equipment_support.required(group_10663, "0")
      let v_y : @bridge.V = @equipment_support.required(group_10663, "1")
      for
        item_10694 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.133))),
            @bridge.value(0.03),
          ]),
        ) {
        let v_offset : @bridge.V = item_10694
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_top,
          @bridge.value("steel"),
          v_offset,
          v_y,
          @bridge.value(-@bridge.number(@bridge.value(0.079))),
          @bridge.value(0.122),
          @bridge.value(0.104),
          @bridge.value(0.073),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_top,
          @bridge.value("steelDark"),
          v_offset,
          v_y,
          @bridge.value(-@bridge.number(@bridge.value(0.123))),
          @bridge.value(0.055),
          @bridge.value(0.031),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_top,
          @bridge.value("gold"),
          v_offset,
          @bridge.add(v_y, @bridge.value(0.048)),
          @bridge.value(-@bridge.number(@bridge.value(0.106))),
          @bridge.value(0.025),
          @bridge.value(0.024),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(v_cable, [
          v_top,
          @bridge.value("white"),
          @bridge.list([
            @bridge.list([
              v_offset,
              v_y,
              @bridge.value(-@bridge.number(@bridge.value(0.136))),
            ]),
            @bridge.list([
              @bridge.add(v_offset, @bridge.value(0.038)),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(0.04)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.222))),
            ]),
            @bridge.list([
              @bridge.add(
                @bridge.value(0.214),
                @bridge.value(
                  @bridge.number(v_row) * @bridge.number(@bridge.value(0.076)),
                ),
              ),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(0.101)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.228))),
            ]),
            @bridge.list([
              @bridge.add(
                @bridge.value(0.3),
                @bridge.value(
                  @bridge.number(v_row) * @bridge.number(@bridge.value(0.045)),
                ),
              ),
              @bridge.value(0.272),
              @bridge.value(-@bridge.number(@bridge.value(0.161))),
            ]),
          ]),
          @bridge.value(0.016),
        ])
        |> ignore
      }
    }
    for
      item_11039 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value("steel"),
            @bridge.value("blue"),
            @bridge.value("cyan"),
            @bridge.value("blue"),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_11049 : @bridge.V = item_11039
      let v_i : @bridge.V = @equipment_support.required(group_11049, "0")
      let v_paint : @bridge.V = @equipment_support.required(group_11049, "1")
      @bridge.invoke(v_cable, [
        v_station,
        v_paint,
        @bridge.list([
          @bridge.list([
            @bridge.add(
              @bridge.value(0.07),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.024)),
              ),
            ),
            @bridge.value(1.316),
            @bridge.value(-@bridge.number(@bridge.value(0.138))),
          ]),
          @bridge.list([
            @bridge.add(
              @bridge.value(0.085),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.024)),
              ),
            ),
            @bridge.value(1.097),
            @bridge.value(-@bridge.number(@bridge.value(0.178))),
          ]),
          @bridge.list([
            @bridge.add(
              @bridge.value(0.127),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.026)),
              ),
            ),
            @bridge.value(0.911),
            @bridge.value(-@bridge.number(@bridge.value(0.272))),
          ]),
          @bridge.list([
            @bridge.add(
              @bridge.value(0.256),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.024)),
              ),
            ),
            @bridge.value(0.854),
            @bridge.value(-@bridge.number(@bridge.value(0.261))),
          ]),
        ]),
        @bridge.value(0.013),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("steelDark"),
      @bridge.value(0.487),
      @bridge.value(0.137),
      @bridge.value(-@bridge.number(@bridge.value(0.425))),
      @bridge.value(0.682),
      @bridge.value(0.059),
      @bridge.value(0.091),
    ])
    |> ignore
    for
      item_11315 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.021))),
          @bridge.value(0.021),
        ]),
      ) {
      let v_shift : @bridge.V = item_11315
      @bridge.invoke(v_cable, [
        v_station,
        @bridge.value("copper"),
        @bridge.list([
          @bridge.list([
            @bridge.value(0.076),
            @bridge.value(0.236),
            @bridge.value(-@bridge.number(@bridge.value(0.321))),
          ]),
          @bridge.list([
            @bridge.value(0.069),
            @bridge.value(0.151),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.443))),
              v_shift,
            ),
          ]),
          @bridge.list([
            @bridge.value(0.192),
            @bridge.value(0.123),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.456))),
              v_shift,
            ),
          ]),
          @bridge.list([
            @bridge.value(0.791),
            @bridge.value(0.123),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.456))),
              v_shift,
            ),
          ]),
          @bridge.list([
            @bridge.value(0.914),
            @bridge.value(0.158),
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.444))),
              v_shift,
            ),
          ]),
          @bridge.list([
            @bridge.value(0.923),
            @bridge.value(0.264),
            @bridge.value(-@bridge.number(@bridge.value(0.307))),
          ]),
        ]),
        @bridge.value(0.011),
      ])
      |> ignore
    }
    let v_witness : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_station,
          @bridge.value("amber"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.075),
          @bridge.value(0.025),
          @bridge.value("z"),
        ]),
      ],
    )
    @bridge.put(
      v_witness,
      "name",
      @bridge.value("AD830Plus visible harness inspection mark"),
    )
    |> ignore
    @bridge.put(v_witness, "visible", @bridge.value(false)) |> ignore
    return @bridge.invoke(@equipment_support.required(bindings, "part"), [
      @bridge.value("AD830 Plus 维修舱"),
      @bridge.value(
        "按同型号开舱照片查看双风扇模块、两组抽屉、插头与线槽。标记依次沿六束可见线缆移动。",
      ),
      @bridge.list([
        v_x,
        @bridge.value(1.16),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
      @bridge.value((
        v_t : @bridge.V,
        _v__running : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        @bridge.put(
          @equipment_support.required(v_station, "position"),
          "z",
          @bridge.value(
            @bridge.number(v_seated_z) -
            @bridge.number(
              if @bridge.truth(v_selected) {
                @bridge.value(
                  @bridge.number(@bridge.value(0.25)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                )
              } else {
                @bridge.value(0)
              },
            ),
          ),
        )
        |> ignore
        @bridge.put(v_witness, "visible", @bridge.value(false)) |> ignore
        @bridge.call(
          @equipment_support.required(v_witness, "position"),
          "set",
          [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
        )
        |> ignore
        @bridge.missing
      }),
      @bridge.value((v_p : @bridge.V) => {
        let v_progress : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "min",
          [
            @bridge.value(
              @bridge.number(v_p) * @bridge.number(@bridge.value(6)),
            ),
            @bridge.value(5.999),
          ],
        )
        let v_index : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "floor",
          [v_progress],
        )
        @bridge.put(v_witness, "visible", @bridge.value(true)) |> ignore
        @bridge.call(
          @equipment_support.required(v_witness, "position"),
          "copy",
          [
            @equipment_shapes.dispatch_get_point_at(
              @equipment_support.required(v_harnesses, @bridge.text(v_index)),
              "getPointAt",
              [
                @bridge.value(
                  @bridge.number(v_progress) - @bridge.number(v_index),
                ),
              ],
            ),
          ],
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_witness, "position"),
          "z",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_witness, "position"),
                "z",
              ),
            ) -
            @bridge.number(@bridge.value(0.043)),
          ),
        )
        |> ignore
        @bridge.missing
      }),
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(0.19),
        @bridge.value(0.96),
        @bridge.value(-@bridge.number(@bridge.value(4.36))),
      ]),
    ])
  })
  v_dfd_frame_handling.val = @bridge.value((v_root : @bridge.V, v_x : @bridge.V) => {
    let v_cassette : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_align : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_spinner : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cut : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_film_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stops : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_spin_chuck : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pedestal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_heads : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_plate : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place_arm : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run : Ref[@bridge.V] = Ref(@bridge.missing)
    v_place_frame.val = @bridge.value((v_target : @bridge.V, v_y : @bridge.V) => {
      let v_frame : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          v_film_frame.val,
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "steel",
          ),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_frame, "rotation"),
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
      @bridge.put(@equipment_support.required(v_frame, "position"), "y", v_y)
      |> ignore
      @bridge.call(v_target, "add", [v_frame]) |> ignore
      @bridge.missing
    })
    v_place_arm.val = @bridge.value((v_index : @bridge.V, v_target : @bridge.V) => {
      let group_15820 : @bridge.V = @equipment_support.required(
        v_heads.val,
        @bridge.text(v_index),
      )
      let v_head : @bridge.V = @equipment_support.required(group_15820, "head")
      let v_boom : @bridge.V = @equipment_support.required(group_15820, "boom")
      let v_fork : @bridge.V = @equipment_support.required(group_15820, "fork")
      @bridge.call(@equipment_support.required(v_head, "position"), "set", [
        @equipment_support.required(
          @equipment_support.required(v_pedestal.val, "position"),
          "x",
        ),
        @bridge.value(
          @bridge.number(@equipment_support.required(v_target, "y")) -
          @bridge.number(@bridge.value(0.012)),
        ),
        @equipment_support.required(
          @equipment_support.required(v_pedestal.val, "position"),
          "z",
        ),
      ])
      |> ignore
      let v_dx : @bridge.V = @bridge.value(
        @bridge.number(@equipment_support.required(v_target, "x")) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_head, "position"),
            "x",
          ),
        ),
      )
      let v_dz : @bridge.V = @bridge.value(
        @bridge.number(@equipment_support.required(v_target, "z")) -
        @bridge.number(
          @equipment_support.required(
            @equipment_support.required(v_head, "position"),
            "z",
          ),
        ),
      )
      let v_distance : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "hypot",
        [v_dx, v_dz],
      )
      @bridge.put(
        @equipment_support.required(v_head, "rotation"),
        "y",
        @bridge.call(@bridge.global("Math"), "atan2", [
          @bridge.value(-@bridge.number(v_dx)),
          @bridge.value(-@bridge.number(v_dz)),
        ]),
      )
      |> ignore
      let v_reach : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0.12),
        @bridge.value(
          @bridge.number(v_distance) - @bridge.number(@bridge.value(0.42)),
        ),
      ])
      @bridge.put(
        @equipment_support.required(v_boom, "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.5)))) *
          @bridge.number(v_reach),
        ),
      )
      |> ignore
      @bridge.put(@equipment_support.required(v_boom, "scale"), "z", v_reach)
      |> ignore
      @bridge.put(
        @equipment_support.required(v_fork, "position"),
        "z",
        @bridge.value(-@bridge.number(v_distance)),
      )
      |> ignore
      @bridge.missing
    })
    v_run.val = @bridge.value((v_p : @bridge.V) => {
      let v_elevator : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_p,
            @bridge.value(0.01),
            @bridge.value(0.12),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_p,
            @bridge.value(0.92),
            @bridge.value(1),
          ]),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_cassette.val, "position"),
        "y",
        @bridge.add(
          @bridge.value(0.73),
          @bridge.value(
            @bridge.number(@bridge.value(0.22)) * @bridge.number(v_elevator),
          ),
        ),
      )
      |> ignore
      let v_origin : @bridge.V = @bridge.call(
        @bridge.call(
          @equipment_support.required(v_cassette.val, "position"),
          "clone",
          [],
        ),
        "add",
        [
          @bridge.invoke(@equipment_support.required(bindings, "point"), [
            @bridge.value(0),
            @bridge.value(0.017),
            @bridge.value(0),
          ]),
        ],
      )
      let v_at : @bridge.V = @bridge.call(
        @equipment_support.required(v_plate.val, "position"),
        "copy",
        [v_origin],
      )
      let v_approach : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_p,
            @bridge.value(0.33),
            @bridge.value(0.39),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_p,
            @bridge.value(0.43),
            @bridge.value(0.49),
          ]),
        ),
      )
      @bridge.call(v_stops.val, "forEach", [
        @bridge.value((v_jaw : @bridge.V, v_index : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_jaw, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                if @bridge.truth(v_index) {
                  @bridge.value(0.543)
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(0.543)))
                },
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.11)) *
                      @bridge.number(v_approach),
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
      let v_spinning : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "ease"),
        [v_p, @bridge.value(0.72), @bridge.value(0.89)],
      )
      @bridge.put(
        @equipment_support.required(v_spin_chuck.val, "rotation"),
        "y",
        @bridge.put(
          @equipment_support.required(v_plate.val, "rotation"),
          "y",
          @bridge.value(0),
        ),
      )
      |> ignore
      let v_parked : @bridge.V = @bridge.list([
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.9),
          @bridge.value(1.07),
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
        ]),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.92),
          @bridge.value(1.54),
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
        ]),
      ])
      let v_steps : @bridge.V = @bridge.list([
        @bridge.list([
          @bridge.value(0.13),
          @bridge.value(0.29),
          v_origin,
          @equipment_support.required(v_align.val, "position"),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.45),
          @bridge.value(0.58),
          @equipment_support.required(v_align.val, "position"),
          v_cut.val,
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value(0.61),
          @bridge.value(0.72),
          v_cut.val,
          @equipment_support.required(v_spinner.val, "position"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value(0.89),
          @bridge.value(0.97),
          @equipment_support.required(v_spinner.val, "position"),
          v_origin,
          @bridge.value(0),
        ]),
      ])
      for item_16965 in @bridge.entries(v_steps) {
        let group_16976 : @bridge.V = item_16965
        let v_start : @bridge.V = @equipment_support.required(group_16976, "0")
        let v_end : @bridge.V = @equipment_support.required(group_16976, "1")
        let v_from : @bridge.V = @equipment_support.required(group_16976, "2")
        let v_to : @bridge.V = @equipment_support.required(group_16976, "3")
        let v_index : @bridge.V = @equipment_support.required(group_16976, "4")
        if @bridge.truth(@bridge.value(@bridge.compare(v_p, v_start, "<"))) {
          break
        }
        let v_t : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "ease"),
          [v_p, v_start, v_end],
        )
        @bridge.call(@bridge.call(v_at, "copy", [v_from]), "lerp", [v_to, v_t])
        |> ignore
        @bridge.put(
          v_at,
          "y",
          @bridge.add(
            @equipment_support.required(v_at, "y"),
            @bridge.value(
              @bridge.number(@bridge.value(0.25)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_t) *
                    @bridge.number(
                      @equipment_support.required(@bridge.global("Math"), "PI"),
                    ),
                  ),
                ]),
              ),
            ),
          ),
        )
        |> ignore
        if @bridge.truth(@bridge.value(@bridge.compare(v_p, v_end, "<="))) {
          @bridge.put(v_parked, @bridge.text(v_index), v_at) |> ignore
        }
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.72), ">=")),
            () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.89), "<=")),
          ),
        ) {
        @bridge.put(
          @equipment_support.required(v_spin_chuck.val, "rotation"),
          "y",
          @bridge.put(
            @equipment_support.required(v_plate.val, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_spinning) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(6)),
            ),
          ),
        )
        |> ignore
      }
      @bridge.call(v_parked, "forEach", [
        @bridge.value((v_target : @bridge.V, v_index : @bridge.V) => {
          @bridge.invoke(v_place_arm.val, [v_index, v_target])
        }),
      ])
      |> ignore
      @bridge.missing
    })
    let v_module : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("DFD6363 stacked frame handling"), v_x],
    )
    v_cassette.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_module,
        @bridge.value("DFD6363 cassette elevator"),
        @bridge.value(-@bridge.number(@bridge.value(0.55))),
        @bridge.value(0.73),
        @bridge.value(1.62),
      ],
    )
    v_align.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_module,
        @bridge.value("DFD6363 pre-alignment table"),
        @bridge.value(0.91),
        @bridge.value(0.84),
        @bridge.value(1.2),
      ],
    )
    v_spinner.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_module,
        @bridge.value("DFD6363 spinner and drain"),
        @bridge.value(1.025),
        @bridge.value(1.035),
        @bridge.value(-@bridge.number(@bridge.value(0.73))),
      ],
    )
    v_cut.val = @bridge.invoke(@equipment_support.required(bindings, "point"), [
      @bridge.value(0),
      @bridge.value(1.215),
      @bridge.value(0.28),
    ])
    let v_frame_outer : @bridge.V = @bridge.value(0.47)
    let v_frame_flat : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_frame_outer) * @bridge.number(@bridge.value(380)),
        ),
      ) /
      @bridge.number(@bridge.value(400)),
    )
    let v_frame_inner : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_frame_outer) * @bridge.number(@bridge.value(350)),
        ),
      ) /
      @bridge.number(@bridge.value(400)),
    )
    let v_frame_shape : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(64))]),
          @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
            let v_a : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_index) /
                      @bridge.number(@bridge.value(64)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            )
            let v_x : @bridge.V = @bridge.call(@bridge.global("Math"), "cos", [
              v_a,
            ])
            let v_z : @bridge.V = @bridge.call(@bridge.global("Math"), "sin", [
              v_a,
            ])
            let v_radius : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "min",
              [
                v_frame_outer,
                @bridge.value(
                  @bridge.number(v_frame_flat) /
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.call(@bridge.global("Math"), "abs", [v_x]),
                      @bridge.call(@bridge.global("Math"), "abs", [v_z]),
                    ]),
                  ),
                ),
              ],
            )
            return @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [
                @bridge.value(@bridge.number(v_radius) * @bridge.number(v_x)),
                @bridge.value(@bridge.number(v_radius) * @bridge.number(v_z)),
              ],
            )
          }),
        ]),
      ],
    )
    @bridge.call(@equipment_support.required(v_frame_shape, "holes"), "push", [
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
          v_frame_inner,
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
    v_film_frame.val = @equipment_shapes.extrude(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        v_frame_shape,
        @bridge.object([
          (
            "depth",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_frame_outer) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(1.5)),
                ),
              ) /
              @bridge.number(@bridge.value(400)),
            ),
          ),
          ("bevelEnabled", @bridge.value(false)),
          ("curveSegments", @bridge.value(24)),
        ]),
      ],
    )
    for
      item_13647 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_13647
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_module,
        @bridge.value("frame"),
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_cassette.val, "position"),
            "x",
          ),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.51)),
          ),
        ),
        @bridge.value(0.63),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_cassette.val, "position"),
              "z",
            ),
          ) -
          @bridge.number(@bridge.value(0.41)),
        ),
        @bridge.value(0.14),
        @bridge.value(0.98),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_module,
        @bridge.value("steel"),
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_cassette.val, "position"),
            "x",
          ),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.51)),
          ),
        ),
        @bridge.value(0.69),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(v_cassette.val, "position"),
              "z",
            ),
          ) -
          @bridge.number(@bridge.value(0.369)),
        ),
        @bridge.value(0.073),
        @bridge.value(0.94),
        @bridge.value(0.074),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_cassette.val,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.51)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.14))),
        @bridge.value(0),
        @bridge.value(0.15),
        @bridge.value(0.22),
        @bridge.value(0.91),
      ])
      |> ignore
      {
        let mut v_tier : @bridge.V = @bridge.value(0)
        let mut first_13936 = true
        while true {
          if first_13936 {
            first_13936 = false
          } else {
            ({
              let prior = v_tier
              ({
                v_tier = @bridge.add(v_tier, @bridge.value(1))
                v_tier
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_tier, @bridge.value(5), "<")),
            ) {
            break
          }
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_cassette.val,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.447)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.094))),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_tier) * @bridge.number(@bridge.value(0.057)),
                ),
              ),
            ),
            @bridge.value(0),
            @bridge.value(0.127),
            @bridge.value(0.029),
            @bridge.value(0.91),
          ])
          |> ignore
        }
      }
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_cassette.val,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.444)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.005))),
        @bridge.value(0),
        @bridge.value(0.084),
        @bridge.value(0.029),
        @bridge.value(0.91),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_cassette.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.398))),
      @bridge.value(0),
      @bridge.value(1.11),
      @bridge.value(0.105),
      @bridge.value(1.07),
    ])
    |> ignore
    {
      let mut v_tier : @bridge.V = @bridge.value(0)
      let mut first_14167 = true
      while true {
        if first_14167 {
          first_14167 = false
        } else {
          ({
            let prior = v_tier
            ({
              v_tier = @bridge.add(v_tier, @bridge.value(1))
              v_tier
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_tier, @bridge.value(4), "<")),
          ) {
          break
        }
        @bridge.invoke(v_place_frame.val, [
          v_cassette.val,
          @bridge.value(
            @bridge.number(
              @bridge.value(-@bridge.number(@bridge.value(0.0795))),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_tier) * @bridge.number(@bridge.value(0.057)),
              ),
            ),
          ),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_align.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0),
      @bridge.value(1.13),
      @bridge.value(0.37),
      @bridge.value(1.1),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_align.val,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.0525))),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.09),
    ])
    |> ignore
    v_stops.val = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_jaw : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_align.val,
              @bridge.value("DFD6363 edge-centering finger"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.53)),
              ),
              @bridge.value(0),
              @bridge.value(0),
            ],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_jaw,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.013))),
            @bridge.value(0),
            @bridge.value(0.105),
            @bridge.value(0.09),
            @bridge.value(0.27),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_jaw,
            @bridge.value("charcoal"),
            @bridge.value(0),
            @bridge.value(0.035),
            @bridge.value(0),
            @bridge.value(0.073),
            @bridge.value(0.088),
          ])
          |> ignore
          return v_jaw
        }),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spinner.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.24))),
      @bridge.value(0),
      @bridge.value(1.17),
      @bridge.value(0.4),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_spinner.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.026))),
      @bridge.value(0),
      @bridge.value(1.1),
    ])
    |> ignore
    v_spin_chuck.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_spinner.val, @bridge.value("DFD6363 spinner spindle")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spin_chuck.val,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.0485))),
      @bridge.value(0),
      @bridge.value(0.78),
      @bridge.value(0.082),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_spin_chuck.val,
      @bridge.value("cyan"),
      @bridge.value(0.28),
      @bridge.value(-@bridge.number(@bridge.value(0.009))),
      @bridge.value(0),
      @bridge.value(0.112),
      @bridge.value(0.027),
      @bridge.value(0.115),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_spinner.val,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.value(0.43),
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
        @bridge.value(-@bridge.number(@bridge.value(0.16))),
      ]),
      @bridge.list([
        @bridge.value(0.43),
        @bridge.value(-@bridge.number(@bridge.value(0.67))),
        @bridge.value(-@bridge.number(@bridge.value(0.39))),
      ]),
      @bridge.value(0.086),
    ])
    |> ignore
    v_pedestal.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_module,
        @bridge.value("Stacked handling arm pivots"),
        @bridge.value(1.49),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1.36))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_pedestal.val,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.85),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(1.04),
    ])
    |> ignore
    v_heads.val = @bridge.call(
      @bridge.list([@bridge.value(0), @bridge.value(1)]),
      "map",
      [
        @bridge.value((v_index : @bridge.V) => {
          let v_head : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_module,
              if @bridge.truth(v_index) {
                @bridge.value("DFD6363 upper frame handling arm")
              } else {
                @bridge.value("DFD6363 lower frame handling arm")
              },
            ],
          )
          let v_boom : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_head,
                @bridge.value("steelDark"),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.19),
                @bridge.value(0.1),
                @bridge.value(1),
              ]),
            ],
          )
          let v_fork : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [v_head, @bridge.value("Frame support fork")],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_fork,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.029))),
            @bridge.value(0.365),
            @bridge.value(0.96),
            @bridge.value(0.057),
            @bridge.value(0.11),
          ])
          |> ignore
          for
            item_15311 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(1),
              ]),
            ) {
            let v_side : @bridge.V = item_15311
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_fork,
              @bridge.value("steel"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.423)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.035))),
              @bridge.value(0.065),
              @bridge.value(0.13),
              @bridge.value(0.056),
              @bridge.value(0.6),
            ])
            |> ignore
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_fork,
              @bridge.value("charcoal"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.423)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.001))),
              @bridge.value(-@bridge.number(@bridge.value(0.159))),
              @bridge.value(0.041),
              @bridge.value(0.011),
              @bridge.value(0.058),
            ])
            |> ignore
          }
          return @bridge.object([
            ("head", v_head),
            ("boom", v_boom),
            ("fork", v_fork),
          ])
        }),
      ],
    )
    v_plate.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_module, @bridge.value("DFD6363 handler wafer in film frame")],
    )
    @bridge.invoke(v_place_frame.val, [
      v_plate.val,
      @bridge.value(-@bridge.number(@bridge.value(0.0075))),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_plate.val,
      @bridge.value("blue"),
      @bridge.value(0),
      @bridge.value(0.001),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_frame_outer) * @bridge.number(@bridge.value(2)),
          ),
        ) *
        @bridge.number(@bridge.value(0.975)),
      ),
      @bridge.value(0.006),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_plate.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.013),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_frame_outer) * @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(@bridge.value(300)),
          ),
        ) /
        @bridge.number(@bridge.value(400)),
      ),
      @bridge.value(0.024),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_plate.val,
      @bridge.value("charcoal"),
      @bridge.value(0.327),
      @bridge.value(0.027),
      @bridge.value(0),
      @bridge.value(0.043),
      @bridge.value(0.008),
      @bridge.value(0.086),
    ])
    |> ignore
    return @bridge.object([("module", v_module), ("run", v_run.val)])
  })
  v_dfd_rated_axes.val = @bridge.value((v_root : @bridge.V, v_shell : @bridge.V) => {
    let v_travel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stroke : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_blade : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wafer_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_table : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rotary : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cutters : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pose : Ref[@bridge.V] = Ref(@bridge.missing)
    v_pose.val = @bridge.value((
      v_feed : @bridge.V,
      v_indexed : @bridge.V,
      v_penetration : @bridge.V,
      v_angle : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_lift : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
      @bridge.put(
        @equipment_support.required(v_table.val, "position"),
        "z",
        @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_travel.val))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(v_travel.val) / @bridge.number(@bridge.value(2)),
          ),
          v_feed,
        ]),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_rotary.val, "rotation"),
        "y",
        v_angle,
      )
      |> ignore
      for item_19351 in @bridge.entries(v_cutters.val) {
        let group_19361 : @bridge.V = item_19351
        let v_indexing : @bridge.V = @equipment_support.required(
          group_19361, "indexing",
        )
        let v_vertical : @bridge.V = @equipment_support.required(
          group_19361, "vertical",
        )
        let v_side : @bridge.V = @equipment_support.required(
          group_19361, "side",
        )
        @bridge.put(
          @equipment_support.required(v_indexing, "position"),
          "x",
          @bridge.value(
            @bridge.number(v_side) *
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_travel.val))) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(v_travel.val) /
                  @bridge.number(@bridge.value(2)),
                ),
                v_indexed,
              ]),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_vertical, "position"),
          "y",
          @bridge.add(
            @bridge.add(
              @bridge.add(
                v_wafer_y.val,
                @bridge.value(
                  @bridge.number(v_blade.val) / @bridge.number(@bridge.value(2)),
                ),
              ),
              @bridge.value(
                @bridge.number(v_stroke.val) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(v_penetration),
                  ),
                ),
              ),
            ),
            v_lift,
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
    let v_station : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("DFD6363 rated axis travel")],
    )
    @bridge.put(v_station, "visible", @bridge.value(false)) |> ignore
    v_travel.val = @bridge.value(
      @bridge.number(@bridge.value(0.31)) * @bridge.number(@bridge.value(4)),
    )
    v_stroke.val = @bridge.value(
      @bridge.number(@bridge.value(0.0147)) * @bridge.number(@bridge.value(4)),
    )
    v_blade.val = @bridge.value(
      @bridge.number(@bridge.value(0.0508)) * @bridge.number(@bridge.value(4)),
    )
    v_wafer_y.val = @bridge.value(0.779)
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_station,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(2.44),
      @bridge.value(2.43),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
      v_station,
      @bridge.value(0),
      @bridge.value(0.58),
      @bridge.value(0),
      @bridge.value(0.82),
      @bridge.value(1.88),
    ])
    |> ignore
    v_table.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station,
        @bridge.value("DFD6363 X cutting table"),
        @bridge.value(0),
        @bridge.value(0.704),
      ],
    )
    for
      item_17846 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
          @bridge.value(0.41),
        ]),
      ) {
      let v_x : @bridge.V = item_17846
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_table.val,
        @bridge.value("steelDark"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.02))),
        @bridge.value(0),
        @bridge.value(0.213),
        @bridge.value(0.067),
        @bridge.value(0.44),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_table.val,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(0.019),
      @bridge.value(0),
      @bridge.value(1.31),
      @bridge.value(0.073),
    ])
    |> ignore
    v_rotary.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_table.val, @bridge.value("DFD6363 theta table")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_rotary.val,
      @bridge.value("blue"),
      @bridge.value(0),
      @bridge.value(0.062),
      @bridge.value(0),
      @bridge.value(1.2),
      @bridge.value(0.026),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_rotary.val,
      @bridge.value("steel"),
      @bridge.value(0.35),
      @bridge.value(0.076),
      @bridge.value(0),
      @bridge.value(0.155),
      @bridge.value(0.007),
      @bridge.value(0.048),
    ])
    |> ignore
    for
      item_18114 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_travel.val))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(v_travel.val) / @bridge.number(@bridge.value(2)),
          ),
        ]),
      ) {
      let v_z : @bridge.V = item_18114
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_station,
        @bridge.value("amber"),
        @bridge.value(0.66),
        @bridge.value(0.539),
        v_z,
        @bridge.value(0.096),
        @bridge.value(0.016),
        @bridge.value(0.026),
      ])
      |> ignore
    }
    for
      item_18202 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.05))),
          @bridge.value(1.05),
        ]),
      ) {
      let v_x : @bridge.V = item_18202
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_station,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.974),
        @bridge.value(-@bridge.number(@bridge.value(0.31))),
        @bridge.value(0.123),
        @bridge.value(0.79),
        @bridge.value(0.89),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(1.382),
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
      @bridge.value(2.22),
      @bridge.value(0.138),
      @bridge.value(0.747),
    ])
    |> ignore
    v_cutters.val = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_index : @bridge.V) => {
          let v_station_z : @bridge.V = @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.152)),
          )
          @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
            v_station,
            @bridge.value(0),
            @bridge.value(1.267),
            v_station_z,
            @bridge.value(0.174),
            @bridge.value(1.87),
            @bridge.value("x"),
          ])
          |> ignore
          for
            item_18464 in @bridge.entries(
              @bridge.list([
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_travel.val))) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(v_travel.val) /
                  @bridge.number(@bridge.value(2)),
                ),
              ]),
            ) {
            let v_x : @bridge.V = item_18464
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_station,
              @bridge.value("amber"),
              v_x,
              @bridge.value(1.323),
              v_station_z,
              @bridge.value(0.022),
              @bridge.value(0.018),
              @bridge.value(0.079),
            ])
            |> ignore
          }
          let v_indexing : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_station,
              @bridge.add(
                @bridge.add(
                  @bridge.value("DFD6363 Y"),
                  @bridge.add(v_index, @bridge.value(1)),
                ),
                @bridge.value(" indexing head"),
              ),
              @bridge.value(0),
              @bridge.value(0),
              v_station_z,
            ],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_indexing,
            @bridge.value("steelDark"),
            @bridge.value(0),
            @bridge.value(1.204),
            @bridge.value(0),
            @bridge.value(0.176),
            @bridge.value(0.148),
            @bridge.value(0.27),
          ])
          |> ignore
          for
            item_18704 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.062))),
                @bridge.value(0.062),
              ]),
            ) {
            let v_x : @bridge.V = item_18704
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_indexing,
              @bridge.value("steel"),
              v_x,
              @bridge.value(1.063),
              @bridge.value(0),
              @bridge.value(0.035),
              @bridge.value(0.188),
              @bridge.value(0.071),
            ])
            |> ignore
          }
          let v_vertical : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_indexing,
              @bridge.add(
                @bridge.add(
                  @bridge.value("DFD6363 Z"),
                  @bridge.add(v_index, @bridge.value(1)),
                ),
                @bridge.value(" spindle carriage"),
              ),
              @bridge.value(0),
              @bridge.add(
                @bridge.add(
                  v_wafer_y.val,
                  @bridge.value(
                    @bridge.number(v_blade.val) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                v_stroke.val,
              ),
              @bridge.value(0),
            ],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_vertical,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(0.142),
            @bridge.value(0),
            @bridge.value(0.173),
            @bridge.value(0.176),
            @bridge.value(0.174),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_vertical,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.083)),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.133),
            @bridge.value(0.2),
            @bridge.value("x"),
          ])
          |> ignore
          let v_wheel : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "drum"), [
                v_vertical,
                @bridge.value("charcoal"),
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.206)),
                ),
                @bridge.value(0),
                @bridge.value(0),
                v_blade.val,
                @bridge.value(0.01),
                @bridge.value("x"),
              ]),
            ],
          )
          @bridge.put(
            v_wheel,
            "name",
            @bridge.add(
              @bridge.value("DFD6363 2-inch dicing wheel "),
              @bridge.add(v_index, @bridge.value(1)),
            ),
          )
          |> ignore
          return @bridge.object([
            ("indexing", v_indexing),
            ("vertical", v_vertical),
            ("side", v_side),
          ])
        }),
      ],
    )
    let v_view : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "point"),
      [@bridge.value(1.6), @bridge.value(2.66), @bridge.value(4.5)],
    )
    return @bridge.invoke(@equipment_support.required(bindings, "part"), [
      @bridge.value("DFD6363 标称轴行程"),
      @bridge.value(
        "按厂商尺寸比较 300 mm 晶圆、310 mm 切削轴行程和 2 英寸刀轮。双头各自横向走位，Z 轴 14.7 mm 示范从抬起到晶圆面。",
      ),
      @bridge.list([@bridge.value(0), @bridge.value(0.96), @bridge.value(0)]),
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
        @bridge.invoke(v_pose.val, [
          @bridge.value(0.52),
          @bridge.value(0.66),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(0.4)) *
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
        let v_feed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.06),
              @bridge.value(0.3),
            ]),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.32),
                  @bridge.value(0.45),
                ]),
              ) *
              @bridge.number(@bridge.value(0.5)),
            ),
          ),
        )
        let v_indexed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.38),
              @bridge.value(0.59),
            ]),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.61),
                  @bridge.value(0.72),
                ]),
              ) *
              @bridge.number(@bridge.value(0.5)),
            ),
          ),
        )
        let v_penetration : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "ease"),
          [v_p, @bridge.value(0.73), @bridge.value(0.89)],
        )
        let v_turn : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(
                      @equipment_support.required(bindings, "ease"),
                      [v_p, @bridge.value(0.45), @bridge.value(0.69)],
                    ),
                  ) *
                  @bridge.number(@bridge.value(380)),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(180)),
        )
        @bridge.invoke(v_pose.val, [v_feed, v_indexed, v_penetration, v_turn])
        |> ignore
        @bridge.missing
      }),
      v_view,
    ])
  })
  v_make_blade_changer.val = @bridge.value((v_parent : @bridge.V) => {
    let v_station : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_home_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stocker_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pocket_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_thickness : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_hole : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_blade_radius : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_spindle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_indexer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_make_blade : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pockets : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_used : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fresh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_beam : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_seat : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pose : Ref[@bridge.V] = Ref(@bridge.missing)
    v_make_blade.val = @bridge.value((v_name : @bridge.V, v_color : @bridge.V) => {
      let v_blade : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [v_station.val, v_name],
      )
      @bridge.put(
        @bridge.invoke(v_spindle_ring.val, [
          v_blade,
          @bridge.value("charcoal"),
          @bridge.value(0),
          v_thickness.val,
          @bridge.value(0.184),
          v_blade_radius.val,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ]),
        "name",
        @bridge.value("ABC blade edge"),
      )
      |> ignore
      @bridge.invoke(v_spindle_ring.val, [
        v_blade,
        @bridge.value("steel"),
        @bridge.value(0),
        v_thickness.val,
        @bridge.value(0.118),
        @bridge.value(0.184),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        ),
      ])
      |> ignore
      @bridge.invoke(v_spindle_ring.val, [
        v_blade,
        v_color,
        @bridge.value(0),
        v_thickness.val,
        v_hole.val,
        @bridge.value(0.118),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        ),
      ])
      |> ignore
      for
        item_22974 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(0.14), @bridge.value(0.055)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.06))),
              @bridge.value(0.14),
            ]),
          ]),
        ) {
        let group_22985 : @bridge.V = item_22974
        let v_y : @bridge.V = @equipment_support.required(group_22985, "0")
        let v_z : @bridge.V = @equipment_support.required(group_22985, "1")
        for
          item_23027 in @bridge.entries(
            @bridge.call(
              @bridge.list([
                @bridge.value("1110"),
                @bridge.value("1011"),
                @bridge.value("1110"),
                @bridge.value("0101"),
              ]),
              "entries",
              [],
            ),
          ) {
          let group_23038 : @bridge.V = item_23027
          let v_row : @bridge.V = @equipment_support.required(group_23038, "0")
          let v_bits : @bridge.V = @equipment_support.required(group_23038, "1")
          for
            item_23103 in @bridge.entries(
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_bits]),
                  ]),
                ),
                "entries",
                [],
              ),
            ) {
            let group_23114 : @bridge.V = item_23103
            let v_col : @bridge.V = @equipment_support.required(
              group_23114, "0",
            )
            let v_bit : @bridge.V = @equipment_support.required(
              group_23114, "1",
            )
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_bit, @bridge.value("1"))),
              ) {
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_blade,
                @bridge.value("charcoal"),
                @bridge.value(-@bridge.number(@bridge.value(0.013))),
                @bridge.add(
                  v_y,
                  @bridge.value(
                    @bridge.number(v_row) * @bridge.number(@bridge.value(0.004)),
                  ),
                ),
                @bridge.add(
                  v_z,
                  @bridge.value(
                    @bridge.number(v_col) * @bridge.number(@bridge.value(0.004)),
                  ),
                ),
                @bridge.value(0.001),
                @bridge.value(0.0036),
                @bridge.value(0.0036),
              ])
              |> ignore
            }
          }
        }
      }
      return v_blade
    })
    v_seat.val = @bridge.value((
      v_blade : @bridge.V,
      v_host : @bridge.V,
      v_x : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @equipment_support.required(v_blade, "parent"),
              v_host,
            ),
          ),
        ) {
        @bridge.call(v_host, "add", [v_blade]) |> ignore
      }
      @bridge.call(@equipment_support.required(v_blade, "position"), "set", [
        v_x,
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    })
    v_pose.val = @bridge.value((v_p : @bridge.V, arg_1 : @bridge.V) => {
      let v_disassembly : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(0)
      })
      let v_travel : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.04),
                  @bridge.value(0.18),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.26),
                  @bridge.value(0.36),
                ]),
              ),
            ),
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.57),
              @bridge.value(0.69),
            ]),
          ),
        ) -
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_p,
            @bridge.value(0.77),
            @bridge.value(0.89),
          ]),
        ),
      )
      @bridge.put(
        @equipment_support.required(v_spindle.val, "position"),
        "x",
        @bridge.value(
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
              v_home_x.val,
              @bridge.value(
                @bridge.number(@bridge.add(v_stocker_x.val, v_pocket_x.val)) -
                @bridge.number(v_thickness.val),
              ),
              v_travel,
            ]),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.16)) *
              @bridge.number(v_disassembly),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_indexer.val, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_step.val))) *
          @bridge.number(
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_p,
              @bridge.value(0.39),
              @bridge.value(0.56),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.invoke(v_seat.val, [
        v_used.val,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.22), "<")),
          ) {
          v_spindle.val
        } else {
          @equipment_support.required(
            v_pockets.val,
            @bridge.text(@bridge.value(0)),
          )
        },
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.22), "<")),
          ) {
          @bridge.value(
            @bridge.number(v_thickness.val) / @bridge.number(@bridge.value(2)),
          )
        } else {
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_thickness.val))) /
            @bridge.number(@bridge.value(2)),
          )
        },
      ])
      |> ignore
      @bridge.invoke(v_seat.val, [
        v_fresh.val,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.73), "<")),
          ) {
          @equipment_support.required(
            v_pockets.val,
            @bridge.text(@bridge.value(1)),
          )
        } else {
          v_spindle.val
        },
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.73), "<")),
          ) {
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_thickness.val))) /
            @bridge.number(@bridge.value(2)),
          )
        } else {
          @bridge.value(
            @bridge.number(v_thickness.val) / @bridge.number(@bridge.value(2)),
          )
        },
      ])
      |> ignore
      @bridge.put(
        v_beam.val,
        "visible",
        @bridge.value(@bridge.compare(v_p, @bridge.value(0.96), ">=")),
      )
      |> ignore
      @bridge.missing
    })
    v_station.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_parent, @bridge.value("DFD6363 ABC one-axis cutaway")],
    )
    v_home_x.val = @bridge.value(-@bridge.number(@bridge.value(0.77)))
    let v_spindle_y : @bridge.V = @bridge.value(1.82)
    let v_radius : @bridge.V = @bridge.value(0.52)
    v_stocker_x.val = @bridge.value(0.26)
    v_pocket_x.val = @bridge.value(-@bridge.number(@bridge.value(0.13)))
    v_step.val = @bridge.value(
      @bridge.number(@equipment_support.required(@bridge.global("Math"), "PI")) /
      @bridge.number(@bridge.value(3)),
    )
    v_thickness.val = @bridge.value(0.026)
    v_hole.val = @bridge.value(0.064)
    v_blade_radius.val = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(50.8)) *
          @bridge.number(@bridge.value(0.008)),
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_station.val,
      @bridge.value(-@bridge.number(@bridge.value(0.26))),
      @bridge.value(0.08),
      @bridge.value(2.88),
      @bridge.value(2.32),
    ])
    |> ignore
    let v_holder : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station.val,
        @bridge.value("ABC spindle guide and guard"),
        @bridge.value(-@bridge.number(@bridge.value(0.82))),
        v_spindle_y,
        @bridge.value(-@bridge.number(@bridge.value(0.25))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_holder,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(-@bridge.number(@bridge.value(0.56))),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(0.25),
      @bridge.value(1.48),
      @bridge.value(0.58),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_holder,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0.25),
      @bridge.value(-@bridge.number(@bridge.value(0.17))),
      @bridge.value(0.93),
      @bridge.value(0.15),
      @bridge.value(0.6),
    ])
    |> ignore
    for
      item_20774 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.22))),
          @bridge.value(0.22),
        ]),
      ) {
      let v_y : @bridge.V = item_20774
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_holder,
        @bridge.value("steelDark"),
        @bridge.value(-@bridge.number(@bridge.value(0.03))),
        v_y,
        @bridge.value(0),
        @bridge.value(1.34),
        @bridge.value(0.046),
        @bridge.value(0.073),
      ])
      |> ignore
    }
    v_spindle.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station.val,
        @bridge.value("ABC exchange spindle"),
        v_home_x.val,
        v_spindle_y,
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_spindle.val,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.43))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0.28),
      @bridge.value(0.44),
      @bridge.value(0.28),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle.val,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.34))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.33),
      @bridge.value(0.57),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle.val,
      @bridge.value("steelDark"),
      @bridge.value(-@bridge.number(@bridge.value(0.128))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0.12),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v_spindle_ring.val, [
        v_spindle.val,
        @bridge.value("steel"),
        @bridge.value(-@bridge.number(@bridge.value(0.037))),
        @bridge.value(0.074),
        v_hole.val,
        @bridge.value(0.173),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        ),
      ]),
      "name",
      @bridge.value("ABC spindle seating face"),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle.val,
      @bridge.value("steelDark"),
      @bridge.value(0.036),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.119),
      @bridge.value(0.13),
      @bridge.value("x"),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_21226 = true
      while true {
        if first_21226 {
          first_21226 = false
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
        let v_tab : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [v_spindle.val, @bridge.value("ABC exchange head tab")],
        )
        @bridge.put(
          @equipment_support.required(v_tab, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(v_step.val),
          ),
        )
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_tab,
          @bridge.value("steel"),
          @bridge.value(-@bridge.number(@bridge.value(0.09))),
          @bridge.value(0.126),
          @bridge.value(0),
          @bridge.value(0.19),
          @bridge.value(0.058),
          @bridge.value(0.084),
        ])
        |> ignore
      }
    }
    let v_side : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station.val,
        @bridge.value("ABC side panel and stocker bracket"),
        @bridge.value(0.48),
        @bridge.value(0.515),
        @bridge.value(1.02),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_side,
      @bridge.value("steel"),
      @bridge.value(0.08),
      @bridge.value(0.89),
      @bridge.value(0.2),
      @bridge.value(0.72),
      @bridge.value(1.78),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_side,
      @bridge.value("frame"),
      @bridge.value(0.33),
      @bridge.value(0.76),
      @bridge.value(0.01),
      @bridge.value(0.22),
      @bridge.value(1.51),
      @bridge.value(0.33),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_side,
      @bridge.value("steelDark"),
      @bridge.value(0.04),
      @bridge.value(0.38),
      @bridge.value(-@bridge.number(@bridge.value(0.43))),
      @bridge.value(0.3),
      @bridge.value(0.24),
      @bridge.value(0.8),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_side,
      @bridge.value("charcoal"),
      @bridge.value(-@bridge.number(@bridge.value(0.291))),
      @bridge.value(1.21),
      @bridge.value(0.21),
      @bridge.value(0.1),
      @bridge.value(0.023),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_side,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(0.307))),
      @bridge.value(1.21),
      @bridge.value(0.21),
      @bridge.value(0.067),
      @bridge.value(0.024),
      @bridge.value("x"),
    ])
    |> ignore
    let v_lower_fixture : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_side,
        @bridge.value("ABC lower flanged fixture"),
        @bridge.value(-@bridge.number(@bridge.value(0.19))),
        @bridge.value(0.22),
        @bridge.value(-@bridge.number(@bridge.value(0.06))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_lower_fixture,
      @bridge.value("steel"),
      @bridge.value(0.03),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0.36),
      @bridge.value(0.31),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_lower_fixture,
      @bridge.value("steelDark"),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(-@bridge.number(@bridge.value(0.167))),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(0.056),
      @bridge.value(0.36),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_lower_fixture,
      @bridge.value("steelDark"),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.186),
      @bridge.value(0.18),
      @bridge.value("x"),
    ])
    |> ignore
    for
      item_21974 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.149))),
          @bridge.value(-@bridge.number(@bridge.value(0.181))),
          @bridge.value(-@bridge.number(@bridge.value(0.213))),
        ]),
      ) {
      let v_x : @bridge.V = item_21974
      @bridge.invoke(v_spindle_ring.val, [
        v_lower_fixture,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.024),
        @bridge.value(0.061),
        @bridge.value(0.139),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_lower_fixture,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.259))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.077),
      @bridge.value(0.075),
      @bridge.value("x"),
    ])
    |> ignore
    let v_stocker_y : @bridge.V = @bridge.value(
      @bridge.number(v_spindle_y) - @bridge.number(v_radius),
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_station.val,
      @bridge.value("steelDark"),
      @bridge.value(0.72),
      v_stocker_y,
      @bridge.value(0.49),
      @bridge.value(0.22),
      @bridge.value(0.22),
      @bridge.value(1.01),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_station.val,
      @bridge.value("steelDark"),
      @bridge.value(0.53),
      v_stocker_y,
      @bridge.value(0),
      @bridge.value(0.24),
      @bridge.value(0.17),
      @bridge.value("x"),
    ])
    |> ignore
    v_indexer.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_station.val,
        @bridge.value("ABC six-position hub-blade stocker"),
        v_stocker_x.val,
        v_stocker_y,
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_indexer.val,
      @bridge.value("frame"),
      @bridge.value(0.19),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.3),
      @bridge.value(0.084),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_indexer.val,
      @bridge.value("charcoal"),
      @bridge.value(0.139),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.48),
      @bridge.value(0.028),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_spindle_ring.val, [
      v_indexer.val,
      @bridge.value("steelDark"),
      @bridge.value(0.122),
      @bridge.value(0.019),
      @bridge.value(0.181),
      @bridge.value(0.216),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.value(2)) *
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ),
      ),
    ])
    |> ignore
    for
      item_22550 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.059))),
          @bridge.value(0.059),
        ]),
      ) {
      let v_y : @bridge.V = item_22550
      for
        item_22580 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.059))),
            @bridge.value(0.059),
          ]),
        ) {
        let v_z : @bridge.V = item_22580
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_indexer.val,
          @bridge.value("steel"),
          @bridge.value(0.09),
          v_y,
          v_z,
          @bridge.value(0.045),
          @bridge.value(0.056),
          @bridge.value("x"),
        ])
        |> ignore
      }
    }
    v_pockets.val = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_23315 = true
      while true {
        if first_23315 {
          first_23315 = false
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
        let v_spoke : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_indexer.val,
            @bridge.add(
              @bridge.value("ABC stocker mount "),
              @bridge.add(v_i, @bridge.value(1)),
            ),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_spoke, "rotation"),
          "x",
          @bridge.value(@bridge.number(v_i) * @bridge.number(v_step.val)),
        )
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_spoke,
          @bridge.value("steelDark"),
          @bridge.value(0.089),
          @bridge.value(0.373),
          @bridge.value(0),
          @bridge.value(0.105),
          @bridge.value(0.32),
          @bridge.value(0.16),
        ])
        |> ignore
        let v_pocket : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_spoke,
            @bridge.value("ABC spare blade nest"),
            v_pocket_x.val,
            v_radius,
            @bridge.value(0),
          ],
        )
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_pocket,
          @bridge.value("steelDark"),
          @bridge.value(0.158),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.19),
          @bridge.value(0.156),
          @bridge.value("x"),
        ])
        |> ignore
        @bridge.invoke(v_spindle_ring.val, [
          v_pocket,
          @bridge.value("steel"),
          @bridge.value(0.058),
          @bridge.value(0.115),
          @bridge.value(0.069),
          @bridge.value(0.178),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v_spindle_ring.val, [
            v_pocket,
            @bridge.value("steel"),
            @bridge.value(0.012),
            @bridge.value(0.024),
            @bridge.value(0.154),
            @bridge.value(0.178),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ]),
          "name",
          @bridge.add(
            @bridge.value("ABC stocker face "),
            @bridge.add(v_i, @bridge.value(1)),
          ),
        )
        |> ignore
        @bridge.invoke(v_spindle_ring.val, [
          v_pocket,
          @bridge.value("charcoal"),
          @bridge.value(0.044),
          @bridge.value(0.031),
          @bridge.value(0.061),
          @bridge.value(0.075),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ])
        |> ignore
        @bridge.invoke(v_spindle_ring.val, [
          v_pocket,
          @bridge.value("steelDark"),
          @bridge.value(-@bridge.number(@bridge.value(0.012))),
          @bridge.value(0.098),
          @bridge.value(0.06),
          @bridge.value(0.063),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_pockets.val, "push", [v_pocket]) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_i, @bridge.value(2), ">=")),
          ) {
          @bridge.invoke(v_seat.val, [
            @bridge.invoke(v_make_blade.val, [
              @bridge.add(
                @bridge.value("ABC stocked blade "),
                @bridge.add(v_i, @bridge.value(1)),
              ),
              @bridge.value("steelDark"),
            ]),
            v_pocket,
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_thickness.val))) /
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
        }
      }
    }
    v_used.val = @bridge.invoke(v_make_blade.val, [
      @bridge.value("ABC tracked used blade"),
      @bridge.value("copper"),
    ])
    v_fresh.val = @bridge.invoke(v_make_blade.val, [
      @bridge.value("ABC tracked replacement blade"),
      @bridge.value("green"),
    ])
    let v_beam_y : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(v_spindle_y) - @bridge.number(v_blade_radius.val),
      ),
      @bridge.value(0.018),
    )
    let v_beam_x : @bridge.V = @bridge.add(
      v_home_x.val,
      @bridge.value(
        @bridge.number(v_thickness.val) / @bridge.number(@bridge.value(2)),
      ),
    )
    let v_tool_check : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_station.val, @bridge.value("Post-exchange optical tool check")],
    )
    let v_post_height : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_beam_y) - @bridge.number(@bridge.value(0.061)),
        ),
      ) -
      @bridge.number(@bridge.value(0.515)),
    )
    for
      item_24352 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.265))),
          @bridge.value(0.265),
        ]),
      ) {
      let v_z : @bridge.V = item_24352
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_tool_check,
        @bridge.value("frame"),
        v_beam_x,
        @bridge.add(
          @bridge.value(0.515),
          @bridge.value(
            @bridge.number(v_post_height) / @bridge.number(@bridge.value(2)),
          ),
        ),
        v_z,
        @bridge.value(0.1),
        v_post_height,
        @bridge.value(0.075),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_tool_check,
        @bridge.value("steelDark"),
        v_beam_x,
        v_beam_y,
        v_z,
        @bridge.value(0.11),
        @bridge.value(0.125),
        @bridge.value(0.07),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_tool_check,
        @bridge.value("amber"),
        v_beam_x,
        v_beam_y,
        @bridge.value(
          @bridge.number(v_z) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [v_z]),
              ) *
              @bridge.number(@bridge.value(0.041)),
            ),
          ),
        ),
        @bridge.value(0.032),
        @bridge.value(0.014),
        @bridge.value("z"),
      ])
      |> ignore
    }
    let v_edge : @bridge.V = @bridge.call(@bridge.global("Math"), "sqrt", [
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "pow", [
            v_blade_radius.val,
            @bridge.value(2),
          ]),
        ) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "pow", [
            @bridge.value(
              @bridge.number(v_blade_radius.val) -
              @bridge.number(@bridge.value(0.018)),
            ),
            @bridge.value(2),
          ]),
        ),
      ),
    ])
    v_beam.val = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
          v_tool_check,
          @bridge.value("amber"),
          @bridge.list([
            v_beam_x,
            v_beam_y,
            @bridge.value(-@bridge.number(@bridge.value(0.22))),
          ]),
          @bridge.list([
            v_beam_x,
            v_beam_y,
            @bridge.value(-@bridge.number(v_edge)),
          ]),
          @bridge.value(0.01),
        ]),
      ],
    )
    @bridge.put(v_beam.val, "name", @bridge.value("ABC tool-check blocked ray"))
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "batchRigidParts"), [
      v_station.val,
    ])
    |> ignore
    return @bridge.object([("station", v_station.val), ("pose", v_pose.val)])
  })
  v_dfd_blade_changer.val = @bridge.value((
    v_root : @bridge.V,
    v_shell : @bridge.V,
  ) => {
    let mut v_model : @bridge.V = @bridge.missing
    return @bridge.invoke(@equipment_support.required(bindings, "part"), [
      @bridge.value("DFD6363 自动换刀"),
      @bridge.value(
        "六个备刀位围绕水平轴排列。剖视示意刀片沿主轴退出、换位、回装和透射光检查。",
      ),
      @bridge.list([@bridge.value(0), @bridge.value(1.23), @bridge.value(0)]),
      @bridge.value((
        v_t : @bridge.V,
        _v__running : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        let v_show : @bridge.V = @bridge.and_then(v_selected, () => {
          @bridge.value(
            !@bridge.truth(@equipment_support.required(v_shell, "visible")),
          )
        })
        if @bridge.truth(v_show) {
          ({
            v_model = @bridge.or_else(v_model, () => {
              @bridge.invoke(v_make_blade_changer.val, [v_root])
            })
            v_model
          })
          |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_model))) {
          return @bridge.missing
        }
        @bridge.put(
          @equipment_support.required(v_model, "station"),
          "visible",
          v_show,
        )
        |> ignore
        if @bridge.truth(v_show) {
          @bridge.call(v_model, "pose", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
            ),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value((v_p : @bridge.V) => {
        if @bridge.truth(
            @bridge.get(@bridge.get(v_model, "station"), "visible"),
          ) {
          @bridge.call(v_model, "pose", [v_p]) |> ignore
        }
        @bridge.missing
      }),
      @bridge.invoke(@equipment_support.required(bindings, "point"), [
        @bridge.value(-@bridge.number(@bridge.value(3.4))),
        @bridge.value(2.64),
        @bridge.value(3.76),
      ]),
    ])
  })
  v_die_tape.val = @bridge.value((
    v_parent : @bridge.V,
    v_height : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_radii : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.list([
        @bridge.value(0.045),
        @bridge.value(0.085),
        @bridge.value(0.1),
        @bridge.value(0.118),
        @bridge.value(0.144),
        @bridge.value(0.205),
        @bridge.value(0.275),
        @bridge.value(0.345),
        @bridge.value(0.39),
      ])
    })
    let v_name : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("Flexible dicing tape")
    })
    let v_sectors : @bridge.V = @bridge.value(40)
    let v_positions : @bridge.V = @bridge.list([
      @bridge.value(0),
      v_height,
      @bridge.value(0),
    ])
    let v_weights : @bridge.V = @bridge.list([@bridge.value(1)])
    let v_indices : @bridge.V = @bridge.list([])
    for item_26053 in @bridge.entries(@bridge.call(v_radii, "entries", [])) {
      let group_26064 : @bridge.V = item_26053
      let v_i : @bridge.V = @equipment_support.required(group_26064, "0")
      let v_r : @bridge.V = @equipment_support.required(group_26064, "1")
      let v_weight : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(
          @bridge.invoke(@equipment_support.required(bindings, "ease"), [
            v_r,
            @bridge.value(0.085),
            @bridge.value(0.118),
          ]),
        ),
      )
      let mut v_j : @bridge.V = @bridge.value(0)
      let mut first_26136 = true
      while true {
        if first_26136 {
          first_26136 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_j, v_sectors, "<"))) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) *
              @bridge.number(v_j),
            ),
          ) /
          @bridge.number(v_sectors),
        )
        @bridge.call(v_positions, "push", [
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
            ),
          ),
          v_height,
          @bridge.value(
            @bridge.number(v_r) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_weights, "push", [v_weight]) |> ignore
        let v_current : @bridge.V = @bridge.add(
          @bridge.add(
            @bridge.value(1),
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_sectors)),
          ),
          v_j,
        )
        let v_next : @bridge.V = @bridge.add(
          @bridge.add(
            @bridge.value(1),
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_sectors)),
          ),
          @bridge.value(
            @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
            @bridge.number(v_sectors),
          ),
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(0)))) {
          @bridge.call(v_indices, "push", [@bridge.value(0), v_next, v_current])
          |> ignore
        } else {
          @bridge.call(v_indices, "push", [
            @bridge.value(@bridge.number(v_current) - @bridge.number(v_sectors)),
            v_next,
            v_current,
            @bridge.value(@bridge.number(v_next) - @bridge.number(v_sectors)),
            v_next,
            @bridge.value(@bridge.number(v_current) - @bridge.number(v_sectors)),
          ])
          |> ignore
        }
      }
    }
    let v_surface_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "BufferGeometry",
      ),
      [],
    )
    let v_vertices : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Float32BufferAttribute",
      ),
      [v_positions, @bridge.value(3)],
    )
    @bridge.call(v_vertices, "setUsage", [
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DynamicDrawUsage",
      ),
    ])
    |> ignore
    @bridge.call(v_surface_geometry, "setAttribute", [
      @bridge.value("position"),
      v_vertices,
    ])
    |> ignore
    @bridge.call(v_surface_geometry, "setIndex", [v_indices]) |> ignore
    @bridge.call(v_surface_geometry, "computeVertexNormals", []) |> ignore
    let v_material : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "blue",
      ),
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
    @bridge.put(v_material, "transparent", @bridge.value(true)) |> ignore
    @bridge.put(v_material, "opacity", @bridge.value(0.79)) |> ignore
    @bridge.put(v_material, "depthWrite", @bridge.value(false)) |> ignore
    let v_tape : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [v_surface_geometry, v_material],
    )
    @bridge.put(v_tape, "name", v_name) |> ignore
    @bridge.call(v_parent, "add", [v_tape]) |> ignore
    let mut v_last : @bridge.V = @bridge.value(0)
    return @bridge.value((v_lift : @bridge.V) => {
      if @bridge.truth(@bridge.value(@bridge.equal(v_lift, v_last))) {
        return @bridge.missing
      }
      ({
        v_last = v_lift
        v_last
      })
      |> ignore
      for item_27175 in @bridge.entries(@bridge.call(v_weights, "entries", [])) {
        let group_27186 : @bridge.V = item_27175
        let v_index : @bridge.V = @equipment_support.required(group_27186, "0")
        let v_weight : @bridge.V = @equipment_support.required(group_27186, "1")
        @bridge.call(v_vertices, "setY", [
          v_index,
          @bridge.add(
            v_height,
            @bridge.value(@bridge.number(v_lift) * @bridge.number(v_weight)),
          ),
        ])
        |> ignore
      }
      @bridge.put(v_vertices, "needsUpdate", @bridge.value(true)) |> ignore
      @bridge.call(v_surface_geometry, "computeVertexNormals", []) |> ignore
      @bridge.missing
    })
  })
  v_spindle_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_width : @bridge.V,
    v_inner : @bridge.V,
    v_outer : @bridge.V,
    arg_6 : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(0))
    let v_sweep : @bridge.V = @bridge.defaulted(arg_7, () => {
      @bridge.value(
        @bridge.number(@bridge.value(1.5)) *
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ),
      )
    })
    let v_profile : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          v_inner,
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ]),
        @bridge.list([
          v_outer,
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ]),
        @bridge.list([
          v_outer,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ]),
        @bridge.list([
          v_inner,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ]),
        @bridge.list([
          v_inner,
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ]),
      ]),
      "map",
      [
        @bridge.value((v_pair : @bridge.V) => {
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_pair]),
            ]),
          )
        }),
      ],
    )
    let v_ring : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          v_profile,
          @bridge.value(32),
          v_start,
          v_sweep,
        ]),
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          @bridge.text(v_material),
        ),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_ring, "rotation"),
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
    @bridge.call(v_parent, "add", [v_ring]) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_sweep,
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
            "<",
          ),
        ),
      ) {
      for
        item_27877 in @bridge.entries(
          @bridge.list([v_start, @bridge.add(v_start, v_sweep)]),
        ) {
        let v_edge : @bridge.V = item_27877
        let v_cap : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          [
            v_parent,
            v_material,
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      -@bridge.number(@bridge.add(v_inner, v_outer)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_edge]),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_inner, v_outer)) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_edge]),
              ),
            ),
            v_width,
            @bridge.value(0.002),
            @bridge.value(@bridge.number(v_outer) - @bridge.number(v_inner)),
          ],
        )
        @bridge.put(@equipment_support.required(v_cap, "rotation"), "x", v_edge)
        |> ignore
      }
    }
    return v_ring
  })
  v_dicing_spindle.val = @bridge.value((
    v_parent : @bridge.V,
    v_side : @bridge.V,
  ) => {
    let v_barrel : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_parent,
        @bridge.add(
          @bridge.value("Dicing spindle stationary hardware "),
          v_side,
        ),
      ],
    )
    @bridge.put(@equipment_support.required(v_barrel, "scale"), "x", v_side)
    |> ignore
    @bridge.invoke(v_spindle_ring.val, [
      v_barrel,
      @bridge.value("frame"),
      @bridge.value(0.085),
      @bridge.value(0.87),
      @bridge.value(0.228),
      @bridge.value(0.256),
    ])
    |> ignore
    for
      item_28306 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.265))),
          @bridge.value(0.389),
        ]),
      ) {
      let v_x : @bridge.V = item_28306
      @bridge.put(
        @bridge.invoke(v_spindle_ring.val, [
          v_barrel,
          @bridge.value("steelDark"),
          v_x,
          @bridge.value(0.126),
          @bridge.value(0.092),
          @bridge.value(0.226),
        ]),
        "name",
        @bridge.add(
          @bridge.add(
            @bridge.add(@bridge.value("Dicing radial bearing "), v_side),
            @bridge.value(" "),
          ),
          v_x,
        ),
      )
      |> ignore
      @bridge.invoke(v_spindle_ring.val, [
        v_barrel,
        @bridge.value("cyan"),
        v_x,
        @bridge.value(0.112),
        @bridge.value(0.085),
        @bridge.value(0.091),
      ])
      |> ignore
    }
    for
      item_28490 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.143))),
          @bridge.value(-@bridge.number(@bridge.value(0.042))),
        ]),
      ) {
      let v_x : @bridge.V = item_28490
      @bridge.invoke(v_spindle_ring.val, [
        v_barrel,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.025),
        @bridge.value(0.091),
        @bridge.value(0.225),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_spindle_ring.val, [
        v_barrel,
        @bridge.value("charcoal"),
        @bridge.value(0.157),
        @bridge.value(0.252),
        @bridge.value(0.145),
        @bridge.value(0.223),
      ]),
      "name",
      @bridge.add(@bridge.value("Dicing motor stator "), v_side),
    )
    |> ignore
    for
      item_28668 in @bridge.entries(
        @bridge.list([@bridge.value(0.02), @bridge.value(0.294)]),
      ) {
      let v_x : @bridge.V = item_28668
      @bridge.invoke(v_spindle_ring.val, [
        v_barrel,
        @bridge.value("copper"),
        v_x,
        @bridge.value(0.034),
        @bridge.value(0.143),
        @bridge.value(0.217),
      ])
      |> ignore
    }
    @bridge.invoke(v_spindle_ring.val, [
      v_barrel,
      @bridge.value("blue"),
      @bridge.value(-@bridge.number(@bridge.value(0.345))),
      @bridge.value(0.037),
      @bridge.value(0.096),
      @bridge.value(0.226),
    ])
    |> ignore
    for
      item_28797 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.265))),
            @bridge.value(2.4),
          ]),
          @bridge.list([@bridge.value(0.389), @bridge.value(2.4)]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.345))),
            @bridge.value(1.24),
          ]),
        ]),
      ) {
      let group_28808 : @bridge.V = item_28797
      let v_x : @bridge.V = @equipment_support.required(group_28808, "0")
      let v_angle : @bridge.V = @equipment_support.required(group_28808, "1")
      let v_y : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.256)))) *
        @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_angle])),
      )
      let v_z : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(0.256)) *
        @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_angle])),
      )
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_barrel,
        @bridge.value("blue"),
        @bridge.list([v_x, v_y, v_z]),
        @bridge.list([
          v_x,
          @bridge.value(
            @bridge.number(v_y) * @bridge.number(@bridge.value(1.3)),
          ),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(1.3)),
          ),
        ]),
        @bridge.value(0.046),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_barrel,
        @bridge.value("cyan"),
        @bridge.list([
          v_x,
          @bridge.value(
            @bridge.number(v_y) * @bridge.number(@bridge.value(1.3)),
          ),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(1.3)),
          ),
        ]),
        @bridge.list([
          @bridge.value(0.54),
          @bridge.value(
            @bridge.number(v_y) * @bridge.number(@bridge.value(1.3)),
          ),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(1.3)),
          ),
        ]),
        @bridge.value(0.022),
      ])
      |> ignore
    }
    let v_spindle : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_barrel, @bridge.add(@bridge.value("Dicing rotating shaft "), v_side)],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.045))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.164),
      @bridge.value(1.02),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle,
      @bridge.value("purple"),
      @bridge.value(0.155),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.267),
      @bridge.value(0.285),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_spindle,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.094))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.308),
      @bridge.value(0.052),
      @bridge.value("x"),
    ])
    |> ignore
    for
      item_29272 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_sign : @bridge.V = item_29272
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_spindle,
        @bridge.value("gold"),
        @bridge.value(0.101),
        @bridge.value(
          @bridge.number(v_sign) * @bridge.number(@bridge.value(0.102)),
        ),
        @bridge.value(0.055),
        @bridge.value(0.238),
        @bridge.value(0.024),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    let v_blade_x : @bridge.V = @bridge.value(
      -@bridge.number(v_blade_offset.val),
    )
    let v_blade : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_spindle,
        @bridge.add(@bridge.value("Dicing blade "), v_side),
        v_blade_x,
        @bridge.value(0),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(v_spindle_ring.val, [
      v_blade,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_blade_face.val) * @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0.147),
      @bridge.value(0.336),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    let v_cutting_rim : @bridge.V = @bridge.invoke(v_spindle_ring.val, [
      v_blade,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_blade_face.val) * @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0.336),
      v_blade_radius.val,
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
    ])
    @bridge.put(
      v_cutting_rim,
      "name",
      @bridge.add(@bridge.value("Dicing cutting rim "), v_side),
    )
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_blade,
      @bridge.value("charcoal"),
      @bridge.value(0.043),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.344),
      @bridge.value(0.05),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_blade,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.041))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.327),
      @bridge.value(0.048),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_blade,
      @bridge.value("gold"),
      @bridge.value(-@bridge.number(@bridge.value(0.078))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.143),
      @bridge.value(0.047),
      @bridge.value("x"),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_29814 = true
      while true {
        if first_29814 {
          first_29814 = false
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
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_blade,
          @bridge.value("charcoal"),
          @bridge.value(-@bridge.number(@bridge.value(0.068))),
          @bridge.value(
            @bridge.number(@bridge.value(0.105)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.105)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(0.026),
          @bridge.value(0.008),
          @bridge.value("x"),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_spindle_ring.val, [
      v_barrel,
      @bridge.value("steelDark"),
      v_blade_x,
      @bridge.value(0.219),
      @bridge.value(0.369),
      @bridge.value(0.406),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.04)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.53)),
      ),
    ])
    |> ignore
    let v_flow : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_barrel,
        @bridge.add(@bridge.value("Dicing coolant jets "), v_side),
        v_blade_x,
        @bridge.value(0),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_barrel,
      @bridge.value("copper"),
      @bridge.value(0.425),
      @bridge.value(0.105),
      @bridge.value(0.271),
      @bridge.value(0.133),
      @bridge.value(0.135),
      @bridge.value(0.1),
    ])
    |> ignore
    let v_destinations : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.172))),
          @bridge.value(-@bridge.number(@bridge.value(0.095))),
          @bridge.value(0.384),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(v_blade_face.val)),
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.176),
        ]),
      ]),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.15),
          @bridge.value(-@bridge.number(@bridge.value(0.083))),
          @bridge.value(0.401),
        ]),
        @bridge.list([
          v_blade_face.val,
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0.176),
        ]),
      ]),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.135))),
          @bridge.value(0.456),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.278))),
          @bridge.call(@bridge.global("Math"), "sqrt", [
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "pow", [
                  v_blade_radius.val,
                  @bridge.value(2),
                ]),
              ) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "pow", [
                  @bridge.value(0.278),
                  @bridge.value(2),
                ]),
              ),
            ),
          ]),
        ]),
      ]),
    ])
    let v_tracer : @bridge.V = @bridge.call(v_destinations, "map", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_30385 : @bridge.V = arg_0
        let v_from : @bridge.V = @equipment_support.required(group_30385, "0")
        let v_to : @bridge.V = @equipment_support.required(group_30385, "1")
        let v_inlet : @bridge.V = @bridge.list([
          @bridge.add(
            @equipment_support.required(v_from, @bridge.text(@bridge.value(0))),
            v_blade_x,
          ),
          @bridge.value(0.026),
          @bridge.add(
            @equipment_support.required(v_from, @bridge.text(@bridge.value(2))),
            @bridge.value(0.049),
          ),
        ])
        @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
          v_barrel,
          @bridge.value("blue"),
          @bridge.list([
            @bridge.value(0.422),
            @bridge.value(
              @bridge.number(@bridge.value(0.145)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.037)),
                ),
              ),
            ),
            @bridge.value(0.321),
          ]),
          v_inlet,
          @bridge.value(0.028),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
          v_barrel,
          @bridge.value("steel"),
          v_inlet,
          @bridge.list([
            @bridge.add(
              @equipment_support.required(
                v_from,
                @bridge.text(@bridge.value(0)),
              ),
              v_blade_x,
            ),
            @equipment_support.required(v_from, @bridge.text(@bridge.value(1))),
            @equipment_support.required(v_from, @bridge.text(@bridge.value(2))),
          ]),
          @bridge.value(0.043),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(@equipment_support.required(bindings, "moving"), [
            @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
              v_flow,
              @bridge.value("cyan"),
              v_from,
              v_to,
              @bridge.value(0.014),
            ]),
          ]),
          "name",
          @bridge.add(
            @bridge.add(
              @bridge.add(@bridge.value("Dicing coolant stream "), v_side),
              @bridge.value(" "),
            ),
            v_i,
          ),
        )
        |> ignore
        let v_drop : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(
              @equipment_support.required(bindings, "drum"),
              @bridge.spread([
                @bridge.list([v_flow]),
                @bridge.list([@bridge.value("white")]),
                @bridge.call(@bridge.global("Array"), "from", [v_from]),
                @bridge.list([@bridge.value(0.024)]),
                @bridge.list([@bridge.value(0.026)]),
                @bridge.list([@bridge.value("x")]),
              ]),
            ),
          ],
        )
        @bridge.put(
          v_drop,
          "name",
          @bridge.add(
            @bridge.add(
              @bridge.add(@bridge.value("Dicing coolant tracer "), v_side),
              @bridge.value(" "),
            ),
            v_i,
          ),
        )
        |> ignore
        return @bridge.object([
          ("drop", v_drop),
          (
            "from",
            @bridge.invoke(
              @equipment_support.required(bindings, "point"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_from]),
              ]),
            ),
          ),
          (
            "to",
            @bridge.invoke(
              @equipment_support.required(bindings, "point"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_to]),
              ]),
            ),
          ),
        ])
      }),
    ])
    @bridge.put(v_flow, "visible", @bridge.value(false)) |> ignore
    return @bridge.object([
      ("spindle", v_spindle),
      ("blade", v_blade),
      ("cuttingRim", v_cutting_rim),
      ("flow", v_flow),
      ("tracer", v_tracer),
    ])
  })
  v_blade_setup.val = @bridge.value((
    v_stage : @bridge.V,
    v_side : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.value(
      @bridge.number(v_side) *
      @bridge.number(
        @bridge.value(
          @bridge.number(v_spindle_spacing.val) -
          @bridge.number(v_blade_offset.val),
        ),
      ),
    )
    let v_setup : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_stage,
        @bridge.add(@bridge.value("Non-contact blade tip setup "), v_side),
        v_x,
        @bridge.value(0.36),
        v_z,
      ],
    )
    let v_beam_height : @bridge.V = @bridge.value(0.014)
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_stage,
      @bridge.value("frame"),
      v_x,
      @bridge.value(-@bridge.number(@bridge.value(0.048))),
      @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.236))),
      @bridge.value(0.56),
      @bridge.value(0.12),
      @bridge.value(0.64),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_setup,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(0),
      @bridge.value(0.49),
      @bridge.value(0.11),
      @bridge.value(0.25),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_setup,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.259))),
      @bridge.value(0),
      @bridge.value(0.47),
      @bridge.value(0.028),
      @bridge.value(0.23),
    ])
    |> ignore
    for
      item_31278 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_direction : @bridge.V = item_31278
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_setup,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_direction) * @bridge.number(@bridge.value(0.19)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.15))),
        @bridge.value(0),
        @bridge.value(0.109),
        @bridge.value(0.28),
        @bridge.value(0.094),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_setup,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_direction) * @bridge.number(@bridge.value(0.188)),
        ),
        v_beam_height,
        @bridge.value(0),
        @bridge.value(0.095),
        @bridge.value(0.13),
        @bridge.value(0.15),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_setup,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_direction) * @bridge.number(@bridge.value(0.135)),
        ),
        v_beam_height,
        @bridge.value(0),
        @bridge.value(0.075),
        @bridge.value(0.025),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_setup,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_direction, @bridge.value(0), "<")),
          ) {
          @bridge.value("amber")
        } else {
          @bridge.value("cyan")
        },
        @bridge.value(
          @bridge.number(v_direction) * @bridge.number(@bridge.value(0.119)),
        ),
        v_beam_height,
        @bridge.value(0),
        @bridge.value(0.048),
        @bridge.value(0.019),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_setup,
        @bridge.value("blue"),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.246)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.249))),
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.181)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.026))),
          @bridge.value(0.05),
        ]),
        @bridge.value(0.026),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_setup,
        @bridge.value("cyan"),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.211)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.249))),
          @bridge.value(0.085),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.133)),
          ),
          @bridge.value(0.064),
          @bridge.value(0.048),
        ]),
        @bridge.value(0.021),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_setup,
        @bridge.value("steel"),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.187)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.085))),
          @bridge.value(0.056),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_direction) * @bridge.number(@bridge.value(0.145)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.018))),
          @bridge.value(0.01),
        ]),
        @bridge.value(0.025),
      ])
      |> ignore
    }
    let v_suffix : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_side, @bridge.value(0), "<")),
      ) {
      @bridge.value("")
    } else {
      @bridge.value(" right")
    }
    let v_sent : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_setup,
          @bridge.value("gold"),
          @bridge.value(-@bridge.number(@bridge.value(0.061))),
          v_beam_height,
          @bridge.value(0),
          @bridge.value(0.116),
          @bridge.value(0.011),
          @bridge.value(0.015),
        ]),
      ],
    )
    @bridge.put(
      v_sent,
      "name",
      @bridge.add(@bridge.value("Blade setup emitter path"), v_suffix),
    )
    |> ignore
    let v_received : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_setup,
          @bridge.value("gold"),
          @bridge.value(0.061),
          v_beam_height,
          @bridge.value(0),
          @bridge.value(0.116),
          @bridge.value(0.011),
          @bridge.value(0.015),
        ]),
      ],
    )
    @bridge.put(
      v_received,
      "name",
      @bridge.add(@bridge.value("Blade setup receiver path"), v_suffix),
    )
    |> ignore
    let v_signal : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_setup,
          @bridge.value("green"),
          @bridge.value(0.2),
          @bridge.value(0.087),
          @bridge.value(0.025),
          @bridge.value(0.054),
          @bridge.value(0.026),
          @bridge.value(0.066),
        ]),
      ],
    )
    @bridge.put(
      v_signal,
      "name",
      @bridge.add(@bridge.value("Blade setup receiver indicator"), v_suffix),
    )
    |> ignore
    return @bridge.object([
      ("setup", v_setup),
      ("beamHeight", v_beam_height),
      ("sent", v_sent),
      ("received", v_received),
      ("signal", v_signal),
    ])
  })
  v_dicing_chuck.val = @bridge.value((
    v_stage : @bridge.V,
    v_wafer_radius : @bridge.V,
    v_aperture_x : @bridge.V,
  ) => {
    let v_turn : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_section : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_clamps : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_markers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_porosity : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_traces : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fixed_dots : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_hose : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_suction : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lock : Ref[@bridge.V] = Ref(@bridge.missing)
    v_section.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_profile : @bridge.V,
      arg_4 : @bridge.V,
      arg_5 : @bridge.V,
    ) => {
      let v_start : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
      let v_length : @bridge.V = @bridge.defaulted(arg_5, () => v_turn.val)
      let v_material : @bridge.V = @bridge.call(
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          @bridge.text(v_color),
        ),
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
      let v_piece : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            @bridge.call(v_profile, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_32658 : @bridge.V = arg_0
                let v_r : @bridge.V = @equipment_support.required(
                  group_32658, "0",
                )
                let v_y : @bridge.V = @equipment_support.required(
                  group_32658, "1",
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
            @bridge.value(48),
            v_start,
            v_length,
          ]),
          v_material,
        ],
      )
      @bridge.put(v_piece, "name", v_name) |> ignore
      @bridge.call(v_parent, "add", [v_piece]) |> ignore
      return v_piece
    })
    v_ring.val = @bridge.value((
      v_parent : @bridge.V,
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_inner : @bridge.V,
      v_outer : @bridge.V,
      v_lower : @bridge.V,
      v_upper : @bridge.V,
      v_start : @bridge.V,
      v_length : @bridge.V,
    ) => {
      return @bridge.invoke(v_section.val, [
        v_parent,
        v_name,
        v_color,
        @bridge.list([
          @bridge.list([v_inner, v_lower]),
          @bridge.list([v_outer, v_lower]),
          @bridge.list([v_outer, v_upper]),
          @bridge.list([v_inner, v_upper]),
          @bridge.list([v_inner, v_lower]),
        ]),
        v_start,
        v_length,
      ])
    })
    v_show_suction.val = @bridge.value((v_active : @bridge.V, v_p : @bridge.V) => {
      @bridge.put(
        v_porosity.val,
        "visible",
        @bridge.put(
          v_markers.val,
          "visible",
          @bridge.put(v_state.val, "visible", v_active),
        ),
      )
      |> ignore
      @bridge.call(v_traces.val, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_40720 : @bridge.V = arg_0
          let v_dots : @bridge.V = @equipment_support.required(
            group_40720, "dots",
          )
          let v_path : @bridge.V = @equipment_support.required(
            group_40720, "path",
          )
          @bridge.call(v_dots, "forEach", [
            @bridge.value((v_dot : @bridge.V, v_j : @bridge.V) => {
              if @bridge.truth(v_active) {
                @bridge.call(v_path, "getPoint", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_p) *
                          @bridge.number(@bridge.value(2.8)),
                        ),
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              v_i,
                              @bridge.value(
                                @bridge.number(v_j) *
                                @bridge.number(@bridge.value(3)),
                              ),
                            ),
                          ) /
                          @bridge.number(@bridge.value(6)),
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
        }),
      ])
      |> ignore
      @bridge.call(v_fixed_dots.val, "forEach", [
        @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
          if @bridge.truth(v_active) {
            @bridge.call(v_hose.val, "getPoint", [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_p) * @bridge.number(@bridge.value(3.3)),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(
                        @equipment_support.required(v_fixed_dots.val, "length"),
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
      @bridge.missing
    })
    v_lock.val = @bridge.value((v_swing : @bridge.V, v_pressure : @bridge.V) => {
      for item_41067 in @bridge.entries(v_clamps.val) {
        let v_jaw : @bridge.V = item_41067
        @bridge.put(
          @equipment_support.required(v_jaw, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(1.52)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_swing),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_jaw, "position"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(0.072)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_pressure),
              ),
            ),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
    v_turn.val = @bridge.value(
      @bridge.number(@equipment_support.required(@bridge.global("Math"), "PI")) *
      @bridge.number(@bridge.value(2)),
    )
    let v_stationary : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_stage, @bridge.value("Dicing stationary vacuum shaft")],
    )
    @bridge.invoke(v_ring.val, [
      v_stationary,
      @bridge.value("Bored fixed vacuum shaft"),
      @bridge.value("steel"),
      @bridge.value(0.041),
      @bridge.value(0.126),
      @bridge.value(0.045),
      @bridge.value(0.217),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_stationary,
      @bridge.value("Fixed shaft support flange"),
      @bridge.value("frame"),
      @bridge.value(0.041),
      @bridge.value(0.176),
      @bridge.value(0.047),
      @bridge.value(0.07),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_stationary,
      @bridge.value("Fixed bearing inner race"),
      @bridge.value("charcoal"),
      @bridge.value(0.126),
      @bridge.value(0.165),
      @bridge.value(0.119),
      @bridge.value(0.191),
    ])
    |> ignore
    let v_seal : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "rim"),
      [
        v_stationary,
        @bridge.value("charcoal"),
        @bridge.value(0),
        @bridge.value(0.218),
        @bridge.value(0),
        @bridge.value(0.188),
      ],
    )
    @bridge.put(
      v_seal,
      "name",
      @bridge.value("Rotary face seal on fixed shaft"),
    )
    |> ignore
    let v_bearing : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_stage, @bridge.value("Dicing rotary bearing cage")],
    )
    let v_steel_ball : @bridge.V = @equipment_shapes.sphere(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "SphereGeometry",
      ),
      [@bridge.value(0.021), @bridge.value(10), @bridge.value(8)],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_33516 = true
      while true {
        if first_33516 {
          first_33516 = false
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
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_turn.val)),
          ) /
          @bridge.number(@bridge.value(16)),
        )
        let v_ball : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            v_steel_ball,
            @equipment_support.required(
              @equipment_support.required(bindings, "materials"),
              "steel",
            ),
          ],
        )
        @bridge.call(@equipment_support.required(v_ball, "position"), "set", [
          @bridge.value(
            @bridge.number(@bridge.value(0.185)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
            ),
          ),
          @bridge.value(0.155),
          @bridge.value(
            @bridge.number(@bridge.value(0.185)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_bearing, "add", [v_ball]) |> ignore
      }
    }
    let v_rotor : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_stage, @bridge.value("Dicing theta rotor")],
    )
    @bridge.invoke(v_ring.val, [
      v_rotor,
      @bridge.value("Dicing outer bearing race"),
      @bridge.value("steelDark"),
      @bridge.value(0.206),
      @bridge.value(0.23),
      @bridge.value(0.119),
      @bridge.value(0.191),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_rotor,
      @bridge.value("Sectioned rotary sleeve"),
      @bridge.value("frame"),
      @bridge.value(0.23),
      @bridge.value(0.325),
      @bridge.value(0.088),
      @bridge.value(0.226),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.29)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.42)),
      ),
    ])
    |> ignore
    let v_shield : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing sightline cover")],
    )
    @bridge.invoke(v_ring.val, [
      v_shield,
      @bridge.value("Service cover segment"),
      @bridge.value("frame"),
      @bridge.value(0.23),
      @bridge.value(0.325),
      @bridge.value(0.088),
      @bridge.value(0.226),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.29)),
      ),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(0.58)),
      ),
    ])
    |> ignore
    let v_stator : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_stationary, @bridge.value("Dicing stationary torque motor stator")],
    )
    let v_magnets : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing rotating torque motor magnets")],
    )
    @bridge.invoke(v_ring.val, [
      v_stator,
      @bridge.value("Torque motor stator core"),
      @bridge.value("steelDark"),
      @bridge.value(0.126),
      @bridge.value(0.174),
      @bridge.value(0.073),
      @bridge.value(0.115),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_34320 = true
      while true {
        if first_34320 {
          first_34320 = false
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
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_turn.val)),
          ) /
          @bridge.number(@bridge.value(16)),
        )
        let v_coil : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          [
            v_stator,
            @bridge.value("copper"),
            @bridge.value(
              @bridge.number(@bridge.value(0.195)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
            @bridge.value(0.093),
            @bridge.value(
              @bridge.number(@bridge.value(0.195)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
            @bridge.value(0.045),
            @bridge.value(0.038),
            @bridge.value(0.045),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_coil, "rotation"),
          "y",
          v_angle,
        )
        |> ignore
        let v_magnet : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          [
            v_magnets,
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value("purple")
            } else {
              @bridge.value("cyan")
            },
            @bridge.value(
              @bridge.number(@bridge.value(0.238)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
            @bridge.value(0.093),
            @bridge.value(
              @bridge.number(@bridge.value(0.238)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
            @bridge.value(0.053),
            @bridge.value(0.04),
            @bridge.value(0.026),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_magnet, "rotation"),
          "y",
          v_angle,
        )
        |> ignore
      }
    }
    let v_cap : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Removable rotary seal plate")],
    )
    @bridge.invoke(v_ring.val, [
      v_cap,
      @bridge.value("Seal plate through port"),
      @bridge.value("steel"),
      @bridge.value(0.041),
      @bridge.value(0.36),
      @bridge.value(0.223),
      @bridge.value(0.256),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_34785 = true
      while true {
        if first_34785 {
          first_34785 = false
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
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_turn.val)),
          ) /
          @bridge.number(@bridge.value(8)),
        )
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_cap,
          @bridge.value("frame"),
          @bridge.value(
            @bridge.number(@bridge.value(0.319)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
            ),
          ),
          @bridge.value(0.26),
          @bridge.value(
            @bridge.number(@bridge.value(0.319)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
            ),
          ),
          @bridge.value(0.046),
          @bridge.value(0.019),
        ])
        |> ignore
      }
    }
    let v_plenum : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing vacuum plenum")],
    )
    @bridge.invoke(v_ring.val, [
      v_plenum,
      @bridge.value("Manifold floor with shaft port"),
      @bridge.value("steelDark"),
      @bridge.value(0.041),
      @bridge.value(0.633),
      @bridge.value(0.258),
      @bridge.value(0.283),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_plenum,
      @bridge.value("Machined porous plate recess"),
      @bridge.value("steel"),
      @bridge.value(0.598),
      @bridge.value(0.638),
      @bridge.value(0.283),
      @bridge.value(0.36),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_35133 = true
      while true {
        if first_35133 {
          first_35133 = false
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
        let v_support : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [v_plenum, @bridge.value("Vacuum plenum support rib")],
        )
        @bridge.put(
          @equipment_support.required(v_support, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(0.5))) *
                @bridge.number(v_turn.val),
              ),
            ) /
            @bridge.number(@bridge.value(6)),
          ),
        )
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_support,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.296),
          @bridge.value(0.355),
          @bridge.value(0.048),
          @bridge.value(0.026),
          @bridge.value(0.45),
        ])
        |> ignore
      }
    }
    let v_ceramic : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing porous ceramic insert")],
    )
    let v_face_y : @bridge.V = @bridge.value(0.36)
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
        @bridge.value(0.598),
        @bridge.value(0),
        v_turn.val,
      ],
    )
    let v_sites : @bridge.V = @bridge.list([])
    for
      item_35482 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value(0), @bridge.value(1)]),
          @bridge.list([@bridge.value(0.18), @bridge.value(6)]),
          @bridge.list([@bridge.value(0.34), @bridge.value(12)]),
          @bridge.list([@bridge.value(0.51), @bridge.value(18)]),
        ]),
      ) {
      let group_35493 : @bridge.V = item_35482
      let v_radius : @bridge.V = @equipment_support.required(group_35493, "0")
      let v_count : @bridge.V = @equipment_support.required(group_35493, "1")
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_35552 = true
      while true {
        if first_35552 {
          first_35552 = false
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
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_turn.val)),
          ) /
          @bridge.number(v_count),
        )
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(v_radius) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_angle])),
        )
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(v_radius) *
          @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_angle])),
        )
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
              v_x,
              @bridge.value(-@bridge.number(v_z)),
              @bridge.value(0.012),
              @bridge.value(0),
              v_turn.val,
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_radius, @bridge.value(0.51))),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                    ),
                    @bridge.value(0),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_sites, "push", [@bridge.list([v_x, v_z])]) |> ignore
        }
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
            v_face,
            @bridge.object([
              ("depth", @bridge.value(0.054)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(14)),
            ]),
          ],
        ),
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          "skin",
        ),
      ],
    )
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
      @bridge.value(
        @bridge.number(v_face_y) - @bridge.number(@bridge.value(0.054)),
      ),
    )
    |> ignore
    @bridge.put(
      v_plate,
      "name",
      @bridge.value("Dicing ceramic face with open pores"),
    )
    |> ignore
    @bridge.call(v_ceramic, "add", [v_plate]) |> ignore
    let v_carrier : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing film-frame carrier")],
    )
    @bridge.invoke(v_ring.val, [
      v_carrier,
      @bridge.value("Stainless dicing frame"),
      @bridge.value("steel"),
      @bridge.value(0.699),
      @bridge.value(0.804),
      @bridge.value(0.306),
      @bridge.value(0.344),
    ])
    |> ignore
    let v_film : @bridge.V = @bridge.invoke(v_section.val, [
      v_carrier,
      @bridge.value("Dicing tape on frame"),
      @bridge.value("cyan"),
      @bridge.list([
        @bridge.list([@bridge.value(0), @bridge.value(0.36)]),
        @bridge.list([@bridge.value(0.596), @bridge.value(0.36)]),
        @bridge.list([@bridge.value(0.704), @bridge.value(0.326)]),
        @bridge.list([@bridge.value(0.704), @bridge.value(0.337)]),
        @bridge.list([@bridge.value(0.598), @bridge.value(0.373)]),
        @bridge.list([@bridge.value(0), @bridge.value(0.373)]),
        @bridge.list([@bridge.value(0), @bridge.value(0.36)]),
      ]),
    ])
    let v_wafer_shape : @bridge.V = @bridge.call(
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
            v_wafer_radius,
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
              @bridge.value(0.04),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) *
                  @bridge.number(@bridge.value(1.5)),
                ),
              ) -
              @bridge.number(@bridge.value(0.04)),
            ),
          ],
        ),
        "lineTo",
        [
          @bridge.value(0),
          @bridge.add(
            @bridge.value(-@bridge.number(v_wafer_radius)),
            @bridge.value(0.02),
          ),
        ],
      ),
      "closePath",
      [],
    )
    @bridge.call(@equipment_support.required(v_wafer_shape, "holes"), "push", [
      @bridge.call(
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
                  @bridge.value(
                    @bridge.number(v_aperture_x) -
                    @bridge.number(@bridge.value(0.063)),
                  ),
                  @bridge.value(-@bridge.number(@bridge.value(0.063))),
                ],
              ),
              "lineTo",
              [
                @bridge.add(v_aperture_x, @bridge.value(0.063)),
                @bridge.value(-@bridge.number(@bridge.value(0.063))),
              ],
            ),
            "lineTo",
            [
              @bridge.add(v_aperture_x, @bridge.value(0.063)),
              @bridge.value(0.063),
            ],
          ),
          "lineTo",
          [
            @bridge.value(
              @bridge.number(v_aperture_x) -
              @bridge.number(@bridge.value(0.063)),
            ),
            @bridge.value(0.063),
          ],
        ),
        "closePath",
        [],
      ),
    ])
    |> ignore
    let v_aperture : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_carrier,
        @bridge.value("PK-11 reference die aperture"),
        v_aperture_x,
        @bridge.value(0.373),
        @bridge.value(0),
      ],
    )
    let v_deform_witness_tape : @bridge.V = @bridge.invoke(v_die_tape.val, [
      v_aperture,
      @bridge.value(0.0004),
      @bridge.list([
        @bridge.value(0.045),
        @bridge.value(0.063),
        @bridge.value(0.085),
        @bridge.value(0.1),
        @bridge.value(0.118),
      ]),
      @bridge.value("PK-11 tracked wafer tape window"),
    ])
    let v_sample : @bridge.V = @bridge.construct(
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
            v_wafer_shape,
            @bridge.object([
              ("depth", @bridge.value(0.038)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(36)),
            ]),
          ],
        ),
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          "blue",
        ),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_sample, "rotation"),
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
      @equipment_support.required(v_sample, "position"),
      "y",
      @bridge.value(0.373),
    )
    |> ignore
    @bridge.put(v_sample, "name", @bridge.value("Dicing indexed wafer"))
    |> ignore
    @bridge.call(v_carrier, "add", [v_sample]) |> ignore
    let v_wafer_grid : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_carrier, @bridge.value("Dicing street grid")],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(4)))
      let mut first_37213 = true
      while true {
        if first_37213 {
          first_37213 = false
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
        let v_offset : @bridge.V = @bridge.value(
          @bridge.number(v_i) * @bridge.number(@bridge.value(0.12)),
        )
        let v_chord : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sqrt", [
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "pow", [
                    @bridge.value(0.54),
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
          ),
        )
        let v_street : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          [
            v_wafer_grid,
            @bridge.value("steel"),
            v_offset,
            @bridge.value(0.413),
            @bridge.value(0),
            @bridge.value(0.009),
            @bridge.value(0.004),
            v_chord,
          ],
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.global("Math"), "abs", [v_i]),
                @bridge.value(2),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.invoke(@equipment_support.required(bindings, "moving"), [
              v_street,
            ]),
            "name",
            @bridge.add(
              @bridge.value("Dicing coupon street "),
              @bridge.call(@bridge.global("Math"), "sign", [v_i]),
            ),
          )
          |> ignore
        }
        if @bridge.truth(v_i) {
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_wafer_grid,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.413),
            v_offset,
            v_chord,
            @bridge.value(0.004),
            @bridge.value(0.009),
          ])
          |> ignore
        }
      }
    }
    let v_traceable : @bridge.V = @bridge.value((
      v_material : @bridge.V,
      v_opacity : @bridge.V,
    ) => {
      let v_tint : @bridge.V = @bridge.call(v_material, "clone", [])
      @bridge.put(v_tint, "transparent", @bridge.value(true)) |> ignore
      @bridge.put(v_tint, "opacity", v_opacity) |> ignore
      @bridge.put(v_tint, "depthWrite", @bridge.value(false)) |> ignore
      return v_tint
    })
    let v_clear_sample : @bridge.V = @bridge.invoke(v_traceable, [
      @equipment_support.required(v_sample, "material"),
      @bridge.value(0.33),
    ])
    let v_clear_film : @bridge.V = @bridge.invoke(v_traceable, [
      @equipment_support.required(v_film, "material"),
      @bridge.value(0.47),
    ])
    let v_film_material : @bridge.V = @equipment_support.required(
      v_film, "material",
    )
    let v_pickup_datum : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_carrier,
        @bridge.value("PK-11 film-frame transfer datum"),
        @bridge.value(0),
        @bridge.value(0.344),
        @bridge.value(0),
      ],
    )
    for
      item_37956 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_37956
      @bridge.put(
        @bridge.invoke(@equipment_support.required(bindings, "moving"), [
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_pickup_datum,
            @bridge.value("gold"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.752)),
            ),
            @bridge.value(0.002),
            @bridge.value(0),
            @bridge.value(0.071),
            @bridge.value(0.015),
            @bridge.value(0.095),
          ]),
        ]),
        "name",
        @bridge.add(@bridge.value("PK-11 frame handling lug "), v_side),
      )
      |> ignore
    }
    v_clamps.val = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_rotor,
            @bridge.value("steelDark"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.526)),
            ),
            @bridge.value(0.2),
            @bridge.value(0),
            @bridge.value(0.447),
            @bridge.value(0.058),
            @bridge.value(0.194),
          ])
          |> ignore
          for
            item_38192 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.063))),
                @bridge.value(0.063),
              ]),
            ) {
            let v_z : @bridge.V = item_38192
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_rotor,
              @bridge.value("steel"),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.435)),
              ),
              @bridge.value(0.234),
              v_z,
              @bridge.value(0.046),
              @bridge.value(0.016),
            ])
            |> ignore
          }
          let v_base : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_rotor,
              @bridge.add(@bridge.value("Pneumatic dicing clamp "), v_side),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.895)),
              ),
              @bridge.value(0.272),
              @bridge.value(0),
            ],
          )
          @bridge.put(
            @equipment_support.required(v_base, "rotation"),
            "y",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_side, @bridge.value(1))),
              ) {
              @bridge.value(0)
            } else {
              @equipment_support.required(@bridge.global("Math"), "PI")
            },
          )
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_base,
            @bridge.value("frame"),
            @bridge.value(-@bridge.number(@bridge.value(0.075))),
            @bridge.value(-@bridge.number(@bridge.value(0.083))),
            @bridge.value(0),
            @bridge.value(0.36),
            @bridge.value(0.065),
            @bridge.value(0.218),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_base,
            @bridge.value("steel"),
            @bridge.value(-@bridge.number(@bridge.value(0.13))),
            @bridge.value(0.0225),
            @bridge.value(0),
            @bridge.value(0.084),
            @bridge.value(0.023),
            @bridge.value(0.18),
          ])
          |> ignore
          @bridge.invoke(v_ring.val, [
            v_base,
            @bridge.value("Clamp actuator wall"),
            @bridge.value("steelDark"),
            @bridge.value(0.026),
            @bridge.value(0.078),
            @bridge.value(-@bridge.number(@bridge.value(0.051))),
            @bridge.value(0.045),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_base,
            @bridge.value("copper"),
            @bridge.value(0.063),
            @bridge.value(-@bridge.number(@bridge.value(0.026))),
            @bridge.value(0.074),
            @bridge.value(0.062),
            @bridge.value(0.051),
            @bridge.value("z"),
          ])
          |> ignore
          let v_jaw : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [v_base, @bridge.add(@bridge.value("Swing clamp jaw "), v_side)],
          )
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_jaw,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.05),
            @bridge.value(0),
            @bridge.value(0.048),
            @bridge.value(0.135),
          ])
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_jaw,
            @bridge.value("gold"),
            @bridge.value(-@bridge.number(@bridge.value(0.083))),
            @bridge.value(0.091),
            @bridge.value(0),
            @bridge.value(0.218),
            @bridge.value(0.028),
            @bridge.value(0.079),
          ])
          |> ignore
          let v_foot : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_jaw,
                @bridge.value("charcoal"),
                @bridge.value(-@bridge.number(@bridge.value(0.17))),
                @bridge.value(0.083),
                @bridge.value(0),
                @bridge.value(0.063),
                @bridge.value(0.022),
                @bridge.value(0.084),
              ]),
            ],
          )
          @bridge.put(
            v_foot,
            "name",
            @bridge.add(@bridge.value("Dicing frame contact pad "), v_side),
          )
          |> ignore
          return v_jaw
        }),
      ],
    )
    let v_valve : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_stage,
        @bridge.value("Fixed rotary vacuum feed"),
        @bridge.value(0.58),
        @bridge.value(0.111),
        @bridge.value(0.68),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_valve,
      @bridge.value("charcoal"),
      @bridge.value(0.068),
      @bridge.value(-@bridge.number(@bridge.value(0.025))),
      @bridge.value(0),
      @bridge.value(0.196),
      @bridge.value(0.106),
      @bridge.value(0.166),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_valve,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.104),
      @bridge.value(0.084),
      @bridge.value("x"),
    ])
    |> ignore
    v_state.val = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_valve,
          @bridge.value("green"),
          @bridge.value(0.093),
          @bridge.value(0.037),
          @bridge.value(0.079),
          @bridge.value(0.057),
          @bridge.value(0.024),
          @bridge.value(0.016),
        ]),
      ],
    )
    let v_corners : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0), @bridge.value(0.074), @bridge.value(0)]),
      @bridge.list([@bridge.value(0), @bridge.value(0.03), @bridge.value(0)]),
      @bridge.list([@bridge.value(0), @bridge.value(0.03), @bridge.value(0.56)]),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(0.03),
        @bridge.value(0.66),
      ]),
      @bridge.list([
        @bridge.value(0.54),
        @bridge.value(0.111),
        @bridge.value(0.68),
      ]),
    ])
    let v_routes : @bridge.V = @bridge.call(
      @bridge.call(v_corners, "slice", [@bridge.value(1)]),
      "map",
      [
        @bridge.value((v_end : @bridge.V, v_i : @bridge.V) => {
          @bridge.list([
            @equipment_support.required(v_corners, @bridge.text(v_i)),
            v_end,
          ])
        }),
      ],
    )
    let v_air : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(10415859))])],
    )
    let v_pipe : @bridge.V = @bridge.invoke(v_traceable, [
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "blue",
      ),
      @bridge.value(0.42),
    ])
    @bridge.call(v_routes, "forEach", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_39445 : @bridge.V = arg_0
        let v_start : @bridge.V = @equipment_support.required(group_39445, "0")
        let v_end : @bridge.V = @equipment_support.required(group_39445, "1")
        @bridge.put(
          @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
            v_stage,
            @bridge.value("blue"),
            v_start,
            v_end,
            @bridge.value(0.038),
          ]),
          "material",
          v_pipe,
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    v_markers.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_stage, @bridge.value("Dicing suction paths")],
    )
    let v_flow : @bridge.V = @bridge.call(
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "BufferGeometry",
        ),
        [],
      ),
      "setFromPoints",
      [
        @bridge.call(v_corners, "map", [
          @bridge.value((v_coordinates : @bridge.V) => {
            @bridge.invoke(
              @equipment_support.required(bindings, "point"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_coordinates]),
              ]),
            )
          }),
        ]),
      ],
    )
    @bridge.call(v_markers.val, "add", [
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Line",
        ),
        [
          v_flow,
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "LineBasicMaterial",
            ),
            [
              @bridge.object([
                ("color", @equipment_support.required(v_air, "color")),
              ]),
            ],
          ),
        ],
      ),
    ])
    |> ignore
    let v_line_path : @bridge.V = @bridge.value((v_coordinates : @bridge.V) => {
      let v_path : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CurvePath",
        ),
        [],
      )
      @bridge.call(
        @bridge.call(v_coordinates, "slice", [@bridge.value(1)]),
        "forEach",
        [
          @bridge.value((v_end : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_path, "add", [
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
                        @equipment_support.required(
                          v_coordinates,
                          @bridge.text(v_i),
                        ),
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
      return v_path
    })
    v_porosity.val = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_rotor, @bridge.value("Dicing rotating suction paths")],
    )
    v_traces.val = @bridge.call(v_sites, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_40061 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_40061, "0")
        let v_z : @bridge.V = @equipment_support.required(group_40061, "1")
        let v_dots : @bridge.V = @bridge.list([
          @bridge.invoke(@equipment_support.required(bindings, "moving"), [
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_porosity.val,
              @bridge.value("cyan"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.022),
              @bridge.value(0.016),
            ]),
          ]),
          @bridge.invoke(@equipment_support.required(bindings, "moving"), [
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_porosity.val,
              @bridge.value("cyan"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.022),
              @bridge.value(0.016),
            ]),
          ]),
        ])
        @bridge.call(v_dots, "forEach", [
          @bridge.value((v_dot : @bridge.V) => {
            @bridge.put(v_dot, "material", v_air) |> ignore
            @bridge.put(v_dot, "name", @bridge.value("Dicing suction tracer"))
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        return @bridge.object([
          ("dots", v_dots),
          (
            "path",
            @bridge.invoke(v_line_path, [
              @bridge.list([
                @bridge.list([v_x, @bridge.value(0.36), v_z]),
                @bridge.list([v_x, @bridge.value(0.291), v_z]),
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(0.291),
                  @bridge.value(0),
                ]),
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(0.074),
                  @bridge.value(0),
                ]),
              ]),
            ]),
          ),
        ])
      }),
    ])
    v_fixed_dots.val = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(7))]),
      @bridge.value(() => {
        let v_dot : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "moving"),
          [
            @bridge.invoke(@equipment_support.required(bindings, "drum"), [
              v_markers.val,
              @bridge.value("cyan"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.025),
              @bridge.value(0.025),
            ]),
          ],
        )
        @bridge.put(v_dot, "material", v_air) |> ignore
        @bridge.put(v_dot, "name", @bridge.value("Dicing fixed suction tracer"))
        |> ignore
        return v_dot
      }),
    ])
    v_hose.val = @bridge.invoke(v_line_path, [v_corners])
    return @bridge.object([
      ("carrier", v_carrier),
      ("aperture", v_aperture),
      ("pickupDatum", v_pickup_datum),
      ("deformWitnessTape", v_deform_witness_tape),
      (
        "mount",
        @bridge.value((v_t : @bridge.V, v_selected : @bridge.V) => {
          let v_gap : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
          )
          @bridge.put(
            @equipment_support.required(v_rotor, "rotation"),
            "y",
            @bridge.put(
              @equipment_support.required(v_bearing, "rotation"),
              "y",
              @bridge.value(0),
            ),
          )
          |> ignore
          @bridge.put(
            v_shield,
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_cap, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.102)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_plenum, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.228)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_ceramic, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.406)) * @bridge.number(v_gap),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_carrier, "position"),
            "set",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.value(0.622)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.invoke(
                        @equipment_support.required(bindings, "ease"),
                        [v_t, @bridge.value(0), @bridge.value(0.73)],
                      ),
                    ),
                  ),
                ),
              ),
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.invoke(v_deform_witness_tape, [@bridge.value(0)]) |> ignore
          @bridge.put(
            v_sample,
            "material",
            @equipment_support.required(
              @equipment_support.required(bindings, "materials"),
              "blue",
            ),
          )
          |> ignore
          @bridge.put(v_film, "material", v_film_material) |> ignore
          @bridge.invoke(v_lock.val, [
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_t,
              @bridge.value(0.73),
              @bridge.value(0.9),
            ]),
            @bridge.invoke(@equipment_support.required(bindings, "ease"), [
              v_t,
              @bridge.value(0.9),
              @bridge.value(1),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_show_suction.val, [
            @bridge.value(false),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "run",
        @bridge.value((v_p : @bridge.V) => {
          let v_sweep : @bridge.V = @bridge.value((
            v_start : @bridge.V,
            v_peak : @bridge.V,
            v_back : @bridge.V,
            v_end : @bridge.V,
          ) => {
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p, v_start, v_peak,
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p, v_back, v_end,
                ]),
              ),
            )
          })
          let v_hold : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.225), ">")),
            () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.858), "<")),
          )
          let v_rotation : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.468), @bridge.value(0.565)],
          )
          @bridge.put(
            @equipment_support.required(v_rotor, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(v_rotation),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_bearing, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_rotor, "rotation"),
                  "y",
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          let v_travel : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.58)) *
            @bridge.number(
              @bridge.add(
                @bridge.invoke(v_sweep, [
                  @bridge.value(0.25),
                  @bridge.value(0.34),
                  @bridge.value(0.38),
                  @bridge.value(0.452),
                ]),
                @bridge.invoke(v_sweep, [
                  @bridge.value(0.59),
                  @bridge.value(0.69),
                  @bridge.value(0.734),
                  @bridge.value(0.82),
                ]),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_stage, "position"),
            "z",
            @bridge.add(@bridge.value(0.28), v_travel),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_carrier, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.079)) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.invoke(
                        @equipment_support.required(bindings, "ease"),
                        [v_p, @bridge.value(0.014), @bridge.value(0.113)],
                      ),
                    ),
                  ),
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.949), @bridge.value(1)],
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_lock.val, [
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.113),
                  @bridge.value(0.172),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.907),
                  @bridge.value(0.946),
                ]),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.174),
                  @bridge.value(0.219),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.862),
                  @bridge.value(0.903),
                ]),
              ),
            ),
          ])
          |> ignore
          @bridge.put(
            v_sample,
            "material",
            if @bridge.truth(v_hold) {
              v_clear_sample
            } else {
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "blue",
              )
            },
          )
          |> ignore
          @bridge.put(
            v_film,
            "material",
            if @bridge.truth(v_hold) {
              v_clear_film
            } else {
              v_film_material
            },
          )
          |> ignore
          @bridge.invoke(v_show_suction.val, [v_hold, v_p]) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_frame_transfer.val = @bridge.value((
    v_root : @bridge.V,
    v_left : @bridge.V,
    v_right : @bridge.V,
    v_z : @bridge.V,
    v_seat_height : @bridge.V,
  ) => {
    let v_bridge : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("PK-11 film-frame transfer bridge")],
    )
    let v_beam_y : @bridge.V = @bridge.value(3.24)
    for
      item_42564 in @bridge.entries(
        @bridge.list([@bridge.value(0.24), @bridge.value(0.89)]),
      ) {
      let v_track_z : @bridge.V = item_42564
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_bridge,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(@bridge.add(v_left, v_right)) /
          @bridge.number(@bridge.value(2)),
        ),
        v_beam_y,
        v_track_z,
        @bridge.add(
          @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
          @bridge.value(0.78),
        ),
        @bridge.value(0.13),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_bridge,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(@bridge.add(v_left, v_right)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.add(v_beam_y, @bridge.value(0.083)),
        v_track_z,
        @bridge.add(
          @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
          @bridge.value(0.68),
        ),
        @bridge.value(0.045),
        @bridge.value(0.055),
      ])
      |> ignore
    }
    for
      item_42768 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(v_left) - @bridge.number(@bridge.value(0.36)),
          ),
          @bridge.add(v_right, @bridge.value(0.39)),
        ]),
      ) {
      let v_x : @bridge.V = item_42768
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_bridge,
        @bridge.value("frame"),
        v_x,
        @bridge.value(1.89),
        @bridge.value(-@bridge.number(@bridge.value(0.07))),
        @bridge.value(0.14),
        @bridge.value(2.81),
        @bridge.value(0.18),
      ])
      |> ignore
    }
    let v_trolley : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_bridge, @bridge.value("PK-11 bridge carriage")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_trolley,
      @bridge.value("steelDark"),
      @bridge.value(0),
      v_beam_y,
      @bridge.value(0.54),
      @bridge.value(0.43),
      @bridge.value(0.19),
      @bridge.value(0.86),
    ])
    |> ignore
    for
      item_42967 in @bridge.entries(
        @bridge.list([@bridge.value(0.24), @bridge.value(0.89)]),
      ) {
      let v_track_z : @bridge.V = item_42967
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_trolley,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.add(v_beam_y, @bridge.value(0.09)),
        v_track_z,
        @bridge.value(0.13),
        @bridge.value(0.26),
        @bridge.value("z"),
      ])
      |> ignore
    }
    let v_grip : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_trolley, @bridge.value("PK-11 frame gripper")],
    )
    let v_stem : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_grip,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.11),
          @bridge.value(1),
        ]),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_grip,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.18),
      @bridge.value(0),
      @bridge.value(1.65),
      @bridge.value(0.086),
      @bridge.value(0.23),
    ])
    |> ignore
    let v_jaws : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_jaw : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "group"),
            [
              v_grip,
              @bridge.add(@bridge.value("PK-11 gripping pad "), v_side),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.752)),
              ),
              @bridge.value(0.02),
              @bridge.value(0),
            ],
          )
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_jaw,
            @bridge.value("amber"),
            @bridge.value(0),
            @bridge.value(0.063),
            @bridge.value(0),
            @bridge.value(0.1),
            @bridge.value(0.126),
            @bridge.value(0.105),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(@equipment_support.required(bindings, "block"), [
              v_jaw,
              @bridge.value("steel"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.095),
              @bridge.value(0.021),
              @bridge.value(0.095),
            ]),
            "name",
            @bridge.add(@bridge.value("PK-11 grip shoe "), v_side),
          )
          |> ignore
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_jaw,
            @bridge.value("steelDark"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.063))),
            @bridge.value(0),
            @bridge.value(0.095),
            @bridge.value(0.01),
            @bridge.value(0.095),
          ])
          |> ignore
          return v_jaw
        }),
      ],
    )
    let v_seat : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_bridge,
        @bridge.value("PK-11 frame receiver socket"),
        v_right,
        v_seat_height,
        v_z,
      ],
    )
    for
      item_43588 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_43588
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_seat,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.752)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.087))),
        @bridge.value(0),
        @bridge.value(0.14),
        @bridge.value(0.15),
        @bridge.value(0.14),
      ])
      |> ignore
      for
        item_43676 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.125))),
            @bridge.value(0.125),
          ]),
        ) {
        let v_offset : @bridge.V = item_43676
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_seat,
          @bridge.value("steel"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.752)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.013))),
          v_offset,
          @bridge.value(0.128),
          @bridge.value(0.026),
          @bridge.value(0.09),
        ])
        |> ignore
      }
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_seat,
        @bridge.value("gold"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.806)),
        ),
        @bridge.value(0.017),
        @bridge.value(0),
        @bridge.value(0.026),
        @bridge.value(0.061),
        @bridge.value(0.126),
      ])
      |> ignore
    }
    return @bridge.object([
      ("bridge", v_bridge),
      ("seat", v_seat),
      ("grip", v_grip),
      (
        "mount",
        @bridge.value((v_t : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_trolley, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.35)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_trolley, "position"),
            "z",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.32))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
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
        @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_z : @bridge.V,
          v_clamp : @bridge.V,
          v_park : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_trolley, "position"),
            "x",
            v_x,
          )
          |> ignore
          @bridge.call(@equipment_support.required(v_grip, "position"), "set", [
            @bridge.value(0),
            @bridge.add(
              @bridge.add(v_y, @bridge.value(0.344)),
              @bridge.value(
                @bridge.number(@bridge.value(0.31)) * @bridge.number(v_park),
              ),
            ),
            v_z,
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stem, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_beam_y) -
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_grip, "position"),
                      "y",
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stem, "scale"),
            "y",
            @bridge.value(
              @bridge.number(v_beam_y) -
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_grip, "position"),
                  "y",
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_jaws, "forEach", [
            @bridge.value((v_jaw : @bridge.V, v_i : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_jaw, "position"),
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
                      @bridge.value(0.752),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.16)) *
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(1)) -
                            @bridge.number(v_clamp),
                          ),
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
          @bridge.missing
        }),
      ),
    ])
  })
  v_groove_profiler.val = @bridge.value((
    v_root : @bridge.V,
    v_carrier : @bridge.V,
    v_left : @bridge.V,
  ) => {
    let v_root_gauge : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("PK-11 groove inspection microscope"),
        v_left,
        @bridge.value(0),
        @bridge.value(0),
      ],
    )
    for
      item_44335 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.93))),
          @bridge.value(0.93),
        ]),
      ) {
      let v_x : @bridge.V = item_44335
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_root_gauge,
        @bridge.value("frame"),
        v_x,
        @bridge.value(1.56),
        @bridge.value(0.68),
        @bridge.value(0.15),
        @bridge.value(1.99),
        @bridge.value(0.18),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_root_gauge,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(2.46),
      @bridge.value(0.68),
      @bridge.value(2.13),
      @bridge.value(0.23),
      @bridge.value(0.2),
    ])
    |> ignore
    let v_optics : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root_gauge,
        @bridge.value("PK-11 groove profiler head"),
        @bridge.value(0),
        @bridge.value(2.15),
        @bridge.value(0.68),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_optics,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.24),
      @bridge.value(0),
      @bridge.value(0.38),
      @bridge.value(0.25),
      @bridge.value(0.31),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_optics,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.22),
      @bridge.value(0.37),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_optics,
      @bridge.value("cyan"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.201))),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0.042),
    ])
    |> ignore
    let v_beam : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "block"),
      [
        v_optics,
        @bridge.value("cyan"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.56))),
        @bridge.value(0),
        @bridge.value(0.019),
        @bridge.value(0.7),
        @bridge.value(0.019),
      ],
    )
    @bridge.put(
      v_beam,
      "material",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MeshBasicMaterial",
        ),
        [
          @bridge.object([
            ("color", @bridge.value(7796191)),
            ("transparent", @bridge.value(true)),
            ("opacity", @bridge.value(0.55)),
          ]),
        ],
      ),
    )
    |> ignore
    let v_readings : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_carrier, @bridge.value("PK-11 cut profiles")],
    )
    let v_sites : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
              @bridge.value(0),
              @bridge.value(0.2),
            ]),
            "map",
            [
              @bridge.value((v_z : @bridge.V, v_i : @bridge.V) => {
                let v_slice : @bridge.V = @bridge.invoke(
                  @equipment_support.required(bindings, "group"),
                  [
                    v_readings,
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(@bridge.value("PK-11 cut section "), v_side),
                        @bridge.value(" "),
                      ),
                      v_i,
                    ),
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.24)),
                    ),
                    @bridge.value(0.411),
                    v_z,
                  ],
                )
                let v_walls : @bridge.V = @bridge.call(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                    @bridge.value(1),
                  ]),
                  "map",
                  [
                    @bridge.value((v_direction : @bridge.V) => {
                      @bridge.invoke(
                        @equipment_support.required(bindings, "group"),
                        [
                          v_slice,
                          @bridge.add(
                            @bridge.add(
                              @bridge.add(
                                @bridge.add(
                                  @bridge.add(
                                    @bridge.value("PK-11 groove wall "),
                                    v_side,
                                  ),
                                  @bridge.value(" "),
                                ),
                                v_i,
                              ),
                              @bridge.value(" "),
                            ),
                            v_direction,
                          ),
                        ],
                      )
                    }),
                  ],
                )
                let v_floor : @bridge.V = @bridge.invoke(
                  @equipment_support.required(bindings, "group"),
                  [
                    v_slice,
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.value("PK-11 groove floor "),
                          v_side,
                        ),
                        @bridge.value(" "),
                      ),
                      v_i,
                    ),
                  ],
                )
                let v_chip : @bridge.V = @bridge.invoke(
                  @equipment_support.required(bindings, "group"),
                  [
                    @equipment_support.required(
                      v_walls,
                      @bridge.text(@bridge.value(1)),
                    ),
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.value("PK-11 chip boundary "),
                          v_side,
                        ),
                        @bridge.value(" "),
                      ),
                      v_i,
                    ),
                    @bridge.value(0.0025),
                    @bridge.value(0),
                    @bridge.value(0),
                  ],
                )
                for item_45259 in @bridge.entries(v_walls) {
                  let v_wall : @bridge.V = item_45259
                  @bridge.invoke(
                    @equipment_support.required(bindings, "block"),
                    [
                      v_wall,
                      @bridge.value("gold"),
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(0.004))),
                      @bridge.value(0),
                      @bridge.value(0.005),
                      @bridge.value(0.007),
                      @bridge.value(0.026),
                    ],
                  )
                  |> ignore
                }
                @bridge.invoke(@equipment_support.required(bindings, "block"), [
                  v_floor,
                  @bridge.value("purple"),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0.025),
                  @bridge.value(0.002),
                  @bridge.value(0.021),
                ])
                |> ignore
                let v_notch : @bridge.V = @bridge.call(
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
                        [@bridge.value(0), @bridge.value(0)],
                      ),
                      "lineTo",
                      [@bridge.value(0.007), @bridge.value(0.008)],
                    ),
                    "lineTo",
                    [@bridge.value(0), @bridge.value(0.015)],
                  ),
                  "closePath",
                  [],
                )
                let v_edge : @bridge.V = @bridge.construct(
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
                        v_notch,
                        @bridge.object([
                          ("depth", @bridge.value(0.002)),
                          ("bevelEnabled", @bridge.value(false)),
                        ]),
                      ],
                    ),
                    @equipment_support.required(
                      @equipment_support.required(bindings, "materials"),
                      "charcoal",
                    ),
                  ],
                )
                @bridge.put(
                  @equipment_support.required(v_edge, "rotation"),
                  "x",
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        -@bridge.number(
                          @equipment_support.required(
                            @bridge.global("Math"),
                            "PI",
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                )
                |> ignore
                @bridge.call(v_chip, "add", [v_edge]) |> ignore
                return @bridge.object([
                  ("slice", v_slice),
                  ("walls", v_walls),
                  ("floor", v_floor),
                ])
              }),
            ],
          )
        }),
      ],
    )
    return @bridge.object([
      ("rootGauge", v_root_gauge),
      ("optics", v_optics),
      ("readings", v_readings),
      ("sites", v_sites),
    ])
  })
  v_dicing.val = @bridge.value((v_root : @bridge.V, v_shell : @bridge.V) => {
    let v_chuck : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_setup_travel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_die : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_follow_coupon : Ref[@bridge.V] = Ref(@bridge.missing)
    v_follow_coupon.val = @bridge.value(() => {
      @bridge.call(@equipment_support.required(v_die.val, "position"), "copy", [
        @bridge.call(v_root, "worldToLocal", [
          @bridge.call(
            @equipment_support.required(v_chuck.val, "aperture"),
            "localToWorld",
            [
              @bridge.invoke(@equipment_support.required(bindings, "point"), [
                @bridge.value(0),
                @bridge.value(0.02),
                @bridge.value(0),
              ]),
            ],
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        @equipment_support.required(v_die.val, "rotation"),
        "y",
        @equipment_support.required(
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_chuck.val, "carrier"),
              "parent",
            ),
            "rotation",
          ),
          "y",
        ),
      )
      |> ignore
      @bridge.missing
    })
    let v_left : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(1.96)))
    let v_right : @bridge.V = @bridge.value(1.96)
    let v_wafer_radius : @bridge.V = @bridge.value(0.575)
    let v_aperture_x : @bridge.V = @bridge.value(0.4)
    let mut v_inspecting_chuck : @bridge.V = @bridge.value(false)
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_root,
      v_left,
      @bridge.value(0),
      @bridge.value(3.35),
      @bridge.value(3.65),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "bench"), [
      v_root,
      v_right,
      @bridge.value(0),
      @bridge.value(3.35),
      @bridge.value(2.13),
    ])
    |> ignore
    @bridge.invoke(v_dfd6363_cover.val, [v_shell, v_left]) |> ignore
    @bridge.invoke(v_ad830_plus_cover.val, [v_shell, v_right]) |> ignore
    let v_controller_inspection : @bridge.V = @bridge.invoke(
      v_ad830_plus_controller.val,
      [v_root, v_right],
    )
    let v_stage : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("真空走台"),
        v_left,
        @bridge.value(0.8),
        @bridge.value(0.28),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
      v_root,
      v_left,
      @bridge.value(0.62),
      @bridge.value(0.02),
      @bridge.value(1.13),
      @bridge.value(3.65),
    ])
    |> ignore
    for
      item_46254 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_46254
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_stage,
        @bridge.value("steelDark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.477)),
        ),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.07))),
        @bridge.value(0.48),
        @bridge.value(0.14),
        @bridge.value(1.3),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_stage,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.019),
      @bridge.value(-@bridge.number(@bridge.value(0.19))),
      @bridge.value(0.67),
      @bridge.value(0.096),
      @bridge.value(0.141),
    ])
    |> ignore
    for
      item_46390 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.565))),
          @bridge.value(0.565),
        ]),
      ) {
      let v_x : @bridge.V = item_46390
      for
        item_46420 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.51))),
            @bridge.value(0.51),
          ]),
        ) {
        let v_z : @bridge.V = item_46420
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_stage,
          @bridge.value("frame"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.062))),
          v_z,
          @bridge.value(0.171),
          @bridge.value(0.037),
          @bridge.value(0.28),
        ])
        |> ignore
      }
    }
    v_chuck.val = @bridge.invoke(v_dicing_chuck.val, [
      v_stage, v_wafer_radius, v_aperture_x,
    ])
    let v_profiler : @bridge.V = @bridge.invoke(v_groove_profiler.val, [
      v_root,
      @equipment_support.required(v_chuck.val, "carrier"),
      v_left,
    ])
    let v_cut_length : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "sqrt",
      [
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "pow", [
              v_wafer_radius,
              @bridge.value(2),
            ]),
          ) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "pow", [
              @bridge.value(
                @bridge.number(v_spindle_spacing.val) -
                @bridge.number(v_blade_offset.val),
              ),
              @bridge.value(2),
            ]),
          ),
        ),
      ],
    )
    let v_kerfs : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_mark : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                @equipment_support.required(v_chuck.val, "carrier"),
                @bridge.value("charcoal"),
                @bridge.value(
                  @bridge.number(v_side) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_spindle_spacing.val) -
                      @bridge.number(v_blade_offset.val),
                    ),
                  ),
                ),
                @bridge.value(0.416),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_blade_face.val) *
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(0.006),
                @bridge.value(1),
              ]),
            ],
          )
          @bridge.put(
            v_mark,
            "name",
            @bridge.add(@bridge.value("Dicing kerf witness "), v_side),
          )
          |> ignore
          return v_mark
        }),
      ],
    )
    let v_stage_at : @bridge.V = @bridge.value((v_p : @bridge.V) => {
      @bridge.add(
        @bridge.add(
          @bridge.value(0.28),
          @bridge.value(
            @bridge.number(v_setup_travel.val) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.01), @bridge.value(0.085)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.23), @bridge.value(0.31)],
                  ),
                ),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(
                        @equipment_support.required(bindings, "ease"),
                        [v_p, @bridge.value(0.36), @bridge.value(0.98)],
                      ),
                    ) *
                    @bridge.number(
                      @equipment_support.required(@bridge.global("Math"), "PI"),
                    ),
                  ),
                ) *
                @bridge.number(@bridge.value(2)),
              ),
            ]),
          ) *
          @bridge.number(@bridge.value(0.98)),
        ),
      )
    })
    let v_lowered : @bridge.V = @bridge.value((
      v_p : @bridge.V,
      v_offset : @bridge.V,
    ) => {
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.355),
                @bridge.value(0.42),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.92),
                @bridge.value(0.97),
              ]),
            ),
          ),
        ) *
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_offset,
                @bridge.add(v_cut_length, @bridge.value(0.024)),
                @bridge.add(v_cut_length, @bridge.value(0.15)),
              ]),
            ),
          ),
        ),
      )
    })
    for
      item_47239 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.35))),
          @bridge.value(1.35),
        ]),
      ) {
      let v_x : @bridge.V = item_47239
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_root,
        @bridge.value("frame"),
        @bridge.add(v_left, v_x),
        @bridge.value(1.5),
        @bridge.value(-@bridge.number(@bridge.value(0.8))),
        @bridge.value(0.25),
        @bridge.value(2),
        @bridge.value(0.31),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_root,
      @bridge.value("steelDark"),
      v_left,
      @bridge.value(2.35),
      @bridge.value(-@bridge.number(@bridge.value(0.81))),
      @bridge.value(2.64),
      @bridge.value(0.28),
      @bridge.value(0.28),
    ])
    |> ignore
    let v_saws : @bridge.V = @bridge.list([])
    for
      item_47419 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_47419
      let v_saw : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_root,
          @bridge.add(@bridge.value("Dicing opposed spindle "), v_side),
          @bridge.add(
            v_left,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(v_spindle_spacing.val),
            ),
          ),
          @bridge.value(1.56),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.16)),
          ),
        ],
      )
      @bridge.call(v_saws, "push", [
        {
          let object_47572 = @bridge.object([])
          @bridge.put(object_47572, "saw", v_saw) |> ignore
          @bridge.put(object_47572, "side", v_side) |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_47572,
            @bridge.invoke(v_dicing_spindle.val, [v_saw, v_side]),
          ])
          |> ignore
          @bridge.put(
            object_47572,
            "sensor",
            @bridge.invoke(v_blade_setup.val, [
              v_stage,
              v_side,
              @bridge.add(
                @bridge.value(1.226),
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.16)),
                ),
              ),
            ]),
          )
          |> ignore
          object_47572
        },
      ])
      |> ignore
    }
    let v_handler : @bridge.V = @bridge.invoke(v_dfd_frame_handling.val, [
      v_root, v_left,
    ])
    v_setup_travel.val = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(
                  @equipment_support.required(
                    v_saws,
                    @bridge.text(@bridge.value(0)),
                  ),
                  "saw",
                ),
                "position",
              ),
              "z",
            ),
          ) -
          @bridge.number(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(
                      v_saws,
                      @bridge.text(@bridge.value(0)),
                    ),
                    "sensor",
                  ),
                  "setup",
                ),
                "position",
              ),
              "z",
            ),
          ),
        ),
      ) -
      @bridge.number(@bridge.value(0.28)),
    )
    let v_frame : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("供料转盘"),
        @bridge.value(
          @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
        ),
        @bridge.value(0.99),
        @bridge.value(0.63),
      ],
    )
    let v_tape_height : @bridge.V = @bridge.value(0.12)
    let v_tape_y : @bridge.V = @bridge.add(
      @equipment_support.required(
        @equipment_support.required(v_frame, "position"),
        "y",
      ),
      v_tape_height,
    )
    let v_receiver_x : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
        ),
      ) -
      @bridge.number(v_aperture_x),
    )
    let v_receiver_y : @bridge.V = @bridge.value(
      @bridge.number(v_tape_y) - @bridge.number(@bridge.value(0.373)),
    )
    let v_transfer : @bridge.V = @bridge.invoke(v_frame_transfer.val, [
      v_root,
      v_left,
      v_receiver_x,
      @bridge.value(0.63),
      @bridge.add(v_receiver_y, @bridge.value(0.306)),
    ])
    let v_ring_profile : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([@bridge.value(0.386), @bridge.value(0.073)]),
        @bridge.list([@bridge.value(0.454), @bridge.value(0.073)]),
        @bridge.list([@bridge.value(0.454), @bridge.value(0.124)]),
        @bridge.list([@bridge.value(0.386), @bridge.value(0.124)]),
        @bridge.list([@bridge.value(0.386), @bridge.value(0.073)]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_48169 : @bridge.V = arg_0
          let v_r : @bridge.V = @equipment_support.required(group_48169, "0")
          let v_y : @bridge.V = @equipment_support.required(group_48169, "1")
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            [v_r, v_y],
          )
        }),
      ],
    )
    @bridge.call(v_frame, "add", [
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            v_ring_profile,
            @bridge.value(48),
          ]),
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "steelDark",
          ),
        ],
      ),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_frame,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.124),
      @bridge.value(0),
      @bridge.value(0.864),
    ])
    |> ignore
    let v_deform_tape : @bridge.V = @bridge.invoke(v_die_tape.val, [
      v_frame, v_tape_height,
    ])
    {
      let mut v_x : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(2)))
      let mut first_48374 = true
      while true {
        if first_48374 {
          first_48374 = false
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
            @bridge.value(@bridge.compare(v_x, @bridge.value(2), "<=")),
          ) {
          break
        }
        let mut v_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(2)),
        )
        let mut first_48410 = true
        while true {
          if first_48410 {
            first_48410 = false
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
              @bridge.value(@bridge.compare(v_z, @bridge.value(2), "<=")),
            ) {
            break
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(
                      @bridge.call(@bridge.global("Math"), "abs", [v_x]),
                      @bridge.call(@bridge.global("Math"), "abs", [v_z]),
                    ),
                    @bridge.value(3),
                    ">",
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_x, @bridge.value(0))),
                    () => @bridge.value(@bridge.equal(v_z, @bridge.value(0))),
                  )
                },
              ),
            ) {
            continue
          }
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_frame,
            @bridge.value("gold"),
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(0.153)),
            ),
            @bridge.add(v_tape_height, @bridge.value(0.011)),
            @bridge.value(
              @bridge.number(v_z) * @bridge.number(@bridge.value(0.153)),
            ),
            @bridge.value(0.066),
            @bridge.value(0.022),
            @bridge.value(0.066),
          ])
          |> ignore
        }
      }
    }
    let v_die_y : @bridge.V = @bridge.add(v_tape_y, @bridge.value(0.02))
    v_die.val = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_root,
          @bridge.value("gold"),
          @bridge.value(
            @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
          ),
          v_die_y,
          @bridge.value(0.63),
          @bridge.value(0.12),
          @bridge.value(0.04),
          @bridge.value(0.12),
        ]),
      ],
    )
    @bridge.put(v_die.val, "name", @bridge.value("Tracked picked bare die"))
    |> ignore
    let v_receiver_corners : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V, v_index : @bridge.V) => {
          let v_fiducial : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "moving"),
            [
              @bridge.invoke(@equipment_support.required(bindings, "block"), [
                v_die.val,
                @bridge.value("white"),
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.365)),
                ),
                @bridge.value(0.515),
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.365)),
                ),
                @bridge.value(0.1),
                @bridge.value(0.03),
                @bridge.value(0.1),
              ]),
            ],
          )
          @bridge.put(
            v_fiducial,
            "name",
            @bridge.add(@bridge.value("PK-11 die corner "), v_index),
          )
          |> ignore
          return @bridge.list([v_side, v_index])
        }),
      ],
    )
    let v_ejector : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("Tape underside ejector"),
        @bridge.value(
          @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
        ),
        @bridge.value(0.84),
        @bridge.value(0.63),
      ],
    )
    let v_barrel_profile : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(0.122),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
        ]),
        @bridge.list([
          @bridge.value(0.182),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
        ]),
        @bridge.list([@bridge.value(0.182), @bridge.value(0.202)]),
        @bridge.list([@bridge.value(0.122), @bridge.value(0.202)]),
        @bridge.list([
          @bridge.value(0.122),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_49146 : @bridge.V = arg_0
          let v_r : @bridge.V = @equipment_support.required(group_49146, "0")
          let v_y : @bridge.V = @equipment_support.required(group_49146, "1")
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            [v_r, v_y],
          )
        }),
      ],
    )
    let v_barrel_material : @bridge.V = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "materials"),
        "charcoal",
      ),
      "clone",
      [],
    )
    @bridge.put(
      v_barrel_material,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    @bridge.call(v_ejector, "add", [
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            v_barrel_profile,
            @bridge.value(26),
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
          v_barrel_material,
        ],
      ),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_ejector,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.17))),
      @bridge.value(0),
      @bridge.value(0.365),
      @bridge.value(0.043),
    ])
    |> ignore
    let v_cap_shape : @bridge.V = @bridge.call(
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
        @bridge.value(0.178),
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
    let v_pin_positions : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.041))),
        @bridge.value(0.041),
      ]),
      "flatMap",
      [
        @bridge.value((v_x : @bridge.V) => {
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.041))),
              @bridge.value(0.041),
            ]),
            "map",
            [@bridge.value((v_z : @bridge.V) => @bridge.list([v_x, v_z]))],
          )
        }),
      ],
    )
    for item_49576 in @bridge.entries(v_pin_positions) {
      let group_49587 : @bridge.V = item_49576
      let v_x : @bridge.V = @equipment_support.required(group_49587, "0")
      let v_z : @bridge.V = @equipment_support.required(group_49587, "1")
      @bridge.call(@equipment_support.required(v_cap_shape, "holes"), "push", [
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
            @bridge.value(0.014),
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
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_49685 = true
      while true {
        if first_49685 {
          first_49685 = false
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
            @bridge.value(
              @bridge.number(v_i) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(6)),
        )
        @bridge.call(
          @equipment_support.required(v_cap_shape, "holes"),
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
                @bridge.value(
                  @bridge.number(@bridge.value(0.132)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.132)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                  ),
                ),
                @bridge.value(0.009),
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
          ],
        )
        |> ignore
      }
    }
    let v_cap : @bridge.V = @bridge.construct(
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
            v_cap_shape,
            @bridge.object([
              ("depth", @bridge.value(0.036)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(8)),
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
      @equipment_support.required(v_cap, "rotation"),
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
      @equipment_support.required(v_cap, "position"),
      "y",
      @bridge.value(0.233),
    )
    |> ignore
    @bridge.put(
      v_cap,
      "name",
      @bridge.value("Vacuum ejector cap with real bores"),
    )
    |> ignore
    @bridge.call(v_ejector, "add", [v_cap]) |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_ejector,
      @bridge.value("cyan"),
      @bridge.value(0),
      @bridge.value(0.265),
      @bridge.value(0),
      @bridge.value(0.267),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_ejector,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.value(0.145),
        @bridge.value(0.154),
        @bridge.value(0.04),
      ]),
      @bridge.list([
        @bridge.value(0.335),
        @bridge.value(0.075),
        @bridge.value(0.23),
      ]),
      @bridge.value(0.055),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_ejector,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.value(0.335),
        @bridge.value(0.075),
        @bridge.value(0.23),
      ]),
      @bridge.list([
        @bridge.value(0.5),
        @bridge.value(-@bridge.number(@bridge.value(0.18))),
        @bridge.value(0.39),
      ]),
      @bridge.value(0.055),
    ])
    |> ignore
    let v_needle : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_ejector,
        @bridge.value("Ejector pin carrier"),
        @bridge.value(0),
        @bridge.value(0.19),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_needle,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.096))),
      @bridge.value(0),
      @bridge.value(0.173),
      @bridge.value(0.064),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_needle,
      @bridge.value("steelDark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.183))),
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0.154),
    ])
    |> ignore
    let v_sleeve : @bridge.V = @bridge.invoke(
      @bridge.value(@equipment_shapes.lathe),
      [
        @equipment_support.required(bindings, "Rend"),
        @bridge.call(
          @bridge.list([
            @bridge.list([@bridge.value(0.0094), @bridge.value(0.138)]),
            @bridge.list([@bridge.value(0.0145), @bridge.value(0.138)]),
            @bridge.list([@bridge.value(0.0145), @bridge.value(0.182)]),
            @bridge.list([@bridge.value(0.0094), @bridge.value(0.182)]),
            @bridge.list([@bridge.value(0.0094), @bridge.value(0.138)]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_50536 : @bridge.V = arg_0
              let v_radius : @bridge.V = @equipment_support.required(
                group_50536, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_50536, "1",
              )
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Vector2",
                ),
                [v_radius, v_y],
              )
            }),
          ],
        ),
        @bridge.value(16),
      ],
    )
    for
      item_50584 in @bridge.entries(
        @bridge.call(v_pin_positions, "entries", []),
      ) {
      let group_50595 : @bridge.V = item_50584
      let v_i : @bridge.V = @equipment_support.required(group_50595, "0")
      let group_50598 : @bridge.V = @equipment_support.required(
        group_50595, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_50598, "0")
      let v_z : @bridge.V = @equipment_support.required(group_50598, "1")
      @bridge.put(
        @bridge.invoke(@equipment_support.required(bindings, "moving"), [
          @bridge.invoke(@equipment_support.required(bindings, "drum"), [
            v_needle,
            @bridge.value("steel"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.018))),
            v_z,
            @bridge.value(0.018),
            @bridge.value(0.178),
          ]),
        ]),
        "name",
        @bridge.add(@bridge.value("Tape ejector pin "), v_i),
      )
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_needle,
        @bridge.value("gold"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.061))),
        v_z,
        @bridge.value(0.033),
        @bridge.value(0.038),
      ])
      |> ignore
      let v_guide : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          v_sleeve,
          @equipment_support.required(
            @equipment_support.required(bindings, "materials"),
            "steelDark",
          ),
        ],
      )
      @bridge.call(@equipment_support.required(v_guide, "position"), "set", [
        v_x,
        @bridge.value(0),
        v_z,
      ])
      |> ignore
      @bridge.call(v_ejector, "add", [v_guide]) |> ignore
    }
    let v_substrate : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("封装基板导轨"),
        @bridge.add(v_right, @bridge.value(0.68)),
        @bridge.value(1.11),
        @bridge.value(0.63),
      ],
    )
    let v_specimen_scale : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.31)) / @bridge.number(@bridge.value(0.102)),
    )
    let v_leadframe_width : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.102)) * @bridge.number(v_specimen_scale),
    )
    let v_leadframe_length : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.3)) * @bridge.number(v_specimen_scale),
    )
    let v_leadframe_thickness : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.00076)) * @bridge.number(v_specimen_scale),
    )
    let v_leadframe_bottom : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.04)) -
      @bridge.number(v_leadframe_thickness),
    )
    let v_guide_offset : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(v_leadframe_width) / @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(0.027),
    )
    let v_substrate_guides : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_root, @bridge.value("AD830Plus leadframe guide rails")],
    )
    @bridge.invoke(@equipment_support.required(bindings, "railPair"), [
      v_substrate_guides,
      @bridge.add(v_right, @bridge.value(0.46)),
      @bridge.value(0.71),
      @bridge.value(0.63),
      @bridge.value(
        @bridge.number(@bridge.value(2)) * @bridge.number(v_guide_offset),
      ),
      @bridge.value(1.58),
      @bridge.value("x"),
    ])
    |> ignore
    let v_anvil : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_substrate, @bridge.value("AD830Plus magnetic anvil support")],
    )
    let v_insert : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [v_anvil, @bridge.value("AD830Plus replaceable anvil insert")],
    )
    let v_bearing_face : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_insert,
          @bridge.value("steelDark"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_leadframe_bottom) -
            @bridge.number(@bridge.value(0.056)),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_leadframe_length) *
            @bridge.number(@bridge.value(0.87)),
          ),
          @bridge.value(0.112),
          v_leadframe_width,
        ]),
      ],
    )
    @bridge.put(
      v_bearing_face,
      "name",
      @bridge.value("AD830Plus anvil bearing face"),
    )
    |> ignore
    let v_insert_bottom : @bridge.V = @bridge.value(
      @bridge.number(v_leadframe_bottom) - @bridge.number(@bridge.value(0.112)),
    )
    let v_half_length : @bridge.V = @bridge.value(
      @bridge.number(v_leadframe_length) * @bridge.number(@bridge.value(0.46)),
    )
    let v_half_width : @bridge.V = @bridge.value(
      @bridge.number(v_leadframe_width) * @bridge.number(@bridge.value(0.5)),
    )
    let v_cradle_outline : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [
        @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(v_half_length)),
              @bridge.value(-@bridge.number(v_half_width)),
            ]),
            @bridge.list([
              v_half_length,
              @bridge.value(-@bridge.number(v_half_width)),
            ]),
            @bridge.list([v_half_length, v_half_width]),
            @bridge.list([
              @bridge.value(-@bridge.number(v_half_length)),
              v_half_width,
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_52061 : @bridge.V = arg_0
              let v_x : @bridge.V = @equipment_support.required(
                group_52061, "0",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_52061, "1",
              )
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Vector2",
                ),
                [v_x, v_z],
              )
            }),
          ],
        ),
      ],
    )
    for
      item_52096 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.182))),
          @bridge.value(0.182),
        ]),
      ) {
      let v_x : @bridge.V = item_52096
      for
        item_52124 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.072))),
            @bridge.value(0.072),
          ]),
        ) {
        let v_z : @bridge.V = item_52124
        @bridge.call(
          @equipment_support.required(v_cradle_outline, "holes"),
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
                v_z,
                @bridge.value(0.031),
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
          ],
        )
        |> ignore
      }
    }
    let v_cradle : @bridge.V = @bridge.construct(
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
            v_cradle_outline,
            @bridge.object([
              ("depth", @bridge.value(0.048)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(16)),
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
      @equipment_support.required(v_cradle, "rotation"),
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
      @equipment_support.required(v_cradle, "position"),
      "y",
      @bridge.value(
        @bridge.number(v_insert_bottom) - @bridge.number(@bridge.value(0.048)),
      ),
    )
    |> ignore
    @bridge.put(
      v_cradle,
      "name",
      @bridge.value("AD830Plus insert receiving face"),
    )
    |> ignore
    @bridge.call(v_anvil, "add", [v_cradle]) |> ignore
    let v_guide_top : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.add(
          @bridge.add(@bridge.value(0.71), @bridge.value(0.08)),
          @bridge.value(
            @bridge.number(@bridge.value(0.045)) /
            @bridge.number(@bridge.value(2)),
          ),
        ),
      ) -
      @bridge.number(
        @equipment_support.required(
          @equipment_support.required(v_substrate, "position"),
          "y",
        ),
      ),
    )
    for
      item_52572 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.182))),
          @bridge.value(0.182),
        ]),
      ) {
      let v_x : @bridge.V = item_52572
      for
        item_52601 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_52601
        let v_shoe : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "group"),
          [
            v_anvil,
            @bridge.value("AD830Plus rail contact shoe"),
            v_x,
            v_guide_top,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(v_guide_offset),
            ),
          ],
        )
        let v_shoe_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_insert_bottom) -
              @bridge.number(@bridge.value(0.048)),
            ),
          ) -
          @bridge.number(v_guide_top),
        )
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_shoe,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_shoe_height) / @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(0),
          @bridge.value(0.095),
          v_shoe_height,
          @bridge.value(0.082),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_anvil,
          @bridge.value("charcoal"),
          v_x,
          @bridge.value(
            @bridge.number(v_insert_bottom) -
            @bridge.number(@bridge.value(0.008)),
          ),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.072)),
          ),
          @bridge.value(0.062),
          @bridge.value(0.016),
        ])
        |> ignore
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_anvil,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.011),
          @bridge.value(
            @bridge.number(v_side) *
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_leadframe_width) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(0.015),
              ),
            ),
          ),
          @bridge.value(0.11),
          @bridge.value(0.071),
          @bridge.value(0.03),
        ])
        |> ignore
      }
    }
    let v_leadframe_assembly : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_substrate,
        @bridge.value("AD830Plus removable leadframe witness assembly"),
      ],
    )
    let v_leadframe : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_leadframe_assembly,
          @bridge.value("board"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(0.04)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_leadframe_thickness) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
          @bridge.value(0),
          v_leadframe_length,
          v_leadframe_thickness,
          v_leadframe_width,
        ]),
      ],
    )
    @bridge.put(
      v_leadframe,
      "name",
      @bridge.value("AD830Plus 300×102×0.76 leadframe"),
    )
    |> ignore
    {
      let mut v_x : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(2)))
      let mut first_53263 = true
      while true {
        if first_53263 {
          first_53263 = false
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
            @bridge.value(@bridge.compare(v_x, @bridge.value(2), "<=")),
          ) {
          break
        }
        let v_pad : @bridge.V = @bridge.invoke(
          @equipment_support.required(bindings, "block"),
          [
            v_leadframe_assembly,
            @bridge.value("gold"),
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(0.081)),
            ),
            @bridge.value(0.047),
            @bridge.value(0),
            @bridge.value(0.065),
            @bridge.value(0.015),
            @bridge.value(0.121),
          ],
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_x, @bridge.value(0)))) {
          @bridge.put(
            @bridge.invoke(@equipment_support.required(bindings, "moving"), [
              v_pad,
            ]),
            "name",
            @bridge.value("Die attach witness pad"),
          )
          |> ignore
        }
      }
    }
    for item_53448 in @bridge.entries(v_receiver_corners) {
      let group_53459 : @bridge.V = item_53448
      let v_side : @bridge.V = @equipment_support.required(group_53459, "0")
      let v_index : @bridge.V = @equipment_support.required(group_53459, "1")
      let v_target : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "moving"),
        [
          @bridge.invoke(@equipment_support.required(bindings, "block"), [
            v_leadframe_assembly,
            @bridge.value("copper"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.0438)),
            ),
            @bridge.value(0.0545),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.0438)),
            ),
            @bridge.value(0.018),
            @bridge.value(0.005),
            @bridge.value(0.018),
          ]),
        ],
      )
      @bridge.put(
        v_target,
        "name",
        @bridge.add(@bridge.value("PK-11 placement fiducial "), v_index),
      )
      |> ignore
    }
    let v_alignment : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("视觉定位模组"),
        @bridge.add(v_right, @bridge.value(0.52)),
        @bridge.value(2.23),
        @bridge.value(-@bridge.number(@bridge.value(0.49))),
      ],
    )
    let v_vision_backplate : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_root,
          @bridge.value("frame"),
          v_right,
          @bridge.value(1.92),
          @bridge.value(-@bridge.number(@bridge.value(0.88))),
          @bridge.value(2.68),
          @bridge.value(0.8),
          @bridge.value(0.43),
        ]),
      ],
    )
    for
      item_53808 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_53808
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_root,
        @bridge.value("frame"),
        @bridge.add(
          v_right,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.29)),
          ),
        ),
        @bridge.value(1.005),
        @bridge.value(-@bridge.number(@bridge.value(0.88))),
        @bridge.value(0.13),
        @bridge.value(1.03),
        @bridge.value(0.43),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_alignment,
      @bridge.value("charcoal"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.47),
      @bridge.value(0.34),
      @bridge.value(0.43),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_alignment,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
      @bridge.value(0.09),
      @bridge.value(0.31),
      @bridge.value(0.17),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_alignment,
      @bridge.value("cyan"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.345))),
      @bridge.value(0.09),
      @bridge.value(0.22),
      @bridge.value(0.045),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_54057 = true
      while true {
        if first_54057 {
          first_54057 = false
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
        @bridge.invoke(@equipment_support.required(bindings, "block"), [
          v_alignment,
          @bridge.value("blue"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.16))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.08)),
            ),
          ),
          @bridge.value(0.185),
          @bridge.value(0.03),
          @bridge.value(0.04),
          @bridge.value(0.04),
          @bridge.value(0.26),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_alignment,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.46))),
      @bridge.value(0.048),
      @bridge.value(0.61),
      @bridge.value(1.56),
      @bridge.value(0.128),
      @bridge.value(0.093),
    ])
    |> ignore
    for
      item_54212 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.1))),
            @bridge.value("pre-bond"),
          ]),
          @bridge.list([@bridge.value(0.16), @bridge.value("post-bond")]),
        ]),
      ) {
      let group_54223 : @bridge.V = item_54212
      let v_x : @bridge.V = @equipment_support.required(group_54223, "0")
      let v_name : @bridge.V = @equipment_support.required(group_54223, "1")
      let v_relay : @bridge.V = @bridge.invoke(
        @equipment_support.required(bindings, "group"),
        [
          v_alignment,
          @bridge.add(
            @bridge.add(@bridge.value("AD830Plus fixed "), v_name),
            @bridge.value(" optical port"),
          ),
          v_x,
          @bridge.value(0.022),
          @bridge.value(1.12),
        ],
      )
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_alignment,
        @bridge.value("steelDark"),
        v_x,
        @bridge.value(0.062),
        @bridge.value(0.766),
        @bridge.value(0.082),
        @bridge.value(0.083),
        @bridge.value(0.66),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_relay,
        @bridge.value("steelDark"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.168),
        @bridge.value(0.094),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_relay,
        @bridge.value("cyan"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.056))),
        @bridge.value(0),
        @bridge.value(0.128),
        @bridge.value(0.027),
      ])
      |> ignore
    }
    let v_dispenser : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("AD830Plus dual dispense heads"),
        v_right,
        @bridge.value(1.32),
        @bridge.value(-@bridge.number(@bridge.value(0.31))),
      ],
    )
    for
      item_54597 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.275))),
          @bridge.value(0.275),
        ]),
      ) {
      let v_x : @bridge.V = item_54597
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_dispenser,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.51),
        @bridge.value(-@bridge.number(@bridge.value(0.062))),
        @bridge.value(0.164),
        @bridge.value(0.6),
        @bridge.value(0.19),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_dispenser,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.408),
        @bridge.value(0),
        @bridge.value(0.12),
        @bridge.value(0.29),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_dispenser,
        @bridge.value("charcoal"),
        v_x,
        @bridge.value(0.218),
        @bridge.value(0),
        @bridge.value(0.072),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "drum"), [
        v_dispenser,
        @bridge.value("gold"),
        v_x,
        @bridge.value(0.155),
        @bridge.value(0),
        @bridge.value(0.026),
        @bridge.value(0.055),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
        v_dispenser,
        @bridge.value("blue"),
        @bridge.list([v_x, @bridge.value(0.54), @bridge.value(0)]),
        @bridge.list([
          v_x,
          @bridge.value(0.67),
          @bridge.value(-@bridge.number(@bridge.value(0.19))),
        ]),
        @bridge.value(0.026),
      ])
      |> ignore
    }
    let v_arm : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("旋转吸嘴臂"),
        @bridge.add(v_right, @bridge.value(0.05)),
        @bridge.value(1.81),
        @bridge.value(0.63),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "motor"), [
      v_root,
      @bridge.add(v_right, @bridge.value(0.05)),
      @bridge.value(1.31),
      @bridge.value(0.63),
      @bridge.value(0.33),
      @bridge.value(0.99),
      @bridge.value("y"),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "drum"), [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.022),
      @bridge.value(0),
      @bridge.value(0.45),
      @bridge.value(0.17),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_arm,
      @bridge.value("steelDark"),
      @bridge.value(0.32),
      @bridge.value(0.04),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.14),
      @bridge.value(0.29),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(0.58),
      @bridge.value(0.036),
      @bridge.value(0),
      @bridge.value(0.32),
      @bridge.value(0.128),
      @bridge.value(0.27),
    ])
    |> ignore
    for
      item_55145 in @bridge.entries(
        @bridge.list([@bridge.value(0.485), @bridge.value(0.71)]),
      ) {
      let v_x : @bridge.V = item_55145
      for
        item_55172 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.098))),
            @bridge.value(0.098),
          ]),
        ) {
        let v_z : @bridge.V = item_55172
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_arm,
          @bridge.value("charcoal"),
          v_x,
          @bridge.value(0.105),
          v_z,
          @bridge.value(0.044),
          @bridge.value(0.014),
        ])
        |> ignore
      }
    }
    let v_approach : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_arm,
        @bridge.value("AD830Plus approach axis carriage"),
        @bridge.value(0.63),
        @bridge.value(0.082),
      ],
    )
    for
      item_55464 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.12),
        ]),
      ) {
      let v_x : @bridge.V = item_55464
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_arm,
        @bridge.value("steel"),
        @bridge.add(@bridge.value(0.63), v_x),
        @bridge.value(0.088),
        @bridge.value(0.029),
        @bridge.value(0.029),
        @bridge.value(0.37),
        @bridge.value(0.052),
      ])
      |> ignore
      @bridge.invoke(@equipment_support.required(bindings, "block"), [
        v_approach,
        @bridge.value("steelDark"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.019))),
        @bridge.value(0.029),
        @bridge.value(0.067),
        @bridge.value(0.107),
        @bridge.value(0.113),
      ])
      |> ignore
    }
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_approach,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.015),
      @bridge.value(0.122),
      @bridge.value(0.259),
      @bridge.value(0.132),
      @bridge.value(0.068),
    ])
    |> ignore
    let v_nozzle : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_arm,
        @bridge.value("真空吸针"),
        @bridge.value(0.63),
        @bridge.value(-@bridge.number(@bridge.value(0.11))),
        @bridge.value(0),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_nozzle, "userData"),
      "angularBias",
      @bridge.value(0),
    )
    |> ignore
    let v_force : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_arm,
        @bridge.value("AD830Plus independent load shaft collar"),
        @bridge.value(0.63),
        @bridge.value(0.206),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_force,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.123),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_force,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0.013),
      @bridge.value(-@bridge.number(@bridge.value(0.04))),
      @bridge.value(0.065),
      @bridge.value(0.036),
      @bridge.value(0.064),
    ])
    |> ignore
    let v_collet_face : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.285)),
    )
    let v_profile : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0.01), v_collet_face]),
      @bridge.list([@bridge.value(0.034), v_collet_face]),
      @bridge.list([
        @bridge.value(0.034),
        @bridge.value(-@bridge.number(@bridge.value(0.258))),
      ]),
      @bridge.list([
        @bridge.value(0.021),
        @bridge.value(-@bridge.number(@bridge.value(0.23))),
      ]),
      @bridge.list([
        @bridge.value(0.021),
        @bridge.value(-@bridge.number(@bridge.value(0.167))),
      ]),
      @bridge.list([
        @bridge.value(0.037),
        @bridge.value(-@bridge.number(@bridge.value(0.144))),
      ]),
      @bridge.list([
        @bridge.value(0.037),
        @bridge.value(-@bridge.number(@bridge.value(0.086))),
      ]),
      @bridge.list([
        @bridge.value(0.054),
        @bridge.value(-@bridge.number(@bridge.value(0.076))),
      ]),
      @bridge.list([
        @bridge.value(0.054),
        @bridge.value(-@bridge.number(@bridge.value(0.031))),
      ]),
      @bridge.list([
        @bridge.value(0.036),
        @bridge.value(-@bridge.number(@bridge.value(0.024))),
      ]),
      @bridge.list([@bridge.value(0.036), @bridge.value(0.267)]),
      @bridge.list([@bridge.value(0.01), @bridge.value(0.267)]),
      @bridge.list([@bridge.value(0.01), v_collet_face]),
    ])
    let v_collet : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_56357 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_56357, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_56357, "1",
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
        ]),
        @equipment_support.required(
          @equipment_support.required(bindings, "materials"),
          "steel",
        ),
      ],
    )
    @bridge.put(
      v_collet,
      "name",
      @bridge.value("AD830Plus through-bored rotary collet"),
    )
    |> ignore
    @bridge.call(v_nozzle, "add", [v_collet]) |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "rim"), [
      v_nozzle,
      @bridge.value("gold"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.133))),
      @bridge.value(0),
      @bridge.value(0.08),
    ])
    |> ignore
    let v_suction : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "moving"),
      [
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_nozzle,
          @bridge.value("cyan"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.164))),
          @bridge.value(0),
          @bridge.value(0.012),
          @bridge.value(0.18),
        ]),
      ],
    )
    @bridge.put(v_suction, "name", @bridge.value("Die pickup vacuum witness"))
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_arm,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.value(0.04),
        @bridge.value(0.145),
        @bridge.value(0.04),
      ]),
      @bridge.list([
        @bridge.value(0.54),
        @bridge.value(0.145),
        @bridge.value(0.04),
      ]),
      @bridge.value(0.035),
    ])
    |> ignore
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_arm,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.value(0.54),
        @bridge.value(0.145),
        @bridge.value(0.04),
      ]),
      @bridge.list([
        @bridge.value(0.64),
        @bridge.value(0.047),
        @bridge.value(0.04),
      ]),
      @bridge.value(0.035),
    ])
    |> ignore
    let v_vacuum : @bridge.V = @bridge.invoke(
      @equipment_support.required(bindings, "group"),
      [
        v_root,
        @bridge.value("真空歧管"),
        @bridge.add(v_right, @bridge.value(1.17)),
        @bridge.value(0.79),
        @bridge.value(-@bridge.number(@bridge.value(0.4))),
      ],
    )
    @bridge.invoke(@equipment_support.required(bindings, "block"), [
      v_vacuum,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.6),
      @bridge.value(0.18),
      @bridge.value(0.29),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_56882 = true
      while true {
        if first_56882 {
          first_56882 = false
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
        @bridge.invoke(@equipment_support.required(bindings, "drum"), [
          v_vacuum,
          @bridge.value("copper"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.21))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.14)),
            ),
          ),
          @bridge.value(0.12),
          @bridge.value(0),
          @bridge.value(0.075),
          @bridge.value(0.11),
        ])
        |> ignore
      }
    }
    @bridge.invoke(@equipment_support.required(bindings, "conduit"), [
      v_root,
      @bridge.value("blue"),
      @bridge.list([
        @bridge.add(v_right, @bridge.value(0.05)),
        @bridge.value(0.92),
        @bridge.value(0.6),
      ]),
      @bridge.list([
        @bridge.add(v_right, @bridge.value(1.17)),
        @bridge.value(0.9),
        @bridge.value(-@bridge.number(@bridge.value(0.4))),
      ]),
      @bridge.value(0.055),
    ])
    |> ignore
    let v_parts : @bridge.V = @bridge.list([
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("真空走台与旋转接头"),
        @bridge.value(
          "压爪锁住贴膜框架，多孔陶瓷盘吸住贴膜。走台回到导轨起点后转 90°，固定气路继续保持吸附。",
        ),
        @bridge.list([v_left, @bridge.value(1.05), @bridge.value(0.44)]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          ({
            v_inspecting_chuck = v_selected
            v_inspecting_chuck
          })
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stage, "position"),
            "z",
            @bridge.add(
              @bridge.value(0.28),
              @bridge.value(
                @bridge.number(@bridge.value(0.46)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_chuck.val, "mount", [v_t, v_selected]) |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(v_chuck.val, "run", [v_p]) |> ignore
          @bridge.invoke(v_follow_coupon.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(1.47),
          @bridge.value(1.87),
          @bridge.value(4.52),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("相向气浮主轴与刀片"),
        @bridge.value(
          "两刀分别通过对射测高。抬刀回位后开启主轴和供液，再沿切割道进给。停液前先让刀刃退出晶圆。",
        ),
        @bridge.list([
          v_left,
          @bridge.value(1.38),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
        ]),
        @bridge.value((v_t : @bridge.V) => {
          for item_57661 in @bridge.entries(v_saws) {
            let group_57672 : @bridge.V = item_57661
            let v_saw : @bridge.V = @equipment_support.required(
              group_57672, "saw",
            )
            let v_side : @bridge.V = @equipment_support.required(
              group_57672, "side",
            )
            let v_spindle : @bridge.V = @equipment_support.required(
              group_57672, "spindle",
            )
            let v_flow : @bridge.V = @equipment_support.required(
              group_57672, "flow",
            )
            let v_tracer : @bridge.V = @equipment_support.required(
              group_57672, "tracer",
            )
            let v_sensor : @bridge.V = @equipment_support.required(
              group_57672, "sensor",
            )
            let v_height : @bridge.V = if @bridge.truth(v_inspecting_chuck) {
              @bridge.value(2.26)
            } else {
              @bridge.add(
                @bridge.value(1.74),
                @bridge.value(
                  @bridge.number(@bridge.value(0.38)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              )
            }
            @bridge.call(
              @equipment_support.required(v_saw, "position"),
              "set",
              [
                @bridge.add(
                  v_left,
                  @bridge.value(
                    @bridge.number(v_side) *
                    @bridge.number(
                      @bridge.add(
                        v_spindle_spacing.val,
                        @bridge.value(
                          @bridge.number(@bridge.value(0.65)) *
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.value(1)) -
                              @bridge.number(v_t),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                v_height,
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.16)),
                ),
              ],
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_spindle, "position"),
              "x",
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.7))),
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
              @equipment_support.required(v_spindle, "rotation"),
              "x",
              @bridge.value(0),
            )
            |> ignore
            @bridge.put(v_flow, "visible", @bridge.value(false)) |> ignore
            @bridge.put(
              @equipment_support.required(v_sensor, "sent"),
              "visible",
              @bridge.put(
                @equipment_support.required(v_sensor, "received"),
                "visible",
                @bridge.put(
                  @equipment_support.required(v_sensor, "signal"),
                  "visible",
                  @bridge.value(false),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_sensor, "signal"),
              "material",
              @equipment_support.required(
                @equipment_support.required(bindings, "materials"),
                "green",
              ),
            )
            |> ignore
            for item_58149 in @bridge.entries(v_tracer) {
              let group_58160 : @bridge.V = item_58149
              let v_drop : @bridge.V = @equipment_support.required(
                group_58160, "drop",
              )
              let v_from : @bridge.V = @equipment_support.required(
                group_58160, "from",
              )
              @bridge.call(
                @equipment_support.required(v_drop, "position"),
                "copy",
                [v_from],
              )
              |> ignore
            }
          }
          for item_58227 in @bridge.entries(v_kerfs) {
            let v_mark : @bridge.V = item_58227
            @bridge.put(v_mark, "visible", @bridge.value(false)) |> ignore
            @bridge.put(
              @equipment_support.required(v_mark, "position"),
              "z",
              @bridge.value(0),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_mark, "scale"),
              "z",
              @bridge.value(1),
            )
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_plunge : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.106),
                @bridge.value(0.169),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.185),
                @bridge.value(0.223),
              ]),
            ),
          )
          let v_measuring : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.075),
                @bridge.value(0.098),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.212),
                @bridge.value(0.23),
              ]),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_stage, "position"),
            "z",
            @bridge.invoke(v_stage_at, [v_p]),
          )
          |> ignore
          for item_58548 in @bridge.entries(@bridge.call(v_saws, "entries", [])) {
            let group_58559 : @bridge.V = item_58548
            let v_index : @bridge.V = @equipment_support.required(
              group_58559, "0",
            )
            let group_58566 : @bridge.V = @equipment_support.required(
              group_58559, "1",
            )
            let v_saw : @bridge.V = @equipment_support.required(
              group_58566, "saw",
            )
            let v_side : @bridge.V = @equipment_support.required(
              group_58566, "side",
            )
            let v_spindle : @bridge.V = @equipment_support.required(
              group_58566, "spindle",
            )
            let v_blade : @bridge.V = @equipment_support.required(
              group_58566, "blade",
            )
            let v_cutting_rim : @bridge.V = @equipment_support.required(
              group_58566, "cuttingRim",
            )
            let v_flow : @bridge.V = @equipment_support.required(
              group_58566, "flow",
            )
            let v_tracer : @bridge.V = @equipment_support.required(
              group_58566, "tracer",
            )
            let v_sensor : @bridge.V = @equipment_support.required(
              group_58566, "sensor",
            )
            let v_offset : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "abs",
              [
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_saw, "position"),
                      "z",
                    ),
                  ) -
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_stage, "position"),
                      "z",
                    ),
                  ),
                ),
              ],
            )
            let v_pass : @bridge.V = @bridge.invoke(v_lowered, [v_p, v_offset])
            let v_radius : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @equipment_support.required(
                          @equipment_support.required(
                            @equipment_support.required(
                              v_cutting_rim, "geometry",
                            ),
                            "parameters",
                          ),
                          "points",
                        ),
                        "map",
                        [
                          @bridge.value((arg_0 : @bridge.V) => {
                            let group_58831 : @bridge.V = arg_0
                            let v_x : @bridge.V = @equipment_support.required(
                              group_58831, "x",
                            )
                            return v_x
                          }),
                        ],
                      ),
                    ]),
                  ]),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_cutting_rim, "scale"),
                  "x",
                ),
              ),
            )
            let v_correction : @bridge.V = @bridge.value(
              @bridge.number(v_radius) - @bridge.number(v_blade_radius.val),
            )
            @bridge.put(
              @equipment_support.required(v_cutting_rim, "userData"),
              "appliedZeroOffset",
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.23), @bridge.value(0.31)],
                  ),
                ) *
                @bridge.number(v_correction),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_saw, "position"),
              "y",
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1.74)) -
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.value(0.18)) *
                              @bridge.number(v_pass),
                            ),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.18)) *
                          @bridge.number(v_measuring),
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.065)) *
                      @bridge.number(v_plunge),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(
                      @equipment_support.required(bindings, "ease"),
                      [v_p, @bridge.value(0.23), @bridge.value(0.31)],
                    ),
                  ) *
                  @bridge.number(v_correction),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_spindle, "rotation"),
              "x",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_side) *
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
                ) *
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.3), @bridge.value(0.99)],
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_flow,
              "visible",
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.32), ">")),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.975), "<"),
                    )
                  },
                ),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.43), "<"),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_offset,
                          @bridge.add(v_cut_length, @bridge.value(0.075)),
                          "<",
                        ),
                      )
                    },
                  )
                },
              ),
            )
            |> ignore
            if @bridge.truth(@equipment_support.required(v_flow, "visible")) {
              @bridge.call(v_tracer, "forEach", [
                @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
                  let group_59363 : @bridge.V = arg_0
                  let v_drop : @bridge.V = @equipment_support.required(
                    group_59363, "drop",
                  )
                  let v_from : @bridge.V = @equipment_support.required(
                    group_59363, "from",
                  )
                  let v_to : @bridge.V = @equipment_support.required(
                    group_59363, "to",
                  )
                  @bridge.call(
                    @bridge.call(
                      @equipment_support.required(v_drop, "position"),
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
                              @bridge.number(v_p) *
                              @bridge.number(@bridge.value(10)),
                            ),
                            @bridge.value(
                              @bridge.number(v_i) /
                              @bridge.number(@bridge.value(3)),
                            ),
                          ),
                        ) %
                        @bridge.number(@bridge.value(1)),
                      ),
                    ],
                  )
                }),
              ])
              |> ignore
            }
            let v_mark : @bridge.V = @equipment_support.required(
              v_kerfs,
              @bridge.text(v_index),
            )
            let v_blade_x : @bridge.V = @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_saw, "position"),
                "x",
              ),
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_spindle, "position"),
                      "x",
                    ),
                    @equipment_support.required(
                      @equipment_support.required(v_blade, "position"),
                      "x",
                    ),
                  ),
                ),
              ),
            )
            @bridge.put(
              @equipment_support.required(v_mark, "position"),
              "x",
              @bridge.value(
                @bridge.number(v_blade_x) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_stage, "position"),
                    "x",
                  ),
                ),
              ),
            )
            |> ignore
            let v_profiles : @bridge.V = @equipment_support.required(
              @equipment_support.required(v_profiler, "sites"),
              @bridge.text(v_index),
            )
            if @bridge.truth(
                @equipment_support.required(
                  @equipment_support.required(v_profiler, "readings"),
                  "visible",
                ),
              ) {
              let v_axial : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(
                    @equipment_support.required(v_cutting_rim, "geometry"),
                    "parameters",
                  ),
                  "points",
                ),
                "map",
                [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_59776 : @bridge.V = arg_0
                    let v_y : @bridge.V = @equipment_support.required(
                      group_59776, "y",
                    )
                    return v_y
                  }),
                ],
              )
              @bridge.call(v_profiles, "forEach", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_59816 : @bridge.V = arg_0
                  let v_slice : @bridge.V = @equipment_support.required(
                    group_59816, "slice",
                  )
                  let v_walls : @bridge.V = @equipment_support.required(
                    group_59816, "walls",
                  )
                  let v_floor : @bridge.V = @equipment_support.required(
                    group_59816, "floor",
                  )
                  @bridge.put(
                    @equipment_support.required(v_slice, "position"),
                    "x",
                    @equipment_support.required(
                      @equipment_support.required(v_mark, "position"),
                      "x",
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    @equipment_support.required(
                      @equipment_support.required(
                        v_walls,
                        @bridge.text(@bridge.value(0)),
                      ),
                      "position",
                    ),
                    "x",
                    @bridge.call(
                      @bridge.global("Math"),
                      "min",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_axial]),
                      ]),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    @equipment_support.required(
                      @equipment_support.required(
                        v_walls,
                        @bridge.text(@bridge.value(1)),
                      ),
                      "position",
                    ),
                    "x",
                    @bridge.call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_axial]),
                      ]),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    @equipment_support.required(v_floor, "position"),
                    "y",
                    @bridge.value(0),
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.355), ">")),
              ) {
              let mut v_first : @bridge.V = v_cut_length
              let mut v_last : @bridge.V = @bridge.value(
                -@bridge.number(v_cut_length),
              )
              let v_samples : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "floor",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "min", [
                            v_p,
                            @bridge.value(0.97),
                          ]),
                        ) -
                        @bridge.number(@bridge.value(0.355)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(200)),
                  ),
                ],
              )
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                let mut first_60312 = true
                while true {
                  if first_60312 {
                    first_60312 = false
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
                      @bridge.value(@bridge.compare(v_i, v_samples, "<=")),
                    ) {
                    break
                  }
                  let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_at : @bridge.V = @bridge.add(
                    @bridge.value(0.355),
                    @bridge.value(
                      @bridge.number(v_i) / @bridge.number(@bridge.value(200)),
                    ),
                  )
                  v_z.val = @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_saw, "position"),
                        "z",
                      ),
                    ) -
                    @bridge.number(@bridge.invoke(v_stage_at, [v_at])),
                  )
                  let v_center_y : @bridge.V = @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(1.74)) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.18)) *
                          @bridge.number(
                            @bridge.invoke(v_lowered, [
                              v_at,
                              @bridge.call(@bridge.global("Math"), "abs", [
                                v_z.val,
                              ]),
                            ]),
                          ),
                        ),
                      ),
                    ),
                    v_correction,
                  )
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [
                              v_z.val,
                            ]),
                            v_cut_length,
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.value(
                                @bridge.number(v_center_y) -
                                @bridge.number(v_radius),
                              ),
                              @bridge.value(1.211),
                              "<",
                            ),
                          )
                        },
                      ),
                    ) {
                    ({
                      v_first = @bridge.call(@bridge.global("Math"), "min", [
                        v_first,
                        @bridge.value(
                          @bridge.number(v_z.val) -
                          @bridge.number(@bridge.value(0.009)),
                        ),
                      ])
                      v_first
                    })
                    |> ignore
                    ({
                      v_last = @bridge.call(@bridge.global("Math"), "max", [
                        v_last,
                        @bridge.add(v_z.val, @bridge.value(0.009)),
                      ])
                      v_last
                    })
                    |> ignore
                    if @bridge.truth(
                        @equipment_support.required(
                          @equipment_support.required(v_profiler, "readings"),
                          "visible",
                        ),
                      ) {
                      for item_60712 in @bridge.entries(v_profiles) {
                        let group_60722 : @bridge.V = item_60712
                        let v_slice : @bridge.V = @equipment_support.required(
                          group_60722, "slice",
                        )
                        let v_floor : @bridge.V = @equipment_support.required(
                          group_60722, "floor",
                        )
                        let v_offset_z : @bridge.V = @bridge.call(
                          @bridge.global("Math"),
                          "abs",
                          [
                            @bridge.value(
                              @bridge.number(v_z.val) -
                              @bridge.number(
                                @equipment_support.required(
                                  @equipment_support.required(
                                    v_slice, "position",
                                  ),
                                  "z",
                                ),
                              ),
                            ),
                          ],
                        )
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.compare(v_offset_z, v_radius, ">="),
                            ),
                          ) {
                          continue
                        }
                        let v_bottom : @bridge.V = @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_center_y) -
                              @bridge.number(
                                @bridge.call(@bridge.global("Math"), "sqrt", [
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.call(
                                        @bridge.global("Math"),
                                        "pow",
                                        [v_radius, @bridge.value(2)],
                                      ),
                                    ) -
                                    @bridge.number(
                                      @bridge.call(
                                        @bridge.global("Math"),
                                        "pow",
                                        [v_offset_z, @bridge.value(2)],
                                      ),
                                    ),
                                  ),
                                ]),
                              ),
                            ),
                          ) -
                          @bridge.number(@bridge.value(1.211)),
                        )
                        @bridge.put(
                          @equipment_support.required(v_floor, "position"),
                          "y",
                          @bridge.call(@bridge.global("Math"), "min", [
                            v_bottom,
                            @equipment_support.required(
                              @equipment_support.required(v_floor, "position"),
                              "y",
                            ),
                          ]),
                        )
                        |> ignore
                      }
                    }
                  }
                }
              }
              @bridge.put(
                v_mark,
                "visible",
                @bridge.value(@bridge.compare(v_last, v_first, ">")),
              )
              |> ignore
              if @bridge.truth(@equipment_support.required(v_mark, "visible")) {
                @bridge.put(
                  @equipment_support.required(v_mark, "scale"),
                  "z",
                  @bridge.value(
                    @bridge.number(v_last) - @bridge.number(v_first),
                  ),
                )
                |> ignore
                @bridge.put(
                  @equipment_support.required(v_mark, "position"),
                  "z",
                  @bridge.value(
                    @bridge.number(@bridge.add(v_first, v_last)) /
                    @bridge.number(@bridge.value(2)),
                  ),
                )
                |> ignore
              }
            }
            let group_61260 : @bridge.V = v_sensor
            let v_setup : @bridge.V = @equipment_support.required(
              group_61260, "setup",
            )
            let v_beam_height : @bridge.V = @equipment_support.required(
              group_61260, "beamHeight",
            )
            let v_sent : @bridge.V = @equipment_support.required(
              group_61260, "sent",
            )
            let v_received : @bridge.V = @equipment_support.required(
              group_61260, "received",
            )
            let v_signal : @bridge.V = @equipment_support.required(
              group_61260, "signal",
            )
            let v_dy : @bridge.V = @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_saw, "position"),
                  "y",
                ),
              ) -
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_stage, "position"),
                      "y",
                    ),
                    @equipment_support.required(
                      @equipment_support.required(v_setup, "position"),
                      "y",
                    ),
                  ),
                  v_beam_height,
                ),
              ),
            )
            let v_dz : @bridge.V = @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  @equipment_support.required(v_saw, "position"),
                  "z",
                ),
              ) -
              @bridge.number(
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_stage, "position"),
                    "z",
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_setup, "position"),
                    "z",
                  ),
                ),
              ),
            )
            let v_centered : @bridge.V = @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_blade_x) -
                        @bridge.number(
                          @equipment_support.required(
                            @equipment_support.required(v_stage, "position"),
                            "x",
                          ),
                        ),
                      ),
                    ) -
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_setup, "position"),
                        "x",
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.115),
                "<",
              ),
            )
            let v_blocked : @bridge.V = @bridge.and_then(v_centered, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [v_dy, v_dz]),
                  v_radius,
                  "<=",
                ),
              )
            })
            @bridge.put(
              v_sent,
              "visible",
              @bridge.put(
                v_signal,
                "visible",
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.086), ">")),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.225), "<"),
                    )
                  },
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_received,
              "visible",
              @bridge.and_then(@equipment_support.required(v_sent, "visible"), () => {
                @bridge.value(!@bridge.truth(v_blocked))
              }),
            )
            |> ignore
            @bridge.put(
              v_signal,
              "material",
              if @bridge.truth(v_blocked) {
                @equipment_support.required(
                  @equipment_support.required(bindings, "materials"),
                  "amber",
                )
              } else {
                @equipment_support.required(
                  @equipment_support.required(bindings, "materials"),
                  "green",
                )
              },
            )
            |> ignore
          }
          @bridge.invoke(v_follow_coupon.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.74),
          @bridge.value(1.95),
          @bridge.value(5.35),
        ]),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("固定镜组与基板定位"),
        @bridge.value(
          "双视口固定在机架上。可换磁吸砧块独立落入砧座，滑靴留在导轨上。300 × 102 × 0.76 mm 引线框在砧块就位后落座。",
        ),
        @bridge.list([
          @bridge.add(v_right, @bridge.value(0.14)),
          @bridge.value(1.37),
          @bridge.value(0.45),
        ]),
        @bridge.value((v_t : @bridge.V) => {
          @bridge.call(
            @equipment_support.required(v_alignment, "position"),
            "set",
            [
              @bridge.add(v_right, @bridge.value(0.52)),
              @bridge.add(
                @bridge.value(2.23),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.75)),
                ),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.49))),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_insert, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.2)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_leadframe_assembly, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.52)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_frame, "position"),
            "set",
            [
              @bridge.value(
                @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
              ),
              @bridge.add(
                @bridge.value(0.99),
                @bridge.value(
                  @bridge.number(@bridge.value(0.16)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.value(0.63),
                @bridge.value(
                  @bridge.number(@bridge.value(0.68)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_frame, "rotation"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_substrate, "position"),
            "x",
            @bridge.add(
              @bridge.add(v_right, @bridge.value(0.68)),
              @bridge.value(
                @bridge.number(@bridge.value(0.6)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_die.val, "position"),
            "set",
            [
              @bridge.value(
                @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
              ),
              @bridge.add(
                v_die_y,
                @bridge.value(
                  @bridge.number(@bridge.value(0.16)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.value(0.63),
                @bridge.value(
                  @bridge.number(@bridge.value(0.68)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_die.val, "rotation"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_frame, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(v_p) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_substrate, "position"),
            "x",
            @bridge.add(
              @bridge.add(v_right, @bridge.value(0.68)),
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.3), @bridge.value(0.74)],
                  ),
                ) *
                @bridge.number(@bridge.value(0.36)),
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ]),
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("胶带分离与贴装头"),
        @bridge.value(
          "真空把胶带外圈压在托台上。四角顶针顶起裸片下的胶带，吸嘴接走同一颗裸片，再转向基板。",
        ),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_right) - @bridge.number(@bridge.value(0.14)),
          ),
          @bridge.value(1.23),
          @bridge.value(0.69),
        ]),
        @bridge.value((v_t : @bridge.V, v_running : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_arm, "position"),
            "y",
            @bridge.add(
              @bridge.value(1.81),
              @bridge.value(
                @bridge.number(@bridge.value(0.65)) *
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
            @equipment_support.required(v_arm, "rotation"),
            "y",
            @equipment_support.required(@bridge.global("Math"), "PI"),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_nozzle, "rotation"),
            "y",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_nozzle, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.11))),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.32)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_approach, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.082),
              @bridge.value(
                @bridge.number(@bridge.value(0.33)) *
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
            @equipment_support.required(v_force, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.206)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.32)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_ejector, "position"),
            "set",
            [
              @bridge.value(
                @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.84)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.33)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                      ),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.value(0.63),
                @bridge.value(
                  @bridge.number(@bridge.value(0.35)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_cap, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.233),
              @bridge.value(
                @bridge.number(@bridge.value(0.19)) *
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
            @equipment_support.required(v_needle, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.19)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.13)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(v_suction, "visible", @bridge.value(false)) |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_running))) {
            @bridge.invoke(v_deform_tape, [@bridge.value(0)]) |> ignore
          }
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_sweep : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.38), @bridge.value(0.66)],
          )
          let v_pin_travel : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.095)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.035), @bridge.value(0.15)],
                  ),
                ) -
                @bridge.number(
                  @bridge.invoke(
                    @equipment_support.required(bindings, "ease"),
                    [v_p, @bridge.value(0.245), @bridge.value(0.36)],
                  ),
                ),
              ),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_needle, "position"),
            "y",
            @bridge.add(@bridge.value(0.19), v_pin_travel),
          )
          |> ignore
          let v_pin_top : @bridge.V = @bridge.add(
            @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_ejector, "position"),
                "y",
              ),
              @equipment_support.required(
                @equipment_support.required(v_needle, "position"),
                "y",
              ),
            ),
            @bridge.value(0.071),
          )
          let v_film_lift : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_pin_top) - @bridge.number(v_tape_y),
              ),
            ],
          )
          @bridge.invoke(v_deform_tape, [v_film_lift]) |> ignore
          let v_raised_y : @bridge.V = @bridge.add(v_die_y, v_film_lift)
          let v_hold_y : @bridge.V = @bridge.add(
            @bridge.add(v_tape_y, @bridge.value(0.02)),
            @bridge.value(0.086),
          )
          let v_seated : @bridge.V = @bridge.add(
            @bridge.add(
              @bridge.add(
                @equipment_support.required(
                  @equipment_support.required(v_substrate, "position"),
                  "y",
                ),
                @bridge.value(0.047),
              ),
              @bridge.value(0.0075),
            ),
            @bridge.value(0.02),
          )
          let v_nozzle_die_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(
                      @equipment_support.required(v_arm, "position"),
                      "y",
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.11)),
                ),
                v_collet_face,
              ),
            ) -
            @bridge.number(@bridge.value(0.02)),
          )
          let v_pickup : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.092),
                @bridge.value(0.225),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.225),
                @bridge.value(0.36),
              ]),
            ),
          )
          let v_place : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.68),
                @bridge.value(0.8),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.83),
                @bridge.value(0.97),
              ]),
            ),
          )
          let v_pickup_stroke : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_nozzle_die_y) - @bridge.number(v_hold_y),
              ),
            ) *
            @bridge.number(v_pickup),
          )
          let v_seat_stroke : @bridge.V = @bridge.value(
            @bridge.number(v_nozzle_die_y) - @bridge.number(v_seated),
          )
          let v_pressing : @bridge.V = @bridge.value(
            @bridge.number(v_seat_stroke) * @bridge.number(v_place),
          )
          let v_dip : @bridge.V = @bridge.add(v_pickup_stroke, v_pressing)
          @bridge.put(
            @equipment_support.required(v_arm, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_sweep),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_nozzle, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.11))),
              ) -
              @bridge.number(v_dip),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_approach, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.082)) -
                  @bridge.number(v_pickup_stroke),
                ),
              ) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "min", [
                  v_pressing,
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(v_seat_stroke) -
                      @bridge.number(@bridge.value(0.038)),
                    ),
                  ]),
                ]),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_force, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.206)) - @bridge.number(v_dip),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_nozzle, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(@bridge.global("Math"), "PI"),
                    ) -
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_arm, "rotation"),
                        "y",
                      ),
                    ),
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_nozzle, "userData"),
                    "angularBias",
                  ),
                ),
              ) *
              @bridge.number(
                @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                  v_p,
                  @bridge.value(0.6),
                  @bridge.value(0.74),
                ]),
              ),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_die.val, "position"),
            "set",
            [
              @bridge.value(
                @bridge.number(v_right) - @bridge.number(@bridge.value(0.58)),
              ),
              v_raised_y,
              @bridge.value(0.63),
            ],
          )
          |> ignore
          @bridge.put(
            v_suction,
            "visible",
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.225), ">=")),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.82), "<"))
              },
            ),
          )
          |> ignore
          if @bridge.truth(@equipment_support.required(v_suction, "visible")) {
            @bridge.call(
              @equipment_support.required(v_die.val, "position"),
              "set",
              [
                @bridge.add(
                  @bridge.add(v_right, @bridge.value(0.05)),
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "cos", [
                        @equipment_support.required(
                          @equipment_support.required(v_arm, "rotation"),
                          "y",
                        ),
                      ]),
                    ) *
                    @bridge.number(@bridge.value(0.63)),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_nozzle_die_y) - @bridge.number(v_dip),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.63)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "sin", [
                          @equipment_support.required(
                            @equipment_support.required(v_arm, "rotation"),
                            "y",
                          ),
                        ]),
                      ) *
                      @bridge.number(@bridge.value(0.63)),
                    ),
                  ),
                ),
              ],
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_die.val, "rotation"),
              "y",
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_arm, "rotation"),
                      "y",
                    ),
                    @equipment_support.required(
                      @equipment_support.required(v_nozzle, "rotation"),
                      "y",
                    ),
                  ),
                ) -
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.82), ">=")),
            ) {
            @bridge.call(
              @equipment_support.required(v_die.val, "position"),
              "set",
              [
                @bridge.add(v_right, @bridge.value(0.68)),
                v_seated,
                @bridge.value(0.63),
              ],
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_die.val, "rotation"),
              "y",
              @equipment_support.required(
                @equipment_support.required(v_nozzle, "userData"),
                "angularBias",
              ),
            )
            |> ignore
          }
          return v_film_lift
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.2),
          @bridge.value(2.15),
          @bridge.value(4.15),
        ]),
      ]),
    ])
    @bridge.call(v_parts, "push", [
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("同框转运与落片"),
        @bridge.value(
          "同一贴膜框携带见证晶圆和已分离的参考裸片。搬运夹具先抬离走台，再送往贴装座，吸嘴从同框取片并校正方向。",
        ),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(1.92),
          @bridge.value(0.49),
        ]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_transfer, "bridge"),
            "visible",
            v_selected,
          )
          |> ignore
          @bridge.put(
            v_frame,
            "visible",
            @bridge.value(!@bridge.truth(v_selected)),
          )
          |> ignore
          @bridge.call(v_transfer, "mount", [v_t]) |> ignore
          @bridge.call(v_transfer, "run", [
            v_left,
            @bridge.value(0.8),
            @bridge.value(0.28),
            @bridge.value(0),
            @bridge.value(1),
          ])
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
          @bridge.call(
            @equipment_support.required(v_parts, @bridge.text(@bridge.value(1))),
            "run",
            [@bridge.value(0.94)],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stage, "position"),
            "z",
            @bridge.value(0.28),
          )
          |> ignore
          let v_sideways : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.28), @bridge.value(0.52)],
          )
          let v_lift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.11),
                @bridge.value(0.25),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.52),
                @bridge.value(0.66),
              ]),
            ),
          )
          let v_x : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [v_left, v_receiver_x, v_sideways],
          )
          v_y.val = @bridge.add(
            @bridge.invoke(@equipment_support.required(bindings, "lerp"), [
              @equipment_support.required(
                @equipment_support.required(v_stage, "position"),
                "y",
              ),
              v_receiver_y,
              v_sideways,
            ]),
            @bridge.value(
              @bridge.number(@bridge.value(1.85)) * @bridge.number(v_lift),
            ),
          )
          v_z.val = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [
              @equipment_support.required(
                @equipment_support.required(v_stage, "position"),
                "z",
              ),
              @bridge.value(0.63),
              v_sideways,
            ],
          )
          let v_clamp : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.03),
                @bridge.value(0.1),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_p,
                @bridge.value(0.66),
                @bridge.value(0.71),
              ]),
            ),
          )
          let v_park : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "ease"),
            [v_p, @bridge.value(0.67), @bridge.value(0.73)],
          )
          @bridge.call(v_transfer, "run", [
            v_x,
            v_y.val,
            v_z.val,
            v_clamp,
            v_park,
          ])
          |> ignore
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(v_chuck.val, "carrier"),
              "position",
            ),
            "copy",
            [
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_chuck.val, "carrier"),
                  "parent",
                ),
                "worldToLocal",
                [
                  @bridge.call(v_root, "localToWorld", [
                    @bridge.invoke(
                      @equipment_support.required(bindings, "point"),
                      [v_x, v_y.val, v_z.val],
                    ),
                  ]),
                ],
              ),
            ],
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.68), "<")),
            ) {
            @bridge.invoke(v_follow_coupon.val, []) |> ignore
          } else {
            @bridge.call(v_chuck.val, "deformWitnessTape", [
              @bridge.call(
                @equipment_support.required(
                  v_parts,
                  @bridge.text(@bridge.value(3)),
                ),
                "run",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_p) -
                        @bridge.number(@bridge.value(0.68)),
                      ),
                    ) /
                    @bridge.number(@bridge.value(0.32)),
                  ),
                ],
              ),
            ])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.6),
          @bridge.value(3.3),
          @bridge.value(9.2),
        ]),
      ]),
    ])
    |> ignore
    @bridge.call(v_parts, "push", [
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("切槽轮廓与崩边"),
        @bridge.value(
          "光学头移到两条试切切槽上方，分别检查三处槽截面。读出实际切槽的开口、槽底、边缘和崩口位置。",
        ),
        @bridge.list([v_left, @bridge.value(1.47), @bridge.value(0.44)]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_profiler, "rootGauge"),
            "visible",
            @bridge.put(
              @equipment_support.required(v_profiler, "readings"),
              "visible",
              v_selected,
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "position",
            ),
            "x",
            @bridge.value(-@bridge.number(@bridge.value(0.24))),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "position",
            ),
            "y",
            @bridge.add(
              @bridge.value(2.15),
              @bridge.value(
                @bridge.number(@bridge.value(0.46)) *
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
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(
            @equipment_support.required(v_parts, @bridge.text(@bridge.value(1))),
            "run",
            [@bridge.value(0.94)],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stage, "position"),
            "z",
            @bridge.value(0.28),
          )
          |> ignore
          let v_side : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.5), ">=")),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          }
          let v_travel : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_p),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          )
          let v_along : @bridge.V = @bridge.invoke(
            @equipment_support.required(bindings, "lerp"),
            [
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
              @bridge.value(0.2),
              @bridge.invoke(@equipment_support.required(bindings, "ease"), [
                v_travel,
                @bridge.value(0.2),
                @bridge.value(0.8),
              ]),
            ],
          )
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "position",
            ),
            "x",
            @bridge.value(
              @bridge.number(@bridge.value(0.24)) * @bridge.number(v_side),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "position",
            ),
            "z",
            @bridge.add(@bridge.value(0.28), v_along),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "userData",
            ),
            "activeSide",
            v_side,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_profiler, "optics"),
              "userData",
            ),
            "activeSection",
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(@bridge.add(v_along, @bridge.value(0.2))) /
                @bridge.number(@bridge.value(0.2)),
              ),
            ]),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(0.44),
          @bridge.value(1.95),
          @bridge.value(4.62),
        ]),
      ]),
    ])
    |> ignore
    @bridge.call(v_parts, "push", [
      @bridge.invoke(@equipment_support.required(bindings, "part"), [
        @bridge.value("料匣升降与上下搬送臂"),
        @bridge.value(
          "实机剖视图中的升降料匣、预对准台、洗片转台和上下搬送臂各自展开。双臂按各自高度接触和托住贴膜框。",
        ),
        @bridge.list([
          @bridge.add(v_left, @bridge.value(0.1)),
          @bridge.value(1.17),
          @bridge.value(0.7),
        ]),
        @bridge.value((
          v_t : @bridge.V,
          _v__running : @bridge.V,
          v_selected : @bridge.V,
        ) => {
          @bridge.put(
            @equipment_support.required(v_handler, "module"),
            "visible",
            v_selected,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(
              @equipment_support.required(v_handler, "module"),
              "position",
            ),
            "z",
            @bridge.value(
              @bridge.number(@bridge.value(0.44)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_handler, "run", [@bridge.value(0)]) |> ignore
          if @bridge.truth(v_selected) {
            @bridge.put(v_die.val, "visible", @bridge.value(false)) |> ignore
            @bridge.put(
              @equipment_support.required(v_chuck.val, "carrier"),
              "visible",
              @bridge.value(false),
            )
            |> ignore
            for item_66813 in @bridge.entries(v_saws) {
              let group_66824 : @bridge.V = item_66813
              let v_saw : @bridge.V = @equipment_support.required(
                group_66824, "saw",
              )
              @bridge.put(
                @equipment_support.required(v_saw, "position"),
                "y",
                @bridge.value(2.26),
              )
              |> ignore
            }
          } else {
            @bridge.put(v_die.val, "visible", @bridge.value(true)) |> ignore
            @bridge.put(
              @equipment_support.required(v_chuck.val, "carrier"),
              "visible",
              @bridge.value(true),
            )
            |> ignore
          }
          @bridge.missing
        }),
        @equipment_support.required(v_handler, "run"),
        @bridge.invoke(@equipment_support.required(bindings, "point"), [
          @bridge.value(1.14),
          @bridge.value(2.58),
          @bridge.value(5.95),
        ]),
      ]),
    ])
    |> ignore
    @bridge.call(v_parts, "push", [
      {
        let object_67001 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_67001, v_controller_inspection,
        ])
        |> ignore
        @bridge.put(
          object_67001,
          "mount",
          @bridge.value((
            v_t : @bridge.V,
            v_running : @bridge.V,
            v_selected : @bridge.V,
          ) => {
            @bridge.put(
              v_vision_backplate,
              "visible",
              @bridge.value(!@bridge.truth(v_selected)),
            )
            |> ignore
            @bridge.call(v_controller_inspection, "mount", [
              v_t, v_running, v_selected,
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        object_67001
      },
    ])
    |> ignore
    return v_parts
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
      [v_root, @bridge.value("PK-11 dicer and bonder trainer")],
    )
    let v_parts : @bridge.V = @bridge.invoke(v_dicing.val, [v_trainer, v_shell])
    let v_precision_start : @bridge.V = @equipment_support.required(
      v_parts, "length",
    )
    @bridge.call(v_parts, "push", [
      @bridge.invoke(v_dfd_rated_axes.val, [v_root, v_shell]),
      @bridge.invoke(v_dfd_blade_changer.val, [v_root, v_shell]),
    ])
    |> ignore
    return @bridge.invoke(
      @equipment_support.required(bindings, "makeInspection"),
      [
        v_root,
        v_shell,
        v_parts,
        @bridge.value((v_index : @bridge.V) => {
          @bridge.put(
            v_trainer,
            "visible",
            @bridge.alternative(
              @equipment_support.required(v_shell, "visible"),
              () => {
                @bridge.value(@bridge.compare(v_index, v_precision_start, "<"))
              },
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
  })
  v_blade_radius.val = @bridge.value(0.36)
  v_blade_face.val = @bridge.value(0.018)
  v_blade_offset.val = @bridge.value(0.54)
  v_spindle_spacing.val = @bridge.value(0.78)
  @bridge.object([("buildCutaway", v_build_cutaway.val)])
}
