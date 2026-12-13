///|
/// scripts/check-town-traffic-cache-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_base : @bridge.V) => {
    @bridge.promise(() => {
      let v_traffic : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_f : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_world : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clock : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_replay : Ref[@bridge.V] = Ref(@bridge.missing)
      v_canvas.val = @bridge.value(() => {
        let v_c : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(v_c, "width", @bridge.get(v_f.val, "w")) |> ignore
        @bridge.put(v_c, "height", @bridge.get(v_f.val, "h")) |> ignore
        return @bridge.call(v_c, "getContext", [
          @bridge.value("2d"),
          @bridge.object([("willReadFrequently", @bridge.value(true))]),
        ])
      })
      v_render.val = @bridge.value((v_ctx : @bridge.V, v_cached : @bridge.V) => {
        @bridge.put(v_ctx, "fillStyle", @bridge.value("#aacb76")) |> ignore
        @bridge.call(v_ctx, "fillRect", [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.get(v_f.val, "w"),
          @bridge.get(v_f.val, "h"),
        ])
        |> ignore
        if @bridge.truth(v_cached) {
          @bridge.call(@bridge.get(v_traffic.val, "layers"), "begin", [
            v_ctx,
            v_world.val,
            @bridge.get(v_f.val, "w"),
            @bridge.get(v_f.val, "h"),
            @bridge.value(
              @bridge.number(v_clock.val) / @bridge.number(@bridge.value(1000)),
            ),
            @bridge.value(false),
            @bridge.value(12),
          ])
          |> ignore
        } else {
          @bridge.call(v_traffic.val, "prepare", [
            v_f.val,
            @bridge.value(
              @bridge.number(v_clock.val) / @bridge.number(@bridge.value(1000)),
            ),
            @bridge.value(false),
            @bridge.value(12),
          ])
          |> ignore
        }
        {
          let mut v_d : @bridge.V = @bridge.value(0)
          let mut first_887 = true
          while true {
            if first_887 {
              first_887 = false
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
                @bridge.value(@bridge.compare(v_d, @bridge.value(431), "<=")),
              ) {
              break
            }
            let v_g : @bridge.V = if @bridge.truth(v_cached) {
              @bridge.call(@bridge.get(v_traffic.val, "layers"), "depth", [
                v_ctx, v_d,
              ])
            } else {
              v_ctx
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_d, @bridge.value(0))),
              ) {
              @bridge.call(v_traffic.val, "draw", [
                v_g,
                @bridge.value(-@bridge.number(@bridge.value(1))),
                v_f.val,
              ])
              |> ignore
            }
            @bridge.call(v_traffic.val, "draw", [v_g, v_d, v_f.val]) |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_d, @bridge.value(300))),
              ) {
              @bridge.put(v_g, "fillStyle", @bridge.value("rgba(34,52,31,.4)"))
              |> ignore
              @bridge.call(v_g, "fillRect", [
                @bridge.value(138),
                @bridge.value(91),
                @bridge.value(16),
                @bridge.value(16),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_d, @bridge.value(301))),
              ) {
              @bridge.put(v_g, "fillStyle", @bridge.value("#346c42")) |> ignore
              @bridge.call(v_g, "fillRect", [
                @bridge.value(90),
                @bridge.value(58),
                @bridge.value(19),
                @bridge.value(15),
              ])
              |> ignore
            }
          }
        }
        if @bridge.truth(v_cached) {
          @bridge.call(@bridge.get(v_traffic.val, "layers"), "finish", [v_ctx])
          |> ignore
        }
        @bridge.missing
      })
      v_traffic.val = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("landmark-studio/town-traffic.js"),
            v_base,
          ]),
        ]),
      )
      @bridge.resolve(@bridge.checked_call(v_traffic.val, "loadTraffic", []))
      |> ignore
      v_f.val = @bridge.object([
        ("cx", @bridge.value(0)),
        ("cy", @bridge.value(3200)),
        ("z", @bridge.value(0.35)),
        ("w", @bridge.value(180)),
        ("h", @bridge.value(140)),
      ])
      v_world.val = @bridge.object([])
      let v_owner : @bridge.V = @bridge.object([
        ("paintReason", @bridge.value("animation")),
      ])
      @bridge.checked_call(@bridge.global("Object"), "assign", [
        @bridge.global("window"),
        @bridge.object([
          ("__townDisplay", @bridge.object([("compact", @bridge.value(true))])),
          (
            "__townLandmarkPainter",
            @bridge.object([("ready", @bridge.value(true))]),
          ),
          ("__moontownGoldenValleyCanvasLifecycle", v_owner),
          (
            "__moontownGoldenValleyCamera",
            @bridge.object([
              ("x", @bridge.get(v_f.val, "cx")),
              ("y", @bridge.get(v_f.val, "cy")),
              ("z", @bridge.get(v_f.val, "z")),
            ]),
          ),
        ]),
      ])
      |> ignore
      v_clock.val = @bridge.value(2800)
      @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
        @bridge.global("performance"),
        @bridge.value("now"),
        @bridge.object([("value", @bridge.value(() => v_clock.val))]),
      ])
      |> ignore
      let v_a : @bridge.V = @bridge.checked_invoke(v_canvas.val, [])
      let v_b : @bridge.V = @bridge.checked_invoke(v_canvas.val, [])
      let v_pixels : @bridge.V = @bridge.value((v_ctx : @bridge.V) => {
        @bridge.get(
          @bridge.call(v_ctx, "getImageData", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_f.val, "w"),
            @bridge.get(v_f.val, "h"),
          ]),
          "data",
        )
      })
      let v_diff : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.call(v_a, "reduce", [
          @bridge.value((v_n : @bridge.V, v_v : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(@bridge.global("Math"), "max", [
              v_n,
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(v_v) -
                  @bridge.number(@bridge.get(v_b, @bridge.text(v_i))),
                ),
              ]),
            ])
          }),
          @bridge.value(0),
        ])
      })
      @bridge.checked_invoke(v_render.val, [v_a, @bridge.value(true)]) |> ignore
      @bridge.checked_invoke(v_render.val, [v_b, @bridge.value(false)])
      |> ignore
      let v_before : @bridge.V = @bridge.checked_invoke(v_pixels, [v_a])
      let v_initial : @bridge.V = @bridge.checked_invoke(v_diff, [
        v_before,
        @bridge.checked_invoke(v_pixels, [v_b]),
      ])
      ({
        v_clock.val = @bridge.add(v_clock.val, @bridge.value(237))
        v_clock.val
      })
      |> ignore
      @bridge.put(v_a, "fillStyle", @bridge.value("#aacb76")) |> ignore
      @bridge.checked_call(v_a, "fillRect", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_f.val, "w"),
        @bridge.get(v_f.val, "h"),
      ])
      |> ignore
      v_replay.val = @bridge.checked_call(
        @bridge.get(v_traffic.val, "layers"),
        "replay",
        [
          v_a,
          v_world.val,
          @bridge.get(v_f.val, "w"),
          @bridge.get(v_f.val, "h"),
          @bridge.value(12),
        ],
      )
      @bridge.checked_invoke(v_render.val, [v_b, @bridge.value(false)])
      |> ignore
      let v_after : @bridge.V = @bridge.checked_invoke(v_pixels, [v_a])
      let v_moving : @bridge.V = @bridge.checked_invoke(v_diff, [
        v_before, v_after,
      ])
      let v_ref : @bridge.V = @bridge.checked_invoke(v_pixels, [v_b])
      let v_error : @bridge.V = @bridge.checked_invoke(v_diff, [v_after, v_ref])
      let v_edge_pixels : @bridge.V = @bridge.checked_call(v_after, "reduce", [
        @bridge.value((v_n : @bridge.V, _v_v : @bridge.V, v_i : @bridge.V) => {
          @bridge.add(
            v_n,
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
                    ),
                    @bridge.value(0),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.invoke(v_diff, [
                        @bridge.call(v_after, "subarray", [
                          v_i,
                          @bridge.add(v_i, @bridge.value(4)),
                        ]),
                        @bridge.call(v_ref, "subarray", [
                          v_i,
                          @bridge.add(v_i, @bridge.value(4)),
                        ]),
                      ]),
                      @bridge.value(2),
                      ">",
                    ),
                  )
                },
              ),
            ]),
          )
        }),
        @bridge.value(0),
      ])
      let v_covered : @bridge.V = @bridge.checked_call(
        @bridge.global("Array"),
        "from",
        [
          @bridge.checked_call(v_after, "slice", [
            @bridge.value(
              @bridge.number(@bridge.value(4)) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(65)) *
                    @bridge.number(@bridge.get(v_f.val, "w")),
                  ),
                  @bridge.value(97),
                ),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(4)) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.value(65)) *
                      @bridge.number(@bridge.get(v_f.val, "w")),
                    ),
                    @bridge.value(97),
                  ),
                ),
              ),
              @bridge.value(4),
            ),
          ]),
        ],
      )
      @bridge.put(
        @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
        "x",
        @bridge.add(
          @bridge.get(
            @bridge.get(
              @bridge.global("window"),
              "__moontownGoldenValleyCamera",
            ),
            "x",
          ),
          @bridge.value(1),
        ),
      )
      |> ignore
      let v_stale : @bridge.V = @bridge.checked_call(
        @bridge.get(v_traffic.val, "layers"),
        "replay",
        [
          v_a,
          v_world.val,
          @bridge.get(v_f.val, "w"),
          @bridge.get(v_f.val, "h"),
          @bridge.value(12),
        ],
      )
      return @bridge.object([
        ("initial", v_initial),
        ("replay", v_replay.val),
        ("moving", v_moving),
        ("error", v_error),
        ("edgePixels", v_edge_pixels),
        ("covered", v_covered),
        ("stale", v_stale),
        ("independent", @bridge.get(v_owner, "vehicleOnlyFrames")),
      ])
    })
  })
  let v_probe1 : @bridge.V = @bridge.value((v_base : @bridge.V) => {
    @bridge.promise(() => {
      let group_2109 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("landmark-studio/traffic-patches.js"),
            v_base,
          ]),
        ]),
      )
      let v_make_traffic_patches : @bridge.V = @bridge.get(
        group_2109, "makeTrafficPatches",
      )
      let v_w : @bridge.V = @bridge.value(150)
      let v_h : @bridge.V = @bridge.value(90)
      let v_frame : @bridge.V = @bridge.object([("z", @bridge.value(1))])
      let v_cars : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.list([
            @bridge.list([
              @bridge.value(5),
              @bridge.list([
                @bridge.object([
                  ("x", @bridge.value(50)),
                  ("y", @bridge.value(42)),
                  ("adjacent", @bridge.value(5)),
                  ("k", @bridge.value("car")),
                ]),
              ]),
            ]),
            @bridge.list([
              @bridge.value(9),
              @bridge.list([
                @bridge.object([
                  ("x", @bridge.value(54)),
                  ("y", @bridge.value(44)),
                  ("adjacent", @bridge.value(9)),
                  ("k", @bridge.value("car")),
                ]),
                @bridge.object([
                  ("x", @bridge.value(132)),
                  ("y", @bridge.value(18)),
                  ("adjacent", @bridge.value(9)),
                  ("k", @bridge.value("car")),
                ]),
              ]),
            ]),
          ]),
        ],
      )
      let v_surface : @bridge.V = @bridge.value(() => {
        let v_el : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(v_el, "width", v_w) |> ignore
        @bridge.put(v_el, "height", v_h) |> ignore
        return @bridge.call(v_el, "getContext", [
          @bridge.value("2d"),
          @bridge.object([("willReadFrequently", @bridge.value(true))]),
        ])
      })
      let v_reference : @bridge.V = @bridge.checked_invoke(v_surface, [])
      let v_cached : @bridge.V = @bridge.checked_invoke(v_surface, [])
      let v_strips : @bridge.V = @bridge.checked_call(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(5),
          @bridge.value(9),
        ]),
        "map",
        [
          @bridge.value((v_d : @bridge.V) => {
            @bridge.object([
              (
                "first",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  v_d,
                ]),
              ),
              ("depth", v_d),
              ("top", @bridge.value(0)),
              ("bottom", v_h),
            ])
          }),
        ],
      )
      let v_fill : @bridge.V = @bridge.value((
        v_g : @bridge.V,
        v_color : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        @bridge.put(v_g, "fillStyle", v_color) |> ignore
        @bridge.call(v_g, "fillRect", [v_x, v_y, v_w, v_h]) |> ignore
        @bridge.missing
      })
      let v_fixtures : @bridge.V = @bridge.value((
        v_g : @bridge.V,
        v_d : @bridge.V,
      ) => {
        if @bridge.truth(@bridge.value(@bridge.equal(v_d, @bridge.value(0)))) {
          @bridge.invoke(v_fill, [
            v_g,
            @bridge.value("#c8a87a"),
            @bridge.value(20),
            @bridge.value(26),
            @bridge.value(20),
            @bridge.value(45),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.value(@bridge.equal(v_d, @bridge.value(5)))) {
          @bridge.invoke(v_fill, [
            v_g,
            @bridge.value("rgba(29,81,44,.55)"),
            @bridge.value(47),
            @bridge.value(27),
            @bridge.value(8),
            @bridge.value(39),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.value(@bridge.equal(v_d, @bridge.value(9)))) {
          @bridge.invoke(v_fill, [
            v_g,
            @bridge.value("#546b54"),
            @bridge.value(55),
            @bridge.value(37),
            @bridge.value(9),
            @bridge.value(32),
          ])
          |> ignore
        }
        @bridge.missing
      })
      let v_draw : @bridge.V = @bridge.value((
        v_g : @bridge.V,
        v_d : @bridge.V,
        v_items : @bridge.V,
      ) => {
        @bridge.call(v_items, "forEach", [
          @bridge.value((v_c : @bridge.V) => {
            @bridge.invoke(v_fill, [
              v_g,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_d, @bridge.value(5))),
                ) {
                @bridge.value("#8bb5cb")
              } else {
                @bridge.value("#763b44")
              },
              @bridge.value(
                @bridge.number(@bridge.get(v_c, "x")) -
                @bridge.number(@bridge.value(3)),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_c, "y")) -
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(6),
              @bridge.value(4),
            ])
          }),
        ])
      })
      @bridge.checked_invoke(v_fill, [
        v_cached,
        @bridge.value("#b6db89"),
        @bridge.value(0),
        @bridge.value(0),
        v_w,
        v_h,
      ])
      |> ignore
      let v_batch : @bridge.V = @bridge.checked_invoke(v_make_traffic_patches, [
        v_cached,
        v_cars,
        v_frame,
        @bridge.value(1),
        v_strips,
      ])
      for
        item_3045 in @bridge.entries(
          @bridge.list([@bridge.value(0), @bridge.value(5), @bridge.value(9)]),
        ) {
        let v_d : @bridge.V = item_3045
        @bridge.checked_invoke(v_fixtures, [
          @bridge.checked_call(v_batch, "depth", [v_d]),
          v_d,
        ])
        |> ignore
      }
      @bridge.checked_call(v_batch, "finish", []) |> ignore
      let v_ground : @bridge.V = @bridge.checked_invoke(v_surface, [])
      @bridge.checked_call(v_ground, "drawImage", [
        @bridge.get(v_cached, "canvas"),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      let mut v_error : @bridge.V = @bridge.value(0)
      for
        item_3201 in @bridge.entries(
          @bridge.list([@bridge.value(0), @bridge.value(2), @bridge.value(3)]),
        ) {
        let v_move : @bridge.V = item_3201
        @bridge.put(
          @bridge.get(
            @bridge.checked_call(v_cars, "get", [@bridge.value(5)]),
            @bridge.text(@bridge.value(0)),
          ),
          "x",
          @bridge.add(@bridge.value(50), v_move),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.checked_call(v_cars, "get", [@bridge.value(9)]),
            @bridge.text(@bridge.value(0)),
          ),
          "x",
          @bridge.value(
            @bridge.number(@bridge.value(54)) - @bridge.number(v_move),
          ),
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          v_reference,
          @bridge.value("#b6db89"),
          @bridge.value(0),
          @bridge.value(0),
          v_w,
          v_h,
        ])
        |> ignore
        for
          item_3333 in @bridge.entries(
            @bridge.list([@bridge.value(0), @bridge.value(5), @bridge.value(9)]),
          ) {
          let v_d : @bridge.V = item_3333
          @bridge.checked_invoke(v_draw, [
            v_reference,
            v_d,
            @bridge.alternative(@bridge.checked_call(v_cars, "get", [v_d]), () => {
              @bridge.list([])
            }),
          ])
          |> ignore
          @bridge.checked_invoke(v_fixtures, [v_reference, v_d]) |> ignore
        }
        @bridge.checked_call(v_cached, "drawImage", [
          @bridge.get(v_ground, "canvas"),
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_batch, "present", [
                  v_cars,
                  @bridge.value((v_d : @bridge.V, v_items : @bridge.V) => {
                    @bridge.invoke(v_draw, [v_cached, v_d, v_items])
                  }),
                ]),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("moving cars rejected"),
            ]),
          )
        }
        let v_a : @bridge.V = @bridge.get(
          @bridge.checked_call(v_cached, "getImageData", [
            @bridge.value(0),
            @bridge.value(0),
            v_w,
            v_h,
          ]),
          "data",
        )
        let v_b : @bridge.V = @bridge.get(
          @bridge.checked_call(v_reference, "getImageData", [
            @bridge.value(0),
            @bridge.value(0),
            v_w,
            v_h,
          ]),
          "data",
        )
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_3650 = true
        while true {
          if first_3650 {
            first_3650 = false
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
                @bridge.compare(v_i, @bridge.get(v_a, "length"), "<"),
              ),
            ) {
            break
          }
          ({
            v_error = @bridge.checked_call(@bridge.global("Math"), "max", [
              v_error,
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_a, @bridge.text(v_i))) -
                  @bridge.number(@bridge.get(v_b, @bridge.text(v_i))),
                ),
              ]),
            ])
            v_error
          })
          |> ignore
        }
      }
      @bridge.put(
        @bridge.get(
          @bridge.checked_call(v_cars, "get", [@bridge.value(5)]),
          @bridge.text(@bridge.value(0)),
        ),
        "x",
        @bridge.value(98),
      )
      |> ignore
      return @bridge.object([
        ("error", v_error),
        (
          "rejected",
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_batch, "present", [
                v_cars,
                @bridge.value(() => @bridge.missing),
              ]),
            ),
          ),
        ),
      ])
    })
  })
  @bridge.object([("probe0", v_probe0), ("probe1", v_probe1)])
}
