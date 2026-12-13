///|
/// src/ui/landmark-studio/web/fab-nxe-assemblies.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_build_nxe_assemblies : Ref[@bridge.V] = Ref(@bridge.missing)
  v_build_nxe_assemblies.val = @bridge.value((
    v_parent : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_103 : @bridge.V = arg_1
    let v_stage_a : @bridge.V = @bridge.get(group_103, "stageA")
    let v_stage_b : @bridge.V = @bridge.get(group_103, "stageB")
    let v_mask : @bridge.V = @bridge.get(group_103, "mask")
    let v_upper : @bridge.V = @bridge.get(group_103, "upper")
    let v_wrist : @bridge.V = @bridge.get(group_103, "wrist")
    let v_points : @bridge.V = @bridge.get(group_103, "points")
    let v_mirror_mechanics : Ref[@bridge.V] = Ref(@bridge.missing)
    v_mirror_mechanics.val = @bridge.value((
      v_on : @bridge.V,
      v_name : @bridge.V,
      v_indices : @bridge.V,
    ) => {
      @bridge.invoke(v_on, [
        v_parent,
        v_name,
        @bridge.value((arg_0 : @bridge.V) => {
          let group_3632 : @bridge.V = arg_0
          let v_box : @bridge.V = @bridge.get(group_3632, "box")
          let v_cylinder : @bridge.V = @bridge.get(group_3632, "cylinder")
          let v_line : @bridge.V = @bridge.get(group_3632, "line")
          let v_flange : @bridge.V = @bridge.get(group_3632, "flange")
          let v_plate : @bridge.V = @bridge.get(group_3632, "plate")
          for item_3675 in @bridge.entries(v_indices) {
            let v_i : @bridge.V = item_3675
            let group_3714 : @bridge.V = @bridge.get(
              v_points,
              @bridge.text(v_i),
            )
            let v_x : @bridge.V = @bridge.get(group_3714, "x")
            let v_y : @bridge.V = @bridge.get(group_3714, "y")
            let v_z : @bridge.V = @bridge.get(group_3714, "z")
            @bridge.invoke(v_box, [
              @bridge.value("body"),
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.08)),
              ),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(0.03)),
              ),
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.4)),
              ),
              @bridge.value(0.43),
              @bridge.value(0.32),
              @bridge.value(0.1),
            ])
            |> ignore
            @bridge.invoke(v_box, [
              @bridge.value("steel"),
              @bridge.add(v_x, @bridge.value(0.08)),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(0.091)),
              ),
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.35)),
              ),
              @bridge.value(0.25),
              @bridge.value(0.16),
              @bridge.value(0.061),
            ])
            |> ignore
            @bridge.invoke(v_plate, [
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.18)),
              ),
              @bridge.add(v_y, @bridge.value(0.113)),
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.328)),
              ),
              @bridge.value(0.19),
              @bridge.value(0.095),
              @bridge.value("steel"),
            ])
            |> ignore
          }
          for item_3905 in @bridge.entries(v_indices) {
            let v_i : @bridge.V = item_3905
            let group_3944 : @bridge.V = @bridge.get(
              v_points,
              @bridge.text(v_i),
            )
            let v_x : @bridge.V = @bridge.get(group_3944, "x")
            let v_y : @bridge.V = @bridge.get(group_3944, "y")
            let v_z : @bridge.V = @bridge.get(group_3944, "z")
            let v_rail_z : @bridge.V = @bridge.value(
              @bridge.number(v_z) - @bridge.number(@bridge.value(0.32)),
            )
            @bridge.invoke(v_box, [
              @bridge.value("frame"),
              v_x,
              v_y,
              v_rail_z,
              @bridge.value(0.3),
              @bridge.value(0.24),
              @bridge.value(0.074),
            ])
            |> ignore
            for
              item_4043 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.112))),
                  @bridge.value(0.112),
                ]),
              ) {
              let v_dx : @bridge.V = item_4043
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                @bridge.add(v_x, v_dx),
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(0.071)),
                ),
                @bridge.add(v_rail_z, @bridge.value(0.1)),
                @bridge.value(0.045),
                @bridge.value(0.083),
                @bridge.value(0.31),
              ])
              |> ignore
              @bridge.invoke(v_cylinder, [
                @bridge.value("hex"),
                @bridge.value("zinc"),
                @bridge.add(v_x, v_dx),
                @bridge.add(v_y, @bridge.value(0.065)),
                @bridge.add(v_rail_z, @bridge.value(0.043)),
                @bridge.value(0.018),
                @bridge.value(0.026),
                @bridge.value("z"),
              ])
              |> ignore
              @bridge.invoke(v_cylinder, [
                @bridge.value("hex"),
                @bridge.value("zinc"),
                @bridge.add(v_x, v_dx),
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(0.08)),
                ),
                @bridge.add(v_rail_z, @bridge.value(0.043)),
                @bridge.value(0.017),
                @bridge.value(0.026),
                @bridge.value("z"),
              ])
              |> ignore
            }
            @bridge.invoke(v_flange, [
              v_x,
              v_y,
              @bridge.add(v_rail_z, @bridge.value(0.05)),
              @bridge.value(0.072),
            ])
            |> ignore
            @bridge.invoke(v_line, [
              @bridge.value("data"),
              @bridge.value(0.014),
              @bridge.list([
                @bridge.add(v_x, @bridge.value(0.12)),
                @bridge.add(v_y, @bridge.value(0.09)),
                v_rail_z,
              ]),
              @bridge.list([
                @bridge.add(v_x, @bridge.value(0.2)),
                @bridge.add(v_y, @bridge.value(0.15)),
                @bridge.value(
                  @bridge.number(v_rail_z) - @bridge.number(@bridge.value(0.12)),
                ),
              ]),
              @bridge.list([
                @bridge.add(v_x, @bridge.value(0.2)),
                @bridge.add(v_y, @bridge.value(0.15)),
                @bridge.value(-@bridge.number(@bridge.value(1.52))),
              ]),
            ])
            |> ignore
          }
          for
            item_4427 in @bridge.entries(
              @bridge.call(v_indices, "filter", [
                @bridge.value((_v__ : @bridge.V, v_j : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.number(v_j) % @bridge.number(@bridge.value(2)),
                      ),
                      @bridge.value(0),
                    ),
                  )
                }),
              ]),
            ) {
            let v_i : @bridge.V = item_4427
            let group_4489 : @bridge.V = @bridge.get(
              v_points,
              @bridge.text(v_i),
            )
            let v_x : @bridge.V = @bridge.get(group_4489, "x")
            let v_y : @bridge.V = @bridge.get(group_4489, "y")
            @bridge.invoke(v_plate, [
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(0.03)),
              ),
              @bridge.add(v_y, @bridge.value(0.14)),
              @bridge.value(-@bridge.number(@bridge.value(1.156))),
              @bridge.value(0.112),
              @bridge.value(0.095),
              @bridge.value("steel"),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
    let v_assemblies : @bridge.V = @bridge.list([])
    let v_assembly : @bridge.V = @bridge.call(
      @bridge.get(bindings, "addAssembly"),
      "bind",
      [@bridge.null_value, v_assemblies],
    )
    @bridge.invoke(v_assembly, [
      @bridge.value("frame"),
      @bridge.value("机架与隔振"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(0.67),
        @bridge.value(-@bridge.number(@bridge.value(0.85))),
      ]),
      @bridge.list([@bridge.value(3.4), @bridge.value(2.2), @bridge.value(5.3)]),
      @bridge.value("底部支撑、隔振座和机架连接板。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Frame and isolation"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_337 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_337, "box")
            let v_cylinder : @bridge.V = @bridge.get(group_337, "cylinder")
            let v_plate : @bridge.V = @bridge.get(group_337, "plate")
            let v_screws : @bridge.V = @bridge.get(group_337, "screws")
            let v_vents : @bridge.V = @bridge.get(group_337, "vents")
            for
              item_381 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.62))),
                  @bridge.value(-@bridge.number(@bridge.value(0.07))),
                ]),
              ) {
              let v_z : @bridge.V = item_381
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                @bridge.value(0),
                @bridge.value(0.43),
                v_z,
                @bridge.value(5.04),
                @bridge.value(0.19),
                @bridge.value(0.16),
              ])
              |> ignore
              for
                item_462 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(2.12))),
                    @bridge.value(-@bridge.number(@bridge.value(0.72))),
                    @bridge.value(0.72),
                    @bridge.value(2.12),
                  ]),
                ) {
                let v_x : @bridge.V = item_462
                @bridge.invoke(v_cylinder, [
                  @bridge.value("tube"),
                  @bridge.value("black"),
                  v_x,
                  @bridge.value(0.25),
                  v_z,
                  @bridge.value(0.126),
                  @bridge.value(0.2),
                ])
                |> ignore
                @bridge.invoke(v_cylinder, [
                  @bridge.value("tube"),
                  @bridge.value("steel"),
                  v_x,
                  @bridge.value(0.355),
                  v_z,
                  @bridge.value(0.165),
                  @bridge.value(0.052),
                ])
                |> ignore
                @bridge.invoke(v_box, [
                  @bridge.value("steel"),
                  v_x,
                  @bridge.value(0.133),
                  v_z,
                  @bridge.value(0.39),
                  @bridge.value(0.064),
                  @bridge.value(0.31),
                ])
                |> ignore
                @bridge.invoke(v_screws, [
                  v_x,
                  @bridge.value(0.39),
                  @bridge.add(v_z, @bridge.value(0.09)),
                  @bridge.value(0.29),
                  @bridge.value(0.12),
                ])
                |> ignore
              }
            }
            for
              item_718 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(2.4))),
                  @bridge.value(-@bridge.number(@bridge.value(1.38))),
                  @bridge.value(1.34),
                  @bridge.value(2.4),
                ]),
              ) {
              let v_x : @bridge.V = item_718
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                v_x,
                @bridge.value(1.96),
                @bridge.value(-@bridge.number(@bridge.value(1.44))),
                @bridge.value(0.114),
                @bridge.value(2.86),
                @bridge.value(0.105),
              ])
              |> ignore
              for
                item_817 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(0.59),
                    @bridge.value(1.3),
                    @bridge.value(2.68),
                    @bridge.value(3.28),
                  ]),
                ) {
                let v_y : @bridge.V = item_817
                @bridge.invoke(v_plate, [
                  v_x,
                  v_y,
                  @bridge.value(-@bridge.number(@bridge.value(1.35))),
                  @bridge.value(0.25),
                  @bridge.value(0.17),
                  @bridge.value("steel"),
                ])
                |> ignore
              }
            }
            for
              item_977 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.55))),
                    @bridge.value(0.67),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.82))),
                    @bridge.value(0.73),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.04))),
                    @bridge.value(0.79),
                  ]),
                  @bridge.list([@bridge.value(0.79), @bridge.value(0.81)]),
                  @bridge.list([@bridge.value(1.55), @bridge.value(0.61)]),
                ]),
              ) {
              let group_987 : @bridge.V = item_977
              let v_x : @bridge.V = @bridge.get(group_987, "0")
              let v_w : @bridge.V = @bridge.get(group_987, "1")
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                v_x,
                @bridge.value(0.684),
                @bridge.value(0.246),
                v_w,
                @bridge.value(0.52),
                @bridge.value(0.09),
              ])
              |> ignore
              @bridge.invoke(v_plate, [
                v_x,
                @bridge.value(0.69),
                @bridge.value(0.307),
                @bridge.value(
                  @bridge.number(v_w) - @bridge.number(@bridge.value(0.045)),
                ),
                @bridge.value(0.474),
                @bridge.value("steel"),
              ])
              |> ignore
              @bridge.invoke(v_box, [
                @bridge.value("black"),
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(v_w) * @bridge.number(@bridge.value(0.31)),
                  ),
                ),
                @bridge.value(0.795),
                @bridge.value(0.343),
                @bridge.value(0.035),
                @bridge.value(0.107),
                @bridge.value(0.032),
              ])
              |> ignore
              @bridge.invoke(v_box, [
                @bridge.value("power"),
                @bridge.value(
                  @bridge.number(v_x) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_w) * @bridge.number(@bridge.value(0.31)),
                    ),
                  ),
                ),
                @bridge.value(0.842),
                @bridge.value(0.338),
                @bridge.value(0.065),
                @bridge.value(0.035),
                @bridge.value(0.011),
              ])
              |> ignore
              @bridge.invoke(v_vents, [
                v_x,
                @bridge.value(0.587),
                @bridge.value(0.34),
                @bridge.value(
                  @bridge.number(v_w) * @bridge.number(@bridge.value(0.66)),
                ),
                @bridge.value(3),
              ])
              |> ignore
              for
                item_1301 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.24))),
                    @bridge.value(0.24),
                  ]),
                ) {
                let v_dx : @bridge.V = item_1301
                @bridge.invoke(v_box, [
                  @bridge.value("body"),
                  @bridge.add(v_x, v_dx),
                  @bridge.value(0.45),
                  @bridge.value(0.322),
                  @bridge.value(0.051),
                  @bridge.value(0.052),
                  @bridge.value(0.027),
                ])
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("wafer-handler"),
      @bridge.value("晶圆搬运"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.99))),
        @bridge.value(1.51),
        @bridge.value(-@bridge.number(@bridge.value(0.67))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.53))),
        @bridge.value(1.22),
        @bridge.value(2.85),
      ]),
      @bridge.value("装载口、交换腔、机器人关节和传片叉。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Load port and exchange chamber"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_1541 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_1541, "box")
            let v_plate : @bridge.V = @bridge.get(group_1541, "plate")
            let v_flange : @bridge.V = @bridge.get(group_1541, "flange")
            let v_cylinder : @bridge.V = @bridge.get(group_1541, "cylinder")
            let v_screws : @bridge.V = @bridge.get(group_1541, "screws")
            let v_line : @bridge.V = @bridge.get(group_1541, "line")
            let v_connectors : @bridge.V = @bridge.get(group_1541, "connectors")
            @bridge.invoke(v_plate, [
              @bridge.value(-@bridge.number(@bridge.value(2.12))),
              @bridge.value(1.18),
              @bridge.value(0.39),
              @bridge.value(0.59),
              @bridge.value(0.48),
            ])
            |> ignore
            @bridge.invoke(v_box, [
              @bridge.value("black"),
              @bridge.value(-@bridge.number(@bridge.value(2.12))),
              @bridge.value(1.24),
              @bridge.value(0.427),
              @bridge.value(0.4),
              @bridge.value(0.24),
              @bridge.value(0.024),
            ])
            |> ignore
            for
              item_1694 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(2.29))),
                  @bridge.value(-@bridge.number(@bridge.value(1.96))),
                ]),
              ) {
              let v_x : @bridge.V = item_1694
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                v_x,
                @bridge.value(0.997),
                @bridge.value(0.57),
                @bridge.value(0.044),
                @bridge.value(0.039),
                @bridge.value(0.42),
              ])
              |> ignore
            }
            @bridge.invoke(v_box, [
              @bridge.value("body"),
              @bridge.value(-@bridge.number(@bridge.value(2.08))),
              @bridge.value(1.41),
              @bridge.value(-@bridge.number(@bridge.value(1.07))),
              @bridge.value(0.6),
              @bridge.value(0.59),
              @bridge.value(0.37),
            ])
            |> ignore
            @bridge.invoke(v_flange, [
              @bridge.value(-@bridge.number(@bridge.value(2.08))),
              @bridge.value(1.54),
              @bridge.value(-@bridge.number(@bridge.value(0.852))),
              @bridge.value(0.159),
            ])
            |> ignore
            @bridge.invoke(v_flange, [
              @bridge.value(-@bridge.number(@bridge.value(2.23))),
              @bridge.value(1.24),
              @bridge.value(-@bridge.number(@bridge.value(0.855))),
              @bridge.value(0.103),
            ])
            |> ignore
            for
              item_1898 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.3))),
                  @bridge.value(-@bridge.number(@bridge.value(0.92))),
                ]),
              ) {
              let v_z : @bridge.V = item_1898
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                @bridge.value(-@bridge.number(@bridge.value(1.64))),
                @bridge.value(1.164),
                v_z,
                @bridge.value(0.69),
                @bridge.value(0.054),
                @bridge.value(0.071),
              ])
              |> ignore
            }
            @bridge.invoke(v_cylinder, [
              @bridge.value("tube"),
              @bridge.value("body"),
              @bridge.value(-@bridge.number(@bridge.value(2.08))),
              @bridge.value(1.57),
              @bridge.value(-@bridge.number(@bridge.value(0.57))),
              @bridge.value(0.165),
              @bridge.value(0.09),
            ])
            |> ignore
            @bridge.invoke(v_screws, [
              @bridge.value(-@bridge.number(@bridge.value(2.08))),
              @bridge.value(1.13),
              @bridge.value(0.43),
              @bridge.value(0.43),
              @bridge.value(0.31),
            ])
            |> ignore
            @bridge.invoke(v_connectors, [
              @bridge.value(-@bridge.number(@bridge.value(2.42))),
              @bridge.value(1.01),
              @bridge.value(0.427),
              @bridge.value(6),
              @bridge.value(0.075),
            ])
            |> ignore
            @bridge.invoke(v_line, [
              @bridge.value("data"),
              @bridge.value(0.025),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.35))),
                @bridge.value(0.92),
                @bridge.value(0.33),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.46))),
                @bridge.value(0.86),
                @bridge.value(-@bridge.number(@bridge.value(0.11))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.46))),
                @bridge.value(1.14),
                @bridge.value(-@bridge.number(@bridge.value(1.14))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.26))),
                @bridge.value(1.16),
                @bridge.value(-@bridge.number(@bridge.value(1.14))),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_on, [
          v_upper,
          @bridge.value("Wafer robot upper drive"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2260 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_2260, "box")
            let v_cylinder : @bridge.V = @bridge.get(group_2260, "cylinder")
            @bridge.invoke(v_cylinder, [
              @bridge.value("tube"),
              @bridge.value("steel"),
              @bridge.value(0),
              @bridge.value(0.032),
              @bridge.value(0),
              @bridge.value(0.09),
              @bridge.value(0.072),
            ])
            |> ignore
            @bridge.invoke(v_box, [
              @bridge.value("frame"),
              @bridge.value(0.143),
              @bridge.value(0.064),
              @bridge.value(0),
              @bridge.value(0.23),
              @bridge.value(0.027),
              @bridge.value(0.09),
            ])
            |> ignore
            @bridge.invoke(v_cylinder, [
              @bridge.value("hex"),
              @bridge.value("zinc"),
              @bridge.value(0.27),
              @bridge.value(0.054),
              @bridge.value(0),
              @bridge.value(0.022),
              @bridge.value(0.021),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_on, [
          v_wrist,
          @bridge.value("Wafer robot wrist and grips"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2487 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_2487, "box")
            let v_cylinder : @bridge.V = @bridge.get(group_2487, "cylinder")
            @bridge.invoke(v_cylinder, [
              @bridge.value("tube"),
              @bridge.value("steel"),
              @bridge.value(0),
              @bridge.value(0.058),
              @bridge.value(0),
              @bridge.value(0.057),
              @bridge.value(0.042),
            ])
            |> ignore
            for
              item_2567 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.064))),
                  @bridge.value(0.064),
                ]),
              ) {
              let v_z : @bridge.V = item_2567
              @bridge.invoke(v_box, [
                @bridge.value("black"),
                @bridge.value(0.39),
                @bridge.value(0.004),
                v_z,
                @bridge.value(0.072),
                @bridge.value(0.011),
                @bridge.value(0.028),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("reticle"),
      @bridge.value("掩模交换与掩模台"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.77))),
        @bridge.value(2.94),
        @bridge.value(-@bridge.number(@bridge.value(0.76))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.6))),
        @bridge.value(0.78),
        @bridge.value(3.02),
      ]),
      @bridge.value(
        "上层掩模交换仓、导向支架和随扫描移动的掩模框。",
      ),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Reticle handler and guide"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2803 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_2803, "box")
            let v_plate : @bridge.V = @bridge.get(group_2803, "plate")
            let v_flange : @bridge.V = @bridge.get(group_2803, "flange")
            let v_line : @bridge.V = @bridge.get(group_2803, "line")
            let v_screws : @bridge.V = @bridge.get(group_2803, "screws")
            @bridge.invoke(v_box, [
              @bridge.value("frame"),
              @bridge.value(-@bridge.number(@bridge.value(0.86))),
              @bridge.value(2.85),
              @bridge.value(-@bridge.number(@bridge.value(1.21))),
              @bridge.value(1.74),
              @bridge.value(0.1),
              @bridge.value(0.42),
            ])
            |> ignore
            for
              item_2897 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.54))),
                  @bridge.value(-@bridge.number(@bridge.value(1.15))),
                  @bridge.value(-@bridge.number(@bridge.value(0.76))),
                ]),
              ) {
              let v_x : @bridge.V = item_2897
              @bridge.invoke(v_plate, [
                v_x,
                @bridge.value(3.02),
                @bridge.value(-@bridge.number(@bridge.value(1.03))),
                @bridge.value(0.34),
                @bridge.value(0.22),
              ])
              |> ignore
            }
            for
              item_2968 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.58))),
                  @bridge.value(-@bridge.number(@bridge.value(0.91))),
                ]),
              ) {
              let v_z : @bridge.V = item_2968
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                @bridge.value(-@bridge.number(@bridge.value(0.68))),
                @bridge.value(3.15),
                v_z,
                @bridge.value(1.55),
                @bridge.value(0.052),
                @bridge.value(0.064),
              ])
              |> ignore
            }
            for
              item_3044 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.28))),
                  @bridge.value(-@bridge.number(@bridge.value(0.92))),
                  @bridge.value(-@bridge.number(@bridge.value(0.56))),
                  @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  @bridge.value(0.18),
                ]),
              ) {
              let v_x : @bridge.V = item_3044
              @bridge.invoke(v_screws, [
                v_x,
                @bridge.value(3.14),
                @bridge.value(-@bridge.number(@bridge.value(0.544))),
                @bridge.value(0.11),
                @bridge.value(0.045),
              ])
              |> ignore
            }
            @bridge.invoke(v_flange, [
              @bridge.value(-@bridge.number(@bridge.value(1.68))),
              @bridge.value(2.68),
              @bridge.value(-@bridge.number(@bridge.value(0.84))),
              @bridge.value(0.126),
            ])
            |> ignore
            @bridge.invoke(v_line, [
              @bridge.value("data"),
              @bridge.value(0.023),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.78))),
                @bridge.value(2.8),
                @bridge.value(-@bridge.number(@bridge.value(0.97))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.83))),
                @bridge.value(3.14),
                @bridge.value(-@bridge.number(@bridge.value(1.21))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.58))),
                @bridge.value(3.29),
                @bridge.value(-@bridge.number(@bridge.value(1.27))),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_on, [
          v_mask,
          @bridge.value("Scanning mask frame"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_3284 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_3284, "box")
            let v_cylinder : @bridge.V = @bridge.get(group_3284, "cylinder")
            for
              item_3311 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.26))),
                  @bridge.value(0.26),
                ]),
              ) {
              let v_x : @bridge.V = item_3311
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                v_x,
                @bridge.value(0.022),
                @bridge.value(0),
                @bridge.value(0.073),
                @bridge.value(0.084),
                @bridge.value(0.46),
              ])
              |> ignore
            }
            for
              item_3382 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.24))),
                  @bridge.value(0.24),
                ]),
              ) {
              let v_z : @bridge.V = item_3382
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                @bridge.value(0),
                @bridge.value(0.021),
                v_z,
                @bridge.value(0.48),
                @bridge.value(0.075),
                @bridge.value(0.062),
              ])
              |> ignore
            }
            for
              item_3453 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.26))),
                  @bridge.value(0.26),
                ]),
              ) {
              let v_x : @bridge.V = item_3453
              for
                item_3479 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.17))),
                    @bridge.value(0.17),
                  ]),
                ) {
                let v_z : @bridge.V = item_3479
                @bridge.invoke(v_cylinder, [
                  @bridge.value("hex"),
                  @bridge.value("zinc"),
                  v_x,
                  @bridge.value(0.071),
                  v_z,
                  @bridge.value(0.018),
                  @bridge.value(0.023),
                ])
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("illumination"),
      @bridge.value("照明镜组"),
      @bridge.value(1),
      @bridge.list([
        @bridge.value(1.05),
        @bridge.value(2.1),
        @bridge.value(-@bridge.number(@bridge.value(0.82))),
      ]),
      @bridge.list([
        @bridge.value(1.08),
        @bridge.value(0.63),
        @bridge.value(3.65),
      ]),
      @bridge.value("集光后的照明镜、调整座和镜架走线。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_mirror_mechanics.val, [
          v_on,
          @bridge.value("Illuminator mounts"),
          @bridge.list([
            @bridge.value(2),
            @bridge.value(3),
            @bridge.value(4),
            @bridge.value(5),
          ]),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("projection"),
      @bridge.value("投影镜组"),
      @bridge.value(1),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.78))),
        @bridge.value(1.95),
        @bridge.value(-@bridge.number(@bridge.value(0.86))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.8))),
        @bridge.value(0.55),
        @bridge.value(3.62),
      ]),
      @bridge.value(
        "投影镜、镜架和反射路径。紫线表示不可见的 EUV。",
      ),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_mirror_mechanics.val, [
          v_on,
          @bridge.value("Projection mounts"),
          @bridge.list([
            @bridge.value(7),
            @bridge.value(8),
            @bridge.value(9),
            @bridge.value(10),
            @bridge.value(11),
            @bridge.value(12),
          ]),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("stages"),
      @bridge.value("双晶圆台与量测"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.16))),
        @bridge.value(1.3),
        @bridge.value(-@bridge.number(@bridge.value(0.69))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.63))),
        @bridge.value(1.28),
        @bridge.value(3.24),
      ]),
      @bridge.value(
        "曝光台和量测台共用基座。滑台结构随各自晶圆运动。",
      ),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Dual-stage base and metrology frame"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_5052 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_5052, "box")
            let v_plate : @bridge.V = @bridge.get(group_5052, "plate")
            let v_line : @bridge.V = @bridge.get(group_5052, "line")
            let v_cylinder : @bridge.V = @bridge.get(group_5052, "cylinder")
            for
              item_5090 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.17))),
                  @bridge.value(-@bridge.number(@bridge.value(0.22))),
                ]),
              ) {
              let v_z : @bridge.V = item_5090
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                @bridge.value(-@bridge.number(@bridge.value(1.2))),
                @bridge.value(1.095),
                v_z,
                @bridge.value(2.14),
                @bridge.value(0.08),
                @bridge.value(0.1),
              ])
              |> ignore
              @bridge.invoke(v_box, [
                @bridge.value("steel"),
                @bridge.value(-@bridge.number(@bridge.value(1.2))),
                @bridge.value(1.143),
                v_z,
                @bridge.value(2.11),
                @bridge.value(0.021),
                @bridge.value(0.055),
              ])
              |> ignore
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_5235 = true
              while true {
                if first_5235 {
                  first_5235 = false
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
                    @bridge.value(@bridge.compare(v_i, @bridge.value(13), "<")),
                  ) {
                  break
                }
                @bridge.invoke(v_cylinder, [
                  @bridge.value("hex"),
                  @bridge.value("zinc"),
                  @bridge.add(
                    @bridge.value(-@bridge.number(@bridge.value(2.16))),
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(0.163)),
                    ),
                  ),
                  @bridge.value(1.16),
                  v_z,
                  @bridge.value(0.013),
                  @bridge.value(0.018),
                ])
                |> ignore
              }
            }
            for
              item_5328 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(2.23))),
                  @bridge.value(-@bridge.number(@bridge.value(0.21))),
                ]),
              ) {
              let v_x : @bridge.V = item_5328
              @bridge.invoke(v_box, [
                @bridge.value("body"),
                v_x,
                @bridge.value(1.475),
                @bridge.value(-@bridge.number(@bridge.value(1.25))),
                @bridge.value(0.16),
                @bridge.value(0.8),
                @bridge.value(0.16),
              ])
              |> ignore
            }
            @bridge.invoke(v_box, [
              @bridge.value("frame"),
              @bridge.value(-@bridge.number(@bridge.value(1.22))),
              @bridge.value(1.9),
              @bridge.value(-@bridge.number(@bridge.value(1.22))),
              @bridge.value(2.08),
              @bridge.value(0.105),
              @bridge.value(0.23),
            ])
            |> ignore
            for
              item_5456 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.83))),
                  @bridge.value(-@bridge.number(@bridge.value(1.55))),
                  @bridge.value(-@bridge.number(@bridge.value(1.27))),
                ]),
              ) {
              let v_x : @bridge.V = item_5456
              @bridge.invoke(v_plate, [
                v_x,
                @bridge.value(1.87),
                @bridge.value(-@bridge.number(@bridge.value(1.083))),
                @bridge.value(0.2),
                @bridge.value(0.126),
                @bridge.value("steel"),
              ])
              |> ignore
            }
            @bridge.invoke(v_line, [
              @bridge.value("data"),
              @bridge.value(0.021),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.78))),
                @bridge.value(1.84),
                @bridge.value(-@bridge.number(@bridge.value(1.15))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.15))),
                @bridge.value(1.94),
                @bridge.value(-@bridge.number(@bridge.value(1.4))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.15))),
                @bridge.value(0.63),
                @bridge.value(-@bridge.number(@bridge.value(1.44))),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        for
          item_5629 in @bridge.entries(
            @bridge.call(@bridge.list([v_stage_a, v_stage_b]), "entries", []),
          ) {
          let group_5639 : @bridge.V = item_5629
          let v_i : @bridge.V = @bridge.get(group_5639, "0")
          let v_stage : @bridge.V = @bridge.get(group_5639, "1")
          @bridge.invoke(v_on, [
            v_stage,
            @bridge.add(
              @bridge.value("Moving wafer table "),
              @bridge.add(v_i, @bridge.value(1)),
            ),
            @bridge.value((arg_0 : @bridge.V) => {
              let group_5726 : @bridge.V = arg_0
              let v_box : @bridge.V = @bridge.get(group_5726, "box")
              let v_cylinder : @bridge.V = @bridge.get(group_5726, "cylinder")
              let v_connectors : @bridge.V = @bridge.get(
                group_5726, "connectors",
              )
              for
                item_5766 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.31))),
                    @bridge.value(0.31),
                  ]),
                ) {
                let v_x : @bridge.V = item_5766
                @bridge.invoke(v_box, [
                  @bridge.value("black"),
                  v_x,
                  @bridge.value(-@bridge.number(@bridge.value(0.132))),
                  @bridge.value(0),
                  @bridge.value(0.12),
                  @bridge.value(0.05),
                  @bridge.value(0.67),
                ])
                |> ignore
                @bridge.invoke(v_box, [
                  @bridge.value("steel"),
                  v_x,
                  @bridge.value(-@bridge.number(@bridge.value(0.155))),
                  @bridge.value(0),
                  @bridge.value(0.093),
                  @bridge.value(0.027),
                  @bridge.value(0.62),
                ])
                |> ignore
                for
                  item_5905 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.24))),
                      @bridge.value(-@bridge.number(@bridge.value(0.08))),
                      @bridge.value(0.08),
                      @bridge.value(0.24),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_5905
                  @bridge.invoke(v_cylinder, [
                    @bridge.value("hex"),
                    @bridge.value("zinc"),
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.015))),
                    v_z,
                    @bridge.value(0.015),
                    @bridge.value(0.016),
                  ])
                  |> ignore
                }
              }
              @bridge.invoke(v_connectors, [
                @bridge.value(-@bridge.number(@bridge.value(0.25))),
                @bridge.value(-@bridge.number(@bridge.value(0.067))),
                @bridge.value(0.407),
                @bridge.value(7),
                @bridge.value(0.081),
              ])
              |> ignore
              {
                let mut v_p : @bridge.V = @bridge.value(0)
                let mut first_6052 = true
                while true {
                  if first_6052 {
                    first_6052 = false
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
                      @bridge.value(@bridge.compare(v_p, @bridge.value(8), "<")),
                    ) {
                    break
                  }
                  @bridge.invoke(v_box, [
                    @bridge.value("brass"),
                    @bridge.add(
                      @bridge.value(-@bridge.number(@bridge.value(0.28))),
                      @bridge.value(
                        @bridge.number(v_p) *
                        @bridge.number(@bridge.value(0.079)),
                      ),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.108))),
                    @bridge.value(-@bridge.number(@bridge.value(0.36))),
                    @bridge.value(0.044),
                    @bridge.value(0.03),
                    @bridge.value(0.057),
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            }),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("source"),
      @bridge.value("激光与锡滴光源"),
      @bridge.value(0),
      @bridge.list([
        @bridge.value(1.88),
        @bridge.value(0.95),
        @bridge.value(-@bridge.number(@bridge.value(0.61))),
      ]),
      @bridge.list([
        @bridge.value(0.83),
        @bridge.value(0.95),
        @bridge.value(2.7),
      ]),
      @bridge.value(
        "激光接口、锡滴发生器、集光镜容器和可见管线。",
      ),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Source vessel and beam delivery"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_6294 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_6294, "box")
            let v_plate : @bridge.V = @bridge.get(group_6294, "plate")
            let v_flange : @bridge.V = @bridge.get(group_6294, "flange")
            let v_line : @bridge.V = @bridge.get(group_6294, "line")
            let v_cylinder : @bridge.V = @bridge.get(group_6294, "cylinder")
            let v_connectors : @bridge.V = @bridge.get(group_6294, "connectors")
            for
              item_6348 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(1.92),
                    @bridge.value(0.72),
                    @bridge.value(-@bridge.number(@bridge.value(0.48))),
                    @bridge.value(0.34),
                  ]),
                  @bridge.list([
                    @bridge.value(2.26),
                    @bridge.value(1.24),
                    @bridge.value(-@bridge.number(@bridge.value(0.39))),
                    @bridge.value(0.133),
                  ]),
                  @bridge.list([
                    @bridge.value(1.85),
                    @bridge.value(1.08),
                    @bridge.value(0.16),
                    @bridge.value(0.123),
                  ]),
                  @bridge.list([
                    @bridge.value(2.12),
                    @bridge.value(0.91),
                    @bridge.value(-@bridge.number(@bridge.value(1.28))),
                    @bridge.value(0.15),
                  ]),
                ]),
              ) {
              let group_6358 : @bridge.V = item_6348
              let v_x : @bridge.V = @bridge.get(group_6358, "0")
              let v_y : @bridge.V = @bridge.get(group_6358, "1")
              let v_z : @bridge.V = @bridge.get(group_6358, "2")
              let v_r : @bridge.V = @bridge.get(group_6358, "3")
              @bridge.invoke(v_flange, [v_x, v_y, v_z, v_r]) |> ignore
            }
            @bridge.invoke(v_plate, [
              @bridge.value(1.79),
              @bridge.value(0.62),
              @bridge.value(-@bridge.number(@bridge.value(0.3))),
              @bridge.value(0.91),
              @bridge.value(0.23),
            ])
            |> ignore
            @bridge.invoke(v_box, [
              @bridge.value("body"),
              @bridge.value(2.23),
              @bridge.value(0.8),
              @bridge.value(-@bridge.number(@bridge.value(1.02))),
              @bridge.value(0.4),
              @bridge.value(0.47),
              @bridge.value(0.65),
            ])
            |> ignore
            @bridge.invoke(v_cylinder, [
              @bridge.value("tube"),
              @bridge.value("steel"),
              @bridge.value(1.93),
              @bridge.value(0.64),
              @bridge.value(-@bridge.number(@bridge.value(0.72))),
              @bridge.value(0.306),
              @bridge.value(0.1),
            ])
            |> ignore
            for
              item_6635 in @bridge.entries(
                @bridge.list([
                  @bridge.value(1.68),
                  @bridge.value(1.79),
                  @bridge.value(1.9),
                  @bridge.value(2.01),
                ]),
              ) {
              let v_x : @bridge.V = item_6635
              @bridge.invoke(v_connectors, [
                v_x,
                @bridge.value(0.66),
                @bridge.value(-@bridge.number(@bridge.value(0.265))),
                @bridge.value(1),
                @bridge.value(0.02),
              ])
              |> ignore
            }
            for
              item_6709 in @bridge.entries(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("water"),
                    @bridge.value("return"),
                    @bridge.value("data"),
                    @bridge.value("power"),
                  ]),
                  "entries",
                  [],
                ),
              ) {
              let group_6719 : @bridge.V = item_6709
              let v_i : @bridge.V = @bridge.get(group_6719, "0")
              let v_m : @bridge.V = @bridge.get(group_6719, "1")
              let v_x : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(2.36)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(0.074)),
                  ),
                ),
              )
              @bridge.invoke(v_line, [
                v_m,
                @bridge.value(0.015),
                @bridge.list([
                  v_x,
                  @bridge.value(1.18),
                  @bridge.value(-@bridge.number(@bridge.value(0.7))),
                ]),
                @bridge.list([
                  v_x,
                  @bridge.value(1.28),
                  @bridge.value(-@bridge.number(@bridge.value(1.14))),
                ]),
                @bridge.list([
                  v_x,
                  @bridge.value(0.92),
                  @bridge.value(-@bridge.number(@bridge.value(1.4))),
                ]),
                @bridge.list([
                  @bridge.value(
                    @bridge.number(v_x) - @bridge.number(@bridge.value(0.43)),
                  ),
                  @bridge.value(0.52),
                  @bridge.value(-@bridge.number(@bridge.value(1.43))),
                ]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("vacuum"),
      @bridge.value("真空与波纹管"),
      @bridge.value(0),
      @bridge.list([
        @bridge.value(2.12),
        @bridge.value(1.63),
        @bridge.value(-@bridge.number(@bridge.value(1.07))),
      ]),
      @bridge.list([
        @bridge.value(1.71),
        @bridge.value(0.71),
        @bridge.value(2.95),
      ]),
      @bridge.value("真空隔离阀、法兰、波纹管和压力取样口。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Vacuum manifold and valves"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_7040 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_7040, "box")
            let v_cylinder : @bridge.V = @bridge.get(group_7040, "cylinder")
            let v_line : @bridge.V = @bridge.get(group_7040, "line")
            let v_flange : @bridge.V = @bridge.get(group_7040, "flange")
            let v_plate : @bridge.V = @bridge.get(group_7040, "plate")
            for
              item_7083 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(2.29),
                    @bridge.value(0.57),
                    @bridge.value(2.88),
                  ]),
                  @bridge.list([
                    @bridge.value(2.08),
                    @bridge.value(1.42),
                    @bridge.value(2.92),
                  ]),
                  @bridge.list([
                    @bridge.value(1.86),
                    @bridge.value(2.09),
                    @bridge.value(3.18),
                  ]),
                ]),
              ) {
              let group_7093 : @bridge.V = item_7083
              let v_x : @bridge.V = @bridge.get(group_7093, "0")
              let v_start : @bridge.V = @bridge.get(group_7093, "1")
              let v_end : @bridge.V = @bridge.get(group_7093, "2")
              let v_z : @bridge.V = @bridge.value(
                -@bridge.number(@bridge.value(1.16)),
              )
              @bridge.invoke(v_line, [
                @bridge.value("steel"),
                @bridge.value(0.048),
                @bridge.list([v_x, v_start, v_z]),
                @bridge.list([v_x, v_end, v_z]),
                @bridge.list([
                  @bridge.value(
                    @bridge.number(v_x) - @bridge.number(@bridge.value(0.22)),
                  ),
                  v_end,
                  @bridge.value(-@bridge.number(@bridge.value(1.42))),
                ]),
              ])
              |> ignore
              for
                item_7263 in @bridge.entries(
                  @bridge.list([
                    @bridge.add(v_start, @bridge.value(0.08)),
                    @bridge.value(
                      @bridge.number(v_end) -
                      @bridge.number(@bridge.value(0.19)),
                    ),
                  ]),
                ) {
                let v_y : @bridge.V = item_7263
                @bridge.invoke(v_flange, [
                  v_x,
                  v_y,
                  v_z,
                  @bridge.value(0.085),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.invoke(v_box, [
                  @bridge.value("body"),
                  v_x,
                  @bridge.add(v_y, @bridge.value(0.05)),
                  @bridge.add(v_z, @bridge.value(0.08)),
                  @bridge.value(0.132),
                  @bridge.value(0.115),
                  @bridge.value(0.182),
                ])
                |> ignore
                @bridge.invoke(v_cylinder, [
                  @bridge.value("tube"),
                  @bridge.value("brass"),
                  v_x,
                  @bridge.add(v_y, @bridge.value(0.111)),
                  @bridge.add(v_z, @bridge.value(0.16)),
                  @bridge.value(0.03),
                  @bridge.value(0.073),
                ])
                |> ignore
              }
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                let mut first_7465 = true
                while true {
                  if first_7465 {
                    first_7465 = false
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
                        @bridge.compare(v_i, @bridge.value(12), "<"),
                      ),
                    ) {
                    break
                  }
                  @bridge.invoke(v_cylinder, [
                    @bridge.value("tube"),
                    @bridge.value("body"),
                    v_x,
                    @bridge.add(
                      @bridge.add(v_start, @bridge.value(0.21)),
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(@bridge.value(0.027)),
                      ),
                    ),
                    v_z,
                    @bridge.value(0.064),
                    @bridge.value(0.012),
                  ])
                  |> ignore
                }
              }
              @bridge.invoke(v_plate, [
                v_x,
                @bridge.value(
                  @bridge.number(@bridge.add(v_start, v_end)) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(1.26))),
                @bridge.value(0.13),
                @bridge.value(0.154),
                @bridge.value("frame"),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("temperature"),
      @bridge.value("冷却与温控"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(0.47),
        @bridge.value(0.79),
        @bridge.value(-@bridge.number(@bridge.value(0.86))),
      ]),
      @bridge.list([
        @bridge.value(1.81),
        @bridge.value(1.65),
        @bridge.value(4.16),
      ]),
      @bridge.value("后部供回水支路、底部温控接口及软管。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Thermal manifold and plumbing"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_7777 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_7777, "box")
            let v_plate : @bridge.V = @bridge.get(group_7777, "plate")
            let v_line : @bridge.V = @bridge.get(group_7777, "line")
            let v_cylinder : @bridge.V = @bridge.get(group_7777, "cylinder")
            let v_flange : @bridge.V = @bridge.get(group_7777, "flange")
            for
              item_7820 in @bridge.entries(
                @bridge.call(
                  @bridge.list([@bridge.value("water"), @bridge.value("return")]),
                  "entries",
                  [],
                ),
              ) {
              let group_7830 : @bridge.V = item_7820
              let v_i : @bridge.V = @bridge.get(group_7830, "0")
              let v_m : @bridge.V = @bridge.get(group_7830, "1")
              let v_y : @bridge.V = @bridge.add(
                @bridge.value(0.77),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.15)),
                ),
              )
              let v_z : @bridge.V = @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(1.34))),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.061)),
                ),
              )
              @bridge.invoke(v_line, [
                v_m,
                @bridge.value(0.026),
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.58))),
                  v_y,
                  v_z,
                ]),
                @bridge.list([@bridge.value(1.59), v_y, v_z]),
                @bridge.list([
                  @bridge.value(1.8),
                  @bridge.add(
                    @bridge.value(0.69),
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(0.12)),
                    ),
                  ),
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                ]),
              ])
              |> ignore
              for
                item_7987 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.29))),
                    @bridge.value(-@bridge.number(@bridge.value(0.78))),
                    @bridge.value(-@bridge.number(@bridge.value(0.27))),
                    @bridge.value(0.24),
                    @bridge.value(0.75),
                    @bridge.value(1.26),
                  ]),
                ) {
                let v_x : @bridge.V = item_7987
                @bridge.invoke(v_cylinder, [
                  @bridge.value("hex"),
                  @bridge.value("brass"),
                  v_x,
                  v_y,
                  v_z,
                  @bridge.value(0.045),
                  @bridge.value(0.057),
                  @bridge.value("x"),
                ])
                |> ignore
                @bridge.invoke(v_line, [
                  v_m,
                  @bridge.value(0.016),
                  @bridge.list([v_x, v_y, v_z]),
                  @bridge.list([
                    v_x,
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.18)),
                    ),
                    @bridge.add(v_z, @bridge.value(0.12)),
                  ]),
                  @bridge.list([
                    v_x,
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.18)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.29))),
                  ]),
                  @bridge.list([
                    v_x,
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.06)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.22))),
                  ]),
                ])
                |> ignore
                @bridge.invoke(v_flange, [
                  v_x,
                  @bridge.value(
                    @bridge.number(v_y) - @bridge.number(@bridge.value(0.052)),
                  ),
                  @bridge.value(-@bridge.number(@bridge.value(0.216))),
                  @bridge.value(0.036),
                ])
                |> ignore
              }
            }
            for
              item_8231 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1.35))),
                  @bridge.value(-@bridge.number(@bridge.value(0.53))),
                  @bridge.value(0.3),
                  @bridge.value(1.13),
                ]),
              ) {
              let v_x : @bridge.V = item_8231
              @bridge.invoke(v_plate, [
                v_x,
                @bridge.value(0.61),
                @bridge.value(-@bridge.number(@bridge.value(0.15))),
                @bridge.value(0.58),
                @bridge.value(0.22),
              ])
              |> ignore
              @bridge.invoke(v_box, [
                @bridge.value("black"),
                v_x,
                @bridge.value(0.64),
                @bridge.value(-@bridge.number(@bridge.value(0.117))),
                @bridge.value(0.062),
                @bridge.value(0.028),
                @bridge.value(0.013),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("controls"),
      @bridge.value("电源、控制与线缆"),
      @bridge.value(2),
      @bridge.list([
        @bridge.value(1.73),
        @bridge.value(2.61),
        @bridge.value(-@bridge.number(@bridge.value(0.82))),
      ]),
      @bridge.list([
        @bridge.value(1.65),
        @bridge.value(0.84),
        @bridge.value(3.9),
      ]),
      @bridge.value("控制柜、模块插接件及电源与数据线束。"),
      @bridge.value((v_on : @bridge.V) => {
        @bridge.invoke(v_on, [
          v_parent,
          @bridge.value("Control racks and harnesses"),
          @bridge.value((arg_0 : @bridge.V) => {
            let group_8510 : @bridge.V = arg_0
            let v_box : @bridge.V = @bridge.get(group_8510, "box")
            let v_plate : @bridge.V = @bridge.get(group_8510, "plate")
            let v_connectors : @bridge.V = @bridge.get(group_8510, "connectors")
            let v_line : @bridge.V = @bridge.get(group_8510, "line")
            let v_vents : @bridge.V = @bridge.get(group_8510, "vents")
            for
              item_8554 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(0.63),
                    @bridge.value(3.18),
                    @bridge.value(0.6),
                  ]),
                  @bridge.list([
                    @bridge.value(1.25),
                    @bridge.value(3.18),
                    @bridge.value(0.56),
                  ]),
                  @bridge.list([
                    @bridge.value(1.89),
                    @bridge.value(3.15),
                    @bridge.value(0.58),
                  ]),
                  @bridge.list([
                    @bridge.value(2.21),
                    @bridge.value(2.46),
                    @bridge.value(0.43),
                  ]),
                  @bridge.list([
                    @bridge.value(2.23),
                    @bridge.value(1.87),
                    @bridge.value(0.4),
                  ]),
                  @bridge.list([
                    @bridge.value(2.23),
                    @bridge.value(1.29),
                    @bridge.value(0.4),
                  ]),
                ]),
              ) {
              let group_8564 : @bridge.V = item_8554
              let v_x : @bridge.V = @bridge.get(group_8564, "0")
              let v_y : @bridge.V = @bridge.get(group_8564, "1")
              let v_w : @bridge.V = @bridge.get(group_8564, "2")
              @bridge.invoke(v_box, [
                @bridge.value("frame"),
                v_x,
                v_y,
                @bridge.value(-@bridge.number(@bridge.value(0.91))),
                v_w,
                @bridge.value(0.41),
                @bridge.value(0.43),
              ])
              |> ignore
              @bridge.invoke(v_plate, [
                v_x,
                v_y,
                @bridge.value(-@bridge.number(@bridge.value(0.68))),
                @bridge.value(
                  @bridge.number(v_w) * @bridge.number(@bridge.value(0.95)),
                ),
                @bridge.value(0.38),
                @bridge.value("steel"),
              ])
              |> ignore
              for
                item_8766 in @bridge.entries(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.087))),
                    @bridge.value(0.077),
                  ]),
                ) {
                let v_dy : @bridge.V = item_8766
                @bridge.invoke(v_connectors, [
                  @bridge.value(
                    @bridge.number(v_x) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_w) *
                        @bridge.number(@bridge.value(0.32)),
                      ),
                    ),
                  ),
                  @bridge.add(v_y, v_dy),
                  @bridge.value(-@bridge.number(@bridge.value(0.641))),
                  @bridge.value(6),
                  @bridge.value(
                    @bridge.number(v_w) * @bridge.number(@bridge.value(0.125)),
                  ),
                ])
                |> ignore
              }
              @bridge.invoke(v_vents, [
                v_x,
                @bridge.add(v_y, @bridge.value(0.146)),
                @bridge.value(-@bridge.number(@bridge.value(0.642))),
                @bridge.value(
                  @bridge.number(v_w) * @bridge.number(@bridge.value(0.79)),
                ),
                @bridge.value(2),
              ])
              |> ignore
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                let mut first_8883 = true
                while true {
                  if first_8883 {
                    first_8883 = false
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
                  let v_start : @bridge.V = @bridge.list([
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_x) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_w) *
                            @bridge.number(@bridge.value(0.33)),
                          ),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_i) * @bridge.number(v_w),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.2)),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.11)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.62))),
                  ])
                  @bridge.invoke(v_line, [
                    if @bridge.truth(
                        @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                      ) {
                      @bridge.value("power")
                    } else {
                      @bridge.value("data")
                    },
                    @bridge.value(0.014),
                    v_start,
                    @bridge.list([
                      @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                      @bridge.value(
                        @bridge.number(v_y) -
                        @bridge.number(@bridge.value(0.23)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.58))),
                    ]),
                    @bridge.list([
                      @bridge.add(
                        @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                        @bridge.value(0.16),
                      ),
                      @bridge.value(
                        @bridge.number(v_y) -
                        @bridge.number(@bridge.value(0.29)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.84))),
                    ]),
                    @bridge.list([
                      @bridge.add(
                        @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                        @bridge.value(0.19),
                      ),
                      @bridge.value(
                        @bridge.number(v_y) -
                        @bridge.number(@bridge.value(0.29)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(1.51))),
                    ]),
                  ])
                  |> ignore
                }
              }
              @bridge.invoke(v_box, [
                @bridge.value("display"),
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(v_w) * @bridge.number(@bridge.value(0.34)),
                  ),
                ),
                @bridge.add(v_y, @bridge.value(0.136)),
                @bridge.value(-@bridge.number(@bridge.value(0.64))),
                @bridge.value(0.067),
                @bridge.value(0.021),
                @bridge.value(0.014),
              ])
              |> ignore
            }
            for
              item_9178 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(2.21))),
                    @bridge.value(2.02),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.81))),
                    @bridge.value(2.28),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.7))),
                    @bridge.value(0.83),
                  ]),
                  @bridge.list([@bridge.value(1.95), @bridge.value(0.54)]),
                ]),
              ) {
              let group_9188 : @bridge.V = item_9178
              let v_x : @bridge.V = @bridge.get(group_9188, "0")
              let v_y : @bridge.V = @bridge.get(group_9188, "1")
              @bridge.invoke(v_box, [
                @bridge.value("body"),
                v_x,
                v_y,
                @bridge.value(-@bridge.number(@bridge.value(0.76))),
                @bridge.value(0.32),
                @bridge.value(0.25),
                @bridge.value(0.29),
              ])
              |> ignore
              @bridge.invoke(v_plate, [
                v_x,
                v_y,
                @bridge.value(-@bridge.number(@bridge.value(0.6))),
                @bridge.value(0.295),
                @bridge.value(0.218),
                @bridge.value("steel"),
              ])
              |> ignore
              @bridge.invoke(v_connectors, [
                @bridge.value(
                  @bridge.number(v_x) - @bridge.number(@bridge.value(0.105)),
                ),
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(0.022)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.563))),
                @bridge.value(4),
                @bridge.value(0.064),
              ])
              |> ignore
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_9391 = true
              while true {
                if first_9391 {
                  first_9391 = false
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
                let v_at : @bridge.V = @bridge.add(
                  @bridge.value(
                    @bridge.number(v_x) - @bridge.number(@bridge.value(0.085)),
                  ),
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(0.083)),
                  ),
                )
                @bridge.invoke(v_line, [
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(1))),
                    ) {
                    @bridge.value("power")
                  } else {
                    @bridge.value("data")
                  },
                  @bridge.value(0.014),
                  @bridge.list([
                    v_at,
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.054)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.546))),
                  ]),
                  @bridge.list([
                    v_at,
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.15)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.521))),
                  ]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_at) -
                      @bridge.number(@bridge.value(0.058)),
                    ),
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.23)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.64))),
                  ]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_at) -
                      @bridge.number(@bridge.value(0.075)),
                    ),
                    @bridge.value(
                      @bridge.number(v_y) - @bridge.number(@bridge.value(0.25)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.97))),
                  ]),
                ])
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
      }),
    ])
    |> ignore
    return v_assemblies
  })
  @bridge.object([("buildNxeAssemblies", v_build_nxe_assemblies.val)])
}
