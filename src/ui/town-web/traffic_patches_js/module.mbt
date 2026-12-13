///|
/// src/ui/landmark-studio/web/traffic-patches.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_make_traffic_patches : Ref[@bridge.V] = Ref(@bridge.missing)
  // rectangle so translucent shadows and the order of passing vehicles survive.
  v_make_traffic_patches.val = @bridge.value((
    v_target : @bridge.V,
    v_rows : @bridge.V,
    v_frame : @bridge.V,
    v_ratio : @bridge.V,
    v_strips : @bridge.V,
  ) => {
    let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_boxes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_owner : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_surface : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_atlas : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scratch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_index : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_flush : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_advance : Ref[@bridge.V] = Ref(@bridge.missing)
    v_surface.val = @bridge.value((
      v_key : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
    ) => {
      let v_tile : @bridge.V = @bridge.put(
        v_owner.val,
        @bridge.text(v_key),
        @bridge.or_else(@bridge.get(v_owner.val, @bridge.text(v_key)), () => {
          @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("canvas"),
          ])
        }),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.equal(@bridge.get(v_tile, "width"), v_w)),
        ) {
        @bridge.put(v_tile, "width", v_w) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(@bridge.get(v_tile, "height"), v_h)),
        ) {
        @bridge.put(v_tile, "height", v_h) |> ignore
      }
      let v_g : @bridge.V = @bridge.call(v_tile, "getContext", [
        @bridge.value("2d"),
      ])
      @bridge.call(v_g, "setTransform", [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_g, "clearRect", [
        @bridge.value(0),
        @bridge.value(0),
        v_w,
        v_h,
      ])
      |> ignore
      return v_g
    })
    v_flush.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_index.val, @bridge.value(0), "<")),
        ) {
        return @bridge.missing
      }
      let group_2365 : @bridge.V = @bridge.get(
        v_strips,
        @bridge.text(v_index.val),
      )
      let v_top : @bridge.V = @bridge.get(group_2365, "top")
      let v_bottom : @bridge.V = @bridge.get(group_2365, "bottom")
      if @bridge.truth(@bridge.value(@bridge.compare(v_bottom, v_top, "<="))) {
        return @bridge.missing
      }
      @bridge.call(v_target, "save", []) |> ignore
      @bridge.call(v_target, "setTransform", [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_target, "drawImage", [
        @bridge.get(v_scratch.val, "canvas"),
        @bridge.value(0),
        v_top,
        v_width.val,
        @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
        @bridge.value(0),
        v_top,
        v_width.val,
        @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
      ])
      |> ignore
      @bridge.call(v_target, "restore", []) |> ignore
      for item_2577 in @bridge.entries(v_boxes.val) {
        let v_b : @bridge.V = item_2577
        let v_t : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_a : @bridge.V = @bridge.get(v_b, "active")
        v_t.val = @bridge.call(@bridge.global("Math"), "max", [
          v_top,
          @bridge.get(v_b, "t"),
        ])
        let v_end : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          v_bottom,
          @bridge.get(v_b, "b"),
        ])
        if @bridge.truth(
            @bridge.and_then(v_a, () => {
              @bridge.value(@bridge.compare(v_t.val, v_end, "<"))
            }),
          ) {
          @bridge.call(v_atlas.val, "drawImage", [
            @bridge.get(v_scratch.val, "canvas"),
            @bridge.get(v_b, "l"),
            v_t.val,
            @bridge.get(v_b, "width"),
            @bridge.value(@bridge.number(v_end) - @bridge.number(v_t.val)),
            @bridge.get(v_a, "x"),
            @bridge.value(
              @bridge.number(@bridge.add(@bridge.get(v_a, "y"), v_t.val)) -
              @bridge.number(@bridge.get(v_b, "t")),
            ),
            @bridge.get(v_b, "width"),
            @bridge.value(@bridge.number(v_end) - @bridge.number(v_t.val)),
          ])
          |> ignore
        }
      }
      @bridge.call(v_scratch.val, "setTransform", [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_scratch.val, "clearRect", [
        @bridge.value(0),
        v_top,
        v_width.val,
        @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
      ])
      |> ignore
      @bridge.missing
    })
    v_advance.val = @bridge.value((v_i : @bridge.V) => {
      @bridge.invoke(v_flush.val, []) |> ignore
      ({
        v_index.val = v_i
        v_index.val
      })
      |> ignore
      let v_d : @bridge.V = @bridge.get(
        @bridge.get(v_strips, @bridge.text(v_i)),
        "depth",
      )
      for item_2934 in @bridge.entries(v_boxes.val) {
        let v_b : @bridge.V = item_2934
        let v_next : @bridge.V = @bridge.call(
          @bridge.get(v_b, "layers"),
          "get",
          [v_d],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_next))) {
          continue
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_d, @bridge.get(v_b, "first"))),
          ) {
          @bridge.call(v_atlas.val, "drawImage", [
            @bridge.get(v_target, "canvas"),
            @bridge.get(v_b, "l"),
            @bridge.get(v_b, "t"),
            @bridge.get(v_b, "width"),
            @bridge.get(v_b, "height"),
            @bridge.get(@bridge.get(v_b, "base"), "x"),
            @bridge.get(@bridge.get(v_b, "base"), "y"),
            @bridge.get(v_b, "width"),
            @bridge.get(v_b, "height"),
          ])
          |> ignore
        }
        @bridge.put(v_b, "active", v_next) |> ignore
      }
      @bridge.call(v_scratch.val, "setTransform", [
        v_ratio,
        @bridge.value(0),
        @bridge.value(0),
        v_ratio,
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    })
    v_width.val = @bridge.get(@bridge.get(v_target, "canvas"), "width")
    v_height.val = @bridge.get(@bridge.get(v_target, "canvas"), "height")
    v_boxes.val = @bridge.list([])
    for item_376 in @bridge.entries(v_rows) {
      let group_386 : @bridge.V = item_376
      let v_depth : @bridge.V = @bridge.get(group_386, "0")
      let v_items : @bridge.V = @bridge.get(group_386, "1")
      for item_409 in @bridge.entries(v_items) {
        let v_car : @bridge.V = item_409
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_car, "k"), @bridge.value("lamp")),
            ),
          ) {
          continue
        }
        let v_radius : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.get(v_frame, "z")) *
            @bridge.number(@bridge.value(18)),
          ),
          @bridge.value(4),
        )
        let v_box : @bridge.V = @bridge.object([
          (
            "l",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_car, "x")) -
                      @bridge.number(v_radius),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ]),
          ),
          (
            "t",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_car, "y")) -
                      @bridge.number(v_radius),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ]),
          ),
          (
            "r",
            @bridge.call(@bridge.global("Math"), "min", [
              v_width.val,
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(@bridge.add(@bridge.get(v_car, "x"), v_radius)) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ]),
          ),
          (
            "b",
            @bridge.call(@bridge.global("Math"), "min", [
              v_height.val,
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(@bridge.add(@bridge.get(v_car, "y"), v_radius)) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ]),
          ),
          (
            "depths",
            @bridge.construct(@bridge.global("Set"), [
              @bridge.list([v_depth, @bridge.get(v_car, "adjacent")]),
            ]),
          ),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_box, "l"),
                  @bridge.get(v_box, "r"),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_box, "t"),
                    @bridge.get(v_box, "b"),
                    ">=",
                  ),
                )
              },
            ),
          ) {
          continue
        }
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          while true {
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_boxes.val, "length"), "<"),
                ),
              ) {
              break
            }
            let v_other : @bridge.V = @bridge.get(
              v_boxes.val,
              @bridge.text(v_i),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_box, "r"),
                          @bridge.get(v_other, "l"),
                          "<=",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_box, "l"),
                            @bridge.get(v_other, "r"),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_box, "b"),
                          @bridge.get(v_other, "t"),
                          "<=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_box, "t"),
                        @bridge.get(v_other, "b"),
                        ">=",
                      ),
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
              continue
            }
            @bridge.put(
              v_box,
              "l",
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.get(v_box, "l"),
                @bridge.get(v_other, "l"),
              ]),
            )
            |> ignore
            @bridge.put(
              v_box,
              "r",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.get(v_box, "r"),
                @bridge.get(v_other, "r"),
              ]),
            )
            |> ignore
            @bridge.put(
              v_box,
              "t",
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.get(v_box, "t"),
                @bridge.get(v_other, "t"),
              ]),
            )
            |> ignore
            @bridge.put(
              v_box,
              "b",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.get(v_box, "b"),
                @bridge.get(v_other, "b"),
              ]),
            )
            |> ignore
            for item_1088 in @bridge.entries(@bridge.get(v_other, "depths")) {
              let v_d : @bridge.V = item_1088
              @bridge.call(@bridge.get(v_box, "depths"), "add", [v_d]) |> ignore
            }
            @bridge.call(v_boxes.val, "splice", [v_i, @bridge.value(1)])
            |> ignore
            ({
              v_i = @bridge.value(0)
              v_i
            })
            |> ignore
          }
        }
        @bridge.call(v_boxes.val, "push", [v_box]) |> ignore
      }
    }
    let v_cuts : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(v_strips, "map", [
        @bridge.value((v_s : @bridge.V) => @bridge.get(v_s, "depth")),
      ]),
    ])
    let v_atlas_width : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([@bridge.value(512)]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_boxes.val, "map", [
            @bridge.value((v_b : @bridge.V) => {
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "r")) -
                @bridge.number(@bridge.get(v_b, "l")),
              )
            }),
          ]),
        ]),
      ]),
    )
    v_x.val = @bridge.value(0)
    v_y.val = @bridge.value(0)
    let mut v_shelf : @bridge.V = @bridge.value(0)
    for item_1319 in @bridge.entries(v_boxes.val) {
      let v_box : @bridge.V = item_1319
      let v_depths : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.put(
        v_box,
        "width",
        @bridge.value(
          @bridge.number(@bridge.get(v_box, "r")) -
          @bridge.number(@bridge.get(v_box, "l")),
        ),
      )
      |> ignore
      @bridge.put(
        v_box,
        "height",
        @bridge.value(
          @bridge.number(@bridge.get(v_box, "b")) -
          @bridge.number(@bridge.get(v_box, "t")),
        ),
      )
      |> ignore
      @bridge.put(v_box, "layers", @bridge.construct(@bridge.global("Map"), []))
      |> ignore
      v_depths.val = @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_box, "depths"),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.call(v_cuts, "has", [v_d])
            }),
          ],
        ),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
          }),
        ],
      )
      @bridge.put(
        v_box,
        "first",
        @bridge.get(v_depths.val, @bridge.text(@bridge.value(0))),
      )
      |> ignore
      for
        item_1520 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.list([@bridge.null_value]),
              @bridge.call(@bridge.global("Array"), "from", [v_depths.val]),
            ]),
          ),
        ) {
        let v_depth : @bridge.V = item_1520
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.add(v_x.val, @bridge.get(v_box, "width")),
                v_atlas_width,
                ">",
              ),
            ),
          ) {
          ({
            v_y.val = @bridge.add(v_y.val, v_shelf)
            v_y.val
          })
          |> ignore
          ({
            v_shelf = @bridge.value(0)
            v_shelf
          })
          |> ignore
          ({
            v_x.val = @bridge.value(0)
            v_x.val
          })
          |> ignore
        }
        let v_slot : @bridge.V = @bridge.object([("x", v_x.val), ("y", v_y.val)])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_depth, @bridge.null_value)),
          ) {
          @bridge.put(v_box, "base", v_slot) |> ignore
        } else {
          @bridge.call(@bridge.get(v_box, "layers"), "set", [v_depth, v_slot])
          |> ignore
        }
        ({
          v_x.val = @bridge.add(v_x.val, @bridge.get(v_box, "width"))
          v_x.val
        })
        |> ignore
        ({
          v_shelf = @bridge.call(@bridge.global("Math"), "max", [
            v_shelf,
            @bridge.get(v_box, "height"),
          ])
          v_shelf
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_boxes.val, "length"))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_atlas_width) *
                    @bridge.number(@bridge.add(v_y.val, v_shelf)),
                  ),
                  @bridge.value(1800000),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(v_y.val, v_shelf),
                @bridge.value(4096),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    v_owner.val = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCanvasLifecycle",
    )
    v_atlas.val = @bridge.invoke(v_surface.val, [
      @bridge.value("trafficPatchAtlas"),
      v_atlas_width,
      @bridge.add(v_y.val, v_shelf),
    ])
    v_scratch.val = @bridge.invoke(v_surface.val, [
      @bridge.value("trafficScratch"),
      v_width.val,
      v_height.val,
    ])
    v_index.val = @bridge.value(-@bridge.number(@bridge.value(1)))
    return @bridge.object([
      (
        "depth",
        @bridge.value((v_d : @bridge.V) => {
          while @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.add(v_index.val, @bridge.value(1)),
                        @bridge.get(v_strips, "length"),
                        "<",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              v_strips,
                              @bridge.text(
                                @bridge.add(v_index.val, @bridge.value(1)),
                              ),
                            ),
                            "first",
                          ),
                          v_d,
                          "<=",
                        ),
                      )
                    },
                  ),
                ) {
            @bridge.invoke(v_advance.val, [
              @bridge.add(v_index.val, @bridge.value(1)),
            ])
            |> ignore
          }
          return v_scratch.val
        }),
      ),
      ("finish", v_flush.val),
      (
        "present",
        @bridge.value((v_current : @bridge.V, v_draw_cars : @bridge.V) => {
          let v_blit : Ref[@bridge.V] = Ref(@bridge.missing)
          v_blit.val = @bridge.value((v_b : @bridge.V, v_s : @bridge.V) => {
            @bridge.call(v_target, "drawImage", [
              @bridge.get(v_atlas.val, "canvas"),
              @bridge.get(v_s, "x"),
              @bridge.get(v_s, "y"),
              @bridge.get(v_b, "width"),
              @bridge.get(v_b, "height"),
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "l")) / @bridge.number(v_ratio),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "t")) / @bridge.number(v_ratio),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "width")) /
                @bridge.number(v_ratio),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "height")) /
                @bridge.number(v_ratio),
              ),
            ])
            |> ignore
            @bridge.missing
          })
          let v_groups : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
          for item_3418 in @bridge.entries(v_current) {
            let group_3428 : @bridge.V = item_3418
            let v_d : @bridge.V = @bridge.get(group_3428, "0")
            let v_items : @bridge.V = @bridge.get(group_3428, "1")
            for item_3449 in @bridge.entries(v_items) {
              let v_car : @bridge.V = item_3449
              let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_car, "k"),
                      @bridge.value("lamp"),
                    ),
                  ),
                ) {
                continue
              }
              let v_px : @bridge.V = @bridge.value(
                @bridge.number(@bridge.get(v_car, "x")) *
                @bridge.number(v_ratio),
              )
              let v_py : @bridge.V = @bridge.value(
                @bridge.number(@bridge.get(v_car, "y")) *
                @bridge.number(v_ratio),
              )
              let v_pad : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_frame, "z")) *
                      @bridge.number(@bridge.value(5)),
                    ),
                    @bridge.value(1),
                  ),
                ) *
                @bridge.number(v_ratio),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.add(v_px, v_pad),
                            @bridge.value(0),
                            "<=",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.add(v_py, v_pad),
                              @bridge.value(0),
                              "<=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.value(
                              @bridge.number(v_px) - @bridge.number(v_pad),
                            ),
                            v_width.val,
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.value(
                            @bridge.number(v_py) - @bridge.number(v_pad),
                          ),
                          v_height.val,
                          ">=",
                        ),
                      )
                    },
                  ),
                ) {
                continue
              }
              v_b.val = @bridge.call(v_boxes.val, "find", [
                @bridge.value((v_b : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.call(@bridge.get(v_b, "layers"), "has", [v_d]),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.call(@bridge.global("Math"), "max", [
                                  @bridge.value(0),
                                  @bridge.value(
                                    @bridge.number(v_px) - @bridge.number(v_pad),
                                  ),
                                ]),
                                @bridge.get(v_b, "l"),
                                ">=",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(@bridge.global("Math"), "min", [
                                v_width.val,
                                @bridge.add(v_px, v_pad),
                              ]),
                              @bridge.get(v_b, "r"),
                              "<=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "max", [
                              @bridge.value(0),
                              @bridge.value(
                                @bridge.number(v_py) - @bridge.number(v_pad),
                              ),
                            ]),
                            @bridge.get(v_b, "t"),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "min", [
                            v_height.val,
                            @bridge.add(v_py, v_pad),
                          ]),
                          @bridge.get(v_b, "b"),
                          "<=",
                        ),
                      )
                    },
                  )
                }),
              ])
              if @bridge.truth(@bridge.value(!@bridge.truth(v_b.val))) {
                return @bridge.value(false)
              }
              let v_layer : @bridge.V = @bridge.call(
                @bridge.get(v_b.val, "layers"),
                "get",
                [v_d],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_groups, "has", [v_layer])),
                  ),
                ) {
                @bridge.call(v_groups, "set", [v_layer, @bridge.list([])])
                |> ignore
              }
              @bridge.call(@bridge.call(v_groups, "get", [v_layer]), "push", [
                v_car,
              ])
              |> ignore
            }
          }
          for item_4116 in @bridge.entries(v_boxes.val) {
            let v_b : @bridge.V = item_4116
            @bridge.invoke(v_blit.val, [v_b, @bridge.get(v_b, "base")])
            |> ignore
            for item_4170 in @bridge.entries(@bridge.get(v_b, "layers")) {
              let group_4180 : @bridge.V = item_4170
              let v_d : @bridge.V = @bridge.get(group_4180, "0")
              let v_layer : @bridge.V = @bridge.get(group_4180, "1")
              let v_cars : @bridge.V = @bridge.call(v_groups, "get", [v_layer])
              if @bridge.truth(v_cars) {
                @bridge.invoke(v_draw_cars, [v_d, v_cars]) |> ignore
              }
              @bridge.invoke(v_blit.val, [v_b, v_layer]) |> ignore
            }
          }
          return @bridge.value(true)
        }),
      ),
    ])
  })
  @bridge.object([("makeTrafficPatches", v_make_traffic_patches.val)])
}
