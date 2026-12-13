///|
/// src/ui/landmark-studio/web/fab-route.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_itinerary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_end : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail_width : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_circumference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dwell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clearance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_speed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mod : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_lots : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tick_routes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_remaining_transport_path : Ref[@bridge.V] = Ref(@bridge.missing)
  v_rail_position.val = @bridge.value((v_distance : @bridge.V) => {
    let v_d : @bridge.V = @bridge.invoke(v_mod.val, [v_distance])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_d, @bridge.value(40), "<")),
      ) {
      return @bridge.object([
        ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
        ("z", @bridge.value(@bridge.number(v_end.val) - @bridge.number(v_d))),
        ("heading", @bridge.get(@bridge.global("Math"), "PI")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_d,
            @bridge.add(@bridge.value(40), v_rail_width.val),
            "<",
          ),
        ),
      ) {
      return @bridge.object([
        (
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_d) - @bridge.number(@bridge.value(40)),
              ),
            ) -
            @bridge.number(@bridge.value(4.2)),
          ),
        ),
        ("z", @bridge.value(-@bridge.number(v_end.val))),
        (
          "heading",
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
            @bridge.number(@bridge.value(2)),
          ),
        ),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_d,
            @bridge.add(@bridge.value(80), v_rail_width.val),
            "<",
          ),
        ),
      ) {
      return @bridge.object([
        ("x", @bridge.value(4.2)),
        (
          "z",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_d) - @bridge.number(@bridge.value(40)),
                  ),
                ) -
                @bridge.number(v_rail_width.val),
              ),
            ) -
            @bridge.number(v_end.val),
          ),
        ),
        ("heading", @bridge.value(0)),
      ])
    }
    return @bridge.object([
      (
        "x",
        @bridge.value(
          @bridge.number(@bridge.value(4.2)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_d) - @bridge.number(@bridge.value(80)),
                ),
              ) -
              @bridge.number(v_rail_width.val),
            ),
          ),
        ),
      ),
      ("z", v_end.val),
      (
        "heading",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
    ])
  })
  v_make_route.val = @bridge.value((v_stations : @bridge.V) => {
    return @bridge.call(v_itinerary.val, "flatMap", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_1440 : @bridge.V = arg_0
        let v_section : @bridge.V = @bridge.get(group_1440, "0")
        let v_steps : @bridge.V = @bridge.get(group_1440, "1")
        @bridge.call(v_steps, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_1469 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_1469, "0")
            let v_label : @bridge.V = @bridge.get(group_1469, "1")
            let v_chapter : @bridge.V = @bridge.get(group_1469, "2")
            let v_operation : @bridge.V = @bridge.get(group_1469, "3")
            let v_station : @bridge.V = @bridge.call(v_stations, "findIndex", [
              @bridge.value((v_tool : @bridge.V) => {
                @bridge.value(@bridge.equal(@bridge.get(v_tool, "id"), v_id))
              }),
            ])
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_station, @bridge.value(0), "<")),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.add(@bridge.value("Missing fab station "), v_id),
                ]),
              )
            }
            let group_1631 : @bridge.V = @bridge.get(
              v_stations,
              @bridge.text(v_station),
            )
            let v_x : @bridge.V = @bridge.get(group_1631, "x")
            let v_z : @bridge.V = @bridge.get(group_1631, "z")
            let v_stop : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.compare(v_x, @bridge.value(0), "<")),
              ) {
              @bridge.value(@bridge.number(v_end.val) - @bridge.number(v_z))
            } else {
              @bridge.add(
                @bridge.add(
                  @bridge.add(@bridge.value(40), v_rail_width.val),
                  v_end.val,
                ),
                v_z,
              )
            }
            return @bridge.object([
              ("id", v_id),
              ("station", v_station),
              ("stop", v_stop),
              ("label", v_label),
              ("chapter", v_chapter),
              ("operation", v_operation),
              ("section", v_section),
            ])
          }),
        ])
      }),
    ])
  })
  v_start_lots.val = @bridge.value((v_visits : @bridge.V) => {
    return @bridge.call(
      @bridge.list([
        @bridge.value("ST-01"),
        @bridge.value("LI-03"),
        @bridge.value("TE-06"),
      ]),
      "map",
      [
        @bridge.value((v_id : @bridge.V) => {
          let v_index : @bridge.V = @bridge.call(v_visits, "findIndex", [
            @bridge.value((v_visit : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_visit, "id"), v_id))
            }),
          ])
          return @bridge.object([
            ("index", v_index),
            (
              "distance",
              @bridge.get(@bridge.get(v_visits, @bridge.text(v_index)), "stop"),
            ),
            ("local", @bridge.value(0)),
            ("remaining", @bridge.value(0)),
            ("transfer", @bridge.value(false)),
            ("queued", @bridge.value(false)),
            ("completed", @bridge.value(0)),
          ])
        }),
      ],
    )
  })
  v_tick_routes.val = @bridge.value((
    v_visits : @bridge.V,
    v_lots : @bridge.V,
    v_dt : @bridge.V,
  ) => {
    let v_previous : @bridge.V = @bridge.call(v_lots, "map", [
      @bridge.value((v_lot : @bridge.V) => @bridge.get(v_lot, "distance")),
    ])
    for item_2118 in @bridge.entries(@bridge.call(v_lots, "entries", [])) {
      let group_2128 : @bridge.V = item_2118
      let v_i : @bridge.V = @bridge.get(group_2128, "0")
      let v_lot : @bridge.V = @bridge.get(group_2128, "1")
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_lot, "transfer"))),
        ) {
        @bridge.put(
          v_lot,
          "local",
          @bridge.call(@bridge.global("Math"), "min", [
            v_dwell.val,
            @bridge.add(@bridge.get(v_lot, "local"), v_dt),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(@bridge.get(v_lot, "local"), v_dwell.val, "<"),
            ),
          ) {
          continue
        }
        let v_next : @bridge.V = @bridge.get(
          v_visits,
          @bridge.text(
            @bridge.value(
              @bridge.number(
                @bridge.add(@bridge.get(v_lot, "index"), @bridge.value(1)),
              ) %
              @bridge.number(@bridge.get(v_visits, "length")),
            ),
          ),
        )
        @bridge.put(
          v_lot,
          "remaining",
          @bridge.invoke(v_mod.val, [
            @bridge.value(
              @bridge.number(@bridge.get(v_next, "stop")) -
              @bridge.number(@bridge.get(v_lot, "distance")),
            ),
          ]),
        )
        |> ignore
        @bridge.put(v_lot, "transfer", @bridge.value(true)) |> ignore
      }
      let v_gap : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "min",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(v_previous, "filter", [
                @bridge.value((_v__ : @bridge.V, v_j : @bridge.V) => {
                  @bridge.value(!@bridge.equal(v_i, v_j))
                }),
              ]),
              "map",
              [
                @bridge.value((v_other : @bridge.V) => {
                  @bridge.invoke(v_mod.val, [
                    @bridge.value(
                      @bridge.number(v_other) -
                      @bridge.number(@bridge.get(v_previous, @bridge.text(v_i))),
                    ),
                  ])
                }),
              ],
            ),
          ]),
        ]),
      )
      let v_moved : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.get(v_lot, "remaining"),
        @bridge.value(@bridge.number(v_speed.val) * @bridge.number(v_dt)),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(@bridge.number(v_gap) - @bridge.number(v_clearance.val)),
        ]),
      ])
      @bridge.put(
        v_lot,
        "queued",
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_moved, @bridge.value(0.01), "<")),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_lot, "remaining"),
                @bridge.value(0.02),
                ">",
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.put(
        v_lot,
        "distance",
        @bridge.invoke(v_mod.val, [
          @bridge.add(@bridge.get(v_lot, "distance"), v_moved),
        ]),
      )
      |> ignore
      @bridge.put(
        v_lot,
        "remaining",
        @bridge.value(
          @bridge.number(@bridge.get(v_lot, "remaining")) -
          @bridge.number(v_moved),
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_lot, "remaining"),
              @bridge.value(1.0e-7),
              ">",
            ),
          ),
        ) {
        continue
      }
      @bridge.put(
        v_lot,
        "index",
        @bridge.value(
          @bridge.number(
            @bridge.add(@bridge.get(v_lot, "index"), @bridge.value(1)),
          ) %
          @bridge.number(@bridge.get(v_visits, "length")),
        ),
      )
      |> ignore
      @bridge.put(
        v_lot,
        "distance",
        @bridge.get(
          @bridge.get(v_visits, @bridge.text(@bridge.get(v_lot, "index"))),
          "stop",
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_lot, "index"), @bridge.value(0)),
          ),
        ) {
        ({
          let prior = @bridge.get(v_lot, "completed")
          @bridge.put(
            v_lot,
            "completed",
            @bridge.add(@bridge.get(v_lot, "completed"), @bridge.value(1)),
          )
          |> ignore
          prior
        })
        |> ignore
      }
      @bridge.put(v_lot, "local", @bridge.value(0)) |> ignore
      @bridge.put(v_lot, "transfer", @bridge.value(false)) |> ignore
      @bridge.put(v_lot, "queued", @bridge.value(false)) |> ignore
    }
    @bridge.missing
  })
  v_route_view.val = @bridge.value((v_visits : @bridge.V, v_lot : @bridge.V) => {
    let v_visit : @bridge.V = @bridge.get(
      v_visits,
      @bridge.text(@bridge.get(v_lot, "index")),
    )
    let v_next_index : @bridge.V = @bridge.value(
      @bridge.number(@bridge.add(@bridge.get(v_lot, "index"), @bridge.value(1))) %
      @bridge.number(@bridge.get(v_visits, "length")),
    )
    let v_next : @bridge.V = @bridge.get(v_visits, @bridge.text(v_next_index))
    let v_pose : @bridge.V = @bridge.invoke(v_rail_position.val, [
      @bridge.get(v_lot, "distance"),
    ])
    let v_packing : @bridge.V = @bridge.and_then(
      @bridge.value(
        @bridge.equal(@bridge.get(v_visit, "id"), @bridge.value("PK-11")),
      ),
      () => @bridge.get(v_lot, "transfer"),
    )
    let v_packages : @bridge.V = @bridge.alternative(v_packing, () => {
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(@bridge.get(v_visit, "id"), @bridge.value("FT-12")),
        ),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_lot, "transfer"))),
      )
    })
    let v_lower : @bridge.V = if @bridge.truth(
        @bridge.alternative(@bridge.get(v_lot, "transfer"), () => v_packages),
      ) {
      @bridge.value(0)
    } else {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(@bridge.get(v_lot, "local")) /
          @bridge.number(@bridge.value(1.15)),
        ),
        @bridge.value(1),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_dwell.val) -
              @bridge.number(@bridge.get(v_lot, "local")),
            ),
          ) /
          @bridge.number(@bridge.value(1.15)),
        ),
      ])
    }
    let v_lowering : @bridge.V = @bridge.add(
      @bridge.value(0.27),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2.4)) * @bridge.number(v_lower),
              ),
            ) *
            @bridge.number(v_lower),
          ),
        ) *
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(3)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_lower),
              ),
            ),
          ),
        ),
      ),
    )
    let v_travel_distance : @bridge.V = @bridge.invoke(v_mod.val, [
      @bridge.value(
        @bridge.number(@bridge.get(v_next, "stop")) -
        @bridge.number(@bridge.get(v_visit, "stop")),
      ),
    ])
    let v_progress : @bridge.V = if @bridge.truth(
        @bridge.get(v_lot, "transfer"),
      ) {
      @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_lot, "remaining")) /
            @bridge.number(v_travel_distance),
          ),
        ),
      )
    } else {
      @bridge.value(
        @bridge.number(@bridge.get(v_lot, "local")) /
        @bridge.number(v_dwell.val),
      )
    }
    return {
      let object_3485 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_3485, v_pose])
      |> ignore
      @bridge.put(object_3485, "step", @bridge.get(v_visit, "station"))
      |> ignore
      @bridge.put(object_3485, "operation", @bridge.get(v_visit, "operation"))
      |> ignore
      @bridge.put(
        object_3485,
        "destination",
        if @bridge.truth(@bridge.get(v_lot, "transfer")) {
          @bridge.get(v_next, "label")
        } else {
          @bridge.get(v_visit, "label")
        },
      )
      |> ignore
      @bridge.put(
        object_3485,
        "destinationIndex",
        if @bridge.truth(@bridge.get(v_lot, "transfer")) {
          v_next_index
        } else {
          @bridge.get(v_lot, "index")
        },
      )
      |> ignore
      @bridge.put(object_3485, "local", @bridge.get(v_lot, "local")) |> ignore
      @bridge.put(object_3485, "transfer", @bridge.get(v_lot, "transfer"))
      |> ignore
      @bridge.put(object_3485, "queued", @bridge.get(v_lot, "queued")) |> ignore
      @bridge.put(object_3485, "lowering", v_lowering) |> ignore
      @bridge.put(object_3485, "packages", v_packages) |> ignore
      @bridge.put(
        object_3485,
        "empty",
        @bridge.alternative(v_packages, () => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_visit, "id"), @bridge.value("FT-12")),
          )
        }),
      )
      |> ignore
      @bridge.put(
        object_3485,
        "packageZ",
        if @bridge.truth(v_packages) {
          if @bridge.truth(v_packing) {
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(20),
              @bridge.get(v_pose, "z"),
            ])
          } else {
            @bridge.value(20)
          }
        } else {
          @bridge.value(12)
        },
      )
      |> ignore
      @bridge.put(
        object_3485,
        "phase",
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.get(v_lot, "index"),
              @bridge.value(
                @bridge.number(v_progress) * @bridge.number(@bridge.value(0.92)),
              ),
            ),
          ) /
          @bridge.number(@bridge.get(v_visits, "length")),
        ),
      )
      |> ignore
      object_3485
    }
  })
  v_remaining_transport_path.val = @bridge.value((
    v_visits : @bridge.V,
    v_lot : @bridge.V,
    v_state : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "transfer"))),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_lot, "remaining"),
                @bridge.value(1.0e-7),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.list([])
    }
    if @bridge.truth(@bridge.get(v_state, "packages")) {
      return @bridge.list([
        @bridge.list([
          @bridge.value(6.91),
          @bridge.value(1.38),
          @bridge.get(v_state, "packageZ"),
        ]),
        @bridge.list([
          @bridge.value(6.91),
          @bridge.value(1.38),
          @bridge.value(20),
        ]),
      ])
    }
    let v_next : @bridge.V = @bridge.get(
      v_visits,
      @bridge.text(@bridge.get(v_state, "destinationIndex")),
    )
    let v_corners : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.list([
            @bridge.value(40),
            @bridge.add(@bridge.value(40), v_rail_width.val),
            @bridge.add(@bridge.value(80), v_rail_width.val),
            v_circumference.val,
          ]),
          "map",
          [
            @bridge.value((v_corner : @bridge.V) => {
              @bridge.invoke(v_mod.val, [
                @bridge.value(
                  @bridge.number(v_corner) -
                  @bridge.number(@bridge.get(v_lot, "distance")),
                ),
              ])
            }),
          ],
        ),
        "filter",
        [
          @bridge.value((v_distance : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_distance, @bridge.value(1.0e-7), ">"),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_distance,
                    @bridge.value(
                      @bridge.number(@bridge.get(v_lot, "remaining")) -
                      @bridge.number(@bridge.value(1.0e-7)),
                    ),
                    "<",
                  ),
                )
              },
            )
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
    let v_points : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([v_state]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_corners, "map", [
            @bridge.value((v_distance : @bridge.V) => {
              @bridge.invoke(v_rail_position.val, [
                @bridge.add(@bridge.get(v_lot, "distance"), v_distance),
              ])
            }),
          ]),
        ]),
        @bridge.list([
          @bridge.invoke(v_rail_position.val, [@bridge.get(v_next, "stop")]),
        ]),
      ]),
    )
    return @bridge.call(v_points, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_4432 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_4432, "x")
        let v_z : @bridge.V = @bridge.get(group_4432, "z")
        @bridge.list([v_x, @bridge.value(4.42), v_z])
      }),
    ])
  })
  v_itinerary.val = @bridge.list([
    @bridge.list([
      @bridge.value("晶圆准备"),
      @bridge.list([
        @bridge.list([
          @bridge.value("ST-01"),
          @bridge.value("晶圆入库"),
          @bridge.value(0),
        ]),
        @bridge.list([
          @bridge.value("WC-07"),
          @bridge.value("预清洗"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value("DP-02"),
          @bridge.value("器件薄膜沉积"),
          @bridge.value(1),
        ]),
      ]),
    ]),
    @bridge.list([
      @bridge.value("器件图形"),
      @bridge.list([
        @bridge.list([
          @bridge.value("CT-08"),
          @bridge.value("器件层涂胶与预烘"),
          @bridge.value(0),
          @bridge.value("coat"),
        ]),
        @bridge.list([
          @bridge.value("LI-03"),
          @bridge.value("器件层曝光"),
          @bridge.value(2),
        ]),
        @bridge.list([
          @bridge.value("CT-08"),
          @bridge.value("器件层烘烤与显影"),
          @bridge.value(2),
          @bridge.value("develop"),
        ]),
        @bridge.list([
          @bridge.value("ET-04"),
          @bridge.value("图形转移"),
          @bridge.value(2),
        ]),
        @bridge.list([
          @bridge.value("WC-07"),
          @bridge.value("去胶后清洗"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value("IN-05"),
          @bridge.value("刻蚀后量测"),
          @bridge.value(1),
        ]),
      ]),
    ]),
    @bridge.list([
      @bridge.value("掺杂窗口"),
      @bridge.list([
        @bridge.list([
          @bridge.value("CT-08"),
          @bridge.value("注入掩模涂胶与预烘"),
          @bridge.value(0),
          @bridge.value("coat"),
        ]),
        @bridge.list([
          @bridge.value("LI-03"),
          @bridge.value("注入掩模曝光"),
          @bridge.value(2),
        ]),
        @bridge.list([
          @bridge.value("CT-08"),
          @bridge.value("注入掩模烘烤与显影"),
          @bridge.value(2),
          @bridge.value("develop"),
        ]),
        @bridge.list([
          @bridge.value("IM-09"),
          @bridge.value("掩模离子注入"),
          @bridge.value(2),
        ]),
        @bridge.list([
          @bridge.value("WC-07"),
          @bridge.value("注入后去胶与清洗"),
          @bridge.value(1),
        ]),
      ]),
    ]),
    @bridge.list([
      @bridge.value("互连与平坦化"),
      @bridge.list([
        @bridge.list([
          @bridge.value("DP-02"),
          @bridge.value("互连薄膜沉积"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value("CP-10"),
          @bridge.value("平坦化与抛后清洗"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value("IN-05"),
          @bridge.value("平坦化量测"),
          @bridge.value(1),
        ]),
      ]),
    ]),
    @bridge.list([
      @bridge.value("测试与封装"),
      @bridge.list([
        @bridge.list([
          @bridge.value("TE-06"),
          @bridge.value("晶圆探针测试"),
          @bridge.value(2),
        ]),
        @bridge.list([
          @bridge.value("PK-11"),
          @bridge.value("划片贴装与封装"),
          @bridge.value(1),
        ]),
        @bridge.list([
          @bridge.value("FT-12"),
          @bridge.value("成品测试"),
          @bridge.value(1),
        ]),
      ]),
    ]),
  ])
  v_end.val = @bridge.value(20)
  v_rail_width.val = @bridge.value(8.4)
  v_circumference.val = @bridge.add(
    @bridge.value(80),
    @bridge.value(
      @bridge.number(v_rail_width.val) * @bridge.number(@bridge.value(2)),
    ),
  )
  v_dwell.val = @bridge.value(6)
  v_clearance.val = @bridge.value(1.9)
  v_speed.val = @bridge.value(6)
  v_mod.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.value(
      @bridge.number(
        @bridge.add(
          @bridge.value(
            @bridge.number(v_value) % @bridge.number(v_circumference.val),
          ),
          v_circumference.val,
        ),
      ) %
      @bridge.number(v_circumference.val),
    )
  })
  @bridge.object([
    ("railPosition", v_rail_position.val),
    ("makeRoute", v_make_route.val),
    ("startLots", v_start_lots.val),
    ("tickRoutes", v_tick_routes.val),
    ("routeView", v_route_view.val),
    ("remainingTransportPath", v_remaining_transport_path.val),
  ])
}
