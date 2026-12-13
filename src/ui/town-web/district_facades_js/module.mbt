///|
/// src/ui/landmark-studio/web/district-facades.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_decode_study_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_palettes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_residential : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hash : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_facade_plan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_solar_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_elevation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_yiyuan_west_to_east : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_building_bands : Ref[@bridge.V] = Ref(@bridge.missing)
  // Both the orbit viewer and the town painter consume these exact openings.
  v_decode_study_ring.val = @bridge.value((v_text : @bridge.V) => {
    let v_raw : @bridge.V = @bridge.call(@bridge.global("Uint8Array"), "from", [
      @bridge.invoke(@bridge.global("atob"), [v_text]),
      @bridge.value((v_c : @bridge.V) => {
        @bridge.call(v_c, "charCodeAt", [@bridge.value(0)])
      }),
    ])
    let v_view : @bridge.V = @bridge.construct(@bridge.global("DataView"), [
      @bridge.get(v_raw, "buffer"),
    ])
    return @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([
        (
          "length",
          @bridge.value(
            @bridge.number(@bridge.get(v_raw, "length")) /
            @bridge.number(@bridge.value(4)),
          ),
        ),
      ]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        @bridge.list([
          @bridge.value(
            @bridge.number(
              @bridge.call(v_view, "getInt16", [
                @bridge.value(
                  @bridge.number(@bridge.value(4)) * @bridge.number(v_i),
                ),
                @bridge.value(true),
              ]),
            ) /
            @bridge.number(@bridge.value(10)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.call(v_view, "getInt16", [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(4)) * @bridge.number(v_i),
                  ),
                  @bridge.value(2),
                ),
                @bridge.value(true),
              ]),
            ) /
            @bridge.number(@bridge.value(10)),
          ),
        ])
      }),
    ])
  })
  v_hash.val = @bridge.value((v_s : @bridge.V) => {
    let mut v_n : @bridge.V = @bridge.value(2166136261.0)
    for item_1777 in @bridge.entries(v_s) {
      let v_ch : @bridge.V = item_1777
      ({
        v_n = @bridge.call(@bridge.global("Math"), "imul", [
          @bridge.bit_xor(
            v_n,
            @bridge.call(v_ch, "charCodeAt", [@bridge.value(0)]),
          ),
          @bridge.value(16777619),
        ])
        v_n
      })
      |> ignore
    }
    return @bridge.unsigned_shift(v_n, @bridge.value(0))
  })
  v_facade_plan.val = @bridge.value((
    v_project : @bridge.V,
    v_form : @bridge.V,
    v_height : @bridge.V,
    v_ring : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(""))
    let v_seed : @bridge.V = @bridge.invoke(v_hash.val, [
      @bridge.add(@bridge.add(v_project, @bridge.value("/")), v_id),
    ])
    let v_family : @bridge.V = if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_project, @bridge.value("xingke"))),
          () => {
            @bridge.value(@bridge.equal(v_project, @bridge.value("robotics")))
          },
        ),
      ) {
      v_project
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_form, @bridge.value("homes"))),
      ) {
      @bridge.value("housing")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_form, @bridge.value("factory"))),
      ) {
      @bridge.value("industry")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_form, @bridge.value("hall"))),
      ) {
      @bridge.value("hall")
    } else {
      @bridge.value("campus")
    }
    let mut v_scheme : @bridge.V = v_family
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("housing"))),
      ) {
      ({
        v_scheme = @bridge.alternative(
          @bridge.get(v_residential.val, @bridge.text(v_project)),
          () => @bridge.value("housing"),
        )
        v_scheme
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_family, @bridge.value("xingke"))),
          () => @bridge.value(@bridge.equal(v_form, @bridge.value("hall"))),
        ),
      ) {
      ({
        v_scheme = @bridge.value("silver")
        v_scheme
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_project, @bridge.value("xingke"))),
          () => {
            @bridge.value(
              @bridge.equal(
                v_id,
                @bridge.value("xingke/东组团/东侧1号厂房"),
              ),
            )
          },
        ),
      ) {
      ({
        v_scheme = @bridge.value("delivery")
        v_scheme
      })
      |> ignore
    }
    let v_colors : @bridge.V = @bridge.call(
      @bridge.global("Object"),
      "fromEntries",
      [
        @bridge.call(v_roles.val, "map", [
          @bridge.value((v_k : @bridge.V, v_i : @bridge.V) => {
            @bridge.list([
              v_k,
              @bridge.get(
                @bridge.get(v_palettes.val, @bridge.text(v_scheme)),
                @bridge.text(v_i),
              ),
            ])
          }),
        ]),
      ],
    )
    @bridge.put(v_colors, "lamp", @bridge.get(v_colors, "sky")) |> ignore
    let v_winding : @bridge.V = @bridge.alternative(
      @bridge.call(@bridge.global("Math"), "sign", [
        @bridge.call(v_ring, "reduce", [
          @bridge.value((v_a : @bridge.V, v_p : @bridge.V, v_i : @bridge.V) => {
            let v_q : @bridge.V = @bridge.get(
              v_ring,
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                  @bridge.number(@bridge.get(v_ring, "length")),
                ),
              ),
            )
            return @bridge.value(
              @bridge.number(
                @bridge.add(
                  v_a,
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    ) *
                    @bridge.number(
                      @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                  ) *
                  @bridge.number(
                    @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                  ),
                ),
              ),
            )
          }),
          @bridge.value(0),
        ]),
      ]),
      () => @bridge.value(1),
    )
    let v_edges : @bridge.V = @bridge.call(v_ring, "map", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_2567 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_2567, "0")
        let v_z : @bridge.V = @bridge.get(group_2567, "1")
        let group_2589 : @bridge.V = @bridge.get(
          v_ring,
          @bridge.text(
            @bridge.value(
              @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
              @bridge.number(@bridge.get(v_ring, "length")),
            ),
          ),
        )
        let v_x1 : @bridge.V = @bridge.get(group_2589, "0")
        let v_z1 : @bridge.V = @bridge.get(group_2589, "1")
        let v_len : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.value(@bridge.number(v_x1) - @bridge.number(v_x)),
          @bridge.value(@bridge.number(v_z1) - @bridge.number(v_z)),
        ])
        let v_tx : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_x1) - @bridge.number(v_x)),
          ) /
          @bridge.number(@bridge.alternative(v_len, () => @bridge.value(1))),
        )
        let v_tz : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_z1) - @bridge.number(v_z)),
          ) /
          @bridge.number(@bridge.alternative(v_len, () => @bridge.value(1))),
        )
        return @bridge.object([
          ("x", v_x),
          ("z", v_z),
          ("len", v_len),
          ("tx", v_tx),
          ("tz", v_tz),
          (
            "nx",
            @bridge.value(@bridge.number(v_tz) * @bridge.number(v_winding)),
          ),
          (
            "nz",
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_tx))) *
              @bridge.number(v_winding),
            ),
          ),
          ("index", v_i),
        ])
      }),
    ])
    let v_score : @bridge.V = @bridge.value((v_e : @bridge.V) => {
      @bridge.value(
        @bridge.number(@bridge.get(v_e, "len")) *
        @bridge.number(
          @bridge.add(
            @bridge.value(0.74),
            @bridge.value(
              @bridge.number(@bridge.value(0.26)) *
              @bridge.number(@bridge.get(v_e, "nz")),
            ),
          ),
        ),
      )
    })
    let v_primary : @bridge.V = @bridge.call(v_edges, "reduce", [
      @bridge.value((v_best : @bridge.V, v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(v_score, [v_e]),
                @bridge.invoke(v_score, [v_best]),
                ">",
              ),
            ),
          ) {
          v_e
        } else {
          v_best
        }
      }),
    ])
    for item_2969 in @bridge.entries(v_edges) {
      let v_e : @bridge.V = item_2969
      let v_alignment : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(v_e, "nx")) *
          @bridge.number(@bridge.get(v_primary, "nx")),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(v_e, "nz")) *
          @bridge.number(@bridge.get(v_primary, "nz")),
        ),
      )
      @bridge.put(
        v_e,
        "side",
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_alignment, @bridge.value(0.68), ">"),
            ),
          ) {
          @bridge.value("front")
        } else if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_alignment,
                @bridge.value(-@bridge.number(@bridge.value(0.68))),
                "<",
              ),
            ),
          ) {
          @bridge.value("back")
        } else {
          @bridge.value("end")
        },
      )
      |> ignore
    }
    let v_level : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_scheme, @bridge.value("collegiate"))),
      ) {
      @bridge.value(2.9)
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("housing"))),
      ) {
      @bridge.value(3.05)
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_family, @bridge.value("industry"))),
          () => @bridge.value(@bridge.equal(v_family, @bridge.value("xingke"))),
        ),
      ) {
      @bridge.value(5.6)
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("hall"))),
      ) {
      @bridge.value(5.1)
    } else {
      @bridge.value(4.05)
    }
    return @bridge.object([
      ("family", v_family),
      ("scheme", v_scheme),
      ("form", v_form),
      ("height", v_height),
      ("seed", v_seed),
      ("colors", v_colors),
      ("edges", v_edges),
      (
        "floors",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(@bridge.number(v_height) / @bridge.number(v_level)),
          ]),
        ]),
      ),
    ])
  })
  // across the pitch, leaving the light service zones open at either end.
  v_solar_rows.val = @bridge.value((v_plan : @bridge.V, v_ring : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_plan, "family"), @bridge.value("xingke")),
        ),
      ) {
      return @bridge.list([])
    }
    let group_3745 : @bridge.V = v_ring
    let v_nw : @bridge.V = @bridge.get(group_3745, "0")
    let v_ne : @bridge.V = @bridge.get(group_3745, "1")
    let v_se : @bridge.V = @bridge.get(group_3745, "2")
    let v_sw : @bridge.V = @bridge.get(group_3745, "3")
    let v_point : @bridge.V = @bridge.value((v_u : @bridge.V, v_v : @bridge.V) => {
      @bridge.call(v_nw, "map", [
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_v),
                ),
              ) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_u),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_nw, @bridge.text(v_i))),
                  ),
                  @bridge.value(
                    @bridge.number(v_u) *
                    @bridge.number(@bridge.get(v_ne, @bridge.text(v_i))),
                  ),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_v) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_u),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_sw, @bridge.text(v_i))),
                  ),
                  @bridge.value(
                    @bridge.number(v_u) *
                    @bridge.number(@bridge.get(v_se, @bridge.text(v_i))),
                  ),
                ),
              ),
            ),
          )
        }),
      ])
    })
    let v_count : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(2),
      @bridge.call(@bridge.global("Math"), "round", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_plan, "edges"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "len",
                ),
              ) *
              @bridge.number(@bridge.value(0.68)),
            ),
          ) /
          @bridge.number(@bridge.value(3.2)),
        ),
      ]),
    ])
    return @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", v_count)]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_v : @bridge.V = @bridge.add(
          @bridge.value(0.15),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.7)) * @bridge.number(v_i),
              ),
            ) /
            @bridge.number(v_count),
          ),
        )
        let v_end : @bridge.V = @bridge.add(
          v_v,
          @bridge.value(
            @bridge.number(@bridge.value(0.55)) / @bridge.number(v_count),
          ),
        )
        return @bridge.list([
          @bridge.invoke(v_point, [@bridge.value(0.15), v_v]),
          @bridge.invoke(v_point, [@bridge.value(0.83), v_v]),
          @bridge.invoke(v_point, [@bridge.value(0.83), v_end]),
          @bridge.invoke(v_point, [@bridge.value(0.15), v_end]),
        ])
      }),
    ])
  })
  v_elevation.val = @bridge.value((
    v_plan : @bridge.V,
    v_e : @bridge.V,
    v_emit : @bridge.V,
  ) => {
    let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_w : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_part : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_color : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_curtain : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_repeats : Ref[@bridge.V] = Ref(@bridge.missing)
    v_part.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_width : @bridge.V,
      v_height : @bridge.V,
      v_role : @bridge.V,
      v_depth : @bridge.V,
    ) => {
      let v_x1 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0.02),
        v_x,
      ])
      let v_x2 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(v_w.val) - @bridge.number(@bridge.value(0.02)),
        ),
        @bridge.add(v_x, v_width),
      ])
      let v_y1 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        v_y,
      ])
      let v_y2 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        v_h.val,
        @bridge.add(v_y, v_height),
      ])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                v_x2,
                @bridge.add(v_x1, @bridge.value(0.015)),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_y2,
                  @bridge.add(v_y1, @bridge.value(0.015)),
                  ">",
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_emit, [
          v_x1,
          v_y1,
          @bridge.value(@bridge.number(v_x2) - @bridge.number(v_x1)),
          @bridge.value(@bridge.number(v_y2) - @bridge.number(v_y1)),
          v_role,
          v_depth,
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_curtain.val = @bridge.value((
      v_x : @bridge.V,
      v_width : @bridge.V,
      v_y : @bridge.V,
      v_high : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_pitch : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.value(3.25)
      })
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_width, @bridge.value(0.55), "<")),
            () => {
              @bridge.value(@bridge.compare(v_high, @bridge.value(0.55), "<"))
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(v_part.val, [
        v_x,
        v_y,
        v_width,
        v_high,
        @bridge.value("reveal"),
        @bridge.value(0.068),
      ])
      |> ignore
      let v_cols : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(@bridge.number(v_width) / @bridge.number(v_pitch)),
        ]),
      ])
      let v_levels : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(@bridge.number(v_high) / @bridge.number(v_step.val)),
        ]),
      ])
      let v_bay : @bridge.V = @bridge.value(
        @bridge.number(v_width) / @bridge.number(v_cols),
      )
      let v_fl : @bridge.V = @bridge.value(
        @bridge.number(v_high) / @bridge.number(v_levels),
      )
      {
        let mut v_row : @bridge.V = @bridge.value(0)
        let mut first_4979 = true
        while true {
          if first_4979 {
            first_4979 = false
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
              @bridge.value(@bridge.compare(v_row, v_levels, "<")),
            ) {
            break
          }
          let mut v_col : @bridge.V = @bridge.value(0)
          let mut first_5010 = true
          while true {
            if first_5010 {
              first_5010 = false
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
                @bridge.value(@bridge.compare(v_col, v_cols, "<")),
              ) {
              break
            }
            @bridge.invoke(v_part.val, [
              @bridge.add(
                @bridge.add(
                  v_x,
                  @bridge.value(@bridge.number(v_col) * @bridge.number(v_bay)),
                ),
                @bridge.value(0.1),
              ),
              @bridge.add(
                @bridge.add(
                  v_y,
                  @bridge.value(@bridge.number(v_row) * @bridge.number(v_fl)),
                ),
                @bridge.value(0.18),
              ),
              @bridge.value(
                @bridge.number(v_bay) - @bridge.number(@bridge.value(0.2)),
              ),
              @bridge.value(
                @bridge.number(v_fl) - @bridge.number(@bridge.value(0.44)),
              ),
              @bridge.invoke(v_color.val, [v_col, v_row]),
              @bridge.value(0.1),
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
    v_repeats.val = @bridge.value((v_span : @bridge.V, v_build : @bridge.V) => {
      let v_count : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(@bridge.number(v_w.val) / @bridge.number(v_span)),
        ]),
      ])
      let v_bay : @bridge.V = @bridge.value(
        @bridge.number(v_w.val) / @bridge.number(v_count),
      )
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_5222 = true
        while true {
          if first_5222 {
            first_5222 = false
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
          @bridge.invoke(v_build, [
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_bay)),
            v_bay,
            v_i,
            v_count,
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    let group_4155 : @bridge.V = v_plan
    let v_family : @bridge.V = @bridge.get(group_4155, "family")
    let v_scheme : @bridge.V = @bridge.get(group_4155, "scheme")
    v_h.val = @bridge.get(group_4155, "height")
    let v_n : @bridge.V = @bridge.get(group_4155, "floors")
    let v_seed : @bridge.V = @bridge.get(group_4155, "seed")
    v_w.val = @bridge.get(v_e, "len")
    let v_front : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_e, "side"), @bridge.value("front")),
    )
    let v_end : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_e, "side"), @bridge.value("end")),
    )
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_w.val, @bridge.value(1.2), "<")),
      ) {
      return @bridge.missing
    }
    v_step.val = @bridge.value(@bridge.number(v_h.val) / @bridge.number(v_n))
    let v_idx : @bridge.V = @bridge.get(v_e, "index")
    v_color.val = @bridge.value((v_col : @bridge.V, v_row : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_seed) %
                          @bridge.number(@bridge.value(53)),
                        ),
                        @bridge.value(
                          @bridge.number(v_col) *
                          @bridge.number(@bridge.value(17)),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(v_row) *
                        @bridge.number(@bridge.value(29)),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(v_idx) * @bridge.number(@bridge.value(7)),
                    ),
                  ),
                ) %
                @bridge.number(@bridge.value(13)),
              ),
              @bridge.value(2),
              "<",
            ),
          ),
        ) {
        @bridge.value("lamp")
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.number(@bridge.add(v_col, v_idx)) %
                @bridge.number(@bridge.value(5)),
              ),
              @bridge.value(0),
            ),
          ),
        ) {
        @bridge.value("sky")
      } else {
        @bridge.value("glass")
      }
    })
    @bridge.invoke(v_part.val, [
      @bridge.value(0),
      @bridge.value(0),
      v_w.val,
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.11)),
        ),
      ]),
      @bridge.value("base"),
      @bridge.value(0.065),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_scheme, @bridge.value("collegiate"))),
      ) {
      let v_collegiate_opening : @bridge.V = @bridge.value((v_i : @bridge.V) => {
        @bridge.get(
          @bridge.list([
            @bridge.value(2.4),
            @bridge.value(1.8),
            @bridge.value(1.5),
            @bridge.value(1.8),
          ]),
          @bridge.text(
            @bridge.value(
              @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
            ),
          ),
        )
      })
      let v_base_height : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "min",
        [
          @bridge.value(
            @bridge.number(@bridge.value(2)) * @bridge.number(v_step.val),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.22)),
          ),
        ],
      )
      @bridge.invoke(v_part.val, [
        @bridge.value(0),
        @bridge.value(0),
        v_w.val,
        v_base_height,
        @bridge.value("base"),
        @bridge.value(0.09),
      ])
      |> ignore
      @bridge.invoke(v_repeats.val, [
        if @bridge.truth(v_end) {
          @bridge.value(6.8)
        } else {
          @bridge.value(4.3)
        },
        @bridge.value((v_x : @bridge.V, v_b : @bridge.V, v_i : @bridge.V) => {
          let v_ww : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(v_b) * @bridge.number(@bridge.value(0.75)),
            ),
            if @bridge.truth(v_end) {
              @bridge.value(1.5)
            } else {
              @bridge.invoke(v_collegiate_opening, [v_i])
            },
          ])
          let v_left : @bridge.V = @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_b) - @bridge.number(v_ww)),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          {
            let mut v_f : @bridge.V = @bridge.value(0)
            let mut first_5691 = true
            while true {
              if first_5691 {
                first_5691 = false
              } else {
                ({
                  let prior = v_f
                  ({
                    v_f = @bridge.add(v_f, @bridge.value(1))
                    v_f
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(@bridge.value(@bridge.compare(v_f, v_n, "<"))) {
                break
              }
              let v_sill : @bridge.V = @bridge.add(
                @bridge.value(@bridge.number(v_f) * @bridge.number(v_step.val)),
                @bridge.value(
                  @bridge.number(@bridge.value(0.24)) *
                  @bridge.number(v_step.val),
                ),
              )
              let v_wh : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.6)),
                  ),
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.number(v_i) %
                            @bridge.number(@bridge.value(3)),
                          ),
                          @bridge.value(0),
                        ),
                      ),
                    ) {
                    @bridge.value(1.7)
                  } else {
                    @bridge.value(1.5)
                  },
                ],
              )
              @bridge.invoke(v_part.val, [
                @bridge.value(
                  @bridge.number(v_left) - @bridge.number(@bridge.value(0.13)),
                ),
                @bridge.value(
                  @bridge.number(v_sill) - @bridge.number(@bridge.value(0.13)),
                ),
                @bridge.add(v_ww, @bridge.value(0.26)),
                @bridge.add(v_wh, @bridge.value(0.26)),
                @bridge.value("trim"),
                @bridge.value(0.17),
              ])
              |> ignore
              @bridge.invoke(v_part.val, [
                v_left,
                v_sill,
                v_ww,
                v_wh,
                @bridge.value("reveal"),
                @bridge.value(0.2),
              ])
              |> ignore
              @bridge.invoke(v_part.val, [
                @bridge.add(v_left, @bridge.value(0.09)),
                @bridge.add(v_sill, @bridge.value(0.08)),
                @bridge.value(
                  @bridge.number(v_ww) - @bridge.number(@bridge.value(0.18)),
                ),
                @bridge.value(
                  @bridge.number(v_wh) - @bridge.number(@bridge.value(0.16)),
                ),
                @bridge.invoke(v_color.val, [v_i, v_f]),
                @bridge.value(0.23),
              ])
              |> ignore
              @bridge.invoke(v_part.val, [
                @bridge.add(
                  v_left,
                  @bridge.value(
                    @bridge.number(v_ww) * @bridge.number(@bridge.value(0.48)),
                  ),
                ),
                v_sill,
                @bridge.value(0.09),
                v_wh,
                @bridge.value("metal"),
                @bridge.value(0.26),
              ])
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_end)), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0),
                  ),
                )
              }),
            ) {
            @bridge.invoke(v_part.val, [
              @bridge.add(v_x, @bridge.value(0.08)),
              v_base_height,
              @bridge.value(0.36),
              @bridge.value(
                @bridge.number(v_h.val) - @bridge.number(v_base_height),
              ),
              @bridge.value("trim"),
              @bridge.value(0.39),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      for
        item_6097 in @bridge.entries(
          @bridge.list([
            v_base_height,
            @bridge.value(
              @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.72)),
            ),
          ]),
        ) {
        let v_y : @bridge.V = item_6097
        @bridge.invoke(v_part.val, [
          @bridge.value(0),
          v_y,
          v_w.val,
          @bridge.value(0.26),
          @bridge.value("trim"),
          @bridge.value(0.58),
        ])
        |> ignore
      }
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_scheme, @bridge.value("delivery"))),
      ) {
      let v_lower : @bridge.V = @bridge.value(
        @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.32)),
      )
      @bridge.invoke(v_part.val, [
        @bridge.value(0),
        @bridge.value(0),
        v_w.val,
        v_lower,
        @bridge.value("base"),
        @bridge.value(0.06),
      ])
      |> ignore
      @bridge.invoke(v_curtain.val, [
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.07)),
        ),
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.86)),
        ),
        @bridge.value(0.45),
        @bridge.value(
          @bridge.number(v_lower) - @bridge.number(@bridge.value(0.9)),
        ),
        @bridge.value(3.3),
      ])
      |> ignore
      for
        item_6297 in @bridge.entries(
          @bridge.list([
            v_lower,
            @bridge.value(
              @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.64)),
            ),
          ]),
        ) {
        let v_y : @bridge.V = item_6297
        @bridge.invoke(v_curtain.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.035)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.93)),
          ),
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.055)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.2)),
          ),
          @bridge.value(3.6),
        ])
        |> ignore
        @bridge.invoke(v_part.val, [
          @bridge.value(0),
          v_y,
          v_w.val,
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.052)),
          ),
          @bridge.value("trim"),
          @bridge.value(0.48),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(v_front, () => {
            @bridge.value(@bridge.compare(v_w.val, @bridge.value(16), ">"))
          }),
        ) {
        @bridge.invoke(v_part.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.61)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.71)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.21)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.18)),
          ),
          @bridge.value("reveal"),
          @bridge.value(0.14),
        ])
        |> ignore
        @bridge.invoke(v_part.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.61)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.86)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.21)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.045)),
          ),
          @bridge.value("metal"),
          @bridge.value(0.28),
        ])
        |> ignore
        @bridge.invoke(v_part.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.61)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.71)),
          ),
          @bridge.value(0.52),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.17)),
          ),
          @bridge.value("metal"),
          @bridge.value(0.27),
        ])
        |> ignore
      }
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("housing"))),
      ) {
      @bridge.invoke(v_repeats.val, [
        if @bridge.truth(v_end) {
          @bridge.value(7.6)
        } else {
          @bridge.value(5.55)
        },
        @bridge.value((
          v_x : @bridge.V,
          v_b : @bridge.V,
          v_i : @bridge.V,
          v_count : @bridge.V,
        ) => {
          let v_stair : @bridge.V = @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_end)), () => {
              @bridge.value(!@bridge.truth(v_front))
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_i,
                  @bridge.call(@bridge.global("Math"), "floor", [
                    @bridge.value(
                      @bridge.number(v_count) / @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ),
              )
            },
          )
          if @bridge.truth(v_stair) {
            @bridge.invoke(v_part.val, [
              @bridge.add(
                v_x,
                @bridge.value(
                  @bridge.number(v_b) * @bridge.number(@bridge.value(0.19)),
                ),
              ),
              @bridge.value(0.3),
              @bridge.value(
                @bridge.number(v_b) * @bridge.number(@bridge.value(0.62)),
              ),
              @bridge.value(
                @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.75)),
              ),
              @bridge.value("base"),
              @bridge.value(0.09),
            ])
            |> ignore
          }
          let v_balcony : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_front, () => @bridge.value(!@bridge.truth(v_end))),
            () => {
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(v_scheme, @bridge.value("housing")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(
                        @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                      ),
                      @bridge.value(
                        @bridge.number(v_seed) %
                        @bridge.number(@bridge.value(3)),
                      ),
                    ),
                  )
                },
              )
            },
          )
          {
            let mut v_f : @bridge.V = @bridge.value(0)
            let mut first_6942 = true
            while true {
              if first_6942 {
                first_6942 = false
              } else {
                ({
                  let prior = v_f
                  ({
                    v_f = @bridge.add(v_f, @bridge.value(1))
                    v_f
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(@bridge.value(@bridge.compare(v_f, v_n, "<"))) {
                break
              }
              let v_y : @bridge.V = @bridge.value(
                @bridge.number(v_f) * @bridge.number(v_step.val),
              )
              let v_ww : @bridge.V = @bridge.value(
                @bridge.number(v_b) *
                @bridge.number(
                  if @bridge.truth(v_end) {
                    @bridge.value(0.28)
                  } else if @bridge.truth(v_stair) {
                    @bridge.value(0.39)
                  } else if @bridge.truth(v_balcony) {
                    @bridge.value(0.82)
                  } else {
                    @bridge.value(0.64)
                  },
                ),
              )
              let v_xx : @bridge.V = @bridge.add(
                v_x,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_b) - @bridge.number(v_ww)),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              )
              @bridge.invoke(v_part.val, [
                @bridge.value(
                  @bridge.number(v_xx) - @bridge.number(@bridge.value(0.14)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      v_y,
                      @bridge.value(
                        @bridge.number(v_step.val) *
                        @bridge.number(@bridge.value(0.23)),
                      ),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.1)),
                ),
                @bridge.add(v_ww, @bridge.value(0.28)),
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.61)),
                  ),
                  @bridge.value(0.2),
                ),
                @bridge.value("reveal"),
                @bridge.value(0.13),
              ])
              |> ignore
              @bridge.invoke(v_part.val, [
                v_xx,
                @bridge.add(
                  v_y,
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.23)),
                  ),
                ),
                v_ww,
                @bridge.value(
                  @bridge.number(v_step.val) *
                  @bridge.number(@bridge.value(0.61)),
                ),
                @bridge.invoke(v_color.val, [v_i, v_f]),
                @bridge.value(0.17),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_ww, @bridge.value(1.8), ">")),
                ) {
                @bridge.invoke(v_part.val, [
                  @bridge.add(
                    v_xx,
                    @bridge.value(
                      @bridge.number(v_ww) * @bridge.number(@bridge.value(0.51)),
                    ),
                  ),
                  @bridge.add(
                    v_y,
                    @bridge.value(
                      @bridge.number(v_step.val) *
                      @bridge.number(@bridge.value(0.23)),
                    ),
                  ),
                  @bridge.value(0.105),
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.61)),
                  ),
                  @bridge.value("trim"),
                  @bridge.value(0.21),
                ])
                |> ignore
              }
              if @bridge.truth(v_balcony) {
                @bridge.invoke(v_part.val, [
                  @bridge.value(
                    @bridge.number(v_xx) - @bridge.number(@bridge.value(0.17)),
                  ),
                  @bridge.add(
                    v_y,
                    @bridge.value(
                      @bridge.number(v_step.val) *
                      @bridge.number(@bridge.value(0.16)),
                    ),
                  ),
                  @bridge.add(v_ww, @bridge.value(0.34)),
                  @bridge.value(0.19),
                  @bridge.value("trim"),
                  @bridge.value(0.88),
                ])
                |> ignore
                @bridge.invoke(v_part.val, [
                  @bridge.value(
                    @bridge.number(v_xx) - @bridge.number(@bridge.value(0.05)),
                  ),
                  @bridge.add(
                    v_y,
                    @bridge.value(
                      @bridge.number(v_step.val) *
                      @bridge.number(@bridge.value(0.22)),
                    ),
                  ),
                  @bridge.add(v_ww, @bridge.value(0.1)),
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.18)),
                  ),
                  @bridge.value("metal"),
                  @bridge.value(0.7),
                ])
                |> ignore
              }
            }
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_front, () => {
                  @bridge.value(
                    !@bridge.equal(v_scheme, @bridge.value("housing")),
                  )
                }),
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
            @bridge.invoke(v_part.val, [
              @bridge.add(v_x, @bridge.value(0.09)),
              @bridge.value(0.48),
              @bridge.value(0.32),
              @bridge.value(
                @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.93)),
              ),
              @bridge.value("trim"),
              @bridge.value(0.38),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_family, @bridge.value("xingke"))),
          () => {
            @bridge.value(@bridge.equal(v_family, @bridge.value("industry")))
          },
        ),
      ) {
      let v_feature : @bridge.V = @bridge.and_then(v_front, () => {
        @bridge.value(@bridge.compare(v_w.val, @bridge.value(9), ">"))
      })
      let v_core : @bridge.V = if @bridge.truth(v_feature) {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.18)),
          ),
          @bridge.value(8),
        ])
      } else {
        @bridge.value(0)
      }
      let v_curtain_width : @bridge.V = if @bridge.truth(v_feature) {
        @bridge.value(
          @bridge.number(v_w.val) *
          @bridge.number(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_family, @bridge.value("xingke"))),
              ) {
              @bridge.value(0.4)
            } else {
              @bridge.value(0.25)
            },
          ),
        )
      } else {
        @bridge.value(0)
      }
      let v_solid : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_w.val) - @bridge.number(v_core)),
        ) -
        @bridge.number(v_curtain_width),
      )
      {
        let mut v_level : @bridge.V = if @bridge.truth(v_end) {
          @bridge.value(1)
        } else {
          @bridge.value(0)
        }
        let mut first_7771 = true
        while true {
          if first_7771 {
            first_7771 = false
          } else {
            ({
              let prior = v_level
              ({
                v_level = @bridge.add(v_level, @bridge.value(1))
                v_level
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(@bridge.value(@bridge.compare(v_level, v_n, "<"))) {
            break
          }
          let v_y : @bridge.V = @bridge.add(
            @bridge.value(@bridge.number(v_level) * @bridge.number(v_step.val)),
            @bridge.value(
              @bridge.number(v_step.val) *
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_level, @bridge.value(0))),
                  ) {
                  @bridge.value(0.68)
                } else {
                  @bridge.value(0.53)
                },
              ),
            ),
          )
          let v_margin : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "min",
            [
              @bridge.value(
                @bridge.number(v_solid) * @bridge.number(@bridge.value(0.14)),
              ),
              @bridge.value(3),
            ],
          )
          let v_segments : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(1),
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(v_solid) / @bridge.number(@bridge.value(20)),
                ),
              ]),
            ],
          )
          let v_bay : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_solid) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) * @bridge.number(v_margin),
                  ),
                ),
              ),
            ) /
            @bridge.number(v_segments),
          )
          let mut v_k : @bridge.V = @bridge.value(0)
          let mut first_7995 = true
          while true {
            if first_7995 {
              first_7995 = false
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
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_k, v_segments, "<")),
              ) {
              break
            }
            let v_span : @bridge.V = @bridge.value(
              @bridge.number(v_bay) *
              @bridge.number(
                if @bridge.truth(v_end) {
                  @bridge.value(0.69)
                } else {
                  @bridge.value(0.86)
                },
              ),
            )
            @bridge.invoke(v_curtain.val, [
              @bridge.add(
                v_margin,
                @bridge.value(@bridge.number(v_k) * @bridge.number(v_bay)),
              ),
              v_span,
              v_y,
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(1.37),
                @bridge.value(
                  @bridge.number(v_step.val) *
                  @bridge.number(@bridge.value(0.24)),
                ),
              ]),
              @bridge.value(3.3),
            ])
            |> ignore
          }
        }
      }
      if @bridge.truth(v_feature) {
        @bridge.invoke(v_curtain.val, [
          v_solid,
          v_curtain_width,
          @bridge.value(0.22),
          @bridge.value(
            @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.56)),
          ),
          @bridge.value(2.75),
        ])
        |> ignore
        @bridge.invoke(v_part.val, [
          @bridge.value(@bridge.number(v_w.val) - @bridge.number(v_core)),
          @bridge.value(0.15),
          v_core,
          @bridge.value(
            @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.43)),
          ),
          @bridge.value("metal"),
          @bridge.value(0.28),
        ])
        |> ignore
        {
          let mut v_y : @bridge.V = @bridge.value(
            @bridge.number(v_step.val) * @bridge.number(@bridge.value(0.49)),
          )
          let mut first_8262 = true
          while true {
            if first_8262 {
              first_8262 = false
            } else {
              ({
                v_y = @bridge.add(
                  v_y,
                  @bridge.value(
                    @bridge.number(v_step.val) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                )
                v_y
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.value(
                      @bridge.number(v_h.val) -
                      @bridge.number(@bridge.value(0.3)),
                    ),
                    "<",
                  ),
                ),
              ) {
              break
            }
            @bridge.invoke(v_part.val, [
              @bridge.value(@bridge.number(v_w.val) - @bridge.number(v_core)),
              v_y,
              v_core,
              @bridge.value(0.085),
              @bridge.value("reveal"),
              @bridge.value(0.32),
            ])
            |> ignore
          }
        }
        @bridge.invoke(v_part.val, [
          v_solid,
          @bridge.value(0.09),
          v_curtain_width,
          @bridge.value(0.3),
          @bridge.value("trim"),
          @bridge.value(0.42),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_end)), () => {
            @bridge.value(@bridge.compare(v_w.val, @bridge.value(10), ">"))
          }),
        ) {
        let v_door : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(5),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.18)),
          ),
        ])
        @bridge.invoke(v_part.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.13)),
          ),
          @bridge.value(0.1),
          v_door,
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(3.1),
            @bridge.value(
              @bridge.number(v_step.val) * @bridge.number(@bridge.value(0.58)),
            ),
          ]),
          @bridge.value("base"),
          @bridge.value(0.15),
        ])
        |> ignore
        let mut v_y : @bridge.V = @bridge.value(0.6)
        let mut first_8518 = true
        while true {
          if first_8518 {
            first_8518 = false
          } else {
            ({
              v_y = @bridge.add(v_y, @bridge.value(0.55))
              v_y
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_y,
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(3.1),
                    @bridge.value(
                      @bridge.number(v_step.val) *
                      @bridge.number(@bridge.value(0.58)),
                    ),
                  ]),
                  "<",
                ),
              ),
            ) {
            break
          }
          @bridge.invoke(v_part.val, [
            @bridge.value(
              @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.13)),
            ),
            v_y,
            v_door,
            @bridge.value(0.1),
            @bridge.value("metal"),
            @bridge.value(0.2),
          ])
          |> ignore
        }
      }
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("robotics"))),
      ) {
      let v_gable : @bridge.V = @bridge.and_then(v_end, () => {
        @bridge.value(@bridge.compare(v_w.val, @bridge.value(6), ">"))
      })
      let v_margin : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(2.3),
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.09)),
        ),
      ])
      let v_x : @bridge.V = if @bridge.truth(v_gable) {
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.56)),
        )
      } else {
        v_margin
      }
      let v_width : @bridge.V = if @bridge.truth(v_gable) {
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.26)),
        )
      } else {
        @bridge.value(
          @bridge.number(v_w.val) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_margin),
            ),
          ),
        )
      }
      @bridge.invoke(v_curtain.val, [
        v_x,
        v_width,
        @bridge.value(0.6),
        @bridge.value(
          @bridge.number(v_h.val) - @bridge.number(@bridge.value(1.35)),
        ),
        @bridge.value(3.15),
      ])
      |> ignore
      let v_groups : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(
            @bridge.number(v_width) / @bridge.number(@bridge.value(9.8)),
          ),
        ]),
      ])
      let v_pitch : @bridge.V = @bridge.value(
        @bridge.number(v_width) / @bridge.number(v_groups),
      )
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_8867 = true
        while true {
          if first_8867 {
            first_8867 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_groups, "<"))) {
            break
          }
          let v_axis : @bridge.V = @bridge.add(
            v_x,
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_pitch)),
          )
          @bridge.invoke(v_part.val, [
            v_axis,
            @bridge.value(0.18),
            @bridge.value(0.38),
            @bridge.value(
              @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.4)),
            ),
            @bridge.value("trim"),
            @bridge.value(0.64),
          ])
          |> ignore
          @bridge.invoke(v_part.val, [
            @bridge.add(v_axis, @bridge.value(0.78)),
            @bridge.value(0.18),
            @bridge.value(0.27),
            @bridge.value(
              @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.4)),
            ),
            @bridge.value("trim"),
            @bridge.value(0.56),
          ])
          |> ignore
        }
      }
      @bridge.invoke(v_part.val, [
        @bridge.value(
          @bridge.number(@bridge.add(v_x, v_width)) -
          @bridge.number(@bridge.value(0.38)),
        ),
        @bridge.value(0.18),
        @bridge.value(0.38),
        @bridge.value(
          @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.4)),
        ),
        @bridge.value("trim"),
        @bridge.value(0.64),
      ])
      |> ignore
      @bridge.invoke(v_part.val, [
        @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(0.18))),
        @bridge.value(
          @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.92)),
        ),
        @bridge.add(v_width, @bridge.value(0.36)),
        @bridge.value(0.65),
        @bridge.value("trim"),
        @bridge.value(0.72),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_h.val, @bridge.value(18), ">")),
        ) {
        let mut v_f : @bridge.V = @bridge.value(2)
        let mut first_9126 = true
        while true {
          if first_9126 {
            first_9126 = false
          } else {
            ({
              v_f = @bridge.add(v_f, @bridge.value(3))
              v_f
            })
            |> ignore
          }
          if !@bridge.truth(@bridge.value(@bridge.compare(v_f, v_n, "<"))) {
            break
          }
          @bridge.invoke(v_part.val, [
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_f) * @bridge.number(v_step.val)),
              ) -
              @bridge.number(@bridge.value(0.2)),
            ),
            v_width,
            @bridge.value(0.48),
            @bridge.value("wall"),
            @bridge.value(0.39),
          ])
          |> ignore
        }
      }
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_family, @bridge.value("hall"))),
      ) {
      if @bridge.truth(
          @bridge.and_then(v_front, () => {
            @bridge.value(@bridge.compare(v_w.val, @bridge.value(5), ">"))
          }),
        ) {
        @bridge.invoke(v_curtain.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.17)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.66)),
          ),
          @bridge.value(0.2),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.68)),
          ),
          @bridge.value(2.6),
        ])
        |> ignore
        @bridge.invoke(v_part.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.13)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.68)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.74)),
          ),
          @bridge.value(0.42),
          @bridge.value("trim"),
          @bridge.value(1.15),
        ])
        |> ignore
      } else {
        @bridge.invoke(v_curtain.val, [
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.1)),
          ),
          @bridge.value(
            @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.8)),
          ),
          @bridge.value(
            @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.62)),
          ),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1.6),
            @bridge.value(
              @bridge.number(v_h.val) * @bridge.number(@bridge.value(0.23)),
            ),
          ]),
          @bridge.value(3.1),
        ])
        |> ignore
      }
    } else {
      let v_margin : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.09)),
        ),
        @bridge.value(2.1),
      ])
      let v_x : @bridge.V = if @bridge.truth(v_end) {
        @bridge.value(
          @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.22)),
        )
      } else {
        v_margin
      }
      let v_width : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_w.val) - @bridge.number(v_x)),
        ) -
        @bridge.number(
          if @bridge.truth(v_end) {
            @bridge.value(
              @bridge.number(v_w.val) * @bridge.number(@bridge.value(0.23)),
            )
          } else {
            v_margin
          },
        ),
      )
      @bridge.invoke(v_curtain.val, [
        v_x,
        v_width,
        @bridge.value(0.28),
        @bridge.value(
          @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.94)),
        ),
        @bridge.value(2.95),
      ])
      |> ignore
      let v_spans : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(
            @bridge.number(v_width) /
            @bridge.number(
              if @bridge.truth(v_front) {
                @bridge.value(8)
              } else {
                @bridge.value(6.5)
              },
            ),
          ),
        ]),
      ])
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_9602 = true
        while true {
          if first_9602 {
            first_9602 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_spans, "<="))) {
            break
          }
          @bridge.invoke(v_part.val, [
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_width) * @bridge.number(v_i),
                      ),
                    ) /
                    @bridge.number(v_spans),
                  ),
                ),
              ) -
              @bridge.number(@bridge.value(0.2)),
            ),
            @bridge.value(0.25),
            @bridge.value(0.4),
            @bridge.value(
              @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.62)),
            ),
            @bridge.value("trim"),
            @bridge.value(0.49),
          ])
          |> ignore
        }
      }
      {
        let mut v_f : @bridge.V = @bridge.value(1)
        let mut first_9683 = true
        while true {
          if first_9683 {
            first_9683 = false
          } else {
            ({
              let prior = v_f
              ({
                v_f = @bridge.add(v_f, @bridge.value(1))
                v_f
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(@bridge.value(@bridge.compare(v_f, v_n, "<"))) {
            break
          }
          @bridge.invoke(v_part.val, [
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_f) * @bridge.number(v_step.val)),
              ) -
              @bridge.number(@bridge.value(0.05)),
            ),
            v_width,
            if @bridge.truth(v_front) {
              @bridge.value(0.27)
            } else {
              @bridge.value(0.45)
            },
            @bridge.value("wall"),
            @bridge.value(0.31),
          ])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.and_then(v_front, () => {
            @bridge.value(@bridge.compare(v_width, @bridge.value(7), ">"))
          }),
        ) {
        @bridge.invoke(v_part.val, [
          v_x,
          @bridge.value(
            @bridge.number(@bridge.value(0.91)) * @bridge.number(v_step.val),
          ),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(7.4),
            v_width,
          ]),
          @bridge.value(0.35),
          @bridge.value("trim"),
          @bridge.value(1.25),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_part.val, [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_h.val) - @bridge.number(@bridge.value(0.3)),
      ),
      v_w.val,
      @bridge.value(0.3),
      @bridge.value("trim"),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.missing
  })
  v_building_bands.val = @bridge.value((
    v_id : @bridge.V,
    v_metric : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_floors : @bridge.V = @bridge.get(
      v_yiyuan_west_to_east.val,
      @bridge.text(v_id),
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_floors)), () => {
          @bridge.value(
            !@bridge.equal(@bridge.get(v_metric, "length"), @bridge.value(4)),
          )
        }),
      ) {
      return @bridge.list([
        @bridge.object([
          ("height", v_height),
          ("shape", @bridge.value((v_ring : @bridge.V) => { return v_ring })),
        ]),
      ])
    }
    let v_order : @bridge.V = @bridge.call(
      @bridge.call(v_metric, "map", [
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => { return v_i }),
      ]),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(v_metric, @bridge.text(v_a)),
                @bridge.text(@bridge.value(0)),
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.get(v_metric, @bridge.text(v_b)),
                @bridge.text(@bridge.value(0)),
              ),
            ),
          )
        }),
      ],
    )
    let v_north_first : @bridge.V = @bridge.value((
      v_a : @bridge.V,
      v_b : @bridge.V,
    ) => {
      @bridge.value(
        @bridge.number(
          @bridge.get(
            @bridge.get(v_metric, @bridge.text(v_a)),
            @bridge.text(@bridge.value(1)),
          ),
        ) -
        @bridge.number(
          @bridge.get(
            @bridge.get(v_metric, @bridge.text(v_b)),
            @bridge.text(@bridge.value(1)),
          ),
        ),
      )
    })
    let group_10554 : @bridge.V = @bridge.call(
      @bridge.call(v_order, "slice", [@bridge.value(0), @bridge.value(2)]),
      "sort",
      [v_north_first],
    )
    let v_nw : @bridge.V = @bridge.get(group_10554, "0")
    let v_sw : @bridge.V = @bridge.get(group_10554, "1")
    let group_10596 : @bridge.V = @bridge.call(
      @bridge.call(v_order, "slice", [@bridge.value(2)]),
      "sort",
      [v_north_first],
    )
    let v_ne : @bridge.V = @bridge.get(group_10596, "0")
    let v_se : @bridge.V = @bridge.get(group_10596, "1")
    let v_mix : @bridge.V = @bridge.value((
      v_a : @bridge.V,
      v_b : @bridge.V,
      v_t : @bridge.V,
    ) => {
      @bridge.list([
        @bridge.add(
          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
              ),
            ) *
            @bridge.number(v_t),
          ),
        ),
        @bridge.add(
          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
                @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
              ),
            ) *
            @bridge.number(v_t),
          ),
        ),
      ])
    })
    let v_result : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while true {
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_i, @bridge.get(v_floors, "length"), "<"),
            ),
          ) {
          break
        }
        let mut v_j : @bridge.V = @bridge.add(v_i, @bridge.value(1))
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_j, @bridge.get(v_floors, "length"), "<"),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_floors, @bridge.text(v_j)),
                        @bridge.get(v_floors, @bridge.text(v_i)),
                      ),
                    )
                  },
                ),
              ) {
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
        let v_l : @bridge.V = @bridge.value(
          @bridge.number(v_i) / @bridge.number(@bridge.get(v_floors, "length")),
        )
        let v_r : @bridge.V = @bridge.value(
          @bridge.number(v_j) / @bridge.number(@bridge.get(v_floors, "length")),
        )
        @bridge.call(v_result, "push", [
          @bridge.object([
            (
              "height",
              @bridge.value(
                @bridge.number(@bridge.get(v_floors, @bridge.text(v_i))) *
                @bridge.number(@bridge.value(2.9)),
              ),
            ),
            (
              "shape",
              @bridge.value((v_p : @bridge.V) => {
                @bridge.list([
                  @bridge.invoke(v_mix, [
                    @bridge.get(v_p, @bridge.text(v_nw)),
                    @bridge.get(v_p, @bridge.text(v_ne)),
                    v_l,
                  ]),
                  @bridge.invoke(v_mix, [
                    @bridge.get(v_p, @bridge.text(v_nw)),
                    @bridge.get(v_p, @bridge.text(v_ne)),
                    v_r,
                  ]),
                  @bridge.invoke(v_mix, [
                    @bridge.get(v_p, @bridge.text(v_sw)),
                    @bridge.get(v_p, @bridge.text(v_se)),
                    v_r,
                  ]),
                  @bridge.invoke(v_mix, [
                    @bridge.get(v_p, @bridge.text(v_sw)),
                    @bridge.get(v_p, @bridge.text(v_se)),
                    v_l,
                  ]),
                ])
              }),
            ),
          ]),
        ])
        |> ignore
        ({
          v_i = v_j
          v_i
        })
        |> ignore
      }
    }
    return v_result
  })
  v_palettes.val = @bridge.object([
    (
      "housing",
      @bridge.list([
        @bridge.value("#d7c6ac"),
        @bridge.value("#b5a38d"),
        @bridge.value("#efe1c7"),
        @bridge.value("#bfb8a9"),
        @bridge.value("#596976"),
        @bridge.value("#6b8490"),
        @bridge.value("#96aeb1"),
        @bridge.value("#59656b"),
      ]),
    ),
    (
      "limestone",
      @bridge.list([
        @bridge.value("#e3d8bb"),
        @bridge.value("#ada695"),
        @bridge.value("#f4ead1"),
        @bridge.value("#bab8a9"),
        @bridge.value("#42576c"),
        @bridge.value("#587687"),
        @bridge.value("#89a6ae"),
        @bridge.value("#666f75"),
      ]),
    ),
    (
      "garden",
      @bridge.list([
        @bridge.value("#d8d0c1"),
        @bridge.value("#aa9884"),
        @bridge.value("#ede2ce"),
        @bridge.value("#aaa99f"),
        @bridge.value("#384e61"),
        @bridge.value("#526b7c"),
        @bridge.value("#87a2ab"),
        @bridge.value("#535f6a"),
      ]),
    ),
    (
      "collegiate",
      @bridge.list([
        @bridge.value("#985a4c"),
        @bridge.value("#d8c8aa"),
        @bridge.value("#f0e3c9"),
        @bridge.value("#b8ada0"),
        @bridge.value("#503e39"),
        @bridge.value("#586672"),
        @bridge.value("#78858a"),
        @bridge.value("#766457"),
      ]),
    ),
    (
      "campus",
      @bridge.list([
        @bridge.value("#c7c6b9"),
        @bridge.value("#89938f"),
        @bridge.value("#eee8d8"),
        @bridge.value("#b8c0ba"),
        @bridge.value("#405560"),
        @bridge.value("#557984"),
        @bridge.value("#82a4a9"),
        @bridge.value("#64757a"),
      ]),
    ),
    (
      "industry",
      @bridge.list([
        @bridge.value("#a8b1ad"),
        @bridge.value("#6d7878"),
        @bridge.value("#d8ddcf"),
        @bridge.value("#a0a8a6"),
        @bridge.value("#354a50"),
        @bridge.value("#546f73"),
        @bridge.value("#819894"),
        @bridge.value("#515f62"),
      ]),
    ),
    (
      "xingke",
      @bridge.list([
        @bridge.value("#616b70"),
        @bridge.value("#374549"),
        @bridge.value("#d4d8cf"),
        @bridge.value("#a0aaa8"),
        @bridge.value("#374d4e"),
        @bridge.value("#728980"),
        @bridge.value("#99aca1"),
        @bridge.value("#adb8b6"),
      ]),
    ),
    (
      "delivery",
      @bridge.list([
        @bridge.value("#e6e5dc"),
        @bridge.value("#3e484e"),
        @bridge.value("#f6f3e7"),
        @bridge.value("#c2c5c2"),
        @bridge.value("#364854"),
        @bridge.value("#596d78"),
        @bridge.value("#879ba2"),
        @bridge.value("#c96c3d"),
      ]),
    ),
    (
      "silver",
      @bridge.list([
        @bridge.value("#aeb9ba"),
        @bridge.value("#717f83"),
        @bridge.value("#d9ded6"),
        @bridge.value("#aab4b1"),
        @bridge.value("#43555a"),
        @bridge.value("#677f82"),
        @bridge.value("#92aaa7"),
        @bridge.value("#566368"),
      ]),
    ),
    (
      "robotics",
      @bridge.list([
        @bridge.value("#e1dfd2"),
        @bridge.value("#9ca8a5"),
        @bridge.value("#f2eddb"),
        @bridge.value("#bac5bc"),
        @bridge.value("#2d4755"),
        @bridge.value("#4c6978"),
        @bridge.value("#829ca3"),
        @bridge.value("#888f8a"),
      ]),
    ),
    (
      "hall",
      @bridge.list([
        @bridge.value("#d3c3a9"),
        @bridge.value("#927f70"),
        @bridge.value("#ebdfc7"),
        @bridge.value("#b3ac99"),
        @bridge.value("#425753"),
        @bridge.value("#647b74"),
        @bridge.value("#91a69b"),
        @bridge.value("#706d65"),
      ]),
    ),
  ])
  v_roles.val = @bridge.list([
    @bridge.value("wall"),
    @bridge.value("base"),
    @bridge.value("trim"),
    @bridge.value("roof"),
    @bridge.value("reveal"),
    @bridge.value("glass"),
    @bridge.value("sky"),
    @bridge.value("metal"),
  ])
  v_residential.val = @bridge.object([
    ("yiyuan", @bridge.value("collegiate")),
    ("xingyao", @bridge.value("limestone")),
    ("guoyu", @bridge.value("garden")),
    ("guoxian", @bridge.value("garden")),
    ("huanyu", @bridge.value("garden")),
    ("jinmao", @bridge.value("limestone")),
    ("peak", @bridge.value("limestone")),
    ("rong", @bridge.value("garden")),
  ])
  v_yiyuan_west_to_east.val = @bridge.object([
    (
      "yiyuan-962102794-3",
      @bridge.list([@bridge.value(7), @bridge.value(5), @bridge.value(5)]),
    ),
    (
      "yiyuan-962102794-6",
      @bridge.list([
        @bridge.value(6),
        @bridge.value(6),
        @bridge.value(6),
        @bridge.value(4),
      ]),
    ),
    (
      "yiyuan-962102794-9",
      @bridge.list([
        @bridge.value(6),
        @bridge.value(6),
        @bridge.value(6),
        @bridge.value(4),
      ]),
    ),
    (
      "yiyuan-962102794-12",
      @bridge.list([
        @bridge.value(7),
        @bridge.value(7),
        @bridge.value(7),
        @bridge.value(4),
      ]),
    ),
  ])
  @bridge.object([
    ("decodeStudyRing", v_decode_study_ring.val),
    ("facadePlan", v_facade_plan.val),
    ("solarRows", v_solar_rows.val),
    ("elevation", v_elevation.val),
    ("buildingBands", v_building_bands.val),
  ])
}
