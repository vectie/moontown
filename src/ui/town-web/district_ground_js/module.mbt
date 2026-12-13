///|
/// src/ui/landmark-studio/web/district-ground.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cells : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_projects : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_known_units : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_initialized : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_night : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_hour : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_poly : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inside : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_d2 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_districts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reserved : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_projected : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_plan_for : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compact_tiles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compact_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_keep_compact_tile : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_surface : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roof_plant : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_volumes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_volume_pixels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_discard_volume : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_volume : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_volume : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_expand_traffic_band : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_depth : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_nearer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focus_district : Ref[@bridge.V] = Ref(@bridge.missing)
  v_set_hour.val = @bridge.value((v_hour : @bridge.V) => {
    ({
      v_night.val = @bridge.alternative(
        @bridge.value(@bridge.compare(v_hour, @bridge.value(7), "<")),
        () => @bridge.value(@bridge.compare(v_hour, @bridge.value(18), ">=")),
      )
      v_night.val
    })
    |> ignore
    @bridge.missing
  })
  v_load_districts.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_res : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("district-ground.json"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_res, "ok")))) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.add(
              @bridge.value("district geometry "),
              @bridge.get(v_res, "status"),
            ),
          ]),
        )
      }
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_res, "json", []),
      )
      for item_1146 in @bridge.entries(v_data) {
        let group_1156 : @bridge.V = item_1146
        let v_key : @bridge.V = @bridge.get(group_1156, "0")
        let v_kind : @bridge.V = @bridge.get(group_1156, "1")
        let v_h : @bridge.V = @bridge.get(group_1156, "2")
        let v_ring : @bridge.V = @bridge.get(group_1156, "3")
        let v_source : @bridge.V = @bridge.get(group_1156, "4")
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(v_ring, "reduce", [
              @bridge.value((v_s : @bridge.V, v_p : @bridge.V) => {
                @bridge.add(
                  @bridge.add(
                    v_s,
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                  ),
                  @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                )
              }),
              @bridge.value(0),
            ]),
          ) /
          @bridge.number(@bridge.get(v_ring, "length")),
        )
        let v_xs : @bridge.V = @bridge.checked_call(v_ring, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.get(v_p, @bridge.text(@bridge.value(0)))
          }),
        ])
        let v_ys : @bridge.V = @bridge.checked_call(v_ring, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.get(v_p, @bridge.text(@bridge.value(1)))
          }),
        ])
        let v_u : @bridge.V = @bridge.object([
          ("key", v_key),
          ("kind", v_kind),
          ("h", v_h),
          ("ring", v_ring),
          ("z", v_z),
          ("source", v_source),
          ("textures", @bridge.list([])),
        ])
        if @bridge.truth(@bridge.get(v_source, "id")) {
          @bridge.checked_call(v_known_units.val, "add", [
            @bridge.get(v_source, "id"),
          ])
          |> ignore
        }
        let v_row : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "floor",
          [v_z],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.checked_call(v_rows.val, "has", [v_row])),
            ),
          ) {
          @bridge.checked_call(v_rows.val, "set", [v_row, @bridge.list([])])
          |> ignore
        }
        @bridge.checked_call(
          @bridge.checked_call(v_rows.val, "get", [v_row]),
          "push",
          [v_u],
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_projects.val, "has", [v_key]),
              ),
            ),
          ) {
          @bridge.checked_call(v_projects.val, "set", [v_key, @bridge.list([])])
          |> ignore
        }
        @bridge.checked_call(
          @bridge.checked_call(v_projects.val, "get", [v_key]),
          "push",
          [v_u],
        )
        |> ignore
        let mut v_x : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "floor",
          [
            @bridge.checked_call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_xs]),
              ]),
            ),
          ],
        )
        let mut first_1531 = true
        while true {
          if first_1531 {
            first_1531 = false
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
              @bridge.value(
                @bridge.compare(
                  v_x,
                  @bridge.checked_call(@bridge.global("Math"), "floor", [
                    @bridge.checked_call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                      ]),
                    ),
                  ]),
                  "<=",
                ),
              ),
            ) {
            break
          }
          let mut v_y : @bridge.V = @bridge.checked_call(
            @bridge.global("Math"),
            "floor",
            [
              @bridge.checked_call(
                @bridge.global("Math"),
                "min",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                ]),
              ),
            ],
          )
          let mut first_1604 = true
          while true {
            if first_1604 {
              first_1604 = false
            } else {
              ({
                let prior = v_y
                ({
                  v_y = @bridge.add(v_y, @bridge.value(1))
                  v_y
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.checked_call(@bridge.global("Math"), "floor", [
                      @bridge.checked_call(
                        @bridge.global("Math"),
                        "max",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                        ]),
                      ),
                    ]),
                    "<=",
                  ),
                ),
              ) {
              break
            }
            let v_i : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(v_x) * @bridge.number(@bridge.value(256)),
              ),
              v_y,
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_cells.val, "has", [v_i]),
                  ),
                ),
              ) {
              @bridge.checked_call(v_cells.val, "set", [v_i, @bridge.list([])])
              |> ignore
            }
            @bridge.checked_call(
              @bridge.checked_call(v_cells.val, "get", [v_i]),
              "push",
              [v_u],
            )
            |> ignore
          }
        }
      }
      for
        item_1751 in @bridge.entries(
          @bridge.checked_call(v_rows.val, "values", []),
        ) {
        let v_list : @bridge.V = item_1751
        @bridge.checked_call(v_list, "sort", [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "z")) -
              @bridge.number(@bridge.get(v_b, "z")),
            )
          }),
        ])
        |> ignore
      }
      ({
        v_initialized.val = @bridge.value(true)
        v_initialized.val
      })
      |> ignore
      @bridge.missing
    })
  })
  v_reserved.val = @bridge.value((
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_pad : @bridge.V,
  ) => {
    {
      let mut v_i : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(@bridge.number(v_x) - @bridge.number(v_pad)),
      ])
      let mut first_1864 = true
      while true {
        if first_1864 {
          first_1864 = false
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
                @bridge.call(@bridge.global("Math"), "floor", [
                  @bridge.add(v_x, v_pad),
                ]),
                "<=",
              ),
            ),
          ) {
          break
        }
        let mut v_j : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "floor",
          [@bridge.value(@bridge.number(v_y) - @bridge.number(v_pad))],
        )
        let mut first_1917 = true
        while true {
          if first_1917 {
            first_1917 = false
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
                  @bridge.call(@bridge.global("Math"), "floor", [
                    @bridge.add(v_y, v_pad),
                  ]),
                  "<=",
                ),
              ),
            ) {
            break
          }
          let v_batch : @bridge.V = @bridge.call(v_cells.val, "get", [
            @bridge.add(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(256)),
              ),
              v_j,
            ),
          ])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_batch))) {
            continue
          }
          for item_2021 in @bridge.entries(v_batch) {
            let group_2031 : @bridge.V = item_2021
            let v_ring : @bridge.V = @bridge.get(group_2031, "ring")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.invoke(v_inside.val, [v_ring, v_x, v_y]),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(v_pad, @bridge.value(0), ">"),
                      ),
                      () => {
                        @bridge.call(v_ring, "some", [
                          @bridge.value((v_a : @bridge.V, v_k : @bridge.V) => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.invoke(v_d2.val, [
                                  @bridge.list([v_x, v_y]),
                                  v_a,
                                  @bridge.get(
                                    v_ring,
                                    @bridge.text(
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.add(v_k, @bridge.value(1)),
                                        ) %
                                        @bridge.number(
                                          @bridge.get(v_ring, "length"),
                                        ),
                                      ),
                                    ),
                                  ),
                                ]),
                                @bridge.value(
                                  @bridge.number(v_pad) * @bridge.number(v_pad),
                                ),
                                "<=",
                              ),
                            )
                          }),
                        ])
                      },
                    )
                  },
                ),
              ) {
              return @bridge.value(true)
            }
          }
        }
      }
    }
    return @bridge.value(false)
  })
  v_projected.val = @bridge.value((v_u : @bridge.V, v_f : @bridge.V) => {
    return @bridge.call(@bridge.get(v_u, "ring"), "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_2210 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_2210, "0")
        let v_y : @bridge.V = @bridge.get(group_2210, "1")
        @bridge.list([
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_f, "w")) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(32)) *
                      @bridge.number(
                        @bridge.value(@bridge.number(v_x) - @bridge.number(v_y)),
                      ),
                    ),
                  ) -
                  @bridge.number(@bridge.get(v_f, "cx")),
                ),
              ) *
              @bridge.number(@bridge.get(v_f, "z")),
            ),
          ),
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_f, "h")) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(16)) *
                      @bridge.number(@bridge.add(v_x, v_y)),
                    ),
                  ) -
                  @bridge.number(@bridge.get(v_f, "cy")),
                ),
              ) *
              @bridge.number(@bridge.get(v_f, "z")),
            ),
          ),
        ])
      }),
    ])
  })
  v_plan_for.val = @bridge.value((v_u : @bridge.V) => {
    let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.get(v_u, "plan")) {
      return @bridge.get(v_u, "plan")
    }
    v_source.val = @bridge.get(v_u, "source")
    let v_metric : @bridge.V = if @bridge.truth(v_source.val) {
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "decodeStudyRing"), [
          @bridge.get(v_source.val, "ring"),
        ]),
        "map",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2401 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_2401, "0")
            let v_y : @bridge.V = @bridge.get(group_2401, "1")
            @bridge.list([
              @bridge.value(
                @bridge.number(v_x) *
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_source.val, "scale"),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_y) *
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_source.val, "scale"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ])
          }),
        ],
      )
    } else {
      @bridge.call(@bridge.get(v_u, "ring"), "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_2464 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_2464, "0")
          let v_y : @bridge.V = @bridge.get(group_2464, "1")
          @bridge.list([
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(15)),
            ),
            @bridge.value(
              @bridge.number(v_y) * @bridge.number(@bridge.value(15)),
            ),
          ])
        }),
      ])
    }
    return @bridge.put(
      v_u,
      "plan",
      @bridge.invoke(@bridge.get(bindings, "facadePlan"), [
        @bridge.get(v_u, "key"),
        @bridge.get(v_u, "kind"),
        @bridge.get(v_u, "h"),
        v_metric,
        @bridge.get(v_source.val, "id"),
      ]),
    )
  })
  v_keep_compact_tile.val = @bridge.value((
    v_tile : @bridge.V,
    v_variants : @bridge.V,
    v_phase : @bridge.V,
  ) => {
    let v_bytes : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_tile, "width")) *
          @bridge.number(@bridge.get(v_tile, "height")),
        ),
      ) *
      @bridge.number(@bridge.value(4)),
    )
    @bridge.call(v_compact_tiles.val, "set", [
      v_tile,
      @bridge.object([
        ("variants", v_variants),
        ("phase", v_phase),
        ("bytes", v_bytes),
      ]),
    ])
    |> ignore
    ({
      v_compact_bytes.val = @bridge.add(v_compact_bytes.val, v_bytes)
      v_compact_bytes.val
    })
    |> ignore
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_compact_bytes.val,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(12)) *
                      @bridge.number(@bridge.value(1024)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(1024)),
                ),
                ">",
              ),
            ),
          ) {
      let group_2884 : @bridge.V = @bridge.get(
        @bridge.call(@bridge.call(v_compact_tiles.val, "entries", []), "next", []),
        "value",
      )
      let v_old : @bridge.V = @bridge.get(group_2884, "0")
      let v_record : @bridge.V = @bridge.get(group_2884, "1")
      @bridge.put(
        @bridge.get(v_record, "variants"),
        @bridge.text(@bridge.get(v_record, "phase")),
        @bridge.null_value,
      )
      |> ignore
      ({
        v_compact_bytes.val = @bridge.value(
          @bridge.number(v_compact_bytes.val) -
          @bridge.number(@bridge.get(v_record, "bytes")),
        )
        v_compact_bytes.val
      })
      |> ignore
      @bridge.call(v_compact_tiles.val, "delete", [v_old]) |> ignore
      @bridge.put(
        v_old,
        "width",
        @bridge.put(v_old, "height", @bridge.value(0)),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_surface.val = @bridge.value((
    v_u : @bridge.V,
    v_plan : @bridge.V,
    v_edge : @bridge.V,
  ) => {
    let v_compact : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_variants : @bridge.V = @bridge.put(
      @bridge.get(v_u, "textures"),
      @bridge.text(@bridge.get(v_edge, "index")),
      @bridge.or_else(
        @bridge.get(
          @bridge.get(v_u, "textures"),
          @bridge.text(@bridge.get(v_edge, "index")),
        ),
        () => @bridge.list([]),
      ),
    )
    let v_phase : @bridge.V = if @bridge.truth(v_night.val) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
    if @bridge.truth(@bridge.get(v_variants, @bridge.text(v_phase))) {
      let v_tile : @bridge.V = @bridge.get(v_variants, @bridge.text(v_phase))
      let v_record : @bridge.V = @bridge.call(v_compact_tiles.val, "get", [
        v_tile,
      ])
      if @bridge.truth(v_record) {
        @bridge.call(v_compact_tiles.val, "delete", [v_tile]) |> ignore
        @bridge.call(v_compact_tiles.val, "set", [v_tile, v_record]) |> ignore
      }
      return v_tile
    }
    v_compact.val = @bridge.value(
      !@bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
              "compact",
            ),
          ),
        ),
      ),
    )
    let v_scale : @bridge.V = if @bridge.truth(v_compact.val) {
      @bridge.value(1.5)
    } else {
      @bridge.value(3)
    }
    v_tile.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("canvas"),
    ])
    @bridge.put(
      v_tile.val,
      "width",
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(320),
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(
              @bridge.number(@bridge.get(v_edge, "len")) *
              @bridge.number(v_scale),
            ),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      v_tile.val,
      "height",
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(200),
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(
              @bridge.number(@bridge.get(v_u, "h")) * @bridge.number(v_scale),
            ),
          ]),
        ]),
      ]),
    )
    |> ignore
    let v_ctx : @bridge.V = @bridge.call(v_tile.val, "getContext", [
      @bridge.value("2d"),
      @bridge.object([("alpha", @bridge.value(false))]),
    ])
    @bridge.put(
      v_ctx,
      "fillStyle",
      @bridge.get(@bridge.get(v_plan, "colors"), "wall"),
    )
    |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.get(v_tile.val, "width"),
      @bridge.get(v_tile.val, "height"),
    ])
    |> ignore
    @bridge.call(v_ctx, "setTransform", [
      @bridge.value(
        @bridge.number(@bridge.get(v_tile.val, "width")) /
        @bridge.number(@bridge.get(v_edge, "len")),
      ),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(-@bridge.number(@bridge.get(v_tile.val, "height"))),
        ) /
        @bridge.number(@bridge.get(v_u, "h")),
      ),
      @bridge.value(0),
      @bridge.get(v_tile.val, "height"),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "elevation"), [
      v_plan,
      v_edge,
      @bridge.value((
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_role : @bridge.V,
      ) => {
        @bridge.put(
          v_ctx,
          "fillStyle",
          if @bridge.truth(
              @bridge.and_then(v_night.val, () => {
                @bridge.value(@bridge.equal(v_role, @bridge.value("lamp")))
              }),
            ) {
            @bridge.value("#ffe0a6")
          } else {
            @bridge.get(@bridge.get(v_plan, "colors"), @bridge.text(v_role))
          },
        )
        |> ignore
        @bridge.call(v_ctx, "fillRect", [v_x, v_y, v_w, v_h]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.put(v_variants, @bridge.text(v_phase), v_tile.val) |> ignore
    if @bridge.truth(v_compact.val) {
      @bridge.invoke(v_keep_compact_tile.val, [v_tile.val, v_variants, v_phase])
      |> ignore
    }
    return v_tile.val
  })
  // orbit model. Store barycentric weights so the block works in both map cameras.
  v_roof_plant.val = @bridge.value((v_plan : @bridge.V) => {
    let v_a : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_e : @bridge.V = @bridge.get(v_plan, "edges")
    let v_ps : @bridge.V = @bridge.call(v_e, "map", [
      @bridge.value((v_v : @bridge.V) => {
        @bridge.list([@bridge.get(v_v, "x"), @bridge.get(v_v, "z")])
      }),
    ])
    let v_n : @bridge.V = @bridge.get(v_ps, "length")
    let v_p : @bridge.V = @bridge.call(v_ps, "reduce", [
      @bridge.value((v_a : @bridge.V, v_v : @bridge.V) => {
        @bridge.list([
          @bridge.add(
            @bridge.get(v_a, @bridge.text(@bridge.value(0))),
            @bridge.value(
              @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(0)))) /
              @bridge.number(v_n),
            ),
          ),
          @bridge.add(
            @bridge.get(v_a, @bridge.text(@bridge.value(1))),
            @bridge.value(
              @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(1)))) /
              @bridge.number(v_n),
            ),
          ),
        ])
      }),
      @bridge.list([@bridge.value(0), @bridge.value(0)]),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(
                  v_inside.val,
                  @bridge.spread([
                    @bridge.list([v_ps]),
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                ),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_plan, "family"),
                  @bridge.value("robotics"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_plan, "family"),
                @bridge.value("xingke"),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_clearance : @bridge.V = @bridge.call(@bridge.global("Math"), "sqrt", [
      @bridge.call(
        @bridge.global("Math"),
        "min",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_ps, "map", [
              @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
                @bridge.invoke(v_d2.val, [
                  v_p,
                  v_v,
                  @bridge.get(
                    v_ps,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                        @bridge.number(v_n),
                      ),
                    ),
                  ),
                ])
              }),
            ]),
          ]),
        ]),
      ),
    ])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_clearance, @bridge.value(2.7), "<")),
      ) {
      return @bridge.null_value
    }
    let v_axis : @bridge.V = @bridge.call(v_e, "reduce", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_a, "len"),
                @bridge.get(v_b, "len"),
                ">",
              ),
            ),
          ) {
          v_a
        } else {
          v_b
        }
      }),
    ])
    let v_w : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(
        @bridge.number(v_clearance) * @bridge.number(@bridge.value(1.4)),
      ),
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_plan, "form"), @bridge.value("homes")),
          ),
        ) {
        @bridge.value(7)
      } else {
        @bridge.value(11)
      },
    ])
    let v_d : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(
        @bridge.number(v_clearance) * @bridge.number(@bridge.value(0.85)),
      ),
      @bridge.value(5),
    ])
    v_a.val = @bridge.get(v_ps, @bridge.text(@bridge.value(0)))
    v_b.val = @bridge.get(v_ps, @bridge.text(@bridge.value(1)))
    let v_ux : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_b.val, @bridge.text(@bridge.value(0)))) -
      @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(0)))),
    )
    let v_uy : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_b.val, @bridge.text(@bridge.value(1)))) -
      @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(1)))),
    )
    let mut v_j : @bridge.V = @bridge.value(2)
    let mut v_det : @bridge.V = @bridge.value(0)
    while @bridge.truth(@bridge.value(@bridge.compare(v_j, v_n, "<"))) {
      ({
        v_det = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_ux) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_ps, @bridge.text(v_j)),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(v_a.val, @bridge.text(@bridge.value(1))),
                  ),
                ),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_uy) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_ps, @bridge.text(v_j)),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(v_a.val, @bridge.text(@bridge.value(0))),
                  ),
                ),
              ),
            ),
          ),
        )
        v_det
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "abs", [v_det]),
              @bridge.value(0.1),
              ">",
            ),
          ),
        ) {
        break
      }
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
    if @bridge.truth(@bridge.value(@bridge.equal(v_j, v_n))) {
      return @bridge.null_value
    }
    let v_vx : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.get(v_ps, @bridge.text(v_j)),
          @bridge.text(@bridge.value(0)),
        ),
      ) -
      @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(0)))),
    )
    let v_vy : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.get(v_ps, @bridge.text(v_j)),
          @bridge.text(@bridge.value(1)),
        ),
      ) -
      @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(1)))),
    )
    let v_weights : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.list([
          @bridge.value(1),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.list([@bridge.value(1), @bridge.value(1)]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_4881 : @bridge.V = arg_0
          let v_dx : @bridge.V = @bridge.get(group_4881, "0")
          let v_dy : @bridge.V = @bridge.get(group_4881, "1")
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_axis, "tx")) *
                              @bridge.number(v_dx),
                            ),
                          ) *
                          @bridge.number(v_w),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_axis, "tz")) *
                            @bridge.number(v_dy),
                          ),
                        ) *
                        @bridge.number(v_d),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            ) -
            @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(0)))),
          )
          let v_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_axis, "tz")) *
                            @bridge.number(v_dx),
                          ),
                        ) *
                        @bridge.number(v_w),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_axis, "tx")) *
                          @bridge.number(v_dy),
                        ),
                      ) *
                      @bridge.number(v_d),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ) -
            @bridge.number(@bridge.get(v_a.val, @bridge.text(@bridge.value(1)))),
          )
          return @bridge.list([
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_x) * @bridge.number(v_vy)),
                  ) -
                  @bridge.number(
                    @bridge.value(@bridge.number(v_y) * @bridge.number(v_vx)),
                  ),
                ),
              ) /
              @bridge.number(v_det),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_ux) * @bridge.number(v_y)),
                  ) -
                  @bridge.number(
                    @bridge.value(@bridge.number(v_uy) * @bridge.number(v_x)),
                  ),
                ),
              ) /
              @bridge.number(v_det),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("j", v_j),
      ("weights", v_weights),
      (
        "height",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_plan, "form"), @bridge.value("homes")),
            ),
          ) {
          @bridge.value(1.65)
        } else {
          @bridge.value(1.18)
        },
      ),
    ])
  })
  v_draw.val = @bridge.value((v_c : @bridge.V, v_u : @bridge.V, v_f : @bridge.V) => {
    let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_court : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_r : @bridge.V = @bridge.invoke(v_projected.val, [v_u, v_f])
    v_h.val = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_u, "h")) *
          @bridge.number(@bridge.value(0.68)),
        ),
      ) *
      @bridge.number(@bridge.get(v_f, "z")),
    )
    v_court.val = if @bridge.truth(
        @bridge.get(@bridge.get(@bridge.get(v_u, "source"), "court"), "length"),
      ) {
      @bridge.invoke(v_projected.val, [
        @bridge.object([
          ("ring", @bridge.get(@bridge.get(v_u, "source"), "court")),
        ]),
        v_f,
      ])
    } else {
      @bridge.list([])
    }
    @bridge.invoke(v_draw_volume.val, [v_c, v_u, v_r, v_h.val, v_f, v_court.val])
    |> ignore
    @bridge.missing
  })
  v_discard_volume.val = @bridge.value((v_unit : @bridge.V) => {
    let v_tile : Ref[@bridge.V] = Ref(@bridge.missing)
    v_tile.val = @bridge.get(
      @bridge.call(v_volumes.val, "get", [v_unit]),
      "tile",
    )
    ({
      v_volume_pixels.val = @bridge.value(
        @bridge.number(v_volume_pixels.val) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_tile.val, "width")) *
            @bridge.number(@bridge.get(v_tile.val, "height")),
          ),
        ),
      )
      v_volume_pixels.val
    })
    |> ignore
    @bridge.put(
      v_tile.val,
      "width",
      @bridge.put(v_tile.val, "height", @bridge.value(0)),
    )
    |> ignore
    @bridge.call(v_volumes.val, "delete", [v_unit]) |> ignore
    @bridge.missing
  })
  v_draw_volume.val = @bridge.value((
    v_c : @bridge.V,
    v_u : @bridge.V,
    v_r : @bridge.V,
    v_h : @bridge.V,
    v_f : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_court : @bridge.V = @bridge.defaulted(arg_5, () => @bridge.list([]))
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_r, "every", [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      @bridge.value(-@bridge.number(@bridge.value(8))),
                      "<",
                    ),
                  )
                }),
              ]),
              () => {
                @bridge.call(v_r, "every", [
                  @bridge.value((v_p : @bridge.V) => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                        @bridge.add(@bridge.get(v_f, "w"), @bridge.value(8)),
                        ">",
                      ),
                    )
                  }),
                ])
              },
            ),
            () => {
              @bridge.call(v_r, "every", [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                      @bridge.value(-@bridge.number(@bridge.value(8))),
                      "<",
                    ),
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.call(v_r, "every", [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                    @bridge.add(
                      @bridge.add(@bridge.get(v_f, "h"), v_h),
                      @bridge.value(2),
                    ),
                    ">",
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_owner : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCanvasLifecycle",
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                    "compact",
                  ),
                  () => v_owner,
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_f, "z"),
                      @bridge.value(0.35),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_owner, "zoomPreview")),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownGoldenValleyCamera",
                    ),
                    "streetTransition",
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.global("globalThis"), "__townBakeZoomArt"),
              ),
            )
          },
        ),
      ) {
      let v_ratio : @bridge.V = @bridge.alternative(
        @bridge.get(v_owner, "pixelRatio"),
        () => @bridge.value(1),
      )
      let group_6062 : @bridge.V = @bridge.get(
        v_r,
        @bridge.text(@bridge.value(0)),
      )
      let v_x : @bridge.V = @bridge.get(group_6062, "0")
      let v_y : @bridge.V = @bridge.get(group_6062, "1")
      let mut v_sprite : @bridge.V = @bridge.call(v_volumes.val, "get", [v_u])
      if @bridge.truth(
          @bridge.and_then(v_sprite, () => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_sprite, "zoom"),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_f, "z")) -
                      @bridge.number(@bridge.value(1.0e-8)),
                    ),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_sprite, "night"), v_night.val),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_sprite, "ratio"), v_ratio),
                )
              },
            )
          }),
        ) {
        @bridge.invoke(v_discard_volume.val, [v_u]) |> ignore
        ({
          v_sprite = @bridge.null_value
          v_sprite
        })
        |> ignore
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_sprite))) {
        let v_xs : @bridge.V = @bridge.call(v_r, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.get(v_p, @bridge.text(@bridge.value(0)))
          }),
        ])
        let v_ys : @bridge.V = @bridge.call(v_r, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.get(v_p, @bridge.text(@bridge.value(1)))
          }),
        ])
        let v_left : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.call(
                    @bridge.global("Math"),
                    "min",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                    ]),
                  ),
                ) *
                @bridge.number(v_ratio),
              ),
            ]),
          ) -
          @bridge.number(@bridge.value(2)),
        )
        let v_top : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(
                            @bridge.global("Math"),
                            "min",
                            @bridge.spread([
                              @bridge.call(@bridge.global("Array"), "from", [
                                v_ys,
                              ]),
                            ]),
                          ),
                        ) -
                        @bridge.number(v_h),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(4)) *
                        @bridge.number(@bridge.get(v_f, "z")),
                      ),
                    ),
                  ),
                ) *
                @bridge.number(v_ratio),
              ),
            ]),
          ) -
          @bridge.number(@bridge.value(2)),
        )
        let v_width : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.call(
                        @bridge.global("Math"),
                        "max",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                        ]),
                      ),
                      @bridge.value(
                        @bridge.number(v_h) *
                        @bridge.number(@bridge.value(0.36)),
                      ),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
              @bridge.value(2),
            ),
          ) -
          @bridge.number(v_left),
        )
        let v_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.call(
                        @bridge.global("Math"),
                        "max",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                        ]),
                      ),
                      @bridge.value(
                        @bridge.number(v_h) *
                        @bridge.number(@bridge.value(0.16)),
                      ),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
              @bridge.value(2),
            ),
          ) -
          @bridge.number(v_top),
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_width) * @bridge.number(v_height),
                    ),
                    @bridge.value(350000),
                    "<=",
                  ),
                ),
                () => {
                  @bridge.value(@bridge.compare(v_width, @bridge.value(0), ">"))
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_height, @bridge.value(0), ">"))
              },
            ),
          ) {
          while @bridge.truth(
                  @bridge.and_then(@bridge.get(v_volumes.val, "size"), () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.add(
                          v_volume_pixels.val,
                          @bridge.value(
                            @bridge.number(v_width) * @bridge.number(v_height),
                          ),
                        ),
                        @bridge.value(3000000),
                        ">",
                      ),
                    )
                  }),
                ) {
            @bridge.invoke(v_discard_volume.val, [
              @bridge.get(
                @bridge.call(@bridge.call(v_volumes.val, "keys", []), "next", []),
                "value",
              ),
            ])
            |> ignore
          }
          let v_tile : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("canvas")],
          )
          @bridge.put(v_tile, "width", v_width) |> ignore
          @bridge.put(v_tile, "height", v_height) |> ignore
          let v_g : @bridge.V = @bridge.call(v_tile, "getContext", [
            @bridge.value("2d"),
          ])
          @bridge.call(v_g, "setTransform", [
            v_ratio,
            @bridge.value(0),
            @bridge.value(0),
            v_ratio,
            @bridge.value(-@bridge.number(v_left)),
            @bridge.value(-@bridge.number(v_top)),
          ])
          |> ignore
          @bridge.invoke(v_paint_volume.val, [v_g, v_u, v_r, v_h, v_f, v_court])
          |> ignore
          ({
            v_sprite = @bridge.object([
              ("tile", v_tile),
              ("zoom", @bridge.get(v_f, "z")),
              ("night", v_night.val),
              ("ratio", v_ratio),
              (
                "dx",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_left) / @bridge.number(v_ratio),
                    ),
                  ) -
                  @bridge.number(v_x),
                ),
              ),
              (
                "dy",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_top) / @bridge.number(v_ratio),
                    ),
                  ) -
                  @bridge.number(v_y),
                ),
              ),
            ])
            v_sprite
          })
          |> ignore
          ({
            v_volume_pixels.val = @bridge.add(
              v_volume_pixels.val,
              @bridge.value(@bridge.number(v_width) * @bridge.number(v_height)),
            )
            v_volume_pixels.val
          })
          |> ignore
        }
      }
      if @bridge.truth(v_sprite) {
        @bridge.call(v_volumes.val, "delete", [v_u]) |> ignore
        @bridge.call(v_volumes.val, "set", [v_u, v_sprite]) |> ignore
        let group_7242 : @bridge.V = v_sprite
        let v_tile : @bridge.V = @bridge.get(group_7242, "tile")
        let v_dx : @bridge.V = @bridge.get(group_7242, "dx")
        let v_dy : @bridge.V = @bridge.get(group_7242, "dy")
        let v_scale : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_f, "z")) /
          @bridge.number(@bridge.get(v_sprite, "zoom")),
        )
        @bridge.call(v_c, "drawImage", [
          v_tile,
          @bridge.add(
            v_x,
            @bridge.value(@bridge.number(v_dx) * @bridge.number(v_scale)),
          ),
          @bridge.add(
            v_y,
            @bridge.value(@bridge.number(v_dy) * @bridge.number(v_scale)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_tile, "width")) *
                @bridge.number(v_scale),
              ),
            ) /
            @bridge.number(v_ratio),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_tile, "height")) *
                @bridge.number(v_scale),
              ),
            ) /
            @bridge.number(v_ratio),
          ),
        ])
        |> ignore
        return @bridge.missing
      }
    }
    @bridge.invoke(v_paint_volume.val, [v_c, v_u, v_r, v_h, v_f, v_court])
    |> ignore
    @bridge.missing
  })
  v_paint_volume.val = @bridge.value((
    v_c : @bridge.V,
    v_u : @bridge.V,
    v_r : @bridge.V,
    v_h : @bridge.V,
    v_f : @bridge.V,
    v_court : @bridge.V,
  ) => {
    let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_t : @bridge.V = @bridge.call(v_r, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_7482 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_7482, "0")
        let v_y : @bridge.V = @bridge.get(group_7482, "1")
        @bridge.list([
          v_x,
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_h)),
        ])
      }),
    ])
    v_plan.val = @bridge.alternative(@bridge.get(v_u, "plan"), () => {
      @bridge.invoke(v_plan_for.val, [v_u])
    })
    let v_shadow : @bridge.V = @bridge.call(v_r, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_7545 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_7545, "0")
        let v_y : @bridge.V = @bridge.get(group_7545, "1")
        @bridge.list([
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_h) * @bridge.number(@bridge.value(0.36)),
            ),
          ),
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(v_h) * @bridge.number(@bridge.value(0.16)),
            ),
          ),
        ])
      }),
    ])
    @bridge.call(v_c, "save", []) |> ignore
    @bridge.put(v_c, "globalAlpha", @bridge.value(0.2)) |> ignore
    @bridge.call(v_c, "beginPath", []) |> ignore
    for
      item_7617 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_shadow]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_r, "map", [
                @bridge.value((v_p : @bridge.V, v_i : @bridge.V) => {
                  @bridge.list([
                    v_p,
                    @bridge.get(
                      v_r,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                          @bridge.number(@bridge.get(v_r, "length")),
                        ),
                      ),
                    ),
                    @bridge.get(
                      v_shadow,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                          @bridge.number(@bridge.get(v_r, "length")),
                        ),
                      ),
                    ),
                    @bridge.get(v_shadow, @bridge.text(v_i)),
                  ])
                }),
              ]),
            ]),
          ]),
        ),
      ) {
      let v_face : @bridge.V = item_7617
      let v_area : @bridge.V = @bridge.call(v_face, "reduce", [
        @bridge.value((v_v : @bridge.V, v_p : @bridge.V, v_i : @bridge.V) => {
          let v_q : @bridge.V = @bridge.get(
            v_face,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                @bridge.number(@bridge.get(v_face, "length")),
              ),
            ),
          )
          return @bridge.value(
            @bridge.number(
              @bridge.add(
                v_v,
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
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))) *
                @bridge.number(@bridge.get(v_q, @bridge.text(@bridge.value(0)))),
              ),
            ),
          )
        }),
        @bridge.value(0),
      ])
      @bridge.call(
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_area, @bridge.value(0), "<")),
          ) {
          @bridge.call(@bridge.call(v_face, "slice", []), "reverse", [])
        } else {
          v_face
        },
        "forEach",
        [
          @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
            let group_7869 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_7869, "0")
            let v_y : @bridge.V = @bridge.get(group_7869, "1")
            if @bridge.truth(v_i) {
              @bridge.call(v_c, "lineTo", [v_x, v_y])
            } else {
              @bridge.call(v_c, "moveTo", [v_x, v_y])
            }
          }),
        ],
      )
      |> ignore
      @bridge.call(v_c, "closePath", []) |> ignore
    }
    @bridge.put(v_c, "fillStyle", @bridge.value("#44633c")) |> ignore
    @bridge.call(v_c, "fill", []) |> ignore
    @bridge.call(v_c, "restore", []) |> ignore
    let v_winding : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
      @bridge.call(v_r, "reduce", [
        @bridge.value((v_a : @bridge.V, v_p : @bridge.V, v_i : @bridge.V) => {
          let v_q : @bridge.V = @bridge.get(
            v_r,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                @bridge.number(@bridge.get(v_r, "length")),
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
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))) *
                @bridge.number(@bridge.get(v_q, @bridge.text(@bridge.value(0)))),
              ),
            ),
          )
        }),
        @bridge.value(0),
      ]),
    ])
    v_edges.val = @bridge.call(
      @bridge.call(@bridge.get(v_plan.val, "edges"), "filter", [
        @bridge.value((v_e : @bridge.V) => {
          let v_j : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(@bridge.get(v_e, "index"), @bridge.value(1)),
            ) %
            @bridge.number(@bridge.get(v_r, "length")),
          )
          return @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_r, @bridge.text(v_j)),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          v_r,
                          @bridge.text(@bridge.get(v_e, "index")),
                        ),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  ),
                ) *
                @bridge.number(v_winding),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.02))),
              "<",
            ),
          )
        }),
      ]),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(v_r, @bridge.text(@bridge.get(v_a, "index"))),
                      @bridge.text(@bridge.value(1)),
                    ),
                    @bridge.get(
                      @bridge.get(
                        v_r,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(
                              @bridge.add(
                                @bridge.get(v_a, "index"),
                                @bridge.value(1),
                              ),
                            ) %
                            @bridge.number(@bridge.get(v_r, "length")),
                          ),
                        ),
                      ),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_r, @bridge.text(@bridge.get(v_b, "index"))),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.get(
                  v_r,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(@bridge.get(v_b, "index"), @bridge.value(1)),
                      ) %
                      @bridge.number(@bridge.get(v_r, "length")),
                    ),
                  ),
                ),
                @bridge.text(@bridge.value(1)),
              ),
            ),
          )
        }),
      ],
    )
    for item_8288 in @bridge.entries(v_edges.val) {
      let v_edge : @bridge.V = item_8288
      let v_i : @bridge.V = @bridge.get(v_edge, "index")
      let v_j : @bridge.V = @bridge.value(
        @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
        @bridge.number(@bridge.get(v_r, "length")),
      )
      let v_a : @bridge.V = @bridge.get(v_r, @bridge.text(v_i))
      let v_b : @bridge.V = @bridge.get(v_r, @bridge.text(v_j))
      let v_face : @bridge.V = @bridge.list([
        v_a,
        v_b,
        @bridge.get(v_t, @bridge.text(v_j)),
        @bridge.get(v_t, @bridge.text(v_i)),
      ])
      let v_dx : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
        @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
      )
      let v_dy : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
        @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
      )
      let v_density : @bridge.V = if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
            "compact",
          ),
        ) {
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCanvasLifecycle",
            ),
            "pixelRatio",
          ),
          () => @bridge.value(1),
        )
      } else {
        @bridge.value(1)
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_f, "z"),
                    @bridge.value(0.35),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "abs", [v_dx]),
                        ) *
                        @bridge.number(v_density),
                      ),
                      @bridge.value(3),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_h) * @bridge.number(v_density),
                    ),
                    @bridge.value(3),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_edge, "len"),
                  @bridge.value(0),
                  ">",
                ),
              )
            },
          ),
        ) {
        let v_texture : @bridge.V = @bridge.invoke(v_surface.val, [
          v_u,
          v_plan.val,
          v_edge,
        ])
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(v_dx) /
            @bridge.number(@bridge.get(v_texture, "width")),
          ),
          @bridge.value(
            @bridge.number(v_dy) /
            @bridge.number(@bridge.get(v_texture, "width")),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_h) /
            @bridge.number(@bridge.get(v_texture, "height")),
          ),
          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
          @bridge.value(
            @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))) -
            @bridge.number(v_h),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "drawImage", [
          v_texture,
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
      } else {
        @bridge.invoke(v_poly.val, [
          v_c,
          v_face,
          @bridge.get(@bridge.get(v_plan.val, "colors"), "wall"),
        ])
        |> ignore
      }
      let v_shade : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0.02),
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(0.12),
              @bridge.value(
                @bridge.number(@bridge.value(0.1)) *
                @bridge.number(@bridge.get(v_edge, "nx")),
              ),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.07)) *
              @bridge.number(@bridge.get(v_edge, "nz")),
            ),
          ),
        ),
      ])
      @bridge.invoke(v_poly.val, [
        v_c,
        v_face,
        @bridge.add(
          @bridge.add(@bridge.value("rgba(41,61,68,"), v_shade),
          @bridge.value(")"),
        ),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_court, "length")) {
      let v_top : @bridge.V = @bridge.call(v_court, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_8977 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_8977, "0")
          let v_y : @bridge.V = @bridge.get(group_8977, "1")
          @bridge.list([
            v_x,
            @bridge.value(@bridge.number(v_y) - @bridge.number(v_h)),
          ])
        }),
      ])
      @bridge.call(v_c, "beginPath", []) |> ignore
      for item_9016 in @bridge.entries(@bridge.list([v_t, v_top])) {
        let v_loop : @bridge.V = item_9016
        @bridge.call(v_loop, "forEach", [
          @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
            let group_9057 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_9057, "0")
            let v_y : @bridge.V = @bridge.get(group_9057, "1")
            if @bridge.truth(v_i) {
              @bridge.call(v_c, "lineTo", [v_x, v_y])
            } else {
              @bridge.call(v_c, "moveTo", [v_x, v_y])
            }
          }),
        ])
        |> ignore
        @bridge.call(v_c, "closePath", []) |> ignore
      }
      @bridge.put(
        v_c,
        "fillStyle",
        @bridge.get(@bridge.get(v_plan.val, "colors"), "roof"),
      )
      |> ignore
      @bridge.call(v_c, "fill", [@bridge.value("evenodd")]) |> ignore
      @bridge.call(v_c, "save", []) |> ignore
      @bridge.call(v_c, "beginPath", []) |> ignore
      @bridge.call(v_top, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_9203 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_9203, "0")
          let v_y : @bridge.V = @bridge.get(group_9203, "1")
          if @bridge.truth(v_i) {
            @bridge.call(v_c, "lineTo", [v_x, v_y])
          } else {
            @bridge.call(v_c, "moveTo", [v_x, v_y])
          }
        }),
      ])
      |> ignore
      @bridge.call(v_c, "closePath", []) |> ignore
      @bridge.call(v_c, "clip", []) |> ignore
      @bridge.invoke(v_poly.val, [v_c, v_court, @bridge.value("#959e84")])
      |> ignore
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_9299 = true
        while true {
          if first_9299 {
            first_9299 = false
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
                @bridge.compare(v_i, @bridge.get(v_court, "length"), "<"),
              ),
            ) {
            break
          }
          let v_j : @bridge.V = @bridge.value(
            @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
            @bridge.number(@bridge.get(v_court, "length")),
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_top, @bridge.text(v_j)),
                            @bridge.text(@bridge.value(0)),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_top, @bridge.text(v_i)),
                            @bridge.text(@bridge.value(0)),
                          ),
                        ),
                      ),
                    ) *
                    @bridge.number(v_winding),
                  ),
                  @bridge.value(0),
                  ">",
                ),
              ),
            ) {
            @bridge.invoke(v_poly.val, [
              v_c,
              @bridge.list([
                @bridge.get(v_court, @bridge.text(v_i)),
                @bridge.get(v_court, @bridge.text(v_j)),
                @bridge.get(v_top, @bridge.text(v_j)),
                @bridge.get(v_top, @bridge.text(v_i)),
              ]),
              @bridge.get(@bridge.get(v_plan.val, "colors"), "base"),
            ])
            |> ignore
          }
        }
      }
      @bridge.call(v_c, "restore", []) |> ignore
    } else {
      @bridge.invoke(v_poly.val, [
        v_c,
        v_t,
        @bridge.get(@bridge.get(v_plan.val, "colors"), "roof"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_plan.val, "family"),
              @bridge.value("xingke"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_f, "z"), @bridge.value(0.15), ">"),
            )
          },
        ),
      ) {
      for
        item_9548 in @bridge.entries(
          @bridge.invoke(@bridge.get(bindings, "solarRows"), [v_plan.val, v_t]),
        ) {
        let v_row : @bridge.V = item_9548
        @bridge.invoke(v_poly.val, [v_c, v_row, @bridge.value("#475e66")])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(@bridge.get(v_f, "z"), @bridge.value(0.35), ">"),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_court, "length"))),
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_u, "plant"), @bridge.missing),
          ),
        ) {
        @bridge.put(
          v_u,
          "plant",
          @bridge.invoke(v_roof_plant.val, [v_plan.val]),
        )
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_u, "plant")) {
        let group_9710 : @bridge.V = @bridge.get(v_u, "plant")
        let v_weights : @bridge.V = @bridge.get(group_9710, "weights")
        let v_j : @bridge.V = @bridge.get(group_9710, "j")
        let v_height : @bridge.V = @bridge.get(group_9710, "height")
        let v_a : @bridge.V = @bridge.get(v_t, @bridge.text(@bridge.value(0)))
        let v_b : @bridge.V = @bridge.get(v_t, @bridge.text(@bridge.value(1)))
        let v_v : @bridge.V = @bridge.get(v_t, @bridge.text(v_j))
        let v_lower : @bridge.V = @bridge.call(v_weights, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_9789 : @bridge.V = arg_0
            let v_i : @bridge.V = @bridge.get(group_9789, "0")
            let v_k : @bridge.V = @bridge.get(group_9789, "1")
            @bridge.list([
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                        ),
                      ),
                    ) *
                    @bridge.number(v_i),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_v, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_k),
                ),
              ),
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ) *
                    @bridge.number(v_i),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_v, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_k),
                ),
              ),
            ])
          }),
        ])
        let v_upper : @bridge.V = @bridge.call(v_lower, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_9895 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_9895, "0")
            let v_y : @bridge.V = @bridge.get(group_9895, "1")
            @bridge.list([
              v_x,
              @bridge.value(
                @bridge.number(v_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_height) * @bridge.number(v_h),
                      ),
                    ) /
                    @bridge.number(@bridge.get(v_u, "h")),
                  ),
                ),
              ),
            ])
          }),
        ])
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_9929 = true
          while true {
            if first_9929 {
              first_9929 = false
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
            @bridge.invoke(v_poly.val, [
              v_c,
              @bridge.list([
                @bridge.get(v_lower, @bridge.text(v_i)),
                @bridge.get(
                  v_lower,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                      @bridge.number(@bridge.value(4)),
                    ),
                  ),
                ),
                @bridge.get(
                  v_upper,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                      @bridge.number(@bridge.value(4)),
                    ),
                  ),
                ),
                @bridge.get(v_upper, @bridge.text(v_i)),
              ]),
              @bridge.get(@bridge.get(v_plan.val, "colors"), "base"),
            ])
            |> ignore
          }
        }
        @bridge.invoke(v_poly.val, [
          v_c,
          v_upper,
          @bridge.get(@bridge.get(v_plan.val, "colors"), "trim"),
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_f, "z"), @bridge.value(0.35), ">"),
        ),
      ) {
      @bridge.call(v_c, "save", []) |> ignore
      @bridge.call(v_c, "beginPath", []) |> ignore
      @bridge.call(v_t, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_10121 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_10121, "0")
          let v_y : @bridge.V = @bridge.get(group_10121, "1")
          if @bridge.truth(v_i) {
            @bridge.call(v_c, "lineTo", [v_x, v_y])
          } else {
            @bridge.call(v_c, "moveTo", [v_x, v_y])
          }
        }),
      ])
      |> ignore
      @bridge.call(v_c, "closePath", []) |> ignore
      @bridge.call(v_c, "clip", []) |> ignore
      @bridge.put(
        v_c,
        "strokeStyle",
        @bridge.get(@bridge.get(v_plan.val, "colors"), "trim"),
      )
      |> ignore
      @bridge.put(
        v_c,
        "lineWidth",
        @bridge.value(
          @bridge.number(@bridge.value(1.5)) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      )
      |> ignore
      @bridge.call(v_c, "stroke", []) |> ignore
      @bridge.call(v_c, "restore", []) |> ignore
    }
    @bridge.missing
  })
  v_expand_traffic_band.val = @bridge.value((
    v_bounds : @bridge.V,
    v_depth : @bridge.V,
    v_f : @bridge.V,
  ) => {
    for
      item_10322 in @bridge.entries(
        @bridge.alternative(@bridge.call(v_rows.val, "get", [v_depth]), () => {
          @bridge.list([])
        }),
      ) {
      let v_unit : @bridge.V = item_10322
      let v_height : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_unit, "h")) *
            @bridge.number(@bridge.value(0.68)),
          ),
        ) *
        @bridge.number(@bridge.get(v_f, "z")),
      )
      for
        item_10398 in @bridge.entries(
          @bridge.invoke(v_projected.val, [v_unit, v_f]),
        ) {
        let group_10408 : @bridge.V = item_10398
        let v_y : @bridge.V = @bridge.get(group_10408, "1")
        @bridge.put(
          v_bounds,
          "top",
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.get(v_bounds, "top"),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(v_height),
                    ),
                  ),
                ),
              ) -
              @bridge.number(@bridge.value(4)),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_bounds,
          "bottom",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.get(v_bounds, "bottom"),
            @bridge.add(
              @bridge.add(
                v_y,
                @bridge.value(
                  @bridge.number(v_height) * @bridge.number(@bridge.value(0.2)),
                ),
              ),
              @bridge.value(4),
            ),
          ]),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_draw_depth.val = @bridge.value((
    v_ctx : @bridge.V,
    v_depth : @bridge.V,
    v_f : @bridge.V,
  ) => {
    for
      item_10595 in @bridge.entries(
        @bridge.alternative(@bridge.call(v_rows.val, "get", [v_depth]), () => {
          @bridge.list([])
        }),
      ) {
      let v_u : @bridge.V = item_10595
      @bridge.invoke(v_draw.val, [v_ctx, v_u, v_f]) |> ignore
    }
    @bridge.missing
  })
  v_draw_nearer.val = @bridge.value((
    v_ctx : @bridge.V,
    v_position : @bridge.V,
    v_f : @bridge.V,
  ) => {
    {
      let mut v_d : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.add(
          @bridge.get(v_position, @bridge.text(@bridge.value(0))),
          @bridge.get(v_position, @bridge.text(@bridge.value(1))),
        ),
      ])
      let mut first_10688 = true
      while true {
        if first_10688 {
          first_10688 = false
        } else {
          ({
            let prior = v_d
            ({
              v_d = @bridge.add(v_d, @bridge.value(1))
              v_d
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_d, @bridge.value(432), "<")),
          ) {
          break
        }
        for
          item_10744 in @bridge.entries(
            @bridge.alternative(@bridge.call(v_rows.val, "get", [v_d]), () => {
              @bridge.list([])
            }),
          ) {
          let v_u : @bridge.V = item_10744
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_u, "z"),
                  @bridge.add(
                    @bridge.get(v_position, @bridge.text(@bridge.value(0))),
                    @bridge.get(v_position, @bridge.text(@bridge.value(1))),
                  ),
                  ">",
                ),
              ),
            ) {
            @bridge.invoke(v_draw.val, [v_ctx, v_u, v_f]) |> ignore
          }
        }
      }
    }
    @bridge.missing
  })
  v_hit.val = @bridge.value((v_x : @bridge.V, v_y : @bridge.V, v_f : @bridge.V) => {
    for
      item_10848 in @bridge.entries(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rows.val, "keys", []),
              ]),
            ]),
          ),
          "sort",
          [
            @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
              @bridge.value(@bridge.number(v_b) - @bridge.number(v_a))
            }),
          ],
        ),
      ) {
      let v_d : @bridge.V = item_10848
      let v_list : @bridge.V = @bridge.call(v_rows.val, "get", [v_d])
      let mut v_i : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_list, "length")) -
        @bridge.number(@bridge.value(1)),
      )
      let mut first_10921 = true
      while true {
        if first_10921 {
          first_10921 = false
        } else {
          ({
            let prior = v_i
            ({
              v_i = @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              )
              v_i
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_i, @bridge.value(0), ">=")),
          ) {
          break
        }
        let v_u : @bridge.V = @bridge.get(v_list, @bridge.text(v_i))
        let v_r : @bridge.V = @bridge.invoke(v_projected.val, [v_u, v_f])
        let v_t : @bridge.V = @bridge.call(v_r, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_10997 : @bridge.V = arg_0
            let v_a : @bridge.V = @bridge.get(group_10997, "0")
            let v_b : @bridge.V = @bridge.get(group_10997, "1")
            @bridge.list([
              v_a,
              @bridge.value(
                @bridge.number(v_b) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_u, "h")) *
                        @bridge.number(@bridge.value(0.68)),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_f, "z")),
                  ),
                ),
              ),
            ])
          }),
        ])
        if @bridge.truth(
            @bridge.alternative(@bridge.invoke(v_inside.val, [v_t, v_x, v_y]), () => {
              @bridge.call(v_r, "some", [
                @bridge.value((v_a : @bridge.V, v_j : @bridge.V) => {
                  @bridge.invoke(v_inside.val, [
                    @bridge.list([
                      v_a,
                      @bridge.get(
                        v_r,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
                            @bridge.number(@bridge.get(v_r, "length")),
                          ),
                        ),
                      ),
                      @bridge.get(
                        v_t,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
                            @bridge.number(@bridge.get(v_r, "length")),
                          ),
                        ),
                      ),
                      @bridge.get(v_t, @bridge.text(v_j)),
                    ]),
                    v_x,
                    v_y,
                  ])
                }),
              ])
            }),
          ) {
          return @bridge.get(v_u, "key")
        }
      }
    }
    return @bridge.null_value
  })
  v_focus_district.val = @bridge.value((v_key : @bridge.V) => {
    let v_units : @bridge.V = @bridge.call(v_projects.val, "get", [v_key])
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCamera",
    )
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("energy-valley-canvas")],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_units)), () => {
            @bridge.value(!@bridge.truth(v_c))
          }),
          () => @bridge.value(!@bridge.truth(v_canvas)),
        ),
      ) {
      return @bridge.value(false)
    }
    @bridge.remove(v_c, "streetTransition") |> ignore
    let v_pts : @bridge.V = @bridge.call(v_units, "flatMap", [
      @bridge.value((v_u : @bridge.V) => {
        @bridge.call(@bridge.get(v_u, "ring"), "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_11408 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_11408, "0")
            let v_y : @bridge.V = @bridge.get(group_11408, "1")
            @bridge.list([
              @bridge.value(
                @bridge.number(@bridge.value(32)) *
                @bridge.number(
                  @bridge.value(@bridge.number(v_x) - @bridge.number(v_y)),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(16)) *
                @bridge.number(@bridge.add(v_x, v_y)),
              ),
            ])
          }),
        ])
      }),
    ])
    let v_xs : @bridge.V = @bridge.call(v_pts, "map", [
      @bridge.value((v_p : @bridge.V) => {
        @bridge.get(v_p, @bridge.text(@bridge.value(0)))
      }),
    ])
    let v_ys : @bridge.V = @bridge.call(v_pts, "map", [
      @bridge.value((v_p : @bridge.V) => {
        @bridge.get(v_p, @bridge.text(@bridge.value(1)))
      }),
    ])
    let v_l : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "min",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_xs])]),
    )
    let v_r : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_xs])]),
    )
    let v_t : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "min",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_ys])]),
    )
    let v_b : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_ys])]),
    )
    @bridge.put(v_c, "streetFollow", @bridge.value(false)) |> ignore
    @bridge.put(
      v_c,
      "x",
      @bridge.value(
        @bridge.number(@bridge.add(v_l, v_r)) / @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      v_c,
      "y",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.add(v_t, v_b)) /
            @bridge.number(@bridge.value(2)),
          ),
        ) -
        @bridge.number(@bridge.value(12)),
      ),
    )
    |> ignore
    @bridge.put(
      v_c,
      "z",
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(2),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0.2),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_canvas, "clientWidth")) -
                  @bridge.number(@bridge.value(60)),
                ),
              ) /
              @bridge.number(
                @bridge.add(
                  @bridge.value(@bridge.number(v_r) - @bridge.number(v_l)),
                  @bridge.value(50),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_canvas, "clientHeight")) -
                  @bridge.number(@bridge.value(110)),
                ),
              ) /
              @bridge.number(
                @bridge.add(
                  @bridge.value(@bridge.number(v_b) - @bridge.number(v_t)),
                  @bridge.value(60),
                ),
              ),
            ),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(v_c, "gentleTrialFramed", @bridge.value(true)) |> ignore
    @bridge.method_if(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyRender",
      [@bridge.value("district-focus")],
    )
    |> ignore
    return @bridge.value(true)
  })
  v_rows.val = @bridge.construct(@bridge.global("Map"), [])
  v_cells.val = @bridge.construct(@bridge.global("Map"), [])
  v_projects.val = @bridge.construct(@bridge.global("Map"), [])
  v_known_units.val = @bridge.construct(@bridge.global("Set"), [])
  let v_has_unit : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(v_known_units.val, "has", [v_id])
  })
  v_initialized.val = @bridge.value(false)
  v_night.val = @bridge.value(false)
  v_poly.val = @bridge.value((
    v_c : @bridge.V,
    v_r : @bridge.V,
    v_color : @bridge.V,
  ) => {
    @bridge.call(v_c, "beginPath", []) |> ignore
    @bridge.call(v_r, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_445 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_445, "0")
        let v_y : @bridge.V = @bridge.get(group_445, "1")
        if @bridge.truth(v_i) {
          @bridge.call(v_c, "lineTo", [v_x, v_y])
        } else {
          @bridge.call(v_c, "moveTo", [v_x, v_y])
        }
      }),
    ])
    |> ignore
    @bridge.call(v_c, "closePath", []) |> ignore
    @bridge.put(v_c, "fillStyle", v_color) |> ignore
    @bridge.call(v_c, "fill", []) |> ignore
    @bridge.missing
  })
  v_inside.val = @bridge.value((
    v_r : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
  ) => {
    let mut v_b : @bridge.V = @bridge.value(false)
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut v_j : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_r, "length")) -
        @bridge.number(@bridge.value(1)),
      )
      let mut first_564 = true
      while true {
        if first_564 {
          first_564 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.get(v_r, "length"), "<")),
          ) {
          break
        }
        let group_613 : @bridge.V = @bridge.get(v_r, @bridge.text(v_i))
        let v_a : @bridge.V = @bridge.get(group_613, "0")
        let v_c : @bridge.V = @bridge.get(group_613, "1")
        let group_624 : @bridge.V = @bridge.get(v_r, @bridge.text(v_j))
        let v_d : @bridge.V = @bridge.get(group_624, "0")
        let v_e : @bridge.V = @bridge.get(group_624, "1")
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.loose_equal(
                  @bridge.value(@bridge.compare(v_c, v_y, ">")),
                  @bridge.value(@bridge.compare(v_e, v_y, ">")),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_x,
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_d) - @bridge.number(v_a),
                              ),
                            ) *
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_y) - @bridge.number(v_c),
                              ),
                            ),
                          ),
                        ) /
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_e) - @bridge.number(v_c),
                          ),
                        ),
                      ),
                      v_a,
                    ),
                    "<",
                  ),
                )
              },
            ),
          ) {
          ({
            v_b = @bridge.value(!@bridge.truth(v_b))
            v_b
          })
          |> ignore
        }
      }
    }
    return v_b
  })
  v_d2.val = @bridge.value((v_p : @bridge.V, v_a : @bridge.V, v_b : @bridge.V) => {
    let v_dx : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
      @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
    )
    let v_dy : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
      @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
    )
    let v_t : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                ) *
                @bridge.number(v_dx),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ) *
                @bridge.number(v_dy),
              ),
            ),
          ) /
          @bridge.number(
            @bridge.alternative(
              @bridge.add(
                @bridge.value(@bridge.number(v_dx) * @bridge.number(v_dx)),
                @bridge.value(@bridge.number(v_dy) * @bridge.number(v_dy)),
              ),
              () => @bridge.value(1),
            ),
          ),
        ),
      ]),
    ])
    return @bridge.add(
      @bridge.call(@bridge.global("Math"), "pow", [
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.get(v_a, @bridge.text(@bridge.value(0))),
              @bridge.value(@bridge.number(v_t) * @bridge.number(v_dx)),
            ),
          ) -
          @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(0)))),
        ),
        @bridge.value(2),
      ]),
      @bridge.call(@bridge.global("Math"), "pow", [
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.get(v_a, @bridge.text(@bridge.value(1))),
              @bridge.value(@bridge.number(v_t) * @bridge.number(v_dy)),
            ),
          ) -
          @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))),
        ),
        @bridge.value(2),
      ]),
    )
  })
  let v_ready : @bridge.V = @bridge.value(() => v_initialized.val)
  let v_has_project : @bridge.V = @bridge.value((v_key : @bridge.V) => {
    @bridge.call(v_projects.val, "has", [v_key])
  })
  v_compact_tiles.val = @bridge.construct(@bridge.global("Map"), [])
  v_compact_bytes.val = @bridge.value(0)
  v_volumes.val = @bridge.construct(@bridge.global("Map"), [])
  v_volume_pixels.val = @bridge.value(0)
  @bridge.object([
    ("hasUnit", v_has_unit),
    ("setHour", v_set_hour.val),
    ("ready", v_ready),
    ("hasProject", v_has_project),
    ("loadDistricts", v_load_districts.val),
    ("reserved", v_reserved.val),
    ("drawVolume", v_draw_volume.val),
    ("expandTrafficBand", v_expand_traffic_band.val),
    ("drawDepth", v_draw_depth.val),
    ("drawNearer", v_draw_nearer.val),
    ("hit", v_hit.val),
    ("focusDistrict", v_focus_district.val),
  ])
}
