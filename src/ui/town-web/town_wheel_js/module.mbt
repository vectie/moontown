///|
/// src/ui/landmark-studio/web/town-wheel.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_art : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_overview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fine : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cache : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_base : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frontier_art : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frontier_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tiles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_covered : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_can_use : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_place : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sheet : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_plate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fits : Ref[@bridge.V] = Ref(@bridge.missing)
  v_image.val = @bridge.value((v_name : @bridge.V) => {
    let v_img : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
    @bridge.put(v_img, "decoding", @bridge.value("async")) |> ignore
    @bridge.put(
      v_img,
      "src",
      @bridge.construct(@bridge.global("URL"), [
        @bridge.add(
          @bridge.add(
            if @bridge.truth(v_frontier_art.val) {
              @bridge.value("frontier-wheel-")
            } else {
              @bridge.value("wheel-")
            },
            v_name,
          ),
          @bridge.value(".webp"),
        ),
        v_art.val,
      ]),
    )
    |> ignore
    let v_entry : @bridge.V = @bridge.object([
      ("img", v_img),
      ("ready", @bridge.value(false)),
      (
        "age",
        {
          v_tick.val = @bridge.add(v_tick.val, @bridge.value(1))
          v_tick.val
        },
      ),
    ])
    @bridge.call(@bridge.call(v_img, "decode", []), "then", [
      @bridge.value(() => @bridge.put(v_entry, "ready", @bridge.value(true))),
      @bridge.value(() => @bridge.missing),
    ])
    |> ignore
    return v_entry
  })
  v_tiles.val = @bridge.value((
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_load : @bridge.V,
  ) => {
    let group_768 : @bridge.V = v_fine.val
    let v_left : @bridge.V = @bridge.get(group_768, "0")
    let v_top : @bridge.V = @bridge.get(group_768, "1")
    let v_step : @bridge.V = @bridge.get(group_768, "2")
    let v_x0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_c, "x")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_w) /
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(@bridge.get(v_c, "z")),
                        ),
                      ),
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_left),
            ),
          ) /
          @bridge.number(v_step),
        ),
      ]),
    ])
    let v_x1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(3),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.get(v_c, "x"),
                  @bridge.value(
                    @bridge.number(v_w) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(2)) *
                        @bridge.number(@bridge.get(v_c, "z")),
                      ),
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_left),
            ),
          ) /
          @bridge.number(v_step),
        ),
      ]),
    ])
    let v_y0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_c, "y")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_h) /
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(@bridge.get(v_c, "z")),
                        ),
                      ),
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_top),
            ),
          ) /
          @bridge.number(v_step),
        ),
      ]),
    ])
    let v_y1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(3),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.get(v_c, "y"),
                  @bridge.value(
                    @bridge.number(v_h) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(2)) *
                        @bridge.number(@bridge.get(v_c, "z")),
                      ),
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_top),
            ),
          ) /
          @bridge.number(v_step),
        ),
      ]),
    ])
    let v_found : @bridge.V = @bridge.list([])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_c, "z"), @bridge.value(0.15), "<"),
        ),
      ) {
      return v_found
    }
    {
      let mut v_y : @bridge.V = v_y0
      let mut first_1060 = true
      while true {
        if first_1060 {
          first_1060 = false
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
        if !@bridge.truth(@bridge.value(@bridge.compare(v_y, v_y1, "<="))) {
          break
        }
        let mut v_x : @bridge.V = v_x0
        let mut first_1083 = true
        while true {
          if first_1083 {
            first_1083 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_x, v_x1, "<="))) {
            break
          }
          let v_key : @bridge.V = @bridge.add(
            @bridge.add(v_x, @bridge.value("-")),
            v_y,
          )
          let mut v_e : @bridge.V = @bridge.call(v_cache.val, "get", [v_key])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(@bridge.value(!@bridge.truth(v_e)), () =>
                  v_load),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_cache.val, "size"),
                      @bridge.value(10),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            ({
              v_e = @bridge.invoke(v_image.val, [v_key])
              v_e
            })
            |> ignore
            @bridge.call(v_cache.val, "set", [v_key, v_e]) |> ignore
          }
          if @bridge.truth(v_e) {
            @bridge.put(
              v_e,
              "age",
              {
                v_tick.val = @bridge.add(v_tick.val, @bridge.value(1))
                v_tick.val
              },
            )
            |> ignore
            if @bridge.truth(@bridge.get(v_e, "ready")) {
              @bridge.call(v_found, "push", [
                @bridge.list([
                  @bridge.get(v_e, "img"),
                  @bridge.add(
                    v_left,
                    @bridge.value(@bridge.number(v_x) * @bridge.number(v_step)),
                  ),
                  @bridge.add(
                    v_top,
                    @bridge.value(@bridge.number(v_y) * @bridge.number(v_step)),
                  ),
                  v_step,
                  v_step,
                ]),
              ])
              |> ignore
            }
          }
        }
      }
    }
    if @bridge.truth(
        @bridge.and_then(v_load, () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_cache.val, "size"),
              @bridge.value(10),
              ">=",
            ),
          )
        }),
      ) {
      let v_in_view : @bridge.V = @bridge.value((v_k : @bridge.V) => {
        let group_1360 : @bridge.V = @bridge.call(
          @bridge.call(v_k, "split", [@bridge.value("-")]),
          "map",
          [@bridge.global("Number")],
        )
        let v_x : @bridge.V = @bridge.get(group_1360, "0")
        let v_y : @bridge.V = @bridge.get(group_1360, "1")
        return @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(@bridge.compare(v_x, v_x0, ">=")), () => {
              @bridge.value(@bridge.compare(v_x, v_x1, "<="))
            }),
            () => @bridge.value(@bridge.compare(v_y, v_y0, ">=")),
          ),
          () => @bridge.value(@bridge.compare(v_y, v_y1, "<=")),
        )
      })
      for
        item_1430 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_cache.val]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      "age",
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      "age",
                    ),
                  ),
                )
              }),
            ],
          ),
        ) {
        let group_1440 : @bridge.V = item_1430
        let v_k : @bridge.V = @bridge.get(group_1440, "0")
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.invoke(v_in_view, [v_k]))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_cache.val, "size"),
                    @bridge.value(9),
                    ">=",
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_cache.val, "delete", [v_k]) |> ignore
        }
      }
    }
    return v_found
  })
  v_covered.val = @bridge.value((
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.compare(@bridge.get(v_c, "z"), @bridge.value(0), ">"),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_c, "x")) -
                    @bridge.number(@bridge.value(1792)),
                  ),
                ]),
                @bridge.value(
                  @bridge.number(v_w) /
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(@bridge.get(v_c, "z")),
                    ),
                  ),
                ),
              ),
              @bridge.value(16384),
              "<=",
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.add(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_c, "y")) -
                  @bridge.number(@bridge.value(3200)),
                ),
              ]),
              @bridge.value(
                @bridge.number(v_h) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(@bridge.get(v_c, "z")),
                  ),
                ),
              ),
            ),
            @bridge.value(12288),
            "<=",
          ),
        )
      },
    )
  })
  v_can_use.val = @bridge.value((
    v_owner : @bridge.V,
    v_world : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
  ) => {
    let v_large : @bridge.V = if @bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
          "compact",
        ),
      ) {
      @bridge.value(
        @bridge.compare(
          @bridge.value(@bridge.number(v_w) * @bridge.number(v_h)),
          @bridge.value(2000000),
          ">=",
        ),
      )
    } else {
      @bridge.value(
        @bridge.compare(
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_owner, "canvas"), "width")) *
            @bridge.number(
              @bridge.get(@bridge.get(v_owner, "canvas"), "height"),
            ),
          ),
          @bridge.value(4000000),
          ">=",
        ),
      )
    }
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(v_large, () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__townPublicBaseline",
                      ),
                      "world",
                    ),
                    v_world,
                  ),
                )
              }),
              () => {
                @bridge.method_if(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townLandmarkPainter",
                  ),
                  "districtReady",
                  [],
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.global("document"), "documentElement"),
                      "dataset",
                    ),
                    "landmarkModels",
                  ),
                  @bridge.value("ready"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.method_if(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townLandmarkPainter",
                  ),
                  "wheelArtBlocked",
                  [],
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.invoke(v_frontier_view.val, [])),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.global("document"), "documentElement"),
                      "dataset",
                    ),
                    "frontierVersion",
                  ),
                  @bridge.value("exterior-city-v3"),
                ),
              )
            },
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "[?&](road-trial|shore-review|site-review|edit|seed|building-bearing|bake-tiles)=",
                ),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(@bridge.global("location"), "search")],
            ),
          ),
        )
      },
    )
  })
  // entire overview enlarged to 60,000 pixels stalls the shared GPU queue.
  v_stamp.val = @bridge.value((
    v_ctx : @bridge.V,
    v_img : @bridge.V,
    v_r : @bridge.V,
    v_box : @bridge.V,
    v_pw : @bridge.V,
    v_ph : @bridge.V,
  ) => {
    let group_2482 : @bridge.V = v_r
    let v_x : @bridge.V = @bridge.get(group_2482, "0")
    let v_y : @bridge.V = @bridge.get(group_2482, "1")
    let v_w : @bridge.V = @bridge.get(group_2482, "2")
    let v_h : @bridge.V = @bridge.get(group_2482, "3")
    let group_2494 : @bridge.V = v_box
    let v_a : @bridge.V = @bridge.get(group_2494, "0")
    let v_b : @bridge.V = @bridge.get(group_2494, "1")
    let v_c : @bridge.V = @bridge.get(group_2494, "2")
    let v_d : @bridge.V = @bridge.get(group_2494, "3")
    let v_x0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      v_x, v_a,
    ])
    let v_y0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      v_y, v_b,
    ])
    let v_x1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.add(v_x, v_w),
      @bridge.add(v_a, v_c),
    ])
    let v_y1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.add(v_y, v_h),
      @bridge.add(v_b, v_d),
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(@bridge.compare(v_x1, v_x0, "<=")), () => {
          @bridge.value(@bridge.compare(v_y1, v_y0, "<="))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_ctx, "drawImage", [
      v_img,
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_x0) - @bridge.number(v_x)),
            ) /
            @bridge.number(v_w),
          ),
        ) *
        @bridge.number(@bridge.get(v_img, "width")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y0) - @bridge.number(v_y)),
            ) /
            @bridge.number(v_h),
          ),
        ) *
        @bridge.number(@bridge.get(v_img, "height")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_x1) - @bridge.number(v_x0)),
            ) /
            @bridge.number(v_w),
          ),
        ) *
        @bridge.number(@bridge.get(v_img, "width")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y1) - @bridge.number(v_y0)),
            ) /
            @bridge.number(v_h),
          ),
        ) *
        @bridge.number(@bridge.get(v_img, "height")),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_x0) - @bridge.number(v_a)),
            ) /
            @bridge.number(v_c),
          ),
        ) *
        @bridge.number(v_pw),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y0) - @bridge.number(v_b)),
            ) /
            @bridge.number(v_d),
          ),
        ) *
        @bridge.number(v_ph),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_x1) - @bridge.number(v_x0)),
            ) /
            @bridge.number(v_c),
          ),
        ) *
        @bridge.number(v_pw),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y1) - @bridge.number(v_y0)),
            ) /
            @bridge.number(v_d),
          ),
        ) *
        @bridge.number(v_ph),
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_place.val = @bridge.value((
    v_node : @bridge.V,
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_box : @bridge.V,
  ) => {
    let group_2810 : @bridge.V = v_box
    let v_x : @bridge.V = @bridge.get(group_2810, "0")
    let v_y : @bridge.V = @bridge.get(group_2810, "1")
    let v_a : @bridge.V = @bridge.get(group_2810, "2")
    let v_b : @bridge.V = @bridge.get(group_2810, "3")
    @bridge.put(
      @bridge.get(v_node, "style"),
      "transform",
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.add(
                      @bridge.value("translate3d("),
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_x) -
                              @bridge.number(@bridge.get(v_c, "x")),
                            ),
                          ) *
                          @bridge.number(@bridge.get(v_c, "z")),
                        ),
                      ),
                    ),
                    @bridge.value("px,"),
                  ),
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_y) -
                          @bridge.number(@bridge.get(v_c, "y")),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_c, "z")),
                    ),
                  ),
                ),
                @bridge.value("px,0) scale("),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_a) * @bridge.number(@bridge.get(v_c, "z")),
                  ),
                ) /
                @bridge.number(@bridge.get(v_node, "width")),
              ),
            ),
            @bridge.value(","),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_b) * @bridge.number(@bridge.get(v_c, "z")),
              ),
            ) /
            @bridge.number(@bridge.get(v_node, "height")),
          ),
        ),
        @bridge.value(")"),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_prepare_plate.val = @bridge.value((
    v_owner : @bridge.V,
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
  ) => {
    let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_factor : @bridge.V = @bridge.value(6.75)
    let v_view : @bridge.V = {
      let object_3240 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_3240, v_c])
      |> ignore
      @bridge.put(
        object_3240,
        "z",
        @bridge.value(
          @bridge.number(@bridge.get(v_c, "z")) / @bridge.number(v_factor),
        ),
      )
      |> ignore
      object_3240
    }
    let v_imgs : @bridge.V = @bridge.invoke(v_tiles.val, [
      v_view,
      v_w,
      v_h,
      @bridge.value(true),
    ])
    let v_key : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.get(v_c, "x"),
        @bridge.get(v_c, "y"),
        @bridge.get(v_c, "z"),
        v_w,
        v_h,
        @bridge.get(v_imgs, "length"),
      ]),
      "join",
      [@bridge.value(",")],
    )
    let v_old : @bridge.V = @bridge.get(v_owner, "wheelPlate")
    if @bridge.truth(
        @bridge.value(@bridge.equal(@bridge.get(v_old, "key"), v_key)),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(v_old, () => {
              @bridge.call(v_imgs, "every", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_3630 : @bridge.V = arg_0
                  let v_img : @bridge.V = @bridge.get(group_3630, "0")
                  @bridge.call(@bridge.get(v_old, "images"), "has", [v_img])
                }),
              ])
            }),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_old, "zoom"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_c, "z")) -
                    @bridge.number(@bridge.value(1.0e-8)),
                  ),
                  ">=",
                ),
              )
            },
          ),
          () => {
            @bridge.invoke(v_fits.val, [
              {
                let object_3694 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3694, v_c,
                ])
                |> ignore
                @bridge.put(
                  object_3694,
                  "z",
                  @bridge.value(
                    @bridge.number(@bridge.get(v_c, "z")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                )
                |> ignore
                object_3694
              },
              v_w,
              v_h,
              @bridge.get(v_old, "box"),
            ])
          },
        ),
      ) {
      return @bridge.missing
    }
    v_el.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_owner, "wheelPlate"), "el"),
      () => @bridge.invoke(v_sheet.val, []),
    )
    let v_pw : @bridge.V = @bridge.value(1536)
    let v_ph : @bridge.V = @bridge.call(@bridge.global("Math"), "ceil", [
      @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_pw) * @bridge.number(v_h)),
        ) /
        @bridge.number(v_w),
      ),
    ])
    v_box.val = @bridge.list([
      @bridge.value(
        @bridge.number(@bridge.get(v_c, "x")) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_w) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) *
                @bridge.number(@bridge.get(v_view, "z")),
              ),
            ),
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_c, "y")) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_h) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) *
                @bridge.number(@bridge.get(v_view, "z")),
              ),
            ),
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(v_w) / @bridge.number(@bridge.get(v_view, "z")),
      ),
      @bridge.value(
        @bridge.number(v_h) / @bridge.number(@bridge.get(v_view, "z")),
      ),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.equal(@bridge.get(v_el.val, "width"), v_pw)),
          () => {
            @bridge.value(!@bridge.equal(@bridge.get(v_el.val, "height"), v_ph))
          },
        ),
      ) {
      @bridge.put(v_el.val, "width", v_pw) |> ignore
      @bridge.put(v_el.val, "height", v_ph) |> ignore
    }
    let v_ctx : @bridge.V = @bridge.call(v_el.val, "getContext", [
      @bridge.value("2d"),
      @bridge.object([("alpha", @bridge.value(false))]),
    ])
    @bridge.invoke(v_stamp.val, [
      v_ctx,
      @bridge.get(v_base.val, "img"),
      v_overview.val,
      v_box.val,
      v_pw,
      v_ph,
    ])
    |> ignore
    for item_4006 in @bridge.entries(v_imgs) {
      let group_4016 : @bridge.V = item_4006
      let v_im : @bridge.V = @bridge.get(group_4016, "0")
      let v_r : @bridge.V = @bridge.call(group_4016, "slice", [@bridge.value(1)])
      @bridge.invoke(v_stamp.val, [v_ctx, v_im, v_r, v_box.val, v_pw, v_ph])
      |> ignore
    }
    @bridge.put(
      v_owner,
      "wheelPlate",
      @bridge.object([
        ("el", v_el.val),
        ("box", v_box.val),
        ("key", v_key),
        ("zoom", @bridge.get(v_c, "z")),
        (
          "images",
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_imgs, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_4125 : @bridge.V = arg_0
                let v_img : @bridge.V = @bridge.get(group_4125, "0")
                return v_img
              }),
            ]),
          ]),
        ),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_mount.val = @bridge.value((
    v_owner : @bridge.V,
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
  ) => {
    let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pane : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    v_canvas.val = @bridge.get(v_owner, "canvas")
    @bridge.put(v_pane, "ariaHidden", @bridge.value("true")) |> ignore
    @bridge.put(
      @bridge.get(v_pane, "style"),
      "cssText",
      @bridge.value(
        "pointer-events:none;position:absolute;overflow:hidden;contain:strict;inset:0;",
      ),
    )
    |> ignore
    let v_scale : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(1),
      @bridge.call(@bridge.global("Math"), "sqrt", [
        @bridge.value(
          @bridge.number(@bridge.value(2073600)) /
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_canvas.val, "width")) *
              @bridge.number(@bridge.get(v_canvas.val, "height")),
            ),
          ),
        ),
      ]),
    ])
    let v_img : @bridge.V = @bridge.invoke(v_sheet.val, [])
    @bridge.put(
      v_img,
      "width",
      @bridge.call(@bridge.global("Math"), "round", [
        @bridge.value(
          @bridge.number(@bridge.get(v_canvas.val, "width")) *
          @bridge.number(v_scale),
        ),
      ]),
    )
    |> ignore
    @bridge.put(
      v_img,
      "height",
      @bridge.call(@bridge.global("Math"), "round", [
        @bridge.value(
          @bridge.number(@bridge.get(v_canvas.val, "height")) *
          @bridge.number(v_scale),
        ),
      ]),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_img, "getContext", [
        @bridge.value("2d"),
        @bridge.object([("alpha", @bridge.value(false))]),
      ]),
      "drawImage",
      [
        v_canvas.val,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_img, "width"),
        @bridge.get(v_img, "height"),
      ],
    )
    |> ignore
    @bridge.call(v_pane, "append", [
      @bridge.get(@bridge.get(v_owner, "wheelPlate"), "el"),
      v_img,
    ])
    |> ignore
    @bridge.call(v_canvas.val, "after", [v_pane]) |> ignore
    return @bridge.object([
      ("pane", v_pane),
      ("img", v_img),
      (
        "near",
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.get(v_c, "x")) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(@bridge.get(v_c, "z")),
                  ),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.get(v_c, "y")) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(@bridge.get(v_c, "z")),
                  ),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_w) / @bridge.number(@bridge.get(v_c, "z")),
          ),
          @bridge.value(
            @bridge.number(v_h) / @bridge.number(@bridge.get(v_c, "z")),
          ),
        ]),
      ),
    ])
  })
  v_fits.val = @bridge.value((
    v_c : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_r : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(@bridge.get(v_c, "x")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_w) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(2)) *
                        @bridge.number(@bridge.get(v_c, "z")),
                      ),
                    ),
                  ),
                ),
              ),
              @bridge.get(v_r, @bridge.text(@bridge.value(0))),
              ">=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(@bridge.get(v_c, "y")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_h) /
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(@bridge.get(v_c, "z")),
                        ),
                      ),
                    ),
                  ),
                ),
                @bridge.get(v_r, @bridge.text(@bridge.value(1))),
                ">=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.add(
                @bridge.get(v_c, "x"),
                @bridge.value(
                  @bridge.number(v_w) /
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(@bridge.get(v_c, "z")),
                    ),
                  ),
                ),
              ),
              @bridge.add(
                @bridge.get(v_r, @bridge.text(@bridge.value(0))),
                @bridge.get(v_r, @bridge.text(@bridge.value(2))),
              ),
              "<=",
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.add(
              @bridge.get(v_c, "y"),
              @bridge.value(
                @bridge.number(v_h) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(@bridge.get(v_c, "z")),
                  ),
                ),
              ),
            ),
            @bridge.add(
              @bridge.get(v_r, @bridge.text(@bridge.value(1))),
              @bridge.get(v_r, @bridge.text(@bridge.value(3))),
            ),
            "<=",
          ),
        )
      },
    )
  })
  v_art.val = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./town-projections/"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  v_overview.val = @bridge.list([
    @bridge.value(-@bridge.number(@bridge.value(14592))),
    @bridge.value(-@bridge.number(@bridge.value(9088))),
    @bridge.value(32768),
    @bridge.value(24576),
  ])
  v_fine.val = @bridge.list([
    @bridge.value(-@bridge.number(@bridge.value(6400))),
    @bridge.value(-@bridge.number(@bridge.value(4992))),
    @bridge.value(4096),
  ])
  let v_copy : @bridge.V = @bridge.value((v_c : @bridge.V) => {
    @bridge.object([
      ("x", @bridge.get(v_c, "x")),
      ("y", @bridge.get(v_c, "y")),
      ("z", @bridge.get(v_c, "z")),
    ])
  })
  v_cache.val = @bridge.construct(@bridge.global("Map"), [])
  v_base.val = @bridge.missing
  v_tick.val = @bridge.value(0)
  v_frontier_art.val = @bridge.value(false)
  v_frontier_view.val = @bridge.value(() => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("[?&]frontier=1(?:&|$)"),
        @bridge.value(""),
      ]),
      "test",
      [@bridge.get(@bridge.global("location"), "search")],
    )
  })
  v_sheet.val = @bridge.value(() => {
    let v_el : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    @bridge.put(
      @bridge.get(v_el, "style"),
      "cssText",
      @bridge.value(
        "position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;max-width:none;max-height:none;pointer-events:none",
      ),
    )
    |> ignore
    return v_el
  })
  let v_wheel : @bridge.V = {
    let object_5038 = @bridge.object([])
    @bridge.put(
      object_5038,
      "defer",
      @bridge.value((v_world : @bridge.V, v_night : @bridge.V) => {
        let v_o : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        let v_c : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_o, () => {
                @bridge.alternative(@bridge.get(v_o, "wheelMotion"), () => {
                  @bridge.get(v_o, "panArt")
                })
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    v_frontier_art.val,
                    @bridge.invoke(v_frontier_view.val, []),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "release", [v_o]) |> ignore
          return @bridge.value(false)
        }
        if @bridge.truth(@bridge.get(v_o, "panArt")) {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(@bridge.get(v_o, "cameraDragging"), () => {
                        @bridge.value(!@bridge.truth(v_night))
                      }),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_world, @bridge.get(v_o, "wheelWorld")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(@bridge.get(v_o, "canvas"), "clientWidth"),
                          @bridge.get(v_o, "wheelWidth"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_o, "canvas"), "clientHeight"),
                        @bridge.get(v_o, "wheelHeight"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.method_if(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "__townLandmarkPainter",
                        ),
                        "wheelArtBlocked",
                        [],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(true)
          }
          @bridge.call(object_5038, "endPan", [v_o]) |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_o, "wheelMotion"))),
          ) {
          return @bridge.value(false)
        }
        let group_5568 : @bridge.V = @bridge.get(v_o, "wheelMotion")
        let v_to : @bridge.V = @bridge.get(group_5568, "to")
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.and_then(
                              @bridge.value(!@bridge.truth(v_night)),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_o, "wheelWorld"),
                                    v_world,
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.get(
                                @bridge.get(v_o, "canvas"),
                                "isConnected",
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(
                                  @bridge.get(v_o, "canvas"),
                                  "clientWidth",
                                ),
                                @bridge.get(v_o, "wheelWidth"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_o, "canvas"),
                                "clientHeight",
                              ),
                              @bridge.get(v_o, "wheelHeight"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_c, "z"),
                            @bridge.get(v_to, "z"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_c, "x"),
                          @bridge.get(v_to, "x"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_c, "y"),
                        @bridge.get(v_to, "y"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_c, "streetTransition")),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.method_if(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__townLandmarkPainter",
                      ),
                      "wheelArtBlocked",
                      [],
                    ),
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(true)
        }
        @bridge.call(object_5038, "cancel", [v_o]) |> ignore
        return @bridge.value(false)
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "prepare",
      @bridge.value((
        v_owner : @bridge.V,
        v_world : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        @bridge.put(v_owner, "zoomPresented", @bridge.value(false)) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_frontier_art.val,
                @bridge.invoke(v_frontier_view.val, []),
              ),
            ),
          ) {
          @bridge.call(object_5038, "release", [v_owner]) |> ignore
          ({
            v_frontier_art.val = @bridge.invoke(v_frontier_view.val, [])
            v_frontier_art.val
          })
          |> ignore
        }
        let v_c : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        @bridge.put(v_owner, "presentedZoom", @bridge.get(v_c, "z")) |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_c, "livingRoom"))),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_can_use.val, [v_owner, v_world, v_w, v_h]),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          @bridge.put(v_owner, "wheelWorld", @bridge.null_value) |> ignore
          return @bridge.value(false)
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_owner, "wheelWorld"), v_world),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_owner, "wheelWidth"), v_w),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_owner, "wheelHeight"), v_h),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          @bridge.put(v_owner, "wheelWorld", v_world) |> ignore
          @bridge.put(v_owner, "wheelWidth", v_w) |> ignore
          @bridge.put(v_owner, "wheelHeight", v_h) |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_base.val))) {
          ({
            v_base.val = @bridge.invoke(v_image.val, [@bridge.value("overview")])
            v_base.val
          })
          |> ignore
        }
        let v_s : @bridge.V = @bridge.get(v_owner, "wheelMotion")
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_s)), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_owner, "wheelFrame")))
            }),
          ) {
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_base.val, "ready"), () => {
                @bridge.invoke(v_covered.val, [v_c, v_w, v_h])
              }),
            ) {
            @bridge.invoke(v_prepare_plate.val, [v_owner, v_c, v_w, v_h])
            |> ignore
          }
          return @bridge.value(false)
        }
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "startPan",
      @bridge.value((v_owner : @bridge.V, v_c : @bridge.V) => {
        let v_w : @bridge.V = @bridge.get(v_owner, "wheelWidth")
        let v_h : @bridge.V = @bridge.get(v_owner, "wheelHeight")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_owner, "wheelWorld")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_owner, "wheelPlate")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_covered.val, [v_c, v_w, v_h]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_fits.val, [
                      v_c,
                      v_w,
                      v_h,
                      @bridge.get(@bridge.get(v_owner, "wheelPlate"), "box"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
        @bridge.put(
          v_owner,
          "panArt",
          {
            let object_6884 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6884,
              @bridge.invoke(v_mount.val, [v_owner, v_c, v_w, v_h]),
            ])
            |> ignore
            @bridge.put(object_6884, "origin", @bridge.invoke(v_copy, [v_c]))
            |> ignore
            object_6884
          },
        )
        |> ignore
        let v_signs : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".street-destinations")],
        )
        if @bridge.truth(
            @bridge.method_if(v_signs, "querySelector", [
              @bridge.value("[data-anchored=\"true\"]"),
            ]),
          ) {
          @bridge.put(@bridge.get(v_owner, "panArt"), "signs", v_signs)
          |> ignore
        }
        @bridge.call(object_5038, "pan", [v_owner, v_c]) |> ignore
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "pan",
      @bridge.value((v_owner : @bridge.V, v_c : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_owner, "panArt"))),
          ) {
          return @bridge.value(false)
        }
        let v_w : @bridge.V = @bridge.get(v_owner, "wheelWidth")
        let v_h : @bridge.V = @bridge.get(v_owner, "wheelHeight")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_fits.val, [
                    v_c,
                    v_w,
                    v_h,
                    @bridge.get(@bridge.get(v_owner, "wheelPlate"), "box"),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_covered.val, [v_c, v_w, v_h])),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
          return @bridge.value(false)
        }
        @bridge.invoke(v_place.val, [
          @bridge.get(@bridge.get(v_owner, "wheelPlate"), "el"),
          v_c,
          v_w,
          v_h,
          @bridge.get(@bridge.get(v_owner, "wheelPlate"), "box"),
        ])
        |> ignore
        @bridge.invoke(v_place.val, [
          @bridge.get(@bridge.get(v_owner, "panArt"), "img"),
          v_c,
          v_w,
          v_h,
          @bridge.get(@bridge.get(v_owner, "panArt"), "near"),
        ])
        |> ignore
        let group_7420 : @bridge.V = @bridge.get(v_owner, "panArt")
        let v_signs : @bridge.V = @bridge.get(group_7420, "signs")
        let v_origin : @bridge.V = @bridge.get(group_7420, "origin")
        if @bridge.truth(v_signs) {
          let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          v_x.val = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_origin, "x")) -
                @bridge.number(@bridge.get(v_c, "x")),
              ),
            ) *
            @bridge.number(@bridge.get(v_c, "z")),
          )
          v_y.val = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_origin, "y")) -
                  @bridge.number(@bridge.get(v_c, "y")),
                ),
              ) *
              @bridge.number(@bridge.get(v_c, "z")),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_owner, "canvas"),
                      "townProjection",
                    ),
                    "shear",
                  ),
                  () => @bridge.value(0),
                ),
              ) *
              @bridge.number(v_x.val),
            ),
          )
          @bridge.put(
            @bridge.get(v_signs, "style"),
            "transform",
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(@bridge.value("translate("), v_x.val),
                  @bridge.value("px,"),
                ),
                v_y.val,
              ),
              @bridge.value("px)"),
            ),
          )
          |> ignore
        }
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
          "projectPins",
          [
            @bridge.object([
              ("cx", @bridge.get(v_c, "x")),
              ("cy", @bridge.get(v_c, "y")),
              ("z", @bridge.get(v_c, "z")),
              ("w", v_w),
              ("h", v_h),
            ]),
          ],
        )
        |> ignore
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "endPan",
      @bridge.value((v_owner : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_owner, "panArt")) {
          if @bridge.truth(@bridge.get(@bridge.get(v_owner, "panArt"), "signs")) {
            @bridge.put(
              @bridge.get(
                @bridge.get(@bridge.get(v_owner, "panArt"), "signs"),
                "style",
              ),
              "transform",
              @bridge.value(""),
            )
            |> ignore
          }
          @bridge.call(
            @bridge.get(@bridge.get(v_owner, "panArt"), "pane"),
            "remove",
            [],
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_owner, "panArt"), "img"),
            "width",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(v_owner, "panArt", @bridge.null_value) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "begin",
      @bridge.value((v_owner : @bridge.V, v_c : @bridge.V, v_to : @bridge.V) => {
        let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_w : @bridge.V = @bridge.get(v_owner, "wheelWidth")
        let v_h : @bridge.V = @bridge.get(v_owner, "wheelHeight")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_owner, "wheelWorld")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_base.val, "ready")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_covered.val, [v_c, v_w, v_h]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_covered.val, [v_to, v_w, v_h]),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_owner, "wheelPlate"))),
          ) {
          @bridge.invoke(v_prepare_plate.val, [v_owner, v_c, v_w, v_h])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_fits.val, [
                  v_to,
                  v_w,
                  v_h,
                  @bridge.get(@bridge.get(v_owner, "wheelPlate"), "box"),
                ]),
              ),
            ),
          ) {
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_frontier_art.val))) {
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
            "warmGround",
            [
              @bridge.get(v_to, "x"),
              @bridge.get(v_to, "y"),
              @bridge.get(v_to, "z"),
              v_w,
              v_h,
            ],
          )
          |> ignore
        }
        v_now.val = @bridge.call(@bridge.global("performance"), "now", [])
        let mut v_s : @bridge.V = @bridge.get(v_owner, "wheelMotion")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_s))) {
          ({
            v_s = @bridge.put(
              v_owner,
              "wheelMotion",
              {
                let object_8525 = @bridge.object([])
                @bridge.put(
                  object_8525,
                  "origin",
                  @bridge.invoke(v_copy, [v_c]),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_8525,
                  @bridge.invoke(v_mount.val, [v_owner, v_c, v_w, v_h]),
                ])
                |> ignore
                @bridge.put(object_8525, "last", @bridge.invoke(v_copy, [v_c]))
                |> ignore
                object_8525
              },
            )
            v_s
          })
          |> ignore
        }
        @bridge.call(@bridge.global("Object"), "assign", [
          v_s,
          @bridge.object([
            ("from", @bridge.invoke(v_copy, [@bridge.get(v_s, "last")])),
            ("to", @bridge.invoke(v_copy, [v_to])),
            ("start", v_now.val),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "enter",
      @bridge.value((
        v_owner : @bridge.V,
        v_c : @bridge.V,
        v_now : @bridge.V,
        v_reason : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_s : @bridge.V = @bridge.get(v_owner, "wheelMotion")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_s))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.equal(
                              v_reason,
                              @bridge.value("interaction"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                v_reason,
                                @bridge.value("animation"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              v_reason,
                              @bridge.value("region-ground"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            v_reason,
                            @bridge.value("road-overlay"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_s, "to"), "z"),
                          @bridge.get(v_c, "z"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_s, "to"), "x"),
                        @bridge.get(v_c, "x"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_s, "to"), "y"),
                      @bridge.get(v_c, "y"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_now) -
                      @bridge.number(@bridge.get(v_s, "start")),
                    ),
                    @bridge.value(295),
                    ">=",
                  ),
                )
              },
            ),
          ) {
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          @bridge.put(v_c, "zoomUntil", @bridge.value(0)) |> ignore
          @bridge.put(v_owner, "zoomPreview", @bridge.value(false)) |> ignore
          return @bridge.missing
        }
        let v_saved : @bridge.V = @bridge.invoke(v_copy, [v_c])
        let v_t : @bridge.V = if @bridge.truth(
            @bridge.get(
              @bridge.call(@bridge.global("globalThis"), "matchMedia", [
                @bridge.value("(prefers-reduced-motion: reduce)"),
              ]),
              "matches",
            ),
          ) {
          @bridge.value(1)
        } else {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_now) -
                  @bridge.number(@bridge.get(v_s, "start")),
                ),
              ) /
              @bridge.number(@bridge.value(265)),
            ),
          ])
        }
        let v_b : @bridge.V = @bridge.value(
          @bridge.number(v_t) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) - @bridge.number(v_t),
            ),
          ),
        )
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(1)) - @bridge.number(v_b),
        )
        v_z.val = @bridge.add(
          @bridge.value(
            @bridge.number(v_a) *
            @bridge.number(@bridge.get(@bridge.get(v_s, "from"), "z")),
          ),
          @bridge.value(
            @bridge.number(v_b) *
            @bridge.number(@bridge.get(@bridge.get(v_s, "to"), "z")),
          ),
        )
        @bridge.call(@bridge.global("Object"), "assign", [
          v_c,
          @bridge.object([
            ("z", v_z.val),
            (
              "x",
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_a) *
                          @bridge.number(
                            @bridge.get(@bridge.get(v_s, "from"), "x"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.get(@bridge.get(v_s, "from"), "z")),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_b) *
                          @bridge.number(
                            @bridge.get(@bridge.get(v_s, "to"), "x"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.get(@bridge.get(v_s, "to"), "z")),
                    ),
                  ),
                ) /
                @bridge.number(v_z.val),
              ),
            ),
            (
              "y",
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_a) *
                          @bridge.number(
                            @bridge.get(@bridge.get(v_s, "from"), "y"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.get(@bridge.get(v_s, "from"), "z")),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_b) *
                          @bridge.number(
                            @bridge.get(@bridge.get(v_s, "to"), "y"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.get(@bridge.get(v_s, "to"), "z")),
                    ),
                  ),
                ) /
                @bridge.number(v_z.val),
              ),
            ),
          ]),
        ])
        |> ignore
        @bridge.put(v_s, "last", @bridge.invoke(v_copy, [v_c])) |> ignore
        @bridge.put(v_owner, "wheelFrame", @bridge.value(true)) |> ignore
        return v_saved
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "paint",
      @bridge.value((
        _v_ctx : @bridge.V,
        v_world : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_night : @bridge.V,
      ) => {
        let v_owner : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        if @bridge.truth(@bridge.and_then(v_owner, () => v_night)) {
          @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
          @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
          @bridge.put(v_owner, "wheelWorld", @bridge.null_value) |> ignore
          @bridge.put(v_owner, "zoomPresented", @bridge.value(false)) |> ignore
          return @bridge.value(false)
        }
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_owner)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(object_5038, "prepare", [
                    v_owner, v_world, v_w, v_h,
                  ]),
                ),
              )
            }),
          ) {
          return @bridge.value(false)
        }
        let v_c : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        let v_s : @bridge.V = @bridge.get(v_owner, "wheelMotion")
        @bridge.invoke(v_place.val, [
          @bridge.get(@bridge.get(v_owner, "wheelPlate"), "el"),
          v_c,
          v_w,
          v_h,
          @bridge.get(@bridge.get(v_owner, "wheelPlate"), "box"),
        ])
        |> ignore
        @bridge.invoke(v_place.val, [
          @bridge.get(v_s, "img"),
          v_c,
          v_w,
          v_h,
          @bridge.get(v_s, "near"),
        ])
        |> ignore
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
          "projectPins",
          [
            @bridge.object([
              ("cx", @bridge.get(v_c, "x")),
              ("cy", @bridge.get(v_c, "y")),
              ("z", @bridge.get(v_c, "z")),
              ("w", v_w),
              ("h", v_h),
            ]),
          ],
        )
        |> ignore
        @bridge.put(v_owner, "zoomPresented", @bridge.value(true)) |> ignore
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "cancel",
      @bridge.value((v_owner : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_owner, "wheelMotion")) {
          @bridge.call(
            @bridge.get(@bridge.get(v_owner, "wheelMotion"), "pane"),
            "remove",
            [],
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_owner, "wheelMotion"), "img"),
            "width",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_owner, "wheelMotion"), "img"),
            "height",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(v_owner, "wheelMotion", @bridge.null_value) |> ignore
        }
        @bridge.put(v_owner, "wheelFrame", @bridge.value(false)) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      object_5038,
      "release",
      @bridge.value((v_owner : @bridge.V) => {
        @bridge.call(object_5038, "endPan", [v_owner]) |> ignore
        @bridge.call(object_5038, "cancel", [v_owner]) |> ignore
        @bridge.put(v_owner, "wheelWorld", @bridge.null_value) |> ignore
        if @bridge.truth(@bridge.get(v_owner, "wheelPlate")) {
          @bridge.put(
            @bridge.get(@bridge.get(v_owner, "wheelPlate"), "el"),
            "width",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(v_owner, "wheelPlate", @bridge.null_value) |> ignore
        }
        ({
          v_base.val = @bridge.null_value
          v_base.val
        })
        |> ignore
        @bridge.call(v_cache.val, "clear", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    object_5038
  }
  @bridge.put(@bridge.global("globalThis"), "__townWheel", v_wheel) |> ignore
  @bridge.object([])
}
