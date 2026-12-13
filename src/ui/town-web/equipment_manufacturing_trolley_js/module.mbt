///|
/// src/ui/landmark-studio/web/equipment-manufacturing-trolley.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let runtime = @equipment_support.required(bindings, "workshopTools")
  let v_group = @equipment_support.required(runtime, "group")
  let v_batch_architecture = @equipment_support.required(
    runtime, "batch_architecture",
  )
  let v_animate_agent = @equipment_support.required(runtime, "animate_agent")
  let v_checkpoint_results = @equipment_support.required(
    runtime, "checkpoint_results",
  )
  let v_paint = @equipment_support.required(runtime, "paint")
  let v_box = @equipment_support.required(runtime, "box")
  let v_workbench = @equipment_support.required(runtime, "workbench")
  let v_shadow = @equipment_support.required(runtime, "shadow")
  let v_controller = @equipment_support.required(runtime, "controller")
  let v_make_agent = @equipment_support.required(runtime, "make_agent")
  let v_running_datum = @equipment_support.required(runtime, "running_datum")
  let v_ease = @equipment_support.required(runtime, "ease")
  let v_disc = @equipment_support.required(runtime, "disc")
  let v_make_hall = @equipment_support.required(runtime, "make_hall")
  let v_serial_plate = @equipment_support.required(runtime, "serial_plate")
  let v_first_box : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    let v_box_node : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.value("First FOUP"),
      @bridge.value(19.5),
      @bridge.value(0.934),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.put(
      @bridge.invoke(@bridge.get(bindings, "buildSpectraCarrier"), [
        v_box_node,
        @bridge.value(0.796),
        @bridge.value(0.261),
        @bridge.value(0.091),
        @bridge.value(0.41),
        @bridge.value(0.42),
      ]),
      "name",
      @bridge.value("First FOUP lifting flange"),
    )
    |> ignore
    return v_box_node
  })
  let v__d_u_r_a_t_i_o_n : @bridge.V = @bridge.value(48)
  let v__s_t_a_g_e_s : @bridge.V = @bridge.list([
    @bridge.object([
      ("kind", @bridge.value("assembly")),
      ("name", @bridge.value("轮组与编码器")),
      ("start", @bridge.value(0)),
      ("previewAt", @bridge.value(1.6)),
      ("x", @bridge.value(-@bridge.number(@bridge.value(17)))),
      ("staff", @bridge.value(0)),
      ("chapter", @bridge.value(0)),
      (
        "detail",
        @bridge.value(
          "轮组落入车架，驱动电机与编码器沿轴线就位。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("assembly")),
      ("name", @bridge.value("卷筒与抓具")),
      ("start", @bridge.value(2.1)),
      ("previewAt", @bridge.value(3.5)),
      ("x", @bridge.value(-@bridge.number(@bridge.value(17)))),
      ("staff", @bridge.value(0)),
      ("chapter", @bridge.value(2)),
      (
        "detail",
        @bridge.value(
          "安装同步卷筒和双吊带，再将抓具与控制器接入。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("calibration")),
      ("name", @bridge.value("短轨停车标定")),
      ("start", @bridge.value(9)),
      ("checkAt", @bridge.value(13.4)),
      ("x", @bridge.value(-@bridge.number(@bridge.value(6.5)))),
      ("staff", @bridge.value(1)),
      ("chapter", @bridge.value(1)),
      (
        "detail",
        @bridge.value(
          "用短轨上独立的基准标记核对编码器停车位置。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("test")),
      ("name", @bridge.value("空载轮轨往返")),
      ("start", @bridge.value(13.9)),
      ("checkAt", @bridge.value(15)),
      ("x", @bridge.value(-@bridge.number(@bridge.value(8)))),
      ("staff", @bridge.value(1)),
      ("chapter", @bridge.value(0)),
      (
        "detail",
        @bridge.value(
          "短轨台往返运行后，检查四只走行轮与轨面的接触。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("transport")),
      ("name", @bridge.value("防震运输")),
      ("start", @bridge.value(18)),
      ("previewAt", @bridge.value(23)),
      ("x", @bridge.value(1)),
      ("staff", @bridge.value(2)),
      ("chapter", @bridge.value(0)),
      (
        "detail",
        @bridge.value(
          "整机锁在防震载具上，沿地面运至试验轨道的安装口。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("assembly")),
      ("name", @bridge.value("升轨安装")),
      ("start", @bridge.value(27)),
      ("previewAt", @bridge.value(32.5)),
      ("x", @bridge.value(10)),
      ("staff", @bridge.value(3)),
      ("chapter", @bridge.value(0)),
      (
        "detail",
        @bridge.value(
          "升降台将天车送到安装轨，车轮就位后撤走升降台。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("calibration")),
      ("name", @bridge.value("装载口示教")),
      ("start", @bridge.value(36)),
      ("checkAt", @bridge.value(40.8)),
      ("x", @bridge.value(19.5)),
      ("staff", @bridge.value(4)),
      ("chapter", @bridge.value(2)),
      (
        "detail",
        @bridge.value(
          "用装载口夹具核对抓具下放后的三轴位置。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("test")),
      ("name", @bridge.value("首次接盒")),
      ("start", @bridge.value(41.1)),
      ("previewAt", @bridge.value(43.7)),
      ("checkAt", @bridge.value(41.55)),
      ("x", @bridge.value(19.5)),
      ("staff", @bridge.value(4)),
      ("chapter", @bridge.value(3)),
      (
        "detail",
        @bridge.value(
          "双夹爪触及测试晶圆盒法兰后才允许提升和驶离。",
        ),
      ),
    ]),
    @bridge.object([
      ("kind", @bridge.value("test")),
      ("name", @bridge.value("带载制动与留盒")),
      ("start", @bridge.value(44.2)),
      ("checkAt", @bridge.value(47.8)),
      ("x", @bridge.value(21.45)),
      ("staff", @bridge.value(4)),
      ("chapter", @bridge.value(3)),
      (
        "detail",
        @bridge.value(
          "带盒起步、减速、停车，沿程复查夹爪和法兰，停稳后核对独立的离站标记。",
        ),
      ),
    ]),
  ])
  let v__s_t__r_e_f_e_r_e_n_c_e_s : @bridge.V = @bridge.list([
    @bridge.list([
      @bridge.value("Daifuku · 洁净室试验线实图"),
      @bridge.value(
        "https://www.daifuku.com/ir/assets/FY2026Q1e_presentation.pdf#page=19",
      ),
    ]),
    @bridge.list([
      @bridge.value("Daifuku · 洁净室搬运系统"),
      @bridge.value("https://www.daifuku.com/solution/cleanroom/"),
    ]),
    @bridge.list([
      @bridge.value("Murata · 抓具和装载口示教偏差"),
      @bridge.value("https://patents.google.com/patent/EP4249405B1/en"),
    ]),
    @bridge.list([
      @bridge.value("Murata · 装载口示教夹具侧视图"),
      @bridge.value("https://patents.google.com/patent/JP2015086019A/en"),
    ]),
    @bridge.list([
      @bridge.value("Murata · 带载加减速与移载机构"),
      @bridge.value("https://patents.google.com/patent/US11735454B2/en"),
    ]),
  ])
  let v_assemble_set : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    @bridge.invoke(v_workbench, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(17))),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(3.55),
    ])
    |> ignore
    @bridge.invoke(v_workbench, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(18.5))),
      @bridge.value(-@bridge.number(@bridge.value(5.2))),
      @bridge.value(3.8),
    ])
    |> ignore
    @bridge.invoke(v_controller, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(19.55))),
      @bridge.value(-@bridge.number(@bridge.value(2.8))),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("teal"),
      @bridge.value(-@bridge.number(@bridge.value(19.3))),
      @bridge.value(1.66),
      @bridge.value(-@bridge.number(@bridge.value(6.25))),
      @bridge.value(3.64),
      @bridge.value(1.75),
      @bridge.value(0.15),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_7551 = true
      while true {
        if first_7551 {
          first_7551 = false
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
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("bench"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(20.67))),
            @bridge.value(
              @bridge.number(@bridge.value(0.65)) * @bridge.number(v_i),
            ),
          ),
          @bridge.value(1.18),
          @bridge.value(-@bridge.number(@bridge.value(6.1))),
          @bridge.value(0.45),
          @bridge.value(0.16),
          @bridge.value(0.31),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(20.67))),
            @bridge.value(
              @bridge.number(@bridge.value(0.65)) * @bridge.number(v_i),
            ),
          ),
          @bridge.add(
            @bridge.value(1.6),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(6.07))),
          @bridge.value(0.09),
          @bridge.value(0.43),
          @bridge.value(0.058),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("amber"),
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(20.67))),
            @bridge.value(
              @bridge.number(@bridge.value(0.65)) * @bridge.number(v_i),
            ),
          ),
          @bridge.add(
            @bridge.value(1.8),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(6.07))),
          @bridge.value(0.13),
          @bridge.value(0.11),
          @bridge.value(0.07),
        ])
        |> ignore
      }
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_7780 = true
      while true {
        if first_7780 {
          first_7780 = false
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
          v_parent,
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
            @bridge.value("crate")
          } else {
            @bridge.value("teal")
          },
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(20))),
            @bridge.value(
              @bridge.number(@bridge.value(0.64)) * @bridge.number(v_i),
            ),
          ),
          @bridge.value(0.87),
          @bridge.value(-@bridge.number(@bridge.value(5.13))),
          @bridge.value(0.54),
          @bridge.value(0.24),
          @bridge.value(0.6),
        ])
        |> ignore
      }
    }
    for
      item_7883 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(15.6))),
          @bridge.value(-@bridge.number(@bridge.value(14.8))),
          @bridge.value(-@bridge.number(@bridge.value(14))),
          @bridge.value(-@bridge.number(@bridge.value(13.2))),
          @bridge.value(-@bridge.number(@bridge.value(12.4))),
          @bridge.value(-@bridge.number(@bridge.value(11.6))),
          @bridge.value(-@bridge.number(@bridge.value(10.8))),
          @bridge.value(-@bridge.number(@bridge.value(10))),
        ]),
      ) {
      let v_x : @bridge.V = item_7883
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("bench"),
        v_x,
        @bridge.value(0.71),
        @bridge.value(-@bridge.number(@bridge.value(2))),
        @bridge.value(0.06),
        @bridge.value(0.07),
        @bridge.value(0.68),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("rail"),
      @bridge.value(-@bridge.number(@bridge.value(12.9))),
      @bridge.value(0.6),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(5.8),
      @bridge.value(0.12),
      @bridge.value(0.76),
    ])
    |> ignore
    for
      item_8046 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(15.4))),
          @bridge.value(-@bridge.number(@bridge.value(13.1))),
          @bridge.value(-@bridge.number(@bridge.value(10.5))),
        ]),
      ) {
      let v_x : @bridge.V = item_8046
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("rail"),
        v_x,
        @bridge.value(0.29),
        @bridge.value(-@bridge.number(@bridge.value(2))),
        @bridge.value(0.12),
        @bridge.value(0.59),
        @bridge.value(0.67),
      ])
      |> ignore
    }
    @bridge.missing
  })
  let v_shipping_set : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    let v_x : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(0.25)))
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("aisle"),
      v_x,
      @bridge.value(0.027),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(10.7),
      @bridge.value(0.022),
      @bridge.value(3.4),
    ])
    |> ignore
    for
      item_8777 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_8777
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("stripe"),
        v_x,
        @bridge.value(0.04),
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(2))),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.58)),
          ),
        ),
        @bridge.value(10.75),
        @bridge.value(0.02),
        @bridge.value(0.07),
      ])
      |> ignore
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_8871 = true
      while true {
        if first_8871 {
          first_8871 = false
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
        let v_px : @bridge.V = @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(2.4))),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(1.08)),
          ),
        )
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("crate"),
          v_px,
          @bridge.value(0.33),
          @bridge.value(-@bridge.number(@bridge.value(5.92))),
          @bridge.value(0.92),
          @bridge.value(0.58),
          @bridge.value(0.81),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("foam"),
          v_px,
          @bridge.value(0.62),
          @bridge.value(-@bridge.number(@bridge.value(5.92))),
          @bridge.value(0.97),
          @bridge.value(0.07),
          @bridge.value(0.86),
        ])
        |> ignore
        for
          item_9024 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.37))),
              @bridge.value(0.37),
            ]),
          ) {
          let v_dx : @bridge.V = item_9024
          @bridge.invoke(v_box, [
            v_parent,
            @bridge.value("shell"),
            @bridge.add(v_px, v_dx),
            @bridge.value(0.31),
            @bridge.value(-@bridge.number(@bridge.value(5.48))),
            @bridge.value(0.07),
            @bridge.value(0.47),
            @bridge.value(0.03),
          ])
          |> ignore
        }
      }
    }
    @bridge.invoke(v_controller, [
      v_parent,
      @bridge.value(0.8),
      @bridge.value(-@bridge.number(@bridge.value(5.48))),
    ])
    |> ignore
    @bridge.missing
  })
  let v_receiving_set : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("bench"),
      @bridge.value(19.5),
      @bridge.value(0.28),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(0.98),
      @bridge.value(0.56),
      @bridge.value(1.05),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(19.5),
      @bridge.value(0.55),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(1.22),
      @bridge.value(0.09),
      @bridge.value(1.16),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("navy"),
      @bridge.value(19.5),
      @bridge.value(0.27),
      @bridge.value(-@bridge.number(@bridge.value(1.46))),
      @bridge.value(0.72),
      @bridge.value(0.28),
      @bridge.value(0.045),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("glass"),
      @bridge.value(19.5),
      @bridge.value(0.34),
      @bridge.value(-@bridge.number(@bridge.value(1.427))),
      @bridge.value(0.57),
      @bridge.value(0.11),
      @bridge.value(0.028),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("shell"),
      @bridge.value(19.5),
      @bridge.value(0.61),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(0.88),
      @bridge.value(0.07),
      @bridge.value(0.82),
    ])
    |> ignore
    @bridge.invoke(v_shadow, [
      v_parent,
      @bridge.value(19.5),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(1.55),
      @bridge.value(1.7),
    ])
    |> ignore
    for
      item_9953 in @bridge.entries(
        @bridge.list([@bridge.value(20.7), @bridge.value(22.7)]),
      ) {
      let v_x : @bridge.V = item_9953
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("steel"),
        v_x,
        @bridge.value(1.18),
        @bridge.value(-@bridge.number(@bridge.value(5.35))),
        @bridge.value(0.12),
        @bridge.value(2.36),
        @bridge.value(0.18),
      ])
      |> ignore
    }
    for
      item_10041 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.28),
          @bridge.value(1.13),
          @bridge.value(1.95),
        ]),
      ) {
      let v_level : @bridge.V = item_10041
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("bench"),
        @bridge.value(21.7),
        v_level,
        @bridge.value(-@bridge.number(@bridge.value(5.35))),
        @bridge.value(2.18),
        @bridge.value(0.12),
        @bridge.value(0.93),
      ])
      |> ignore
      for
        item_10139 in @bridge.entries(
          @bridge.list([@bridge.value(21.15), @bridge.value(22.25)]),
        ) {
        let v_x : @bridge.V = item_10139
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("teal"),
          v_x,
          @bridge.add(v_level, @bridge.value(0.29)),
          @bridge.value(-@bridge.number(@bridge.value(5.35))),
          @bridge.value(0.66),
          @bridge.value(0.46),
          @bridge.value(0.62),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_controller, [
      v_parent,
      @bridge.value(17.8),
      @bridge.value(-@bridge.number(@bridge.value(3.6))),
    ])
    |> ignore
    @bridge.missing
  })
  let v_tread_height : @bridge.V = @bridge.value(
    @bridge.number(@bridge.add(v_running_datum, @bridge.value(0.38))) -
    @bridge.number(@bridge.value(0.118)),
  )
  let v_trial_rail : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_midpoint : @bridge.V = @bridge.value(
      @bridge.number(@bridge.add(v_from, v_to)) /
      @bridge.number(@bridge.value(2)),
    )
    let v_span : @bridge.V = @bridge.value(
      @bridge.number(v_to) - @bridge.number(v_from),
    )
    for
      item_6713 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_6713
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("rail"),
        v_midpoint,
        @bridge.value(
          @bridge.number(v_tread_height) - @bridge.number(@bridge.value(0.121)),
        ),
        @bridge.add(
          v_z,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.45)),
          ),
        ),
        v_span,
        @bridge.value(0.19),
        @bridge.value(0.17),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("steel"),
        v_midpoint,
        @bridge.value(
          @bridge.number(v_tread_height) - @bridge.number(@bridge.value(0.0325)),
        ),
        @bridge.add(
          v_z,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.45)),
          ),
        ),
        v_span,
        @bridge.value(0.065),
        @bridge.value(0.13),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("amber"),
        v_midpoint,
        @bridge.value(
          @bridge.number(v_tread_height) - @bridge.number(@bridge.value(0.105)),
        ),
        @bridge.add(
          v_z,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.546)),
          ),
        ),
        v_span,
        @bridge.value(0.075),
        @bridge.value(0.026),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("copper"),
        v_midpoint,
        @bridge.value(3.145),
        @bridge.add(
          v_z,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.383)),
          ),
        ),
        v_span,
        @bridge.value(0.097),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    {
      let mut v_x : @bridge.V = @bridge.add(v_from, @bridge.value(0.24))
      let mut first_7045 = true
      while true {
        if first_7045 {
          first_7045 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(1.55))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(@bridge.value(@bridge.compare(v_x, v_to, "<"))) {
          break
        }
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("steel"),
          v_x,
          @bridge.value(3.45),
          v_z,
          @bridge.value(0.17),
          @bridge.value(0.11),
          @bridge.value(1.22),
        ])
        |> ignore
      }
    }
    for
      item_7124 in @bridge.entries(
        @bridge.list([
          @bridge.add(v_from, @bridge.value(0.2)),
          @bridge.value(
            @bridge.number(v_to) - @bridge.number(@bridge.value(0.24)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_7124
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("steel"),
        v_x,
        @bridge.value(1.75),
        @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.96))),
        @bridge.value(0.23),
        @bridge.value(3.5),
        @bridge.value(0.24),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("steel"),
        v_x,
        @bridge.value(3.47),
        @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.29))),
        @bridge.value(0.21),
        @bridge.value(0.16),
        @bridge.value(1.47),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("dark"),
        v_x,
        @bridge.value(0.1),
        @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.96))),
        @bridge.value(0.52),
        @bridge.value(0.2),
        @bridge.value(0.49),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("orange"),
        v_x,
        @bridge.value(3.24),
        v_z,
        @bridge.value(0.14),
        @bridge.value(0.23),
        @bridge.value(1.09),
      ])
      |> ignore
    }
    @bridge.missing
  })
  let v_test_set : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    @bridge.invoke(v_trial_rail, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(11.1))),
      @bridge.value(-@bridge.number(@bridge.value(3.5))),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    |> ignore
    for
      item_8193 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.66))),
          @bridge.value(-@bridge.number(@bridge.value(1.34))),
        ]),
      ) {
      let v_z : @bridge.V = item_8193
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("bench"),
        @bridge.value(-@bridge.number(@bridge.value(10))),
        @bridge.value(1.5),
        v_z,
        @bridge.value(0.14),
        @bridge.value(3),
        @bridge.value(0.14),
      ])
      |> ignore
    }
    @bridge.invoke(v_controller, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(8.1))),
      @bridge.value(-@bridge.number(@bridge.value(4.5))),
    ])
    |> ignore
    @bridge.invoke(v_workbench, [
      v_parent,
      @bridge.value(-@bridge.number(@bridge.value(7.5))),
      @bridge.value(-@bridge.number(@bridge.value(5.7))),
      @bridge.value(2.7),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("dark"),
      @bridge.value(-@bridge.number(@bridge.value(7.15))),
      @bridge.value(1.12),
      @bridge.value(-@bridge.number(@bridge.value(5.7))),
      @bridge.value(0.75),
      @bridge.value(0.5),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("glass"),
      @bridge.value(-@bridge.number(@bridge.value(7.15))),
      @bridge.value(1.15),
      @bridge.value(-@bridge.number(@bridge.value(5.646))),
      @bridge.value(0.64),
      @bridge.value(0.31),
      @bridge.value(0.025),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("bench"),
      @bridge.value(-@bridge.number(@bridge.value(6.52))),
      @bridge.value(0.92),
      @bridge.value(-@bridge.number(@bridge.value(5.72))),
      @bridge.value(0.35),
      @bridge.value(0.19),
      @bridge.value(0.31),
    ])
    |> ignore
    for
      item_8490 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(9.7))),
          @bridge.value(-@bridge.number(@bridge.value(5.1))),
        ]),
      ) {
      let v_x : @bridge.V = item_8490
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("amber"),
        v_x,
        @bridge.value(0.76),
        @bridge.value(-@bridge.number(@bridge.value(3.35))),
        @bridge.value(0.12),
        @bridge.value(1.52),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("rubber"),
        v_x,
        @bridge.value(0.17),
        @bridge.value(-@bridge.number(@bridge.value(3.35))),
        @bridge.value(0.16),
        @bridge.value(0.18),
        @bridge.value(0.17),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(7.4))),
      @bridge.value(1.38),
      @bridge.value(-@bridge.number(@bridge.value(3.35))),
      @bridge.value(4.7),
      @bridge.value(0.075),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.missing
  })
  let v_installation_set : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    @bridge.invoke(v_trial_rail, [
      v_parent,
      @bridge.value(8.85),
      @bridge.value(23.7),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    |> ignore
    for
      item_9212 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.62))),
          @bridge.value(0.62),
        ]),
      ) {
      let v_dz : @bridge.V = item_9212
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("bench"),
        @bridge.value(10),
        @bridge.value(1.65),
        @bridge.add(@bridge.value(-@bridge.number(@bridge.value(2))), v_dz),
        @bridge.value(0.19),
        @bridge.value(3.32),
        @bridge.value(0.22),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("steel"),
        @bridge.value(10.17),
        @bridge.value(1.63),
        @bridge.add(@bridge.value(-@bridge.number(@bridge.value(2))), v_dz),
        @bridge.value(0.09),
        @bridge.value(3.25),
        @bridge.value(0.11),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("dark"),
      @bridge.value(10),
      @bridge.value(3.68),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(0.46),
      @bridge.value(0.3),
      @bridge.value(1.7),
    ])
    |> ignore
    for
      item_9400 in @bridge.entries(
        @bridge.list([
          @bridge.value(8),
          @bridge.value(8.28),
          @bridge.value(8.56),
          @bridge.value(8.84),
        ]),
      ) {
      let v_x : @bridge.V = item_9400
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("amber"),
        v_x,
        @bridge.value(0.035),
        @bridge.value(-@bridge.number(@bridge.value(0.8))),
        @bridge.value(0.14),
        @bridge.value(0.02),
        @bridge.value(0.44),
      ])
      |> ignore
    }
    @bridge.invoke(v_controller, [
      v_parent,
      @bridge.value(11.65),
      @bridge.value(-@bridge.number(@bridge.value(4.28))),
    ])
    |> ignore
    @bridge.invoke(v_workbench, [
      v_parent,
      @bridge.value(13.1),
      @bridge.value(-@bridge.number(@bridge.value(5.15))),
      @bridge.value(2.55),
    ])
    |> ignore
    for
      item_9555 in @bridge.entries(
        @bridge.list([
          @bridge.value(12.4),
          @bridge.value(13),
          @bridge.value(13.6),
        ]),
      ) {
      let v_x : @bridge.V = item_9555
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("orange"),
        v_x,
        @bridge.value(0.89),
        @bridge.value(-@bridge.number(@bridge.value(5.12))),
        @bridge.value(0.33),
        @bridge.value(0.17),
        @bridge.value(0.51),
      ])
      |> ignore
    }
    @bridge.missing
  })
  let v_track : @bridge.V = @bridge.value((
    v_time : @bridge.V,
    v_keys : @bridge.V,
  ) => {
    let mut v_last : @bridge.V = @bridge.get(
      v_keys,
      @bridge.text(@bridge.value(0)),
    )
    {
      let mut v_index : @bridge.V = @bridge.value(1)
      let mut first_14296 = true
      while true {
        if first_14296 {
          first_14296 = false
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
              @bridge.compare(v_index, @bridge.get(v_keys, "length"), "<"),
            ),
          ) {
          break
        }
        let v_next : @bridge.V = @bridge.get(v_keys, @bridge.text(v_index))
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_time,
                @bridge.get(v_next, @bridge.text(@bridge.value(0))),
                "<=",
              ),
            ),
          ) {
          return @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.get(v_last, @bridge.text(@bridge.value(1))),
              @bridge.get(v_next, @bridge.text(@bridge.value(1))),
              @bridge.invoke(v_ease, [
                v_time,
                @bridge.get(v_last, @bridge.text(@bridge.value(0))),
                @bridge.get(v_next, @bridge.text(@bridge.value(0))),
              ]),
            ],
          )
        }
        ({
          v_last = v_next
          v_last
        })
        |> ignore
      }
    }
    return @bridge.get(v_last, @bridge.text(@bridge.value(1)))
  })
  let v_travel : @bridge.V = @bridge.list([
    @bridge.list([
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(17))),
    ]),
    @bridge.list([
      @bridge.value(5.4),
      @bridge.value(-@bridge.number(@bridge.value(17))),
    ]),
    @bridge.list([
      @bridge.value(9),
      @bridge.value(-@bridge.number(@bridge.value(10))),
    ]),
    @bridge.list([
      @bridge.value(10.7),
      @bridge.value(-@bridge.number(@bridge.value(10))),
    ]),
    @bridge.list([
      @bridge.value(13.4),
      @bridge.value(-@bridge.number(@bridge.value(6.5))),
    ]),
    @bridge.list([
      @bridge.value(15),
      @bridge.value(-@bridge.number(@bridge.value(8))),
    ]),
    @bridge.list([
      @bridge.value(16.6),
      @bridge.value(-@bridge.number(@bridge.value(4.7))),
    ]),
    @bridge.list([
      @bridge.value(18),
      @bridge.value(-@bridge.number(@bridge.value(4.7))),
    ]),
    @bridge.list([@bridge.value(27), @bridge.value(8)]),
    @bridge.list([@bridge.value(28), @bridge.value(8)]),
    @bridge.list([@bridge.value(29.7), @bridge.value(10)]),
    @bridge.list([@bridge.value(32.5), @bridge.value(10)]),
    @bridge.list([@bridge.value(36), @bridge.value(15.7)]),
    @bridge.list([@bridge.value(38.4), @bridge.value(19.5)]),
    @bridge.list([@bridge.value(43.7), @bridge.value(19.5)]),
    @bridge.list([@bridge.value(47.2), @bridge.value(22.45)]),
  ])
  let v_height : @bridge.V = @bridge.list([
    @bridge.list([@bridge.value(0), @bridge.value(1.02)]),
    @bridge.list([@bridge.value(9), @bridge.value(1.02)]),
    @bridge.list([@bridge.value(10.7), v_running_datum]),
    @bridge.list([@bridge.value(16.6), v_running_datum]),
    @bridge.list([@bridge.value(18), @bridge.value(1.09)]),
    @bridge.list([@bridge.value(30), @bridge.value(1.09)]),
    @bridge.list([@bridge.value(32.5), v_running_datum]),
  ])
  let v_fasteners : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    for
      item_10299 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0.34),
        ]),
      ) {
      let v_dx : @bridge.V = item_10299
      for
        item_10334 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.23))),
            @bridge.value(0.23),
          ]),
        ) {
        let v_dz : @bridge.V = item_10334
        @bridge.invoke(v_disc, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(v_x, v_dx),
          v_y,
          @bridge.add(v_z, v_dz),
          @bridge.value(0.095),
          @bridge.value(0.055),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  let v_make_trolley : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    let v_body : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.get(bindings, "SERIAL"),
      @bridge.value(-@bridge.number(@bridge.value(17))),
      @bridge.value(0.98),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.put(
      @bridge.get(v_body, "userData"),
      "serial",
      @bridge.get(bindings, "SERIAL"),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "hoistFloor"), [
      v_body,
      @bridge.value(0),
      @bridge.value(1.42),
      @bridge.value(0.19),
      @bridge.value(0.8),
      @bridge.call(
        @bridge.get(@bridge.get(v_paint, "dark"), "color"),
        "getHex",
        [],
      ),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "hoistFloor"), [
      v_body,
      @bridge.value(-@bridge.number(@bridge.value(0.17))),
      @bridge.value(1.3),
      @bridge.value(0.1),
      @bridge.value(0.74),
      @bridge.call(
        @bridge.get(@bridge.get(v_paint, "bench"), "color"),
        "getHex",
        [],
      ),
    ])
    |> ignore
    let v_mechanics : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "buildTrolleyMechanics"),
      [v_body],
    )
    let v_control : @bridge.V = @bridge.invoke(v_group, [
      v_body,
      @bridge.value("Control assembly"),
    ])
    @bridge.invoke(v_box, [
      v_control,
      @bridge.value("navy"),
      @bridge.value(0.43),
      @bridge.value(0.15),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0.23),
      @bridge.value(0.2),
      @bridge.value(0.21),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_control,
      @bridge.value("amber"),
      @bridge.value(0.43),
      @bridge.value(0.29),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0.073),
      @bridge.value(0.045),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_fasteners, [
      v_control,
      @bridge.value(0.38),
      @bridge.value(0.317),
      @bridge.value(0),
    ])
    |> ignore
    let v_housing : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "buildTrolleyCover"),
      [v_body],
    )
    @bridge.invoke(v_serial_plate, [v_housing, @bridge.get(bindings, "SERIAL")])
    |> ignore
    let v_lamp : @bridge.V = @bridge.invoke(v_disc, [
      v_housing,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(0.56))),
      @bridge.value(0.32),
      @bridge.value(0.26),
      @bridge.value(0.1),
      @bridge.value(0.12),
    ])
    return @bridge.object([
      ("body", v_body),
      ("mechanics", v_mechanics),
      ("control", v_control),
      ("housing", v_housing),
      ("lamp", v_lamp),
    ])
  })
  let v_cart : @bridge.V = @bridge.value((v_parent : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.value("Shock-isolated cart"),
      @bridge.value(-@bridge.number(@bridge.value(4.7))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    let v_wheels : @bridge.V = @bridge.list([])
    @bridge.invoke(v_box, [
      v_node,
      @bridge.value("teal"),
      @bridge.value(0),
      @bridge.value(0.46),
      @bridge.value(0),
      @bridge.value(2.45),
      @bridge.value(0.22),
      @bridge.value(1.38),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_node,
      @bridge.value("foam"),
      @bridge.value(0),
      @bridge.value(0.61),
      @bridge.value(0),
      @bridge.value(2.32),
      @bridge.value(0.12),
      @bridge.value(1.24),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_node,
      @bridge.value("bench"),
      @bridge.value(0),
      @bridge.value(0.77),
      @bridge.value(0),
      @bridge.value(1.55),
      @bridge.value(0.13),
      @bridge.value(0.81),
    ])
    |> ignore
    for
      item_12040 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.87))),
          @bridge.value(0.87),
        ]),
      ) {
      let v_x : @bridge.V = item_12040
      for
        item_12074 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.61))),
            @bridge.value(0.61),
          ]),
        ) {
        let v_z : @bridge.V = item_12074
        let v_wheel : @bridge.V = @bridge.invoke(v_disc, [
          v_node,
          @bridge.value("rubber"),
          v_x,
          @bridge.value(0.23),
          v_z,
          @bridge.value(0.39),
          @bridge.value(0.16),
        ])
        @bridge.put(
          @bridge.get(v_wheel, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.call(v_wheels, "push", [v_wheel]) |> ignore
      }
    }
    for
      item_12231 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
          @bridge.value(0),
          @bridge.value(0.86),
        ]),
      ) {
      let v_offset : @bridge.V = item_12231
      @bridge.invoke(v_box, [
        v_node,
        @bridge.value("amber"),
        v_offset,
        @bridge.value(0.52),
        @bridge.value(0.72),
        @bridge.value(0.16),
        @bridge.value(0.083),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    return @bridge.object([("node", v_node), ("wheels", v_wheels)])
  })
  let v_extension : @bridge.V = @bridge.list([
    @bridge.list([
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
    ]),
    @bridge.list([
      @bridge.value(38.55),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
    ]),
    @bridge.list([
      @bridge.value(40.8),
      @bridge.value(-@bridge.number(@bridge.value(1.515))),
    ]),
    @bridge.list([
      @bridge.value(41.55),
      @bridge.value(-@bridge.number(@bridge.value(1.515))),
    ]),
    @bridge.list([
      @bridge.value(43.45),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
    ]),
  ])
  let v_build_workshop : @bridge.V = @bridge.value((v_scene : @bridge.V) => {
    let v_vehicle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_foup : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_lift : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lift : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_beacon : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_teaching_jig : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_actors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mechanics : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_control : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_housing : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lamp : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_settle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_checks : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_animate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_settle.val = @bridge.value((v_t : @bridge.V, v_active : @bridge.V) => {
      @bridge.put(
        @bridge.get(v_body.val, "position"),
        "x",
        @bridge.invoke(v_track, [v_t, v_travel]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_body.val, "position"),
        "y",
        @bridge.invoke(v_track, [v_t, v_height]),
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_mechanics.val, "drive"), "position"),
        "set",
        [
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.75)))) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_ease, [
                    v_t,
                    @bridge.value(0.25),
                    @bridge.value(1.45),
                  ]),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.73)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_ease, [
                    v_t,
                    @bridge.value(0.75),
                    @bridge.value(2.1),
                  ]),
                ),
              ),
            ),
          ),
          @bridge.value(0),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_mechanics.val, "motor"), "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(0.51)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(1.15),
                  @bridge.value(2.65),
                ]),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_mechanics.val, "hoist"), "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(0.48)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(2.2),
                  @bridge.value(3.6),
                ]),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_control.val, "position"), "set", [
        @bridge.value(
          @bridge.number(@bridge.value(0.63)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(1.9),
                  @bridge.value(3.2),
                ]),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.53)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(2.15),
                  @bridge.value(3.4),
                ]),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.28)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(2.1),
                  @bridge.value(3.5),
                ]),
              ),
            ),
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_housing.val, "position"), "set", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(0.99)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(3.3),
                  @bridge.value(5.3),
                ]),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.66)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.invoke(v_ease, [
                  v_t,
                  @bridge.value(3.65),
                  @bridge.value(5.4),
                ]),
              ),
            ),
          ),
        ),
      ])
      |> ignore
      let v_test_distance : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_track, [
            @bridge.call(
              @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
              "clamp",
              [v_t, @bridge.value(10.7), @bridge.value(18)],
            ),
            v_travel,
          ]),
        ) -
        @bridge.number(@bridge.invoke(v_track, [@bridge.value(10.7), v_travel])),
      )
      let v_rail_distance : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_track, [
            @bridge.call(@bridge.global("Math"), "max", [
              v_t,
              @bridge.value(32.5),
            ]),
            v_travel,
          ]),
        ) -
        @bridge.number(@bridge.invoke(v_track, [@bridge.value(32.5), v_travel])),
      )
      let v_taught : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_active, @bridge.value(6), ">")),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.call(@bridge.get(v_checks.val, "prior"), "get", [
              @bridge.value("装载口示教"),
            ]),
            "adjustment",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
      let v_correction : @bridge.V = @bridge.value(
        @bridge.number(v_taught) *
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.invoke(v_ease, [
                v_t,
                @bridge.value(41.1),
                @bridge.value(41.55),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_ease, [
                v_t,
                @bridge.value(41.55),
                @bridge.value(43.45),
              ]),
            ),
          ),
        ),
      )
      @bridge.invoke(@bridge.get(bindings, "setTrolleyMotion"), [
        v_mechanics.val,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(@bridge.add(v_test_distance, v_rail_distance)),
            ),
          ) /
          @bridge.number(@bridge.value(0.118)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(@bridge.invoke(v_track, [v_t, v_extension])),
            ),
          ) -
          @bridge.number(v_correction),
        ),
        @bridge.invoke(v_ease, [v_t, @bridge.value(40.8), @bridge.value(41.55)]),
      ])
      |> ignore
      @bridge.put(
        v_lamp.val,
        "material",
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(16.6), ">=")),
          ) {
          @bridge.get(v_paint, "green")
        } else {
          @bridge.get(v_paint, "amber")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_vehicle.val, "node"), "position"),
        "x",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.value(-@bridge.number(@bridge.value(4.7))),
            @bridge.value(8),
            @bridge.invoke(v_ease, [v_t, @bridge.value(18), @bridge.value(27)]),
          ],
        ),
      )
      |> ignore
      for item_19953 in @bridge.entries(@bridge.get(v_vehicle.val, "wheels")) {
        let v_wheel : @bridge.V = item_19953
        @bridge.put(
          @bridge.get(v_wheel, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(@bridge.get(v_vehicle.val, "node"), "position"),
                "x",
              ),
            ) *
            @bridge.number(@bridge.value(5.12)),
          ),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.get(v_test_lift.val, "position"),
        "y",
        @bridge.invoke(v_track, [
          v_t,
          @bridge.list([
            @bridge.list([@bridge.value(0), @bridge.value(0.7)]),
            @bridge.list([@bridge.value(9), @bridge.value(0.7)]),
            @bridge.list([@bridge.value(10.7), @bridge.value(2.51)]),
            @bridge.list([@bridge.value(12.6), @bridge.value(2.51)]),
            @bridge.list([@bridge.value(13.8), @bridge.value(0.7)]),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_lift.val, "position"),
        "y",
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(30), "<")),
          ) {
          @bridge.value(0.71)
        } else if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(32.5), "<")),
          ) {
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(v_body.val, "position"), "y"),
            ) -
            @bridge.number(@bridge.value(0.35)),
          )
        } else {
          @bridge.value(2.49)
        },
      )
      |> ignore
      @bridge.put(
        v_teaching_jig.val,
        "visible",
        @bridge.value(@bridge.equal(v_active, @bridge.value(6))),
      )
      |> ignore
      @bridge.put(
        v_foup.val,
        "visible",
        @bridge.value(!@bridge.equal(v_active, @bridge.value(6))),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_t, @bridge.value(41.55), ">=")),
        ) {
        @bridge.put(
          @bridge.get(v_foup.val, "position"),
          "x",
          @bridge.get(@bridge.get(v_body.val, "position"), "x"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_foup.val, "position"),
          "y",
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.get(@bridge.get(v_body.val, "position"), "y"),
                @bridge.get(
                  @bridge.get(@bridge.get(v_mechanics.val, "hook"), "position"),
                  "y",
                ),
              ),
            ) -
            @bridge.number(@bridge.value(0.4)),
          ),
        )
        |> ignore
      } else {
        @bridge.call(@bridge.get(v_foup.val, "position"), "set", [
          @bridge.value(19.5),
          @bridge.value(0.934),
          @bridge.value(-@bridge.number(@bridge.value(2))),
        ])
        |> ignore
      }
      for item_20422 in @bridge.entries(v_actors.val) {
        let v_actor : @bridge.V = item_20422
        @bridge.invoke(v_animate_agent, [
          v_actor,
          v_t,
          @bridge.get(
            @bridge.get(v_stages.val, @bridge.text(v_active)),
            "staff",
          ),
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_stages.val, @bridge.text(v_active)),
                "kind",
              ),
              @bridge.value("transport"),
            ),
          ),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_animate.val = @bridge.value((v_time : @bridge.V) => {
      let v_reading : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_requested : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "clamp",
        [v_time, @bridge.value(0), v__d_u_r_a_t_i_o_n],
      )
      let v_failure : @bridge.V = @bridge.call(v_checks.val, "evaluate", [
        v_requested,
      ])
      let v_blocked : @bridge.V = @bridge.value(
        @bridge.compare(v_failure, @bridge.value(0), ">="),
      )
      let v_t : @bridge.V = if @bridge.truth(v_blocked) {
        @bridge.get(
          @bridge.get(v_stages.val, @bridge.text(v_failure)),
          "checkAt",
        )
      } else {
        v_requested
      }
      let v_stage : @bridge.V = if @bridge.truth(v_blocked) {
        v_failure
      } else {
        @bridge.call(v_stages.val, "findLastIndex", [
          @bridge.value((v_step : @bridge.V) => {
            @bridge.value(
              @bridge.compare(v_t, @bridge.get(v_step, "start"), ">="),
            )
          }),
        ])
      }
      @bridge.invoke(v_settle.val, [v_t, v_stage]) |> ignore
      v_reading.val = @bridge.call(v_checks.val, "reading", [v_stage])
      @bridge.put(
        v_beacon.val,
        "material",
        if @bridge.truth(v_reading.val) {
          if @bridge.truth(@bridge.get(v_reading.val, "passed")) {
            @bridge.get(v_paint, "green")
          } else {
            @bridge.get(v_paint, "red")
          }
        } else {
          @bridge.get(v_paint, "amber")
        },
      )
      |> ignore
      let v_complete : @bridge.V = @bridge.value(
        @bridge.compare(v_t, v__d_u_r_a_t_i_o_n, ">="),
      )
      return @bridge.object([
        ("stage", v_stage),
        ("time", v_t),
        ("blocked", v_blocked),
        ("reading", v_reading.val),
        (
          "completed",
          if @bridge.truth(v_complete) {
            @bridge.get(v_stages.val, "length")
          } else {
            v_stage
          },
        ),
        (
          "loaded",
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_t, @bridge.value(41.55), ">=")),
            () => @bridge.value(!@bridge.truth(v_blocked)),
          ),
        ),
        (
          "status",
          if @bridge.truth(v_blocked) {
            @bridge.value("未通过 · 天车留在工位")
          } else {
            @bridge.missing
          },
        ),
      ])
    })
    let v_stage_root : @bridge.V = @bridge.invoke(v_group, [
      v_scene,
      @bridge.value("ST-01 manufacturing workshop"),
    ])
    let v_architecture : @bridge.V = @bridge.invoke(v_group, [
      v_stage_root,
      @bridge.value("Architecture source"),
    ])
    @bridge.invoke(v_make_hall, [v_architecture]) |> ignore
    @bridge.invoke(v_assemble_set, [v_architecture]) |> ignore
    @bridge.invoke(v_test_set, [v_architecture]) |> ignore
    @bridge.invoke(v_shipping_set, [v_architecture]) |> ignore
    @bridge.invoke(v_installation_set, [v_architecture]) |> ignore
    @bridge.invoke(v_receiving_set, [v_architecture]) |> ignore
    @bridge.invoke(v_batch_architecture, [v_architecture, v_stage_root])
    |> ignore
    @bridge.call(v_architecture, "removeFromParent", []) |> ignore
    let v_moving : @bridge.V = @bridge.invoke(v_group, [
      v_stage_root,
      @bridge.value("Workshop activity"),
    ])
    let v_trolley : @bridge.V = @bridge.invoke(v_make_trolley, [v_moving])
    v_vehicle.val = @bridge.invoke(v_cart, [v_moving])
    v_foup.val = @bridge.invoke(v_first_box, [v_moving])
    v_test_lift.val = @bridge.invoke(v_group, [
      v_moving,
      @bridge.value("Test lift"),
      @bridge.value(-@bridge.number(@bridge.value(10))),
      @bridge.value(0.7),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.invoke(v_box, [
      v_test_lift.val,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.54),
      @bridge.value(0.13),
      @bridge.value(1.05),
    ])
    |> ignore
    v_lift.val = @bridge.invoke(v_group, [
      v_moving,
      @bridge.value("Install lift"),
      @bridge.value(10),
      @bridge.value(0.55),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.invoke(v_box, [
      v_lift.val,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.7),
      @bridge.value(0.13),
      @bridge.value(1.12),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_lift.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.095),
      @bridge.value(0),
      @bridge.value(1.51),
      @bridge.value(0.058),
      @bridge.value(0.84),
    ])
    |> ignore
    v_beacon.val = @bridge.invoke(v_disc, [
      v_moving,
      @bridge.value("amber"),
      @bridge.value(-@bridge.number(@bridge.value(8.1))),
      @bridge.value(1.47),
      @bridge.value(-@bridge.number(@bridge.value(4.5))),
      @bridge.value(0.16),
      @bridge.value(0.16),
    ])
    let v_rail_datum : @bridge.V = @bridge.invoke(v_group, [
      v_moving,
      @bridge.value("Short rail reference mark"),
      @bridge.value(-@bridge.number(@bridge.value(6.5))),
      v_running_datum,
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.invoke(v_box, [
      v_rail_datum,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0.545),
      @bridge.value(0.072),
      @bridge.value(0.162),
      @bridge.value(0.069),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_rail_datum,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.545),
      @bridge.value(0.061),
      @bridge.value(0.6),
      @bridge.value(0.061),
    ])
    |> ignore
    let v_dispatch_datum : @bridge.V = @bridge.invoke(v_group, [
      v_moving,
      @bridge.value("Loaded braking position datum"),
      @bridge.value(22.45),
      v_running_datum,
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.invoke(v_box, [
      v_dispatch_datum,
      @bridge.value("green"),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(0.545),
      @bridge.value(0.07),
      @bridge.value(0.155),
      @bridge.value(0.085),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_dispatch_datum,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.62),
      @bridge.value(0.545),
      @bridge.value(0.065),
      @bridge.value(0.5),
      @bridge.value(0.065),
    ])
    |> ignore
    v_teaching_jig.val = @bridge.invoke(v_group, [
      v_moving,
      @bridge.value("Independent load port teaching target"),
      @bridge.value(19.5),
      @bridge.value(1.334),
      @bridge.value(-@bridge.number(@bridge.value(2))),
    ])
    @bridge.invoke(v_box, [
      v_teaching_jig.val,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
      @bridge.value(0),
      @bridge.value(0.7),
      @bridge.value(0.1),
      @bridge.value(0.72),
    ])
    |> ignore
    for
      item_16271 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(0.37),
        ]),
      ) {
      let v_x : @bridge.V = item_16271
      @bridge.invoke(v_box, [
        v_teaching_jig.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.25))),
        @bridge.value(0),
        @bridge.value(0.12),
        @bridge.value(0.49),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_teaching_jig.val,
        @bridge.value("copper"),
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.13),
        @bridge.value(0.063),
        @bridge.value(0.47),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_teaching_jig.val,
      @bridge.value("glass"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.025))),
      @bridge.value(0),
      @bridge.value(0.45),
      @bridge.value(0.025),
      @bridge.value(0.32),
    ])
    |> ignore
    v_actors.val = @bridge.list([
      @bridge.invoke(v_make_agent, [
        v_moving,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(16.2))),
        @bridge.value(-@bridge.number(@bridge.value(0.85))),
        @bridge.value(4757896),
      ]),
      @bridge.invoke(v_make_agent, [
        v_moving,
        @bridge.value(1),
        @bridge.value(-@bridge.number(@bridge.value(7.8))),
        @bridge.value(-@bridge.number(@bridge.value(4.98))),
        @bridge.value(6388923),
      ]),
      @bridge.invoke(v_make_agent, [
        v_moving,
        @bridge.value(2),
        @bridge.value(3.7),
        @bridge.value(-@bridge.number(@bridge.value(0.11))),
        @bridge.value(13137740),
      ]),
      @bridge.invoke(v_make_agent, [
        v_moving,
        @bridge.value(3),
        @bridge.value(10.75),
        @bridge.value(-@bridge.number(@bridge.value(0.92))),
        @bridge.value(5406382),
      ]),
      @bridge.invoke(v_make_agent, [
        v_moving,
        @bridge.value(4),
        @bridge.value(18.65),
        @bridge.value(-@bridge.number(@bridge.value(0.91))),
        @bridge.value(4955537),
      ]),
    ])
    let group_16709 : @bridge.V = v_trolley
    v_body.val = @bridge.get(group_16709, "body")
    v_mechanics.val = @bridge.get(group_16709, "mechanics")
    v_control.val = @bridge.get(group_16709, "control")
    v_housing.val = @bridge.get(group_16709, "housing")
    v_lamp.val = @bridge.get(group_16709, "lamp")
    let v_slab : @bridge.V = @bridge.call(
      @bridge.get(v_stage_root, "children"),
      "filter",
      [
        @bridge.value((v_part : @bridge.V) => {
          @bridge.get(v_part, "isInstancedMesh")
        }),
      ],
    )
    let v_ray : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Raycaster"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(0),
          ],
        ),
        @bridge.value(0.01),
        @bridge.value(0.22),
      ],
    )
    let v_sample : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    let v_datum : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    let v_flange : @bridge.V = @bridge.call(v_foup.val, "getObjectByName", [
      @bridge.value("First FOUP lifting flange"),
    ])
    let v_contact_pads : @bridge.V = @bridge.call(
      @bridge.get(v_mechanics.val, "jaws"),
      "map",
      [
        @bridge.value((v_jaw : @bridge.V) => {
          @bridge.call(v_jaw, "getObjectByName", [
            @bridge.value("Jaw flange contact pad"),
          ])
        }),
      ],
    )
    let v_flange_gap : @bridge.V = @bridge.value(() => {
      let v_flange_y : @bridge.V = @bridge.get(
        @bridge.call(v_flange, "localToWorld", [
          @bridge.call(v_datum, "set", [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.5))),
            @bridge.value(0),
          ]),
        ]),
        "y",
      )
      return @bridge.call(
        @bridge.global("Math"),
        "max",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_contact_pads, "map", [
              @bridge.value((v_pad : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.call(v_pad, "localToWorld", [
                          @bridge.call(v_sample, "set", [
                            @bridge.value(0),
                            @bridge.value(0.5),
                            @bridge.value(0),
                          ]),
                        ]),
                        "y",
                      ),
                    ) -
                    @bridge.number(v_flange_y),
                  ),
                ])
              }),
            ]),
          ]),
        ]),
      )
    })
    let v_measurements : @bridge.V = @bridge.object([
      (
        "2",
        @bridge.object([
          ("metric", @bridge.value("停车偏差")),
          (
            "measure",
            @bridge.value(() => {
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_body.val, "position"), "x"),
                    ) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_rail_datum, "position"), "x"),
                    ),
                  ),
                ]),
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(10))),
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_mechanics.val, "encoder"),
                                "rotation",
                              ),
                              "z",
                            ),
                          ) *
                          @bridge.number(@bridge.value(0.059)),
                        ),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_rail_datum, "position"), "x"),
                    ),
                  ),
                ]),
              ])
            }),
          ),
          (
            "fault",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_rail_datum, "position"),
                "x",
                @bridge.add(
                  @bridge.get(@bridge.get(v_rail_datum, "position"), "x"),
                  @bridge.value(0.09),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ),
      (
        "3",
        @bridge.object([
          ("metric", @bridge.value("轮轨最大间隙偏差")),
          (
            "samples",
            @bridge.list([
              @bridge.value(0),
              @bridge.value(0.25),
              @bridge.value(0.5),
              @bridge.value(0.75),
              @bridge.value(1),
            ]),
          ),
          (
            "measure",
            @bridge.value(() => {
              @bridge.call(v_stage_root, "updateMatrixWorld", [
                @bridge.value(true),
              ])
              |> ignore
              return @bridge.call(
                @bridge.global("Math"),
                "max",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.get(v_mechanics.val, "wheels"),
                      "map",
                      [
                        @bridge.value((v_wheel : @bridge.V) => {
                          @bridge.call(v_wheel, "getWorldPosition", [
                            @bridge.get(@bridge.get(v_ray, "ray"), "origin"),
                          ])
                          |> ignore
                          let v_hit : @bridge.V = @bridge.get(
                            @bridge.call(v_ray, "intersectObjects", [
                              v_slab,
                              @bridge.value(false),
                            ]),
                            @bridge.text(@bridge.value(0)),
                          )
                          return if @bridge.truth(v_hit) {
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.value(
                                @bridge.number(@bridge.get(v_hit, "distance")) -
                                @bridge.number(@bridge.value(0.118)),
                              ),
                            ])
                          } else {
                            @bridge.global("Infinity")
                          }
                        }),
                      ],
                    ),
                  ]),
                ]),
              )
            }),
          ),
          (
            "fault",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_mechanics.val, "wheels"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "position",
                ),
                "y",
                @bridge.add(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_mechanics.val, "wheels"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "position",
                    ),
                    "y",
                  ),
                  @bridge.value(0.055),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ),
      (
        "6",
        @bridge.object([
          ("metric", @bridge.value("抓具定位偏差")),
          (
            "measure",
            @bridge.value(() => {
              @bridge.call(
                @bridge.call(
                  @bridge.get(v_mechanics.val, "hook"),
                  "getWorldPosition",
                  [v_sample],
                ),
                "distanceTo",
                [
                  @bridge.call(v_teaching_jig.val, "getWorldPosition", [v_datum]),
                ],
              )
            }),
          ),
          (
            "calibration",
            @bridge.value(() => {
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.call(v_teaching_jig.val, "getWorldPosition", [
                      v_datum,
                    ]),
                    "y",
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.call(
                      @bridge.get(v_mechanics.val, "hook"),
                      "getWorldPosition",
                      [v_sample],
                    ),
                    "y",
                  ),
                ),
              )
            }),
          ),
          (
            "fault",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_teaching_jig.val, "position"),
                "z",
                @bridge.add(
                  @bridge.get(@bridge.get(v_teaching_jig.val, "position"), "z"),
                  @bridge.value(0.09),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ),
      (
        "7",
        @bridge.object([
          ("metric", @bridge.value("夹爪与法兰间隙")),
          ("measure", v_flange_gap),
          (
            "fault",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_flange, "position"),
                "y",
                @bridge.add(
                  @bridge.get(@bridge.get(v_flange, "position"), "y"),
                  @bridge.value(0.055),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ),
      (
        "8",
        @bridge.object([
          ("metric", @bridge.value("带载保持与停车最大偏差")),
          (
            "samples",
            @bridge.list([
              @bridge.value(0),
              @bridge.value(0.35),
              @bridge.value(0.7),
              @bridge.value(0.9),
              @bridge.value(1),
            ]),
          ),
          (
            "measure",
            @bridge.value((_v__ : @bridge.V, arg_1 : @bridge.V) => {
              let group_18360 : @bridge.V = arg_1
              let v_phase : @bridge.V = @bridge.get(group_18360, "phase")
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.invoke(v_flange_gap, []),
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_foup.val, "position"), "x"),
                    ) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_body.val, "position"), "x"),
                    ),
                  ),
                ]),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_phase, @bridge.value(1))),
                  ) {
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_body.val, "position"), "x"),
                      ) -
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_dispatch_datum, "position"),
                          "x",
                        ),
                      ),
                    ),
                  ])
                } else {
                  @bridge.value(0)
                },
              ])
            }),
          ),
          (
            "fault",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_dispatch_datum, "position"),
                "x",
                @bridge.add(
                  @bridge.get(@bridge.get(v_dispatch_datum, "position"), "x"),
                  @bridge.value(0.09),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ),
    ])
    v_stages.val = @bridge.call(v__s_t_a_g_e_s, "map", [
      @bridge.value((v_step : @bridge.V, v_index : @bridge.V) => {
        let object_18609 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_18609, v_step])
        |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_18609,
          @bridge.get(v_measurements, @bridge.text(v_index)),
        ])
        |> ignore
        @bridge.put(object_18609, "unit", @bridge.value("模型单位"))
        |> ignore
        @bridge.put(object_18609, "limit", @bridge.value(0.025)) |> ignore
        @bridge.put(
          object_18609,
          "previewAt",
          @bridge.or_else(@bridge.get(v_step, "previewAt"), () => {
            @bridge.get(v_step, "checkAt")
          }),
        )
        |> ignore
        @bridge.put(
          object_18609,
          "position",
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.get(v_step, "x"),
              @bridge.value(1.64),
              @bridge.value(-@bridge.number(@bridge.value(2))),
            ],
          ),
        )
        |> ignore
        object_18609
      }),
    ])
    v_checks.val = @bridge.invoke(v_checkpoint_results, [
      v_stages.val,
      @bridge.value((
        v_time : @bridge.V,
        v_index : @bridge.V,
        v_phase : @bridge.V,
      ) => {
        let v_sample_time : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_phase, @bridge.missing)),
          ) {
          v_time
        } else {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.get(
                @bridge.get(v_stages.val, @bridge.text(v_index)),
                "start",
              ),
              v_time,
              v_phase,
            ],
          )
        }
        @bridge.invoke(v_settle.val, [v_sample_time, v_index]) |> ignore
        @bridge.missing
      }),
      @bridge.missing,
      v_stage_root,
    ])
    @bridge.invoke(v_animate.val, [@bridge.value(0)]) |> ignore
    return @bridge.object([
      ("serial", @bridge.get(bindings, "SERIAL")),
      ("stages", v_stages.val),
      ("duration", v__d_u_r_a_t_i_o_n),
      ("animate", v_animate.val),
      ("references", v__s_t__r_e_f_e_r_e_n_c_e_s),
      ("injectFault", @bridge.get(v_checks.val, "injectFault")),
      ("repairFault", @bridge.get(v_checks.val, "repairFault")),
      (
        "inspectionAt",
        @bridge.value((v_time : @bridge.V, v_index : @bridge.V) => {
          let v_step : @bridge.V = @bridge.get(
            v_stages.val,
            @bridge.text(v_index),
          )
          let v_end : @bridge.V = @bridge.or_else(
            @bridge.or_else(@bridge.get(v_step, "checkAt"), () => {
              @bridge.get(
                @bridge.get(
                  v_stages.val,
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                ),
                "start",
              )
            }),
            () => v__d_u_r_a_t_i_o_n,
          )
          return @bridge.object([
            ("index", @bridge.get(v_step, "chapter")),
            (
              "mode",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_step, "kind"),
                      @bridge.value("assembly"),
                    ),
                  ),
                ) {
                @bridge.value("assemble")
              } else {
                @bridge.value("run")
              },
            ),
            (
              "phase",
              @bridge.invoke(v_ease, [
                v_time,
                @bridge.get(v_step, "start"),
                v_end,
              ]),
            ),
          ])
        }),
      ),
      ("trolley", @bridge.get(v_trolley, "body")),
      ("foup", v_foup.val),
      (
        "agents",
        @bridge.call(v_actors.val, "map", [
          @bridge.value((v_actor : @bridge.V) => @bridge.get(v_actor, "root")),
        ]),
      ),
    ])
  })
  @bridge.object([("buildWorkshop", v_build_workshop)])
}
