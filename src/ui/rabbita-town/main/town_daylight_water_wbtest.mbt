///|
test "water shading preserves land and distinguishes banks from the center" {
  let water = Array::make(25, false)
  for y in 1..<4 {
    for x in 1..<4 {
      water[y * 5 + x] = true
    }
  }
  let original = water.copy()
  let d = town_water_distances(water, 5, 5)
  assert_eq(water, original)
  assert_eq(d[12], 2.0)
  assert_eq(d[6], 1.0)
  assert_eq(d[0], 0.0)
  for i, wet in water {
    assert_eq(d[i] > 0, wet)
  }
  assert_eq(town_water_distances([true], 1, 1), [32.0])
  assert_eq(town_water_distances([], 0, 0), [])
  assert_eq(town_water_distances([true], 2, 2), [])
}

///|
test "sunny materials retain contrast and breeze is bounded and can be stopped" {
  assert_eq(town_daylight_color("grass"), "#abd85e")
  assert_true(town_daylight_color("shallow") != town_daylight_color("water"))
  assert_true(town_daylight_color("deep") != town_daylight_color("water"))
  for i in 0..<200 {
    let time = i.to_double() * 0.37
    assert_eq(town_breeze(time, 0.4, true), 0.0)
    assert_true(town_breeze(time, 0.4, false).abs() <= 0.42)
  }
}

///|
fn sunny_water_test_install() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__sunnyWaterTestOld",
          @bridge.object([
            ("document", @bridge.get(@bridge.global("globalThis"), "document")),
            ("Path2D", @bridge.get(@bridge.global("globalThis"), "Path2D")),
            (
              "water",
              @bridge.get(@bridge.global("globalThis"), "__townSunnyWater"),
            ),
            (
              "labels",
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceLabels",
              ),
            ),
            (
              "camera",
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyCamera",
              ),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "Path2D",
          @bridge.factory(arguments => {
            let instance_234 = @bridge.call(
              @bridge.global("Object"),
              "create",
              [@bridge.get(@bridge.global("Object"), "prototype")],
            )
            @bridge.put(
              instance_234,
              "rect",
              @bridge.variadic(
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.call(@bridge.get(instance_234, "runs"), "push", [v_r])
                  |> ignore
                  @bridge.missing
                }),
              ),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_234, "runs", @bridge.list([])) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_234
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.object([
            (
              "createElement",
              @bridge.value(() => {
                let v_canvas : @bridge.V = @bridge.object([])
                @bridge.put(
                  v_canvas,
                  "getContext",
                  @bridge.value(() => {
                    @bridge.object([
                      (
                        "createImageData",
                        @bridge.value((v_w : @bridge.V, v_h : @bridge.V) => {
                          return @bridge.object([
                            (
                              "data",
                              @bridge.construct(
                                @bridge.global("Uint8ClampedArray"),
                                [
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.value(
                                        @bridge.number(v_w) *
                                        @bridge.number(v_h),
                                      ),
                                    ) *
                                    @bridge.number(@bridge.value(4)),
                                  ),
                                ],
                              ),
                            ),
                          ])
                        }),
                      ),
                      (
                        "putImageData",
                        @bridge.value((v_data : @bridge.V) => {
                          @bridge.put(
                            v_canvas,
                            "pixels",
                            @bridge.get(v_data, "data"),
                          )
                          |> ignore
                          @bridge.missing
                        }),
                      ),
                    ])
                  }),
                )
                |> ignore
                return v_canvas
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceLabels",
          @bridge.object([("rows", @bridge.list([@bridge.value("fixture")]))]),
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__townSunnyWater")
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn sunny_water_test_check() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_a : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__townSunnyWater",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_a, "canvas"), "width"),
                @bridge.value(1024),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_a, "canvas"), "height"),
                  @bridge.value(576),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_center : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(10)) *
              @bridge.number(@bridge.value(1024)),
            ),
            @bridge.value(10),
          ),
        ) *
        @bridge.number(@bridge.value(4)),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.get(@bridge.get(v_a, "canvas"), "pixels"),
                  @bridge.text(v_center),
                ),
                @bridge.value(110),
                ">=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_a, "canvas"), "pixels"),
                    @bridge.text(@bridge.add(v_center, @bridge.value(2))),
                  ),
                  @bridge.value(180),
                  "<=",
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                @bridge.get(@bridge.get(v_a, "mask"), "runs"),
                "length",
              ),
              @bridge.value(3),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      {
        let mut v_y : @bridge.V = @bridge.value(0)
        let mut first_331 = true
        while true {
          if first_331 {
            first_331 = false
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
              @bridge.value(@bridge.compare(v_y, @bridge.value(576), "<")),
            ) {
            break
          }
          let mut v_x : @bridge.V = @bridge.value(0)
          let mut first_353 = true
          while true {
            if first_353 {
              first_353 = false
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
                @bridge.value(@bridge.compare(v_x, @bridge.value(1024), "<")),
              ) {
              break
            }
            let v_wet : @bridge.V = @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_x, @bridge.value(4), ">=")),
                  () => {
                    @bridge.value(@bridge.compare(v_x, @bridge.value(16), "<"))
                  },
                ),
                () => {
                  @bridge.value(@bridge.compare(v_y, @bridge.value(4), ">="))
                },
              ),
              () => @bridge.value(@bridge.compare(v_y, @bridge.value(16), "<")),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(@bridge.get(v_a, "canvas"), "pixels"),
                          @bridge.text(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.value(
                                      @bridge.number(v_y) *
                                      @bridge.number(@bridge.value(1024)),
                                    ),
                                    v_x,
                                  ),
                                ) *
                                @bridge.number(@bridge.value(4)),
                              ),
                              @bridge.value(3),
                            ),
                          ),
                        ),
                        @bridge.value(0),
                        ">",
                      ),
                    ),
                    v_wet,
                  ),
                ),
              ) {
              return @bridge.value(false)
            }
          }
        }
      }
      return @bridge.call(
        @bridge.get(@bridge.get(v_a, "mask"), "runs"),
        "every",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_497 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_497, "0")
            let v_y : @bridge.V = @bridge.get(group_497, "1")
            let v_w : @bridge.V = @bridge.get(group_497, "2")
            let v_h : @bridge.V = @bridge.get(group_497, "3")
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_x, @bridge.value(1))),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_y, @bridge.value(1), ">="),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(@bridge.compare(v_y, @bridge.value(3), "<="))
                  },
                ),
                () => @bridge.value(@bridge.equal(v_w, @bridge.value(3))),
              ),
              () => @bridge.value(@bridge.equal(v_h, @bridge.value(1))),
            )
          }),
        ],
      )
    }),
    [],
  ).cast()
}

///|
fn sunny_water_test_remove() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_s : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__sunnyWaterTestOld",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_s, "document"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "Path2D",
          @bridge.get(v_s, "Path2D"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__townSunnyWater",
          @bridge.get(v_s, "water"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceLabels",
          @bridge.get(v_s, "labels"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
          @bridge.get(v_s, "camera"),
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__sunnyWaterTestOld")
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "water texture stays bounded and never colors land pixels" {
  sunny_water_test_install()
  assert_false(town_water_texture_ready())
  let wet = Array::make(256 * 144, false)
  for y in 1..<4 {
    for x in 1..<4 {
      wet[y * 256 + x] = true
    }
  }
  town_water_texture_prepare(town_water_distances(wet, 256, 144))
  let valid = sunny_water_test_check()
  let ready = town_water_texture_ready()
  sunny_water_test_remove()
  assert_true(valid)
  assert_true(ready)
}

///|
fn sunny_water_motion_context() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyCamera",
        @bridge.object([
          ("livingRoom", @bridge.value(true)),
          ("x", @bridge.value(0)),
          ("y", @bridge.value(0)),
          ("z", @bridge.value(1)),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__townSunnyWater",
        @bridge.object([
          ("mask", @bridge.construct(@bridge.global("Path2D"), [])),
          (
            "ripples",
            @bridge.list([
              @bridge.list([
                @bridge.value(4.5),
                @bridge.value(4.5),
                @bridge.value(0),
                @bridge.value(1),
              ]),
            ]),
          ),
        ]),
      )
      |> ignore
      return {
        let object_157 = @bridge.object([])
        @bridge.put(object_157, "points", @bridge.list([])) |> ignore
        @bridge.put(object_157, "save", @bridge.value(() => @bridge.missing))
        |> ignore
        @bridge.put(object_157, "restore", @bridge.value(() => @bridge.missing))
        |> ignore
        @bridge.put(
          object_157,
          "transform",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        @bridge.put(
          object_157,
          "clip",
          @bridge.value(() => {
            @bridge.call(@bridge.get(object_157, "points"), "push", [
              @bridge.value("clip"),
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          object_157,
          "beginPath",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        @bridge.put(
          object_157,
          "moveTo",
          @bridge.variadic(
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(@bridge.get(object_157, "points"), "push", [v_p])
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.put(
          object_157,
          "quadraticCurveTo",
          @bridge.variadic(
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(@bridge.get(object_157, "points"), "push", [v_p])
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.put(object_157, "stroke", @bridge.value(() => @bridge.missing))
        |> ignore
        @bridge.put(
          object_157,
          "drawImage",
          @bridge.value(() => {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("Animation must not repaint cached ground"),
              ]),
            )
          }),
        )
        |> ignore
        object_157
      }
    }),
    [],
  ).cast()
}

///|
fn sunny_water_motion_take(c : @dom.CanvasRenderingContext2D) -> String {
  @bridge.invoke(
    @bridge.value((v_c : @bridge.V) => {
      let v_result : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [@bridge.get(v_c, "points")],
      )
      @bridge.put(v_c, "points", @bridge.list([])) |> ignore
      return v_result
    }),
    [@bridge.value(c)],
  ).cast()
}

///|
test "water animates independently of ground cache and avoids roads" {
  sunny_water_test_install()
  let c = sunny_water_motion_context()
  let roads = Array::make(257 * 145, 0)
  town_water_ripples_draw(c, 800, 600, 0.0, false, roads)
  let first = sunny_water_motion_take(c)
  // The only ripple is outside this viewport. Do not even set a canvas clip.
  town_water_ripples_draw(c, 100, 100, 0.0, false, roads)
  let invisible = sunny_water_motion_take(c)
  town_water_ripples_draw(c, 800, 600, 2.0, false, roads)
  let later = sunny_water_motion_take(c)
  town_water_ripples_draw(c, 800, 600, 0.0, true, roads)
  let still = sunny_water_motion_take(c)
  town_water_ripples_draw(c, 800, 600, 2.0, true, roads)
  let still_later = sunny_water_motion_take(c)
  // Prefix sum for fully occupied road cells, including bridge approaches.
  for y in 0..<=144 {
    for x in 0..<=256 {
      roads[y * 257 + x] = x * y
    }
  }
  town_water_ripples_draw(c, 800, 600, 0.0, false, roads)
  let blocked = sunny_water_motion_take(c)
  town_water_ripples_draw(c, 800, 600, 0.0, false, [])
  let unavailable = sunny_water_motion_take(c)
  sunny_water_test_remove()
  assert_eq(invisible, "[]")
  assert_true(first.contains("clip") && first != later)
  assert_eq(still, still_later)
  assert_eq(blocked, "[]")
  assert_eq(unavailable, "[]")
}
