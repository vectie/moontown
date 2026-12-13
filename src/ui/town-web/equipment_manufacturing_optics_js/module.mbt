///|
/// src/ui/landmark-studio/web/equipment-manufacturing-optics.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_origin : @bridge.V = @bridge.value((v_object : @bridge.V) => {
    @bridge.call(v_object, "getWorldPosition", [
      @bridge.construct(@bridge.get(bindings, "Vector3"), []),
    ])
  })
  let v_face : @bridge.V = @bridge.value((
    v_object : @bridge.V,
    v_side : @bridge.V,
  ) => {
    @bridge.call(v_object, "localToWorld", [
      @bridge.construct(@bridge.get(bindings, "Vector3"), [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.5)),
        ),
        @bridge.value(0),
      ]),
    ])
  })
  let v_collector_residual : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_rays : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Collector rays to intermediate focus"),
    ])
    let v_port : @bridge.V = @bridge.invoke(v_origin, [
      @bridge.invoke(v_find, [@bridge.value("EUV intermediate focus port")]),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_rays, "visible"))),
      ) {
      return @bridge.global("Infinity")
    }
    let v_reflected : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(v_rays, "children"), "slice", [
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
      "filter",
      [
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(1),
            ),
          )
        }),
      ],
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_reflected, "map", [
            @bridge.value((v_ray : @bridge.V) => {
              @bridge.call(
                @bridge.invoke(v_face, [v_ray, @bridge.value(1)]),
                "distanceTo",
                [v_port],
              )
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_dark_field_residual : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    v_order : @bridge.V,
  ) => {
    let v_camera_ray : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Selected beam to camera"),
    ])
    let v_zero : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Zero-order ray to stop"),
    ])
    let v_pupil : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Dark-field pupil stop"),
    ])
    let v_selected : @bridge.V = @bridge.invoke(v_find, [
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_order, @bridge.value(0), "<")),
        ) {
        @bridge.value("Negative order transmitted")
      } else {
        @bridge.value("Positive order transmitted")
      },
    ])
    let v_opposite : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_order, @bridge.value(0), "<")),
      ) {
      @bridge.value("Positive order transmitted")
    } else {
      @bridge.value("Negative order transmitted")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_camera_ray, "visible"))),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_selected, "visible")))
            },
          ),
          () => @bridge.get(@bridge.invoke(v_find, [v_opposite]), "visible"),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_before_stop : @bridge.V = @bridge.invoke(v_face, [
      v_zero,
      @bridge.value(0.93),
    ])
    let v_direction : @bridge.V = @equipment_shapes.dispatch_normalize(
      @bridge.call(@bridge.invoke(v_face, [v_zero, @bridge.value(1)]), "sub", [
        v_before_stop,
      ]),
      "normalize",
      [],
    )
    @bridge.call(v_pupil, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.call(
                @bridge.construct(@bridge.get(bindings, "Raycaster"), [
                  v_before_stop,
                  v_direction,
                  @bridge.value(0),
                  @bridge.value(0.12),
                ]),
                "intersectObject",
                [v_pupil],
              ),
              "length",
            ),
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.call(
        @bridge.invoke(v_face, [
          @bridge.get(
            @bridge.get(v_selected, "children"),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        "distanceTo",
        [
          @bridge.invoke(v_origin, [
            @bridge.invoke(v_find, [
              @bridge.value("Dark-field pupil aperture datum"),
            ]),
          ]),
        ],
      ),
      @bridge.call(
        @bridge.invoke(v_face, [v_camera_ray, @bridge.value(1)]),
        "distanceTo",
        [
          @bridge.invoke(v_face, [
            @bridge.invoke(v_find, [@bridge.value("Dark-field camera entrance")]),
            @bridge.value(1),
          ]),
        ],
      ),
    ])
  })
  let v_offset : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(@bridge.get(v_a, "x")) -
        @bridge.number(@bridge.get(v_b, "x")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_a, "z")) -
        @bridge.number(@bridge.get(v_b, "z")),
      ),
    ])
  })
  let v_witness_registration : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let group_1538 : @bridge.V = @bridge.get(
      @bridge.invoke(v_find, [@bridge.value("EUV registration witness wafer")]),
      "userData",
    )
    let v_active_field : @bridge.V = @bridge.get(group_1538, "activeField")
    let v_print : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value(
        "EUV exposed witness field " + @bridge.text(v_active_field) + "",
      ),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_print, "visible"))),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([@bridge.value(0), @bridge.value(1), @bridge.value(2)]),
            "map",
            [
              @bridge.value((v_i : @bridge.V) => {
                @bridge.invoke(v_offset, [
                  @bridge.invoke(v_origin, [
                    @bridge.invoke(v_find, [
                      @bridge.value(
                        "EUV witness field " +
                        @bridge.text(v_active_field) +
                        " reference " +
                        @bridge.text(v_i) +
                        "",
                      ),
                    ]),
                  ]),
                  @bridge.invoke(v_origin, [
                    @bridge.invoke(v_find, [
                      @bridge.value(
                        "EUV witness field " +
                        @bridge.text(v_active_field) +
                        " image " +
                        @bridge.text(v_i) +
                        "",
                      ),
                    ]),
                  ]),
                ])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_reference_overlay : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let group_1938 : @bridge.V = @bridge.get(
      @bridge.invoke(v_find, [
        @bridge.value("Metrology reference grating detector"),
      ]),
      "userData",
    )
    let v_site : @bridge.V = @bridge.get(group_1938, "site")
    let v_readings : @bridge.V = @bridge.get(group_1938, "readings")
    let v_pitch : @bridge.V = @bridge.get(group_1938, "pitch")
    let v_bias : @bridge.V = @bridge.get(group_1938, "bias")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.compare(v_site, @bridge.value(0), "<")),
          () => @bridge.value(!@bridge.truth(v_readings)),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_reference : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Metrology reference site " + @bridge.text(v_site) + ""),
    ])
    let group_2136 : @bridge.V = v_readings
    let v_minus : @bridge.V = @bridge.get(group_2136, "0")
    let v_plus : @bridge.V = @bridge.get(group_2136, "1")
    let v_q : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
        ),
      ) /
      @bridge.number(v_pitch),
    )
    let v_fitted : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.global("Math"), "atan2", [
          @bridge.value(
            @bridge.number(@bridge.add(v_plus, v_minus)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(@bridge.number(v_q) * @bridge.number(v_bias)),
              ]),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_plus) - @bridge.number(v_minus)),
            ) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [
                @bridge.value(@bridge.number(v_q) * @bridge.number(v_bias)),
              ]),
            ),
          ),
        ]),
      ) /
      @bridge.number(v_q),
    )
    let v_target_error : @bridge.V = @bridge.invoke(v_offset, [
      @bridge.invoke(v_origin, [v_reference]),
      @bridge.invoke(v_origin, [
        @bridge.invoke(v_find, [
          @bridge.value("Metrology reference exposure spot"),
        ]),
      ]),
    ])
    return @bridge.call(@bridge.global("Math"), "max", [
      v_target_error,
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(
            @bridge.get(@bridge.get(v_reference, "userData"), "certified"),
          ) -
          @bridge.number(v_fitted),
        ),
      ]),
    ])
  })
  let v_optics_manufacturing : @bridge.V = @bridge.object([
    (
      "LI-03",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("ASML · 洁净室整机装配与子系统鉴定"),
              @bridge.value(
                "https://www.asml.com/en/company/stories/2020/inside-high-tech-manufacturing",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · NXE 实机与双台量测、曝光"),
              @bridge.value(
                "https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3600d",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 中间焦点相机示意"),
              @bridge.value("https://patents.google.com/patent/US8766212B2/en"),
            ]),
            @bridge.list([
              @bridge.value("ASML · EUV 像面狭缝与光电探测图"),
              @bridge.value(
                "https://euvlsymposium.lbl.gov/pdf/2006/pres/1ET04%20Groeneveld.pdf#page=5",
              ),
            ]),
            @bridge.list([
              @bridge.value(
                "SEMATECH / ASML · 多标记掩模与曝光场定位",
              ),
              @bridge.value(
                "https://euvlsymposium.lbl.gov/pdf/2009/poster/P072_Ren_SEMATECH.pdf#page=2",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 真空装载锁、抽气与双闸"),
              @bridge.value(
                "https://patents.google.com/patent/US20090148604A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 掩模转运和装载定位"),
              @bridge.value("https://patents.google.com/patent/US7278817B2/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="落座长行程底座与双台",
              detail="装配固定定子与两张短行程台，台面落位后再接入光学模块。",
              chapter=2,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("EUV dual wafer stage assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="接入锡滴光源模块",
              detail="将集光镜、锡滴发生器和捕集器作为光源模块推入机架，与照明入口对接。",
              chapter=0,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("EUV source module assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="定位投影镜箱与掩模台",
              detail="六面镜和反射掩模台随镜箱合装，保留照明口与晶圆面的标定视线。",
              chapter=1,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("EUV projection optics assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="安装双闸装载锁与抽气歧管",
              detail="锁舱两侧分别接大气进片口和真空交接口。装上抽气歧管、前级泵和独立压差检测口。",
              chapter=3,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("EUV vacuum load-lock assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="固定掩模导轨和三点定位架",
              detail="装掩模的上方导轨、输送爪与独立三点定位面，预留镜箱的投影通路。",
              chapter=5,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("EUV reticle cassette transfer assembly"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="找准光源中间焦点",
              detail="相机以出口环为基准，检测集光镜所有示意反射束汇聚的位置。",
              chapter=0,
              from_time=@bridge.value(0.3),
              to=0.62,
              metric="集光焦点偏差",
              unit=@bridge.value("场景单位"),
              limit=0.025,
              fixture="optical",
              tool_target=@bridge.value("EUV intermediate focus port"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.87))),
                @bridge.value(2.06),
                @bridge.value(-@bridge.number(@bridge.value(0.19))),
              ]),
              measure=v_collector_residual,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV intermediate focus port"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("EUV intermediate focus port"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.12),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="以狭缝标定投影像面",
              detail="把晶圆台上的狭缝传感片送入已知掩模像的位置，读取投影光斑到传感面中心的偏差。",
              chapter=1,
              from_time=@bridge.value(0.31),
              to=0.5,
              metric="投影像面偏差",
              unit=@bridge.value("场景单位"),
              limit=0.02,
              fixture="optical",
              tool_target=@bridge.value("EUV transmission image sensor datum"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.05))),
                @bridge.value(1.39),
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
              ]),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_beam : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Six-mirror exposure path"),
                ])
                let v_sensor : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("EUV transmission image sensor datum"),
                ])
                return if @bridge.truth(
                    @bridge.and_then(@bridge.get(v_beam, "visible"), () => {
                      @bridge.get(v_sensor, "visible")
                    }),
                  ) {
                  @bridge.call(
                    @bridge.invoke(v_face, [
                      @bridge.call(@bridge.get(v_beam, "children"), "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      @bridge.value(1),
                    ]),
                    "distanceTo",
                    [@bridge.invoke(v_origin, [v_sensor])],
                  )
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV transmission image sensor datum"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("EUV transmission image sensor datum"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.12),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="抽气与双闸联锁",
              detail="在开内闸及送片过程中分别读压差，并核对外闸始终封闭。任一时刻超限会阻止送片。",
              chapter=3,
              from_time=@bridge.value(0.01),
              to=0.66,
              samples=@bridge.list([
                @bridge.value(0.17),
                @bridge.value(0.38),
                @bridge.value(0.66),
              ]),
              metric="送片最大归一化压差",
              unit=@bridge.value("模拟比例"),
              limit=0.012,
              fixture="vacuum",
              tool_target=@bridge.value("EUV load-lock pressure transducer"),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_outer : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("EUV atmospheric slit valve"),
                ])
                let v_inner : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("EUV wafer transfer slit valve"),
                ])
                let v_delta : @bridge.V = @bridge.get(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV load-lock pressure transducer"),
                    ]),
                    "userData",
                  ),
                  "pressureDelta",
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_outer, "position"), "y"),
                          @bridge.value(-@bridge.number(@bridge.value(0.24))),
                          ">",
                        ),
                      ),
                      () => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.compare(v_delta, @bridge.value(0.012), "<="),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  @bridge.get(v_inner, "position"),
                                  "y",
                                ),
                                @bridge.value(0.15),
                                "<",
                              ),
                            )
                          },
                        )
                      },
                    ),
                  ) {
                  return @bridge.value(1)
                }
                return v_delta
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV load-lock pressure transducer"),
                    ]),
                    "userData",
                  ),
                  "leak",
                  @bridge.value(0.09),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="真空转运与吸盘落片",
              detail="闸门打开后送参考片，顶针接片并降至陶瓷吸盘，最后收叉并关闭闸门。",
              chapter=3,
              from_time=@bridge.value(0.08),
              to=0.99,
              metric="吸盘落片偏差",
              unit=@bridge.value("场景单位"),
              limit=0.015,
              fixture="mechanical",
              tool_target=@bridge.value("Measurement wafer stage ceramic chuck"),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_sample : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Measurement wafer stage wafer"),
                ])
                let v_chuck : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Measurement wafer stage ceramic chuck"),
                ])
                return @bridge.call(
                  @bridge.invoke(v_origin, [v_sample]),
                  "distanceTo",
                  [
                    @bridge.call(v_chuck, "localToWorld", [
                      @bridge.construct(@bridge.get(bindings, "Vector3"), [
                        @bridge.value(0),
                        @bridge.value(0),
                        @bridge.value(0.054),
                      ]),
                    ]),
                  ],
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Measurement wafer stage ceramic chuck"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Measurement wafer stage ceramic chuck"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="交换双台并复核停位",
              detail="两台沿分开的轨迹互换，把两台的中心分别与对侧定子的实体停位标记比较。",
              chapter=2,
              from_time=@bridge.value(0.4),
              to=0.9,
              metric="双台最大停位偏差",
              unit=@bridge.value("场景单位"),
              limit=0.02,
              fixture="mechanical",
              tool_target=@bridge.value("EUV measurement home datum"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.invoke(v_offset, [
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Projection wafer stage"),
                      ]),
                    ]),
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("EUV measurement home datum"),
                      ]),
                    ]),
                  ]),
                  @bridge.invoke(v_offset, [
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Measurement wafer stage"),
                      ]),
                    ]),
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("EUV exposure home datum"),
                      ]),
                    ]),
                  ]),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV measurement home datum"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("EUV measurement home datum"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.12),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="掩模转运与三点落位",
              detail="同一反射掩模先由载车送入，再落到三个定位面。分别核对运输和离车后的定位误差。",
              chapter=5,
              from_time=@bridge.value(0.04),
              to=0.96,
              samples=@bridge.list([@bridge.value(0.42), @bridge.value(0.96)]),
              metric="掩模最大落位误差",
              unit=@bridge.value("场景单位"),
              limit=0.016,
              fixture="mechanical",
              tool_target=@bridge.value("EUV mask stage docking datum"),
              measure=@bridge.value((v_find : @bridge.V, arg_1 : @bridge.V) => {
                let group_7208 : @bridge.V = arg_1
                let v_phase : @bridge.V = @bridge.get(group_7208, "phase")
                let v_mask : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Reflective reticle stage"),
                ])
                let v_moving : @bridge.V = @bridge.value(
                  @bridge.compare(v_phase, @bridge.value(0.71), "<"),
                )
                let v_datum : @bridge.V = @bridge.invoke(v_find, [
                  if @bridge.truth(v_moving) {
                    @bridge.value("EUV shuttle reticle pickup datum")
                  } else {
                    @bridge.value("EUV mask stage docking datum")
                  },
                ])
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        v_moving,
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_mask, "parent"), v_datum),
                        ),
                      ),
                    ),
                  ) {
                  return @bridge.global("Infinity")
                }
                return @bridge.call(
                  @bridge.invoke(v_origin, [v_mask]),
                  "distanceTo",
                  [@bridge.invoke(v_origin, [v_datum])],
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV mask stage docking datum"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("EUV mask stage docking datum"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.075),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="四视场见证片配准",
              detail="对四个独立曝光位置逐场比较三枚见证片刻线与模拟掩模印迹。局部偏差会拦下整机。",
              chapter=4,
              from_time=@bridge.value(0.12),
              to=0.913,
              samples=@bridge.list([
                @bridge.value(0.18),
                @bridge.value(0.425),
                @bridge.value(0.669),
                @bridge.value(0.913),
              ]),
              metric="四视场最大配准偏差",
              unit=@bridge.value("场景单位"),
              limit=0.016,
              fixture="optical",
              tool_target=@bridge.value("EUV registration witness wafer"),
              measure=v_witness_registration,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("EUV witness registration field 2"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("EUV witness registration field 2"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.08),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
    (
      "IN-05",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value(
                "ASML · YieldStar 1385 实机与后刻蚀套刻量测",
              ),
              @bridge.value(
                "https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 晶圆量测的衍射原理"),
              @bridge.value(
                "https://www.asml.com/technology/lithography-principles/measuring-accuracy",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 光阑与标定基板附图"),
              @bridge.value("https://patents.google.com/patent/US7557934B2/en"),
            ]),
            @bridge.list([
              @bridge.value("ASML · 焦点漂移标定与衍射光路"),
              @bridge.value(
                "https://patents.google.com/patent/US20190056673A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASML · 已知偏置光栅与套刻恢复"),
              @bridge.value(
                "https://patents.google.com/patent/WO2018215177A1/en",
              ),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装隔振台与交叉滚子双轴",
              detail="把气动隔振平台、固定标尺和随滑台走的读头合装。",
              chapter=0,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Metrology isolated motion assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装狭缝光源与对焦接收器",
              detail="将投光与接收两侧的镜组、狭缝和探测器入座，保持上方量测物镜的通路。",
              chapter=1,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Metrology autofocus head assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装暗场孔径和成像支路",
              detail="将选择两侧一级衍射光的光阑装入瞳面，确认旁轴相机与折转镜口对接。",
              chapter=2,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Metrology dark-field optics assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="落座真空预对准器",
              detail="固定双轴卡盘与缺口读头，校核从装片口到预对准卡盘的净空。",
              chapter=4,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Metrology wafer prealigner assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装对准片转运摆臂",
              detail="把摆臂基座接入机械导轨。预对准完成后由摆臂将参考片送进量测台。",
              chapter=3,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Metrology transfer arm assembly"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="标尺回零与读头对位",
              detail="滑台完成回程后，比较两个读头与各自固定标尺索引的平面偏差。",
              chapter=0,
              from_time=@bridge.value(0.77),
              to=1.0,
              metric="双轴读头回零偏差",
              unit=@bridge.value("场景单位"),
              limit=0.015,
              fixture="mechanical",
              tool_target=@bridge.value("Inspection X encoder readhead"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.list([@bridge.value("X"), @bridge.value("Z")]),
                        "map",
                        [
                          @bridge.value((v_axis : @bridge.V) => {
                            @bridge.invoke(v_offset, [
                              @bridge.invoke(v_origin, [
                                @bridge.invoke(v_find, [
                                  @bridge.add(
                                    @bridge.add(
                                      @bridge.value("Inspection "),
                                      v_axis,
                                    ),
                                    @bridge.value(" encoder readhead"),
                                  ),
                                ]),
                              ]),
                              @bridge.invoke(v_origin, [
                                @bridge.invoke(v_find, [
                                  @bridge.add(
                                    @bridge.add(
                                      @bridge.value("Inspection "),
                                      v_axis,
                                    ),
                                    @bridge.value(" encoder index"),
                                  ),
                                ]),
                              ]),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Inspection X encoder index"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Inspection X encoder index"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="以参考晶圆修正对焦零点",
              detail="参考片先保持离焦，压电台按狭缝反射偏移回调高度，直至像落在接收器刻线中心。",
              chapter=1,
              from_time=@bridge.value(0.23),
              to=0.75,
              metric="接收器像面残差",
              unit=@bridge.value("场景单位"),
              limit=0.01,
              fixture="optical",
              tool_target=@bridge.value("Inspection detector center datum"),
              focus=@bridge.list([
                @bridge.value(0.91),
                @bridge.value(2.27),
                @bridge.value(0.34),
              ]),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_image : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Inspection detector slit image"),
                ])
                return if @bridge.truth(@bridge.get(v_image, "visible")) {
                  @bridge.call(
                    @bridge.invoke(v_origin, [v_image]),
                    "distanceTo",
                    [
                      @bridge.invoke(v_origin, [
                        @bridge.invoke(v_find, [
                          @bridge.value("Inspection detector center datum"),
                        ]),
                      ]),
                    ],
                  )
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Inspection detector center datum"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Inspection detector center datum"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.08),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="缺口参考片预对准和交接",
              detail="从缺口检测一路追踪同一实体参考片。落到量测台后，对照吸盘上的独立接片基准。",
              chapter=5,
              from_time=@bridge.value(0.04),
              to=0.77,
              metric="已对准参考片落位误差",
              unit=@bridge.value("场景单位"),
              limit=0.016,
              fixture="mechanical",
              tool_target=@bridge.value(
                "Metrology post-alignment seating datum",
              ),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_wafer : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Prealigner wafer with cut notch"),
                ])
                let v_seat : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Metrology post-alignment seating datum"),
                ])
                return if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_wafer, "parent"),
                        @bridge.get(v_seat, "parent"),
                      ),
                    ),
                  ) {
                  @bridge.call(
                    @bridge.invoke(v_origin, [v_wafer]),
                    "distanceTo",
                    [@bridge.invoke(v_origin, [v_seat])],
                  )
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Metrology post-alignment seating datum"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value(
                            "Metrology post-alignment seating datum",
                          ),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.085),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="验收负一级衍射",
              detail="选择负级通道，检查零级光是否被挡光片截住，并确认光斑进入相机。",
              chapter=2,
              from_time=@bridge.value(0.13),
              to=0.31,
              metric="负级光轴偏差",
              unit=@bridge.value("场景单位"),
              limit=0.018,
              fixture="optical",
              tool_target=@bridge.value("Dark-field camera entrance"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.invoke(v_dark_field_residual, [
                  v_find,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Negative order transmitted"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Negative order transmitted"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="切换并验收正一级衍射",
              detail="旋转偏心孔切换至正级通道，比较选中光束与相机入口，继续屏蔽中心零级。",
              chapter=2,
              from_time=@bridge.value(0.31),
              to=0.81,
              metric="正级光轴偏差",
              unit=@bridge.value("场景单位"),
              limit=0.018,
              fixture="optical",
              tool_target=@bridge.value("Dark-field camera entrance"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.invoke(v_dark_field_residual, [v_find, @bridge.value(1)])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Positive order transmitted"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Positive order transmitted"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="三点套刻量测值复核",
              detail="把同一参考片的三个位置送入光斑，以正负偏置光栅的模拟探测值恢复套刻偏差，和各点参考值比较。",
              chapter=5,
              from_time=@bridge.value(0.79),
              to=0.968,
              samples=@bridge.list([
                @bridge.value(0.807),
                @bridge.value(0.884),
                @bridge.value(0.968),
              ]),
              metric="三点套刻恢复最大残差",
              unit=@bridge.value("场景单位"),
              limit=0.0035,
              fixture="optical",
              tool_target=@bridge.value("Metrology reference grating detector"),
              measure=v_reference_overlay,
              fault=@bridge.value((v_find : @bridge.V) => {
                for
                  item_12010 in @bridge.entries(
                    @bridge.list([@bridge.value(0), @bridge.value(1)]),
                  ) {
                  let v_bias : @bridge.V = item_12010
                  @bridge.put(
                    @bridge.get(
                      @bridge.invoke(v_find, [
                        @bridge.value(
                          "Metrology grating 1 " + @bridge.text(v_bias) + "",
                        ),
                      ]),
                      "position",
                    ),
                    "x",
                    @bridge.add(
                      @bridge.get(
                        @bridge.get(
                          @bridge.invoke(v_find, [
                            @bridge.value(
                              "Metrology grating 1 " + @bridge.text(v_bias) + "",
                            ),
                          ]),
                          "position",
                        ),
                        "x",
                      ),
                      @bridge.value(0.009),
                    ),
                  )
                  |> ignore
                }
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
    (
      "TE-06",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("TEL · Prexa 实机、温控与探针痕迹检查"),
              @bridge.value("https://www.tel.com/product/prexa.html"),
            ]),
            @bridge.list([
              @bridge.value(
                "TEL · 图 3–8，参考面、测力台和上视对准相机",
              ),
              @bridge.value(
                "https://patents.google.com/patent/JP2019110259A/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 测试头与探针台实机装配"),
              @bridge.value(
                "https://www3.advantest.com/documents/11348/146007/pdf-direct-probe-solution-overview.pdf/147c9a9b-d96d-41eb-aae0-90f7aba2519e#page=1",
              ),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 测试头触点与信号路径附图"),
              @bridge.value("https://patents.google.com/patent/US12467970B2/en"),
            ]),
            @bridge.list([
              @bridge.value("Keysight · 低阻探针四线接法和端子图"),
              @bridge.value(
                "https://www.keysight.com/us/en/assets/9018-04582/reference-guides/9018-04582.pdf#page=18",
              ),
            ]),
            @bridge.list([
              @bridge.value("MPI · 多点 RTD 温度标定片实物与原理"),
              @bridge.value(
                "https://www.mpi-corporation.com/wp-content/uploads/ASTPDF/MPI-Temperature-Calibration-Wafer-Data-Sheet.pdf#page=1",
              ),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装 XY 滑台与温控吸盘",
              detail="依次落座两条水平轴和 Z 轴吸盘，再接吸盘底板的供回管。",
              chapter=0,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Prober positioning table assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="落座双导板探针卡",
              detail="两片导板给每根探针导向。安装后检查针卡仍可卸换。",
              chapter=1,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Prober guided probe card assembly"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装测试头导向与凸轮锁扣",
              detail="测试头沿导向销下落，固定凸轮与从动件，确认弹簧触点面。",
              chapter=2,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Prober ATE docking assembly"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="测力台遍历四角针尖",
              detail="共用一块测力基准，移到四角针位逐次升到接触。验收取四个针尖对基准的最大偏差。",
              chapter=5,
              from_time=@bridge.value(0.06),
              to=0.72,
              samples=@bridge.list([
                @bridge.value(0.12),
                @bridge.value(0.32),
                @bridge.value(0.52),
                @bridge.value(0.72),
              ]),
              metric="四角针尖高度最大偏差",
              unit=@bridge.value("场景单位"),
              limit=0.007,
              fixture="contact",
              tool_target=@bridge.value("Probe height force sensor"),
              focus=@bridge.list([
                @bridge.value(0.28),
                @bridge.value(1.51),
                @bridge.value(0.52),
              ]),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_surface : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Probe height force sensor"),
                ])
                let v_tip : @bridge.V = @bridge.invoke(v_face, [
                  @bridge.invoke(v_find, [
                    @bridge.value(
                      "Vertical probe tip " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_surface, "userData"),
                          "activeTip",
                        ),
                      ) +
                      "",
                    ),
                  ]),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ])
                let v_datum : @bridge.V = @bridge.invoke(v_face, [
                  v_surface,
                  @bridge.value(1),
                ])
                return if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.invoke(v_offset, [v_tip, v_datum]),
                        @bridge.value(0.008),
                        "<=",
                      ),
                    ),
                  ) {
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_tip, "y")) -
                      @bridge.number(@bridge.get(v_datum, "y")),
                    ),
                  ])
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Vertical probe tip 9"),
                    ]),
                    "userData",
                  ),
                  "heightError",
                  @bridge.value(0.035),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="切换上视相机校正针尖坐标",
              detail="换到上视相机，用已测针高换算工作距离，比较参考针尖与相机焦位。",
              chapter=4,
              from_time=@bridge.value(0.43),
              to=0.84,
              metric="相机针尖对位偏差",
              unit=@bridge.value("场景单位"),
              limit=0.008,
              fixture="optical",
              tool_target=@bridge.value("Probe upward camera focal reference"),
              focus=@bridge.list([
                @bridge.value(0.28),
                @bridge.value(1.52),
                @bridge.value(0.52),
              ]),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_face, [
                    @bridge.invoke(v_find, [
                      @bridge.value("Vertical probe tip 7"),
                    ]),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "distanceTo",
                  [
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Probe upward camera focal reference"),
                      ]),
                    ]),
                  ],
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.invoke(v_find, [
                        @bridge.value("Probe upward camera focal reference"),
                      ]),
                      "parent",
                    ),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.invoke(v_find, [
                            @bridge.value("Probe upward camera focal reference"),
                          ]),
                          "parent",
                        ),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.075),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="以参考片验收 FOUP 上料",
              detail="开门后夹叉接出同一片晶圆；晶圆交到吸盘后，叉退出不带走晶圆。",
              chapter=3,
              from_time=@bridge.value(0.27),
              to=0.99,
              metric="吸盘落片偏差",
              unit=@bridge.value("场景单位"),
              limit=0.016,
              fixture="mechanical",
              tool_target=@bridge.value("Prober ceramic chuck"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_face, [
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Tracked FOUP slot wafer"),
                        ]),
                        "children",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "distanceTo",
                  [
                    @bridge.invoke(v_face, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Prober ceramic chuck"),
                      ]),
                      @bridge.value(1),
                    ]),
                  ],
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Prober ceramic chuck"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Prober ceramic chuck"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="参考焊盘压接与回路测试",
              detail="凸轮拉紧测试头、探针压到参考焊盘后，再检查信号是否到达实际针尖接触位置。",
              chapter=2,
              from_time=@bridge.value(0.22),
              to=0.628,
              metric="针尖到信号终点偏差",
              unit=@bridge.value("场景单位"),
              limit=0.008,
              fixture="electrical",
              tool_target=@bridge.value("Vertical probe tip 7"),
              focus=@bridge.list([
                @bridge.value(0.28),
                @bridge.value(1.65),
                @bridge.value(0.48),
              ]),
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_signal : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Docked probe test signal"),
                ])
                return if @bridge.truth(@bridge.get(v_signal, "visible")) {
                  @bridge.call(
                    @bridge.invoke(v_origin, [v_signal]),
                    "distanceTo",
                    [
                      @bridge.invoke(v_face, [
                        @bridge.invoke(v_find, [
                          @bridge.value("Vertical probe tip 7"),
                        ]),
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                    ],
                  )
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @equipment_shapes.dispatch_get_objects_by_property(
                        @bridge.get(
                          @bridge.invoke(v_find, [
                            @bridge.value("Aligned probe die"),
                          ]),
                          "parent",
                        ),
                        "getObjectsByProperty",
                        [
                          @bridge.value("name"),
                          @bridge.value("Aligned wafer contact pad"),
                        ],
                      ),
                      @bridge.text(@bridge.value(7)),
                    ),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @equipment_shapes.dispatch_get_objects_by_property(
                            @bridge.get(
                              @bridge.invoke(v_find, [
                                @bridge.value("Aligned probe die"),
                              ]),
                              "parent",
                            ),
                            "getObjectsByProperty",
                            [
                              @bridge.value("name"),
                              @bridge.value("Aligned wafer contact pad"),
                            ],
                          ),
                          @bridge.text(@bridge.value(7)),
                        ),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.075),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="四线独立核验接触电阻",
              detail="两根供电针与两根测压针落在见证片上。以两个模型电流档分别计算扣除引线后的双触点损耗。",
              chapter=6,
              from_time=@bridge.value(0.2),
              to=0.76,
              samples=@bridge.list([@bridge.value(0.61), @bridge.value(0.76)]),
              metric="双触点最大残余电阻",
              unit=@bridge.value("Ω（模拟）"),
              limit=0.05,
              fixture="electrical",
              tool_target=@bridge.value("Prober Kelvin witness coupon"),
              measure=@bridge.value((v_find : @bridge.V) => {
                let group_15787 : @bridge.V = @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Prober Kelvin witness coupon"),
                  ]),
                  "userData",
                )
                let v_current : @bridge.V = @bridge.get(group_15787, "current")
                let v_source_volts : @bridge.V = @bridge.get(
                  group_15787, "sourceVolts",
                )
                let v_sense_volts : @bridge.V = @bridge.get(
                  group_15787, "senseVolts",
                )
                let v_lead_ohms : @bridge.V = @bridge.get(
                  group_15787, "leadOhms",
                )
                return if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_current, @bridge.value(0), ">"),
                    ),
                  ) {
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_source_volts) -
                            @bridge.number(v_sense_volts),
                          ),
                        ) /
                        @bridge.number(v_current),
                      ),
                    ) -
                    @bridge.number(v_lead_ohms),
                  )
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Prober Kelvin landing pad 9"),
                    ]),
                    "userData",
                  ),
                  "oxideOhms",
                  @bridge.value(0.2),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="恒温吸盘五点温度核验",
              detail="独立测温参考片坐在吸盘上。恒温阶段两次读取中心和四个周边传感器，和模型设定值逐点比较。",
              chapter=7,
              from_time=@bridge.value(0.16),
              to=0.96,
              samples=@bridge.list([@bridge.value(0.87), @bridge.value(0.96)]),
              metric="恒温段五点最大温度偏差",
              unit=@bridge.value("°C（模拟）"),
              limit=0.75,
              fixture="thermal",
              tool_target=@bridge.value("Prober thermal witness logger"),
              measure=@bridge.value((v_find : @bridge.V) => {
                let group_16346 : @bridge.V = @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Prober thermal witness logger"),
                  ]),
                  "userData",
                )
                let v_setpoint : @bridge.V = @bridge.get(
                  group_16346, "setpoint",
                )
                return @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.list([
                          @bridge.value(0),
                          @bridge.value(1),
                          @bridge.value(2),
                          @bridge.value(3),
                          @bridge.value(4),
                        ]),
                        "map",
                        [
                          @bridge.value((v_i : @bridge.V) => {
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(
                                      @bridge.invoke(v_find, [
                                        @bridge.value(
                                          "Prober witness temperature sensor " +
                                          @bridge.text(v_i) +
                                          "",
                                        ),
                                      ]),
                                      "userData",
                                    ),
                                    "temperature",
                                  ),
                                ) -
                                @bridge.number(v_setpoint),
                              ),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Prober witness temperature sensor 3"),
                    ]),
                    "userData",
                  ),
                  "sensorBias",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Prober witness temperature sensor 3"),
                        ]),
                        "userData",
                      ),
                      "sensorBias",
                    ),
                    @bridge.value(5),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
  ])
  @bridge.object([("opticsManufacturing", v_optics_manufacturing)])
}
