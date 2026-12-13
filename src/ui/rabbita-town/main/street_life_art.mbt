///|
/// The existing resident roster supplies bodies. Cups, books and small gestures
/// communicate activity without names, dashboard badges or invented messages.
fn street_life_draw(
  c : @dom.CanvasRenderingContext2D,
  actors : Array[StreetLifeActor],
  depth : Int32,
  w : Int32,
  h : Int32,
) -> Unit {
  let reduced = golden_prefers_reduced_motion()
  let scale = (golden_valley_camera_zoom() * 0.26).min(0.92).max(0.32)
  for a in actors {
    if (a.point.0 + a.point.1).floor().to_int() != depth {
      continue
    }
    let sx = golden_screen_x(a.point.0, a.point.1, w)
    let sy = golden_screen_y(a.point.0, a.point.1, h)
    if sx < -80 ||
      sx > w.to_double() + 80 ||
      sy < -80 ||
      sy > h.to_double() + 100 {
      continue
    }
    let left = a.facing.0 - a.facing.1 < a.point.0 - a.point.1
    street_life_pose_begin(c, sy, a.pose == "rest")
    golden_draw_sprite_agent(
      c,
      sx,
      sy,
      scale,
      golden_valley_agent_sprite_path("resident", a.sprite),
      left,
      if a.pose == "walk" && !reduced {
        a.phase * 7
      } else {
        0
      },
      "",
      "",
      "",
      false,
      false,
    )
    c.restore()
    street_life_paint_activity(
      c,
      sx,
      sy,
      scale,
      a.pose,
      left,
      a.attentive,
      if reduced {
        0
      } else {
        street_life_clock.elapsed
      },
      reduced,
    )
  }
  if !actors.is_empty() {
    street_life_birds(c, depth, w, h, street_life_clock.elapsed, reduced)
  }
}

///|
fn street_life_pose_begin(
  c : @dom.CanvasRenderingContext2D,
  y : Double,
  seated : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_c : @bridge.V, v_y : @bridge.V, v_seated : @bridge.V) => {
        @bridge.call(v_c, "save", []) |> ignore
        if @bridge.truth(v_seated) {
          @bridge.call(v_c, "translate", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(5)),
            ),
          ])
          |> ignore
          @bridge.call(v_c, "scale", [@bridge.value(1), @bridge.value(0.8)])
          |> ignore
          @bridge.call(v_c, "translate", [
            @bridge.value(0),
            @bridge.value(-@bridge.number(v_y)),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(c), @bridge.value(y), @bridge.value(seated)],
    ),
  )
}

///|
fn street_life_paint_activity(
  c : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
  scale : Double,
  pose : String,
  left : Bool,
  attentive : Bool,
  time : Double,
  reduced : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_s : @bridge.V,
        v_pose : @bridge.V,
        v_left : @bridge.V,
        v_attentive : @bridge.V,
        v_t : @bridge.V,
        v_reduced : @bridge.V,
      ) => {
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "translate", [v_x, v_y]) |> ignore
        @bridge.call(v_c, "scale", [
          if @bridge.truth(v_left) {
            @bridge.value(-@bridge.number(v_s))
          } else {
            v_s
          },
          v_s,
        ])
        |> ignore
        @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_c, "lineJoin", @bridge.value("round")) |> ignore
        let v_line : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_color : @bridge.V,
          v_width : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [v_x, v_y]) |> ignore
          @bridge.call(v_c, "lineTo", [v_a, v_b]) |> ignore
          @bridge.put(v_c, "strokeStyle", v_color) |> ignore
          @bridge.put(v_c, "lineWidth", v_width) |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
          @bridge.missing
        })
        let v_poly : @bridge.V = @bridge.value((
          v_ps : @bridge.V,
          v_color : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_ps, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_307 : @bridge.V = arg_0
              let v_a : @bridge.V = @bridge.get(group_307, "0")
              let v_b : @bridge.V = @bridge.get(group_307, "1")
              if @bridge.truth(v_i) {
                @bridge.call(v_c, "lineTo", [v_a, v_b])
              } else {
                @bridge.call(v_c, "moveTo", [v_a, v_b])
              }
            }),
          ])
          |> ignore
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.put(v_c, "fillStyle", v_color) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        let v_lift : @bridge.V = if @bridge.truth(v_attentive) {
          @bridge.value(3)
        } else {
          @bridge.value(0)
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_pose, @bridge.value("coffee"))),
          ) {
          let v_sip : @bridge.V = if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_reduced)), () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_t) % @bridge.number(@bridge.value(14)),
                    ),
                    @bridge.value(10),
                    ">",
                  ),
                )
              }),
            ) {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_t) %
                                @bridge.number(@bridge.value(14)),
                              ),
                            ) -
                            @bridge.number(@bridge.value(10)),
                          ),
                        ) /
                        @bridge.number(@bridge.value(4)),
                      ),
                    ) *
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(7)),
            )
          } else {
            @bridge.value(0)
          }
          @bridge.call(v_c, "translate", [
            @bridge.value(10),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(30)))) -
              @bridge.number(v_sip),
            ),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(5))),
                @bridge.value(-@bridge.number(@bridge.value(7))),
              ]),
              @bridge.list([
                @bridge.value(5),
                @bridge.value(-@bridge.number(@bridge.value(7))),
              ]),
              @bridge.list([@bridge.value(4), @bridge.value(3)]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(4))),
                @bridge.value(3),
              ]),
            ]),
            @bridge.value("#fff3d9"),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.value(-@bridge.number(@bridge.value(5))),
            @bridge.value(-@bridge.number(@bridge.value(7))),
            @bridge.value(5),
            @bridge.value(-@bridge.number(@bridge.value(7))),
            @bridge.value("#698773"),
            @bridge.value(2),
          ])
          |> ignore
          @bridge.put(v_c, "strokeStyle", @bridge.value("#fff3d9")) |> ignore
          @bridge.put(v_c, "lineWidth", @bridge.value(2)) |> ignore
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "arc", [
            @bridge.value(5),
            @bridge.value(-@bridge.number(@bridge.value(2))),
            @bridge.value(3),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_pose, @bridge.value("read"))),
              () => @bridge.value(@bridge.equal(v_pose, @bridge.value("rest"))),
            ),
          ) {
          @bridge.call(v_c, "translate", [
            @bridge.value(2),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_pose, @bridge.value("rest"))),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(25)))
            } else {
              @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(29))),
                v_lift,
              )
            },
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(-@bridge.number(@bridge.value(6))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(-@bridge.number(@bridge.value(3))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(9),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(5),
              ]),
            ]),
            @bridge.value("#e9dcb9"),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(-@bridge.number(@bridge.value(3))),
              ]),
              @bridge.list([
                @bridge.value(11),
                @bridge.value(-@bridge.number(@bridge.value(6))),
              ]),
              @bridge.list([@bridge.value(11), @bridge.value(5)]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(9),
              ]),
            ]),
            @bridge.value("#fff4d8"),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(-@bridge.number(@bridge.value(3))),
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(9),
            @bridge.value("#8eaa86"),
            @bridge.value(1),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.value(3),
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(8),
            @bridge.value(-@bridge.number(@bridge.value(2))),
            @bridge.value("#8eaa86"),
            @bridge.value(1),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.value(3),
            @bridge.value(2),
            @bridge.value(8),
            @bridge.value(1),
            @bridge.value("#8eaa86"),
            @bridge.value(1),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.equal(v_pose, @bridge.value("walk"))),
              () => {
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_pose, @bridge.value("chat"))),
                  () => v_attentive,
                )
              },
            ),
          ) {
          let v_wave : @bridge.V = if @bridge.truth(v_reduced) {
            @bridge.value(0)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_t) * @bridge.number(@bridge.value(2.6)),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(2)),
            )
          }
          @bridge.invoke(v_line, [
            @bridge.value(11),
            @bridge.value(-@bridge.number(@bridge.value(29))),
            @bridge.value(17),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(33)))) -
              @bridge.number(v_wave),
            ),
            @bridge.value("#dec39e"),
            @bridge.value(3.5),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.value(17),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(33)))) -
              @bridge.number(v_wave),
            ),
            @bridge.value(18),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(37)))) -
              @bridge.number(v_wave),
            ),
            @bridge.value("#dec39e"),
            @bridge.value(3),
          ])
          |> ignore
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(x),
        @bridge.value(y),
        @bridge.value(scale),
        @bridge.value(pose),
        @bridge.value(left),
        @bridge.value(attentive),
        @bridge.value(time),
        @bridge.value(reduced),
      ],
    ),
  )
}

///|
/// A bird spends most of its time perched/pecking, then crosses to the other
/// side. The flight is continuous, bounded, and shares the paused scenery clock.
fn street_life_bird_position(
  time : Double,
  index : Int32,
) -> (Double, Double, Double) {
  let t = time.max(0) + index.to_double() * 13
  let cycle = (t / 32).floor().to_int()
  let phase = t - (t / 32).floor() * 32
  let (a, b) = if cycle % 2 == 0 { (-91.0, 30.0) } else { (30.0, -91.0) }
  if phase < 27 {
    return (a, 157 + index.to_double() * 5, 0)
  }
  let u = (phase - 27) / 5
  (
    a + (b - a) * u,
    157 + index.to_double() * 5 - @math.sin(u * @math.PI) * 12,
    @math.sin(u * @math.PI) * 20,
  )
}

///|
fn street_life_birds(
  c : @dom.CanvasRenderingContext2D,
  depth : Int32,
  w : Int32,
  h : Int32,
  time : Double,
  reduced : Bool,
) -> Unit {
  guard town_landmark_find("center") is Some(l) else { return }
  for i in 0..<2 {
    let (x, z, altitude) = street_life_bird_position(time, i)
    let p = town_landmark_at(l, x, z)
    if (p.x + p.y).floor().to_int() != depth {
      continue
    }
    let scale = l.elevation * golden_valley_camera_zoom()
    street_life_paint_bird(
      c,
      golden_screen_x(p.x, p.y, w),
      golden_screen_y(p.x, p.y, h),
      scale,
      altitude,
      time + i.to_double(),
      reduced,
    )
  }
}

///|
fn street_life_paint_bird(
  c : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
  scale : Double,
  altitude : Double,
  time : Double,
  reduced : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_s : @bridge.V,
        v_alt : @bridge.V,
        v_t : @bridge.V,
        v_reduced : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_s, @bridge.value(0.4), "<")),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "translate", [v_x, v_y]) |> ignore
        @bridge.call(v_c, "scale", [v_s, v_s]) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("rgba(42,76,62,.16)"))
        |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "ellipse", [
          @bridge.value(3),
          @bridge.value(2),
          @bridge.value(5),
          @bridge.value(1.8),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.call(v_c, "translate", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(v_alt)),
        ])
        |> ignore
        let v_peck : @bridge.V = if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_reduced)), () => {
                @bridge.value(@bridge.compare(v_alt, @bridge.value(1), "<"))
              }),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_t) % @bridge.number(@bridge.value(7)),
                    ),
                    @bridge.value(0.6),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.value(2)
        } else {
          @bridge.value(0)
        }
        @bridge.put(v_c, "fillStyle", @bridge.value("#6f8c8c")) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "ellipse", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(3))),
          @bridge.value(4.2),
          @bridge.value(2.8),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#edf0d9")) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "arc", [
          @bridge.value(3),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(5))), v_peck),
          @bridge.value(2.4),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#c99852")) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "moveTo", [
          @bridge.value(4),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(5))), v_peck),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(7),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(4))), v_peck),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(4),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(3))), v_peck),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#365254")) |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(3.4),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(5))), v_peck),
          @bridge.value(0.8),
          @bridge.value(0.8),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_alt, @bridge.value(1), ">")),
          ) {
          let v_f : @bridge.V = if @bridge.truth(v_reduced) {
            @bridge.value(0)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_t) * @bridge.number(@bridge.value(12)),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(5)),
            )
          }
          @bridge.put(v_c, "fillStyle", @bridge.value("#d6e2d6")) |> ignore
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [
            @bridge.value(-@bridge.number(@bridge.value(2))),
            @bridge.value(-@bridge.number(@bridge.value(4))),
          ])
          |> ignore
          @bridge.call(v_c, "lineTo", [
            @bridge.value(-@bridge.number(@bridge.value(10))),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(6)))) -
              @bridge.number(v_f),
            ),
          ])
          |> ignore
          @bridge.call(v_c, "lineTo", [
            @bridge.value(1),
            @bridge.value(-@bridge.number(@bridge.value(2))),
          ])
          |> ignore
          @bridge.call(v_c, "lineTo", [
            @bridge.value(7),
            @bridge.add(@bridge.value(-@bridge.number(@bridge.value(9))), v_f),
          ])
          |> ignore
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(x),
        @bridge.value(y),
        @bridge.value(scale),
        @bridge.value(altitude),
        @bridge.value(time),
        @bridge.value(reduced),
      ],
    ),
  )
}
