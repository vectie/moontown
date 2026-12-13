///|
/// src/ui/landmark-studio/web/street-motion.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_lane : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sample : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frontage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_traffic : Ref[@bridge.V] = Ref(@bridge.missing)
  // curb is the left normal of the tangent in these coordinates.
  v_lane.val = @bridge.value((v_points : @bridge.V) => {
    let v_p : @bridge.V = @bridge.list([])
    let v_s : @bridge.V = @bridge.list([])
    let mut v_length : @bridge.V = @bridge.value(0)
    for item_206 in @bridge.entries(v_points) {
      let v_v : @bridge.V = item_206
      let v_a : @bridge.V = @bridge.call(v_p, "at", [
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ])
      let v_d : @bridge.V = if @bridge.truth(v_a) {
        @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.value(
            @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(0)))) -
            @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
          ),
          @bridge.value(
            @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(1)))) -
            @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
          ),
        ])
      } else {
        @bridge.value(0)
      }
      if @bridge.truth(
          @bridge.and_then(v_a, () => {
            @bridge.value(@bridge.compare(v_d, @bridge.value(0.02), "<"))
          }),
        ) {
        continue
      }
      ({
        v_length = @bridge.add(v_length, v_d)
        v_length
      })
      |> ignore
      @bridge.call(v_p, "push", [v_v]) |> ignore
      @bridge.call(v_s, "push", [v_length]) |> ignore
    }
    return @bridge.object([("p", v_p), ("s", v_s), ("length", v_length)])
  })
  v_sample.val = @bridge.value((
    v_l : @bridge.V,
    v_d : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let mut v_d = v_d
    let v_side : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let group_411 : @bridge.V = v_l
    let v_p : @bridge.V = @bridge.get(group_411, "p")
    let v_s : @bridge.V = @bridge.get(group_411, "s")
    let v_length : @bridge.V = @bridge.get(group_411, "length")
    ({
      v_d = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.call(@bridge.global("Math"), "min", [v_length, v_d]),
      ])
      v_d
    })
    |> ignore
    let mut v_i : @bridge.V = @bridge.value(1)
    while @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  v_i,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_s, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(@bridge.get(v_s, @bridge.text(v_i)), v_d, "<"),
                )
              },
            ),
          ) {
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
    let v_a : @bridge.V = @bridge.get(
      v_p,
      @bridge.text(
        @bridge.value(@bridge.number(v_i) - @bridge.number(@bridge.value(1))),
      ),
    )
    let v_b : @bridge.V = @bridge.get(v_p, @bridge.text(v_i))
    let v_k : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(1)) /
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_s, @bridge.text(v_i))) -
          @bridge.number(
            @bridge.get(
              v_s,
              @bridge.text(
                @bridge.value(
                  @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                ),
              ),
            ),
          ),
        ),
      ),
    )
    let v_dx : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
          @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
        ),
      ) *
      @bridge.number(v_k),
    )
    let v_dz : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
          @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
        ),
      ) *
      @bridge.number(v_k),
    )
    return @bridge.object([
      (
        "x",
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.get(v_a, @bridge.text(@bridge.value(0))),
              @bridge.value(
                @bridge.number(v_dx) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_d) -
                    @bridge.number(
                      @bridge.get(
                        v_s,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(v_i) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_dz) * @bridge.number(v_side)),
          ),
        ),
      ),
      (
        "z",
        @bridge.add(
          @bridge.add(
            @bridge.get(v_a, @bridge.text(@bridge.value(1))),
            @bridge.value(
              @bridge.number(v_dz) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_d) -
                  @bridge.number(
                    @bridge.get(
                      v_s,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          @bridge.value(@bridge.number(v_dx) * @bridge.number(v_side)),
        ),
      ),
      ("dx", v_dx),
      ("dz", v_dz),
    ])
  })
  v_frontage.val = @bridge.value((v_rings : @bridge.V) => {
    let v_cross : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_half : Ref[@bridge.V] = Ref(@bridge.missing)
    v_half.val = @bridge.value((v_ps : @bridge.V) => {
      let v_res : @bridge.V = @bridge.list([])
      for item_1198 in @bridge.entries(v_ps) {
        let v_p : @bridge.V = item_1198
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_res, "length"),
                      @bridge.value(1),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.invoke(v_cross.val, [
                          @bridge.call(v_res, "at", [
                            @bridge.value(-@bridge.number(@bridge.value(2))),
                          ]),
                          @bridge.call(v_res, "at", [
                            @bridge.value(-@bridge.number(@bridge.value(1))),
                          ]),
                          v_p,
                        ]),
                        @bridge.value(0),
                        "<=",
                      ),
                    )
                  },
                ),
              ) {
          @bridge.call(v_res, "pop", []) |> ignore
        }
        @bridge.call(v_res, "push", [v_p]) |> ignore
      }
      @bridge.call(v_res, "pop", []) |> ignore
      return v_res
    })
    let v_outside : @bridge.V = @bridge.value((v_p : @bridge.V, v_r : @bridge.V) => {
      let mut v_v : @bridge.V = @bridge.value(false)
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut v_j : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_r, "length")) -
          @bridge.number(@bridge.value(1)),
        )
        let mut first_723 = true
        while true {
          if first_723 {
            first_723 = false
          } else {
            ({
              v_j = {
                let prior = v_i
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
                prior
              }
              v_j
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_r, "length"), "<"),
              ),
            ) {
            break
          }
          let v_a : @bridge.V = @bridge.get(v_r, @bridge.text(v_i))
          let v_b : @bridge.V = @bridge.get(v_r, @bridge.text(v_j))
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                        ">",
                      ),
                    ),
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                        ">",
                      ),
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(
                                      v_b,
                                      @bridge.text(@bridge.value(0)),
                                    ),
                                  ) -
                                  @bridge.number(
                                    @bridge.get(
                                      v_a,
                                      @bridge.text(@bridge.value(0)),
                                    ),
                                  ),
                                ),
                              ) *
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(
                                      v_p,
                                      @bridge.text(@bridge.value(1)),
                                    ),
                                  ) -
                                  @bridge.number(
                                    @bridge.get(
                                      v_a,
                                      @bridge.text(@bridge.value(1)),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ) /
                          @bridge.number(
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
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            ({
              v_v = @bridge.value(!@bridge.truth(v_v))
              v_v
            })
            |> ignore
          }
        }
      }
      return @bridge.value(!@bridge.truth(v_v))
    })
    let v_pts : @bridge.V = @bridge.call(
      @bridge.call(v_rings, "flat", []),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))) -
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))),
            ),
            () => {
              @bridge.value(
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))) -
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))),
              )
            },
          )
        }),
      ],
    )
    v_cross.val = @bridge.value((
      v_a : @bridge.V,
      v_b : @bridge.V,
      v_c : @bridge.V,
    ) => {
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_c, @bridge.text(@bridge.value(1)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
              ),
            ),
          ),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_c, @bridge.text(@bridge.value(0)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
              ),
            ),
          ),
        ),
      )
    })
    let v_hull : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_half.val, [v_pts]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_half.val, [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_pts]),
                ]),
              ),
              "reverse",
              [],
            ),
          ]),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_hull, "length"), @bridge.value(3), "<"),
        ),
      ) {
      return @bridge.list([])
    }
    let v_normal : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
      let v_k : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(1)) /
        @bridge.number(
          @bridge.alternative(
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
          ),
        ),
      )
      return @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
              @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
            ),
          ) *
          @bridge.number(v_k),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))) -
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))),
            ),
          ) *
          @bridge.number(v_k),
        ),
      ])
    })
    let v_loop : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_1524 = true
      while true {
        if first_1524 {
          first_1524 = false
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
              @bridge.compare(v_i, @bridge.get(v_hull, "length"), "<"),
            ),
          ) {
          break
        }
        let v_p : @bridge.V = @bridge.get(v_hull, @bridge.text(v_i))
        let v_u : @bridge.V = @bridge.invoke(v_normal, [
          @bridge.get(
            v_hull,
            @bridge.text(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(v_i, @bridge.get(v_hull, "length")),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ) %
                @bridge.number(@bridge.get(v_hull, "length")),
              ),
            ),
          ),
          v_p,
        ])
        let v_v : @bridge.V = @bridge.invoke(v_normal, [
          v_p,
          @bridge.get(
            v_hull,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                @bridge.number(@bridge.get(v_hull, "length")),
              ),
            ),
          ),
        ])
        let v_angle : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "atan2",
          [
            @bridge.get(v_u, @bridge.text(@bridge.value(1))),
            @bridge.get(v_u, @bridge.text(@bridge.value(0))),
          ],
        )
        let v_turn : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "atan2", [
                    @bridge.get(v_v, @bridge.text(@bridge.value(1))),
                    @bridge.get(v_v, @bridge.text(@bridge.value(0))),
                  ]),
                ) -
                @bridge.number(v_angle),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(2)) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ),
          ) %
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ),
        )
        let v_n : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(
              @bridge.number(v_turn) / @bridge.number(@bridge.value(0.32)),
            ),
          ]),
        ])
        let mut v_k : @bridge.V = @bridge.value(0)
        let mut first_1786 = true
        while true {
          if first_1786 {
            first_1786 = false
          } else {
            ({
              let prior = v_k
              ({
                v_k = @bridge.add(v_k, @bridge.value(1))
                v_k
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(@bridge.value(@bridge.compare(v_k, v_n, "<="))) {
            break
          }
          let v_a : @bridge.V = @bridge.add(
            v_angle,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_turn) * @bridge.number(v_k)),
              ) /
              @bridge.number(v_n),
            ),
          )
          @bridge.call(v_loop, "push", [
            @bridge.list([
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                @bridge.value(
                  @bridge.number(@bridge.value(7)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(@bridge.value(7)) *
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
    }
    @bridge.call(v_loop, "push", [
      @bridge.get(v_loop, @bridge.text(@bridge.value(0))),
    ])
    |> ignore
    let v_roads : @bridge.V = @bridge.list([
      @bridge.object([
        ("p", v_loop),
        ("w", @bridge.value(6.4)),
        ("closed", @bridge.value(true)),
      ]),
    ])
    let v_edges : @bridge.V = @bridge.call(v_rings, "map", [
      @bridge.value((v_r : @bridge.V) => {
        @bridge.call(
          @bridge.call(v_r, "map", [
            @bridge.value((v_a : @bridge.V, v_i : @bridge.V) => {
              @bridge.invoke(v_lane.val, [
                @bridge.list([
                  v_a,
                  @bridge.get(
                    v_r,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                        @bridge.number(@bridge.get(v_r, "length")),
                      ),
                    ),
                  ),
                ]),
              ])
            }),
          ]),
          "filter",
          [
            @bridge.value((v_l : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_l, "length"),
                  @bridge.value(25),
                  ">",
                ),
              )
            }),
          ],
        )
      }),
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_2041 = true
      while true {
        if first_2041 {
          first_2041 = false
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
              @bridge.compare(v_i, @bridge.get(v_edges, "length"), "<"),
            ),
          ) {
          break
        }
        let mut v_j : @bridge.V = @bridge.add(v_i, @bridge.value(1))
        let mut first_2072 = true
        while true {
          if first_2072 {
            first_2072 = false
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
                @bridge.compare(v_j, @bridge.get(v_edges, "length"), "<"),
              ),
            ) {
            break
          }
          let mut v_best : @bridge.V = @bridge.null_value
          for
            item_2124 in @bridge.entries(
              @bridge.get(v_edges, @bridge.text(v_i)),
            ) {
            let v_a : @bridge.V = item_2124
            for
              item_2148 in @bridge.entries(
                @bridge.get(v_edges, @bridge.text(v_j)),
              ) {
              let v_b : @bridge.V = item_2148
              let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_u : @bridge.V = @bridge.invoke(v_sample.val, [
                v_a,
                @bridge.value(
                  @bridge.number(@bridge.get(v_a, "length")) /
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              let v_v : @bridge.V = @bridge.invoke(v_sample.val, [
                v_b,
                @bridge.value(
                  @bridge.number(@bridge.get(v_b, "length")) /
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              let v_dot : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.get(v_u, "dx")) *
                  @bridge.number(@bridge.get(v_v, "dx")),
                ),
                @bridge.value(
                  @bridge.number(@bridge.get(v_u, "dz")) *
                  @bridge.number(@bridge.get(v_v, "dz")),
                ),
              )
              let v_side : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_v, "x")) -
                      @bridge.number(@bridge.get(v_u, "x")),
                    ),
                  ) *
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.get(v_u, "dz"))),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_v, "z")) -
                      @bridge.number(@bridge.get(v_u, "z")),
                    ),
                  ) *
                  @bridge.number(@bridge.get(v_u, "dx")),
                ),
              )
              let v_along : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_v, "x")) -
                      @bridge.number(@bridge.get(v_u, "x")),
                    ),
                  ) *
                  @bridge.number(@bridge.get(v_u, "dx")),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_v, "z")) -
                      @bridge.number(@bridge.get(v_u, "z")),
                    ),
                  ) *
                  @bridge.number(@bridge.get(v_u, "dz")),
                ),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [v_dot]),
                            @bridge.value(0.93),
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(@bridge.global("Math"), "abs", [
                                v_side,
                              ]),
                              @bridge.value(10),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [v_side]),
                            @bridge.value(40),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.value(
                            @bridge.number(
                              @bridge.call(@bridge.global("Math"), "min", [
                                @bridge.get(v_a, "length"),
                                @bridge.get(v_b, "length"),
                              ]),
                            ) *
                            @bridge.number(@bridge.value(0.6)),
                          ),
                          @bridge.call(@bridge.global("Math"), "abs", [v_along]),
                          "<",
                        ),
                      )
                    },
                  ),
                ) {
                continue
              }
              v_x.val = @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_u, "x"), @bridge.get(v_v, "x")),
                ) /
                @bridge.number(@bridge.value(2)),
              )
              v_z.val = @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_u, "z"), @bridge.get(v_v, "z")),
                ) /
                @bridge.number(@bridge.value(2)),
              )
              let v_hits : @bridge.V = @bridge.list([])
              {
                let mut v_q : @bridge.V = @bridge.value(1)
                let mut first_2513 = true
                while true {
                  if first_2513 {
                    first_2513 = false
                  } else {
                    ({
                      let prior = v_q
                      ({
                        v_q = @bridge.add(v_q, @bridge.value(1))
                        v_q
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_q, @bridge.get(v_loop, "length"), "<"),
                      ),
                    ) {
                    break
                  }
                  let v_l : @bridge.V = @bridge.get(
                    v_loop,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_q) - @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  )
                  let v_r : @bridge.V = @bridge.get(v_loop, @bridge.text(v_q))
                  let v_dx : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.get(v_r, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_l, @bridge.text(@bridge.value(0))),
                    ),
                  )
                  let v_dz : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.get(v_r, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_l, @bridge.text(@bridge.value(1))),
                    ),
                  )
                  let v_det : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_u, "dx")) *
                        @bridge.number(v_dz),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_u, "dz")) *
                        @bridge.number(v_dx),
                      ),
                    ),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [v_det]),
                          @bridge.value(0.000001),
                          "<",
                        ),
                      ),
                    ) {
                    continue
                  }
                  let v_t : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_l,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ) -
                                @bridge.number(v_x.val),
                              ),
                            ) *
                            @bridge.number(v_dz),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_l,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ) -
                                @bridge.number(v_z.val),
                              ),
                            ) *
                            @bridge.number(v_dx),
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(v_det),
                  )
                  let v_h : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_l,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ) -
                                @bridge.number(v_x.val),
                              ),
                            ) *
                            @bridge.number(@bridge.get(v_u, "dz")),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_l,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ) -
                                @bridge.number(v_z.val),
                              ),
                            ) *
                            @bridge.number(@bridge.get(v_u, "dx")),
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(v_det),
                  )
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(v_h, @bridge.value(0), ">="),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_h, @bridge.value(1), "<="),
                          )
                        },
                      ),
                    ) {
                    @bridge.call(v_hits, "push", [v_t]) |> ignore
                  }
                }
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_hits, "length"),
                      @bridge.value(2),
                    ),
                  ),
                ) {
                continue
              }
              @bridge.call(v_hits, "sort", [
                @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                  @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
                }),
              ])
              |> ignore
              let v_p : @bridge.V = @bridge.call(v_hits, "map", [
                @bridge.value((v_t : @bridge.V) => {
                  @bridge.list([
                    @bridge.add(
                      v_x.val,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_u, "dx")) *
                        @bridge.number(v_t),
                      ),
                    ),
                    @bridge.add(
                      v_z.val,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_u, "dz")) *
                        @bridge.number(v_t),
                      ),
                    ),
                  ])
                }),
              ])
              let v_link : @bridge.V = @bridge.invoke(v_lane.val, [v_p])
              let mut v_clear : @bridge.V = @bridge.value(true)
              {
                let mut v_d : @bridge.V = @bridge.value(0)
                let mut first_2891 = true
                while true {
                  if first_2891 {
                    first_2891 = false
                  } else {
                    ({
                      v_d = @bridge.add(v_d, @bridge.value(2))
                      v_d
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            v_d,
                            @bridge.add(
                              @bridge.get(v_link, "length"),
                              @bridge.value(2),
                            ),
                            "<=",
                          ),
                        ),
                        () => v_clear,
                      ),
                    ) {
                    break
                  }
                  for
                    item_2932 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(-@bridge.number(@bridge.value(4.8))),
                        @bridge.value(0),
                        @bridge.value(4.8),
                      ]),
                    ) {
                    let v_off : @bridge.V = item_2932
                    let v_c : @bridge.V = @bridge.invoke(v_sample.val, [
                      v_link, v_d, v_off,
                    ])
                    if @bridge.truth(
                        @bridge.call(v_rings, "some", [
                          @bridge.value((v_r : @bridge.V) => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.invoke(v_outside, [
                                  @bridge.list([
                                    @bridge.get(v_c, "x"),
                                    @bridge.get(v_c, "z"),
                                  ]),
                                  v_r,
                                ]),
                              ),
                            )
                          }),
                        ]),
                      ) {
                      ({
                        v_clear = @bridge.value(false)
                        v_clear
                      })
                      |> ignore
                      break
                    }
                  }
                }
              }
              if @bridge.truth(
                  @bridge.and_then(v_clear, () => {
                    @bridge.alternative(@bridge.value(!@bridge.truth(v_best)), () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [v_side]),
                          @bridge.get(v_best, "gap"),
                          "<",
                        ),
                      )
                    })
                  }),
                ) {
                ({
                  v_best = @bridge.object([
                    ("p", v_p),
                    ("w", @bridge.value(6.4)),
                    (
                      "gap",
                      @bridge.call(@bridge.global("Math"), "abs", [v_side]),
                    ),
                  ])
                  v_best
                })
                |> ignore
              }
            }
          }
          if @bridge.truth(v_best) {
            @bridge.call(v_roads, "push", [v_best]) |> ignore
          }
        }
      }
    }
    return v_roads
  })
  v_traffic.val = @bridge.value((v_roads : @bridge.V) => {
    let v_actors : @bridge.V = @bridge.list([])
    let v_lanes : @bridge.V = @bridge.list([])
    let mut v_seconds : @bridge.V = @bridge.value(0)
    @bridge.call(v_roads, "forEach", [
      @bridge.value((v_road : @bridge.V, v_i : @bridge.V) => {
        let v_path : @bridge.V = @bridge.invoke(v_lane.val, [
          @bridge.get(v_road, "p"),
        ])
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_path, "length"),
                @bridge.value(22),
                "<",
              ),
            ),
          ) {
          return @bridge.missing
        }
        for
          item_3329 in @bridge.entries(
            if @bridge.truth(@bridge.get(v_road, "dir")) {
              @bridge.list([@bridge.get(v_road, "dir")])
            } else {
              @bridge.list([
                @bridge.value(1),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ])
            },
          ) {
          let v_dir : @bridge.V = item_3329
          let v_signal : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_queue : @bridge.V = @bridge.list([])
          let v_n : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(6),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_path, "length")) /
                  @bridge.number(@bridge.value(70)),
                ),
              ]),
            ]),
          ])
          v_signal.val = if @bridge.truth(@bridge.get(v_road, "signal")) {
            @bridge.value(
              @bridge.number(@bridge.get(v_path, "length")) *
              @bridge.number(@bridge.value(0.54)),
            )
          } else {
            @bridge.null_value
          }
          let v_travel : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_dir, @bridge.value(0), ">")),
            ) {
            v_path
          } else {
            @bridge.invoke(v_lane.val, [
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(v_road, "p"),
                    ]),
                  ]),
                ),
                "reverse",
                [],
              ),
            ])
          }
          let v_stop : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_signal.val, @bridge.null_value)),
            ) {
            @bridge.null_value
          } else {
            @bridge.value(
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_dir, @bridge.value(0), ">")),
                  ) {
                  v_signal.val
                } else {
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(v_signal.val),
                  )
                },
              ) -
              @bridge.number(@bridge.value(5)),
            )
          }
          @bridge.call(v_lanes, "push", [
            @bridge.object([
              ("queue", v_queue),
              ("length", @bridge.get(v_path, "length")),
              ("stop", v_stop),
            ]),
          ])
          |> ignore
          let mut v_j : @bridge.V = @bridge.value(0)
          let mut first_3670 = true
          while true {
            if first_3670 {
              first_3670 = false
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
            if !@bridge.truth(@bridge.value(@bridge.compare(v_j, v_n, "<"))) {
              break
            }
            let v_car : @bridge.V = @bridge.object([
              ("road", v_road),
              ("travel", v_travel),
              ("dir", v_dir),
              (
                "side",
                if @bridge.truth(@bridge.get(v_road, "dir")) {
                  @bridge.value(0)
                } else {
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(5.4),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_road, "w")) *
                      @bridge.number(@bridge.value(0.24)),
                    ),
                  ])
                },
              ),
              (
                "d",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.add(v_j, @bridge.value(0.18)),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.value(
                                      @bridge.number(v_i) *
                                      @bridge.number(@bridge.value(7)),
                                    ),
                                    if @bridge.truth(
                                        @bridge.value(
                                          @bridge.compare(
                                            v_dir,
                                            @bridge.value(0),
                                            ">",
                                          ),
                                        ),
                                      ) {
                                      @bridge.value(3)
                                    } else {
                                      @bridge.value(5)
                                    },
                                  ),
                                ) %
                                @bridge.number(@bridge.value(11)),
                              ),
                            ) /
                            @bridge.number(@bridge.value(20)),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_path, "length")),
                    ),
                  ) /
                  @bridge.number(v_n),
                ),
              ),
              ("v", @bridge.value(0)),
              (
                "target",
                @bridge.add(
                  @bridge.value(5),
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(@bridge.value(3)),
                        ),
                        @bridge.value(
                          @bridge.number(v_j) * @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ) %
                    @bridge.number(@bridge.value(4)),
                  ),
                ),
              ),
              (
                "color",
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(@bridge.value(3)),
                        ),
                        v_j,
                      ),
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.compare(v_dir, @bridge.value(0), ">"),
                          ),
                        ) {
                        @bridge.value(1)
                      } else {
                        @bridge.value(3)
                      },
                    ),
                  ) %
                  @bridge.number(@bridge.value(6)),
                ),
              ),
            ])
            @bridge.call(v_queue, "push", [v_car]) |> ignore
            @bridge.call(v_actors, "push", [v_car]) |> ignore
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    return {
      let object_3911 = @bridge.object([])
      @bridge.put(object_3911, "actors", v_actors) |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_3911,
        @bridge.value("red"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_seconds) %
                    @bridge.number(@bridge.value(16)),
                  ),
                  @bridge.value(10),
                  ">=",
                ),
              )
            }),
          ),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.put(
        object_3911,
        "step",
        @bridge.value((v_dt : @bridge.V) => {
          let mut v_dt = v_dt
          ({
            v_dt = @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(0.18),
                v_dt,
              ]),
            ])
            v_dt
          })
          |> ignore
          ({
            v_seconds = @bridge.add(v_seconds, v_dt)
            v_seconds
          })
          |> ignore
          for item_4009 in @bridge.entries(v_lanes) {
            let group_4019 : @bridge.V = item_4009
            let v_queue : @bridge.V = @bridge.get(group_4019, "queue")
            let v_length : @bridge.V = @bridge.get(group_4019, "length")
            let v_stop : @bridge.V = @bridge.get(group_4019, "stop")
            let v_distances : @bridge.V = @bridge.call(v_queue, "map", [
              @bridge.value((v_a : @bridge.V) => @bridge.get(v_a, "d")),
            ])
            @bridge.call(v_queue, "forEach", [
              @bridge.value((v_a : @bridge.V, v_i : @bridge.V) => {
                let mut v_gap : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_queue, "length"),
                        @bridge.value(1),
                      ),
                    ),
                  ) {
                  @bridge.global("Infinity")
                } else {
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  v_distances,
                                  @bridge.text(
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.add(v_i, @bridge.value(1)),
                                      ) %
                                      @bridge.number(
                                        @bridge.get(v_queue, "length"),
                                      ),
                                    ),
                                  ),
                                ),
                              ) -
                              @bridge.number(@bridge.get(v_a, "d")),
                            ),
                            v_length,
                          ),
                        ) %
                        @bridge.number(v_length),
                      ),
                    ) -
                    @bridge.number(@bridge.value(6)),
                  )
                }
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.equal(v_stop, @bridge.null_value),
                        ),
                        () => @bridge.get(object_3911, "red"),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_stop, @bridge.get(v_a, "d"), ">="),
                        )
                      },
                    ),
                  ) {
                  ({
                    v_gap = @bridge.call(@bridge.global("Math"), "min", [
                      v_gap,
                      @bridge.value(
                        @bridge.number(v_stop) -
                        @bridge.number(@bridge.get(v_a, "d")),
                      ),
                    ])
                    v_gap
                  })
                  |> ignore
                }
                let v_v : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "min",
                  [
                    @bridge.get(v_a, "target"),
                    @bridge.call(@bridge.global("Math"), "sqrt", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(@bridge.value(3.5)),
                          ),
                        ) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "max", [
                            @bridge.value(0),
                            v_gap,
                          ]),
                        ),
                      ),
                    ]),
                  ],
                )
                @bridge.put(
                  v_a,
                  "v",
                  @bridge.add(
                    @bridge.get(v_a, "v"),
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(5.5))),
                        ) *
                        @bridge.number(v_dt),
                      ),
                      @bridge.call(@bridge.global("Math"), "min", [
                        @bridge.value(
                          @bridge.number(@bridge.value(2.8)) *
                          @bridge.number(v_dt),
                        ),
                        @bridge.value(
                          @bridge.number(v_v) -
                          @bridge.number(@bridge.get(v_a, "v")),
                        ),
                      ]),
                    ]),
                  ),
                )
                |> ignore
                @bridge.put(
                  v_a,
                  "d",
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_a, "d"),
                        @bridge.call(@bridge.global("Math"), "max", [
                          @bridge.value(0),
                          @bridge.call(@bridge.global("Math"), "min", [
                            v_gap,
                            @bridge.value(
                              @bridge.number(@bridge.get(v_a, "v")) *
                              @bridge.number(v_dt),
                            ),
                          ]),
                        ]),
                      ),
                    ) %
                    @bridge.number(v_length),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      object_3911
    }
  })
  @bridge.object([
    ("lane", v_lane.val),
    ("sample", v_sample.val),
    ("frontage", v_frontage.val),
    ("traffic", v_traffic.val),
  ])
}
