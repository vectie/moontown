///|
/// Each prop owns its hit area. A crowded or off-screen prop remains in the
/// location list without changing any other prop into a toolbar action.
fn street_place_hit(
  points : FixedArray[Double],
  i : Int32,
  width : Double,
  height : Double,
) -> Bool {
  let x = points[i * 2]
  let y = points[i * 2 + 1]
  guard x >= 24 && x <= width - 24 && y >= 84 && y <= height - 38 else {
    return false
  }
  for prev in 0..<i {
    if (points[prev * 2] - x).abs() < 46 &&
      (points[prev * 2 + 1] - y).abs() < 46 {
      return false
    }
  }
  true
}

///|
fn street_project_entries(width : Int32, height : Int32) -> Unit {
  let names = [
    "cafe",
    "events",
    "interior",
    "seat",
    "stories",
    street_factory.name,
  ]
  let points = FixedArray::make(names.length() * 2, 0.0)
  for i, name in names {
    guard street_courtyard_point(name) is Some(p) else { return }
    points[2 * i] = golden_screen_x(p.0, p.1, width)
    points[2 * i + 1] = golden_screen_y(p.0, p.1, height)
  }
  street_place_entries(points, width, height, street_place_hit)
}

///|
/// Browser-only conversion through the same shear as canvas drawing. No
/// layout measurements in the frame loop; writes only when positions change.
fn street_place_entries(
  points : FixedArray[Double],
  width : Int32,
  height : Int32,
  fits : (FixedArray[Double], Int32, Double, Double) -> Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_points : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_fits : @bridge.V,
      ) => {
        let mut v_h = v_h
        let v_nav : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".street-destinations")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_nav))) {
          return @bridge.missing
        }
        let v_camera : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        let v_display : @bridge.V = @bridge.get(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("energy-valley-canvas"),
          ]),
          "townProjection",
        )
        ({
          v_h = @bridge.or_else(@bridge.get(v_display, "height"), () => v_h)
          v_h
        })
        |> ignore
        let v_zoom : @bridge.V = @bridge.alternative(
          @bridge.get(v_camera, "z"),
          () => @bridge.value(1),
        )
        let v_on_street : @bridge.V = @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_camera, "streetOverview"))),
          () => {
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(1.35), ">="))
          },
        )
        let v_size : @bridge.V = @bridge.call(@bridge.global("Math"), "round", [
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(v_zoom) * @bridge.number(@bridge.value(24)),
            ),
            @bridge.value(
              @bridge.number(v_w) * @bridge.number(@bridge.value(0.45)),
            ),
            @bridge.value(
              @bridge.number(v_h) * @bridge.number(@bridge.value(0.39)),
            ),
          ]),
        ])
        let v_ids : @bridge.V = @bridge.list([
          @bridge.value("street-cafe"),
          @bridge.value("street-events"),
          @bridge.value("street-interior"),
          @bridge.value("street-seat"),
          @bridge.value("street-stories"),
          @bridge.value("street-factory"),
        ])
        let v_old_size : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(@bridge.get(v_nav, "dataset"), "size"),
        ])
        let v_preview : @bridge.V = @bridge.and_then(
          @bridge.value(@bridge.compare(v_old_size, @bridge.value(0), ">")),
          () => {
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyCanvasLifecycle",
              ),
              "zoomPresented",
            )
          },
        )
        let v_place : @bridge.V = @bridge.value((
          v_el : @bridge.V,
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_show : @bridge.V,
          arg_4 : @bridge.V,
        ) => {
          let v_scaled : @bridge.V = @bridge.defaulted(arg_4, () => {
            @bridge.value(false)
          })
          if @bridge.truth(@bridge.value(!@bridge.truth(v_el))) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(@bridge.get(v_el, "hidden"), v_show)),
            ) {
            @bridge.put(v_el, "hidden", @bridge.value(!@bridge.truth(v_show)))
            |> ignore
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_show))) {
            return @bridge.missing
          }
          let v_t : @bridge.V = @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("translate("),
                    @bridge.call(@bridge.global("Math"), "round", [v_x]),
                  ),
                  @bridge.value("px,"),
                ),
                @bridge.call(@bridge.global("Math"), "round", [v_y]),
              ),
              @bridge.value("px) translate(-50%,-50%)"),
            ),
            if @bridge.truth(@bridge.and_then(v_scaled, () => v_preview)) {
              @bridge.add(
                @bridge.add(
                  @bridge.value(" scale("),
                  @bridge.value(
                    @bridge.number(v_size) / @bridge.number(v_old_size),
                  ),
                ),
                @bridge.value(")"),
              )
            } else {
              @bridge.value("")
            },
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_el, "style"), "transform"),
                  v_t,
                ),
              ),
            ) {
            @bridge.put(@bridge.get(v_el, "style"), "transform", v_t) |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_el, "dataset"), "anchored"),
                ),
              ),
            ) {
            @bridge.put(
              @bridge.get(v_el, "dataset"),
              "anchored",
              @bridge.value("true"),
            )
            |> ignore
          }
          @bridge.missing
        })
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_preview)), () => {
              @bridge.value(!@bridge.equal(v_old_size, v_size))
            }),
          ) {
          @bridge.call(@bridge.get(v_nav, "style"), "setProperty", [
            @bridge.value("--booth"),
            @bridge.add(v_size, @bridge.value("px")),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_nav, "dataset"),
            "size",
            @bridge.invoke(@bridge.global("String"), [v_size]),
          )
          |> ignore
        }
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_1271 = true
          while true {
            if first_1271 {
              first_1271 = false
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
                  @bridge.compare(v_i, @bridge.get(v_ids, "length"), "<"),
                ),
              ) {
              break
            }
            let v_x : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "round",
              [
                @bridge.get(
                  v_points,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ],
            )
            let v_raw : @bridge.V = @bridge.get(
              v_points,
              @bridge.text(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(1),
                ),
              ),
            )
            let v_foot : @bridge.V = if @bridge.truth(v_display) {
              @bridge.call(v_display, "screenY", [v_x, v_raw])
            } else {
              v_raw
            }
            let v_y : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "round",
              [
                @bridge.value(
                  @bridge.number(v_foot) -
                  @bridge.number(
                    if @bridge.truth(
                        @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                      ) {
                      @bridge.value(
                        @bridge.number(v_size) *
                        @bridge.number(@bridge.value(0.51)),
                      )
                    } else if @bridge.truth(
                        @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
                      ) {
                      @bridge.value(72)
                    } else {
                      @bridge.value(14)
                    },
                  ),
                ),
              ],
            )
            @bridge.put(
              v_points,
              @bridge.text(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                ),
              ),
              v_x,
            )
            |> ignore
            @bridge.put(
              v_points,
              @bridge.text(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(1),
                ),
              ),
              v_y,
            )
            |> ignore
            let v_el : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [@bridge.get(v_ids, @bridge.text(v_i))],
            )
            let mut v_show : @bridge.V = @bridge.and_then(v_on_street, () => {
              @bridge.invoke(v_fits, [v_points, v_i, v_w, v_h])
            })
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(!@bridge.truth(v_show)),
                            () => v_on_street,
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_i, @bridge.value(0), ">"),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_x, @bridge.value(24), ">"),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_x,
                            @bridge.value(
                              @bridge.number(v_w) -
                              @bridge.number(@bridge.value(24)),
                            ),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_y, @bridge.value(84), ">"),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_y,
                        @bridge.value(
                          @bridge.number(v_h) -
                          @bridge.number(@bridge.value(38)),
                        ),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              for
                item_1742 in @bridge.entries(
                  @bridge.list([
                    @bridge.list([@bridge.value(46), @bridge.value(0)]),
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(46))),
                      @bridge.value(0),
                    ]),
                    @bridge.list([@bridge.value(0), @bridge.value(46)]),
                    @bridge.list([
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(46))),
                    ]),
                  ]),
                ) {
                let group_1752 : @bridge.V = item_1742
                let v_dx : @bridge.V = @bridge.get(group_1752, "0")
                let v_dy : @bridge.V = @bridge.get(group_1752, "1")
                @bridge.put(
                  v_points,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.add(v_x, v_dx),
                )
                |> ignore
                @bridge.put(
                  v_points,
                  @bridge.text(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                      ),
                      @bridge.value(1),
                    ),
                  ),
                  @bridge.add(v_y, v_dy),
                )
                |> ignore
                if @bridge.truth(
                    @bridge.invoke(v_fits, [v_points, v_i, v_w, v_h]),
                  ) {
                  ({
                    v_show = @bridge.value(true)
                    v_show
                  })
                  |> ignore
                  break
                }
              }
            }
            @bridge.invoke(v_place, [
              v_el,
              @bridge.get(
                v_points,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
              @bridge.get(
                v_points,
                @bridge.text(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(1),
                  ),
                ),
              ),
              v_show,
              @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
            ])
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_show))) {
              @bridge.put(
                v_points,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(1000))),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
              ) {
              let v_frame : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("street-window")],
              )
              if @bridge.truth(v_frame) {
                @bridge.invoke(v_place, [
                  v_frame,
                  @bridge.add(
                    v_x,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.compare(
                                    v_x,
                                    @bridge.add(
                                      @bridge.value(
                                        @bridge.number(v_size) *
                                        @bridge.number(@bridge.value(0.85)),
                                      ),
                                      @bridge.value(16),
                                    ),
                                    ">",
                                  ),
                                ),
                              ) {
                              @bridge.value(-@bridge.number(@bridge.value(1)))
                            } else {
                              @bridge.value(1)
                            },
                          ) *
                          @bridge.number(v_size),
                        ),
                      ) *
                      @bridge.number(@bridge.value(0.55)),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(v_foot) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_size) *
                        @bridge.number(@bridge.value(0.36)),
                      ),
                    ),
                  ),
                  v_show,
                  @bridge.value(true),
                ])
                |> ignore
              }
            }
          }
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_nav, "dataset"), "layout"),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(v_nav, "dataset"),
            "layout",
            @bridge.value("world"),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(points),
        @bridge.value(width),
        @bridge.value(height),
        @bridge.value(fits),
      ],
    ),
  )
}
