///|
test "exterior renderer uses generated road frame even far beyond core calibration" {
  let frame = frontier_city_frame()
  let mut count = 0
  for (x, y) in [(-3, -2), (9, 6), (300, -200)] {
    let chunk = @frontier.city(20261028, x, y, frame, frontier_core, [], [])
    for lot in chunk.lots {
      count += 1
      let b = frontier_lot_bearing(lot)
      let building = frontier_lot_building(lot)
      assert_eq(b.east.x, lot.east.x)
      assert_eq(b.north.y, lot.north.y)
      let span = town_bearing_span(b, building.width, building.depth)
      let mesh = town_bearing_mesh(building, bearing=b, variant=lot.variant)
      for i in 0..<(mesh.points.length() / 3) {
        assert_true(mesh.points[i * 3].abs() <= lot.size.to_double() / 2 + 0.1)
        assert_true(
          mesh.points[i * 3 + 1].abs() <= lot.size.to_double() / 2 + 0.1,
        )
      }
      let center_x = lot.x.to_double() + lot.size.to_double() / 2
      let center_y = lot.y.to_double() + lot.size.to_double() / 2
      let dx = lot.entrance.x - center_x
      let dy = lot.entrance.y - center_y
      let det = b.east.x * b.north.y - b.north.x * b.east.y
      let u = (b.north.y * dx - b.north.x * dy) / det / span
      let v = (b.east.x * dy - b.east.y * dx) / det / span
      // Navigation quantizes positions to 0.001 ground units, not directions.
      assert_true((u.abs().max(v.abs()) - 0.5).abs() * span < 0.002)
    }
  }
  assert_true(count > 0)
}

///|
test "exterior model preserves the selected design variant" {
  let chunk = @frontier.city(
    20261028,
    -3,
    -2,
    frontier_city_frame(),
    frontier_core,
    [],
    [],
  )
  assert_true(!chunk.lots.is_empty())
  let lot = chunk.lots[0]
  let b = frontier_lot_building(lot)
  let frame = frontier_lot_bearing(lot)
  let first = town_bearing_mesh(b, bearing=frame, variant=0)
  let second = town_bearing_mesh(b, bearing=frame, variant=1)
  let third = town_bearing_mesh(b, bearing=frame, variant=2)
  assert_true(first.points != second.points)
  assert_true(second.points != third.points)
}

///|
fn frontage_paint_test_install() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.object([
        ("document", @bridge.get(@bridge.global("globalThis"), "document")),
        (
          "cache",
          @bridge.get(@bridge.global("globalThis"), "__townBearingPaintCache"),
        ),
        ("created", @bridge.value(0)),
        ("draws", @bridge.value(0)),
      ])
      @bridge.put(
        @bridge.global("globalThis"),
        "__frontagePaintTest",
        v_fixture,
      )
      |> ignore
      @bridge.remove(@bridge.global("globalThis"), "__townBearingPaintCache")
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "document",
        @bridge.object([
          (
            "createElement",
            @bridge.value(() => {
              ({
                let prior = @bridge.get(v_fixture, "created")
                @bridge.put(
                  v_fixture,
                  "created",
                  @bridge.add(
                    @bridge.get(v_fixture, "created"),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                prior
              })
              |> ignore
              return @bridge.object([
                (
                  "getContext",
                  @bridge.value(() => {
                    return @bridge.object([
                      ("scale", @bridge.value(() => @bridge.missing)),
                      ("translate", @bridge.value(() => @bridge.missing)),
                      ("beginPath", @bridge.value(() => @bridge.missing)),
                      ("moveTo", @bridge.value(() => @bridge.missing)),
                      ("lineTo", @bridge.value(() => @bridge.missing)),
                      ("closePath", @bridge.value(() => @bridge.missing)),
                      ("fill", @bridge.value(() => @bridge.missing)),
                      ("stroke", @bridge.value(() => @bridge.missing)),
                    ])
                  }),
                ),
              ])
            }),
          ),
        ]),
      )
      |> ignore
      return @bridge.object([
        (
          "drawImage",
          @bridge.variadic(
            @bridge.value((v_args : @bridge.V) => {
              ({
                let prior = @bridge.get(v_fixture, "draws")
                @bridge.put(
                  v_fixture,
                  "draws",
                  @bridge.add(@bridge.get(v_fixture, "draws"), @bridge.value(1)),
                )
                |> ignore
                prior
              })
              |> ignore
              @bridge.put(
                v_fixture,
                "last",
                @bridge.call(v_args, "slice", [@bridge.value(1)]),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn frontage_paint_test_reused() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__frontagePaintTest",
      )
      return @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(@bridge.get(v_f, "created"), @bridge.value(1)),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_f, "draws"), @bridge.value(2)),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.get(v_f, "last"), "every", [
                @bridge.get(@bridge.global("Number"), "isFinite"),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.get(v_f, "last"),
                  @bridge.text(@bridge.value(2)),
                ),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_f, "last"),
                @bridge.text(@bridge.value(3)),
              ),
              @bridge.value(0),
              ">",
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn frontage_paint_test_rebuilt() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__frontagePaintTest",
      )
      return @bridge.and_then(
        @bridge.value(
          @bridge.equal(@bridge.get(v_f, "created"), @bridge.value(2)),
        ),
        () => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_f, "draws"), @bridge.value(3)),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn frontage_paint_test_finish() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__frontagePaintTest",
      )
      let v_c : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__townBearingPaintCache",
      )
      let v_valid : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_c, "entries"), "size"),
                @bridge.value(512),
                "<=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_c, "bytes"),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(96)) *
                        @bridge.number(@bridge.value(1024)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_c, "bytes"), @bridge.value(0), ">"),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_f, "draws"), @bridge.value(603)),
          )
        },
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "document",
        @bridge.get(v_f, "document"),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__townBearingPaintCache",
        @bridge.get(v_f, "cache"),
      )
      |> ignore
      @bridge.remove(@bridge.global("globalThis"), "__frontagePaintTest")
      |> ignore
      return v_valid
    }),
    [],
  ).cast()
}

///|
test "oriented painting reuses projections and bounds the exterior bitmap cache" {
  let c = frontage_paint_test_install()
  let points = [0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 1.0, 0.0, 0.0, 1.0]
  let mesh : TownBearingMesh = {
    points,
    colors: ["#fff"],
    paint_buffers: None,
  }
  town_bearing_paint_mesh(c, mesh, 100, 100, 1)
  town_bearing_paint_mesh(c, mesh, 150, 120, 2)
  let reused = frontage_paint_test_reused()
  town_bearing_quad(
    mesh,
    town_bearing_at(128, 72),
    1,
    [
      { u: 0, v: 0, z: 0, },
      { u: 1, v: 0, z: 0, },
      { u: 1, v: 1, z: 0, },
      { u: 0, v: 1, z: 0, },
    ],
    "#000",
  )
  let invalidated = mesh.paint_buffers is None
  town_bearing_paint_mesh(c, mesh, 100, 100, 1)
  let rebuilt = frontage_paint_test_rebuilt()
  for _ in 0..<600 {
    let copy : TownBearingMesh = {
      points: points.copy(),
      colors: ["#fff"],
      paint_buffers: None,
    }
    town_bearing_paint_mesh(c, copy, 100, 100, 1)
  }
  let bounded = frontage_paint_test_finish()
  assert_true(reused)
  assert_true(invalidated)
  assert_true(rebuilt)
  assert_true(bounded)
}
