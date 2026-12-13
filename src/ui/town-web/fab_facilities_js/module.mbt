///|
/// src/ui/landmark-studio/web/fab-facilities.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_systems : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_plate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_charcoal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_teal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blue : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rust : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_amber : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tracer_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_facilities : Ref[@bridge.V] = Ref(@bridge.missing)
  v_build_facilities.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_921 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_921, "box")
    let v_drum : @bridge.V = @bridge.get(group_921, "drum")
    let v_group_at : @bridge.V = @bridge.get(group_921, "groupAt")
    let v_link : @bridge.V = @bridge.get(group_921, "link")
    let v_sign : @bridge.V = @bridge.get(group_921, "sign")
    let v_batch_boxes : @bridge.V = @bridge.get(group_921, "batchBoxes")
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_levels : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_level : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_overlay : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
    v_level.val = @bridge.value((
      v_id : @bridge.V,
      v_y : @bridge.V,
      v_label : @bridge.V,
    ) => {
      let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_level : @bridge.V = @bridge.invoke(v_group_at, [
        v_root.val,
        @bridge.value(0),
        v_y,
        @bridge.value(0),
      ])
      @bridge.put(v_level, "name", v_label) |> ignore
      @bridge.call(v_levels.val, "set", [v_id, v_level]) |> ignore
      @bridge.invoke(v_box, [
        v_level,
        v_plate.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.2))),
        @bridge.value(0),
        @bridge.value(22.35),
        @bridge.value(0.36),
        @bridge.value(54.3),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_level,
        v_panel.val,
        @bridge.value(0),
        @bridge.value(1.45),
        @bridge.value(-@bridge.number(@bridge.value(26.93))),
        @bridge.value(22),
        @bridge.value(0.26),
        @bridge.value(0.24),
      ])
      |> ignore
      for
        item_1263 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(10.6))),
            @bridge.value(10.6),
          ]),
        ) {
        let v_x : @bridge.V = item_1263
        for
          item_1299 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(26))),
              @bridge.value(-@bridge.number(@bridge.value(13))),
              @bridge.value(0),
              @bridge.value(13),
              @bridge.value(26),
            ]),
          ) {
          let v_z : @bridge.V = item_1299
          @bridge.invoke(v_box, [
            v_level,
            v_frame.val,
            v_x,
            @bridge.value(1.41),
            v_z,
            @bridge.value(0.24),
            @bridge.value(2.78),
            @bridge.value(0.24),
          ])
          |> ignore
        }
        @bridge.invoke(v_box, [
          v_level,
          v_frame.val,
          v_x,
          @bridge.value(2.77),
          @bridge.value(0),
          @bridge.value(0.19),
          @bridge.value(0.14),
          @bridge.value(54),
        ])
        |> ignore
      }
      v_name.val = @bridge.invoke(v_group_at, [
        v_level,
        @bridge.value(0),
        @bridge.value(2.47),
        @bridge.value(26.85),
      ])
      @bridge.invoke(v_sign, [
        v_name.val,
        v_label,
        @bridge.call(v_id, "toUpperCase", []),
        @bridge.value("#6aa49e"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(3.5),
      ])
      |> ignore
      return v_level
    })
    v_show.val = @bridge.value((v_deck : @bridge.V, v_id : @bridge.V) => {
      for item_5906 in @bridge.entries(v_levels.val) {
        let group_5916 : @bridge.V = item_5906
        let v_key : @bridge.V = @bridge.get(group_5916, "0")
        let v_object : @bridge.V = @bridge.get(group_5916, "1")
        @bridge.put(
          v_object,
          "visible",
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_deck, @bridge.value("stack"))),
            () => @bridge.value(@bridge.equal(v_deck, v_key)),
          ),
        )
        |> ignore
      }
      for item_5986 in @bridge.entries(v_active.val) {
        let group_5996 : @bridge.V = item_5986
        let v_key : @bridge.V = @bridge.get(group_5996, "0")
        let group_6001 : @bridge.V = @bridge.get(group_5996, "1")
        let v_group : @bridge.V = @bridge.get(group_6001, "group")
        @bridge.put(
          v_group,
          "visible",
          @bridge.value(@bridge.equal(v_key, v_id)),
        )
        |> ignore
      }
      @bridge.put(
        v_overlay.val,
        "visible",
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_deck, @bridge.value("stack"))),
          () => @bridge.invoke(@bridge.global("Boolean"), [v_id]),
        ),
      )
      |> ignore
      @bridge.missing
    })
    v_tick.val = @bridge.value((v_time : @bridge.V, v_id : @bridge.V) => {
      let v_entry : @bridge.V = @bridge.call(v_active.val, "get", [v_id])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_entry))) {
        return @bridge.missing
      }
      for item_6181 in @bridge.entries(@bridge.get(v_entry, "flows")) {
        let group_6191 : @bridge.V = item_6181
        let v_curve : @bridge.V = @bridge.get(group_6191, "curve")
        let v_dots : @bridge.V = @bridge.get(group_6191, "dots")
        let v_distance : @bridge.V = @bridge.call(v_curve, "getLength", [])
        @bridge.call(v_dots, "forEach", [
          @bridge.value((v_dot : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_curve, "getPointAt", [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_time) *
                          @bridge.number(@bridge.value(3)),
                        ),
                      ) /
                      @bridge.number(v_distance),
                    ),
                    @bridge.value(
                      @bridge.number(v_i) /
                      @bridge.number(@bridge.get(v_dots, "length")),
                    ),
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
              @bridge.get(v_dot, "position"),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_root.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.put(v_root.val, "name", @bridge.value("Fab Facilities")) |> ignore
    v_levels.val = @bridge.construct(@bridge.global("Map"), [])
    let v_fan : @bridge.V = @bridge.invoke(v_level.val, [
      @bridge.value("fan"),
      @bridge.value(5.2),
      @bridge.value("风机与过滤"),
    ])
    let v_sub : @bridge.V = @bridge.invoke(v_level.val, [
      @bridge.value("sub"),
      @bridge.value(-@bridge.number(@bridge.value(4.8))),
      @bridge.value("真空与排气"),
    ])
    let v_utility : @bridge.V = @bridge.invoke(v_level.val, [
      @bridge.value("utility"),
      @bridge.value(-@bridge.number(@bridge.value(9.6))),
      @bridge.value("水务与配电"),
    ])
    for
      item_1746 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(7.6))),
          @bridge.value(0),
          @bridge.value(7.6),
        ]),
      ) {
      let v_x : @bridge.V = item_1746
      for
        item_1780 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(21))),
            @bridge.value(-@bridge.number(@bridge.value(12))),
            @bridge.value(-@bridge.number(@bridge.value(3))),
            @bridge.value(6),
            @bridge.value(15),
            @bridge.value(24),
          ]),
        ) {
        let v_z : @bridge.V = item_1780
        @bridge.invoke(v_box, [
          v_fan,
          v_panel.val,
          v_x,
          @bridge.value(0.27),
          v_z,
          @bridge.value(3.25),
          @bridge.value(0.53),
          @bridge.value(2.7),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_fan,
          v_teal.val,
          v_x,
          @bridge.value(0.57),
          v_z,
          @bridge.value(2.92),
          @bridge.value(0.1),
          @bridge.value(2.31),
        ])
        |> ignore
        @bridge.invoke(v_drum, [
          v_fan,
          v_charcoal.val,
          @bridge.add(v_x, @bridge.value(0.69)),
          @bridge.value(0.73),
          v_z,
          @bridge.value(0.58),
          @bridge.value(0.13),
        ])
        |> ignore
        @bridge.invoke(v_drum, [
          v_fan,
          v_plate.val,
          @bridge.add(v_x, @bridge.value(0.69)),
          @bridge.value(0.81),
          v_z,
          @bridge.value(0.23),
          @bridge.value(0.08),
        ])
        |> ignore
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2000 = true
        while true {
          if first_2000 {
            first_2000 = false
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
          @bridge.invoke(v_box, [
            v_fan,
            v_frame.val,
            @bridge.value(
              @bridge.number(v_x) - @bridge.number(@bridge.value(1.13)),
            ),
            @bridge.value(0.63),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.66)),
              ),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.42)),
              ),
            ),
            @bridge.value(0.84),
            @bridge.value(0.04),
            @bridge.value(0.057),
          ])
          |> ignore
        }
      }
      @bridge.invoke(v_box, [
        v_fan,
        v_teal.val,
        v_x,
        @bridge.value(1.37),
        @bridge.value(0),
        @bridge.value(1.33),
        @bridge.value(0.66),
        @bridge.value(51.8),
      ])
      |> ignore
    }
    for
      item_2215 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(6.5))),
          @bridge.value(6.5),
        ]),
      ) {
      let v_x : @bridge.V = item_2215
      for
        item_2247 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(20))),
            @bridge.value(-@bridge.number(@bridge.value(12))),
            @bridge.value(-@bridge.number(@bridge.value(4))),
            @bridge.value(4),
            @bridge.value(12),
            @bridge.value(20),
          ]),
        ) {
        let v_z : @bridge.V = item_2247
        @bridge.invoke(v_box, [
          v_sub,
          v_frame.val,
          v_x,
          @bridge.value(0.32),
          v_z,
          @bridge.value(2.71),
          @bridge.value(0.16),
          @bridge.value(2.4),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_sub,
          v_charcoal.val,
          @bridge.value(
            @bridge.number(v_x) - @bridge.number(@bridge.value(0.49)),
          ),
          @bridge.value(0.68),
          v_z,
          @bridge.value(0.97),
          @bridge.value(0.54),
          @bridge.value(1.75),
        ])
        |> ignore
        @bridge.invoke(v_drum, [
          v_sub,
          v_frame.val,
          @bridge.value(
            @bridge.number(v_x) - @bridge.number(@bridge.value(0.49)),
          ),
          @bridge.value(0.98),
          @bridge.add(v_z, @bridge.value(0.28)),
          @bridge.value(0.45),
          @bridge.value(0.15),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_sub,
          v_panel.val,
          @bridge.add(v_x, @bridge.value(0.75)),
          @bridge.value(1.04),
          v_z,
          @bridge.value(0.98),
          @bridge.value(1.42),
          @bridge.value(1.33),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_sub,
          v_rust.val,
          @bridge.add(v_x, @bridge.value(0.75)),
          @bridge.value(1.24),
          @bridge.add(v_z, @bridge.value(0.682)),
          @bridge.value(0.69),
          @bridge.value(0.14),
          @bridge.value(0.037),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_sub,
          v_teal.val,
          @bridge.add(v_x, @bridge.value(0.77)),
          @bridge.value(1.83),
          v_z,
          @bridge.value(0.43),
          @bridge.value(0.2),
          @bridge.value(0.58),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_sub,
          v_frame.val,
          v_x,
          @bridge.value(2.31),
          v_z,
          @bridge.value(0.16),
          @bridge.value(0.2),
          @bridge.value(2.83),
        ])
        |> ignore
      }
      @bridge.invoke(v_box, [
        v_sub,
        v_frame.val,
        v_x,
        @bridge.value(2.61),
        @bridge.value(0),
        @bridge.value(0.37),
        @bridge.value(0.22),
        @bridge.value(51.2),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_sub,
        v_rust.val,
        @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(0.35))),
        @bridge.value(2.13),
        @bridge.value(0),
        @bridge.value(0.22),
        @bridge.value(0.18),
        @bridge.value(51.4),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_sub,
        v_blue.val,
        @bridge.add(v_x, @bridge.value(0.54)),
        @bridge.value(2.42),
        @bridge.value(0),
        @bridge.value(0.23),
        @bridge.value(0.2),
        @bridge.value(51.4),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_sub,
        v_amber.val,
        @bridge.add(v_x, @bridge.value(0.96)),
        @bridge.value(2.59),
        @bridge.value(0),
        @bridge.value(0.19),
        @bridge.value(0.17),
        @bridge.value(51.4),
      ])
      |> ignore
    }
    for
      item_2883 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(19))),
          @bridge.value(-@bridge.number(@bridge.value(13))),
          @bridge.value(-@bridge.number(@bridge.value(7))),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
      ) {
      let v_z : @bridge.V = item_2883
      @bridge.invoke(v_drum, [
        v_utility,
        v_panel.val,
        @bridge.value(-@bridge.number(@bridge.value(6.7))),
        @bridge.value(1.25),
        v_z,
        @bridge.value(0.97),
        @bridge.value(2.27),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_utility,
        v_blue.val,
        @bridge.value(-@bridge.number(@bridge.value(6.7))),
        @bridge.value(2.42),
        v_z,
        @bridge.value(0.1),
        @bridge.value(0.2),
      ])
      |> ignore
      for
        item_3010 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
            @bridge.value(0.66),
          ]),
        ) {
        let v_offset : @bridge.V = item_3010
        @bridge.invoke(v_drum, [
          v_utility,
          v_blue.val,
          @bridge.value(-@bridge.number(@bridge.value(4.4))),
          @bridge.value(0.97),
          @bridge.add(v_z, v_offset),
          @bridge.value(0.3),
          @bridge.value(1.51),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_utility,
          v_frame.val,
          @bridge.value(-@bridge.number(@bridge.value(5.5))),
          @bridge.value(0.29),
          @bridge.add(v_z, v_offset),
          @bridge.value(2.47),
          @bridge.value(0.14),
          @bridge.value(0.14),
        ])
        |> ignore
      }
    }
    for
      item_3166 in @bridge.entries(
        @bridge.list([
          @bridge.value(4),
          @bridge.value(10),
          @bridge.value(16),
          @bridge.value(22),
        ]),
      ) {
      let v_z : @bridge.V = item_3166
      @bridge.invoke(v_box, [
        v_utility,
        v_frame.val,
        @bridge.value(-@bridge.number(@bridge.value(6.4))),
        @bridge.value(0.21),
        v_z,
        @bridge.value(3.03),
        @bridge.value(0.26),
        @bridge.value(2.16),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_utility,
        v_blue.val,
        @bridge.value(-@bridge.number(@bridge.value(6.4))),
        @bridge.value(0.85),
        v_z,
        @bridge.value(2.5),
        @bridge.value(1.09),
        @bridge.value(1.71),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_utility,
        v_panel.val,
        @bridge.value(-@bridge.number(@bridge.value(6.4))),
        @bridge.value(1.49),
        v_z,
        @bridge.value(2.71),
        @bridge.value(0.21),
        @bridge.value(1.84),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_utility,
        v_charcoal.val,
        @bridge.value(-@bridge.number(@bridge.value(6.97))),
        @bridge.value(1.62),
        v_z,
        @bridge.value(0.42),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_utility,
        v_charcoal.val,
        @bridge.value(-@bridge.number(@bridge.value(5.81))),
        @bridge.value(1.62),
        v_z,
        @bridge.value(0.42),
        @bridge.value(0.11),
      ])
      |> ignore
    }
    for
      item_3448 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(20))),
          @bridge.value(-@bridge.number(@bridge.value(15))),
          @bridge.value(-@bridge.number(@bridge.value(10))),
          @bridge.value(-@bridge.number(@bridge.value(5))),
          @bridge.value(0),
          @bridge.value(5),
          @bridge.value(10),
          @bridge.value(15),
          @bridge.value(20),
        ]),
      ) {
      let v_z : @bridge.V = item_3448
      for
        item_3499 in @bridge.entries(
          @bridge.list([
            @bridge.value(5.2),
            @bridge.value(6.28),
            @bridge.value(7.36),
          ]),
        ) {
        let v_x : @bridge.V = item_3499
        @bridge.invoke(v_box, [
          v_utility,
          v_panel.val,
          v_x,
          @bridge.value(1.06),
          v_z,
          @bridge.value(0.96),
          @bridge.value(1.98),
          @bridge.value(1.31),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_utility,
          v_charcoal.val,
          v_x,
          @bridge.value(1.36),
          @bridge.add(v_z, @bridge.value(0.664)),
          @bridge.value(0.51),
          @bridge.value(0.28),
          @bridge.value(0.04),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_utility,
          v_amber.val,
          v_x,
          @bridge.value(1.77),
          @bridge.add(v_z, @bridge.value(0.669)),
          @bridge.value(0.37),
          @bridge.value(0.077),
          @bridge.value(0.02),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box, [
      v_utility,
      v_amber.val,
      @bridge.value(6.25),
      @bridge.value(2.54),
      @bridge.value(0),
      @bridge.value(0.32),
      @bridge.value(0.22),
      @bridge.value(51.5),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_utility,
      v_blue.val,
      @bridge.value(-@bridge.number(@bridge.value(6.38))),
      @bridge.value(2.64),
      @bridge.value(0),
      @bridge.value(0.22),
      @bridge.value(0.18),
      @bridge.value(51.5),
    ])
    |> ignore
    for item_3795 in @bridge.entries(@bridge.call(v_levels.val, "values", [])) {
      let v_level : @bridge.V = item_3795
      @bridge.invoke(v_batch_boxes, [v_level]) |> ignore
    }
    let v_paths : @bridge.V = @bridge.object([
      (
        "air",
        @bridge.list([
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(6.58),
              @bridge.value(-@bridge.number(@bridge.value(16))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(6.58),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(4.68),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(0.14),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(-@bridge.number(@bridge.value(2.55))),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(10.3))),
              @bridge.value(-@bridge.number(@bridge.value(2.55))),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(10.3))),
              @bridge.value(6.58),
              @bridge.value(10),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(10.3))),
              @bridge.value(6.58),
              @bridge.value(-@bridge.number(@bridge.value(16))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.6))),
              @bridge.value(6.58),
              @bridge.value(-@bridge.number(@bridge.value(16))),
            ]),
          ]),
        ]),
      ),
      (
        "exhaust",
        @bridge.list([
          @bridge.list([
            @bridge.list([
              @bridge.value(5.1),
              @bridge.value(1.37),
              @bridge.value(-@bridge.number(@bridge.value(20))),
            ]),
            @bridge.list([
              @bridge.value(6.5),
              @bridge.value(-@bridge.number(@bridge.value(1.8))),
              @bridge.value(-@bridge.number(@bridge.value(20))),
            ]),
            @bridge.list([
              @bridge.value(6.5),
              @bridge.value(-@bridge.number(@bridge.value(3.71))),
              @bridge.value(-@bridge.number(@bridge.value(20))),
            ]),
            @bridge.list([
              @bridge.value(7.25),
              @bridge.value(-@bridge.number(@bridge.value(3.71))),
              @bridge.value(-@bridge.number(@bridge.value(20))),
            ]),
            @bridge.list([
              @bridge.value(7.25),
              @bridge.value(-@bridge.number(@bridge.value(2.67))),
              @bridge.value(-@bridge.number(@bridge.value(20))),
            ]),
            @bridge.list([
              @bridge.value(7.25),
              @bridge.value(-@bridge.number(@bridge.value(2.67))),
              @bridge.value(-@bridge.number(@bridge.value(25))),
            ]),
            @bridge.list([
              @bridge.value(10.4),
              @bridge.value(-@bridge.number(@bridge.value(2.67))),
              @bridge.value(-@bridge.number(@bridge.value(25))),
            ]),
            @bridge.list([
              @bridge.value(10.4),
              @bridge.value(7.3),
              @bridge.value(-@bridge.number(@bridge.value(25))),
            ]),
          ]),
        ]),
      ),
      (
        "water",
        @bridge.list([
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(6.7))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(-@bridge.number(@bridge.value(13))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(6.7))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(6.7))),
              @bridge.value(-@bridge.number(@bridge.value(2.38))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(5.1))),
              @bridge.value(-@bridge.number(@bridge.value(2.38))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(5.1))),
              @bridge.value(1.25),
              @bridge.value(12),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(6.7))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(8.8))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(8.8))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(-@bridge.number(@bridge.value(13))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(6.7))),
              @bridge.value(-@bridge.number(@bridge.value(7.13))),
              @bridge.value(-@bridge.number(@bridge.value(13))),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(5.1))),
              @bridge.value(1.1),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(5.9))),
              @bridge.value(-@bridge.number(@bridge.value(3.95))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(9.4))),
              @bridge.value(-@bridge.number(@bridge.value(3.95))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(9.4))),
              @bridge.value(-@bridge.number(@bridge.value(8.96))),
              @bridge.value(12),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(10.4))),
              @bridge.value(-@bridge.number(@bridge.value(8.96))),
              @bridge.value(24),
            ]),
          ]),
        ]),
      ),
      (
        "power",
        @bridge.list([
          @bridge.list([
            @bridge.list([
              @bridge.value(6.25),
              @bridge.value(-@bridge.number(@bridge.value(8.54))),
              @bridge.value(5),
            ]),
            @bridge.list([
              @bridge.value(6.25),
              @bridge.value(-@bridge.number(@bridge.value(7.06))),
              @bridge.value(5),
            ]),
            @bridge.list([
              @bridge.value(6.25),
              @bridge.value(-@bridge.number(@bridge.value(7.06))),
              @bridge.value(-@bridge.number(@bridge.value(12))),
            ]),
            @bridge.list([
              @bridge.value(6.25),
              @bridge.value(-@bridge.number(@bridge.value(2.22))),
              @bridge.value(-@bridge.number(@bridge.value(12))),
            ]),
            @bridge.list([
              @bridge.value(5.1),
              @bridge.value(1.1),
              @bridge.value(-@bridge.number(@bridge.value(12))),
            ]),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value(6.25),
              @bridge.value(-@bridge.number(@bridge.value(7.06))),
              @bridge.value(5),
            ]),
            @bridge.list([
              @bridge.value(9.8),
              @bridge.value(-@bridge.number(@bridge.value(7.06))),
              @bridge.value(5),
            ]),
            @bridge.list([
              @bridge.value(9.8),
              @bridge.value(6.18),
              @bridge.value(5),
            ]),
            @bridge.list([
              @bridge.value(7.6),
              @bridge.value(6.18),
              @bridge.value(5),
            ]),
          ]),
        ]),
      ),
    ])
    v_overlay.val = @bridge.invoke(v_group_at, [v_root.val])
    @bridge.put(v_overlay.val, "name", @bridge.value("Utility flow overlays"))
    |> ignore
    v_active.val = @bridge.construct(@bridge.global("Map"), [])
    for item_4770 in @bridge.entries(v_systems.val) {
      let v_sys : @bridge.V = item_4770
      let v_group : @bridge.V = @bridge.invoke(v_group_at, [v_overlay.val])
      @bridge.put(v_group, "name", @bridge.get(v_sys, "id")) |> ignore
      let v_line_material : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
        [
          @bridge.object([
            ("color", @bridge.get(v_sys, "color")),
            ("depthTest", @bridge.value(false)),
            ("depthWrite", @bridge.value(false)),
            ("toneMapped", @bridge.value(false)),
          ]),
        ],
      )
      let v_flows : @bridge.V = @bridge.call(
        @bridge.get(v_paths, @bridge.text(@bridge.get(v_sys, "id"))),
        "map",
        [
          @bridge.value((v_path : @bridge.V, v_index : @bridge.V) => {
            let v_points : @bridge.V = @bridge.call(v_path, "map", [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
              }),
            ])
            let v_material : @bridge.V = if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_sys, "id"),
                      @bridge.value("water"),
                    ),
                  ),
                  () => @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
                ),
              ) {
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
                [
                  @bridge.object([
                    ("color", @bridge.value(12883072)),
                    ("depthTest", @bridge.value(false)),
                    ("depthWrite", @bridge.value(false)),
                  ]),
                ],
              )
            } else {
              v_line_material
            }
            {
              let mut v_i : @bridge.V = @bridge.value(1)
              let mut first_5301 = true
              while true {
                if first_5301 {
                  first_5301 = false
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
                @bridge.put(
                  @bridge.invoke(v_link, [
                    v_group,
                    v_material,
                    @bridge.get(
                      v_points,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.get(v_points, @bridge.text(v_i)),
                    @bridge.value(0.083),
                  ]),
                  "renderOrder",
                  @bridge.value(6),
                )
                |> ignore
              }
            }
            let v_curve : @bridge.V = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "CurvePath"),
              [],
            )
            {
              let mut v_i : @bridge.V = @bridge.value(1)
              let mut first_5442 = true
              while true {
                if first_5442 {
                  first_5442 = false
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
                @bridge.call(v_curve, "add", [
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "LineCurve3"),
                    [
                      @bridge.get(
                        v_points,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(v_i) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                      @bridge.get(v_points, @bridge.text(v_i)),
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
                @bridge.object([("length", @bridge.value(5))]),
                @bridge.value(() => {
                  let v_dot : @bridge.V = @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
                    [
                      v_tracer_geometry.val,
                      @bridge.construct(
                        @bridge.get(
                          @bridge.get(bindings, "Rend"),
                          "MeshBasicMaterial",
                        ),
                        [
                          @bridge.object([
                            ("color", @bridge.value(16775920)),
                            ("toneMapped", @bridge.value(false)),
                            ("depthTest", @bridge.value(false)),
                            ("depthWrite", @bridge.value(false)),
                          ]),
                        ],
                      ),
                    ],
                  )
                  @bridge.put(v_dot, "renderOrder", @bridge.value(7)) |> ignore
                  @bridge.call(v_group, "add", [v_dot]) |> ignore
                  return v_dot
                }),
              ],
            )
            return @bridge.object([("curve", v_curve), ("dots", v_dots)])
          }),
        ],
      )
      @bridge.call(v_active.val, "set", [
        @bridge.get(v_sys, "id"),
        @bridge.object([("group", v_group), ("flows", v_flows)]),
      ])
      |> ignore
    }
    @bridge.put(v_root.val, "visible", @bridge.value(false)) |> ignore
    @bridge.invoke(v_show.val, [@bridge.value("stack"), @bridge.null_value])
    |> ignore
    return @bridge.object([
      ("root", v_root.val),
      ("levels", v_levels.val),
      ("overlay", v_overlay.val),
      ("show", v_show.val),
      ("tick", v_tick.val),
    ])
  })
  let v_decks : @bridge.V = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("stack")),
      ("name", @bridge.value("整栋剖面")),
      ("y", @bridge.value(0)),
    ]),
    @bridge.object([
      ("id", @bridge.value("fan")),
      ("name", @bridge.value("风机层")),
      ("y", @bridge.value(5.2)),
    ]),
    @bridge.object([
      ("id", @bridge.value("clean")),
      ("name", @bridge.value("洁净层")),
      ("y", @bridge.value(0)),
    ]),
    @bridge.object([
      ("id", @bridge.value("sub")),
      ("name", @bridge.value("副厂房")),
      ("y", @bridge.value(-@bridge.number(@bridge.value(4.8)))),
    ]),
    @bridge.object([
      ("id", @bridge.value("utility")),
      ("name", @bridge.value("公用层")),
      ("y", @bridge.value(-@bridge.number(@bridge.value(9.6)))),
    ]),
  ])
  v_systems.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("air")),
      ("name", @bridge.value("洁净空气")),
      ("color", @bridge.value(5756102)),
      (
        "detail",
        @bridge.value(
          "风机和过滤器从顶部送风。地板下的回风经侧井返回风机层。",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("exhaust")),
      ("name", @bridge.value("工艺排气")),
      ("color", @bridge.value(14385770)),
      (
        "detail",
        @bridge.value(
          "设备排气经真空泵和就地处理，再进入独立的厂务排气管。",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("water")),
      ("name", @bridge.value("超纯水")),
      ("color", @bridge.value(6400766)),
      (
        "detail",
        @bridge.value(
          "超纯水由公用层送至湿法设备。供水循环回到水站，工艺排水走单独的废水管。",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("power")),
      ("name", @bridge.value("供电")),
      ("color", @bridge.value(16107632)),
      (
        "detail",
        @bridge.value(
          "配电柜通过母线向风机、真空泵和生产设备供电。亮点表示方向。",
        ),
      ),
    ]),
  ])
  let v_mat : @bridge.V = @bridge.value((v_color : @bridge.V) => {
    @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [@bridge.object([("color", v_color), ("roughness", @bridge.value(0.58))])],
    )
  })
  v_frame.val = @bridge.invoke(v_mat, [@bridge.value(5928065)])
  v_panel.val = @bridge.invoke(v_mat, [@bridge.value(15134701)])
  v_plate.val = @bridge.invoke(v_mat, [@bridge.value(11123645)])
  v_charcoal.val = @bridge.invoke(v_mat, [@bridge.value(2572362)])
  v_teal.val = @bridge.invoke(v_mat, [@bridge.value(5087126)])
  v_blue.val = @bridge.invoke(v_mat, [@bridge.value(4423608)])
  v_rust.val = @bridge.invoke(v_mat, [@bridge.value(12547932)])
  v_amber.val = @bridge.invoke(v_mat, [@bridge.value(13016406)])
  v_tracer_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "SphereGeometry"),
    [@bridge.value(0.16), @bridge.value(9), @bridge.value(7)],
  )
  @bridge.object([
    ("decks", v_decks),
    ("systems", v_systems.val),
    ("buildFacilities", v_build_facilities.val),
  ])
}
