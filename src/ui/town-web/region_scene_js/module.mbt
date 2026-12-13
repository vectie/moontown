///|
/// src/ui/landmark-studio/web/region-scene.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_background : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_streams : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_visible : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_contains : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ink : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flora : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_flora : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_canopy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_meadow_texture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_water_texture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_brush_texture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compile_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_tile : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hit_project : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_car_colors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_traffic : Ref[@bridge.V] = Ref(@bridge.missing)
  v_path.val = @bridge.value((v_points : @bridge.V, v_closed : @bridge.V) => {
    let v_p : @bridge.V = @bridge.construct(@bridge.global("Path2D"), [])
    @bridge.call(v_points, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_1180 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_1180, "0")
        let v_y : @bridge.V = @bridge.get(group_1180, "1")
        if @bridge.truth(v_i) {
          @bridge.call(v_p, "lineTo", [v_x, v_y])
        } else {
          @bridge.call(v_p, "moveTo", [v_x, v_y])
        }
      }),
    ])
    |> ignore
    if @bridge.truth(v_closed) {
      @bridge.call(v_p, "closePath", []) |> ignore
    }
    return v_p
  })
  v_contains.val = @bridge.value((arg_0 : @bridge.V, v_r : @bridge.V) => {
    let group_1292 : @bridge.V = arg_0
    let v_x : @bridge.V = @bridge.get(group_1292, "0")
    let v_y : @bridge.V = @bridge.get(group_1292, "1")
    let mut v_flag : @bridge.V = @bridge.value(false)
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut v_j : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_r, "length")) -
        @bridge.number(@bridge.value(1)),
      )
      let mut first_1326 = true
      while true {
        if first_1326 {
          first_1326 = false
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
        let v_a : @bridge.V = @bridge.get(v_r, @bridge.text(v_i))
        let v_b : @bridge.V = @bridge.get(v_r, @bridge.text(v_j))
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      v_y,
                      ">",
                    ),
                  ),
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      v_y,
                      ">",
                    ),
                  ),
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
                                @bridge.number(v_y) -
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
            v_flag = @bridge.value(!@bridge.truth(v_flag))
            v_flag
          })
          |> ignore
        }
      }
    }
    return v_flag
  })
  v_tint.val = @bridge.value((v_color : @bridge.V, v_n : @bridge.V) => {
    let v_k : @bridge.V = @bridge.invoke(@bridge.global("parseInt"), [
      @bridge.call(v_color, "slice", [@bridge.value(1)]),
      @bridge.value(16),
    ])
    return @bridge.add(
      @bridge.add(
        @bridge.value("rgb("),
        @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.shift(v_k, @bridge.value(16)),
              @bridge.bit_and(
                @bridge.shift(v_k, @bridge.value(8)),
                @bridge.value(255),
              ),
              @bridge.bit_and(v_k, @bridge.value(255)),
            ]),
            "map",
            [
              @bridge.value((v_v : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(255),
                    @bridge.add(v_v, v_n),
                  ]),
                ])
              }),
            ],
          ),
          "join",
          [@bridge.value(",")],
        ),
      ),
      @bridge.value(")"),
    )
  })
  v_load_flora.val = @bridge.value((v_refresh : @bridge.V) => {
    for
      item_1982 in @bridge.entries(
        @bridge.list([
          @bridge.value("tree_large"),
          @bridge.value("tree_small"),
          @bridge.value("bush"),
          @bridge.value("flower_patch"),
        ]),
      ) {
      let v_name : @bridge.V = item_1982
      let v_image : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
      @bridge.put(v_image, "onload", v_refresh) |> ignore
      @bridge.put(
        v_image,
        "src",
        @bridge.construct(@bridge.global("URL"), [
          @bridge.add(
            @bridge.add(@bridge.value("../tilemap/objects/"), v_name),
            @bridge.value(".png"),
          ),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      )
      |> ignore
      @bridge.call(v_flora.val, "push", [v_image]) |> ignore
    }
    @bridge.missing
  })
  v_canopy.val = @bridge.value((
    v_c : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_r : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_variant : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
    let v_sprite : @bridge.V = @bridge.get(
      v_flora.val,
      @bridge.text(
        @bridge.value(
          @bridge.number(v_variant) %
          @bridge.number(@bridge.get(v_flora.val, "length")),
        ),
      ),
    )
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_sprite, "naturalWidth"), () => {
          @bridge.value(@bridge.compare(v_r, @bridge.value(2.2), ">="))
        }),
      ) {
      let v_h : @bridge.V = @bridge.value(
        @bridge.number(v_r) *
        @bridge.number(
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_variant) % @bridge.number(@bridge.value(4)),
                  ),
                  @bridge.value(2),
                  "<",
                ),
              ),
            ) {
            @bridge.value(3.45)
          } else {
            @bridge.value(1.9)
          },
        ),
      )
      let v_w : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_h) *
            @bridge.number(@bridge.get(v_sprite, "naturalWidth")),
          ),
        ) /
        @bridge.number(@bridge.get(v_sprite, "naturalHeight")),
      )
      @bridge.call(v_c, "drawImage", [
        v_sprite,
        @bridge.value(
          @bridge.number(v_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_w) * @bridge.number(@bridge.value(0.48)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_h) * @bridge.number(@bridge.value(0.88)),
            ),
          ),
        ),
        v_w,
        v_h,
      ])
      |> ignore
      return @bridge.missing
    }
    @bridge.call(v_c, "beginPath", []) |> ignore
    @bridge.call(v_c, "ellipse", [
      @bridge.add(
        v_x,
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.39))),
      ),
      @bridge.add(
        v_y,
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.47))),
      ),
      @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(1.05))),
      @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.64))),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.put(v_c, "fillStyle", @bridge.value("#546e4942")) |> ignore
    @bridge.call(v_c, "fill", []) |> ignore
    for
      item_2676 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(1),
            @bridge.value("#679666"),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.3))),
            @bridge.value(-@bridge.number(@bridge.value(0.2))),
            @bridge.value(0.72),
            @bridge.value("#88ad70"),
          ]),
          @bridge.list([
            @bridge.value(0.18),
            @bridge.value(-@bridge.number(@bridge.value(0.34))),
            @bridge.value(0.59),
            @bridge.value("#a3c67c"),
          ]),
        ]),
      ) {
      let group_2687 : @bridge.V = item_2676
      let v_dx : @bridge.V = @bridge.get(group_2687, "0")
      let v_dy : @bridge.V = @bridge.get(group_2687, "1")
      let v_f : @bridge.V = @bridge.get(group_2687, "2")
      let v_col : @bridge.V = @bridge.get(group_2687, "3")
      @bridge.call(v_c, "beginPath", []) |> ignore
      @bridge.call(v_c, "ellipse", [
        @bridge.add(
          v_x,
          @bridge.value(@bridge.number(v_dx) * @bridge.number(v_r)),
        ),
        @bridge.add(
          v_y,
          @bridge.value(@bridge.number(v_dy) * @bridge.number(v_r)),
        ),
        @bridge.value(@bridge.number(v_r) * @bridge.number(v_f)),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_r) * @bridge.number(v_f)),
          ) *
          @bridge.number(@bridge.value(0.83)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.2))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
      @bridge.put(v_c, "fillStyle", v_col) |> ignore
      @bridge.call(v_c, "fill", []) |> ignore
    }
    @bridge.missing
  })
  v_brush_texture.val = @bridge.value((v_context : @bridge.V, arg_1 : @bridge.V) => {
    let v_water : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_surface : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    @bridge.put(
      v_surface,
      "width",
      @bridge.put(v_surface, "height", @bridge.value(160)),
    )
    |> ignore
    let v_c : @bridge.V = @bridge.call(v_surface, "getContext", [
      @bridge.value("2d"),
    ])
    let mut v_seed : @bridge.V = if @bridge.truth(v_water) {
      @bridge.value(31)
    } else {
      @bridge.value(57)
    }
    let v_random : @bridge.V = @bridge.value(() => {
      @bridge.value(
        @bridge.number(
          {
            v_seed = @bridge.unsigned_shift(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "imul", [
                  @bridge.value(1664525),
                  v_seed,
                ]),
                @bridge.value(1013904223),
              ),
              @bridge.value(0),
            )
            v_seed
          },
        ) /
        @bridge.number(@bridge.value(4294967296.0)),
      )
    })
    @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_3304 = true
      while true {
        if first_3304 {
          first_3304 = false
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
                if @bridge.truth(v_water) {
                  @bridge.value(40)
                } else {
                  @bridge.value(360)
                },
                "<",
              ),
            ),
          ) {
          break
        }
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(@bridge.invoke(v_random, [])) *
          @bridge.number(@bridge.value(160)),
        )
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.invoke(v_random, [])) *
          @bridge.number(@bridge.value(160)),
        )
        if @bridge.truth(v_water) {
          @bridge.put(
            v_c,
            "strokeStyle",
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                ),
              ) {
              @bridge.value("#e2f8ef81")
            } else {
              @bridge.value("#379bb343")
            },
          )
          |> ignore
          @bridge.put(
            v_c,
            "lineWidth",
            @bridge.add(
              @bridge.value(0.55),
              @bridge.value(
                @bridge.number(@bridge.invoke(v_random, [])) *
                @bridge.number(@bridge.value(0.8)),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [v_x, v_y]) |> ignore
          @bridge.call(v_c, "quadraticCurveTo", [
            @bridge.add(v_x, @bridge.value(3)),
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(1)),
            ),
            @bridge.add(
              @bridge.add(v_x, @bridge.value(5)),
              @bridge.value(
                @bridge.number(@bridge.invoke(v_random, [])) *
                @bridge.number(@bridge.value(7)),
              ),
            ),
            v_y,
          ])
          |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
        } else {
          @bridge.put(
            v_c,
            "fillStyle",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(5)),
                    ),
                    @bridge.value(0),
                  ),
                ),
              ) {
              @bridge.value("#6189533c")
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(5)),
                    ),
                    @bridge.value(1),
                  ),
                ),
              ) {
              @bridge.value("#e6ed9a70")
            } else {
              @bridge.value("#ffffff27")
            },
          )
          |> ignore
          @bridge.call(v_c, "fillRect", [
            v_x,
            v_y,
            @bridge.add(
              @bridge.value(0.55),
              @bridge.value(
                @bridge.number(@bridge.invoke(v_random, [])) *
                @bridge.number(@bridge.value(1.6)),
              ),
            ),
            @bridge.add(
              @bridge.value(0.6),
              @bridge.value(
                @bridge.number(@bridge.invoke(v_random, [])) *
                @bridge.number(@bridge.value(0.8)),
              ),
            ),
          ])
          |> ignore
        }
      }
    }
    return @bridge.call(v_context, "createPattern", [
      v_surface,
      @bridge.value("repeat"),
    ])
  })
  v_compile_context.val = @bridge.value((v_rows : @bridge.V) => {
    let v_layers : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_order.val, "map", [
        @bridge.value((v_k : @bridge.V) => @bridge.list([v_k, @bridge.list([])])),
      ]),
    ])
    @bridge.call(v_rows, "forEach", [
      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
        let group_3974 : @bridge.V = arg_0
        let v_k : @bridge.V = @bridge.get(group_3974, "k")
        let v_p : @bridge.V = @bridge.get(group_3974, "p")
        let v_dir : @bridge.V = @bridge.get(group_3974, "dir")
        let v_points : @bridge.V = @bridge.call(v_p, "map", [
          @bridge.get(bindings, "project"),
        ])
        let v_b : @bridge.V = @bridge.invoke(@bridge.get(bindings, "bounds"), [
          v_points,
        ])
        let v_area : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_b, "right")) -
              @bridge.number(@bridge.get(v_b, "left")),
            ),
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_b, "bottom")) -
              @bridge.number(@bridge.get(v_b, "top")),
            ),
          ),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.call(v_layers, "has", [v_k]))),
          ) {
          return @bridge.missing
        }
        let v_trees : @bridge.V = @bridge.list([])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.list([
                  @bridge.value("park"),
                  @bridge.value("forest"),
                  @bridge.value("orchard"),
                ]),
                "includes",
                [v_k],
              ),
              () => {
                @bridge.value(@bridge.compare(v_area, @bridge.value(400), ">"))
              },
            ),
          ) {
          let mut v_seed : @bridge.V = @bridge.add(v_i, @bridge.value(31))
          let v_random : @bridge.V = @bridge.value(() => {
            @bridge.value(
              @bridge.number(
                {
                  v_seed = @bridge.unsigned_shift(
                    @bridge.add(
                      @bridge.call(@bridge.global("Math"), "imul", [
                        @bridge.value(1664525),
                        v_seed,
                      ]),
                      @bridge.value(1013904223),
                    ),
                    @bridge.value(0),
                  )
                  v_seed
                },
              ) /
              @bridge.number(@bridge.value(4294967296.0)),
            )
          })
          let mut v_j : @bridge.V = @bridge.value(0)
          let mut first_4454 = true
          while true {
            if first_4454 {
              first_4454 = false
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
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.value(70),
                      @bridge.call(@bridge.global("Math"), "ceil", [
                        @bridge.value(
                          @bridge.number(v_area) /
                          @bridge.number(@bridge.value(270)),
                        ),
                      ]),
                    ]),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let v_point : @bridge.V = @bridge.list([
              @bridge.add(
                @bridge.get(v_b, "left"),
                @bridge.value(
                  @bridge.number(@bridge.invoke(v_random, [])) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "right")) -
                      @bridge.number(@bridge.get(v_b, "left")),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.get(v_b, "top"),
                @bridge.value(
                  @bridge.number(@bridge.invoke(v_random, [])) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "bottom")) -
                      @bridge.number(@bridge.get(v_b, "top")),
                    ),
                  ),
                ),
              ),
            ])
            if @bridge.truth(
                @bridge.invoke(v_contains.val, [v_point, v_points]),
              ) {
              @bridge.call(v_trees, "push", [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_point]),
                    @bridge.list([
                      @bridge.add(
                        @bridge.value(2.1),
                        @bridge.value(
                          @bridge.number(@bridge.invoke(v_random, [])) *
                          @bridge.number(@bridge.value(3)),
                        ),
                      ),
                    ]),
                  ]),
                ),
              ])
              |> ignore
            }
          }
        }
        let v_road : @bridge.V = @bridge.get(
          v_roads.val,
          @bridge.text(
            @bridge.call(v_k, "replace", [
              @bridge.value("-bridge"),
              @bridge.value(""),
            ]),
          ),
        )
        let v_route : @bridge.V = if @bridge.truth(
            @bridge.and_then(v_road, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_points, "length"),
                  @bridge.value(1),
                  ">",
                ),
              )
            }),
          ) {
          @bridge.invoke(@bridge.get(bindings, "lane"), [v_p])
        } else {
          @bridge.null_value
        }
        @bridge.call(@bridge.call(v_layers, "get", [v_k]), "push", [
          @bridge.object([
            ("b", v_b),
            ("area", v_area),
            ("route", v_route),
            ("dir", v_dir),
            ("seed", v_i),
            (
              "path",
              @bridge.invoke(v_path.val, [
                v_points,
                @bridge.call(@bridge.global("Reflect"), "has", [
                  v_background.val,
                  v_k,
                ]),
              ]),
            ),
            ("trees", v_trees),
            (
              "color",
              if @bridge.truth(
                  @bridge.call(@bridge.global("Reflect"), "has", [
                    v_background.val,
                    v_k,
                  ]),
                ) {
                @bridge.invoke(v_tint.val, [
                  @bridge.get(v_background.val, @bridge.text(v_k)),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_i) %
                            @bridge.number(@bridge.value(5)),
                          ),
                        ) -
                        @bridge.number(@bridge.value(2)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(2)),
                  ),
                ])
              } else {
                @bridge.null_value
              },
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    return v_layers
  })
  v_data.val = @bridge.value((v_name : @bridge.V) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            v_name,
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.add(
              @bridge.add(v_name, @bridge.value(" ")),
              @bridge.get(v_response, "status"),
            ),
          ]),
        )
      }
      return if @bridge.truth(
          @bridge.checked_call(v_name, "endsWith", [@bridge.value(".bin")]),
        ) {
        @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("Response"), [
            @bridge.checked_call(
              @bridge.get(v_response, "body"),
              "pipeThrough",
              [
                @bridge.checked_construct(
                  @bridge.global("DecompressionStream"),
                  [@bridge.value("gzip")],
                ),
              ],
            ),
          ]),
          "json",
          [],
        )
      } else {
        @bridge.checked_call(v_response, "json", [])
      }
    })
  })
  v_load_scene.val = @bridge.value((v_refresh : @bridge.V) => {
    @bridge.promise(() => {
      let v_items : Ref[@bridge.V] = Ref(@bridge.missing)
      let group_5478 : @bridge.V = @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.checked_call(
            @bridge.list([
              @bridge.value("district-studies.json"),
              @bridge.value("region-anchors.json"),
              @bridge.value("region-context.bin"),
              @bridge.value("region-projections.json"),
              @bridge.value("region-building-info.json"),
            ]),
            "map",
            [v_data.val],
          ),
        ]),
      )
      let v_db : @bridge.V = @bridge.get(group_5478, "0")
      let v_anchors : @bridge.V = @bridge.get(group_5478, "1")
      let v_context : @bridge.V = @bridge.get(group_5478, "2")
      let v_tiles : @bridge.V = @bridge.get(group_5478, "3")
      let v_info : @bridge.V = @bridge.get(group_5478, "4")
      @bridge.checked_invoke(v_load_flora.val, [v_refresh]) |> ignore
      let v_sites : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_db, "catalog"), "projects"),
            "map",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_p, "id"),
                  {
                    let object_5801 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_5801, v_p,
                    ])
                    |> ignore
                    @bridge.put(object_5801, "blocks", @bridge.list([]))
                    |> ignore
                    @bridge.put(object_5801, "items", @bridge.list([]))
                    |> ignore
                    object_5801
                  },
                ])
              }),
            ],
          ),
        ],
      )
      for
        item_5838 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("center"),
              @bridge.value("未来中心"),
            ]),
            @bridge.list([
              @bridge.value("east-bridge"),
              @bridge.value("未来科学城东路桥"),
            ]),
            @bridge.list([
              @bridge.value("arch-bridge"),
              @bridge.value("未来科学城路桥"),
            ]),
          ]),
        ) {
        let group_5849 : @bridge.V = item_5838
        let v_id : @bridge.V = @bridge.get(group_5849, "0")
        let v_name : @bridge.V = @bridge.get(group_5849, "1")
        @bridge.checked_call(v_sites, "set", [
          v_id,
          @bridge.object([
            ("id", v_id),
            ("name", v_name),
            ("type", @bridge.value("地标")),
            ("blocks", @bridge.list([])),
            ("items", @bridge.list([])),
          ]),
        ])
        |> ignore
      }
      v_items.val = @bridge.list([])
      let v_volumes : @bridge.V = @bridge.list([])
      let v_plots : @bridge.V = @bridge.list([])
      let v_gardens : @bridge.V = @bridge.list([])
      for item_6099 in @bridge.entries(@bridge.get(v_db, "blocks")) {
        let v_block : @bridge.V = item_6099
        let v_metric : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_to : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "register"),
          [v_block, v_anchors],
        )
        let v_site : @bridge.V = @bridge.checked_call(v_sites, "get", [
          @bridge.get(v_block, "key"),
        ])
        let v_ground : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "decodeStudyRing"), [
              @bridge.get(v_block, "ring"),
            ]),
            "map",
            [v_to],
          ),
          "map",
          [@bridge.get(bindings, "project")],
        )
        let v_plot : @bridge.V = @bridge.object([
          ("site", v_site),
          ("ground", v_ground),
          (
            "b",
            @bridge.checked_invoke(@bridge.get(bindings, "bounds"), [v_ground]),
          ),
          (
            "path",
            @bridge.checked_invoke(v_path.val, [v_ground, @bridge.value(true)]),
          ),
        ])
        @bridge.checked_call(v_plots, "push", [v_plot]) |> ignore
        @bridge.checked_call(@bridge.get(v_site, "blocks"), "push", [v_plot])
        |> ignore
        for item_6403 in @bridge.entries(@bridge.get(v_block, "units")) {
          let group_6414 : @bridge.V = item_6403
          let v_kind : @bridge.V = @bridge.get(group_6414, "0")
          let v_h : @bridge.V = @bridge.get(group_6414, "1")
          let v_encoded : @bridge.V = @bridge.get(group_6414, "2")
          let v_id : @bridge.V = @bridge.get(group_6414, "3")
          let v_metric : @bridge.V = @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "decodeStudyRing"), [
              v_encoded,
            ]),
            "map",
            [v_to],
          )
          let v_ring : @bridge.V = @bridge.checked_call(v_metric, "map", [
            @bridge.get(bindings, "project"),
          ])
          let v_court : @bridge.V = if @bridge.truth(
              @bridge.get(@bridge.get(v_block, "courts"), @bridge.text(v_id)),
            ) {
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_invoke(
                  @bridge.get(bindings, "decodeStudyRing"),
                  [
                    @bridge.get(
                      @bridge.get(v_block, "courts"),
                      @bridge.text(v_id),
                    ),
                  ],
                ),
                "map",
                [v_to],
              ),
              "map",
              [@bridge.get(bindings, "project")],
            )
          } else {
            @bridge.list([])
          }
          let v_b : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "bounds"),
            [v_ring],
          )
          let v_centre_depth : @bridge.V = @bridge.get(v_b, "y")
          let v_item : @bridge.V = @bridge.object([
            ("id", v_id),
            ("key", @bridge.get(v_site, "id")),
            ("block", @bridge.get(v_block, "block")),
            ("site", v_site),
            ("kind", v_kind),
            ("h", v_h),
            ("ring", v_ring),
            ("court", v_court),
            ("textures", @bridge.list([])),
            (
              "plan",
              @bridge.checked_invoke(@bridge.get(bindings, "facadePlan"), [
                @bridge.get(v_site, "id"),
                v_kind,
                v_h,
                v_metric,
                v_id,
              ]),
            ),
            (
              "b",
              {
                let object_6942 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6942, v_b,
                ])
                |> ignore
                @bridge.put(
                  object_6942,
                  "top",
                  @bridge.value(
                    @bridge.number(@bridge.get(v_b, "top")) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_h) *
                        @bridge.number(
                          @bridge.get(@bridge.get(bindings, "camera"), "up"),
                        ),
                      ),
                    ),
                  ),
                )
                |> ignore
                object_6942
              },
            ),
            ("depth", v_centre_depth),
          ])
          @bridge.checked_call(v_items.val, "push", [v_item]) |> ignore
          @bridge.checked_call(@bridge.get(v_site, "items"), "push", [v_item])
          |> ignore
          let v_bands : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "buildingBands"),
            [v_id, v_metric, v_h],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_bands, "length"), @bridge.value(1)),
              ),
            ) {
            @bridge.checked_call(v_volumes, "push", [v_item]) |> ignore
          } else {
            for item_7184 in @bridge.entries(v_bands) {
              let v_band : @bridge.V = item_7184
              let v_part : @bridge.V = @bridge.checked_call(v_band, "shape", [
                v_metric,
              ])
              let v_outline : @bridge.V = @bridge.checked_call(v_part, "map", [
                @bridge.get(bindings, "project"),
              ])
              let v_bb : @bridge.V = @bridge.checked_invoke(
                @bridge.get(bindings, "bounds"),
                [v_outline],
              )
              @bridge.checked_call(v_volumes, "push", [
                {
                  let object_7352 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7352, v_item,
                  ])
                  |> ignore
                  @bridge.put(object_7352, "ring", v_outline) |> ignore
                  @bridge.put(object_7352, "h", @bridge.get(v_band, "height"))
                  |> ignore
                  @bridge.put(object_7352, "depth", @bridge.get(v_bb, "y"))
                  |> ignore
                  @bridge.put(
                    object_7352,
                    "plan",
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "facadePlan"),
                      [
                        @bridge.get(v_site, "id"),
                        v_kind,
                        @bridge.get(v_band, "height"),
                        v_part,
                        v_id,
                      ],
                    ),
                  )
                  |> ignore
                  @bridge.put(object_7352, "textures", @bridge.list([]))
                  |> ignore
                  object_7352
                },
              ])
              |> ignore
            }
          }
        }
        v_metric.val = @bridge.checked_call(
          @bridge.checked_invoke(@bridge.get(bindings, "decodeStudyRing"), [
            @bridge.get(v_block, "ring"),
          ]),
          "map",
          [v_to],
        )
        let v_mid : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "centre"),
          [v_metric.val],
        )
        let v_within : @bridge.V = @bridge.checked_call(
          @bridge.get(v_site, "items"),
          "map",
          [@bridge.value((v_i : @bridge.V) => @bridge.get(v_i, "ring"))],
        )
        let v_inner : @bridge.V = @bridge.checked_call(v_metric.val, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_7819 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_7819, "0")
            let v_y : @bridge.V = @bridge.get(group_7819, "1")
            @bridge.list([
              @bridge.add(
                @bridge.get(v_mid, @bridge.text(@bridge.value(0))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_x) -
                      @bridge.number(
                        @bridge.get(v_mid, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.89)),
                ),
              ),
              @bridge.add(
                @bridge.get(v_mid, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_y) -
                      @bridge.number(
                        @bridge.get(v_mid, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.89)),
                ),
              ),
            ])
          }),
        ])
        let mut v_j : @bridge.V = @bridge.value(0)
        let mut first_7915 = true
        while true {
          if first_7915 {
            first_7915 = false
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
                @bridge.compare(v_j, @bridge.get(v_inner, "length"), "<"),
              ),
            ) {
            break
          }
          let v_a : @bridge.V = @bridge.get(v_inner, @bridge.text(v_j))
          let v_b : @bridge.V = @bridge.get(
            v_inner,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
                @bridge.number(@bridge.get(v_inner, "length")),
              ),
            ),
          )
          let v_count : @bridge.V = @bridge.checked_call(
            @bridge.global("Math"),
            "floor",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.checked_call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                ) /
                @bridge.number(@bridge.value(12)),
              ),
            ],
          )
          let mut v_k : @bridge.V = @bridge.value(0)
          let mut first_8101 = true
          while true {
            if first_8101 {
              first_8101 = false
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
            if !@bridge.truth(@bridge.value(@bridge.compare(v_k, v_count, "<"))) {
              break
            }
            let v_f : @bridge.V = @bridge.value(
              @bridge.number(@bridge.add(v_k, @bridge.value(0.5))) /
              @bridge.number(v_count),
            )
            let v_pt : @bridge.V = @bridge.list([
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
                  @bridge.number(v_f),
                ),
              ),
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
                  @bridge.number(v_f),
                ),
              ),
            ])
            let v_q : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "project"),
              [v_pt],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_contains.val, [
                        v_pt,
                        v_metric.val,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.checked_call(v_within, "some", [
                      @bridge.value((v_r : @bridge.V) => {
                        @bridge.invoke(v_contains.val, [v_q, v_r])
                      }),
                    ])
                  },
                ),
              ) {
              continue
            }
            @bridge.checked_call(v_gardens, "push", [
              @bridge.object([
                ("tree", v_q),
                (
                  "variant",
                  @bridge.get(
                    @bridge.list([
                      @bridge.value(0),
                      @bridge.value(1),
                      @bridge.value(0),
                      @bridge.value(2),
                      @bridge.value(1),
                      @bridge.value(0),
                      @bridge.value(3),
                    ]),
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_k, v_j)) %
                        @bridge.number(@bridge.value(7)),
                      ),
                    ),
                  ),
                ),
                (
                  "r",
                  @bridge.add(
                    @bridge.value(2.5),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_j, v_k)) %
                          @bridge.number(@bridge.value(3)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(0.44)),
                    ),
                  ),
                ),
                ("depth", @bridge.get(v_q, @bridge.text(@bridge.value(1)))),
                (
                  "b",
                  @bridge.object([
                    (
                      "left",
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(@bridge.value(5)),
                      ),
                    ),
                    (
                      "right",
                      @bridge.add(
                        @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                        @bridge.value(5),
                      ),
                    ),
                    (
                      "top",
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(@bridge.value(7)),
                      ),
                    ),
                    (
                      "bottom",
                      @bridge.add(
                        @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                        @bridge.value(4),
                      ),
                    ),
                  ]),
                ),
              ]),
            ])
            |> ignore
          }
        }
      }
      for item_8624 in @bridge.entries(@bridge.get(v_tiles, "tiles")) {
        let v_tile : @bridge.V = item_8624
        let v_site : @bridge.V = @bridge.checked_call(v_sites, "get", [
          if @bridge.truth(
              @bridge.checked_call(@bridge.get(v_tile, "id"), "startsWith", [
                @bridge.value("center-"),
              ]),
            ) {
            @bridge.value("center")
          } else {
            @bridge.get(v_tile, "id")
          },
        ])
        let group_8744 : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "project"),
          [
            @bridge.checked_invoke(@bridge.get(bindings, "geo"), [
              @bridge.get(
                @bridge.get(v_anchors, "landmarks"),
                @bridge.text(@bridge.get(v_tile, "id")),
              ),
            ]),
          ],
        )
        let v_x : @bridge.V = @bridge.get(group_8744, "0")
        let v_y : @bridge.V = @bridge.get(group_8744, "1")
        let v_b : @bridge.V = @bridge.object([
          ("left", @bridge.add(v_x, @bridge.get(v_tile, "left"))),
          (
            "top",
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.get(v_tile, "top")),
            ),
          ),
          (
            "right",
            @bridge.add(
              @bridge.add(v_x, @bridge.get(v_tile, "left")),
              @bridge.get(v_tile, "width"),
            ),
          ),
          (
            "bottom",
            @bridge.add(
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.get(v_tile, "top")),
              ),
              @bridge.get(v_tile, "height"),
            ),
          ),
          ("x", v_x),
          ("y", v_y),
        ])
        let v_item : @bridge.V = @bridge.object([
          ("site", v_site),
          ("id", @bridge.get(v_tile, "id")),
          ("tile", v_tile),
          ("b", v_b),
          ("depth", v_y),
        ])
        @bridge.checked_call(v_items.val, "push", [v_item]) |> ignore
        @bridge.checked_call(v_volumes, "push", [v_item]) |> ignore
        @bridge.checked_call(@bridge.get(v_site, "items"), "push", [v_item])
        |> ignore
      }
      for
        item_9103 in @bridge.entries(
          @bridge.checked_call(v_sites, "values", []),
        ) {
        let v_s : @bridge.V = item_9103
        let v_owned : @bridge.V = if @bridge.truth(@bridge.get(v_s, "host")) {
          @bridge.checked_call(
            @bridge.alternative(@bridge.get(v_s, "hosts"), () => {
              @bridge.list([@bridge.get(v_s, "host")])
            }),
            "flatMap",
            [
              @bridge.value((v_k : @bridge.V) => {
                @bridge.get(@bridge.call(v_sites, "get", [v_k]), "items")
              }),
            ],
          )
        } else {
          @bridge.get(v_s, "items")
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_owned, "length"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.add(
                @bridge.value("Empty regional project "),
                @bridge.get(v_s, "id"),
              ),
            ]),
          )
        }
        let v_points : @bridge.V = @bridge.checked_call(v_owned, "flatMap", [
          @bridge.value((v_i : @bridge.V) => {
            @bridge.list([
              @bridge.list([
                @bridge.get(@bridge.get(v_i, "b"), "left"),
                @bridge.get(@bridge.get(v_i, "b"), "top"),
              ]),
              @bridge.list([
                @bridge.get(@bridge.get(v_i, "b"), "right"),
                @bridge.get(@bridge.get(v_i, "b"), "bottom"),
              ]),
            ])
          }),
        ])
        @bridge.put(
          v_s,
          "b",
          @bridge.checked_invoke(@bridge.get(bindings, "bounds"), [v_points]),
        )
        |> ignore
        @bridge.put(
          v_s,
          "position",
          @bridge.checked_invoke(@bridge.get(bindings, "centre"), [v_points]),
        )
        |> ignore
        @bridge.put(
          v_s,
          "method",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_anchors, "registration"),
              @bridge.text(@bridge.get(v_s, "id")),
            ),
            "method",
          ),
        )
        |> ignore
      }
      let v_bounds_all : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "bounds"),
        [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_sites, "values", []),
                ]),
              ]),
            ),
            "flatMap",
            [
              @bridge.value((v_s : @bridge.V) => {
                @bridge.list([
                  @bridge.list([
                    @bridge.get(@bridge.get(v_s, "b"), "left"),
                    @bridge.get(@bridge.get(v_s, "b"), "top"),
                  ]),
                  @bridge.list([
                    @bridge.get(@bridge.get(v_s, "b"), "right"),
                    @bridge.get(@bridge.get(v_s, "b"), "bottom"),
                  ]),
                ])
              }),
            ],
          ),
        ],
      )
      return @bridge.object([
        ("sites", v_sites),
        ("info", v_info),
        ("sources", @bridge.get(@bridge.get(v_db, "catalog"), "sources")),
        (
          "items",
          @bridge.checked_call(v_items.val, "sort", [
            @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
              @bridge.value(
                @bridge.number(@bridge.get(v_a, "depth")) -
                @bridge.number(@bridge.get(v_b, "depth")),
              )
            }),
          ]),
        ),
        (
          "objects",
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_volumes]),
                @bridge.call(@bridge.global("Array"), "from", [v_gardens]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.value(
                  @bridge.number(@bridge.get(v_a, "depth")) -
                  @bridge.number(@bridge.get(v_b, "depth")),
                )
              }),
            ],
          ),
        ),
        ("plots", v_plots),
        ("layers", @bridge.checked_invoke(v_compile_context.val, [v_context])),
        ("boundsAll", v_bounds_all),
        ("refresh", v_refresh),
      ])
    })
  })
  v_paint_tile.val = @bridge.value((
    v_ctx : @bridge.V,
    v_tile : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_refresh : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_tile, "image"))),
      ) {
      @bridge.put(
        v_tile,
        "image",
        @bridge.construct(@bridge.global("Image"), []),
      )
      |> ignore
      @bridge.put(@bridge.get(v_tile, "image"), "onload", v_refresh) |> ignore
      @bridge.put(
        @bridge.get(v_tile, "image"),
        "src",
        @bridge.construct(@bridge.global("URL"), [
          @bridge.get(v_tile, "source"),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(@bridge.get(v_tile, "image"), "naturalWidth")) {
      @bridge.call(v_ctx, "drawImage", [
        @bridge.get(v_tile, "image"),
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(@bridge.get(v_tile, "left")) * @bridge.number(v_z),
          ),
        ),
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_tile, "top")) * @bridge.number(v_z),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(v_tile, "width")) * @bridge.number(v_z),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(v_tile, "height")) * @bridge.number(v_z),
        ),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_paint_scene.val = @bridge.value((
    v_base : @bridge.V,
    v_ctx : @bridge.V,
    v_scene : @bridge.V,
    v_f : @bridge.V,
  ) => {
    let group_10316 : @bridge.V = v_f
    let v_z : @bridge.V = @bridge.get(group_10316, "z")
    let v_w : @bridge.V = @bridge.get(group_10316, "w")
    let v_h : @bridge.V = @bridge.get(group_10316, "h")
    let v_x : @bridge.V = @bridge.get(group_10316, "x")
    let v_y : @bridge.V = @bridge.get(group_10316, "y")
    let v_ratio : @bridge.V = @bridge.get(group_10316, "ratio")
    let v_world : @bridge.V = @bridge.object([
      (
        "left",
        @bridge.value(
          @bridge.number(v_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_w) /
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
                ),
              ),
            ),
          ),
        ),
      ),
      (
        "right",
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(v_w) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
              ),
            ),
          ),
        ),
      ),
      (
        "top",
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_h) /
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
                ),
              ),
            ),
          ),
        ),
      ),
      (
        "bottom",
        @bridge.add(
          v_y,
          @bridge.value(
            @bridge.number(v_h) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
              ),
            ),
          ),
        ),
      ),
    ])
    let v_screen : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
      let group_10495 : @bridge.V = arg_0
      let v_a : @bridge.V = @bridge.get(group_10495, "0")
      let v_b : @bridge.V = @bridge.get(group_10495, "1")
      @bridge.list([
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_a) - @bridge.number(v_x)),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_b) - @bridge.number(v_y)),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ),
      ])
    })
    @bridge.call(v_base, "setTransform", [
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.put(v_base, "fillStyle", @bridge.value("#d9e4bc")) |> ignore
    @bridge.call(v_base, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      v_w,
      v_h,
    ])
    |> ignore
    @bridge.call(v_base, "save", []) |> ignore
    @bridge.call(v_base, "translate", [
      @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
      @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
    ])
    |> ignore
    @bridge.call(v_base, "scale", [v_z, v_z]) |> ignore
    @bridge.call(v_base, "translate", [
      @bridge.value(-@bridge.number(v_x)),
      @bridge.value(-@bridge.number(v_y)),
    ])
    |> ignore
    @bridge.put(v_base, "lineJoin", @bridge.value("round")) |> ignore
    @bridge.put(v_base, "lineCap", @bridge.value("round")) |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_z, @bridge.value(0.31), ">")),
      ) {
      ({
        v_meadow_texture.val = @bridge.or_else(v_meadow_texture.val, () => {
          @bridge.invoke(v_brush_texture.val, [v_base])
        })
        v_meadow_texture.val
      })
      |> ignore
      ({
        v_water_texture.val = @bridge.or_else(v_water_texture.val, () => {
          @bridge.invoke(v_brush_texture.val, [v_base, @bridge.value(true)])
        })
        v_water_texture.val
      })
      |> ignore
      @bridge.put(v_base, "fillStyle", v_meadow_texture.val) |> ignore
      @bridge.call(v_base, "fillRect", [
        @bridge.get(v_world, "left"),
        @bridge.get(v_world, "top"),
        @bridge.value(@bridge.number(v_w) / @bridge.number(v_z)),
        @bridge.value(@bridge.number(v_h) / @bridge.number(v_z)),
      ])
      |> ignore
    }
    let v_moving : @bridge.V = @bridge.list([])
    for item_11013 in @bridge.entries(@bridge.get(v_scene, "layers")) {
      let group_11024 : @bridge.V = item_11013
      let v_kind : @bridge.V = @bridge.get(group_11024, "0")
      let v_features : @bridge.V = @bridge.get(group_11024, "1")
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("lane"))),
        ) {
        let v_hosts : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_active : @bridge.V = @bridge.call(
          @bridge.get(v_scene, "sites"),
          "get",
          [@bridge.get(v_f, "selected")],
        )
        v_hosts.val = @bridge.alternative(@bridge.get(v_active, "hosts"), () => {
          @bridge.list([
            @bridge.alternative(@bridge.get(v_active, "host"), () => {
              @bridge.get(v_active, "id")
            }),
          ])
        })
        for item_11205 in @bridge.entries(@bridge.get(v_scene, "plots")) {
          let v_p : @bridge.V = item_11205
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_is_visible.val, [
                    v_world,
                    @bridge.get(v_p, "b"),
                  ]),
                ),
              ),
            ) {
            continue
          }
          @bridge.invoke(v_fill.val, [
            v_base,
            @bridge.get(v_p, "path"),
            if @bridge.truth(
                @bridge.call(v_hosts.val, "includes", [
                  @bridge.get(@bridge.get(v_p, "site"), "id"),
                ]),
              ) {
              @bridge.value("#cbdba8")
            } else {
              @bridge.value("#cadcaa")
            },
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_z, @bridge.value(0.31), ">")),
            ) {
            @bridge.invoke(v_fill.val, [
              v_base,
              @bridge.get(v_p, "path"),
              v_meadow_texture.val,
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_z, @bridge.value(0.11), ">")),
            ) {
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_p, "path"),
              @bridge.value("#a3b797"),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(
                  @bridge.number(@bridge.value(0.45)) / @bridge.number(v_z),
                ),
                @bridge.value(0.7),
              ]),
            ])
            |> ignore
          }
        }
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("roof"))),
              () => {
                @bridge.value(@bridge.compare(v_z, @bridge.value(0.16), "<"))
              },
            ),
            () => {
              @bridge.and_then(
                @bridge.call(v_kind, "startsWith", [@bridge.value("lane")]),
                () => {
                  @bridge.value(@bridge.compare(v_z, @bridge.value(0.085), "<"))
                },
              )
            },
          ),
        ) {
        continue
      }
      let v_bridge : @bridge.V = @bridge.call(v_kind, "endsWith", [
        @bridge.value("-bridge"),
      ])
      let v_road : @bridge.V = @bridge.get(
        v_roads.val,
        @bridge.text(
          @bridge.call(v_kind, "replace", [
            @bridge.value("-bridge"),
            @bridge.value(""),
          ]),
        ),
      )
      let v_visible : @bridge.V = @bridge.call(v_features, "filter", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.and_then(
            @bridge.invoke(v_is_visible.val, [v_world, @bridge.get(v_n, "b")]),
            () => {
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_n, "color"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_n, "area")) *
                            @bridge.number(v_z),
                          ),
                        ) *
                        @bridge.number(v_z),
                      ),
                      @bridge.value(1.5),
                      ">",
                    ),
                  )
                },
              )
            },
          )
        }),
      ])
      if @bridge.truth(v_road) {
        let v_width : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.get(v_road, @bridge.text(@bridge.value(0))),
          @bridge.value(
            @bridge.number(@bridge.value(0.65)) / @bridge.number(v_z),
          ),
        ])
        for item_11875 in @bridge.entries(v_visible) {
          let v_n : @bridge.V = item_11875
          @bridge.invoke(v_ink.val, [
            v_base,
            @bridge.get(v_n, "path"),
            if @bridge.truth(v_bridge) {
              @bridge.value("#868879")
            } else {
              @bridge.value("#b3af97")
            },
            @bridge.add(
              v_width,
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(
                  @bridge.number(@bridge.value(0.6)) / @bridge.number(v_z),
                ),
                @bridge.value(1.3),
              ]),
            ),
          ])
          |> ignore
        }
        for item_11996 in @bridge.entries(v_visible) {
          let v_n : @bridge.V = item_11996
          @bridge.invoke(v_ink.val, [
            v_base,
            @bridge.get(v_n, "path"),
            @bridge.get(v_road, @bridge.text(@bridge.value(1))),
            v_width,
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_z, @bridge.value(0.35), ">")),
          ) {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_kind, "startsWith", [@bridge.value("lane")]),
                ),
              ),
            ) {
            @bridge.call(v_base, "setLineDash", [
              @bridge.list([@bridge.value(4.5), @bridge.value(6)]),
            ])
            |> ignore
            for item_12164 in @bridge.entries(v_visible) {
              let v_n : @bridge.V = item_12164
              @bridge.invoke(v_ink.val, [
                v_base,
                @bridge.get(v_n, "path"),
                @bridge.value("#fff5da"),
                @bridge.value(0.6),
              ])
              |> ignore
            }
            @bridge.call(v_base, "setLineDash", [@bridge.list([])]) |> ignore
          }
          for item_12272 in @bridge.entries(v_visible) {
            let v_n : @bridge.V = item_12272
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_n, "route"), "length"),
                    @bridge.value(30),
                    ">",
                  ),
                ),
              ) {
              @bridge.call(v_moving, "push", [v_n]) |> ignore
            }
          }
        }
      } else {
        for item_12363 in @bridge.entries(v_visible) {
          let v_n : @bridge.V = item_12363
          if @bridge.truth(
              @bridge.call(@bridge.global("Reflect"), "has", [
                v_streams.val,
                v_kind,
              ]),
            ) {
            let v_wide : @bridge.V = @bridge.get(
              v_streams.val,
              @bridge.text(v_kind),
            )
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#d9deae"),
              @bridge.add(v_wide, @bridge.value(6)),
            ])
            |> ignore
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#9fd4d4"),
              v_wide,
            ])
            |> ignore
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#70bbce"),
              @bridge.value(
                @bridge.number(v_wide) * @bridge.number(@bridge.value(0.65)),
              ),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("water"))),
            ) {
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#f2e7c5"),
              @bridge.value(4.5),
            ])
            |> ignore
            @bridge.invoke(v_fill.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.get(v_n, "color"),
            ])
            |> ignore
            @bridge.call(v_base, "save", []) |> ignore
            @bridge.call(v_base, "clip", [@bridge.get(v_n, "path")]) |> ignore
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#92cfd4"),
              @bridge.value(15),
            ])
            |> ignore
            @bridge.invoke(v_ink.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.value("#b3dfd5"),
              @bridge.value(6),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_z, @bridge.value(0.31), ">")),
              ) {
              @bridge.invoke(v_fill.val, [
                v_base,
                @bridge.get(v_n, "path"),
                v_water_texture.val,
              ])
              |> ignore
            }
            @bridge.call(v_base, "restore", []) |> ignore
          } else {
            @bridge.invoke(v_fill.val, [
              v_base,
              @bridge.get(v_n, "path"),
              @bridge.get(v_n, "color"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_kind, @bridge.value("roof"))),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_z, @bridge.value(0.65), ">"),
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_ink.val, [
                v_base,
                @bridge.get(v_n, "path"),
                @bridge.value("#a7b1a0"),
                @bridge.value(0.7),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_z, @bridge.value(0.31), ">")),
                  () => @bridge.get(@bridge.get(v_n, "trees"), "length"),
                ),
              ) {
              @bridge.invoke(v_fill.val, [
                v_base,
                @bridge.get(v_n, "path"),
                v_meadow_texture.val,
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_z, @bridge.value(0.21), ">")),
              ) {
              for item_13186 in @bridge.entries(@bridge.get(v_n, "trees")) {
                let group_13197 : @bridge.V = item_13186
                let v_tx : @bridge.V = @bridge.get(group_13197, "0")
                let v_ty : @bridge.V = @bridge.get(group_13197, "1")
                let v_r : @bridge.V = @bridge.get(group_13197, "2")
                @bridge.invoke(v_canopy.val, [
                  v_base,
                  v_tx,
                  v_ty,
                  v_r,
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.call(@bridge.global("Math"), "round", [
                          @bridge.add(v_tx, v_ty),
                        ]),
                      ]),
                    ) %
                    @bridge.number(@bridge.value(3)),
                  ),
                ])
                |> ignore
              }
            }
          }
        }
      }
    }
    for item_13318 in @bridge.entries(@bridge.get(v_scene, "items")) {
      let v_item : @bridge.V = item_13318
      if @bridge.truth(
          @bridge.and_then(@bridge.get(@bridge.get(v_item, "tile"), "front"), () => {
            @bridge.invoke(v_is_visible.val, [v_world, @bridge.get(v_item, "b")])
          }),
        ) {
        @bridge.invoke(v_paint_tile.val, [
          v_base,
          @bridge.get(v_item, "tile"),
          @bridge.get(@bridge.get(v_item, "b"), "x"),
          @bridge.get(@bridge.get(v_item, "b"), "y"),
          @bridge.value(1),
          @bridge.get(v_scene, "refresh"),
        ])
        |> ignore
      }
    }
    @bridge.call(v_base, "restore", []) |> ignore
    @bridge.call(v_ctx, "setTransform", [
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.call(v_ctx, "clearRect", [
      @bridge.value(0),
      @bridge.value(0),
      v_w,
      v_h,
    ])
    |> ignore
    for item_13573 in @bridge.entries(@bridge.get(v_scene, "objects")) {
      let v_item : @bridge.V = item_13573
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_is_visible.val, [
                v_world,
                @bridge.get(v_item, "b"),
              ]),
            ),
          ),
        ) {
        continue
      }
      if @bridge.truth(@bridge.get(v_item, "tree")) {
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_z, @bridge.value(0.24), ">")),
          ) {
          let group_13710 : @bridge.V = @bridge.invoke(v_screen, [
            @bridge.get(v_item, "tree"),
          ])
          let v_tx : @bridge.V = @bridge.get(group_13710, "0")
          let v_ty : @bridge.V = @bridge.get(group_13710, "1")
          @bridge.invoke(v_canopy.val, [
            v_ctx,
            v_tx,
            v_ty,
            @bridge.value(
              @bridge.number(@bridge.get(v_item, "r")) * @bridge.number(v_z),
            ),
            @bridge.get(v_item, "variant"),
          ])
          |> ignore
        }
        continue
      }
      if @bridge.truth(@bridge.get(v_item, "tile")) {
        let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_13855 : @bridge.V = @bridge.invoke(v_screen, [
          @bridge.list([
            @bridge.get(@bridge.get(v_item, "b"), "x"),
            @bridge.get(@bridge.get(v_item, "b"), "y"),
          ]),
        ])
        let v_a : @bridge.V = @bridge.get(group_13855, "0")
        v_b.val = @bridge.get(group_13855, "1")
        @bridge.invoke(v_paint_tile.val, [
          v_ctx,
          @bridge.alternative(
            @bridge.get(@bridge.get(v_item, "tile"), "front"),
            () => @bridge.get(v_item, "tile"),
          ),
          v_a,
          v_b.val,
          v_z,
          @bridge.get(v_scene, "refresh"),
        ])
        |> ignore
      } else {
        @bridge.invoke(@bridge.get(bindings, "drawVolume"), [
          v_ctx,
          v_item,
          @bridge.call(@bridge.get(v_item, "ring"), "map", [v_screen]),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_item, "h")) *
                @bridge.number(
                  @bridge.get(@bridge.get(bindings, "camera"), "up"),
                ),
              ),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.object([("w", v_w), ("h", v_h), ("z", v_z)]),
          @bridge.call(@bridge.get(v_item, "court"), "map", [v_screen]),
        ])
        |> ignore
      }
    }
    let v_chosen : @bridge.V = @bridge.and_then(@bridge.get(v_f, "unit"), () => {
      @bridge.call(@bridge.get(v_scene, "items"), "find", [
        @bridge.value((v_o : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_o, "id"), @bridge.get(v_f, "unit")),
          )
        }),
      ])
    })
    if @bridge.truth(
        @bridge.and_then(v_chosen, () => @bridge.get(v_chosen, "ring")),
      ) {
      let v_outline : @bridge.V = @bridge.call(
        @bridge.get(v_chosen, "ring"),
        "map",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_14288 : @bridge.V = arg_0
            let v_a : @bridge.V = @bridge.get(group_14288, "0")
            let v_b : @bridge.V = @bridge.get(group_14288, "1")
            @bridge.invoke(v_screen, [
              @bridge.list([
                v_a,
                @bridge.value(
                  @bridge.number(v_b) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_chosen, "h")) *
                      @bridge.number(
                        @bridge.get(@bridge.get(bindings, "camera"), "up"),
                      ),
                    ),
                  ),
                ),
              ]),
            ])
          }),
        ],
      )
      @bridge.put(v_ctx, "strokeStyle", @bridge.value("#326c53")) |> ignore
      @bridge.put(v_ctx, "lineWidth", @bridge.value(2)) |> ignore
      @bridge.call(v_ctx, "stroke", [
        @bridge.invoke(v_path.val, [v_outline, @bridge.value(true)]),
      ])
      |> ignore
    }
    let v_hits : @bridge.V = @bridge.list([])
    let v_selected_id : @bridge.V = @bridge.get(v_f, "selected")
    let v_priority : @bridge.V = @bridge.list([
      @bridge.value("center"),
      @bridge.value("robotics"),
      @bridge.value("innovation-homes"),
      @bridge.value("beisi"),
      @bridge.value("cp1703"),
      @bridge.value("xingke"),
      @bridge.value("tugou"),
      @bridge.value("huanyu"),
      @bridge.value("vision"),
      @bridge.value("cloud"),
    ])
    let v_candidates : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_scene, "sites"), "values", []),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_s : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_s, "host"))),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_s, "id"), v_selected_id),
                )
              },
            )
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          let v_index : @bridge.V = @bridge.value((v_s : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_s, "id"), v_selected_id),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(2)))
            } else if @bridge.truth(
                @bridge.call(v_priority, "includes", [@bridge.get(v_s, "id")]),
              ) {
              @bridge.call(v_priority, "indexOf", [@bridge.get(v_s, "id")])
            } else {
              @bridge.value(50)
            }
          })
          return @bridge.value(
            @bridge.number(@bridge.invoke(v_index, [v_a])) -
            @bridge.number(@bridge.invoke(v_index, [v_b])),
          )
        }),
      ],
    )
    @bridge.put(v_ctx, "font", @bridge.value("600 12px system-ui")) |> ignore
    @bridge.put(v_ctx, "textBaseline", @bridge.value("middle")) |> ignore
    for item_14995 in @bridge.entries(v_candidates) {
      let v_site : @bridge.V = item_14995
      let group_15038 : @bridge.V = @bridge.invoke(v_screen, [
        @bridge.get(v_site, "position"),
      ])
      let v_a : @bridge.V = @bridge.get(group_15038, "0")
      let v_b : @bridge.V = @bridge.get(group_15038, "1")
      let v_sel : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_site, "id"), v_selected_id),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.compare(v_a, @bridge.value(2), "<")),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_a,
                      @bridge.value(
                        @bridge.number(v_w) - @bridge.number(@bridge.value(2)),
                      ),
                      ">",
                    ),
                  )
                },
              ),
              () => @bridge.value(@bridge.compare(v_b, @bridge.value(3), "<")),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_b,
                  @bridge.value(
                    @bridge.number(v_h) - @bridge.number(@bridge.value(3)),
                  ),
                  ">",
                ),
              )
            },
          ),
        ) {
        continue
      }
      let v_title : @bridge.V = @bridge.get(v_site, "name")
      let v_tw : @bridge.V = @bridge.add(
        @bridge.get(@bridge.call(v_ctx, "measureText", [v_title]), "width"),
        @bridge.value(16),
      )
      let v_ty : @bridge.V = if @bridge.truth(
          @bridge.and_then(v_sel, () => {
            @bridge.value(@bridge.compare(v_z, @bridge.value(0.22), ">"))
          }),
        ) {
        @bridge.add(
          @bridge.get(
            @bridge.invoke(v_screen, [
              @bridge.list([
                @bridge.value(0),
                @bridge.get(@bridge.get(v_site, "b"), "bottom"),
              ]),
            ]),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.value(10),
        )
      } else {
        @bridge.add(v_b, @bridge.value(6))
      }
      let v_left : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(5),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_w) - @bridge.number(v_tw)),
            ) -
            @bridge.number(@bridge.value(5)),
          ),
          @bridge.value(
            @bridge.number(v_a) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_tw) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ]),
      ])
      let v_top : @bridge.V = v_ty
      let v_box : @bridge.V = @bridge.object([
        ("left", v_left),
        ("top", v_top),
        ("right", @bridge.add(v_left, v_tw)),
        ("bottom", @bridge.add(v_top, @bridge.value(22))),
        ("x", v_a),
        ("y", v_b),
      ])
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_sel)), () => {
            @bridge.call(v_hits, "some", [
              @bridge.value((v_hit : @bridge.V) => {
                @bridge.invoke(v_is_visible.val, [
                  @bridge.object([
                    (
                      "left",
                      @bridge.value(
                        @bridge.number(v_left) -
                        @bridge.number(@bridge.value(9)),
                      ),
                    ),
                    (
                      "right",
                      @bridge.add(@bridge.get(v_box, "right"), @bridge.value(9)),
                    ),
                    (
                      "top",
                      @bridge.value(
                        @bridge.number(v_top) - @bridge.number(@bridge.value(7)),
                      ),
                    ),
                    (
                      "bottom",
                      @bridge.add(
                        @bridge.get(v_box, "bottom"),
                        @bridge.value(7),
                      ),
                    ),
                  ]),
                  v_hit,
                ])
              }),
            ])
          }),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_sel)), () =>
              v_selected_id),
            () => @bridge.value(@bridge.compare(v_z, @bridge.value(0.27), ">")),
          ),
        ) {
        continue
      }
      @bridge.put(
        v_ctx,
        "fillStyle",
        if @bridge.truth(v_sel) {
          @bridge.value("#305846")
        } else {
          @bridge.value("#fffcf0")
        },
      )
      |> ignore
      @bridge.put(
        v_ctx,
        "strokeStyle",
        if @bridge.truth(v_sel) {
          @bridge.value("#305846")
        } else {
          @bridge.value("#a7b99d")
        },
      )
      |> ignore
      @bridge.put(v_ctx, "lineWidth", @bridge.value(1)) |> ignore
      @bridge.call(v_ctx, "beginPath", []) |> ignore
      @bridge.call(v_ctx, "roundRect", [
        v_left,
        v_top,
        v_tw,
        @bridge.value(22),
        @bridge.value(9),
      ])
      |> ignore
      @bridge.call(v_ctx, "fill", []) |> ignore
      @bridge.call(v_ctx, "stroke", []) |> ignore
      @bridge.put(
        v_ctx,
        "fillStyle",
        if @bridge.truth(v_sel) {
          @bridge.value("#fffdeb")
        } else {
          @bridge.value("#355644")
        },
      )
      |> ignore
      @bridge.call(v_ctx, "fillText", [
        v_title,
        @bridge.add(v_left, @bridge.value(8)),
        @bridge.add(v_top, @bridge.value(11)),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_z, @bridge.value(0.19), "<")),
        ) {
        @bridge.call(v_ctx, "beginPath", []) |> ignore
        @bridge.call(v_ctx, "arc", [
          v_a,
          v_b,
          @bridge.value(3.2),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.put(v_ctx, "fillStyle", @bridge.value("#426b51")) |> ignore
        @bridge.call(v_ctx, "fill", []) |> ignore
      }
      @bridge.call(v_hits, "push", [
        {
          let object_16185 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_16185, v_box])
          |> ignore
          @bridge.put(object_16185, "id", @bridge.get(v_site, "id")) |> ignore
          object_16185
        },
      ])
      |> ignore
    }
    return @bridge.object([("hits", v_hits), ("moving", v_moving)])
  })
  v_hit_project.val = @bridge.value((v_scene : @bridge.V, v_point : @bridge.V) => {
    {
      let mut v_i : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(@bridge.get(v_scene, "items"), "length")) -
        @bridge.number(@bridge.value(1)),
      )
      let mut first_16287 = true
      while true {
        if first_16287 {
          first_16287 = false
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
        let v_up : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_item : @bridge.V = @bridge.get(
          @bridge.get(v_scene, "items"),
          @bridge.text(v_i),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_is_visible.val, [
                  @bridge.get(v_item, "b"),
                  @bridge.object([
                    (
                      "left",
                      @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                    ),
                    (
                      "right",
                      @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                    ),
                    (
                      "top",
                      @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                    ),
                    (
                      "bottom",
                      @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                    ),
                  ]),
                ]),
              ),
            ),
          ) {
          continue
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_item, "tile"), () => {
                @bridge.invoke(v_contains.val, [
                  v_point,
                  @bridge.get(v_item, "ring"),
                ])
              }),
              () => {
                @bridge.invoke(v_contains.val, [
                  @bridge.list([
                    @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                    @bridge.add(
                      @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_item, "h")) *
                        @bridge.number(
                          @bridge.get(@bridge.get(bindings, "camera"), "up"),
                        ),
                      ),
                    ),
                  ]),
                  @bridge.get(v_item, "ring"),
                ])
              },
            ),
          ) {
          return @bridge.object([
            ("id", @bridge.get(@bridge.get(v_item, "site"), "id")),
            ("unit", @bridge.get(v_item, "id")),
          ])
        }
        let v_r : @bridge.V = @bridge.get(v_item, "ring")
        v_up.val = @bridge.value(
          @bridge.number(@bridge.get(v_item, "h")) *
          @bridge.number(@bridge.get(@bridge.get(bindings, "camera"), "up")),
        )
        if @bridge.truth(
            @bridge.call(v_r, "some", [
              @bridge.value((v_p : @bridge.V, v_j : @bridge.V) => {
                let v_q : @bridge.V = @bridge.get(
                  v_r,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
                      @bridge.number(@bridge.get(v_r, "length")),
                    ),
                  ),
                )
                return @bridge.invoke(v_contains.val, [
                  v_point,
                  @bridge.list([
                    v_p,
                    v_q,
                    @bridge.list([
                      @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(v_up.val),
                      ),
                    ]),
                    @bridge.list([
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(v_up.val),
                      ),
                    ]),
                  ]),
                ])
              }),
            ]),
          ) {
          return @bridge.object([
            ("id", @bridge.get(@bridge.get(v_item, "site"), "id")),
            ("unit", @bridge.get(v_item, "id")),
          ])
        }
      }
    }
    let v_plot : @bridge.V = @bridge.call(
      @bridge.get(v_scene, "plots"),
      "find",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.invoke(v_contains.val, [v_point, @bridge.get(v_p, "ground")])
        }),
      ],
    )
    return if @bridge.truth(v_plot) {
      @bridge.object([("id", @bridge.get(@bridge.get(v_plot, "site"), "id"))])
    } else {
      @bridge.null_value
    }
  })
  v_paint_traffic.val = @bridge.value((
    v_ctx : @bridge.V,
    v_roads : @bridge.V,
    v_f : @bridge.V,
    v_seconds : @bridge.V,
  ) => {
    let group_17207 : @bridge.V = v_f
    let v_z : @bridge.V = @bridge.get(group_17207, "z")
    let v_w : @bridge.V = @bridge.get(group_17207, "w")
    let v_h : @bridge.V = @bridge.get(group_17207, "h")
    let v_x : @bridge.V = @bridge.get(group_17207, "x")
    let v_y : @bridge.V = @bridge.get(group_17207, "y")
    let v_ratio : @bridge.V = @bridge.get(group_17207, "ratio")
    @bridge.call(v_ctx, "setTransform", [
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
      v_ratio,
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.call(v_ctx, "clearRect", [
      @bridge.value(0),
      @bridge.value(0),
      v_w,
      v_h,
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_z, @bridge.value(0.35), "<=")),
      ) {
      return @bridge.missing
    }
    for item_17335 in @bridge.entries(v_roads) {
      let v_n : @bridge.V = item_17335
      let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
      v_route.val = @bridge.get(v_n, "route")
      let v_number : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(24),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(@bridge.get(v_route.val, "length")) /
              @bridge.number(@bridge.value(95)),
            ),
          ]),
        ]),
      ])
      let mut v_j : @bridge.V = @bridge.value(0)
      let mut first_17463 = true
      while true {
        if first_17463 {
          first_17463 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_j, v_number, "<"))) {
          break
        }
        let v_dir : Ref[@bridge.V] = Ref(@bridge.missing)
        v_dir.val = @bridge.alternative(@bridge.get(v_n, "dir"), () => {
          if @bridge.truth(
              @bridge.value(
                @bridge.number(v_j) % @bridge.number(@bridge.value(2)),
              ),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else {
            @bridge.value(1)
          }
        })
        let v_dist : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        v_j,
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_n, "seed")) %
                              @bridge.number(@bridge.value(19)),
                            ),
                          ) /
                          @bridge.number(@bridge.value(19)),
                        ),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_route.val, "length")),
                  ),
                ) /
                @bridge.number(v_number),
              ),
              @bridge.value(
                @bridge.number(v_seconds) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(5),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_n, "seed")) %
                      @bridge.number(@bridge.value(4)),
                    ),
                  ),
                ),
              ),
            ),
          ) %
          @bridge.number(@bridge.get(v_route.val, "length")),
        )
        let v_v : @bridge.V = @bridge.invoke(@bridge.get(bindings, "sample"), [
          v_route.val,
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_dir.val, @bridge.value(0), ">")),
            ) {
            v_dist
          } else {
            @bridge.value(
              @bridge.number(@bridge.get(v_route.val, "length")) -
              @bridge.number(v_dist),
            )
          },
          if @bridge.truth(@bridge.get(v_n, "dir")) {
            @bridge.value(0)
          } else {
            @bridge.value(
              @bridge.number(v_dir.val) * @bridge.number(@bridge.value(1.8)),
            )
          },
        ])
        let v_pos : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "project"),
          [@bridge.list([@bridge.get(v_v, "x"), @bridge.get(v_v, "z")])],
        )
        let v_a : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_pos, @bridge.text(@bridge.value(0))),
                ) -
                @bridge.number(v_x),
              ),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
        )
        let v_b : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_pos, @bridge.text(@bridge.value(1))),
                ) -
                @bridge.number(v_y),
              ),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      v_a,
                      @bridge.value(-@bridge.number(@bridge.value(6))),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_a,
                        @bridge.add(v_w, @bridge.value(6)),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_b,
                      @bridge.value(-@bridge.number(@bridge.value(6))),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_b, @bridge.add(v_h, @bridge.value(6)), ">"),
                )
              },
            ),
          ) {
          continue
        }
        let v_axis : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "project"),
          [
            @bridge.list([
              @bridge.value(
                @bridge.number(@bridge.get(v_v, "dx")) *
                @bridge.number(v_dir.val),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_v, "dz")) *
                @bridge.number(v_dir.val),
              ),
            ]),
          ],
        )
        @bridge.call(v_ctx, "save", []) |> ignore
        @bridge.call(v_ctx, "translate", [v_a, v_b]) |> ignore
        @bridge.call(v_ctx, "rotate", [
          @bridge.call(@bridge.global("Math"), "atan2", [
            @bridge.get(v_axis, @bridge.text(@bridge.value(1))),
            @bridge.get(v_axis, @bridge.text(@bridge.value(0))),
          ]),
        ])
        |> ignore
        @bridge.call(v_ctx, "scale", [v_z, v_z]) |> ignore
        @bridge.put(v_ctx, "fillStyle", @bridge.value("#48644b50")) |> ignore
        @bridge.call(v_ctx, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(2.1))),
          @bridge.value(-@bridge.number(@bridge.value(0.35))),
          @bridge.value(4.8),
          @bridge.value(1.9),
        ])
        |> ignore
        @bridge.put(
          v_ctx,
          "fillStyle",
          @bridge.get(
            v_car_colors.val,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.add(@bridge.get(v_n, "seed"), v_j)) %
                @bridge.number(@bridge.get(v_car_colors.val, "length")),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.call(v_ctx, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(2.3))),
          @bridge.value(-@bridge.number(@bridge.value(1.3))),
          @bridge.value(4.6),
          @bridge.value(1.9),
        ])
        |> ignore
        @bridge.put(v_ctx, "fillStyle", @bridge.value("#577979")) |> ignore
        @bridge.call(v_ctx, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(-@bridge.number(@bridge.value(1.1))),
          @bridge.value(2.2),
          @bridge.value(1.45),
        ])
        |> ignore
        @bridge.call(v_ctx, "restore", []) |> ignore
      }
    }
    @bridge.missing
  })
  v_background.val = @bridge.object([
    ("residential", @bridge.value("#d9dfc8")),
    ("industrial", @bridge.value("#d3dcd1")),
    ("commercial", @bridge.value("#e6dcc5")),
    ("retail", @bridge.value("#e4d8be")),
    ("farmland", @bridge.value("#d4df96")),
    ("grass", @bridge.value("#bfda99")),
    ("meadow", @bridge.value("#bdd990")),
    ("forest", @bridge.value("#92bf88")),
    ("park", @bridge.value("#a5cf93")),
    ("orchard", @bridge.value("#acc58a")),
    ("roof", @bridge.value("#c5c9bc")),
    ("water", @bridge.value("#65b9cc")),
  ])
  v_roads.val = @bridge.object([
    ("lane", @bridge.list([@bridge.value(4.7), @bridge.value("#ede1c9")])),
    ("street", @bridge.list([@bridge.value(9.5), @bridge.value("#e7ddc2")])),
    ("artery", @bridge.list([@bridge.value(13), @bridge.value("#e2d4b7")])),
  ])
  v_streams.val = @bridge.object([
    ("river", @bridge.value(28)),
    ("canal", @bridge.value(12)),
    ("stream", @bridge.value(4)),
  ])
  v_order.val = @bridge.list([
    @bridge.value("residential"),
    @bridge.value("industrial"),
    @bridge.value("commercial"),
    @bridge.value("retail"),
    @bridge.value("farmland"),
    @bridge.value("grass"),
    @bridge.value("meadow"),
    @bridge.value("orchard"),
    @bridge.value("park"),
    @bridge.value("forest"),
    @bridge.value("roof"),
    @bridge.value("river"),
    @bridge.value("canal"),
    @bridge.value("stream"),
    @bridge.value("water"),
    @bridge.value("lane"),
    @bridge.value("street"),
    @bridge.value("artery"),
    @bridge.value("lane-bridge"),
    @bridge.value("street-bridge"),
    @bridge.value("artery-bridge"),
  ])
  v_is_visible.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_a, "right"),
              @bridge.get(v_b, "left"),
              ">=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_a, "left"),
                @bridge.get(v_b, "right"),
                "<=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_a, "bottom"),
              @bridge.get(v_b, "top"),
              ">=",
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_a, "top"),
            @bridge.get(v_b, "bottom"),
            "<=",
          ),
        )
      },
    )
  })
  v_ink.val = @bridge.value((
    v_ctx : @bridge.V,
    v_p : @bridge.V,
    v_color : @bridge.V,
    v_width : @bridge.V,
  ) => {
    @bridge.put(v_ctx, "strokeStyle", v_color) |> ignore
    @bridge.put(v_ctx, "lineWidth", v_width) |> ignore
    @bridge.call(v_ctx, "stroke", [v_p]) |> ignore
    @bridge.missing
  })
  v_fill.val = @bridge.value((
    v_ctx : @bridge.V,
    v_p : @bridge.V,
    v_color : @bridge.V,
  ) => {
    @bridge.put(v_ctx, "fillStyle", v_color) |> ignore
    @bridge.call(v_ctx, "fill", [v_p]) |> ignore
    @bridge.missing
  })
  v_flora.val = @bridge.list([])
  v_meadow_texture.val = @bridge.missing
  v_water_texture.val = @bridge.missing
  v_car_colors.val = @bridge.list([
    @bridge.value("#d97f59"),
    @bridge.value("#397b84"),
    @bridge.value("#fff4da"),
    @bridge.value("#7c96a9"),
    @bridge.value("#c6b683"),
    @bridge.value("#e9e6d8"),
  ])
  @bridge.object([
    ("loadScene", v_load_scene.val),
    ("paintScene", v_paint_scene.val),
    ("hitProject", v_hit_project.val),
    ("paintTraffic", v_paint_traffic.val),
  ])
}
