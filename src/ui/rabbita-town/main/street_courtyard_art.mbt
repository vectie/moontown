///|
/// All furniture uses the landmark's east/south/elevation basis. The renderer
/// consumes geometry; it cannot change routes, content permissions or models.
let street_courtyard_props : Array[(String, Double, Double)] = [
  ("canopy", -144, 49),
  ("blossom", -100, 202),
  ("canopy", 46, 52),
  ("blossom", 126, 49),
  ("canopy", 125, 198),
  ("canopy", 153, 186),
  ("bed", -91, 174),
  ("bed", -100, 192),
  ("bed", 42, 86),
  ("bed", 104, 88),
  ("bed", 100, 184),
  ("bed", 133, 176),
  ("bed", 35, 191),
  ("cafe", -75, 110),
  ("pot", -48, 104),
  ("table", -15, 120),
  ("seat", -15, 140),
  ("seat", 95, 147),
  ("board", 55, 118),
  ("events", 100, 118),
  ("pot", 120, 130),
  ("bed", 101, 104),
  ("flowers", 45, 164),
  ("flowers", -93, 151),
  ("flowers", 132, 161),
]

///|
fn street_courtyard_basis(width : Int32, height : Int32) -> Array[Double]? {
  guard town_landmark_find("center") is Some(l) else { return None }
  let z = golden_valley_camera_zoom()
  Some([
    golden_screen_x(l.origin.x, l.origin.y, width),
    golden_screen_y(l.origin.x, l.origin.y, height),
    32.0 * (l.east.x - l.east.y) * z,
    16.0 * (l.east.x + l.east.y) * z,
    32.0 * (l.south.x - l.south.y) * z,
    16.0 * (l.south.x + l.south.y) * z,
    l.elevation * z,
  ])
}

///|
fn street_courtyard_draw_ground(
  c : @dom.CanvasRenderingContext2D,
  w : Int32,
  h : Int32,
) -> Unit {
  guard street_courtyard_basis(w, h) is Some(basis) else { return }
  let paths : Array[Array[Double]] = []
  if street_spawn() is Some(gate) &&
    street_courtyard_point("seat") is Some(seat) {
    paths.push([
      golden_screen_x(gate.0, gate.1, w),
      golden_screen_y(gate.0, gate.1, h),
      golden_screen_x(seat.0, seat.1, w),
      golden_screen_y(seat.0, seat.1, h),
    ])
  }
  street_paint_terrace(c, Json(basis).stringify(), Json(paths).stringify())
}

///|
fn street_courtyard_draw_depth(
  c : @dom.CanvasRenderingContext2D,
  depth : Int32,
  w : Int32,
  h : Int32,
) -> Unit {
  guard town_landmark_find("center") is Some(l) &&
    street_courtyard_basis(w, h) is Some(basis) else {
    return
  }
  if basis[0] < -300 * basis[6] ||
    basis[0] > w.to_double() + 300 * basis[6] ||
    basis[1] < -300 * basis[6] ||
    basis[1] > h.to_double() + 300 * basis[6] {
    return
  }
  for (kind, x, z) in street_courtyard_props {
    let p = town_landmark_at(l, x, z)
    if (p.x + p.y).floor().to_int() == depth {
      street_paint_furniture(
        c,
        Json(basis).stringify(),
        kind,
        x,
        z,
        golden_prefers_reduced_motion(),
        street_life_clock.elapsed,
      )
    }
  }
}

///|
fn street_paint_terrace(
  c : @dom.CanvasRenderingContext2D,
  raw : String,
  paths : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_c : @bridge.V, v_raw : @bridge.V, v_paths : @bridge.V) => {
        let group_23 : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [v_raw],
        )
        let v_ox : @bridge.V = @bridge.get(group_23, "0")
        let v_oy : @bridge.V = @bridge.get(group_23, "1")
        let v_ex : @bridge.V = @bridge.get(group_23, "2")
        let v_ey : @bridge.V = @bridge.get(group_23, "3")
        let v_sx : @bridge.V = @bridge.get(group_23, "4")
        let v_sy : @bridge.V = @bridge.get(group_23, "5")
        let v_v : @bridge.V = @bridge.get(group_23, "6")
        let v_p : @bridge.V = @bridge.value((v_x : @bridge.V, v_z : @bridge.V) => {
          @bridge.list([
            @bridge.add(
              @bridge.add(
                v_ox,
                @bridge.value(@bridge.number(v_x) * @bridge.number(v_ex)),
              ),
              @bridge.value(@bridge.number(v_z) * @bridge.number(v_sx)),
            ),
            @bridge.add(
              @bridge.add(
                v_oy,
                @bridge.value(@bridge.number(v_x) * @bridge.number(v_ey)),
              ),
              @bridge.value(@bridge.number(v_z) * @bridge.number(v_sy)),
            ),
          ])
        })
        let v_polygon : @bridge.V = @bridge.value((
          v_ps : @bridge.V,
          v_fill : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_ps, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_151 : @bridge.V = arg_0
              let v_x : @bridge.V = @bridge.get(group_151, "0")
              let v_z : @bridge.V = @bridge.get(group_151, "1")
              let v_q : @bridge.V = @bridge.invoke(v_p, [v_x, v_z])
              (if @bridge.truth(v_i) {
                @bridge.call(
                  v_c,
                  "lineTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_q]),
                  ]),
                )
              } else {
                @bridge.call(
                  v_c,
                  "moveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_q]),
                  ]),
                )
              })
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.put(v_c, "fillStyle", v_fill) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
        @bridge.invoke(v_polygon, [
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(115))),
              @bridge.value(94),
            ]),
            @bridge.list([@bridge.value(125), @bridge.value(94)]),
            @bridge.list([@bridge.value(125), @bridge.value(158)]),
            @bridge.list([@bridge.value(112), @bridge.value(172)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(100))),
              @bridge.value(172),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(115))),
              @bridge.value(155),
            ]),
          ]),
          @bridge.value("#a9ca78"),
        ])
        |> ignore
        @bridge.invoke(v_polygon, [
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(100))),
              @bridge.value(97),
            ]),
            @bridge.list([@bridge.value(115), @bridge.value(97)]),
            @bridge.list([@bridge.value(115), @bridge.value(152)]),
            @bridge.list([@bridge.value(100), @bridge.value(161)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(90))),
              @bridge.value(161),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(100))),
              @bridge.value(150),
            ]),
          ]),
          @bridge.value("#f4e8cb"),
        ])
        |> ignore
        for
          item_508 in @bridge.entries(
            @bridge.call(@bridge.global("JSON"), "parse", [v_paths]),
          ) {
          let group_518 : @bridge.V = item_508
          let v_x : @bridge.V = @bridge.get(group_518, "0")
          let v_y : @bridge.V = @bridge.get(group_518, "1")
          let v_a : @bridge.V = @bridge.get(group_518, "2")
          let v_b : @bridge.V = @bridge.get(group_518, "3")
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [v_x, v_y]) |> ignore
          @bridge.call(v_c, "lineTo", [v_a, v_b]) |> ignore
          @bridge.put(
            v_c,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_v) * @bridge.number(@bridge.value(8)),
              ),
            ]),
          )
          |> ignore
          @bridge.put(v_c, "strokeStyle", @bridge.value("#e9ddc3")) |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_v, @bridge.value(0.65), ">")),
          ) {
          @bridge.put(
            v_c,
            "strokeStyle",
            @bridge.value("rgba(146,137,106,.15)"),
          )
          |> ignore
          @bridge.put(v_c, "lineWidth", @bridge.value(0.7)) |> ignore
          {
            let mut v_x : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(80)),
            )
            let mut first_722 = true
            while true {
              if first_722 {
                first_722 = false
              } else {
                ({
                  v_x = @bridge.add(v_x, @bridge.value(20))
                  v_x
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_x, @bridge.value(115), "<")),
                ) {
                break
              }
              @bridge.call(v_c, "beginPath", []) |> ignore
              @bridge.call(
                v_c,
                "moveTo",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_p, [v_x, @bridge.value(98)]),
                  ]),
                ]),
              )
              |> ignore
              @bridge.call(
                v_c,
                "lineTo",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_p, [v_x, @bridge.value(153)]),
                  ]),
                ]),
              )
              |> ignore
              @bridge.call(v_c, "stroke", []) |> ignore
            }
          }
          for
            item_819 in @bridge.entries(
              @bridge.list([
                @bridge.value(116),
                @bridge.value(136),
                @bridge.value(153),
              ]),
            ) {
            let v_z : @bridge.V = item_819
            @bridge.call(v_c, "beginPath", []) |> ignore
            @bridge.call(
              v_c,
              "moveTo",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.invoke(v_p, [
                    @bridge.value(-@bridge.number(@bridge.value(98))),
                    v_z,
                  ]),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(
              v_c,
              "lineTo",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.invoke(v_p, [@bridge.value(112), v_z]),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(v_c, "stroke", []) |> ignore
          }
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(c), @bridge.value(raw), @bridge.value(paths)],
    ),
  )
}

///|
/// Low-poly volumes and a shared sunlight direction, rather than mixed-angle
/// sprite furniture. Object dimensions are illustrative for street readability.
fn street_paint_furniture(
  c : @dom.CanvasRenderingContext2D,
  raw : String,
  kind : String,
  x : Double,
  z : Double,
  reduced : Bool,
  time : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_raw : @bridge.V,
        v_kind : @bridge.V,
        v_x : @bridge.V,
        v_z : @bridge.V,
        v_reduced : @bridge.V,
        v_time : @bridge.V,
      ) => {
        let group_39 : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [v_raw],
        )
        let v_ox : @bridge.V = @bridge.get(group_39, "0")
        let v_oy : @bridge.V = @bridge.get(group_39, "1")
        let v_ex : @bridge.V = @bridge.get(group_39, "2")
        let v_ey : @bridge.V = @bridge.get(group_39, "3")
        let v_sx : @bridge.V = @bridge.get(group_39, "4")
        let v_sy : @bridge.V = @bridge.get(group_39, "5")
        let v_v : @bridge.V = @bridge.get(group_39, "6")
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_v, @bridge.value(0.1), "<")),
          ) {
          return @bridge.missing
        }
        let v_p : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          arg_2 : @bridge.V,
        ) => {
          let v_h : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
          @bridge.list([
            @bridge.add(
              @bridge.add(
                v_ox,
                @bridge.value(
                  @bridge.number(@bridge.add(v_x, v_a)) * @bridge.number(v_ex),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.add(v_z, v_b)) * @bridge.number(v_sx),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    v_oy,
                    @bridge.value(
                      @bridge.number(@bridge.add(v_x, v_a)) *
                      @bridge.number(v_ey),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.add(v_z, v_b)) * @bridge.number(v_sy),
                  ),
                ),
              ) -
              @bridge.number(
                @bridge.value(@bridge.number(v_h) * @bridge.number(v_v)),
              ),
            ),
          ])
        })
        let v_poly : @bridge.V = @bridge.value((
          v_points : @bridge.V,
          v_color : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_points, "forEach", [
            @bridge.value((v_q : @bridge.V, v_i : @bridge.V) => {
              if @bridge.truth(v_i) {
                @bridge.call(
                  v_c,
                  "lineTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_q]),
                  ]),
                )
              } else {
                @bridge.call(
                  v_c,
                  "moveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_q]),
                  ]),
                )
              }
            }),
          ])
          |> ignore
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.put(v_c, "fillStyle", v_color) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        let v_line : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_color : @bridge.V,
          arg_3 : @bridge.V,
        ) => {
          let v_width : @bridge.V = @bridge.defaulted(arg_3, () => {
            @bridge.value(1)
          })
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(
            v_c,
            "moveTo",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_a]),
            ]),
          )
          |> ignore
          @bridge.call(
            v_c,
            "lineTo",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_b]),
            ]),
          )
          |> ignore
          @bridge.put(v_c, "strokeStyle", v_color) |> ignore
          @bridge.put(
            v_c,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.45),
              @bridge.value(@bridge.number(v_width) * @bridge.number(v_v)),
            ]),
          )
          |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
          @bridge.missing
        })
        let v_box : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_w : @bridge.V,
          v_d : @bridge.V,
          v_h : @bridge.V,
          arg_5 : @bridge.V,
          arg_6 : @bridge.V,
          arg_7 : @bridge.V,
        ) => {
          let v_top : @bridge.V = @bridge.defaulted(arg_5, () => {
            @bridge.value("#e6d7b7")
          })
          let v_left : @bridge.V = @bridge.defaulted(arg_6, () => {
            @bridge.value("#9c9777")
          })
          let v_right : @bridge.V = @bridge.defaulted(arg_7, () => {
            @bridge.value("#c2b593")
          })
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [v_a, v_b]),
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), v_b]),
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), v_b, v_h]),
              @bridge.invoke(v_p, [v_a, v_b, v_h]),
            ]),
            v_left,
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), v_b]),
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), @bridge.add(v_b, v_d)]),
              @bridge.invoke(v_p, [
                @bridge.add(v_a, v_w),
                @bridge.add(v_b, v_d),
                v_h,
              ]),
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), v_b, v_h]),
            ]),
            v_right,
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [v_a, v_b, v_h]),
              @bridge.invoke(v_p, [@bridge.add(v_a, v_w), v_b, v_h]),
              @bridge.invoke(v_p, [
                @bridge.add(v_a, v_w),
                @bridge.add(v_b, v_d),
                v_h,
              ]),
              @bridge.invoke(v_p, [v_a, @bridge.add(v_b, v_d), v_h]),
            ]),
            v_top,
          ])
          |> ignore
          @bridge.missing
        })
        let v_disc : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_h : @bridge.V,
          v_rx : @bridge.V,
          v_ry : @bridge.V,
          v_color : @bridge.V,
        ) => {
          let v_q : @bridge.V = @bridge.invoke(v_p, [v_a, v_b, v_h])
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "ellipse", [
            @bridge.get(v_q, @bridge.text(@bridge.value(0))),
            @bridge.get(v_q, @bridge.text(@bridge.value(1))),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.1),
              @bridge.value(@bridge.number(v_rx) * @bridge.number(v_v)),
            ]),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.1),
              @bridge.value(@bridge.number(v_ry) * @bridge.number(v_v)),
            ]),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.put(v_c, "fillStyle", v_color) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        let v_shadow : @bridge.V = @bridge.value((v_r : @bridge.V) => {
          let v_q : @bridge.V = @bridge.invoke(v_p, [
            @bridge.value(0),
            @bridge.value(0),
          ])
          let v_rx : @bridge.V = @bridge.value(
            @bridge.number(v_r) * @bridge.number(v_v),
          )
          let v_dy : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_r) * @bridge.number(v_v)),
            ) *
            @bridge.number(@bridge.value(0.48)),
          )
          let v_footprint : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.65))),
              @bridge.value(-@bridge.number(@bridge.value(0.12))),
            ]),
            @bridge.list([
              @bridge.value(0.42),
              @bridge.value(-@bridge.number(@bridge.value(0.23))),
            ]),
            @bridge.list([@bridge.value(0.83), @bridge.value(0.2)]),
            @bridge.list([@bridge.value(0.35), @bridge.value(0.43)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.48))),
              @bridge.value(0.25),
            ]),
          ])
          @bridge.invoke(v_poly, [
            @bridge.call(v_footprint, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_997 : @bridge.V = arg_0
                let v_a : @bridge.V = @bridge.get(group_997, "0")
                let v_b : @bridge.V = @bridge.get(group_997, "1")
                @bridge.list([
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                      @bridge.value(@bridge.number(v_a) * @bridge.number(v_rx)),
                    ),
                    @bridge.value(
                      @bridge.number(v_dy) * @bridge.number(@bridge.value(0.48)),
                    ),
                  ),
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                      @bridge.value(@bridge.number(v_b) * @bridge.number(v_rx)),
                    ),
                    @bridge.value(
                      @bridge.number(v_dy) * @bridge.number(@bridge.value(0.3)),
                    ),
                  ),
                ])
              }),
            ]),
            @bridge.value("rgba(56,96,76,.15)"),
          ])
          |> ignore
          @bridge.invoke(v_disc, [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_r) * @bridge.number(@bridge.value(0.35)),
            ),
            @bridge.value(
              @bridge.number(v_r) * @bridge.number(@bridge.value(0.1)),
            ),
            @bridge.value("rgba(56,96,76,.13)"),
          ])
          |> ignore
          @bridge.missing
        })
        let v_leaf : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_h : @bridge.V,
          v_rx : @bridge.V,
          v_ry : @bridge.V,
          v_color : @bridge.V,
        ) => {
          let v_q : @bridge.V = @bridge.invoke(v_p, [v_a, v_b, v_h])
          let v_points : @bridge.V = @bridge.list([])
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_1179 = true
            while true {
              if first_1179 {
                first_1179 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(11), "<")),
                ) {
                break
              }
              let v_angle : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_i) *
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ),
                      ),
                    ) *
                    @bridge.number(@bridge.value(2)),
                  ),
                ) /
                @bridge.number(@bridge.value(11)),
              )
              let v_r : @bridge.V = @bridge.add(
                @bridge.value(0.9),
                @bridge.value(
                  @bridge.number(@bridge.value(0.12)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(v_i) *
                              @bridge.number(@bridge.value(4.7)),
                            ),
                            @bridge.value(
                              @bridge.number(v_a) *
                              @bridge.number(@bridge.value(0.3)),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(v_b) *
                            @bridge.number(@bridge.value(0.7)),
                          ),
                        ),
                        v_x,
                      ),
                    ]),
                  ),
                ),
              )
              @bridge.call(v_points, "push", [
                @bridge.list([
                  @bridge.add(
                    @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.call(@bridge.global("Math"), "cos", [
                                  v_angle,
                                ]),
                              ) *
                              @bridge.number(v_rx),
                            ),
                          ) *
                          @bridge.number(v_v),
                        ),
                      ) *
                      @bridge.number(v_r),
                    ),
                  ),
                  @bridge.add(
                    @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.call(@bridge.global("Math"), "sin", [
                                  v_angle,
                                ]),
                              ) *
                              @bridge.number(v_ry),
                            ),
                          ) *
                          @bridge.number(v_v),
                        ),
                      ) *
                      @bridge.number(v_r),
                    ),
                  ),
                ]),
              ])
              |> ignore
            }
          }
          @bridge.invoke(v_poly, [v_points, v_color]) |> ignore
          @bridge.missing
        })
        if @bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("blossom"),
                @bridge.value("canopy"),
                @bridge.value("bed"),
                @bridge.value("seat"),
              ]),
              "includes",
              [v_kind],
            ),
          ) {
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_v, @bridge.value(0.26), "<")),
            ) {
            return @bridge.missing
          }
          let mut v_atlas : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moonTownGarden",
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_atlas))) {
            ({
              v_atlas = @bridge.put(
                @bridge.global("globalThis"),
                "__moonTownGarden",
                @bridge.construct(@bridge.global("Image"), []),
              )
              v_atlas
            })
            |> ignore
            @bridge.put(
              v_atlas,
              "src",
              @bridge.get(
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.value("./street-garden.webp"),
                  @bridge.get(@bridge.global("document"), "baseURI"),
                ]),
                "href",
              ),
            )
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_atlas, "naturalWidth")) {
            let v_tree : @bridge.V = @bridge.alternative(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("canopy"))),
              () => {
                @bridge.value(@bridge.equal(v_kind, @bridge.value("blossom")))
              },
            )
            let v_size : @bridge.V = @bridge.value(
              @bridge.number(v_v) *
              @bridge.number(
                if @bridge.truth(v_tree) {
                  @bridge.add(
                    @bridge.value(105),
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "abs", [v_x]),
                      ) %
                      @bridge.number(@bridge.value(37)),
                    ),
                  )
                } else if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value("seat"))),
                  ) {
                  @bridge.value(57)
                } else {
                  @bridge.value(46)
                },
              ),
            )
            let group_1763 : @bridge.V = @bridge.invoke(v_p, [
              @bridge.value(0),
              @bridge.value(0),
            ])
            let v_bx : @bridge.V = @bridge.get(group_1763, "0")
            let v_by : @bridge.V = @bridge.get(group_1763, "1")
            @bridge.call(v_c, "save", []) |> ignore
            @bridge.invoke(v_shadow, [
              if @bridge.truth(v_tree) {
                @bridge.value(58)
              } else {
                @bridge.value(18)
              },
            ])
            |> ignore
            @bridge.call(v_c, "drawImage", [
              v_atlas,
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(v_kind, @bridge.value("blossom")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(v_kind, @bridge.value("seat")),
                      )
                    },
                  ),
                ) {
                @bridge.value(384)
              } else {
                @bridge.value(0)
              },
              if @bridge.truth(v_tree) {
                @bridge.value(0)
              } else {
                @bridge.value(384)
              },
              @bridge.value(384),
              @bridge.value(384),
              @bridge.value(
                @bridge.number(v_bx) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_size) * @bridge.number(@bridge.value(0.5)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_by) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_size) *
                    @bridge.number(
                      if @bridge.truth(v_tree) {
                        @bridge.value(0.92)
                      } else if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_kind, @bridge.value("bed")),
                          ),
                        ) {
                        @bridge.value(0.74)
                      } else {
                        @bridge.value(0.84)
                      },
                    ),
                  ),
                ),
              ),
              v_size,
              v_size,
            ])
            |> ignore
            @bridge.call(v_c, "restore", []) |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_kind, @bridge.value("seat"))),
            ) {
            return @bridge.missing
          }
        }
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.put(v_c, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("cafe"))),
          ) {
          @bridge.invoke(v_shadow, [@bridge.value(35)]) |> ignore
          @bridge.invoke(v_box, [
            @bridge.value(-@bridge.number(@bridge.value(18))),
            @bridge.value(-@bridge.number(@bridge.value(9))),
            @bridge.value(36),
            @bridge.value(18),
            @bridge.value(20),
            @bridge.value("#e9d9b8"),
            @bridge.value("#a99370"),
            @bridge.value("#c5b38e"),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(15))),
                @bridge.value(10),
                @bridge.value(9),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(15),
                @bridge.value(10),
                @bridge.value(9),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(15),
                @bridge.value(10),
                @bridge.value(18),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(15))),
                @bridge.value(10),
                @bridge.value(18),
              ]),
            ]),
            @bridge.value("#425c50"),
          ])
          |> ignore
          let v_tending : @bridge.V = if @bridge.truth(v_reduced) {
            @bridge.value(0)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_time) * @bridge.number(@bridge.value(0.55)),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(2)),
            )
          }
          @bridge.invoke(v_disc, [
            @bridge.add(@bridge.value(4), v_tending),
            @bridge.value(9),
            @bridge.value(17),
            @bridge.value(3.2),
            @bridge.value(3.2),
            @bridge.value("#d4b38a"),
          ])
          |> ignore
          @bridge.invoke(v_disc, [
            @bridge.add(@bridge.value(4), v_tending),
            @bridge.value(9),
            @bridge.value(19),
            @bridge.value(3.5),
            @bridge.value(2),
            @bridge.value("#625b45"),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                v_tending,
                @bridge.value(9),
                @bridge.value(10),
              ]),
              @bridge.invoke(v_p, [
                @bridge.add(@bridge.value(8), v_tending),
                @bridge.value(9),
                @bridge.value(10),
              ]),
              @bridge.invoke(v_p, [
                @bridge.add(@bridge.value(7), v_tending),
                @bridge.value(9),
                @bridge.value(15),
              ]),
              @bridge.invoke(v_p, [
                @bridge.add(@bridge.value(1), v_tending),
                @bridge.value(9),
                @bridge.value(15),
              ]),
            ]),
            @bridge.value("#c9d4af"),
          ])
          |> ignore
          @bridge.invoke(v_box, [
            @bridge.value(-@bridge.number(@bridge.value(19))),
            @bridge.value(8),
            @bridge.value(38),
            @bridge.value(6),
            @bridge.value(9),
            @bridge.value("#f5edd9"),
            @bridge.value("#b7a78a"),
            @bridge.value("#d3c5a6"),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(21))),
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(24),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(21),
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(24),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(21),
                @bridge.value(17),
                @bridge.value(21),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(21))),
                @bridge.value(17),
                @bridge.value(21),
              ]),
            ]),
            @bridge.value("#61a78e"),
          ])
          |> ignore
          {
            let mut v_a : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(21)),
            )
            let mut first_2686 = true
            while true {
              if first_2686 {
                first_2686 = false
              } else {
                ({
                  v_a = @bridge.add(v_a, @bridge.value(12))
                  v_a
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_a, @bridge.value(21), "<")),
                ) {
                break
              }
              @bridge.invoke(v_poly, [
                @bridge.list([
                  @bridge.invoke(v_p, [
                    v_a,
                    @bridge.value(-@bridge.number(@bridge.value(12))),
                    @bridge.value(24),
                  ]),
                  @bridge.invoke(v_p, [
                    @bridge.add(v_a, @bridge.value(5)),
                    @bridge.value(-@bridge.number(@bridge.value(12))),
                    @bridge.value(24),
                  ]),
                  @bridge.invoke(v_p, [
                    @bridge.add(v_a, @bridge.value(5)),
                    @bridge.value(17),
                    @bridge.value(21),
                  ]),
                  @bridge.invoke(v_p, [
                    v_a,
                    @bridge.value(17),
                    @bridge.value(21),
                  ]),
                ]),
                @bridge.value("#fff1cc"),
              ])
              |> ignore
            }
          }
          for
            item_2780 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(20))),
                @bridge.value(20),
              ]),
            ) {
            let v_a : @bridge.V = item_2780
            @bridge.invoke(v_line, [
              @bridge.invoke(v_p, [v_a, @bridge.value(16)]),
              @bridge.invoke(v_p, [v_a, @bridge.value(16), @bridge.value(21)]),
              @bridge.value("#8b8461"),
              @bridge.value(1.1),
            ])
            |> ignore
          }
          for
            item_2844 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(9))),
                @bridge.value(3),
              ]),
            ) {
            let v_a : @bridge.V = item_2844
            @bridge.invoke(v_disc, [
              v_a,
              @bridge.value(12),
              @bridge.value(10),
              @bridge.value(2.4),
              @bridge.value(1),
              @bridge.value("#f6f0de"),
            ])
            |> ignore
            @bridge.invoke(v_line, [
              @bridge.invoke(v_p, [v_a, @bridge.value(12), @bridge.value(10)]),
              @bridge.invoke(v_p, [v_a, @bridge.value(12), @bridge.value(13)]),
              @bridge.value("#f6f0de"),
              @bridge.value(3),
            ])
            |> ignore
          }
          @bridge.invoke(v_line, [
            @bridge.invoke(v_p, [
              @bridge.add(@bridge.value(7), v_tending),
              @bridge.value(10),
              @bridge.value(14),
            ]),
            @bridge.invoke(v_p, [
              @bridge.add(
                @bridge.value(3),
                @bridge.value(
                  @bridge.number(v_tending) * @bridge.number(@bridge.value(2)),
                ),
              ),
              @bridge.value(12),
              @bridge.value(12),
            ]),
            @bridge.value("#d4b38a"),
            @bridge.value(2),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_v, @bridge.value(0.75), ">")),
            ) {
            let v_q : @bridge.V = @bridge.invoke(v_p, [
              @bridge.value(0),
              @bridge.value(10),
              @bridge.value(16),
            ])
            @bridge.put(
              v_c,
              "font",
              @bridge.value(
                "600 " +
                @bridge.text(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(9),
                    @bridge.value(
                      @bridge.number(@bridge.value(5)) * @bridge.number(v_v),
                    ),
                  ]),
                ) +
                "px system-ui",
              ),
            )
            |> ignore
            @bridge.put(v_c, "textAlign", @bridge.value("center")) |> ignore
            @bridge.put(v_c, "fillStyle", @bridge.value("#f2ecd3")) |> ignore
            @bridge.call(v_c, "fillText", [
              @bridge.value("COFFEE"),
              @bridge.get(v_q, @bridge.text(@bridge.value(0))),
              @bridge.get(v_q, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.method_if(
                  @bridge.method_if(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.global("document"),
                          "documentElement",
                        ),
                        "dataset",
                      ),
                      "streetMemories",
                    ),
                    "split",
                    [@bridge.value(",")],
                  ),
                  "includes",
                  [@bridge.value("cafe")],
                ),
                () => @bridge.value(!@bridge.truth(v_reduced)),
              ),
            ) {
            let v_t : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("performance"), "now", []),
              ) /
              @bridge.number(@bridge.value(1800)),
            )
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_3270 = true
            while true {
              if first_3270 {
                first_3270 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(2), "<")),
                ) {
                break
              }
              let v_q : @bridge.V = @bridge.invoke(v_p, [
                @bridge.value(3),
                @bridge.value(12),
                @bridge.add(
                  @bridge.value(15),
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(4)),
                  ),
                ),
              ])
              @bridge.put(
                v_c,
                "strokeStyle",
                @bridge.value("rgba(255,254,238,.6)"),
              )
              |> ignore
              @bridge.put(v_c, "lineWidth", v_v) |> ignore
              @bridge.call(v_c, "beginPath", []) |> ignore
              @bridge.call(v_c, "moveTo", [
                @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                @bridge.get(v_q, @bridge.text(@bridge.value(1))),
              ])
              |> ignore
              @bridge.call(v_c, "quadraticCurveTo", [
                @bridge.add(
                  @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "sin", [
                            @bridge.add(v_t, v_i),
                          ]),
                        ) *
                        @bridge.number(@bridge.value(4)),
                      ),
                    ) *
                    @bridge.number(v_v),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(3)) * @bridge.number(v_v),
                    ),
                  ),
                ),
                @bridge.add(
                  @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                  v_v,
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(6)) * @bridge.number(v_v),
                    ),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_c, "stroke", []) |> ignore
            }
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("table"))),
          ) {
          @bridge.invoke(v_shadow, [@bridge.value(24)]) |> ignore
          @bridge.invoke(v_box, [
            @bridge.value(-@bridge.number(@bridge.value(2))),
            @bridge.value(-@bridge.number(@bridge.value(2))),
            @bridge.value(4),
            @bridge.value(4),
            @bridge.value(11),
            @bridge.value("#8c8064"),
            @bridge.value("#8c8064"),
            @bridge.value("#8c8064"),
          ])
          |> ignore
          @bridge.invoke(v_disc, [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(12),
            @bridge.value(13),
            @bridge.value(5.4),
            @bridge.value("#b6a380"),
          ])
          |> ignore
          @bridge.invoke(v_disc, [
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(13),
            @bridge.value(13),
            @bridge.value(5.4),
            @bridge.value("#f0e4c8"),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.invoke(v_p, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(12),
            ]),
            @bridge.invoke(v_p, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(37),
            ]),
            @bridge.value("#92876b"),
            @bridge.value(1.2),
          ])
          |> ignore
          let v_ring : @bridge.V = @bridge.call(
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(18))),
                @bridge.value(-@bridge.number(@bridge.value(10))),
              ]),
              @bridge.list([
                @bridge.value(9),
                @bridge.value(-@bridge.number(@bridge.value(17))),
              ]),
              @bridge.list([
                @bridge.value(23),
                @bridge.value(-@bridge.number(@bridge.value(2))),
              ]),
              @bridge.list([@bridge.value(12), @bridge.value(15)]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(15))),
                @bridge.value(13),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(24))),
                @bridge.value(0),
              ]),
            ]),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_3740 : @bridge.V = arg_0
                let v_a : @bridge.V = @bridge.get(group_3740, "0")
                let v_b : @bridge.V = @bridge.get(group_3740, "1")
                @bridge.invoke(v_p, [v_a, v_b, @bridge.value(32)])
              }),
            ],
          )
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_3760 = true
          while true {
            if first_3760 {
              first_3760 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<")),
              ) {
              break
            }
            @bridge.invoke(v_poly, [
              @bridge.list([
                @bridge.invoke(v_p, [
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(40),
                ]),
                @bridge.get(v_ring, @bridge.text(v_i)),
                @bridge.get(
                  v_ring,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.add(v_i, @bridge.value(1))) %
                      @bridge.number(@bridge.value(6)),
                    ),
                  ),
                ),
              ]),
              @bridge.get(
                @bridge.list([
                  @bridge.value("#fff4d0"),
                  @bridge.value("#f2ddb0"),
                  @bridge.value("#f0d8a5"),
                  @bridge.value("#dfcca1"),
                  @bridge.value("#f9e7bc"),
                  @bridge.value("#fff7dc"),
                ]),
                @bridge.text(v_i),
              ),
            ])
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("seat"))),
          ) {
          @bridge.invoke(v_shadow, [@bridge.value(19)]) |> ignore
          for
            item_3922 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(11),
              ]),
            ) {
            let v_a : @bridge.V = item_3922
            @bridge.invoke(v_box, [
              v_a,
              @bridge.value(-@bridge.number(@bridge.value(3))),
              @bridge.value(2),
              @bridge.value(8),
              @bridge.value(5),
              @bridge.value("#68796a"),
              @bridge.value("#68796a"),
              @bridge.value("#68796a"),
            ])
            |> ignore
          }
          @bridge.invoke(v_box, [
            @bridge.value(-@bridge.number(@bridge.value(14))),
            @bridge.value(-@bridge.number(@bridge.value(5))),
            @bridge.value(28),
            @bridge.value(11),
            @bridge.value(6),
            @bridge.value("#d7bc8f"),
            @bridge.value("#a08b69"),
            @bridge.value("#bda47d"),
          ])
          |> ignore
          {
            let mut v_b : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(4)),
            )
            let mut first_4046 = true
            while true {
              if first_4046 {
                first_4046 = false
              } else {
                ({
                  v_b = @bridge.add(v_b, @bridge.value(3))
                  v_b
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_b, @bridge.value(6), "<")),
                ) {
                break
              }
              @bridge.invoke(v_line, [
                @bridge.invoke(v_p, [
                  @bridge.value(-@bridge.number(@bridge.value(14))),
                  v_b,
                  @bridge.value(6.3),
                ]),
                @bridge.invoke(v_p, [@bridge.value(14), v_b, @bridge.value(6.3)]),
                @bridge.value("#a38e68"),
                @bridge.value(0.55),
              ])
              |> ignore
            }
          }
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(14))),
                @bridge.value(-@bridge.number(@bridge.value(5))),
                @bridge.value(7),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(14),
                @bridge.value(-@bridge.number(@bridge.value(5))),
                @bridge.value(7),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(14),
                @bridge.value(-@bridge.number(@bridge.value(5))),
                @bridge.value(15),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(14))),
                @bridge.value(-@bridge.number(@bridge.value(5))),
                @bridge.value(15),
              ]),
            ]),
            @bridge.value("#cdb082"),
          ])
          |> ignore
          @bridge.invoke(v_line, [
            @bridge.invoke(v_p, [
              @bridge.value(-@bridge.number(@bridge.value(14))),
              @bridge.value(-@bridge.number(@bridge.value(5))),
              @bridge.value(11),
            ]),
            @bridge.invoke(v_p, [
              @bridge.value(14),
              @bridge.value(-@bridge.number(@bridge.value(5))),
              @bridge.value(11),
            ]),
            @bridge.value("#ead5ac"),
            @bridge.value(0.7),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("board"))),
              () => {
                @bridge.value(@bridge.equal(v_kind, @bridge.value("events")))
              },
            ),
          ) {
          @bridge.invoke(v_shadow, [@bridge.value(18)]) |> ignore
          for
            item_4280 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(10))),
                @bridge.value(10),
              ]),
            ) {
            let v_a : @bridge.V = item_4280
            @bridge.invoke(v_line, [
              @bridge.invoke(v_p, [v_a, @bridge.value(4)]),
              @bridge.invoke(v_p, [
                v_a,
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(26),
              ]),
              @bridge.value("#978263"),
              @bridge.value(1.5),
            ])
            |> ignore
          }
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(0),
                @bridge.value(8),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(12),
                @bridge.value(0),
                @bridge.value(8),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(12),
                @bridge.value(0),
                @bridge.value(28),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(12))),
                @bridge.value(0),
                @bridge.value(28),
              ]),
            ]),
            @bridge.value("#c6af86"),
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(10))),
                @bridge.value(0),
                @bridge.value(10),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(10),
                @bridge.value(0),
                @bridge.value(10),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(10),
                @bridge.value(0),
                @bridge.value(26),
              ]),
              @bridge.invoke(v_p, [
                @bridge.value(-@bridge.number(@bridge.value(10))),
                @bridge.value(0),
                @bridge.value(26),
              ]),
            ]),
            @bridge.value("#fff7e4"),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("board"))),
            ) {
            @bridge.invoke(v_poly, [
              @bridge.list([
                @bridge.invoke(v_p, [
                  @bridge.value(-@bridge.number(@bridge.value(8))),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                  @bridge.value(12),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(8),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                  @bridge.value(12),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(8),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                  @bridge.value(24),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(-@bridge.number(@bridge.value(8))),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                  @bridge.value(24),
                ]),
              ]),
              @bridge.value("#b1cfbd"),
            ])
            |> ignore
            @bridge.invoke(v_poly, [
              @bridge.list([
                @bridge.invoke(v_p, [
                  @bridge.value(-@bridge.number(@bridge.value(8))),
                  @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  @bridge.value(12),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(1),
                  @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  @bridge.value(22),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(8),
                  @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  @bridge.value(12),
                ]),
              ]),
              @bridge.value("#5c8d7a"),
            ])
            |> ignore
            @bridge.invoke(v_disc, [
              @bridge.value(-@bridge.number(@bridge.value(4))),
              @bridge.value(-@bridge.number(@bridge.value(0.3))),
              @bridge.value(22),
              @bridge.value(2.5),
              @bridge.value(2.5),
              @bridge.value("#f1dda1"),
            ])
            |> ignore
          } else {
            for
              item_4656 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(6))),
                  @bridge.value(1),
                ]),
              ) {
              let v_a : @bridge.V = item_4656
              for
                item_4678 in @bridge.entries(
                  @bridge.list([@bridge.value(14), @bridge.value(19)]),
                ) {
                let v_h : @bridge.V = item_4678
                @bridge.invoke(v_box, [
                  v_a,
                  @bridge.value(0),
                  @bridge.value(4),
                  @bridge.value(0.15),
                  v_h,
                  @bridge.value("#d49c74"),
                  @bridge.value("#d49c74"),
                  @bridge.value("#d49c74"),
                ])
                |> ignore
              }
            }
          }
          if @bridge.truth(
              @bridge.method_if(
                @bridge.method_if(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.global("document"), "documentElement"),
                      "dataset",
                    ),
                    "streetMemories",
                  ),
                  "split",
                  [@bridge.value(",")],
                ),
                "includes",
                [
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_kind, @bridge.value("board")),
                      ),
                    ) {
                    @bridge.value("stories")
                  } else {
                    @bridge.value("events")
                  },
                ],
              ),
            ) {
            @bridge.invoke(v_poly, [
              @bridge.list([
                @bridge.invoke(v_p, [
                  @bridge.value(6),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(27),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(10),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(27),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(10),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(21),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(8),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(23),
                ]),
                @bridge.invoke(v_p, [
                  @bridge.value(6),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(21),
                ]),
              ]),
              @bridge.value("#64886a"),
            ])
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("pot"))),
          ) {
          @bridge.invoke(v_shadow, [@bridge.value(11)]) |> ignore
          @bridge.invoke(v_box, [
            @bridge.value(-@bridge.number(@bridge.value(5))),
            @bridge.value(-@bridge.number(@bridge.value(4))),
            @bridge.value(10),
            @bridge.value(8),
            @bridge.value(8),
            @bridge.value("#d4b493"),
            @bridge.value("#a7866c"),
            @bridge.value("#c5a385"),
          ])
          |> ignore
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_5026 = true
          while true {
            if first_5026 {
              first_5026 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<")),
              ) {
              break
            }
            @bridge.invoke(v_leaf, [
              @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(4))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(5)),
                    ),
                  ) %
                  @bridge.number(@bridge.value(9)),
                ),
              ),
              @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(2))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(3)),
                    ),
                  ) %
                  @bridge.number(@bridge.value(5)),
                ),
              ),
              @bridge.add(
                @bridge.value(12),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(3)),
                ),
              ),
              @bridge.value(5),
              @bridge.value(4),
              @bridge.get(
                @bridge.list([
                  @bridge.value("#4f8258"),
                  @bridge.value("#719b65"),
                  @bridge.value("#9ab979"),
                ]),
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                  ),
                ),
              ),
            ])
            |> ignore
          }
        } else {
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_5134 = true
            while true {
              if first_5134 {
                first_5134 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(15), "<")),
                ) {
                break
              }
              let v_a : @bridge.V = @bridge.add(
                @bridge.value(-@bridge.number(@bridge.value(18))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(13)),
                    ),
                  ) %
                  @bridge.number(@bridge.value(38)),
                ),
              )
              let v_b : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(7)),
                  ),
                ) %
                @bridge.number(@bridge.value(11)),
              )
              @bridge.invoke(v_line, [
                @bridge.invoke(v_p, [v_a, v_b]),
                @bridge.invoke(v_p, [v_a, v_b, @bridge.value(4)]),
                @bridge.value("#689751"),
                @bridge.value(0.6),
              ])
              |> ignore
              @bridge.invoke(v_disc, [
                v_a,
                v_b,
                @bridge.value(5),
                @bridge.value(1.7),
                @bridge.value(1.3),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                    ),
                  ) {
                  @bridge.value("#fff5da")
                } else if @bridge.truth(
                    @bridge.value(@bridge.compare(v_x, @bridge.value(0), "<")),
                  ) {
                  @bridge.value("#f8d86a")
                } else {
                  @bridge.value("#f2a7ae")
                },
              ])
              |> ignore
              @bridge.invoke(v_disc, [
                v_a,
                v_b,
                @bridge.value(5.2),
                @bridge.value(0.5),
                @bridge.value(0.4),
                @bridge.value("#d4a849"),
              ])
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_x, @bridge.value(45))),
                  () => @bridge.value(!@bridge.truth(v_reduced)),
                ),
                () => {
                  @bridge.value(@bridge.compare(v_v, @bridge.value(0.6), ">"))
                },
              ),
            ) {
            let v_t : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("performance"), "now", []),
              ) /
              @bridge.number(@bridge.value(1000)),
            )
            let v_flight : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_t) % @bridge.number(@bridge.value(22)),
                ),
              ) /
              @bridge.number(@bridge.value(22)),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_flight, @bridge.value(0.5), "<"),
                ),
              ) {
              let v_q : @bridge.V = @bridge.invoke(v_p, [
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(14))),
                  @bridge.value(
                    @bridge.number(v_flight) * @bridge.number(@bridge.value(65)),
                  ),
                ),
                @bridge.add(
                  @bridge.value(4),
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [
                        @bridge.value(
                          @bridge.number(v_t) *
                          @bridge.number(@bridge.value(0.7)),
                        ),
                      ]),
                    ) *
                    @bridge.number(@bridge.value(4)),
                  ),
                ),
                @bridge.add(
                  @bridge.value(9),
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [v_t]),
                    ) *
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ])
              let v_wing : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(0.5),
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.call(@bridge.global("Math"), "sin", [
                            @bridge.value(
                              @bridge.number(v_t) *
                              @bridge.number(@bridge.value(7)),
                            ),
                          ]),
                        ]),
                      ),
                    ) *
                    @bridge.number(@bridge.value(2)),
                  ),
                ) *
                @bridge.number(v_v),
              )
              @bridge.put(
                v_c,
                "globalAlpha",
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(1),
                  @bridge.value(
                    @bridge.number(v_flight) * @bridge.number(@bridge.value(20)),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.5)) -
                        @bridge.number(v_flight),
                      ),
                    ) *
                    @bridge.number(@bridge.value(20)),
                  ),
                ]),
              )
              |> ignore
              @bridge.put(v_c, "fillStyle", @bridge.value("#fff0b8")) |> ignore
              @bridge.call(v_c, "beginPath", []) |> ignore
              @bridge.call(v_c, "ellipse", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_wing) *
                      @bridge.number(@bridge.value(0.5)),
                    ),
                  ),
                ),
                @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                v_wing,
                @bridge.value(
                  @bridge.number(@bridge.value(1.3)) * @bridge.number(v_v),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.4))),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
              @bridge.call(v_c, "ellipse", [
                @bridge.add(
                  @bridge.get(v_q, @bridge.text(@bridge.value(0))),
                  @bridge.value(
                    @bridge.number(v_wing) * @bridge.number(@bridge.value(0.5)),
                  ),
                ),
                @bridge.get(v_q, @bridge.text(@bridge.value(1))),
                v_wing,
                @bridge.value(
                  @bridge.number(@bridge.value(1.3)) * @bridge.number(v_v),
                ),
                @bridge.value(0.4),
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
        @bridge.value(raw),
        @bridge.value(kind),
        @bridge.value(x),
        @bridge.value(z),
        @bridge.value(reduced),
        @bridge.value(time),
      ],
    ),
  )
}
