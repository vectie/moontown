///|
/// src/ui/landmark-studio/web/fab-process-assemblies.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_motor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chuck : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_manifold : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rack : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_builders : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_process_assemblies : Ref[@bridge.V] = Ref(@bridge.missing)
  // anchors as the process animation, so inspection and export share one model.
  v_motor.val = @bridge.value((
    v_k : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_r : @bridge.V,
  ) => {
    @bridge.call(v_k, "cylinder", [
      @bridge.value("tube"),
      @bridge.value("frame"),
      v_x,
      v_y,
      v_z,
      v_r,
      @bridge.value(0.17),
    ])
    |> ignore
    @bridge.call(v_k, "cylinder", [
      @bridge.value("tube"),
      @bridge.value("steel"),
      v_x,
      @bridge.add(v_y, @bridge.value(0.106)),
      v_z,
      @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.83))),
      @bridge.value(0.052),
    ])
    |> ignore
    @bridge.call(v_k, "boltCircle", [
      v_x,
      @bridge.add(v_y, @bridge.value(0.137)),
      v_z,
      @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.68))),
      @bridge.value(8),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_378 = true
      while true {
        if first_378 {
          first_378 = false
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
        @bridge.call(v_k, "cylinder", [
          @bridge.value("tube"),
          @bridge.value("body"),
          v_x,
          @bridge.add(
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(0.072)),
            ),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.023)),
            ),
          ),
          v_z,
          @bridge.value(
            @bridge.number(v_r) * @bridge.number(@bridge.value(1.04)),
          ),
          @bridge.value(0.008),
        ])
        |> ignore
      }
    }
    @bridge.call(v_k, "box", [
      @bridge.value("black"),
      @bridge.add(
        v_x,
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.91))),
      ),
      v_y,
      v_z,
      @bridge.value(0.079),
      @bridge.value(0.11),
      @bridge.value(0.083),
    ])
    |> ignore
    @bridge.missing
  })
  v_rail.val = @bridge.value((
    v_k : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_length : @bridge.V,
  ) => {
    @bridge.call(v_k, "box", [
      @bridge.value("frame"),
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.032))),
      v_z,
      @bridge.value(0.105),
      @bridge.value(0.085),
      v_length,
    ])
    |> ignore
    @bridge.call(v_k, "box", [
      @bridge.value("steel"),
      v_x,
      @bridge.add(v_y, @bridge.value(0.016)),
      v_z,
      @bridge.value(0.063),
      @bridge.value(0.027),
      v_length,
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_627 = true
      while true {
        if first_627 {
          first_627 = false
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
        @bridge.call(v_k, "cylinder", [
          @bridge.value("hex"),
          @bridge.value("zinc"),
          v_x,
          @bridge.add(v_y, @bridge.value(0.035)),
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(v_length) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) / @bridge.number(@bridge.value(9)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.445)),
                ),
              ),
            ),
          ),
          @bridge.value(0.012),
          @bridge.value(0.016),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_chuck.val = @bridge.value((
    v_k : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_r : @bridge.V,
  ) => {
    @bridge.call(v_k, "cylinder", [
      @bridge.value("tube"),
      @bridge.value("steel"),
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.036))),
      v_z,
      v_r,
      @bridge.value(0.06),
    ])
    |> ignore
    @bridge.call(v_k, "boltCircle", [
      v_x,
      v_y,
      v_z,
      @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.88))),
      @bridge.value(12),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_825 = true
      while true {
        if first_825 {
          first_825 = false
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
        @bridge.call(v_k, "box", [
          @bridge.value("zinc"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(0.74)),
                ),
              ) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ),
          @bridge.value(
            @bridge.number(v_y) - @bridge.number(@bridge.value(0.005)),
          ),
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(0.74)),
                ),
              ) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
          ),
          @bridge.value(0.037),
          @bridge.value(0.023),
          @bridge.value(0.034),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_manifold.val = @bridge.value((
    v_k : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_ports : @bridge.V,
    v_spacing : @bridge.V,
  ) => {
    @bridge.call(v_k, "box", [
      @bridge.value("body"),
      @bridge.add(
        v_x,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_ports) - @bridge.number(@bridge.value(1)),
                ),
              ) *
              @bridge.number(v_spacing),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
      v_y,
      v_z,
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_ports) - @bridge.number(@bridge.value(0.2)),
          ),
        ) *
        @bridge.number(v_spacing),
      ),
      @bridge.value(0.121),
      @bridge.value(0.19),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_1084 = true
      while true {
        if first_1084 {
          first_1084 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_ports, "<"))) {
          break
        }
        let v_at : @bridge.V = @bridge.add(
          v_x,
          @bridge.value(@bridge.number(v_i) * @bridge.number(v_spacing)),
        )
        @bridge.call(v_k, "cylinder", [
          @bridge.value("hex"),
          @bridge.value("brass"),
          v_at,
          @bridge.add(v_y, @bridge.value(0.082)),
          v_z,
          @bridge.value(0.041),
          @bridge.value(0.05),
        ])
        |> ignore
        @bridge.call(v_k, "flange", [
          v_at,
          v_y,
          @bridge.add(v_z, @bridge.value(0.103)),
          @bridge.value(0.037),
        ])
        |> ignore
        @bridge.call(v_k, "line", [
          v_material,
          @bridge.value(0.014),
          @bridge.list([v_at, @bridge.add(v_y, @bridge.value(0.103)), v_z]),
          @bridge.list([v_at, @bridge.add(v_y, @bridge.value(0.23)), v_z]),
          @bridge.list([
            v_at,
            @bridge.add(v_y, @bridge.value(0.23)),
            @bridge.value(
              @bridge.number(v_z) - @bridge.number(@bridge.value(0.17)),
            ),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_rack.val = @bridge.value((
    v_k : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_rows : @bridge.V,
    v_columns : @bridge.V,
  ) => {
    @bridge.call(v_k, "box", [
      @bridge.value("frame"),
      v_x,
      v_y,
      v_z,
      v_width,
      @bridge.add(
        @bridge.value(
          @bridge.number(v_rows) * @bridge.number(@bridge.value(0.17)),
        ),
        @bridge.value(0.065),
      ),
      @bridge.value(0.24),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_1392 = true
      while true {
        if first_1392 {
          first_1392 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_rows, "<"))) {
          break
        }
        let v_row : @bridge.V = @bridge.add(
          v_y,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_rows) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(v_i),
              ),
            ) *
            @bridge.number(@bridge.value(0.17)),
          ),
        )
        @bridge.call(v_k, "plate", [
          v_x,
          v_row,
          @bridge.add(v_z, @bridge.value(0.13)),
          @bridge.value(
            @bridge.number(v_width) - @bridge.number(@bridge.value(0.039)),
          ),
          @bridge.value(0.143),
          @bridge.value("steel"),
        ])
        |> ignore
        @bridge.call(v_k, "connectors", [
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) * @bridge.number(@bridge.value(0.31)),
              ),
            ),
          ),
          v_row,
          @bridge.add(v_z, @bridge.value(0.177)),
          v_columns,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) * @bridge.number(@bridge.value(0.6)),
              ),
            ) /
            @bridge.number(v_columns),
          ),
        ])
        |> ignore
        @bridge.call(v_k, "box", [
          @bridge.value("display"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_width) * @bridge.number(@bridge.value(0.36)),
            ),
          ),
          v_row,
          @bridge.add(v_z, @bridge.value(0.177)),
          @bridge.value(0.039),
          @bridge.value(0.022),
          @bridge.value(0.015),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_build_process_assemblies.val = @bridge.value((
    v_id : @bridge.V,
    v_base : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_anchors : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.object([])
    })
    let v_assemblies : @bridge.V = @bridge.list([])
    @bridge.call(v_builders.val, @bridge.text(v_id), [
      @bridge.call(@bridge.get(bindings, "addAssembly"), "bind", [
        @bridge.null_value, v_assemblies,
      ]),
      v_base,
      v_anchors,
    ])
    |> ignore
    return v_assemblies
  })
  v_builders.val = @bridge.object([
    (
      "ST-01",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_1674 : @bridge.V = arg_2
        let v_lift : @bridge.V = @bridge.get(group_1674, "lift")
        let v_fork : @bridge.V = @bridge.get(group_1674, "fork")
        let v_transfer : @bridge.V = @bridge.get(group_1674, "transfer")
        @bridge.invoke(v_add, [
          @bridge.value("load"),
          @bridge.value("入库与吊具"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.72))),
            @bridge.value(1.96),
            @bridge.value(-@bridge.number(@bridge.value(0.72))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
            @bridge.value(1),
            @bridge.value(3.3),
          ]),
          @bridge.value("来料检测挡块、卷带轴与吊具壳体。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Receiving and carrier sensors"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(0.72))),
                  @bridge.value(1),
                  @bridge.value(-@bridge.number(@bridge.value(0.28))),
                  @bridge.value(0.77),
                  @bridge.value(0.21),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(1.04))),
                  @bridge.value(0.998),
                  @bridge.value(-@bridge.number(@bridge.value(0.237))),
                  @bridge.value(8),
                  @bridge.value(0.083),
                ])
                |> ignore
                for
                  item_1934 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.16))),
                      @bridge.value(-@bridge.number(@bridge.value(0.3))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_1934
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(1.36),
                    @bridge.value(-@bridge.number(@bridge.value(0.54))),
                    @bridge.value(0.16),
                    @bridge.value(0.26),
                  ])
                  |> ignore
                  @bridge.call(v_k, "box", [
                    @bridge.value("display"),
                    v_x,
                    @bridge.value(1.42),
                    @bridge.value(-@bridge.number(@bridge.value(0.503))),
                    @bridge.value(0.058),
                    @bridge.value(0.043),
                    @bridge.value(0.022),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("data"),
                    @bridge.value(0.02),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.3),
                      @bridge.value(-@bridge.number(@bridge.value(0.53))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.09),
                      @bridge.value(-@bridge.number(@bridge.value(0.39))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.79),
                      @bridge.value(-@bridge.number(@bridge.value(1.36))),
                    ]),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_transfer,
              @bridge.value("Hoist casing and spool"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_2209 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.2))),
                      @bridge.value(0.2),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_2209
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(2.49),
                    @bridge.value(0.33),
                    @bridge.value(0.076),
                  ])
                  |> ignore
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(2.41),
                    @bridge.value(0.23),
                    @bridge.value(0.22),
                    @bridge.value(0.12),
                    @bridge.value("steel"),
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
        @bridge.invoke(v_add, [
          @bridge.value("lift"),
          @bridge.value("升降导轨与滑台"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.72))),
            @bridge.value(1.69),
            @bridge.value(-@bridge.number(@bridge.value(0.83))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.8))),
            @bridge.value(1.11),
            @bridge.value(3.35),
          ]),
          @bridge.value("双导轨、限位座、滑块与线缆拖链。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Lift guides and limits"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_2487 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.17))),
                      @bridge.value(-@bridge.number(@bridge.value(0.32))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_2487
                  @bridge.call(v_k, "box", [
                    @bridge.value("steel"),
                    v_x,
                    @bridge.value(1.82),
                    @bridge.value(-@bridge.number(@bridge.value(0.98))),
                    @bridge.value(0.047),
                    @bridge.value(2.39),
                    @bridge.value(0.048),
                  ])
                  |> ignore
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_2580 = true
                  while true {
                    if first_2580 {
                      first_2580 = false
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
                          @bridge.compare(v_i, @bridge.value(11), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "plate", [
                      v_x,
                      @bridge.add(
                        @bridge.value(0.66),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.216)),
                        ),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(1.017))),
                      @bridge.value(0.121),
                      @bridge.value(0.097),
                    ])
                    |> ignore
                  }
                }
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(0.73))),
                  @bridge.value(2.87),
                  @bridge.value(-@bridge.number(@bridge.value(0.99))),
                  @bridge.value(0.115),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_lift,
              @bridge.value("Travelling carriage"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_2748 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.39))),
                      @bridge.value(0.39),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_2748
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.03))),
                    @bridge.value(-@bridge.number(@bridge.value(0.29))),
                    @bridge.value(0.15),
                    @bridge.value(0.14),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.065))),
                    @bridge.value(0.23),
                    @bridge.value(0.056),
                  ])
                  |> ignore
                }
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_2880 = true
                  while true {
                    if first_2880 {
                      first_2880 = false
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
                          @bridge.compare(v_i, @bridge.value(8), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "box", [
                      @bridge.value("data"),
                      @bridge.value(-@bridge.number(@bridge.value(0.45))),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(0.06))),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.043)),
                          ),
                        ),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.38))),
                      @bridge.value(0.05),
                      @bridge.value(0.035),
                      @bridge.value(0.071),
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
        @bridge.invoke(v_add, [
          @bridge.value("fork"),
          @bridge.value("伸缩叉与入位导向"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
            @bridge.value(2.16),
            @bridge.value(-@bridge.number(@bridge.value(0.76))),
          ]),
          @bridge.list([
            @bridge.value(0.38),
            @bridge.value(0.87),
            @bridge.value(3.18),
          ]),
          @bridge.value("伸缩叉、滑条和密封盒承托面。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_fork,
              @bridge.value("Telescoping fork"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_3089 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.13))),
                      @bridge.value(0.13),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_3089
                  @bridge.call(v_k, "box", [
                    @bridge.value("steel"),
                    @bridge.value(0.04),
                    @bridge.value(-@bridge.number(@bridge.value(0.025))),
                    v_z,
                    @bridge.value(0.75),
                    @bridge.value(0.042),
                    @bridge.value(0.064),
                  ])
                  |> ignore
                  for
                    item_3175 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.24))),
                        @bridge.value(-@bridge.number(@bridge.value(0.06))),
                        @bridge.value(0.13),
                        @bridge.value(0.3),
                      ]),
                    ) {
                    let v_x : @bridge.V = item_3175
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("hex"),
                      @bridge.value("zinc"),
                      v_x,
                      @bridge.value(0.041),
                      v_z,
                      @bridge.value(0.015),
                      @bridge.value(0.012),
                    ])
                    |> ignore
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("tube"),
                      @bridge.value("body"),
                      v_x,
                      @bridge.value(-@bridge.number(@bridge.value(0.035))),
                      @bridge.add(v_z, @bridge.value(0.042)),
                      @bridge.value(0.026),
                      @bridge.value(0.024),
                      @bridge.value("z"),
                    ])
                    |> ignore
                  }
                  @bridge.call(v_k, "box", [
                    @bridge.value("black"),
                    @bridge.value(0.34),
                    @bridge.value(0.042),
                    v_z,
                    @bridge.value(0.11),
                    @bridge.value(0.016),
                    @bridge.value(0.075),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("shelves"),
          @bridge.value("货架与在位检测"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.61),
            @bridge.value(2.15),
            @bridge.value(-@bridge.number(@bridge.value(0.93))),
          ]),
          @bridge.list([
            @bridge.value(0.65),
            @bridge.value(1.05),
            @bridge.value(3.5),
          ]),
          @bridge.value(
            "四层货位支架、线束和每层的在位传感器。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Storage slots and sensors"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_3544 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(0.93),
                      @bridge.value(1.53),
                      @bridge.value(2.13),
                      @bridge.value(2.73),
                    ]),
                  ) {
                  let v_y : @bridge.V = item_3544
                  for
                    item_3590 in @bridge.entries(
                      @bridge.list([@bridge.value(0.23), @bridge.value(1)]),
                    ) {
                    let v_x : @bridge.V = item_3590
                    @bridge.call(v_k, "plate", [
                      v_x,
                      @bridge.value(
                        @bridge.number(v_y) -
                        @bridge.number(@bridge.value(0.095)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.42))),
                      @bridge.value(0.19),
                      @bridge.value(0.14),
                      @bridge.value("steel"),
                    ])
                    |> ignore
                    @bridge.call(v_k, "plate", [
                      v_x,
                      @bridge.add(v_y, @bridge.value(0.073)),
                      @bridge.value(-@bridge.number(@bridge.value(1.2))),
                      @bridge.value(0.147),
                      @bridge.value(0.113),
                    ])
                    |> ignore
                    @bridge.call(v_k, "box", [
                      @bridge.value("black"),
                      v_x,
                      @bridge.add(v_y, @bridge.value(0.08)),
                      @bridge.value(-@bridge.number(@bridge.value(0.537))),
                      @bridge.value(0.071),
                      @bridge.value(0.065),
                      @bridge.value(0.054),
                    ])
                    |> ignore
                    @bridge.call(v_k, "box", [
                      @bridge.value("display"),
                      v_x,
                      @bridge.add(v_y, @bridge.value(0.096)),
                      @bridge.value(-@bridge.number(@bridge.value(0.498))),
                      @bridge.value(0.043),
                      @bridge.value(0.018),
                      @bridge.value(0.011),
                    ])
                    |> ignore
                    @bridge.call(v_k, "line", [
                      @bridge.value("data"),
                      @bridge.value(0.012),
                      @bridge.list([
                        v_x,
                        @bridge.add(v_y, @bridge.value(0.055)),
                        @bridge.value(-@bridge.number(@bridge.value(0.54))),
                      ]),
                      @bridge.list([
                        v_x,
                        @bridge.add(v_y, @bridge.value(0.03)),
                        @bridge.value(-@bridge.number(@bridge.value(1.33))),
                      ]),
                      @bridge.list([
                        @bridge.value(1.32),
                        @bridge.add(v_y, @bridge.value(0.03)),
                        @bridge.value(-@bridge.number(@bridge.value(1.33))),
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
        @bridge.missing
      }),
    ),
    (
      "DP-02",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_3960 : @bridge.V = arg_2
        let v_rotor : @bridge.V = @bridge.get(group_3960, "rotor")
        let v_heads : @bridge.V = @bridge.get(group_3960, "heads")
        let v_sites : @bridge.V = @bridge.get(group_3960, "sites")
        @bridge.invoke(v_add, [
          @bridge.value("transfer"),
          @bridge.value("装载口与隔离阀"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.74))),
            @bridge.value(1.43),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(0.38),
            @bridge.value(0.86),
            @bridge.value(2.9),
          ]),
          @bridge.value("隔离阀驱动、门框密封与装载缓冲区。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Load lock and slit valve"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(0.91))),
                  @bridge.value(1.42),
                  @bridge.value(0.06),
                  @bridge.value(0.73),
                  @bridge.value(0.5),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(1.22))),
                  @bridge.value(1.38),
                  @bridge.value(0.106),
                  @bridge.value(7),
                  @bridge.value(0.084),
                ])
                |> ignore
                for
                  item_4204 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.06))),
                      @bridge.value(-@bridge.number(@bridge.value(0.4))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_4204
                  @bridge.call(v_k, "box", [
                    @bridge.value("zinc"),
                    @bridge.value(-@bridge.number(@bridge.value(0.39))),
                    @bridge.value(1.52),
                    v_z,
                    @bridge.value(0.095),
                    @bridge.value(0.62),
                    @bridge.value(0.071),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    @bridge.value(-@bridge.number(@bridge.value(0.39))),
                    @bridge.value(1.72),
                    v_z,
                    @bridge.value(0.058),
                  ])
                  |> ignore
                }
                for
                  item_4333 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.09))),
                      @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_4333
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.11),
                    @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    @bridge.value(0.83),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "line", [
                  @bridge.value("data"),
                  @bridge.value(0.02),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.98))),
                    @bridge.value(1.38),
                    @bridge.value(0.07),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.19))),
                    @bridge.value(0.87),
                    @bridge.value(0.03),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.19))),
                    @bridge.value(0.87),
                    @bridge.value(-@bridge.number(@bridge.value(1.23))),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("rotor"),
          @bridge.value("四工位转位盘"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.57),
            @bridge.value(1.24),
            @bridge.value(-@bridge.number(@bridge.value(0.82))),
          ]),
          @bridge.list([
            @bridge.value(0.58),
            @bridge.value(1.1),
            @bridge.value(3.1),
          ]),
          @bridge.value(
            "固定驱动带动转盘和四个承片座依次转位。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Fixed indexing drive"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(0.57),
                  @bridge.value(1.012),
                  @bridge.value(-@bridge.number(@bridge.value(0.82))),
                  @bridge.value(0.22),
                ])
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_rotor,
              @bridge.value("Indexing table and carrier seats"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "cylinder", [
                  @bridge.value("tube"),
                  @bridge.value("steel"),
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.063))),
                  @bridge.value(0),
                  @bridge.value(0.091),
                  @bridge.value(0.118),
                ])
                |> ignore
                for item_4747 in @bridge.entries(v_sites) {
                  let group_4757 : @bridge.V = item_4747
                  let v_x : @bridge.V = @bridge.get(group_4757, "0")
                  let v_z : @bridge.V = @bridge.get(group_4757, "1")
                  @bridge.invoke(v_chuck.val, [
                    v_k,
                    v_x,
                    @bridge.value(0.1),
                    v_z,
                    @bridge.value(0.311),
                  ])
                  |> ignore
                  @bridge.call(v_k, "box", [
                    @bridge.value("frame"),
                    @bridge.value(
                      @bridge.number(v_x) * @bridge.number(@bridge.value(0.57)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.079))),
                    @bridge.value(
                      @bridge.number(v_z) * @bridge.number(@bridge.value(0.57)),
                    ),
                    @bridge.value(0.123),
                    @bridge.value(0.11),
                    @bridge.value(0.12),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("data"),
                    @bridge.value(0.015),
                    @bridge.list([
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(0.113))),
                      @bridge.value(0),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) *
                        @bridge.number(@bridge.value(0.63)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.113))),
                      @bridge.value(
                        @bridge.number(v_z) *
                        @bridge.number(@bridge.value(0.63)),
                      ),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(-@bridge.number(@bridge.value(0.045))),
                      v_z,
                    ]),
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
        @bridge.invoke(v_add, [
          @bridge.value("heads"),
          @bridge.value("气体分配与反应头"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.57),
            @bridge.value(1.79),
            @bridge.value(-@bridge.number(@bridge.value(0.82))),
          ]),
          @bridge.list([
            @bridge.value(0.42),
            @bridge.value(0.82),
            @bridge.value(3.1),
          ]),
          @bridge.value(
            "四个气体分配头的腔盖、分段进气和固定螺栓。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_heads,
              @bridge.value("Four gas distribution heads"),
              @bridge.value((v_k : @bridge.V) => {
                for item_5104 in @bridge.entries(v_sites) {
                  let group_5114 : @bridge.V = item_5104
                  let v_x : @bridge.V = @bridge.get(group_5114, "0")
                  let v_z : @bridge.V = @bridge.get(group_5114, "1")
                  @bridge.call(v_k, "boltCircle", [
                    v_x,
                    @bridge.value(0.061),
                    v_z,
                    @bridge.value(0.265),
                    @bridge.value(12),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(0.146),
                    v_z,
                    @bridge.value(0.111),
                    @bridge.value("y"),
                  ])
                  |> ignore
                  for
                    item_5216 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.12))),
                        @bridge.value(0.12),
                      ]),
                    ) {
                    let v_dx : @bridge.V = item_5216
                    @bridge.call(v_k, "line", [
                      @bridge.value("water"),
                      @bridge.value(0.017),
                      @bridge.list([
                        @bridge.add(v_x, v_dx),
                        @bridge.value(0.069),
                        v_z,
                      ]),
                      @bridge.list([
                        @bridge.add(v_x, v_dx),
                        @bridge.value(0.2),
                        v_z,
                      ]),
                      @bridge.list([
                        @bridge.add(v_x, v_dx),
                        @bridge.value(0.2),
                        @bridge.value(
                          @bridge.number(v_z) -
                          @bridge.number(@bridge.value(0.17)),
                        ),
                      ]),
                    ])
                    |> ignore
                  }
                  @bridge.call(v_k, "box", [
                    @bridge.value("body"),
                    v_x,
                    @bridge.value(0.065),
                    @bridge.add(v_z, @bridge.value(0.25)),
                    @bridge.value(0.12),
                    @bridge.value(0.092),
                    @bridge.value(0.082),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("services"),
          @bridge.value("腔体、抽气与水路"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.61),
            @bridge.value(0.98),
            @bridge.value(-@bridge.number(@bridge.value(0.83))),
          ]),
          @bridge.list([
            @bridge.value(0.8),
            @bridge.value(1.23),
            @bridge.value(3.28),
          ]),
          @bridge.value("共用腔体底座、排气总管和值守接口。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Shared vessel services"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0.57),
                  @bridge.value(1.188),
                  @bridge.value(-@bridge.number(@bridge.value(0.82))),
                  @bridge.value(0.858),
                  @bridge.value(24),
                ])
                |> ignore
                for
                  item_5551 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(1.41),
                        @bridge.value(-@bridge.number(@bridge.value(0.81))),
                      ]),
                      @bridge.list([
                        @bridge.value(0.57),
                        @bridge.value(-@bridge.number(@bridge.value(1.54))),
                      ]),
                      @bridge.list([
                        @bridge.value(0.6),
                        @bridge.value(-@bridge.number(@bridge.value(0.14))),
                      ]),
                    ]),
                  ) {
                  let group_5561 : @bridge.V = item_5551
                  let v_x : @bridge.V = @bridge.get(group_5561, "0")
                  let v_z : @bridge.V = @bridge.get(group_5561, "1")
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(0.989),
                    v_z,
                    @bridge.value(0.106),
                    @bridge.value("y"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("return"),
                    @bridge.value(0.045),
                    @bridge.list([v_x, @bridge.value(1), v_z]),
                    @bridge.list([v_x, @bridge.value(0.61), v_z]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.61),
                      @bridge.value(-@bridge.number(@bridge.value(1.46))),
                    ]),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("water"),
                  @bridge.value(-@bridge.number(@bridge.value(0.27))),
                  @bridge.value(0.81),
                  @bridge.value(0.13),
                  @bridge.value(8),
                  @bridge.value(0.149),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "ET-04",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_5801 : @bridge.V = arg_2
        let v_chamber : @bridge.V = @bridge.get(group_5801, "chamber")
        @bridge.invoke(v_add, [
          @bridge.value("slit"),
          @bridge.value("传片口与隔离驱动"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.17))),
            @bridge.value(1.44),
            @bridge.value(-@bridge.number(@bridge.value(0.61))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.59))),
            @bridge.value(0.83),
            @bridge.value(2.9),
          ]),
          @bridge.value(
            "左右导向杆、闸门致动器和定位传感器。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Wafer transfer gate"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_5939 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.04))),
                      @bridge.value(-@bridge.number(@bridge.value(0.37))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_5939
                  @bridge.call(v_k, "cylinder", [
                    @bridge.value("tube"),
                    @bridge.value("steel"),
                    @bridge.value(-@bridge.number(@bridge.value(0.18))),
                    @bridge.value(1.52),
                    v_z,
                    @bridge.value(0.059),
                    @bridge.value(0.41),
                  ])
                  |> ignore
                  @bridge.call(v_k, "plate", [
                    @bridge.value(-@bridge.number(@bridge.value(0.26))),
                    @bridge.value(1.37),
                    @bridge.add(v_z, @bridge.value(0.028)),
                    @bridge.value(0.15),
                    @bridge.value(0.26),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    @bridge.value(-@bridge.number(@bridge.value(0.18))),
                    @bridge.value(1.74),
                    v_z,
                    @bridge.value(0.068),
                    @bridge.value("y"),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(0.16))),
                  @bridge.value(1.79),
                  @bridge.value(-@bridge.number(@bridge.value(0.37))),
                  @bridge.value(0.44),
                  @bridge.value(0.137),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.34))),
                  @bridge.value(1.8),
                  @bridge.value(-@bridge.number(@bridge.value(0.328))),
                  @bridge.value(5),
                  @bridge.value(0.072),
                ])
                |> ignore
                for
                  item_6215 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.53))),
                      @bridge.value(-@bridge.number(@bridge.value(0.29))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_6215
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.168),
                    @bridge.value(-@bridge.number(@bridge.value(0.69))),
                    @bridge.value(0.66),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("plasma"),
          @bridge.value("等离子腔与射频馈入"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.67),
            @bridge.value(1.79),
            @bridge.value(-@bridge.number(@bridge.value(0.71))),
          ]),
          @bridge.list([
            @bridge.value(0.74),
            @bridge.value(0.78),
            @bridge.value(3.1),
          ]),
          @bridge.value(
            "腔口密封、射频馈通、上导体和独立传感器。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_chamber,
              @bridge.value("Chamber and RF feedthrough"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(2.079),
                  @bridge.value(0),
                  @bridge.value(0.59),
                  @bridge.value(22),
                ])
                |> ignore
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(1.245),
                  @bridge.value(0),
                  @bridge.value(0.67),
                  @bridge.value(22),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(2.19),
                  @bridge.value(0),
                  @bridge.value(0.208),
                  @bridge.value("y"),
                ])
                |> ignore
                for
                  item_6527 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.37))),
                      @bridge.value(0.37),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_6527
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(1.93),
                    @bridge.value(-@bridge.number(@bridge.value(0.3))),
                    @bridge.value(0.085),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("power"),
                    @bridge.value(0.028),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.93),
                      @bridge.value(-@bridge.number(@bridge.value(0.31))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(2.17),
                      @bridge.value(-@bridge.number(@bridge.value(0.34))),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) *
                        @bridge.number(@bridge.value(0.52)),
                      ),
                      @bridge.value(2.23),
                      @bridge.value(-@bridge.number(@bridge.value(0.51))),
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
        @bridge.invoke(v_add, [
          @bridge.value("chuck"),
          @bridge.value("静电吸盘与边缘环"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.67),
            @bridge.value(1.31),
            @bridge.value(-@bridge.number(@bridge.value(0.71))),
          ]),
          @bridge.list([
            @bridge.value(0.51),
            @bridge.value(0.84),
            @bridge.value(2.67),
          ]),
          @bridge.value("承片台支撑和围绕晶圆设置的边缘环。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_chamber,
              @bridge.value("Chuck and edge ring fixtures"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_chuck.val, [
                  v_k,
                  @bridge.value(0),
                  @bridge.value(1.215),
                  @bridge.value(0),
                  @bridge.value(0.442),
                ])
                |> ignore
                for
                  item_6852 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.16))),
                      @bridge.value(0.16),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_6852
                  @bridge.call(v_k, "cylinder", [
                    @bridge.value("tube"),
                    @bridge.value("steel"),
                    @bridge.value(0),
                    @bridge.value(1.117),
                    v_z,
                    @bridge.value(0.083),
                    @bridge.value(0.12),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    @bridge.value(0),
                    @bridge.value(1.115),
                    @bridge.value(
                      @bridge.number(v_z) - @bridge.number(@bridge.value(0.06)),
                    ),
                    @bridge.value(0.072),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("water"),
                    @bridge.value(0.024),
                    @bridge.list([@bridge.value(0), @bridge.value(1.08), v_z]),
                    @bridge.list([@bridge.value(0.35), @bridge.value(0.96), v_z]),
                    @bridge.list([@bridge.value(0.59), @bridge.value(0.89), v_z]),
                  ])
                  |> ignore
                }
                for
                  item_7052 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.37))),
                      @bridge.value(0.37),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_7052
                  @bridge.call(v_k, "box", [
                    @bridge.value("body"),
                    v_x,
                    @bridge.value(1.132),
                    @bridge.value(0.31),
                    @bridge.value(0.12),
                    @bridge.value(0.089),
                    @bridge.value(0.102),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("exhaust"),
          @bridge.value("真空与工艺气体"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
            @bridge.value(0.89),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.48))),
            @bridge.value(0.96),
            @bridge.value(3.27),
          ]),
          @bridge.value(
            "进气分配、抽气歧管和独立的冷却支路。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Gas and vacuum rack"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(0.91))),
                  @bridge.value(0.74),
                  @bridge.value(0.096),
                  @bridge.value(0.68),
                  @bridge.value(3),
                  @bridge.value(5),
                ])
                |> ignore
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("water"),
                  @bridge.value(-@bridge.number(@bridge.value(0.4))),
                  @bridge.value(0.69),
                  @bridge.value(-@bridge.number(@bridge.value(0.07))),
                  @bridge.value(7),
                  @bridge.value(0.171),
                ])
                |> ignore
                for
                  item_7341 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.37))),
                      @bridge.value(-@bridge.number(@bridge.value(1.13))),
                      @bridge.value(1.25),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_7341
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(1.18),
                    @bridge.value(-@bridge.number(@bridge.value(0.73))),
                    @bridge.value(0.105),
                    @bridge.value("y"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("return"),
                    @bridge.value(0.051),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.18),
                      @bridge.value(-@bridge.number(@bridge.value(0.73))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.72),
                      @bridge.value(-@bridge.number(@bridge.value(0.73))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.55),
                      @bridge.value(-@bridge.number(@bridge.value(1.4))),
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
        @bridge.missing
      }),
    ),
    (
      "IN-05",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_7531 : @bridge.V = arg_2
        let v_stage : @bridge.V = @bridge.get(group_7531, "stage")
        let v_head : @bridge.V = @bridge.get(group_7531, "head")
        let v_optics : @bridge.V = @bridge.get(group_7531, "optics")
        @bridge.invoke(v_add, [
          @bridge.value("transport"),
          @bridge.value("载具交换与平台导轨"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(0.16),
            @bridge.value(1.14),
            @bridge.value(-@bridge.number(@bridge.value(0.59))),
          ]),
          @bridge.list([
            @bridge.value(0.46),
            @bridge.value(1),
            @bridge.value(3.2),
          ]),
          @bridge.value("载具检测板、样台导向和基座隔振。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Loading and isolation platform"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_7692 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.79))),
                      @bridge.value(0.78),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_7692
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(1.19),
                    @bridge.value(0.28),
                    @bridge.value(0.56),
                    @bridge.value(0.245),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "connectors", [
                    @bridge.value(
                      @bridge.number(v_x) - @bridge.number(@bridge.value(0.19)),
                    ),
                    @bridge.value(1.19),
                    @bridge.value(0.326),
                    @bridge.value(6),
                    @bridge.value(0.073),
                  ])
                  |> ignore
                }
                for
                  item_7826 in @bridge.entries(
                    @bridge.list([@bridge.value(0.2), @bridge.value(1.13)]),
                  ) {
                  let v_x : @bridge.V = item_7826
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.065),
                    @bridge.value(-@bridge.number(@bridge.value(0.69))),
                    @bridge.value(0.92),
                  ])
                  |> ignore
                }
                for
                  item_7884 in @bridge.entries(
                    @bridge.list([@bridge.value(0.15), @bridge.value(1.18)]),
                  ) {
                  let v_x : @bridge.V = item_7884
                  for
                    item_7910 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(1.04))),
                        @bridge.value(-@bridge.number(@bridge.value(0.3))),
                      ]),
                    ) {
                    let v_z : @bridge.V = item_7910
                    @bridge.invoke(v_motor.val, [
                      v_k,
                      v_x,
                      @bridge.value(0.98),
                      v_z,
                      @bridge.value(0.079),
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
        @bridge.invoke(v_add, [
          @bridge.value("stage"),
          @bridge.value("套刻标记定位台"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(0.67),
            @bridge.value(1.31),
            @bridge.value(-@bridge.number(@bridge.value(0.67))),
          ]),
          @bridge.list([
            @bridge.value(0.55),
            @bridge.value(0.77),
            @bridge.value(2.61),
          ]),
          @bridge.value(
            "定位台、编码器条和随晶圆移动的承片面。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_stage,
              @bridge.value("Moving alignment stage"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_chuck.val, [
                  v_k,
                  @bridge.value(0),
                  @bridge.value(0.03),
                  @bridge.value(0),
                  @bridge.value(0.415),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.091))),
                  @bridge.value(0.402),
                  @bridge.value(0.69),
                  @bridge.value(0.14),
                  @bridge.value("steel"),
                ])
                |> ignore
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_8175 = true
                  while true {
                    if first_8175 {
                      first_8175 = false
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
                          @bridge.compare(v_i, @bridge.value(13), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "box", [
                      @bridge.value("data"),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(0.29))),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.047)),
                        ),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.085))),
                      @bridge.value(0.438),
                      @bridge.value(0.014),
                      @bridge.value(0.042),
                      @bridge.value(0.012),
                    ])
                    |> ignore
                  }
                }
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.24))),
                  @bridge.value(-@bridge.number(@bridge.value(0.134))),
                  @bridge.value(0.44),
                  @bridge.value(8),
                  @bridge.value(0.067),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("optics"),
          @bridge.value("物镜与衍射接收"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.66),
            @bridge.value(1.61),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(0.7),
            @bridge.value(0.61),
            @bridge.value(2.66),
          ]),
          @bridge.value("物镜固定座、接收器支架及数据线。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_head,
              @bridge.value("Objective carrier"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_8433 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.25))),
                      @bridge.value(-@bridge.number(@bridge.value(0.17))),
                      @bridge.value(-@bridge.number(@bridge.value(0.088))),
                    ]),
                  ) {
                  let v_y : @bridge.V = item_8433
                  @bridge.call(v_k, "cylinder", [
                    @bridge.value("tube"),
                    @bridge.value("steel"),
                    @bridge.value(0),
                    v_y,
                    @bridge.value(0),
                    @bridge.value(0.151),
                    @bridge.value(0.023),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.078))),
                  @bridge.value(0),
                  @bridge.value(0.151),
                  @bridge.value(12),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(0.085),
                  @bridge.value(0.124),
                  @bridge.value(0.31),
                  @bridge.value(0.15),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_optics,
              @bridge.value("Diffraction receiver carriers"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_8668 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.31))),
                      @bridge.value(0.31),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_8668
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(1.76),
                    @bridge.value(0.24),
                    @bridge.value(0.157),
                    @bridge.value(0.182),
                  ])
                  |> ignore
                  @bridge.call(v_k, "connectors", [
                    @bridge.value(
                      @bridge.number(v_x) - @bridge.number(@bridge.value(0.047)),
                    ),
                    @bridge.value(1.79),
                    @bridge.value(0.279),
                    @bridge.value(3),
                    @bridge.value(0.046),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("data"),
                    @bridge.value(0.015),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.78),
                      @bridge.value(0.245),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.95),
                      @bridge.value(0.255),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) *
                        @bridge.number(@bridge.value(0.68)),
                      ),
                      @bridge.value(2.04),
                      @bridge.value(-@bridge.number(@bridge.value(0.26))),
                    ]),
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
        @bridge.invoke(v_add, [
          @bridge.value("controller"),
          @bridge.value("信号处理与电控"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.87),
            @bridge.value(1.23),
            @bridge.value(-@bridge.number(@bridge.value(0.24))),
          ]),
          @bridge.list([
            @bridge.value(0.69),
            @bridge.value(0.97),
            @bridge.value(3.12),
          ]),
          @bridge.value(
            "接收器接线面、信号处理模块和状态灯。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Detector electronics"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(1.07),
                  @bridge.value(0.99),
                  @bridge.value(0.124),
                  @bridge.value(0.51),
                  @bridge.value(4),
                  @bridge.value(5),
                ])
                |> ignore
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                  @bridge.value(1.61),
                  @bridge.value(-@bridge.number(@bridge.value(0.55))),
                  @bridge.value(0.54),
                  @bridge.value(3),
                  @bridge.value(6),
                ])
                |> ignore
                for
                  item_9097 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.79))),
                      @bridge.value(-@bridge.number(@bridge.value(0.7))),
                      @bridge.value(-@bridge.number(@bridge.value(0.61))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_9097
                  @bridge.call(v_k, "line", [
                    @bridge.value("data"),
                    @bridge.value(0.017),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.64),
                      @bridge.value(-@bridge.number(@bridge.value(0.405))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.43),
                      @bridge.value(-@bridge.number(@bridge.value(0.443))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.89),
                      @bridge.value(-@bridge.number(@bridge.value(1.34))),
                    ]),
                    @bridge.list([
                      @bridge.value(1.05),
                      @bridge.value(0.89),
                      @bridge.value(-@bridge.number(@bridge.value(1.34))),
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
        @bridge.missing
      }),
    ),
    (
      "TE-06",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_9245 : @bridge.V = arg_2
        let v_stage : @bridge.V = @bridge.get(group_9245, "stage")
        let v_head : @bridge.V = @bridge.get(group_9245, "head")
        @bridge.invoke(v_add, [
          @bridge.value("positioner"),
          @bridge.value("晶圆台与精密定位"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(0.67),
            @bridge.value(1.23),
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
          ]),
          @bridge.list([
            @bridge.value(0.61),
            @bridge.value(0.97),
            @bridge.value(2.96),
          ]),
          @bridge.value("导向滑轨、承片面和定位编码器。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("XY base"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_9386 in @bridge.entries(
                    @bridge.list([@bridge.value(0.31), @bridge.value(1.03)]),
                  ) {
                  let v_x : @bridge.V = item_9386
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.085),
                    @bridge.value(-@bridge.number(@bridge.value(0.67))),
                    @bridge.value(0.9),
                  ])
                  |> ignore
                }
                for
                  item_9446 in @bridge.entries(
                    @bridge.list([@bridge.value(0.19), @bridge.value(1.15)]),
                  ) {
                  let v_x : @bridge.V = item_9446
                  @bridge.invoke(v_motor.val, [
                    v_k,
                    v_x,
                    @bridge.value(0.97),
                    @bridge.value(-@bridge.number(@bridge.value(1.1))),
                    @bridge.value(0.085),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_stage,
              @bridge.value("Moving wafer support"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_chuck.val, [
                  v_k,
                  @bridge.value(0),
                  @bridge.value(0.036),
                  @bridge.value(0),
                  @bridge.value(0.421),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.095))),
                  @bridge.value(0.386),
                  @bridge.value(0.76),
                  @bridge.value(0.111),
                  @bridge.value("steel"),
                ])
                |> ignore
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_9640 = true
                  while true {
                    if first_9640 {
                      first_9640 = false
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
                          @bridge.compare(v_i, @bridge.value(14), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "box", [
                      @bridge.value("black"),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(0.32))),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.049)),
                        ),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.087))),
                      @bridge.value(0.421),
                      @bridge.value(0.019),
                      @bridge.value(0.034),
                      @bridge.value(0.011),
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
        @bridge.invoke(v_add, [
          @bridge.value("probe"),
          @bridge.value("探针卡与支架"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.67),
            @bridge.value(1.57),
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
          ]),
          @bridge.list([
            @bridge.value(0.55),
            @bridge.value(0.68),
            @bridge.value(2.71),
          ]),
          @bridge.value(
            "探针卡固定环、周边信号接线和压接支架。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_head,
              @bridge.value("Probe-card and contact head"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.034))),
                  @bridge.value(0),
                  @bridge.value(0.354),
                  @bridge.value(18),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(0.11),
                  @bridge.value(0.136),
                  @bridge.value(0.52),
                  @bridge.value(0.18),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.207))),
                  @bridge.value(0.107),
                  @bridge.value(0.177),
                  @bridge.value(10),
                  @bridge.value(0.046),
                ])
                |> ignore
                for
                  item_9993 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.29))),
                      @bridge.value(0.29),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_9993
                  @bridge.call(v_k, "line", [
                    @bridge.value("data"),
                    @bridge.value(0.018),
                    @bridge.list([v_x, @bridge.value(0.11), @bridge.value(0.15)]),
                    @bridge.list([v_x, @bridge.value(0.24), @bridge.value(0.12)]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.26),
                      @bridge.value(-@bridge.number(@bridge.value(0.44))),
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
        @bridge.invoke(v_add, [
          @bridge.value("tester"),
          @bridge.value("测试仪与探针信号线"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.74))),
            @bridge.value(1.43),
            @bridge.value(-@bridge.number(@bridge.value(0.77))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.51))),
            @bridge.value(0.64),
            @bridge.value(3.15),
          ]),
          @bridge.value(
            "信号卡、同轴接口及连到探针头的线束。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("ATE instrumentation"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(1.03))),
                  @bridge.value(1.3),
                  @bridge.value(-@bridge.number(@bridge.value(0.41))),
                  @bridge.value(0.71),
                  @bridge.value(4),
                  @bridge.value(8),
                ])
                |> ignore
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_10255 = true
                  while true {
                    if first_10255 {
                      first_10255 = false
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
                          @bridge.compare(v_i, @bridge.value(5), "<"),
                        ),
                      ) {
                      break
                    }
                    let v_x : @bridge.V = @bridge.add(
                      @bridge.value(-@bridge.number(@bridge.value(1.24))),
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(@bridge.value(0.081)),
                      ),
                    )
                    @bridge.call(v_k, "line", [
                      if @bridge.truth(
                          @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                        ) {
                        @bridge.value("power")
                      } else {
                        @bridge.value("data")
                      },
                      @bridge.value(0.015),
                      @bridge.list([
                        v_x,
                        @bridge.value(1.49),
                        @bridge.value(-@bridge.number(@bridge.value(0.232))),
                      ]),
                      @bridge.list([
                        v_x,
                        @bridge.value(1.64),
                        @bridge.value(-@bridge.number(@bridge.value(0.27))),
                      ]),
                      @bridge.list([
                        v_x,
                        @bridge.value(1.95),
                        @bridge.value(-@bridge.number(@bridge.value(0.99))),
                      ]),
                      @bridge.list([
                        @bridge.value(0.65),
                        @bridge.value(1.95),
                        @bridge.value(-@bridge.number(@bridge.value(0.99))),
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
        @bridge.invoke(v_add, [
          @bridge.value("load"),
          @bridge.value("供片与维护接口"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.64))),
            @bridge.value(1.19),
            @bridge.value(-@bridge.number(@bridge.value(0.35))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.62))),
            @bridge.value(0.74),
            @bridge.value(3.18),
          ]),
          @bridge.value("供片分区、缓冲支座和底部接插面。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Prober loader hardware"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_10553 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.22))),
                      @bridge.value(-@bridge.number(@bridge.value(0.58))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_10553
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(0.86),
                    @bridge.value(0.097),
                    @bridge.value(0.59),
                    @bridge.value(0.4),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                }
                for
                  item_10624 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.3))),
                      @bridge.value(-@bridge.number(@bridge.value(0.84))),
                      @bridge.value(-@bridge.number(@bridge.value(0.4))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_10624
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.12),
                    @bridge.value(-@bridge.number(@bridge.value(0.63))),
                    @bridge.value(0.76),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("return"),
                  @bridge.value(-@bridge.number(@bridge.value(0.33))),
                  @bridge.value(0.67),
                  @bridge.value(0.11),
                  @bridge.value(6),
                  @bridge.value(0.192),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "WC-07",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_10764 : @bridge.V = arg_2
        let v_cup : @bridge.V = @bridge.get(group_10764, "cup")
        let v_nozzle : @bridge.V = @bridge.get(group_10764, "nozzle")
        @bridge.invoke(v_add, [
          @bridge.value("chuck"),
          @bridge.value("旋转卡盘与集液杯"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(0.62),
            @bridge.value(1.23),
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
          ]),
          @bridge.list([
            @bridge.value(0.54),
            @bridge.value(1.13),
            @bridge.value(2.91),
          ]),
          @bridge.value(
            "带边缘夹具的卡盘、杯口及下方旋转驱动。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_cup,
              @bridge.value("Spin cup and drive"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.263))),
                  @bridge.value(0),
                  @bridge.value(0.139),
                ])
                |> ignore
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(0.064),
                  @bridge.value(0),
                  @bridge.value(0.49),
                  @bridge.value(18),
                ])
                |> ignore
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_10973 = true
                  while true {
                    if first_10973 {
                      first_10973 = false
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
                          @bridge.compare(v_i, @bridge.value(6), "<"),
                        ),
                      ) {
                      break
                    }
                    let v_a : @bridge.V = @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ),
                        ),
                      ) /
                      @bridge.number(@bridge.value(3)),
                    )
                    let v_x : @bridge.V = @bridge.value(
                      @bridge.number(@bridge.value(0.378)) *
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                      ),
                    )
                    let v_z : @bridge.V = @bridge.value(
                      @bridge.number(@bridge.value(0.378)) *
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                      ),
                    )
                    @bridge.call(v_k, "box", [
                      @bridge.value("steel"),
                      v_x,
                      @bridge.value(0.117),
                      v_z,
                      @bridge.value(0.055),
                      @bridge.value(0.044),
                      @bridge.value(0.056),
                    ])
                    |> ignore
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("hex"),
                      @bridge.value("zinc"),
                      v_x,
                      @bridge.value(0.144),
                      v_z,
                      @bridge.value(0.012),
                      @bridge.value(0.014),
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
        @bridge.invoke(v_add, [
          @bridge.value("spray"),
          @bridge.value("扫掠喷臂与转轴"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.65),
            @bridge.value(1.6),
            @bridge.value(-@bridge.number(@bridge.value(0.98))),
          ]),
          @bridge.list([
            @bridge.value(0.64),
            @bridge.value(0.77),
            @bridge.value(2.79),
          ]),
          @bridge.value(
            "旋转接头、随摆臂移动的供液管和喷嘴。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_nozzle,
              @bridge.value("Moving spray arm"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(0.061),
                  @bridge.value(0.013),
                  @bridge.value(0.095),
                  @bridge.value("y"),
                ])
                |> ignore
                for
                  item_11342 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.045))),
                      @bridge.value(0.045),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_11342
                  @bridge.call(v_k, "line", [
                    @bridge.value("water"),
                    @bridge.value(0.015),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.087),
                      @bridge.value(0.033),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.081),
                      @bridge.value(0.49),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(-@bridge.number(@bridge.value(0.036))),
                      @bridge.value(0.59),
                    ]),
                  ])
                  |> ignore
                }
                for
                  item_11439 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(0.13),
                      @bridge.value(0.26),
                      @bridge.value(0.39),
                      @bridge.value(0.52),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_11439
                  @bridge.call(v_k, "box", [
                    @bridge.value("steel"),
                    @bridge.value(0),
                    @bridge.value(0.051),
                    v_z,
                    @bridge.value(0.118),
                    @bridge.value(0.037),
                    @bridge.value(0.036),
                  ])
                  |> ignore
                  @bridge.call(v_k, "cylinder", [
                    @bridge.value("hex"),
                    @bridge.value("zinc"),
                    @bridge.value(0.04),
                    @bridge.value(0.072),
                    v_z,
                    @bridge.value(0.011),
                    @bridge.value(0.014),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.079))),
                  @bridge.value(0.588),
                  @bridge.value(0.054),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("rinse"),
          @bridge.value("超纯水与排液管"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.44),
            @bridge.value(0.83),
            @bridge.value(-@bridge.number(@bridge.value(0.58))),
          ]),
          @bridge.list([
            @bridge.value(0.92),
            @bridge.value(0.93),
            @bridge.value(3.13),
          ]),
          @bridge.value(
            "供水和回收管口分开，排液从杯壁下方引出。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Rinse and drain manifold"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("water"),
                  @bridge.value(-@bridge.number(@bridge.value(0.37))),
                  @bridge.value(0.82),
                  @bridge.value(0.036),
                  @bridge.value(8),
                  @bridge.value(0.168),
                ])
                |> ignore
                for
                  item_11813 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.66))),
                      @bridge.value(0.62),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_11813
                  let v_start : @bridge.V = @bridge.list([
                    @bridge.add(v_x, @bridge.value(0.43)),
                    @bridge.value(1.18),
                    @bridge.value(-@bridge.number(@bridge.value(0.7))),
                  ])
                  @bridge.call(v_k, "line", [
                    @bridge.value("return"),
                    @bridge.value(0.041),
                    v_start,
                    @bridge.list([
                      @bridge.add(v_x, @bridge.value(0.43)),
                      @bridge.value(0.7),
                      @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.63),
                      @bridge.value(-@bridge.number(@bridge.value(1.18))),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_k, "flange", [
                    @bridge.add(v_x, @bridge.value(0.43)),
                    @bridge.value(0.798),
                    @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    @bridge.value(0.082),
                    @bridge.value("y"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(0.66),
                    @bridge.value(0.137),
                    @bridge.value(0.49),
                    @bridge.value(0.24),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("service"),
          @bridge.value("清洗模块分区与阀组"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.56))),
            @bridge.value(1.33),
            @bridge.value(-@bridge.number(@bridge.value(0.83))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.73))),
            @bridge.value(0.95),
            @bridge.value(3.25),
          ]),
          @bridge.value("隔离的清洗杯、阀组和防液挡板。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Wet process service bay"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(-@bridge.number(@bridge.value(0.66))),
                  @bridge.value(1.22),
                  @bridge.value(-@bridge.number(@bridge.value(0.7))),
                  @bridge.value(0.405),
                  @bridge.value(16),
                ])
                |> ignore
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(1.17))),
                  @bridge.value(1.55),
                  @bridge.value(-@bridge.number(@bridge.value(1.13))),
                  @bridge.value(0.41),
                  @bridge.value(4),
                  @bridge.value(5),
                ])
                |> ignore
                for
                  item_12270 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.36))),
                      @bridge.value(-@bridge.number(@bridge.value(0.1))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_12270
                  @bridge.call(v_k, "box", [
                    @bridge.value("zinc"),
                    v_x,
                    @bridge.value(1.45),
                    @bridge.value(-@bridge.number(@bridge.value(0.77))),
                    @bridge.value(0.042),
                    @bridge.value(0.56),
                    @bridge.value(0.83),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("return"),
                  @bridge.value(-@bridge.number(@bridge.value(0.95))),
                  @bridge.value(0.72),
                  @bridge.value(-@bridge.number(@bridge.value(1.24))),
                  @bridge.value(5),
                  @bridge.value(0.146),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "CT-08",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_12422 : @bridge.V = arg_2
        let v_shuttle : @bridge.V = @bridge.get(group_12422, "shuttle")
        let v_applicator : @bridge.V = @bridge.get(group_12422, "applicator")
        @bridge.invoke(v_add, [
          @bridge.value("transfer"),
          @bridge.value("轨道与传片滑台"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.57))),
            @bridge.value(1.22),
            @bridge.value(-@bridge.number(@bridge.value(0.31))),
          ]),
          @bridge.list([
            @bridge.value(0.53),
            @bridge.value(0.92),
            @bridge.value(3.22),
          ]),
          @bridge.value(
            "横向传片轨、编码条、移动叉和末端挡块。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Coat track rail"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_12581 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.27))),
                      @bridge.value(-@bridge.number(@bridge.value(0.17))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_12581
                  @bridge.call(v_k, "box", [
                    @bridge.value("frame"),
                    @bridge.value(0),
                    @bridge.value(1.076),
                    v_z,
                    @bridge.value(2.65),
                    @bridge.value(0.071),
                    @bridge.value(0.05),
                  ])
                  |> ignore
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_12670 = true
                  while true {
                    if first_12670 {
                      first_12670 = false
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
                          @bridge.compare(v_i, @bridge.value(18), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("hex"),
                      @bridge.value("zinc"),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(1.23))),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.144)),
                        ),
                      ),
                      @bridge.value(1.115),
                      v_z,
                      @bridge.value(0.012),
                      @bridge.value(0.016),
                    ])
                    |> ignore
                  }
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_shuttle,
              @bridge.value("Moving shuttle and blade supports"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(1.23),
                  @bridge.value(-@bridge.number(@bridge.value(0.054))),
                  @bridge.value(0.319),
                  @bridge.value(0.118),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.109))),
                  @bridge.value(1.23),
                  @bridge.value(-@bridge.number(@bridge.value(0.015))),
                  @bridge.value(4),
                  @bridge.value(0.066),
                ])
                |> ignore
                for
                  item_12930 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.071))),
                      @bridge.value(0.071),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_12930
                  @bridge.call(v_k, "box", [
                    @bridge.value("black"),
                    v_x,
                    @bridge.value(1.312),
                    @bridge.value(-@bridge.number(@bridge.value(0.58))),
                    @bridge.value(0.039),
                    @bridge.value(0.021),
                    @bridge.value(0.15),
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
        @bridge.invoke(v_add, [
          @bridge.value("coat"),
          @bridge.value("涂胶杯与分配头"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.71))),
            @bridge.value(1.41),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.59))),
            @bridge.value(0.83),
            @bridge.value(2.68),
          ]),
          @bridge.value("涂胶杯夹环、旋转驱动和移动点胶管。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Coat bowl"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(-@bridge.number(@bridge.value(0.78))),
                  @bridge.value(1.226),
                  @bridge.value(-@bridge.number(@bridge.value(0.65))),
                  @bridge.value(0.408),
                  @bridge.value(18),
                ])
                |> ignore
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(0.78))),
                  @bridge.value(0.99),
                  @bridge.value(-@bridge.number(@bridge.value(0.65))),
                  @bridge.value(0.132),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_applicator,
              @bridge.value("Moving dispense fittings"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "line", [
                  @bridge.value("power"),
                  @bridge.value(0.016),
                  @bridge.list([
                    @bridge.value(0.04),
                    @bridge.value(1.65),
                    @bridge.value(-@bridge.number(@bridge.value(1.25))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.046),
                    @bridge.value(1.645),
                    @bridge.value(-@bridge.number(@bridge.value(0.72))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.046),
                    @bridge.value(1.505),
                    @bridge.value(-@bridge.number(@bridge.value(0.72))),
                  ]),
                ])
                |> ignore
                for
                  item_13373 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.14))),
                      @bridge.value(-@bridge.number(@bridge.value(0.99))),
                      @bridge.value(-@bridge.number(@bridge.value(0.82))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_13373
                  @bridge.call(v_k, "box", [
                    @bridge.value("steel"),
                    @bridge.value(0),
                    @bridge.value(1.636),
                    v_z,
                    @bridge.value(0.115),
                    @bridge.value(0.026),
                    @bridge.value(0.034),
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
        @bridge.invoke(v_add, [
          @bridge.value("bake"),
          @bridge.value("烘烤层架与热板"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.03),
            @bridge.value(1.97),
            @bridge.value(-@bridge.number(@bridge.value(1.11))),
          ]),
          @bridge.list([
            @bridge.value(0.57),
            @bridge.value(0.74),
            @bridge.value(3.18),
          ]),
          @bridge.value("堆叠热板托架、温控接头和层间导向。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Bake and chill module stack"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_13597 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.63))),
                      @bridge.value(0.47),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_13597
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_13623 = true
                  while true {
                    if first_13623 {
                      first_13623 = false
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
                          @bridge.compare(v_i, @bridge.value(4), "<"),
                        ),
                      ) {
                      break
                    }
                    let v_y : @bridge.V = @bridge.add(
                      @bridge.value(1.705),
                      @bridge.value(
                        @bridge.number(v_i) * @bridge.number(@bridge.value(0.2)),
                      ),
                    )
                    @bridge.call(v_k, "plate", [
                      v_x,
                      v_y,
                      @bridge.value(-@bridge.number(@bridge.value(0.831))),
                      @bridge.value(0.77),
                      @bridge.value(0.114),
                      @bridge.value("steel"),
                    ])
                    |> ignore
                    @bridge.call(v_k, "connectors", [
                      @bridge.value(
                        @bridge.number(v_x) -
                        @bridge.number(@bridge.value(0.29)),
                      ),
                      v_y,
                      @bridge.value(-@bridge.number(@bridge.value(0.789))),
                      @bridge.value(8),
                      @bridge.value(0.075),
                    ])
                    |> ignore
                    @bridge.call(v_k, "box", [
                      @bridge.value("display"),
                      @bridge.add(v_x, @bridge.value(0.308)),
                      v_y,
                      @bridge.value(-@bridge.number(@bridge.value(0.788))),
                      @bridge.value(0.074),
                      @bridge.value(0.02),
                      @bridge.value(0.014),
                    ])
                    |> ignore
                  }
                }
                @bridge.invoke(v_chuck.val, [
                  v_k,
                  @bridge.value(0.3),
                  @bridge.value(1.255),
                  @bridge.value(-@bridge.number(@bridge.value(0.91))),
                  @bridge.value(0.387),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("develop"),
          @bridge.value("显影杯与废液支路"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.95),
            @bridge.value(1.13),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(0.81),
            @bridge.value(0.94),
            @bridge.value(2.83),
          ]),
          @bridge.value("显影杯、独立集液口和废液阀组。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Develop bowl and effluent"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0.95),
                  @bridge.value(1.228),
                  @bridge.value(-@bridge.number(@bridge.value(0.65))),
                  @bridge.value(0.413),
                  @bridge.value(18),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(1.36),
                  @bridge.value(0.992),
                  @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  @bridge.value(0.092),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("return"),
                  @bridge.value(0.036),
                  @bridge.list([
                    @bridge.value(1.36),
                    @bridge.value(1.07),
                    @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  ]),
                  @bridge.list([
                    @bridge.value(1.36),
                    @bridge.value(0.65),
                    @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.83),
                    @bridge.value(0.64),
                    @bridge.value(-@bridge.number(@bridge.value(1.26))),
                  ]),
                ])
                |> ignore
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("return"),
                  @bridge.value(0.45),
                  @bridge.value(0.76),
                  @bridge.value(0.121),
                  @bridge.value(6),
                  @bridge.value(0.149),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "IM-09",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_14242 : @bridge.V = arg_2
        let v_extraction : @bridge.V = @bridge.get(group_14242, "extraction")
        let v_separator : @bridge.V = @bridge.get(group_14242, "separator")
        @bridge.invoke(v_add, [
          @bridge.value("source"),
          @bridge.value("离子源与抽取电极"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.16))),
            @bridge.value(1.98),
            @bridge.value(-@bridge.number(@bridge.value(0.84))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.57))),
            @bridge.value(0.66),
            @bridge.value(2.79),
          ]),
          @bridge.value("源盒支撑、抽取级固定环和电源馈通。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Source body and feedthroughs"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(1.38))),
                  @bridge.value(1.94),
                  @bridge.value(-@bridge.number(@bridge.value(0.625))),
                  @bridge.value(0.37),
                  @bridge.value(0.37),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(1.37))),
                  @bridge.value(2.048),
                  @bridge.value(-@bridge.number(@bridge.value(0.59))),
                  @bridge.value(0.109),
                ])
                |> ignore
                for
                  item_14507 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(1.63),
                      @bridge.value(1.77),
                      @bridge.value(2.24),
                    ]),
                  ) {
                  let v_y : @bridge.V = item_14507
                  @bridge.call(v_k, "plate", [
                    @bridge.value(-@bridge.number(@bridge.value(1.34))),
                    v_y,
                    @bridge.value(-@bridge.number(@bridge.value(0.68))),
                    @bridge.value(0.32),
                    @bridge.value(0.104),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("power"),
                  @bridge.value(-@bridge.number(@bridge.value(1.48))),
                  @bridge.value(1.32),
                  @bridge.value(-@bridge.number(@bridge.value(0.23))),
                  @bridge.value(4),
                  @bridge.value(0.126),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_extraction,
              @bridge.value("Extraction stage mounts"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_14692 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.31))),
                      @bridge.value(-@bridge.number(@bridge.value(1.14))),
                      @bridge.value(-@bridge.number(@bridge.value(0.98))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_14692
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(2.1),
                    @bridge.value(-@bridge.number(@bridge.value(0.784))),
                    @bridge.value(0.122),
                    @bridge.value(0.219),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("power"),
                    @bridge.value(0.016),
                    @bridge.list([
                      v_x,
                      @bridge.value(2.19),
                      @bridge.value(-@bridge.number(@bridge.value(0.8))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(2.33),
                      @bridge.value(-@bridge.number(@bridge.value(1.14))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(2.33),
                      @bridge.value(-@bridge.number(@bridge.value(1.32))),
                    ]),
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
        @bridge.invoke(v_add, [
          @bridge.value("analyzer"),
          @bridge.value("分析磁铁与束流选择"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.56))),
            @bridge.value(1.75),
            @bridge.value(-@bridge.number(@bridge.value(0.84))),
          ]),
          @bridge.list([
            @bridge.value(0.26),
            @bridge.value(0.77),
            @bridge.value(3.01),
          ]),
          @bridge.value(
            "弯转段磁极支架、冷却接头和被截获束流端。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Analyzer magnet and pole support"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_15031 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.19))),
                      @bridge.value(-@bridge.number(@bridge.value(0.63))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_15031
                  @bridge.call(v_k, "box", [
                    @bridge.value("frame"),
                    @bridge.value(-@bridge.number(@bridge.value(0.6))),
                    @bridge.value(1.7),
                    v_z,
                    @bridge.value(0.53),
                    @bridge.value(0.49),
                    @bridge.value(0.16),
                  ])
                  |> ignore
                  {
                    let mut v_i : @bridge.V = @bridge.value(0)
                    let mut first_15121 = true
                    while true {
                      if first_15121 {
                        first_15121 = false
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
                            @bridge.compare(v_i, @bridge.value(14), "<"),
                          ),
                        ) {
                        break
                      }
                      @bridge.call(v_k, "box", [
                        @bridge.value("brass"),
                        @bridge.add(
                          @bridge.value(-@bridge.number(@bridge.value(0.847))),
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.036)),
                          ),
                        ),
                        @bridge.value(1.927),
                        v_z,
                        @bridge.value(0.018),
                        @bridge.value(0.059),
                        @bridge.value(0.116),
                      ])
                      |> ignore
                    }
                  }
                  @bridge.call(v_k, "plate", [
                    @bridge.value(-@bridge.number(@bridge.value(0.62))),
                    @bridge.value(1.49),
                    @bridge.add(v_z, @bridge.value(0.09)),
                    @bridge.value(0.47),
                    @bridge.value(0.161),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(0.31))),
                  @bridge.value(1.53),
                  @bridge.value(-@bridge.number(@bridge.value(0.85))),
                  @bridge.value(0.121),
                  @bridge.value("x"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_separator,
              @bridge.value("Rejected beam collector"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(0.19))),
                  @bridge.value(1.94),
                  @bridge.value(-@bridge.number(@bridge.value(0.282))),
                  @bridge.value(0.095),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  @bridge.value(1.78),
                  @bridge.value(-@bridge.number(@bridge.value(0.35))),
                  @bridge.value(0.22),
                  @bridge.value(0.139),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("scan"),
          @bridge.value("扫描端站与晶圆座"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.77),
            @bridge.value(1.37),
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
          ]),
          @bridge.list([
            @bridge.value(0.73),
            @bridge.value(0.89),
            @bridge.value(2.89),
          ]),
          @bridge.value("承片台、平移基座和扫描接口。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("End station mechanics"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_chuck.val, [
                  v_k,
                  @bridge.value(0.81),
                  @bridge.value(1.256),
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                  @bridge.value(0.399),
                ])
                |> ignore
                for
                  item_15619 in @bridge.entries(
                    @bridge.list([@bridge.value(0.43), @bridge.value(1.18)]),
                  ) {
                  let v_x : @bridge.V = item_15619
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.082),
                    @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    @bridge.value(0.78),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(1.19),
                  @bridge.value(1.108),
                  @bridge.value(-@bridge.number(@bridge.value(1.14))),
                  @bridge.value(0.095),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0.31),
                  @bridge.value(1.53),
                  @bridge.value(-@bridge.number(@bridge.value(0.8))),
                  @bridge.value(0.11),
                  @bridge.value("x"),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0.51),
                  @bridge.value(1.52),
                  @bridge.value(-@bridge.number(@bridge.value(0.82))),
                  @bridge.value(0.1),
                  @bridge.value("z"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("vacuum"),
          @bridge.value("真空管线与维护区"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.32),
            @bridge.value(0.8),
            @bridge.value(-@bridge.number(@bridge.value(0.85))),
          ]),
          @bridge.list([
            @bridge.value(0.68),
            @bridge.value(1.04),
            @bridge.value(3.29),
          ]),
          @bridge.value(
            "可拆卸抽气段、支架、压力测点和辅助机柜。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Implanter vacuum services"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(0.05))),
                  @bridge.value(0.76),
                  @bridge.value(0.071),
                  @bridge.value(0.92),
                  @bridge.value(4),
                  @bridge.value(6),
                ])
                |> ignore
                for
                  item_15968 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.08))),
                      @bridge.value(-@bridge.number(@bridge.value(0.19))),
                      @bridge.value(0.71),
                      @bridge.value(1.39),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_15968
                  @bridge.call(v_k, "flange", [
                    v_x,
                    @bridge.value(1.14),
                    @bridge.value(-@bridge.number(@bridge.value(1.15))),
                    @bridge.value(0.103),
                    @bridge.value("y"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "line", [
                    @bridge.value("return"),
                    @bridge.value(0.041),
                    @bridge.list([
                      v_x,
                      @bridge.value(1.18),
                      @bridge.value(-@bridge.number(@bridge.value(1.15))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.72),
                      @bridge.value(-@bridge.number(@bridge.value(1.15))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.53),
                      @bridge.value(-@bridge.number(@bridge.value(1.39))),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(0.71),
                    @bridge.value(-@bridge.number(@bridge.value(0.85))),
                    @bridge.value(0.154),
                    @bridge.value(0.15),
                  ])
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
    (
      "CP-10",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_16202 : @bridge.V = arg_2
        let v_pad : @bridge.V = @bridge.get(group_16202, "pad")
        let v_spindle : @bridge.V = @bridge.get(group_16202, "spindle")
        let v_cleaner : @bridge.V = @bridge.get(group_16202, "cleaner")
        let v_brushes : @bridge.V = @bridge.get(group_16202, "brushes")
        let v_conditioner : @bridge.V = @bridge.get(group_16202, "conditioner")
        @bridge.invoke(v_add, [
          @bridge.value("head"),
          @bridge.value("载头与压接"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(0.65),
            @bridge.value(1.47),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(0.57),
            @bridge.value(0.88),
            @bridge.value(2.76),
          ]),
          @bridge.value("随载头转动的固定环、压接座和轴套。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_spindle,
              @bridge.value("Rotating carrier head"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(0.069),
                  @bridge.value(0),
                  @bridge.value(0.32),
                  @bridge.value(18),
                ])
                |> ignore
                @bridge.call(v_k, "cylinder", [
                  @bridge.value("tube"),
                  @bridge.value("steel"),
                  @bridge.value(0),
                  @bridge.value(0.071),
                  @bridge.value(0),
                  @bridge.value(0.243),
                  @bridge.value(0.083),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(0.152),
                  @bridge.value(0),
                  @bridge.value(0.138),
                  @bridge.value("y"),
                ])
                |> ignore
                for
                  item_16497 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.28))),
                      @bridge.value(0.28),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_16497
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(0.045),
                    @bridge.value(0.087),
                    @bridge.value(0.115),
                    @bridge.value(0.095),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("platen"),
          @bridge.value("抛光盘与垫环"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.65),
            @bridge.value(1.21),
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
          ]),
          @bridge.list([
            @bridge.value(0.69),
            @bridge.value(1.06),
            @bridge.value(2.79),
          ]),
          @bridge.value("固定驱动、传动轴、旋转盘和垫环。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Fixed platen motor"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(0.65),
                  @bridge.value(0.919),
                  @bridge.value(-@bridge.number(@bridge.value(0.66))),
                  @bridge.value(0.206),
                ])
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_pad,
              @bridge.value("Rotating polishing platen"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(0.121),
                  @bridge.value(0),
                  @bridge.value(0.614),
                  @bridge.value(28),
                ])
                |> ignore
                @bridge.call(v_k, "cylinder", [
                  @bridge.value("tube"),
                  @bridge.value("steel"),
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.054))),
                  @bridge.value(0),
                  @bridge.value(0.081),
                  @bridge.value(0.106),
                ])
                |> ignore
                for
                  item_16867 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.32))),
                      @bridge.value(0.32),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_16867
                  @bridge.call(v_k, "box", [
                    @bridge.value("body"),
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.091))),
                    @bridge.value(0.45),
                    @bridge.value(0.184),
                    @bridge.value(0.07),
                    @bridge.value(0.088),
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
        @bridge.invoke(v_add, [
          @bridge.value("slurry"),
          @bridge.value("浆料与抛光垫修整"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(1.02),
            @bridge.value(1.42),
            @bridge.value(-@bridge.number(@bridge.value(0.68))),
          ]),
          @bridge.list([
            @bridge.value(0.78),
            @bridge.value(0.86),
            @bridge.value(2.83),
          ]),
          @bridge.value("修整盘末端接头和独立浆料供给。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Slurry delivery"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("water"),
                  @bridge.value(0.34),
                  @bridge.value(0.77),
                  @bridge.value(0.077),
                  @bridge.value(6),
                  @bridge.value(0.146),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("water"),
                  @bridge.value(0.019),
                  @bridge.list([
                    @bridge.value(1.26),
                    @bridge.value(0.98),
                    @bridge.value(-@bridge.number(@bridge.value(1.29))),
                  ]),
                  @bridge.list([
                    @bridge.value(1.34),
                    @bridge.value(1.53),
                    @bridge.value(-@bridge.number(@bridge.value(1.24))),
                  ]),
                  @bridge.list([
                    @bridge.value(1.29),
                    @bridge.value(1.5),
                    @bridge.value(-@bridge.number(@bridge.value(0.94))),
                  ]),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(1.34),
                  @bridge.value(1.35),
                  @bridge.value(-@bridge.number(@bridge.value(1.26))),
                  @bridge.value(0.074),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_conditioner,
              @bridge.value("Conditioner bearing and arm"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(0.62))),
                  @bridge.value(-@bridge.number(@bridge.value(0.006))),
                  @bridge.value(0.035),
                  @bridge.value(0.087),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.call(v_k, "plate", [
                  @bridge.value(-@bridge.number(@bridge.value(0.34))),
                  @bridge.value(0.032),
                  @bridge.value(0.078),
                  @bridge.value(0.19),
                  @bridge.value(0.081),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("data"),
                  @bridge.value(0.011),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.05))),
                    @bridge.value(0.055),
                    @bridge.value(0.05),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.4))),
                    @bridge.value(0.06),
                    @bridge.value(0.05),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.59))),
                    @bridge.value(-@bridge.number(@bridge.value(0.005))),
                    @bridge.value(0.04),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("scrub"),
          @bridge.value("上下刷辊与清洗"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.8))),
            @bridge.value(1.34),
            @bridge.value(-@bridge.number(@bridge.value(0.67))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.49))),
            @bridge.value(0.99),
            @bridge.value(2.88),
          ]),
          @bridge.value("双辊端轴、刷毛轮廓与集液管路。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_cleaner,
              @bridge.value("Roller cleaning head"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_17636 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.32))),
                      @bridge.value(0.32),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_17636
                  @bridge.call(v_k, "plate", [
                    @bridge.value(0),
                    @bridge.value(0.06),
                    v_z,
                    @bridge.value(0.2),
                    @bridge.value(0.255),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            for item_17713 in @bridge.entries(v_brushes) {
              let v_brush : @bridge.V = item_17713
              @bridge.invoke(v_on, [
                v_brush,
                @bridge.value("Driven scrub roller"),
                @bridge.value((v_k : @bridge.V) => {
                  for
                    item_17784 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.301))),
                        @bridge.value(0.301),
                      ]),
                    ) {
                    let v_z : @bridge.V = item_17784
                    @bridge.call(v_k, "flange", [
                      @bridge.value(0),
                      @bridge.value(0),
                      v_z,
                      @bridge.value(0.051),
                    ])
                    |> ignore
                  }
                  {
                    let mut v_i : @bridge.V = @bridge.value(0)
                    let mut first_17842 = true
                    while true {
                      if first_17842 {
                        first_17842 = false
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
                            @bridge.compare(v_i, @bridge.value(7), "<"),
                          ),
                        ) {
                        break
                      }
                      @bridge.call(v_k, "cylinder", [
                        @bridge.value("tube"),
                        @bridge.value("body"),
                        @bridge.value(0),
                        @bridge.value(0),
                        @bridge.add(
                          @bridge.value(-@bridge.number(@bridge.value(0.23))),
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.077)),
                          ),
                        ),
                        @bridge.value(0.073),
                        @bridge.value(0.022),
                        @bridge.value("z"),
                      ])
                      |> ignore
                    }
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
            }
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Cleaner drain"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(0.45))),
                  @bridge.value(1.043),
                  @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  @bridge.value(0.098),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("return"),
                  @bridge.value(0.04),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.45))),
                    @bridge.value(1.05),
                    @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.45))),
                    @bridge.value(0.72),
                    @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.28))),
                    @bridge.value(0.66),
                    @bridge.value(-@bridge.number(@bridge.value(1.16))),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "PK-11",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_18133 : @bridge.V = arg_2
        let v_dicing_table : @bridge.V = @bridge.get(group_18133, "dicingTable")
        let v_clamps : @bridge.V = @bridge.get(group_18133, "clamps")
        let v_saws : @bridge.V = @bridge.get(group_18133, "saws")
        let v_head : @bridge.V = @bridge.get(group_18133, "head")
        @bridge.invoke(v_add, [
          @bridge.value("table"),
          @bridge.value("环形夹具与走刀平台"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
            @bridge.value(1.22),
            @bridge.value(-@bridge.number(@bridge.value(0.64))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.46))),
            @bridge.value(1.01),
            @bridge.value(2.82),
          ]),
          @bridge.value(
            "夹具随台面移动，夹爪、导轨与标记随各自机构运动。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Dicing stage rails"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_18311 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.15))),
                      @bridge.value(-@bridge.number(@bridge.value(0.26))),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_18311
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.079),
                    @bridge.value(-@bridge.number(@bridge.value(0.66))),
                    @bridge.value(1.19),
                  ])
                  |> ignore
                }
                @bridge.invoke(v_motor.val, [
                  v_k,
                  @bridge.value(-@bridge.number(@bridge.value(1.2))),
                  @bridge.value(1.08),
                  @bridge.value(-@bridge.number(@bridge.value(1.28))),
                  @bridge.value(0.093),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_dicing_table,
              @bridge.value("Travelling dicing table"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(1.219),
                  @bridge.value(0),
                  @bridge.value(0.43),
                  @bridge.value(24),
                ])
              }),
            ])
            |> ignore
            for item_18505 in @bridge.entries(v_clamps) {
              let v_clamp : @bridge.V = item_18505
              @bridge.invoke(v_on, [
                v_clamp,
                @bridge.value("Moving clamp"),
                @bridge.value((v_k : @bridge.V) => {
                  @bridge.call(v_k, "plate", [
                    @bridge.value(0),
                    @bridge.value(0.026),
                    @bridge.value(0.116),
                    @bridge.value(0.113),
                    @bridge.value(0.116),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                  for
                    item_18616 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.066))),
                        @bridge.value(0.066),
                      ]),
                    ) {
                    let v_z : @bridge.V = item_18616
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("hex"),
                      @bridge.value("zinc"),
                      @bridge.value(0),
                      @bridge.value(0.069),
                      v_z,
                      @bridge.value(0.013),
                      @bridge.value(0.02),
                    ])
                    |> ignore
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
        @bridge.invoke(v_add, [
          @bridge.value("spindles"),
          @bridge.value("对置主轴与冷却喷嘴"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
            @bridge.value(1.5),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.57))),
            @bridge.value(0.76),
            @bridge.value(2.9),
          ]),
          @bridge.value(
            "两组对置主轴设有轴承罩、紧固环和冷却支管，台面从下方通过。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            for
              item_18817 in @bridge.entries(@bridge.call(v_saws, "entries", [])) {
              let group_18827 : @bridge.V = item_18817
              let v_i : @bridge.V = @bridge.get(group_18827, "0")
              let v_saw : @bridge.V = @bridge.get(group_18827, "1")
              @bridge.invoke(v_on, [
                @bridge.get(v_saw, "head"),
                @bridge.add(
                  @bridge.value("Driven spindle "),
                  @bridge.add(v_i, @bridge.value(1)),
                ),
                @bridge.value((v_k : @bridge.V) => {
                  let v_side : @bridge.V = if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                    ) {
                    @bridge.value(-@bridge.number(@bridge.value(1)))
                  } else {
                    @bridge.value(1)
                  }
                  @bridge.call(v_k, "flange", [
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.157)),
                    ),
                    @bridge.value(0),
                    @bridge.value(0),
                    @bridge.value(0.112),
                    @bridge.value("x"),
                  ])
                  |> ignore
                  @bridge.call(v_k, "plate", [
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.203)),
                    ),
                    @bridge.value(0.042),
                    @bridge.value(0.131),
                    @bridge.value(0.213),
                    @bridge.value(0.193),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                  for
                    item_19031 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.083))),
                        @bridge.value(0.083),
                      ]),
                    ) {
                    let v_z : @bridge.V = item_19031
                    @bridge.call(v_k, "line", [
                      @bridge.value("water"),
                      @bridge.value(0.015),
                      @bridge.list([
                        @bridge.value(
                          @bridge.number(v_side) *
                          @bridge.number(@bridge.value(0.21)),
                        ),
                        @bridge.value(0.13),
                        v_z,
                      ]),
                      @bridge.list([
                        @bridge.value(
                          @bridge.number(v_side) *
                          @bridge.number(@bridge.value(0.032)),
                        ),
                        @bridge.value(0.13),
                        v_z,
                      ]),
                      @bridge.list([
                        @bridge.value(0),
                        @bridge.value(-@bridge.number(@bridge.value(0.021))),
                        v_z,
                      ]),
                    ])
                    |> ignore
                  }
                  for
                    item_19136 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(0.13),
                        @bridge.value(0.17),
                        @bridge.value(0.21),
                        @bridge.value(0.25),
                      ]),
                    ) {
                    let v_x : @bridge.V = item_19136
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("tube"),
                      @bridge.value("body"),
                      @bridge.value(
                        @bridge.number(v_side) * @bridge.number(v_x),
                      ),
                      @bridge.value(0),
                      @bridge.value(0),
                      @bridge.value(0.091),
                      @bridge.value(0.013),
                      @bridge.value("x"),
                    ])
                    |> ignore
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
        @bridge.invoke(v_add, [
          @bridge.value("bond"),
          @bridge.value("贴装头与真空拾取"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.36),
            @bridge.value(1.59),
            @bridge.value(-@bridge.number(@bridge.value(0.68))),
          ]),
          @bridge.list([
            @bridge.value(0.39),
            @bridge.value(0.93),
            @bridge.value(3.13),
          ]),
          @bridge.value(
            "移动拾取头、真空接管和贴装基板导向。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_head,
              @bridge.value("Moving die attach head"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(0.186),
                  @bridge.value(0.093),
                  @bridge.value(0.3),
                  @bridge.value(0.179),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.056))),
                  @bridge.value(0.012),
                  @bridge.value(0.084),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.105))),
                  @bridge.value(0.177),
                  @bridge.value(0.138),
                  @bridge.value(5),
                  @bridge.value(0.051),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("return"),
                  @bridge.value(0.017),
                  @bridge.list([
                    @bridge.value(0.059),
                    @bridge.value(0.256),
                    @bridge.value(-@bridge.number(@bridge.value(0.19))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.155),
                    @bridge.value(0.123),
                    @bridge.value(-@bridge.number(@bridge.value(0.033))),
                  ]),
                  @bridge.list([
                    @bridge.value(0.09),
                    @bridge.value(-@bridge.number(@bridge.value(0.115))),
                    @bridge.value(0.015),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Substrate nest"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_19640 in @bridge.entries(
                    @bridge.list([@bridge.value(0.63), @bridge.value(1.33)]),
                  ) {
                  let v_x : @bridge.V = item_19640
                  @bridge.invoke(v_rail.val, [
                    v_k,
                    v_x,
                    @bridge.value(1.192),
                    @bridge.value(-@bridge.number(@bridge.value(0.65))),
                    @bridge.value(0.71),
                  ])
                  |> ignore
                }
                @bridge.call(v_k, "plate", [
                  @bridge.value(0.99),
                  @bridge.value(1.105),
                  @bridge.value(-@bridge.number(@bridge.value(0.312))),
                  @bridge.value(0.52),
                  @bridge.value(0.122),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(0.78),
                  @bridge.value(1.105),
                  @bridge.value(-@bridge.number(@bridge.value(0.268))),
                  @bridge.value(7),
                  @bridge.value(0.063),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("service"),
          @bridge.value("切割排液与贴装机电控"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.22),
            @bridge.value(0.83),
            @bridge.value(-@bridge.number(@bridge.value(0.43))),
          ]),
          @bridge.list([
            @bridge.value(0.7),
            @bridge.value(0.83),
            @bridge.value(3.22),
          ]),
          @bridge.value(
            "切割侧排液接口、真空馈通和维护接线。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Dicer and bonder services"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_manifold.val, [
                  v_k,
                  @bridge.value("water"),
                  @bridge.value(-@bridge.number(@bridge.value(1.38))),
                  @bridge.value(0.73),
                  @bridge.value(0.124),
                  @bridge.value(7),
                  @bridge.value(0.127),
                ])
                |> ignore
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(0.93),
                  @bridge.value(0.76),
                  @bridge.value(0.04),
                  @bridge.value(1.03),
                  @bridge.value(3),
                  @bridge.value(8),
                ])
                |> ignore
                @bridge.call(v_k, "line", [
                  @bridge.value("return"),
                  @bridge.value(0.042),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.32))),
                    @bridge.value(1.1),
                    @bridge.value(-@bridge.number(@bridge.value(0.68))),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1.34))),
                    @bridge.value(0.67),
                    @bridge.value(-@bridge.number(@bridge.value(0.68))),
                  ]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.82))),
                    @bridge.value(0.56),
                    @bridge.value(-@bridge.number(@bridge.value(1.35))),
                  ]),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(-@bridge.number(@bridge.value(1.34))),
                  @bridge.value(0.72),
                  @bridge.value(-@bridge.number(@bridge.value(0.67))),
                  @bridge.value(0.085),
                  @bridge.value("y"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "FT-12",
      @bridge.value((v_add : @bridge.V, v_base : @bridge.V, arg_2 : @bridge.V) => {
        let group_20169 : @bridge.V = arg_2
        let v_trays : @bridge.V = @bridge.get(group_20169, "trays")
        let v_arm : @bridge.V = @bridge.get(group_20169, "arm")
        @bridge.invoke(v_add, [
          @bridge.value("transport"),
          @bridge.value("上料、分选与托盘"),
          @bridge.value(2),
          @bridge.list([
            @bridge.value(0.44),
            @bridge.value(1.25),
            @bridge.value(-@bridge.number(@bridge.value(0.63))),
          ]),
          @bridge.list([
            @bridge.value(0.58),
            @bridge.value(1.07),
            @bridge.value(3.27),
          ]),
          @bridge.value(
            "输入、合格与复核托盘分别有导向和定位销。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_trays,
              @bridge.value("Carrier trays and stops"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_20321 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(1.1))),
                        @bridge.value(0),
                      ]),
                      @bridge.list([
                        @bridge.value(1.1),
                        @bridge.value(-@bridge.number(@bridge.value(0.32))),
                      ]),
                      @bridge.list([@bridge.value(1.1), @bridge.value(0.29)]),
                    ]),
                  ) {
                  let group_20331 : @bridge.V = item_20321
                  let v_x : @bridge.V = @bridge.get(group_20331, "0")
                  let v_z : @bridge.V = @bridge.get(group_20331, "1")
                  for
                    item_20385 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.35))),
                        @bridge.value(0.35),
                      ]),
                    ) {
                    let v_dx : @bridge.V = item_20385
                    @bridge.call(v_k, "box", [
                      @bridge.value("steel"),
                      @bridge.add(v_x, v_dx),
                      @bridge.value(0.046),
                      v_z,
                      @bridge.value(0.047),
                      @bridge.value(0.103),
                      @bridge.value(0.49),
                    ])
                    |> ignore
                    for
                      item_20476 in @bridge.entries(
                        @bridge.list([
                          @bridge.value(-@bridge.number(@bridge.value(0.2))),
                          @bridge.value(0.2),
                        ]),
                      ) {
                      let v_dz : @bridge.V = item_20476
                      @bridge.call(v_k, "cylinder", [
                        @bridge.value("hex"),
                        @bridge.value("zinc"),
                        @bridge.add(v_x, v_dx),
                        @bridge.value(0.103),
                        @bridge.add(v_z, v_dz),
                        @bridge.value(0.016),
                        @bridge.value(0.019),
                      ])
                      |> ignore
                    }
                  }
                  for
                    item_20572 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(0.235))),
                        @bridge.value(0.235),
                      ]),
                    ) {
                    let v_dz : @bridge.V = item_20572
                    @bridge.call(v_k, "box", [
                      @bridge.value("steel"),
                      v_x,
                      @bridge.value(0.059),
                      @bridge.add(v_z, v_dz),
                      @bridge.value(0.62),
                      @bridge.value(0.065),
                      @bridge.value(0.043),
                    ])
                    |> ignore
                  }
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.018))),
                    @bridge.add(v_z, @bridge.value(0.266)),
                    @bridge.value(0.51),
                    @bridge.value(0.108),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("handler"),
          @bridge.value("取放横梁与压接头"),
          @bridge.value(0),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.42))),
            @bridge.value(1.63),
            @bridge.value(-@bridge.number(@bridge.value(0.71))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.54))),
            @bridge.value(0.94),
            @bridge.value(3.33),
          ]),
          @bridge.value(
            "取放头沿横梁运动，夹持机构和气管随头移动。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Handler gantry and track"),
              @bridge.value((v_k : @bridge.V) => {
                for
                  item_20850 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.91))),
                      @bridge.value(-@bridge.number(@bridge.value(0.7))),
                    ]),
                  ) {
                  let v_z : @bridge.V = item_20850
                  @bridge.call(v_k, "box", [
                    @bridge.value("steel"),
                    @bridge.value(0),
                    @bridge.value(1.985),
                    v_z,
                    @bridge.value(2.87),
                    @bridge.value(0.058),
                    @bridge.value(0.068),
                  ])
                  |> ignore
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_20940 = true
                  while true {
                    if first_20940 {
                      first_20940 = false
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
                          @bridge.compare(v_i, @bridge.value(15), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "cylinder", [
                      @bridge.value("hex"),
                      @bridge.value("zinc"),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(1.29))),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.183)),
                        ),
                      ),
                      @bridge.value(2.024),
                      v_z,
                      @bridge.value(0.012),
                      @bridge.value(0.018),
                    ])
                    |> ignore
                  }
                }
                for
                  item_21036 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(1.39))),
                      @bridge.value(1.39),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_21036
                  @bridge.call(v_k, "plate", [
                    v_x,
                    @bridge.value(1.75),
                    @bridge.value(-@bridge.number(@bridge.value(0.62))),
                    @bridge.value(0.15),
                    @bridge.value(0.5),
                    @bridge.value("steel"),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.invoke(v_on, [
              v_arm,
              @bridge.value("Moving pick head"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(0.17),
                  @bridge.value(0.194),
                  @bridge.value(0.24),
                  @bridge.value(0.231),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "flange", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.043))),
                  @bridge.value(0),
                  @bridge.value(0.067),
                  @bridge.value("y"),
                ])
                |> ignore
                for
                  item_21241 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.11))),
                      @bridge.value(0.11),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_21241
                  @bridge.call(v_k, "line", [
                    @bridge.value("return"),
                    @bridge.value(0.015),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.25),
                      @bridge.value(-@bridge.number(@bridge.value(0.06))),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.value(0.125),
                      @bridge.value(0.019),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) *
                        @bridge.number(@bridge.value(0.51)),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(0.081))),
                      @bridge.value(0.019),
                    ]),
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
        @bridge.invoke(v_add, [
          @bridge.value("socket"),
          @bridge.value("测试插座与接口板"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(1.35),
            @bridge.value(-@bridge.number(@bridge.value(0.69))),
          ]),
          @bridge.list([
            @bridge.value(0.51),
            @bridge.value(0.88),
            @bridge.value(2.64),
          ]),
          @bridge.value("插座固定件、载板和测试头连接座。"),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("Test socket and interface board"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.call(v_k, "box", [
                  @bridge.value("frame"),
                  @bridge.value(0),
                  @bridge.value(1.265),
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                  @bridge.value(0.47),
                  @bridge.value(0.068),
                  @bridge.value(0.44),
                ])
                |> ignore
                @bridge.call(v_k, "boltCircle", [
                  @bridge.value(0),
                  @bridge.value(1.314),
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                  @bridge.value(0.168),
                  @bridge.value(12),
                ])
                |> ignore
                for
                  item_21579 in @bridge.entries(
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.09))),
                      @bridge.value(0.09),
                    ]),
                  ) {
                  let v_x : @bridge.V = item_21579
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_21605 = true
                  while true {
                    if first_21605 {
                      first_21605 = false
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
                          @bridge.compare(v_i, @bridge.value(8), "<"),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_k, "box", [
                      @bridge.value("brass"),
                      v_x,
                      @bridge.value(1.329),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(0.77))),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(0.023)),
                        ),
                      ),
                      @bridge.value(0.021),
                      @bridge.value(0.012),
                      @bridge.value(0.01),
                    ])
                    |> ignore
                  }
                }
                @bridge.call(v_k, "plate", [
                  @bridge.value(0),
                  @bridge.value(1.205),
                  @bridge.value(-@bridge.number(@bridge.value(0.447))),
                  @bridge.value(0.36),
                  @bridge.value(0.132),
                  @bridge.value("steel"),
                ])
                |> ignore
                @bridge.call(v_k, "connectors", [
                  @bridge.value(-@bridge.number(@bridge.value(0.153))),
                  @bridge.value(1.194),
                  @bridge.value(-@bridge.number(@bridge.value(0.409))),
                  @bridge.value(7),
                  @bridge.value(0.05),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          }),
        ])
        |> ignore
        @bridge.invoke(v_add, [
          @bridge.value("ate"),
          @bridge.value("自动测试设备与连线"),
          @bridge.value(1),
          @bridge.list([
            @bridge.value(0.02),
            @bridge.value(1.51),
            @bridge.value(-@bridge.number(@bridge.value(1.04))),
          ]),
          @bridge.list([
            @bridge.value(0.44),
            @bridge.value(0.8),
            @bridge.value(3.31),
          ]),
          @bridge.value(
            "测试仪插槽、供电和连到测试插座的信号接口。",
          ),
          @bridge.value((v_on : @bridge.V) => {
            @bridge.invoke(v_on, [
              v_base,
              @bridge.value("ATE instrument rack"),
              @bridge.value((v_k : @bridge.V) => {
                @bridge.invoke(v_rack.val, [
                  v_k,
                  @bridge.value(0),
                  @bridge.value(1.42),
                  @bridge.value(-@bridge.number(@bridge.value(1.105))),
                  @bridge.value(1.28),
                  @bridge.value(4),
                  @bridge.value(12),
                ])
                |> ignore
                {
                  let mut v_i : @bridge.V = @bridge.value(0)
                  let mut first_21964 = true
                  while true {
                    if first_21964 {
                      first_21964 = false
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
                          @bridge.compare(v_i, @bridge.value(7), "<"),
                        ),
                      ) {
                      break
                    }
                    let v_x : @bridge.V = @bridge.add(
                      @bridge.value(-@bridge.number(@bridge.value(0.45))),
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(@bridge.value(0.143)),
                      ),
                    )
                    @bridge.call(v_k, "line", [
                      if @bridge.truth(
                          @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                        ) {
                        @bridge.value("power")
                      } else {
                        @bridge.value("data")
                      },
                      @bridge.value(0.018),
                      @bridge.list([
                        v_x,
                        @bridge.value(1.27),
                        @bridge.value(-@bridge.number(@bridge.value(0.932))),
                      ]),
                      @bridge.list([
                        v_x,
                        @bridge.value(1.16),
                        @bridge.value(-@bridge.number(@bridge.value(0.9))),
                      ]),
                      @bridge.list([
                        @bridge.value(
                          @bridge.number(v_x) *
                          @bridge.number(@bridge.value(0.55)),
                        ),
                        @bridge.value(1.17),
                        @bridge.value(-@bridge.number(@bridge.value(0.49))),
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
        @bridge.missing
      }),
    ),
  ])
  @bridge.object([("buildProcessAssemblies", v_build_process_assemblies.val)])
}
