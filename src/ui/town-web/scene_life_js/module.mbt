///|
/// src/ui/landmark-studio/web/scene-life.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_mobile_study : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_model_roads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_street_life : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_street : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fixture_lights : Ref[@bridge.V] = Ref(@bridge.missing)
  // Studio overlays own their geometry and never mutate the authored model or its bake.
  v_mobile_study.val = @bridge.value((v_study : @bridge.V) => {
    let v_parts : Ref[@bridge.V] = Ref(@bridge.missing)
    v_parts.val = @bridge.get(v_study, "parts")
    let v_keep : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_261 = true
      while true {
        if first_261 {
          first_261 = false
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
              @bridge.compare(v_i, @bridge.get(v_parts.val, "length"), "<"),
            ),
          ) {
          break
        }
        let v_p : @bridge.V = @bridge.get(v_parts.val, @bridge.text(v_i))
        let v_group : @bridge.V = @bridge.call(v_parts.val, "slice", [
          v_i,
          @bridge.add(v_i, @bridge.value(7)),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_p, "kind"),
                            @bridge.value("box"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_p, "layer"),
                              @bridge.value("context"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.call(@bridge.get(v_p, "scale"), "join", [
                              @bridge.value(","),
                            ]),
                            @bridge.value("4.4,0.85,1.9"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_group, "length"),
                          @bridge.value(7),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_group, @bridge.text(@bridge.value(1))),
                          "material",
                        ),
                        @bridge.value("glass"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_group, @bridge.text(@bridge.value(2))),
                        "material",
                      ),
                      @bridge.get(v_p, "material"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.call(v_group, "slice", [@bridge.value(3)]),
                  "every",
                  [
                    @bridge.value((v_x : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_x, "material"),
                            @bridge.value("rubber"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_x, "layer"),
                              @bridge.value("context"),
                            ),
                          )
                        },
                      )
                    }),
                  ],
                )
              },
            ),
          ) {
          ({
            v_i = @bridge.add(v_i, @bridge.value(6))
            v_i
          })
          |> ignore
          continue
        }
        @bridge.call(v_keep, "push", [v_p]) |> ignore
      }
    }
    return {
      let object_598 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_598, v_study])
      |> ignore
      @bridge.put(object_598, "parts", v_keep) |> ignore
      object_598
    }
  })
  v_model_roads.val = @bridge.value((v_study : @bridge.V) => {
    return @bridge.call(
      @bridge.call(@bridge.get(v_study, "parts"), "filter", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_p, "material"),
                @bridge.value("asphalt"),
              ),
            ),
            () => {
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("box")),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_p, "kind"),
                      @bridge.value("profile"),
                    ),
                  )
                },
              )
            },
          )
        }),
      ]),
      "map",
      [
        @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
          let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
          let group_771 : @bridge.V = @bridge.get(v_v, "position")
          let v_x : @bridge.V = @bridge.get(group_771, "0")
          let v_y : @bridge.V = @bridge.get(group_771, "1")
          let v_z : @bridge.V = @bridge.get(group_771, "2")
          let group_790 : @bridge.V = @bridge.get(v_v, "scale")
          let v_w : @bridge.V = @bridge.get(group_790, "0")
          let v_h : @bridge.V = @bridge.get(group_790, "1")
          let v_d : @bridge.V = @bridge.get(group_790, "2")
          let v_signal : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_study, "id"), "includes", [
                    @bridge.value("bridge"),
                  ]),
                ),
              )
            },
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_v, "kind"), @bridge.value("box")),
              ),
            ) {
            let v_horiz : @bridge.V = @bridge.value(
              @bridge.compare(v_w, v_d, ">"),
            )
            return @bridge.object([
              (
                "p",
                if @bridge.truth(v_horiz) {
                  @bridge.list([
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_w) /
                            @bridge.number(@bridge.value(2)),
                          ),
                        ),
                      ),
                      v_z,
                    ]),
                    @bridge.list([
                      @bridge.add(
                        v_x,
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                      ),
                      v_z,
                    ]),
                  ])
                } else {
                  @bridge.list([
                    @bridge.list([
                      v_x,
                      @bridge.value(
                        @bridge.number(v_z) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_d) /
                            @bridge.number(@bridge.value(2)),
                          ),
                        ),
                      ),
                    ]),
                    @bridge.list([
                      v_x,
                      @bridge.add(
                        v_z,
                        @bridge.value(
                          @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ]),
                  ])
                },
              ),
              (
                "y",
                @bridge.add(
                  v_y,
                  @bridge.value(
                    @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
              ("w", @bridge.call(@bridge.global("Math"), "min", [v_w, v_d])),
              ("signal", v_signal),
              ("poles", @bridge.value(false)),
            ])
          }
          v_points.val = @bridge.get(v_v, "points")
          let v_n : @bridge.V = @bridge.get(v_points.val, "length")
          let v_centres : @bridge.V = @bridge.list([])
          {
            let mut v_j : @bridge.V = @bridge.value(0)
            let mut first_1144 = true
            while true {
              if first_1144 {
                first_1144 = false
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
                      @bridge.value(
                        @bridge.number(v_n) / @bridge.number(@bridge.value(2)),
                      ),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_a : @bridge.V = @bridge.get(v_points.val, @bridge.text(v_j))
              let v_b : @bridge.V = @bridge.get(
                v_points.val,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
                      ),
                    ) -
                    @bridge.number(v_j),
                  ),
                ),
              )
              @bridge.call(v_centres, "push", [
                @bridge.list([
                  @bridge.add(
                    v_x,
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                          @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.add(
                    v_z,
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                          @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ]),
              ])
              |> ignore
            }
          }
          let v_width : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "hypot",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_points.val, @bridge.text(@bridge.value(0))),
                    @bridge.text(@bridge.value(0)),
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.get(
                      v_points.val,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_points.val, @bridge.text(@bridge.value(0))),
                    @bridge.text(@bridge.value(1)),
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.get(
                      v_points.val,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ],
          )
          return @bridge.object([
            ("p", v_centres),
            ("y", @bridge.add(v_y, v_h)),
            ("w", v_width),
            ("signal", v_signal),
            ("poles", @bridge.value(false)),
          ])
        }),
      ],
    )
  })
  v_street_life.val = @bridge.value((v_roads : @bridge.V, arg_1 : @bridge.V) => {
    let group_1463 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_surface : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1463, "surface"),
      () => @bridge.value(false),
    )
    let v_sim : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_matrix : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ribbon : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_signal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cars : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_windows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wheels : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_heads : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tails : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    v_ribbon.val = @bridge.value((
      v_l : @bridge.V,
      v_left : @bridge.V,
      v_right : @bridge.V,
      v_y : @bridge.V,
      v_to : @bridge.V,
    ) => {
      let v_verts : @bridge.V = @bridge.call(@bridge.get(v_l, "p"), "map", [
        @bridge.value((v_p : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @bridge.get(
            @bridge.get(v_l, "p"),
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                ),
              ]),
            ),
          )
          let v_b : @bridge.V = @bridge.get(
            @bridge.get(v_l, "p"),
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.get(v_l, "p"), "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
                @bridge.add(v_i, @bridge.value(1)),
              ]),
            ),
          )
          let v_len : @bridge.V = @bridge.alternative(
            @bridge.call(@bridge.global("Math"), "hypot", [
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
              ),
            ]),
            () => @bridge.value(1),
          )
          let v_nx : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                -@bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ),
              ),
            ) /
            @bridge.number(v_len),
          )
          let v_nz : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
              ),
            ) /
            @bridge.number(v_len),
          )
          return @bridge.list([
            @bridge.list([
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                @bridge.value(@bridge.number(v_nx) * @bridge.number(v_left)),
              ),
              v_y,
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                @bridge.value(@bridge.number(v_nz) * @bridge.number(v_left)),
              ),
            ]),
            @bridge.list([
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                @bridge.value(@bridge.number(v_nx) * @bridge.number(v_right)),
              ),
              v_y,
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                @bridge.value(@bridge.number(v_nz) * @bridge.number(v_right)),
              ),
            ]),
          ])
        }),
      ])
      {
        let mut v_i : @bridge.V = @bridge.value(1)
        let mut first_2615 = true
        while true {
          if first_2615 {
            first_2615 = false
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
                @bridge.compare(v_i, @bridge.get(v_verts, "length"), "<"),
              ),
            ) {
            break
          }
          let group_2653 : @bridge.V = @bridge.get(
            v_verts,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_a : @bridge.V = @bridge.get(group_2653, "0")
          let v_b : @bridge.V = @bridge.get(group_2653, "1")
          let group_2670 : @bridge.V = @bridge.get(v_verts, @bridge.text(v_i))
          let v_c : @bridge.V = @bridge.get(group_2670, "0")
          let v_d : @bridge.V = @bridge.get(group_2670, "1")
          @bridge.call(
            v_to,
            "push",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_a]),
              @bridge.call(@bridge.global("Array"), "from", [v_b]),
              @bridge.call(@bridge.global("Array"), "from", [v_c]),
              @bridge.call(@bridge.global("Array"), "from", [v_c]),
              @bridge.call(@bridge.global("Array"), "from", [v_b]),
              @bridge.call(@bridge.global("Array"), "from", [v_d]),
            ]),
          )
          |> ignore
        }
      }
      @bridge.missing
    })
    v_draw.val = @bridge.value((v_dt : @bridge.V) => {
      @bridge.call(v_sim.val, "step", [v_dt]) |> ignore
      for
        item_5815 in @bridge.entries(
          @bridge.call(@bridge.get(v_sim.val, "actors"), "entries", []),
        ) {
        let group_5825 : @bridge.V = item_5815
        let v_i : @bridge.V = @bridge.get(group_5825, "0")
        let v_car : @bridge.V = @bridge.get(group_5825, "1")
        let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_p : @bridge.V = @bridge.invoke(@bridge.get(bindings, "sample"), [
          @bridge.get(v_car, "travel"),
          @bridge.get(v_car, "d"),
          @bridge.get(v_car, "side"),
        ])
        let v_yaw : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
          @bridge.get(v_p, "dz"),
          @bridge.get(v_p, "dx"),
        ])
        v_y.val = @bridge.or_else(
          @bridge.get(@bridge.get(v_car, "road"), "y"),
          () => @bridge.value(-@bridge.number(@bridge.value(0.4))),
        )
        let v_k : @bridge.V = if @bridge.truth(
            @bridge.get(@bridge.get(v_car, "road"), "closed"),
          ) {
          @bridge.value(1)
        } else {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.get(v_car, "d")) /
              @bridge.number(@bridge.value(3)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_car, "travel"), "length"),
                  ) -
                  @bridge.number(@bridge.get(v_car, "d")),
                ),
              ) /
              @bridge.number(@bridge.value(3)),
            ),
          ])
        }
        let v_at : @bridge.V = @bridge.value((
          v_o : @bridge.V,
          v_id : @bridge.V,
          v_along : @bridge.V,
          v_side : @bridge.V,
          v_h : @bridge.V,
          v_w : @bridge.V,
          v_v : @bridge.V,
          v_d : @bridge.V,
        ) => {
          @bridge.call(v_o, "setMatrixAt", [
            v_id,
            @bridge.invoke(v_matrix.val, [
              @bridge.add(
                @bridge.get(v_p, "x"),
                @bridge.value(
                  @bridge.number(v_k) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_p, "dx")) *
                          @bridge.number(v_along),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_p, "dz")) *
                          @bridge.number(v_side),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                v_y.val,
                @bridge.value(@bridge.number(v_h) * @bridge.number(v_k)),
              ),
              @bridge.add(
                @bridge.get(v_p, "z"),
                @bridge.value(
                  @bridge.number(v_k) *
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_p, "dz")) *
                        @bridge.number(v_along),
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_p, "dx")) *
                        @bridge.number(v_side),
                      ),
                    ),
                  ),
                ),
              ),
              @bridge.value(@bridge.number(v_w) * @bridge.number(v_k)),
              @bridge.value(@bridge.number(v_v) * @bridge.number(v_k)),
              @bridge.value(@bridge.number(v_d) * @bridge.number(v_k)),
              v_yaw,
            ]),
          ])
        })
        @bridge.invoke(v_at, [
          v_cars.val,
          @bridge.value(@bridge.number(v_i) * @bridge.number(@bridge.value(2))),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.7),
          @bridge.value(4.25),
          @bridge.value(0.73),
          @bridge.value(1.77),
        ])
        |> ignore
        @bridge.invoke(v_at, [
          v_windows.val,
          v_i,
          @bridge.value(-@bridge.number(@bridge.value(0.22))),
          @bridge.value(0),
          @bridge.value(1.19),
          @bridge.value(2.52),
          @bridge.value(0.53),
          @bridge.value(1.58),
        ])
        |> ignore
        @bridge.invoke(v_at, [
          v_cars.val,
          @bridge.add(
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(1),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(0),
          @bridge.value(1.48),
          @bridge.value(2.1),
          @bridge.value(0.11),
          @bridge.value(1.53),
        ])
        |> ignore
        let mut v_j : @bridge.V = @bridge.value(0)
        let mut first_6284 = true
        while true {
          if first_6284 {
            first_6284 = false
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
              @bridge.value(@bridge.compare(v_j, @bridge.value(2), "<")),
            ) {
            break
          }
          let v_side : @bridge.V = if @bridge.truth(v_j) {
            @bridge.value(1)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          }
          @bridge.invoke(v_at, [
            v_wheels.val,
            @bridge.add(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
              ),
              v_j,
            ),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(1.24)),
            ),
            @bridge.value(0),
            @bridge.value(0.36),
            @bridge.value(0.68),
            @bridge.value(0.47),
            @bridge.value(1.84),
          ])
          |> ignore
          @bridge.invoke(v_at, [
            v_heads.val,
            @bridge.add(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
              ),
              v_j,
            ),
            @bridge.value(2.13),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.6)),
            ),
            @bridge.value(0.78),
            @bridge.value(0.08),
            @bridge.value(0.19),
            @bridge.value(0.38),
          ])
          |> ignore
          @bridge.invoke(v_at, [
            v_tails.val,
            @bridge.add(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
              ),
              v_j,
            ),
            @bridge.value(-@bridge.number(@bridge.value(2.13))),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.63)),
            ),
            @bridge.value(0.83),
            @bridge.value(0.08),
            @bridge.value(0.16),
            @bridge.value(0.32),
          ])
          |> ignore
        }
      }
      for
        item_6467 in @bridge.entries(
          @bridge.list([
            v_cars.val,
            v_windows.val,
            v_wheels.val,
            v_heads.val,
            v_tails.val,
          ]),
        ) {
        let v_o : @bridge.V = item_6467
        @bridge.put(
          @bridge.get(v_o, "instanceMatrix"),
          "needsUpdate",
          @bridge.value(true),
        )
        |> ignore
      }
      @bridge.call(@bridge.get(v_signal.val, "color"), "setHex", [
        if @bridge.truth(@bridge.get(v_sim.val, "red")) {
          @bridge.value(15364694)
        } else {
          @bridge.value(8769439)
        },
      ])
      |> ignore
      @bridge.missing
    })
    let v_root : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "Group"),
      [],
    )
    @bridge.put(v_root, "name", @bridge.value("street-life")) |> ignore
    v_sim.val = @bridge.invoke(@bridge.get(bindings, "traffic"), [v_roads])
    let v_obj : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "Object3D"),
      [],
    )
    let v_items : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_owned : @bridge.V = @bridge.list([])
    let v_materials : @bridge.V = @bridge.list([])
    let v_standard : @bridge.V = @bridge.value((v_c : @bridge.V) => {
      let v_m : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "MeshStandardMaterial"),
        [@bridge.object([("color", v_c), ("roughness", @bridge.value(0.82))])],
      )
      @bridge.call(v_materials, "push", [v_m]) |> ignore
      return v_m
    })
    let v_basic : @bridge.V = @bridge.value((v_c : @bridge.V) => {
      let v_m : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "MeshBasicMaterial"),
        [@bridge.object([("color", v_c)])],
      )
      @bridge.call(v_materials, "push", [v_m]) |> ignore
      return v_m
    })
    v_matrix.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
      v_d : @bridge.V,
      arg_6 : @bridge.V,
    ) => {
      let v_angle : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(0))
      @bridge.call(@bridge.get(v_obj, "position"), "set", [v_x, v_y, v_z])
      |> ignore
      @bridge.call(@bridge.get(v_obj, "rotation"), "set", [
        @bridge.value(0),
        @bridge.value(-@bridge.number(v_angle)),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_obj, "scale"), "set", [v_w, v_h, v_d])
      |> ignore
      @bridge.call(v_obj, "updateMatrix", []) |> ignore
      return @bridge.get(v_obj, "matrix")
    })
    let v_add : @bridge.V = @bridge.variadic(
      @bridge.value((all_args : @bridge.V) => {
        let v_key : @bridge.V = @bridge.get(all_args, "0")
        let v_color : @bridge.V = @bridge.get(all_args, "1")
        let v_args : @bridge.V = @bridge.call(all_args, "slice", [
          @bridge.value(2),
        ])
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.call(v_items, "has", [v_key]))),
          ) {
          @bridge.call(v_items, "set", [
            v_key,
            @bridge.object([("color", v_color), ("a", @bridge.list([]))]),
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.call(v_items, "get", [v_key]), "a"),
          "push",
          [
            @bridge.call(
              @bridge.invoke(
                v_matrix.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_args]),
                ]),
              ),
              "clone",
              [],
            ),
          ],
        )
        |> ignore
        @bridge.missing
      }),
    )
    let v_batch : @bridge.V = @bridge.value((
      v_g : @bridge.V,
      v_m : @bridge.V,
      v_n : @bridge.V,
    ) => {
      let v_o : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "InstancedMesh"),
        [v_g, v_m, v_n],
      )
      @bridge.put(v_o, "frustumCulled", @bridge.value(false)) |> ignore
      @bridge.call(v_root, "add", [v_o]) |> ignore
      return v_o
    })
    let v_lamps : @bridge.V = @bridge.list([])
    let v_signals : @bridge.V = @bridge.list([])
    let v_positions : @bridge.V = @bridge.object([
      ("road", @bridge.list([])),
      ("walk", @bridge.list([])),
    ])
    for item_2729 in @bridge.entries(v_roads) {
      let v_road : @bridge.V = item_2729
      let v_w : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_l : @bridge.V = @bridge.invoke(@bridge.get(bindings, "lane"), [
        @bridge.get(v_road, "p"),
      ])
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_l, "p"), "length"),
              @bridge.value(2),
              "<",
            ),
          ),
        ) {
        continue
      }
      v_w.val = @bridge.get(v_road, "w")
      v_y.val = @bridge.or_else(@bridge.get(v_road, "y"), () => {
        @bridge.value(-@bridge.number(@bridge.value(0.4)))
      })
      if @bridge.truth(v_surface) {
        @bridge.invoke(v_ribbon.val, [
          v_l,
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w.val))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
          ),
          v_y.val,
          @bridge.get(v_positions, "road"),
        ])
        |> ignore
        for
          item_2880 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_2880
          @bridge.invoke(v_ribbon.val, [
            v_l,
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(1.3),
                ),
              ),
            ),
            @bridge.add(v_y.val, @bridge.value(0.08)),
            @bridge.get(v_positions, "walk"),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.get(v_road, "dir"))),
              () => {
                @bridge.value(
                  @bridge.compare(v_w.val, @bridge.value(5.5), ">="),
                )
              },
            ),
          ) {
          let mut v_t : @bridge.V = @bridge.value(5)
          let mut first_2987 = true
          while true {
            if first_2987 {
              first_2987 = false
            } else {
              ({
                v_t = @bridge.add(v_t, @bridge.value(11))
                v_t
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_t,
                    @bridge.value(
                      @bridge.number(@bridge.get(v_l, "length")) -
                      @bridge.number(@bridge.value(3)),
                    ),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let v_p : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "sample"),
              [v_l, v_t],
            )
            @bridge.invoke(v_add, [
              @bridge.value("stripe"),
              @bridge.value(14800298),
              @bridge.get(v_p, "x"),
              @bridge.add(v_y.val, @bridge.value(0.025)),
              @bridge.get(v_p, "z"),
              @bridge.value(3),
              @bridge.value(0.035),
              @bridge.value(0.16),
              @bridge.call(@bridge.global("Math"), "atan2", [
                @bridge.get(v_p, "dz"),
                @bridge.get(v_p, "dx"),
              ]),
            ])
            |> ignore
          }
        }
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_road, "poles"), @bridge.value(false)),
          ),
        ) {
        let mut v_d : @bridge.V = @bridge.value(15)
        let mut first_3136 = true
        while true {
          if first_3136 {
            first_3136 = false
          } else {
            ({
              v_d = @bridge.add(v_d, @bridge.value(36))
              v_d
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_d,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_l, "length")) -
                    @bridge.number(@bridge.value(5)),
                  ),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_p : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "sample"),
            [
              v_l,
              v_d,
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(0.72),
              ),
            ],
          )
          let v_q : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "sample"),
            [
              v_l,
              v_d,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.12)),
              ),
            ],
          )
          let v_a : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
            @bridge.get(v_p, "dz"),
            @bridge.get(v_p, "dx"),
          ])
          @bridge.invoke(v_add, [
            @bridge.value("pole"),
            @bridge.value(4676439),
            @bridge.get(v_p, "x"),
            @bridge.add(v_y.val, @bridge.value(2.7)),
            @bridge.get(v_p, "z"),
            @bridge.value(0.18),
            @bridge.value(5.4),
            @bridge.value(0.18),
          ])
          |> ignore
          @bridge.invoke(v_add, [
            @bridge.value("pole"),
            @bridge.value(4676439),
            @bridge.get(v_q, "x"),
            @bridge.add(v_y.val, @bridge.value(5.45)),
            @bridge.get(v_q, "z"),
            @bridge.value(0.18),
            @bridge.value(0.15),
            @bridge.value(1.9),
            v_a,
          ])
          |> ignore
          @bridge.call(v_lamps, "push", [
            @bridge.list([
              @bridge.get(v_q, "x"),
              @bridge.add(v_y.val, @bridge.value(5.34)),
              @bridge.get(v_q, "z"),
              v_a,
            ]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_road, "signal"), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_l, "length"),
                @bridge.value(24),
                ">",
              ),
            )
          }),
        ) {
        let v_d : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_l, "length")) *
          @bridge.number(@bridge.value(0.54)),
        )
        let v_at : @bridge.V = @bridge.invoke(@bridge.get(bindings, "sample"), [
          v_l, v_d,
        ])
        let v_yaw : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
          @bridge.get(v_at, "dz"),
          @bridge.get(v_at, "dx"),
        ])
        {
          let mut v_z : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_w.val))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0.55),
          )
          let mut first_3484 = true
          while true {
            if first_3484 {
              first_3484 = false
            } else {
              ({
                v_z = @bridge.add(v_z, @bridge.value(1))
                v_z
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_z,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_w.val) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.2)),
                    ),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let v_p : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "sample"),
              [v_l, v_d, v_z],
            )
            @bridge.invoke(v_add, [
              @bridge.value("cross"),
              @bridge.value(14605255),
              @bridge.get(v_p, "x"),
              @bridge.add(v_y.val, @bridge.value(0.11)),
              @bridge.get(v_p, "z"),
              @bridge.value(2.4),
              @bridge.value(0.025),
              @bridge.value(0.46),
              v_yaw,
            ])
            |> ignore
          }
        }
        for
          item_3597 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_dir : @bridge.V = item_3597
          let v_p : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "sample"),
            [
              v_l,
              @bridge.value(
                @bridge.number(v_d) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_dir) * @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_dir) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_w.val) / @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0.5),
                  ),
                ),
              ),
            ],
          )
          @bridge.invoke(v_add, [
            @bridge.value("pole"),
            @bridge.value(4676439),
            @bridge.get(v_p, "x"),
            @bridge.add(v_y.val, @bridge.value(1.55)),
            @bridge.get(v_p, "z"),
            @bridge.value(0.17),
            @bridge.value(3.1),
            @bridge.value(0.17),
          ])
          |> ignore
          @bridge.invoke(v_add, [
            @bridge.value("signal"),
            @bridge.value(2766904),
            @bridge.get(v_p, "x"),
            @bridge.add(v_y.val, @bridge.value(3)),
            @bridge.get(v_p, "z"),
            @bridge.value(0.45),
            @bridge.value(0.83),
            @bridge.value(0.45),
          ])
          |> ignore
          @bridge.call(v_signals, "push", [
            @bridge.list([
              @bridge.value(
                @bridge.number(@bridge.get(v_p, "x")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.23)) *
                        @bridge.number(v_dir),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_at, "dx")),
                  ),
                ),
              ),
              @bridge.add(v_y.val, @bridge.value(3.09)),
              @bridge.value(
                @bridge.number(@bridge.get(v_p, "z")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.23)) *
                        @bridge.number(v_dir),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_at, "dz")),
                  ),
                ),
              ),
            ]),
          ])
          |> ignore
        }
      }
    }
    for
      item_3825 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_positions]),
      ) {
      let group_3835 : @bridge.V = item_3825
      let v_key : @bridge.V = @bridge.get(group_3835, "0")
      let v_v : @bridge.V = @bridge.get(group_3835, "1")
      if @bridge.truth(@bridge.get(v_v, "length")) {
        let v_g : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "BufferGeometry"),
          [],
        )
        @bridge.call(v_g, "setAttribute", [
          @bridge.value("position"),
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "T"), "Float32BufferAttribute"),
            [v_v, @bridge.value(3)],
          ),
        ])
        |> ignore
        @bridge.call(v_g, "computeVertexNormals", []) |> ignore
        let v_m : @bridge.V = @bridge.invoke(v_standard, [
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_key, @bridge.value("road"))),
            ) {
            @bridge.value(6911604)
          } else {
            @bridge.value(12171687)
          },
        ])
        @bridge.put(
          v_m,
          "side",
          @bridge.get(@bridge.get(bindings, "T"), "DoubleSide"),
        )
        |> ignore
        let v_o : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "Mesh"),
          [v_g, v_m],
        )
        @bridge.put(v_o, "receiveShadow", @bridge.value(true)) |> ignore
        @bridge.call(v_root, "add", [v_o]) |> ignore
        @bridge.call(v_owned, "push", [v_g]) |> ignore
      }
    }
    for item_4144 in @bridge.entries(@bridge.call(v_items, "values", [])) {
      let group_4154 : @bridge.V = item_4144
      let v_color : @bridge.V = @bridge.get(group_4154, "color")
      let v_a : @bridge.V = @bridge.get(group_4154, "a")
      let v_o : @bridge.V = @bridge.invoke(v_batch, [
        v_box.val,
        @bridge.invoke(v_standard, [v_color]),
        @bridge.get(v_a, "length"),
      ])
      @bridge.call(v_a, "forEach", [
        @bridge.value((v_m : @bridge.V, v_i : @bridge.V) => {
          @bridge.call(v_o, "setMatrixAt", [v_i, v_m])
        }),
      ])
      |> ignore
    }
    let v_total : @bridge.V = @bridge.get(
      @bridge.get(v_sim.val, "actors"),
      "length",
    )
    let v_coat : @bridge.V = @bridge.invoke(v_standard, [
      @bridge.value(16777215),
    ])
    let v_glass : @bridge.V = @bridge.invoke(v_standard, [
      @bridge.value(4283233),
    ])
    let v_rubber : @bridge.V = @bridge.invoke(v_standard, [
      @bridge.value(3227200),
    ])
    let v_head : @bridge.V = @bridge.invoke(v_basic, [@bridge.value(16770218)])
    let v_tail : @bridge.V = @bridge.invoke(v_basic, [@bridge.value(13329222)])
    let v_bulb : @bridge.V = @bridge.invoke(v_basic, [@bridge.value(16771504)])
    v_signal.val = @bridge.invoke(v_basic, [@bridge.value(8769439)])
    v_cars.val = @bridge.invoke(v_batch, [
      v_box.val,
      v_coat,
      @bridge.value(@bridge.number(v_total) * @bridge.number(@bridge.value(2))),
    ])
    v_windows.val = @bridge.invoke(v_batch, [v_box.val, v_glass, v_total])
    v_wheels.val = @bridge.invoke(v_batch, [
      v_box.val,
      v_rubber,
      @bridge.value(@bridge.number(v_total) * @bridge.number(@bridge.value(2))),
    ])
    v_heads.val = @bridge.invoke(v_batch, [
      v_box.val,
      v_head,
      @bridge.value(@bridge.number(v_total) * @bridge.number(@bridge.value(2))),
    ])
    v_tails.val = @bridge.invoke(v_batch, [
      v_box.val,
      v_tail,
      @bridge.value(@bridge.number(v_total) * @bridge.number(@bridge.value(2))),
    ])
    let v_colors : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(12873044),
        @bridge.value(15328202),
        @bridge.value(5667201),
        @bridge.value(9350044),
        @bridge.value(11836002),
        @bridge.value(11123396),
      ]),
      "map",
      [
        @bridge.value((v_c : @bridge.V) => {
          @bridge.construct(@bridge.get(@bridge.get(bindings, "T"), "Color"), [
            v_c,
          ])
        }),
      ],
    )
    let v_lights : @bridge.V = @bridge.invoke(v_batch, [
      v_box.val,
      v_bulb,
      @bridge.get(v_lamps, "length"),
    ])
    @bridge.call(v_lamps, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_4779 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_4779, "0")
        let v_y : @bridge.V = @bridge.get(group_4779, "1")
        let v_z : @bridge.V = @bridge.get(group_4779, "2")
        let v_a : @bridge.V = @bridge.get(group_4779, "3")
        @bridge.call(v_lights, "setMatrixAt", [
          v_i,
          @bridge.invoke(v_matrix.val, [
            v_x,
            v_y,
            v_z,
            @bridge.value(0.55),
            @bridge.value(0.13),
            @bridge.value(0.85),
            v_a,
          ]),
        ])
      }),
    ])
    |> ignore
    let v_indicators : @bridge.V = @bridge.invoke(v_batch, [
      v_box.val,
      v_signal.val,
      @bridge.get(v_signals, "length"),
    ])
    @bridge.call(v_signals, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_4913 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_4913, "0")
        let v_y : @bridge.V = @bridge.get(group_4913, "1")
        let v_z : @bridge.V = @bridge.get(group_4913, "2")
        @bridge.call(v_indicators, "setMatrixAt", [
          v_i,
          @bridge.invoke(v_matrix.val, [
            v_x,
            v_y,
            v_z,
            @bridge.value(0.18),
            @bridge.value(0.2),
            @bridge.value(0.18),
          ]),
        ])
      }),
    ])
    |> ignore
    v_c.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("canvas"),
    ])
    @bridge.put(
      v_c.val,
      "width",
      @bridge.put(v_c.val, "height", @bridge.value(48)),
    )
    |> ignore
    let v_ctx : @bridge.V = @bridge.call(v_c.val, "getContext", [
      @bridge.value("2d"),
    ])
    let v_grad : @bridge.V = @bridge.call(v_ctx, "createRadialGradient", [
      @bridge.value(24),
      @bridge.value(24),
      @bridge.value(0),
      @bridge.value(24),
      @bridge.value(24),
      @bridge.value(24),
    ])
    @bridge.call(v_grad, "addColorStop", [
      @bridge.value(0),
      @bridge.value("rgba(255,221,147,.48)"),
    ])
    |> ignore
    @bridge.call(v_grad, "addColorStop", [
      @bridge.value(0.5),
      @bridge.value("rgba(255,217,136,.23)"),
    ])
    |> ignore
    @bridge.call(v_grad, "addColorStop", [
      @bridge.value(1),
      @bridge.value("rgba(255,220,155,0)"),
    ])
    |> ignore
    @bridge.put(v_ctx, "fillStyle", v_grad) |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(48),
      @bridge.value(48),
    ])
    |> ignore
    let v_tex : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "CanvasTexture"),
      [v_c.val],
    )
    let v_pool_mat : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "MeshBasicMaterial"),
      [
        @bridge.object([
          ("map", v_tex),
          ("transparent", @bridge.value(true)),
          ("depthWrite", @bridge.value(false)),
          ("polygonOffset", @bridge.value(true)),
          (
            "polygonOffsetFactor",
            @bridge.value(-@bridge.number(@bridge.value(2))),
          ),
        ]),
      ],
    )
    @bridge.call(v_materials, "push", [v_pool_mat]) |> ignore
    let v_flat : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "PlaneGeometry"),
      [@bridge.value(1), @bridge.value(1)],
    )
    @bridge.call(v_flat, "rotateX", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.call(v_owned, "push", [v_flat]) |> ignore
    let v_pool : @bridge.V = @bridge.invoke(v_batch, [
      v_flat,
      v_pool_mat,
      @bridge.get(v_lamps, "length"),
    ])
    @bridge.call(v_lamps, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_5613 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_5613, "0")
        let v_y : @bridge.V = @bridge.get(group_5613, "1")
        let v_z : @bridge.V = @bridge.get(group_5613, "2")
        let v_a : @bridge.V = @bridge.get(group_5613, "3")
        @bridge.call(v_pool, "setMatrixAt", [
          v_i,
          @bridge.invoke(v_matrix.val, [
            v_x,
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(5.13)),
            ),
            v_z,
            @bridge.value(9),
            @bridge.value(1),
            @bridge.value(7),
            v_a,
          ]),
        ])
      }),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_sim.val, "actors"), "forEach", [
      @bridge.value((v_a : @bridge.V, v_i : @bridge.V) => {
        @bridge.call(v_cars.val, "setColorAt", [
          @bridge.value(@bridge.number(@bridge.value(2)) * @bridge.number(v_i)),
          @bridge.get(v_colors, @bridge.text(@bridge.get(v_a, "color"))),
        ])
        |> ignore
        @bridge.call(v_cars.val, "setColorAt", [
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_i),
            ),
            @bridge.value(1),
          ),
          @bridge.get(v_colors, @bridge.text(@bridge.get(v_a, "color"))),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_draw.val, [@bridge.value(0)]) |> ignore
    @bridge.put(v_pool, "visible", @bridge.value(false)) |> ignore
    return @bridge.object([
      ("root", v_root),
      ("count", v_total),
      ("draw", v_draw.val),
      (
        "night",
        @bridge.value((v_on : @bridge.V) => {
          @bridge.put(v_pool, "visible", v_on) |> ignore
          @bridge.call(@bridge.get(v_head, "color"), "setHex", [
            if @bridge.truth(v_on) {
              @bridge.value(16772031)
            } else {
              @bridge.value(14735802)
            },
          ])
          |> ignore
          @bridge.call(@bridge.get(v_bulb, "color"), "setHex", [
            if @bridge.truth(v_on) {
              @bridge.value(16770467)
            } else {
              @bridge.value(15197644)
            },
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_root, "removeFromParent", []) |> ignore
          @bridge.call(v_root, "traverse", [
            @bridge.value((v_o : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_o, "isInstancedMesh")) {
                @bridge.call(v_o, "dispose", []) |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          for item_6855 in @bridge.entries(v_materials) {
            let v_m : @bridge.V = item_6855
            @bridge.call(v_m, "dispose", []) |> ignore
          }
          for item_6892 in @bridge.entries(v_owned) {
            let v_g : @bridge.V = item_6892
            @bridge.call(v_g, "dispose", []) |> ignore
          }
          @bridge.call(v_tex, "dispose", []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  // Camera dragging still redraws at the display rate. Hidden/reduced-motion views sleep.
  v_run_street.val = @bridge.value((
    v_life : @bridge.V,
    v_canvas : @bridge.V,
    v_paint : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_visible : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(() => @bridge.value(true))
    })
    let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_last : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wake : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
    v_wake.val = @bridge.value(() => {
      @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_timer.val])
      |> ignore
      ({
        v_timer.val = @bridge.value(0)
        v_timer.val
      })
      |> ignore
      ({
        v_last.val = @bridge.value(0)
        v_last.val
      })
      |> ignore
      if @bridge.truth(@bridge.invoke(v_active.val, [])) {
        ({
          v_timer.val = @bridge.invoke(
            @bridge.global("requestAnimationFrame"),
            [v_step.val],
          )
          v_timer.val
        })
        |> ignore
      }
      @bridge.missing
    })
    v_step.val = @bridge.value(() => {
      ({
        v_timer.val = @bridge.value(0)
        v_timer.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_active.val, []))),
        ) {
        return @bridge.missing
      }
      let v_t : @bridge.V = @bridge.call(@bridge.global("performance"), "now", [])
      @bridge.call(v_life, "draw", [
        if @bridge.truth(v_last.val) {
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_t) - @bridge.number(v_last.val)),
            ) /
            @bridge.number(@bridge.value(1000)),
          )
        } else {
          @bridge.value(0)
        },
      ])
      |> ignore
      ({
        v_last.val = v_t
        v_last.val
      })
      |> ignore
      @bridge.invoke(v_paint, []) |> ignore
      ({
        v_timer.val = @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          v_step.val,
        ])
        v_timer.val
      })
      |> ignore
      @bridge.missing
    })
    let v_media : @bridge.V = @bridge.invoke(@bridge.global("matchMedia"), [
      @bridge.value("(prefers-reduced-motion: reduce)"),
    ])
    let mut v_in_view : @bridge.V = @bridge.value(true)
    v_timer.val = @bridge.value(0)
    v_last.val = @bridge.value(0)
    let mut v_paused : @bridge.V = @bridge.value(false)
    v_active.val = @bridge.value(() => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_paused)), () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_media, "matches")))
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("document"), "hidden"),
                  ),
                )
              },
            ),
            () => v_in_view,
          ),
          () => @bridge.invoke(v_visible, []),
        ),
        () => @bridge.get(v_life, "count"),
      )
    })
    let v_ob : @bridge.V = @bridge.construct(
      @bridge.global("IntersectionObserver"),
      [
        @bridge.value((v_es : @bridge.V) => {
          ({
            v_in_view = @bridge.get(
              @bridge.get(v_es, @bridge.text(@bridge.value(0))),
              "isIntersecting",
            )
            v_in_view
          })
          |> ignore
          @bridge.invoke(v_wake.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_ob, "observe", [v_canvas]) |> ignore
    @bridge.call(v_media, "addEventListener", [
      @bridge.value("change"),
      v_wake.val,
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      v_wake.val,
    ])
    |> ignore
    @bridge.invoke(v_wake.val, []) |> ignore
    return @bridge.object([
      ("wake", v_wake.val),
      (
        "pause",
        @bridge.value((v_on : @bridge.V) => {
          ({
            v_paused = v_on
            v_paused
          })
          |> ignore
          @bridge.invoke(v_wake.val, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_timer.val])
          |> ignore
          @bridge.call(v_ob, "disconnect", []) |> ignore
          @bridge.call(v_media, "removeEventListener", [
            @bridge.value("change"),
            v_wake.val,
          ])
          |> ignore
          @bridge.call(@bridge.global("document"), "removeEventListener", [
            @bridge.value("visibilitychange"),
            v_wake.val,
          ])
          |> ignore
          @bridge.call(v_life, "dispose", []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_fixture_lights.val = @bridge.value((
    v_study : @bridge.V,
    v_model : @bridge.V,
  ) => {
    let v_fixtures : @bridge.V = @bridge.call(
      @bridge.get(v_study, "parts"),
      "filter",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.and_then(
            @bridge.call(
              @bridge.list([
                @bridge.value("lamp"),
                @bridge.value("screen"),
                @bridge.value("led"),
                @bridge.value("trimLight"),
              ]),
              "includes",
              [@bridge.get(v_p, "material")],
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("beam")),
              )
            },
          )
        }),
      ],
    )
    let v_group : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "T"), "Group"),
      [],
    )
    @bridge.call(@bridge.get(v_model, "root"), "add", [v_group]) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_fixtures, "length"))),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_study, "id"), @bridge.value("board")),
            )
          },
        ),
      ) {
      let v_d : @bridge.V = @bridge.get(v_study, "span")
      let v_light : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "PointLight"),
        [
          @bridge.value(16181195),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_d) * @bridge.number(v_d)),
            ) *
            @bridge.number(@bridge.value(0.32)),
          ),
          @bridge.value(@bridge.number(v_d) * @bridge.number(@bridge.value(2))),
          @bridge.value(2),
        ],
      )
      @bridge.call(@bridge.get(v_light, "position"), "set", [
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_d))) *
          @bridge.number(@bridge.value(0.25)),
        ),
        @bridge.value(@bridge.number(v_d) * @bridge.number(@bridge.value(0.55))),
        @bridge.value(@bridge.number(v_d) * @bridge.number(@bridge.value(0.18))),
      ])
      |> ignore
      @bridge.call(v_group, "add", [v_light]) |> ignore
    }
    let v_picks : @bridge.V = @bridge.list([])
    for item_8510 in @bridge.entries(v_fixtures) {
      let v_p : @bridge.V = item_8510
      if @bridge.truth(
          @bridge.call(v_picks, "every", [
            @bridge.value((v_q : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(
                    @bridge.global("Math"),
                    "hypot",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(@bridge.get(v_q, "position"), "map", [
                          @bridge.value((v_n : @bridge.V, v_i : @bridge.V) => {
                            @bridge.value(
                              @bridge.number(v_n) -
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_p, "position"),
                                  @bridge.text(v_i),
                                ),
                              ),
                            )
                          }),
                        ]),
                      ]),
                    ]),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_study, "span")) *
                    @bridge.number(@bridge.value(0.19)),
                  ),
                  ">",
                ),
              )
            }),
          ]),
        ) {
        @bridge.call(v_picks, "push", [v_p]) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_picks, "length"), @bridge.value(3)),
            ),
          ) {
          break
        }
      }
    }
    for item_8667 in @bridge.entries(v_picks) {
      let v_p : @bridge.V = item_8667
      let v_d : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(11),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0.035),
          @bridge.value(
            @bridge.number(@bridge.get(v_study, "span")) *
            @bridge.number(@bridge.value(0.2)),
          ),
        ]),
      ])
      let v_light : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "PointLight"),
        [
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_p, "material"),
                  @bridge.value("lamp"),
                ),
              ),
            ) {
            @bridge.value(16767902)
          } else {
            @bridge.value(11328979)
          },
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_d) * @bridge.number(v_d)),
            ) *
            @bridge.number(@bridge.value(0.16)),
          ),
          v_d,
          @bridge.value(2),
        ],
      )
      @bridge.call(@bridge.get(v_light, "position"), "fromArray", [
        @bridge.get(v_p, "position"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_light, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_light, "position"), "y")) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(0.12),
              @bridge.value(
                @bridge.number(v_d) * @bridge.number(@bridge.value(0.025)),
              ),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_group, "add", [v_light]) |> ignore
    }
    return v_group
  })
  v_box.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "T"), "BoxGeometry"),
    [@bridge.value(1), @bridge.value(1), @bridge.value(1)],
  )
  @bridge.object([
    ("mobileStudy", v_mobile_study.val),
    ("modelRoads", v_model_roads.val),
    ("streetLife", v_street_life.val),
    ("runStreet", v_run_street.val),
    ("fixtureLights", v_fixture_lights.val),
  ])
}
