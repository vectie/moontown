///|
/// Stable grove palette: oak, poplar, pine, willow, flowering cherry, ginkgo.
/// Presentation only: no installation identities, coordinates or species claims
/// in the semantic world are changed by this illustrated planting mix.
fn town_botanical_tree_kind(
  x : Int32,
  y : Int32,
  seed : Double,
  waterside : Bool,
) -> Int32 {
  let local_color = (seed * 1000.0).floor().to_int().abs() % 10
  if waterside && local_color < 6 {
    return 3
  }
  let grove = energy_valley_mod(x / 13 * 7 + y / 11 * 3, 5)
  let dominant = [0, 1, 2, 4, 5][grove]
  if local_color < 7 {
    dominant
  } else {
    [0, 1, 2, 4, 5][local_color % 5]
  }
}

///|
fn town_botanical_tree_scale(seed : Double) -> Double {
  0.78 + seed.max(0.0).min(1.0) * 0.42
}

///|
let town_botanical_water_cache : Map[String, Bool] = Map([])

///|
fn town_botanical_waterside(x : Int32, y : Int32) -> Bool {
  if !reference_tile_snapshot_ready() {
    return false
  }
  let key = town_canvas_road_key(x, y)
  match town_botanical_water_cache.get(key) {
    Some(v) => return v
    None => ()
  }
  let mut water = false
  for dy in [-3, 0, 3] {
    for dx in [-3, 0, 3] {
      if reference_tile_kind_at(x + dx, y + dy)
        is Some("river" | "lake" | "water" | "wetland") {
        water = true
      }
    }
  }
  town_botanical_water_cache[key] = water
  water
}

///|
/// Sparse, coherent flower drifts rather than a checkerboard of single blooms.
/// -1 means no patch; 0 daisy, 1 buttercup, 2 violet spikes, 3 pink cosmos.
fn town_botanical_flower_kind(x : Int32, y : Int32) -> Int32 {
  let grove = energy_valley_mod(x / 7 * 11 + y / 6 * 17, 13)
  if grove > 3 || energy_valley_mod(x * 19 + y * 23, 7) > 1 {
    return -1
  }
  grove
}

///|
/// Reuses the existing Canvas material language and fixed screen-vertical trunks.
/// No bitmap/camera changes, and no minimum-pixel outline at overview scale.
fn town_botanical_draw_tree(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  kind : Int32,
  size : Double,
  seed : Double,
) -> Unit {
  if zoom <= 1.65 &&
    town_blit_distant_tree(
      context, sx, sy, zoom, kind, size, seed, town_paint_botanical_tree,
    ) {
    return
  }
  town_paint_botanical_tree(
    context,
    sx,
    sy,
    zoom,
    kind,
    size,
    seed,
    town_breeze(
      golden_animation_seconds(),
      seed,
      golden_prefers_reduced_motion(),
    ),
  )
}

///|
fn town_blit_distant_tree(
  c : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
  zoom : Double,
  kind : Int32,
  size : Double,
  seed : Double,
  paint : (
    @dom.CanvasRenderingContext2D,
    Double,
    Double,
    Double,
    Int32,
    Double,
    Double,
    Double,
  ) -> Unit,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_c : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_kind : @bridge.V,
      v_size : @bridge.V,
      v_seed : @bridge.V,
      v_paint : @bridge.V,
    ) => {
      let v_owner : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyCanvasLifecycle",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                  "compact",
                ),
              ),
            ),
            () => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_z) *
                      @bridge.number(
                        @bridge.alternative(
                          @bridge.get(v_owner, "pixelRatio"),
                          () => @bridge.value(1),
                        ),
                      ),
                    ),
                    @bridge.value(0.46),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_owner, "zoomPreview")),
                  )
                },
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_tiles : @bridge.V = @bridge.put(
        @bridge.global("globalThis"),
        "__townTreeTiles",
        @bridge.alternative(
          @bridge.get(@bridge.global("globalThis"), "__townTreeTiles"),
          () => @bridge.construct(@bridge.global("Map"), []),
        ),
      )
      let v_variant : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(7),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(v_seed) * @bridge.number(@bridge.value(8)),
            ),
          ]),
        ]),
      ])
      let v_blossom : @bridge.V = @bridge.value(
        @bridge.compare(v_z, @bridge.value(0.22), ">"),
      )
      let v_key : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_kind) * @bridge.number(@bridge.value(8)),
              ),
              v_variant,
            ),
          ) *
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.invoke(@bridge.global("Number"), [v_blossom]),
      )
      let mut v_tile : @bridge.V = @bridge.call(v_tiles, "get", [v_key])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_tile))) {
        ({
          v_tile = @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("canvas"),
          ])
          v_tile
        })
        |> ignore
        @bridge.put(v_tile, "width", @bridge.value(56)) |> ignore
        @bridge.put(v_tile, "height", @bridge.value(59)) |> ignore
        let v_g : @bridge.V = @bridge.call(v_tile, "getContext", [
          @bridge.value("2d"),
        ])
        let v_art_zoom : @bridge.V = if @bridge.truth(v_blossom) {
          @bridge.value(0.28)
        } else {
          @bridge.value(0.2)
        }
        @bridge.invoke(v_paint, [
          v_g,
          @bridge.value(24),
          @bridge.value(42),
          v_art_zoom,
          v_kind,
          @bridge.value(
            @bridge.number(@bridge.value(1)) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2.5)) * @bridge.number(v_art_zoom),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.add(v_variant, @bridge.value(0.5))) /
            @bridge.number(@bridge.value(8)),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_tiles, "set", [v_key, v_tile]) |> ignore
      }
      let v_s : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(2.5)),
          ),
        ) *
        @bridge.number(v_size),
      )
      @bridge.call(v_c, "drawImage", [
        v_tile,
        @bridge.value(
          @bridge.number(v_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(24)) * @bridge.number(v_s),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(42)) * @bridge.number(v_s),
            ),
          ),
        ),
        @bridge.value(@bridge.number(@bridge.value(56)) * @bridge.number(v_s)),
        @bridge.value(@bridge.number(@bridge.value(59)) * @bridge.number(v_s)),
      ])
      |> ignore
      return @bridge.value(true)
    }),
    [
      @bridge.value(c),
      @bridge.value(x),
      @bridge.value(y),
      @bridge.value(zoom),
      @bridge.value(kind),
      @bridge.value(size),
      @bridge.value(seed),
      @bridge.value(paint),
    ],
  ).cast()
}

///|
/// One slow canopy displacement; roots and collision/route coordinates never move.
fn town_breeze(time : Double, seed : Double, reduced : Bool) -> Double {
  if reduced {
    0.0
  } else {
    @math.sin(time * 0.8 + seed * 6.28) * 0.42
  }
}

///|
fn town_paint_botanical_tree(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  kind : Int32,
  size : Double,
  seed : Double,
  breeze : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_kind : @bridge.V,
        v_size : @bridge.V,
        v_seed : @bridge.V,
        v_breeze : @bridge.V,
      ) => {
        let v_ellipse : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "translate", [v_sx, v_sy]) |> ignore
        @bridge.call(v_c, "scale", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_zoom) * @bridge.number(@bridge.value(2.5)),
              ),
            ) *
            @bridge.number(v_size),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_zoom) * @bridge.number(@bridge.value(2.5)),
              ),
            ) *
            @bridge.number(v_size),
          ),
        ])
        |> ignore
        let v_oval : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_rx : @bridge.V,
          v_ry : @bridge.V,
          v_fill : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "ellipse", [
            v_x,
            v_y,
            v_rx,
            v_ry,
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.put(v_c, "fillStyle", v_fill) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        v_ellipse.val = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_rx : @bridge.V,
          v_ry : @bridge.V,
          v_fill : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_344 = true
            while true {
              if first_344 {
                first_344 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(10), "<")),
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
                @bridge.number(@bridge.value(5)),
              )
              let v_r : @bridge.V = @bridge.add(
                @bridge.value(0.94),
                @bridge.value(
                  @bridge.number(@bridge.value(0.07)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.add(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(4.3)),
                          ),
                          @bridge.value(
                            @bridge.number(v_seed) *
                            @bridge.number(@bridge.value(23)),
                          ),
                        ),
                        v_x,
                      ),
                    ]),
                  ),
                ),
              )
              let v_px : @bridge.V = @bridge.add(
                v_x,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                      ) *
                      @bridge.number(v_rx),
                    ),
                  ) *
                  @bridge.number(v_r),
                ),
              )
              let v_py : @bridge.V = @bridge.add(
                v_y,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                      ) *
                      @bridge.number(v_ry),
                    ),
                  ) *
                  @bridge.number(v_r),
                ),
              )
              (if @bridge.truth(v_i) {
                @bridge.call(v_c, "lineTo", [v_px, v_py])
              } else {
                @bridge.call(v_c, "moveTo", [v_px, v_py])
              })
              |> ignore
            }
          }
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.put(v_c, "fillStyle", v_fill) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        let v_branch : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_xx : @bridge.V,
          v_yy : @bridge.V,
          v_color : @bridge.V,
          v_width : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [v_x, v_y]) |> ignore
          @bridge.call(v_c, "lineTo", [v_xx, v_yy]) |> ignore
          @bridge.put(v_c, "strokeStyle", v_color) |> ignore
          @bridge.put(v_c, "lineWidth", v_width) |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
          @bridge.missing
        })
        @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(1),
          @bridge.value(0.38),
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.invoke(v_ellipse.val, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(18))),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value(1))),
            ) {
            @bridge.value(5.5)
          } else {
            @bridge.value(11)
          },
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value(1))),
            ) {
            @bridge.value(14)
          } else {
            @bridge.value(10)
          },
          @bridge.value("rgba(35,80,58,.28)"),
        ])
        |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.invoke(v_oval, [
          @bridge.value(0),
          @bridge.value(0.4),
          @bridge.value(3),
          @bridge.value(1.4),
          @bridge.value("rgba(34,72,51,.34)"),
        ])
        |> ignore
        @bridge.invoke(v_branch, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(18))),
          @bridge.value("#8b7654"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value(1))),
            ) {
            @bridge.value(1.5)
          } else {
            @bridge.value(2.1)
          },
        ])
        |> ignore
        @bridge.invoke(v_branch, [
          @bridge.value(-@bridge.number(@bridge.value(0.4))),
          @bridge.value(-@bridge.number(@bridge.value(10))),
          @bridge.value(-@bridge.number(@bridge.value(5))),
          @bridge.value(-@bridge.number(@bridge.value(22))),
          @bridge.value("#8b7654"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.invoke(v_branch, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(13))),
          @bridge.value(6),
          @bridge.value(-@bridge.number(@bridge.value(23))),
          @bridge.value("#8b7654"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.call(v_c, "translate", [
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.3), ">")),
            ) {
            v_breeze
          } else {
            @bridge.value(0)
          },
          @bridge.value(0),
        ])
        |> ignore
        if @bridge.truth(@bridge.value(@bridge.equal(v_kind, @bridge.value(2)))) {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_1200 = true
          while true {
            if first_1200 {
              first_1200 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
              ) {
              break
            }
            let v_y : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(8)))) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(7)),
                ),
              ),
            )
            let v_w : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(10)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(2.3)),
                ),
              ),
            )
            @bridge.call(v_c, "beginPath", []) |> ignore
            @bridge.call(v_c, "moveTo", [
              @bridge.value(-@bridge.number(v_w)),
              v_y,
            ])
            |> ignore
            @bridge.call(v_c, "quadraticCurveTo", [
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_w))) *
                @bridge.number(@bridge.value(0.45)),
              ),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(6)),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(14)),
              ),
            ])
            |> ignore
            @bridge.call(v_c, "quadraticCurveTo", [
              @bridge.value(
                @bridge.number(v_w) * @bridge.number(@bridge.value(0.36)),
              ),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(6)),
              ),
              @bridge.value(
                @bridge.number(v_w) * @bridge.number(@bridge.value(0.86)),
              ),
              v_y,
            ])
            |> ignore
            @bridge.call(v_c, "quadraticCurveTo", [
              @bridge.value(0),
              @bridge.add(v_y, @bridge.value(3)),
              @bridge.value(-@bridge.number(v_w)),
              v_y,
            ])
            |> ignore
            @bridge.put(
              v_c,
              "fillStyle",
              @bridge.get(
                @bridge.list([
                  @bridge.value("#2c6454"),
                  @bridge.value("#4b9561"),
                  @bridge.value("#8fc36b"),
                ]),
                @bridge.text(v_i),
              ),
            )
            |> ignore
            @bridge.call(v_c, "fill", []) |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value(1))),
          ) {
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(1),
            @bridge.value(-@bridge.number(@bridge.value(20))),
            @bridge.value(5.4),
            @bridge.value(14),
            @bridge.value("#347848"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(1.5))),
            @bridge.value(-@bridge.number(@bridge.value(23))),
            @bridge.value(4.2),
            @bridge.value(12),
            @bridge.value("#79b64f"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(2.5))),
            @bridge.value(-@bridge.number(@bridge.value(26))),
            @bridge.value(2.5),
            @bridge.value(7),
            @bridge.value("#b7dc6a"),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value(3))),
          ) {
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(17))),
            @bridge.value(12),
            @bridge.value(9),
            @bridge.value("#3b8054"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(3))),
            @bridge.value(-@bridge.number(@bridge.value(21))),
            @bridge.value(9),
            @bridge.value(6),
            @bridge.value("#94c45d"),
          ])
          |> ignore
          let mut v_i : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(3)),
          )
          let mut first_1698 = true
          while true {
            if first_1698 {
              first_1698 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<=")),
              ) {
              break
            }
            let v_x : @bridge.V = @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(3.1)),
            )
            let v_y : @bridge.V = @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(19))),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [v_i]),
                ) *
                @bridge.number(@bridge.value(1.3)),
              ),
            )
            @bridge.call(v_c, "beginPath", []) |> ignore
            @bridge.call(v_c, "moveTo", [v_x, v_y]) |> ignore
            @bridge.call(v_c, "quadraticCurveTo", [
              @bridge.add(v_x, @bridge.value(2)),
              @bridge.add(v_y, @bridge.value(7)),
              @bridge.add(v_x, @bridge.value(1)),
              @bridge.add(v_y, @bridge.value(13)),
            ])
            |> ignore
            @bridge.put(
              v_c,
              "strokeStyle",
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(0), "<")),
                ) {
                @bridge.value("#34784f")
              } else {
                @bridge.value("#83bd59")
              },
            )
            |> ignore
            @bridge.put(v_c, "lineWidth", @bridge.value(2)) |> ignore
            @bridge.call(v_c, "stroke", []) |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value(5))),
          ) {
          @bridge.invoke(v_branch, [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(9))),
            @bridge.value(-@bridge.number(@bridge.value(6))),
            @bridge.value(-@bridge.number(@bridge.value(19))),
            @bridge.value("#917952"),
            @bridge.value(1.3),
          ])
          |> ignore
          @bridge.invoke(v_branch, [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(9))),
            @bridge.value(6),
            @bridge.value(-@bridge.number(@bridge.value(18))),
            @bridge.value("#917952"),
            @bridge.value(1.3),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(6))),
            @bridge.value(-@bridge.number(@bridge.value(19))),
            @bridge.value(6.5),
            @bridge.value(7),
            @bridge.value("#8da552"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(6),
            @bridge.value(-@bridge.number(@bridge.value(20))),
            @bridge.value(6),
            @bridge.value(7.5),
            @bridge.value("#c2ce68"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(-@bridge.number(@bridge.value(26))),
            @bridge.value(7.6),
            @bridge.value(6.7),
            @bridge.value("#e3dc85"),
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(3))),
            @bridge.value(-@bridge.number(@bridge.value(28))),
            @bridge.value(4),
            @bridge.value(3.5),
            @bridge.value("#f3e8a1"),
          ])
          |> ignore
        } else {
          let v_pink : @bridge.V = @bridge.value(
            @bridge.equal(v_kind, @bridge.value(4)),
          )
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(2),
            @bridge.value(-@bridge.number(@bridge.value(14))),
            @bridge.value(9),
            @bridge.value(7),
            if @bridge.truth(v_pink) {
              @bridge.value("#a96081")
            } else {
              @bridge.value("#286147")
            },
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(5))),
            @bridge.value(-@bridge.number(@bridge.value(19))),
            @bridge.value(8.5),
            @bridge.value(7.4),
            if @bridge.truth(v_pink) {
              @bridge.value("#df87a0")
            } else {
              @bridge.value("#438e51")
            },
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(6),
            @bridge.value(-@bridge.number(@bridge.value(21))),
            @bridge.value(8),
            @bridge.value(6.8),
            if @bridge.truth(v_pink) {
              @bridge.value("#f2a2b2")
            } else {
              @bridge.value("#6cb14f")
            },
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(-@bridge.number(@bridge.value(25))),
            @bridge.value(8.5),
            @bridge.value(7),
            if @bridge.truth(v_pink) {
              @bridge.value("#f8bdc6")
            } else {
              @bridge.value("#99cc62")
            },
          ])
          |> ignore
          @bridge.invoke(v_ellipse.val, [
            @bridge.value(-@bridge.number(@bridge.value(4))),
            @bridge.value(-@bridge.number(@bridge.value(28))),
            @bridge.value(4.3),
            @bridge.value(3.2),
            if @bridge.truth(v_pink) {
              @bridge.value("#ffdbcf")
            } else {
              @bridge.value("#c2df7b")
            },
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(v_pink, () => {
                @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.22), ">"))
              }),
            ) {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_2473 = true
            while true {
              if first_2473 {
                first_2473 = false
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
              @bridge.invoke(v_ellipse.val, [
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(7))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_i) * @bridge.number(@bridge.value(5.3)),
                      ),
                    ) %
                    @bridge.number(@bridge.value(15)),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(16))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(3.7)),
                        ),
                      ) %
                      @bridge.number(@bridge.value(12)),
                    ),
                  ),
                ),
                @bridge.value(0.65),
                @bridge.value(0.5),
                @bridge.value("#fff0dd"),
              ])
              |> ignore
            }
          }
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(kind),
        @bridge.value(size),
        @bridge.value(seed),
        @bridge.value(breeze),
      ],
    ),
  )
}

///|
fn town_botanical_draw_flowers(
  c : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  kind : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_z : @bridge.V,
        v_kind : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_kind, @bridge.value(0), "<")),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "translate", [v_sx, v_sy]) |> ignore
        @bridge.call(v_c, "scale", [v_z, v_z]) |> ignore
        let v_petals : @bridge.V = @bridge.list([
          @bridge.value("#fff5da"),
          @bridge.value("#f8d86a"),
          @bridge.value("#b5a1db"),
          @bridge.value("#f2a7ae"),
        ])
        @bridge.put(v_c, "fillStyle", @bridge.value("rgba(126,158,97,0.32)"))
        |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "ellipse", [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(15),
          @bridge.value(6),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_240 = true
          while true {
            if first_240 {
              first_240 = false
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
            let v_x : @bridge.V = @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(11))),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(7)),
                  ),
                ) %
                @bridge.number(@bridge.value(24)),
              ),
            )
            let v_y : @bridge.V = @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(3))),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(3)),
                  ),
                ) %
                @bridge.number(@bridge.value(7)),
              ),
            )
            @bridge.put(v_c, "strokeStyle", @bridge.value("#79915b")) |> ignore
            @bridge.put(v_c, "lineWidth", @bridge.value(0.9)) |> ignore
            @bridge.call(v_c, "beginPath", []) |> ignore
            @bridge.call(v_c, "moveTo", [
              v_x,
              @bridge.add(v_y, @bridge.value(1)),
            ])
            |> ignore
            @bridge.call(v_c, "lineTo", [
              v_x,
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(3)),
              ),
            ])
            |> ignore
            @bridge.call(v_c, "stroke", []) |> ignore
            @bridge.put(
              v_c,
              "fillStyle",
              @bridge.get(v_petals, @bridge.text(v_kind)),
            )
            |> ignore
            @bridge.call(v_c, "beginPath", []) |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value(2))),
              ) {
              @bridge.call(v_c, "ellipse", [
                v_x,
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(4)),
                ),
                @bridge.value(1.5),
                @bridge.value(3.3),
                @bridge.value(-@bridge.number(@bridge.value(0.12))),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
            } else {
              @bridge.call(v_c, "arc", [
                v_x,
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(3)),
                ),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value(3))),
                  ) {
                  @bridge.value(2.6)
                } else {
                  @bridge.value(2.1)
                },
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
            }
            @bridge.call(v_c, "fill", []) |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_z, @bridge.value(0.22), ">")),
                  () => @bridge.value(!@bridge.equal(v_kind, @bridge.value(2))),
                ),
              ) {
              @bridge.put(
                v_c,
                "fillStyle",
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value(1))),
                  ) {
                  @bridge.value("#aa8b3e")
                } else {
                  @bridge.value("#d8bd63")
                },
              )
              |> ignore
              @bridge.call(v_c, "beginPath", []) |> ignore
              @bridge.call(v_c, "arc", [
                v_x,
                @bridge.value(
                  @bridge.number(v_y) - @bridge.number(@bridge.value(3)),
                ),
                @bridge.value(0.65),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
              @bridge.call(v_c, "fill", []) |> ignore
            }
          }
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(kind),
      ],
    ),
  )
}
