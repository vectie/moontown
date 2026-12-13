///|
/// Distance from authored land, not bathymetry. Two chamfer passes preserve the
/// exact water mask, including bridges; out-of-map edges are not invented banks.
fn town_water_distances(
  water : Array[Bool],
  width : Int32,
  height : Int32,
) -> Array[Double] {
  guard width > 0 && height > 0 && water.length() == width * height else {
    return []
  }
  let d = water.map(w => if w { 32.0 } else { 0.0 })
  for y in 0..<height {
    for x in 0..<width {
      let i = y * width + x
      if x > 0 {
        d[i] = d[i].min(d[i - 1] + 1)
      }
      if y > 0 {
        d[i] = d[i].min(d[i - width] + 1)
        if x > 0 {
          d[i] = d[i].min(d[i - width - 1] + 1.41421356)
        }
        if x + 1 < width {
          d[i] = d[i].min(d[i - width + 1] + 1.41421356)
        }
      }
    }
  }
  for yy in 0..<height {
    let y = height - 1 - yy
    for xx in 0..<width {
      let x = width - 1 - xx
      let i = y * width + x
      if x + 1 < width {
        d[i] = d[i].min(d[i + 1] + 1)
      }
      if y + 1 < height {
        d[i] = d[i].min(d[i + width] + 1)
        if x > 0 {
          d[i] = d[i].min(d[i + width - 1] + 1.41421356)
        }
        if x + 1 < width {
          d[i] = d[i].min(d[i + width + 1] + 1.41421356)
        }
      }
    }
  }
  d
}

///|
fn town_daylight_draw_water(
  c : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
) -> Unit {
  if !reference_tile_snapshot_ready() {
    return
  }
  if !town_water_texture_ready() {
    let water = Array::make(256 * 144, false)
    for y in 0..<144 {
      for x in 0..<256 {
        water[y * 256 + x] = reference_tile_kind_at(x, y)
          is Some("river" | "lake" | "water" | "bridge")
      }
    }
    town_water_texture_prepare(town_water_distances(water, 256, 144))
  }
  town_water_texture_draw(c, width, height)
}

///|
fn town_water_texture_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.get(@bridge.global("globalThis"), "__townSunnyWater"),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "__townSunnyWater"),
                  "source",
                ),
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__wenyuReferenceLabels",
                  ),
                  "rows",
                ),
              ),
            )
          },
        ),
      ])
    }),
    [],
  ).cast()
}

///|
/// One bounded 1024×576 color texture and one exact native-grid clip, shared by
/// every camera. Only this paint transport touches pixels, never source assets.
fn town_water_texture_prepare_ffi(distance : FixedArray[Double]) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_d : @bridge.V) => {
        let v_w : @bridge.V = @bridge.value(256)
        let v_h : @bridge.V = @bridge.value(144)
        let v_s : @bridge.V = @bridge.value(4)
        let v_canvas : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(
          v_canvas,
          "width",
          @bridge.value(@bridge.number(v_w) * @bridge.number(v_s)),
        )
        |> ignore
        @bridge.put(
          v_canvas,
          "height",
          @bridge.value(@bridge.number(v_h) * @bridge.number(v_s)),
        )
        |> ignore
        let v_c : @bridge.V = @bridge.call(v_canvas, "getContext", [
          @bridge.value("2d"),
        ])
        let v_data : @bridge.V = @bridge.call(v_c, "createImageData", [
          @bridge.value(@bridge.number(v_w) * @bridge.number(v_s)),
          @bridge.value(@bridge.number(v_h) * @bridge.number(v_s)),
        ])
        let v_mask : @bridge.V = @bridge.construct(@bridge.global("Path2D"), [])
        let v_ripples : @bridge.V = @bridge.list([])
        let v_at : @bridge.V = @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
          @bridge.get(
            v_d,
            @bridge.text(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(0),
                      @bridge.call(@bridge.global("Math"), "min", [
                        @bridge.value(
                          @bridge.number(v_h) - @bridge.number(@bridge.value(1)),
                        ),
                        v_y,
                      ]),
                    ]),
                  ) *
                  @bridge.number(v_w),
                ),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(
                      @bridge.number(v_w) - @bridge.number(@bridge.value(1)),
                    ),
                    v_x,
                  ]),
                ]),
              ),
            ),
          )
        })
        let v_stops : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(0),
            @bridge.list([
              @bridge.value(238),
              @bridge.value(221),
              @bridge.value(184),
            ]),
          ]),
          @bridge.list([
            @bridge.value(0.28),
            @bridge.list([
              @bridge.value(145),
              @bridge.value(214),
              @bridge.value(189),
            ]),
          ]),
          @bridge.list([
            @bridge.value(0.6),
            @bridge.list([
              @bridge.value(103),
              @bridge.value(207),
              @bridge.value(206),
            ]),
          ]),
          @bridge.list([
            @bridge.value(1.3),
            @bridge.list([
              @bridge.value(49),
              @bridge.value(159),
              @bridge.value(200),
            ]),
          ]),
          @bridge.list([
            @bridge.value(4),
            @bridge.list([
              @bridge.value(34),
              @bridge.value(111),
              @bridge.value(158),
            ]),
          ]),
        ])
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_383 = true
          while true {
            if first_383 {
              first_383 = false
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
            if !@bridge.truth(@bridge.value(@bridge.compare(v_y, v_h, "<"))) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_403 = true
            while true {
              if first_403 {
                first_403 = false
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
              if !@bridge.truth(@bridge.value(@bridge.compare(v_x, v_w, "<"))) {
                break
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        v_d,
                        @bridge.text(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(v_y) * @bridge.number(v_w),
                            ),
                            v_x,
                          ),
                        ),
                      ),
                      @bridge.value(0),
                    ),
                  ),
                ) {
                continue
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_x, @bridge.value(0))),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            v_d,
                            @bridge.text(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.value(
                                      @bridge.number(v_y) * @bridge.number(v_w),
                                    ),
                                    v_x,
                                  ),
                                ) -
                                @bridge.number(@bridge.value(1)),
                              ),
                            ),
                          ),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                ) {
                let mut v_end : @bridge.V = @bridge.add(v_x, @bridge.value(1))
                while @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(@bridge.compare(v_end, v_w, "<")),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  v_d,
                                  @bridge.text(
                                    @bridge.add(
                                      @bridge.value(
                                        @bridge.number(v_y) *
                                        @bridge.number(v_w),
                                      ),
                                      v_end,
                                    ),
                                  ),
                                ),
                                @bridge.value(0),
                                ">",
                              ),
                            )
                          },
                        ),
                      ) {
                  ({
                    let prior = v_end
                    ({
                      v_end = @bridge.add(v_end, @bridge.value(1))
                      v_end
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                @bridge.call(v_mask, "rect", [
                  v_x,
                  v_y,
                  @bridge.value(@bridge.number(v_end) - @bridge.number(v_x)),
                  @bridge.value(1),
                ])
                |> ignore
              }
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          v_d,
                          @bridge.text(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_y) * @bridge.number(v_w),
                              ),
                              v_x,
                            ),
                          ),
                        ),
                        @bridge.value(2),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.number(
                              @bridge.add(
                                @bridge.value(
                                  @bridge.number(v_x) *
                                  @bridge.number(@bridge.value(37)),
                                ),
                                @bridge.value(
                                  @bridge.number(v_y) *
                                  @bridge.number(@bridge.value(19)),
                                ),
                              ),
                            ) %
                            @bridge.number(@bridge.value(71)),
                          ),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                ) {
                let v_gx : @bridge.V = @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_at, [
                      @bridge.add(v_x, @bridge.value(1)),
                      v_y,
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_at, [
                      @bridge.value(
                        @bridge.number(v_x) - @bridge.number(@bridge.value(1)),
                      ),
                      v_y,
                    ]),
                  ),
                )
                let v_gy : @bridge.V = @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_at, [
                      v_x,
                      @bridge.add(v_y, @bridge.value(1)),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_at, [
                      v_x,
                      @bridge.value(
                        @bridge.number(v_y) - @bridge.number(@bridge.value(1)),
                      ),
                    ]),
                  ),
                )
                let v_n : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "hypot",
                  [v_gx, v_gy],
                )
                let mut v_tx : @bridge.V = if @bridge.truth(
                    @bridge.value(@bridge.compare(v_n, @bridge.value(0), ">")),
                  ) {
                  @bridge.value(@bridge.number(v_gy) / @bridge.number(v_n))
                } else {
                  @bridge.value(0.3)
                }
                let mut v_ty : @bridge.V = if @bridge.truth(
                    @bridge.value(@bridge.compare(v_n, @bridge.value(0), ">")),
                  ) {
                  @bridge.value(
                    @bridge.number(@bridge.value(-@bridge.number(v_gx))) /
                    @bridge.number(v_n),
                  )
                } else {
                  @bridge.value(0.95)
                }
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_ty, @bridge.value(0), "<")),
                  ) {
                  ({
                    v_tx = @bridge.value(-@bridge.number(v_tx))
                    v_tx
                  })
                  |> ignore
                  ({
                    v_ty = @bridge.value(-@bridge.number(v_ty))
                    v_ty
                  })
                  |> ignore
                }
                @bridge.call(v_ripples, "push", [
                  @bridge.list([
                    @bridge.add(v_x, @bridge.value(0.5)),
                    @bridge.add(v_y, @bridge.value(0.5)),
                    v_tx,
                    v_ty,
                  ]),
                ])
                |> ignore
              }
              let mut v_py : @bridge.V = @bridge.value(0)
              let mut first_746 = true
              while true {
                if first_746 {
                  first_746 = false
                } else {
                  ({
                    let prior = v_py
                    ({
                      v_py = @bridge.add(v_py, @bridge.value(1))
                      v_py
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(@bridge.compare(v_py, v_s, "<")),
                  ) {
                  break
                }
                let mut v_px : @bridge.V = @bridge.value(0)
                let mut first_769 = true
                while true {
                  if first_769 {
                    first_769 = false
                  } else {
                    ({
                      let prior = v_px
                      ({
                        v_px = @bridge.add(v_px, @bridge.value(1))
                        v_px
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(@bridge.compare(v_px, v_s, "<")),
                    ) {
                    break
                  }
                  let v_wx : @bridge.V = @bridge.add(
                    v_x,
                    @bridge.value(
                      @bridge.number(@bridge.add(v_px, @bridge.value(0.5))) /
                      @bridge.number(v_s),
                    ),
                  )
                  let v_wy : @bridge.V = @bridge.add(
                    v_y,
                    @bridge.value(
                      @bridge.number(@bridge.add(v_py, @bridge.value(0.5))) /
                      @bridge.number(v_s),
                    ),
                  )
                  let v_fx : @bridge.V = @bridge.value(
                    @bridge.number(v_wx) - @bridge.number(@bridge.value(0.5)),
                  )
                  let v_fy : @bridge.V = @bridge.value(
                    @bridge.number(v_wy) - @bridge.number(@bridge.value(0.5)),
                  )
                  let v_ix : @bridge.V = @bridge.call(
                    @bridge.global("Math"),
                    "floor",
                    [v_fx],
                  )
                  let v_iy : @bridge.V = @bridge.call(
                    @bridge.global("Math"),
                    "floor",
                    [v_fy],
                  )
                  let v_u : @bridge.V = @bridge.value(
                    @bridge.number(v_fx) - @bridge.number(v_ix),
                  )
                  let v_v : @bridge.V = @bridge.value(
                    @bridge.number(v_fy) - @bridge.number(v_iy),
                  )
                  let v_depth : @bridge.V = @bridge.call(
                    @bridge.global("Math"),
                    "max",
                    [
                      @bridge.value(0),
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(
                                @bridge.add(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.invoke(v_at, [v_ix, v_iy]),
                                    ) *
                                    @bridge.number(
                                      @bridge.value(
                                        @bridge.number(@bridge.value(1)) -
                                        @bridge.number(v_u),
                                      ),
                                    ),
                                  ),
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.invoke(v_at, [
                                        @bridge.add(v_ix, @bridge.value(1)),
                                        v_iy,
                                      ]),
                                    ) *
                                    @bridge.number(v_u),
                                  ),
                                ),
                              ) *
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(@bridge.value(1)) -
                                  @bridge.number(v_v),
                                ),
                              ),
                            ),
                            @bridge.value(
                              @bridge.number(
                                @bridge.add(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.invoke(v_at, [
                                        v_ix,
                                        @bridge.add(v_iy, @bridge.value(1)),
                                      ]),
                                    ) *
                                    @bridge.number(
                                      @bridge.value(
                                        @bridge.number(@bridge.value(1)) -
                                        @bridge.number(v_u),
                                      ),
                                    ),
                                  ),
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.invoke(v_at, [
                                        @bridge.add(v_ix, @bridge.value(1)),
                                        @bridge.add(v_iy, @bridge.value(1)),
                                      ]),
                                    ) *
                                    @bridge.number(v_u),
                                  ),
                                ),
                              ) *
                              @bridge.number(v_v),
                            ),
                          ),
                        ) -
                        @bridge.number(@bridge.value(0.5)),
                      ),
                    ],
                  )
                  let mut v_k : @bridge.V = @bridge.value(1)
                  while @bridge.truth(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.compare(
                                v_k,
                                @bridge.value(
                                  @bridge.number(@bridge.get(v_stops, "length")) -
                                  @bridge.number(@bridge.value(1)),
                                ),
                                "<",
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  v_depth,
                                  @bridge.get(
                                    @bridge.get(v_stops, @bridge.text(v_k)),
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                  ">",
                                ),
                              )
                            },
                          ),
                        ) {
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
                  let group_1066 : @bridge.V = @bridge.get(
                    v_stops,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_k) - @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  )
                  let v_lo : @bridge.V = @bridge.get(group_1066, "0")
                  let v_a : @bridge.V = @bridge.get(group_1066, "1")
                  let group_1084 : @bridge.V = @bridge.get(
                    v_stops,
                    @bridge.text(v_k),
                  )
                  let v_hi : @bridge.V = @bridge.get(group_1084, "0")
                  let v_b : @bridge.V = @bridge.get(group_1084, "1")
                  let v_t : @bridge.V = @bridge.call(
                    @bridge.global("Math"),
                    "min",
                    [
                      @bridge.value(1),
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.value(0),
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_depth) - @bridge.number(v_lo),
                            ),
                          ) /
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_hi) - @bridge.number(v_lo),
                            ),
                          ),
                        ),
                      ]),
                    ],
                  )
                  let v_f : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.value(@bridge.number(v_t) * @bridge.number(v_t)),
                    ) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(3)) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(v_t),
                          ),
                        ),
                      ),
                    ),
                  )
                  let v_offset : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.value(
                                      @bridge.number(v_y) * @bridge.number(v_s),
                                    ),
                                    v_py,
                                  ),
                                ) *
                                @bridge.number(v_w),
                              ),
                            ) *
                            @bridge.number(v_s),
                          ),
                          @bridge.value(
                            @bridge.number(v_x) * @bridge.number(v_s),
                          ),
                        ),
                        v_px,
                      ),
                    ) *
                    @bridge.number(@bridge.value(4)),
                  )
                  let v_light : @bridge.V = @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_wx) *
                            @bridge.number(@bridge.value(0.32)),
                          ),
                          @bridge.value(
                            @bridge.number(v_wy) *
                            @bridge.number(@bridge.value(0.14)),
                          ),
                        ),
                      ]),
                    ) *
                    @bridge.number(@bridge.value(1.3)),
                  )
                  {
                    let mut v_ch : @bridge.V = @bridge.value(0)
                    let mut first_1232 = true
                    while true {
                      if first_1232 {
                        first_1232 = false
                      } else {
                        ({
                          let prior = v_ch
                          ({
                            v_ch = @bridge.add(v_ch, @bridge.value(1))
                            v_ch
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                      }
                      if !@bridge.truth(
                          @bridge.value(
                            @bridge.compare(v_ch, @bridge.value(3), "<"),
                          ),
                        ) {
                        break
                      }
                      @bridge.put(
                        @bridge.get(v_data, "data"),
                        @bridge.text(@bridge.add(v_offset, v_ch)),
                        @bridge.call(@bridge.global("Math"), "round", [
                          @bridge.add(
                            @bridge.add(
                              @bridge.get(v_a, @bridge.text(v_ch)),
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(v_b, @bridge.text(v_ch)),
                                    ) -
                                    @bridge.number(
                                      @bridge.get(v_a, @bridge.text(v_ch)),
                                    ),
                                  ),
                                ) *
                                @bridge.number(v_f),
                              ),
                            ),
                            v_light,
                          ),
                        ]),
                      )
                      |> ignore
                    }
                  }
                  @bridge.put(
                    @bridge.get(v_data, "data"),
                    @bridge.text(@bridge.add(v_offset, @bridge.value(3))),
                    @bridge.value(255),
                  )
                  |> ignore
                }
              }
            }
          }
        }
        @bridge.call(v_c, "putImageData", [
          v_data,
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__townSunnyWater",
          @bridge.object([
            (
              "source",
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceLabels",
                ),
                "rows",
              ),
            ),
            ("canvas", v_canvas),
            ("mask", v_mask),
            ("ripples", v_ripples),
            ("d", v_d),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(distance)],
    ),
  )
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn town_water_texture_prepare(distance : Array[Double]) -> Unit {
  town_water_texture_prepare_ffi(FixedArray::from_array(distance[:]))
}

///|
fn town_water_texture_draw(
  c : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_c : @bridge.V, v_w : @bridge.V, v_h : @bridge.V) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_a : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__townSunnyWater",
        )
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_a)), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_cam, "livingRoom")))
            }),
          ) {
          return @bridge.missing
        }
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "x")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "y")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "clip", [@bridge.get(v_a, "mask")]) |> ignore
        @bridge.put(v_c, "imageSmoothingEnabled", @bridge.value(true)) |> ignore
        @bridge.call(v_c, "drawImage", [
          @bridge.get(v_a, "canvas"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(256),
          @bridge.value(144),
        ])
        |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(c), @bridge.value(width), @bridge.value(height)],
    ),
  )
}

///|
/// Separate from the cached ground: water keeps moving while the camera rests.
/// The conservative road occupancy excludes bridge decks and road crossings.
fn town_water_ripples_draw_ffi(
  c : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  time : Double,
  reduced : Bool,
  road_occupied : (Int32, Int32, Int32, Int32) -> Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_time : @bridge.V,
        v_reduced : @bridge.V,
        v_road_occupied : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_a : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__townSunnyWater",
        )
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_a)), () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_cam, "livingRoom")))
              }),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_cam, "z"),
                    @bridge.value(0.55),
                    "<",
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        v_z.val = @bridge.get(v_cam, "z")
        let mut v_drawing : @bridge.V = @bridge.value(false)
        for item_193 in @bridge.entries(@bridge.get(v_a, "ripples")) {
          let group_203 : @bridge.V = item_193
          let v_x : @bridge.V = @bridge.get(group_203, "0")
          let v_y : @bridge.V = @bridge.get(group_203, "1")
          let v_tx : @bridge.V = @bridge.get(group_203, "2")
          let v_ty : @bridge.V = @bridge.get(group_203, "3")
          let v_sx : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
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
                  @bridge.number(@bridge.get(v_cam, "x")),
                ),
              ) *
              @bridge.number(v_z.val),
            ),
          )
          let v_sy : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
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
                  @bridge.number(@bridge.get(v_cam, "y")),
                ),
              ) *
              @bridge.number(v_z.val),
            ),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        v_sx,
                        @bridge.value(-@bridge.number(@bridge.value(80))),
                        "<",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_sx,
                          @bridge.add(v_w, @bridge.value(80)),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_sy,
                        @bridge.value(-@bridge.number(@bridge.value(80))),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_sy,
                      @bridge.add(v_h, @bridge.value(80)),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            continue
          }
          let v_x0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "floor", [v_x]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ])
          let v_y0 : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "floor", [v_y]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ])
          let v_x1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(256),
            @bridge.add(v_x0, @bridge.value(3)),
          ])
          let v_y1 : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(144),
            @bridge.add(v_y0, @bridge.value(3)),
          ])
          if @bridge.truth(
              @bridge.invoke(v_road_occupied, [v_x0, v_y0, v_x1, v_y1]),
            ) {
            continue
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_drawing))) {
            ({
              v_drawing = @bridge.value(true)
              v_drawing
            })
            |> ignore
            @bridge.call(v_c, "save", []) |> ignore
            @bridge.call(v_c, "transform", [
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(32))),
                ) *
                @bridge.number(v_z.val),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_cam, "x")) *
                    @bridge.number(v_z.val),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_cam, "y")) *
                    @bridge.number(v_z.val),
                  ),
                ),
              ),
            ])
            |> ignore
            @bridge.call(v_c, "clip", [@bridge.get(v_a, "mask")]) |> ignore
            @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
            @bridge.put(v_c, "lineWidth", @bridge.value(0.025)) |> ignore
            @bridge.put(
              v_c,
              "strokeStyle",
              @bridge.value("rgba(235,255,247,.5)"),
            )
            |> ignore
          }
          let v_phase : @bridge.V = if @bridge.truth(v_reduced) {
            @bridge.value(0.35)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_time) *
                      @bridge.number(@bridge.value(0.1)),
                    ),
                    @bridge.value(
                      @bridge.number(v_x) * @bridge.number(@bridge.value(0.31)),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(v_y) * @bridge.number(@bridge.value(0.17)),
                  ),
                ),
              ) %
              @bridge.number(@bridge.value(1)),
            )
          }
          let v_shift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_phase) - @bridge.number(@bridge.value(0.5)),
              ),
            ) *
            @bridge.number(@bridge.value(0.8)),
          )
          let v_px : @bridge.V = @bridge.add(
            v_x,
            @bridge.value(@bridge.number(v_tx) * @bridge.number(v_shift)),
          )
          let v_py : @bridge.V = @bridge.add(
            v_y,
            @bridge.value(@bridge.number(v_ty) * @bridge.number(v_shift)),
          )
          @bridge.put(
            v_c,
            "globalAlpha",
            if @bridge.truth(v_reduced) {
              @bridge.value(0.65)
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(v_phase) *
                      @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.value(0.7)),
              )
            },
          )
          |> ignore
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [
            @bridge.value(
              @bridge.number(v_px) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_tx) * @bridge.number(@bridge.value(0.33)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_py) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_ty) * @bridge.number(@bridge.value(0.33)),
                ),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_c, "quadraticCurveTo", [
            @bridge.value(
              @bridge.number(v_px) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_ty) * @bridge.number(@bridge.value(0.09)),
                ),
              ),
            ),
            @bridge.add(
              v_py,
              @bridge.value(
                @bridge.number(v_tx) * @bridge.number(@bridge.value(0.09)),
              ),
            ),
            @bridge.add(
              v_px,
              @bridge.value(
                @bridge.number(v_tx) * @bridge.number(@bridge.value(0.33)),
              ),
            ),
            @bridge.add(
              v_py,
              @bridge.value(
                @bridge.number(v_ty) * @bridge.number(@bridge.value(0.33)),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
        }
        if @bridge.truth(v_drawing) {
          @bridge.call(v_c, "restore", []) |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(width),
        @bridge.value(height),
        @bridge.value(time),
        @bridge.value(reduced),
        @bridge.value(road_occupied),
      ],
    ),
  )
}

///|
// Read the live occupancy prefix through a narrow callback rather than copying
// 37,265 integers each animation frame or caching stale mutable road data.
#cfg(target="js")
fn town_water_ripples_draw(
  c : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  time : Double,
  reduced : Bool,
  roads : Array[Int32],
) -> Unit {
  guard roads.length() == 257 * 145 else { return }
  town_water_ripples_draw_ffi(c, width, height, time, reduced, (x0, y0, x1, y1) => {
    roads[y1 * 257 + x1] -
    roads[y0 * 257 + x1] -
    roads[y1 * 257 + x0] +
    roads[y0 * 257 + x0] >
    0
  })
}
