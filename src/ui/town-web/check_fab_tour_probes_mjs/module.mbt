///|
/// scripts/check-fab-tour-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_button : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        v_button,
        @bridge.get(@bridge.global("document"), "activeElement"),
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_resolve])
          }),
        ])
      }),
    ])
  })
  let v_probe2 : @bridge.V = @bridge.value((v_options : @bridge.V) => {
    @bridge.call(@bridge.call(v_options, "slice", [@bridge.value(1)]), "map", [
      @bridge.value((v_option : @bridge.V) => @bridge.get(v_option, "value")),
    ])
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCamera",
    )
    return if @bridge.truth(v_c) {
      @bridge.list([
        @bridge.get(v_c, "x"),
        @bridge.get(v_c, "y"),
        @bridge.get(v_c, "z"),
      ])
    } else {
      @bridge.null_value
    }
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.get(
      @bridge.get(@bridge.global("globalThis"), "__moontownGoldenValleyCamera"),
      "livingRoom",
    )
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let group_502 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./fab-model.js"), []),
      )
      let v_build_fab : @bridge.V = @bridge.get(group_502, "buildFab")
      let v_pose_tool : @bridge.V = @bridge.get(group_502, "poseTool")
      let v_stations : @bridge.V = @bridge.get(group_502, "stations")
      return @bridge.checked_call(
        @bridge.get(@bridge.checked_invoke(v_build_fab, []), "machines"),
        "flatMap",
        [
          @bridge.value((v_machine : @bridge.V) => {
            @bridge.call(
              @bridge.get(
                @bridge.get(
                  v_stations,
                  @bridge.text(@bridge.get(v_machine, "index")),
                ),
                "steps",
              ),
              "map",
              [
                @bridge.value((arg_0 : @bridge.V, v_step : @bridge.V) => {
                  let group_650 : @bridge.V = arg_0
                  let v_title : @bridge.V = @bridge.get(group_650, "0")
                  let v_poses : @bridge.V = @bridge.construct(
                    @bridge.global("Set"),
                    [],
                  )
                  for
                    item_710 in @bridge.entries(
                      @bridge.list([
                        @bridge.value(0.07),
                        @bridge.value(0.21),
                        @bridge.value(0.39),
                        @bridge.value(0.58),
                        @bridge.value(0.73),
                        @bridge.value(0.91),
                      ]),
                    ) {
                    let v_t : @bridge.V = item_710
                    @bridge.invoke(v_pose_tool, [
                      v_machine,
                      v_step,
                      v_t,
                      @bridge.value(true),
                      @bridge.value(true),
                    ])
                    |> ignore
                    @bridge.call(
                      @bridge.get(v_machine, "root"),
                      "updateMatrixWorld",
                      [@bridge.value(true)],
                    )
                    |> ignore
                    let v_visible : @bridge.V = @bridge.list([])
                    @bridge.call(
                      @bridge.get(v_machine, "root"),
                      "traverseVisible",
                      [
                        @bridge.value((v_object : @bridge.V) => {
                          if @bridge.truth(
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_object, "isMesh")),
                              ),
                            ) {
                            return @bridge.missing
                          }
                          if @bridge.truth(
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(
                                    @bridge.get(
                                      @bridge.get(v_object, "matrixWorld"),
                                      "elements",
                                    ),
                                    "every",
                                    [
                                      @bridge.get(
                                        @bridge.global("Number"),
                                        "isFinite",
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ) {
                            return @bridge.throw_error(
                              @bridge.invoke(@bridge.global("Error"), [
                                @bridge.add(
                                  @bridge.value("Invalid pose "),
                                  v_title,
                                ),
                              ]),
                            )
                          }
                          @bridge.call(v_visible, "push", [
                            @bridge.list(
                              @bridge.spread([
                                @bridge.list([@bridge.get(v_object, "id")]),
                                @bridge.call(@bridge.global("Array"), "from", [
                                  @bridge.call(
                                    @bridge.get(
                                      @bridge.get(v_object, "matrixWorld"),
                                      "elements",
                                    ),
                                    "map",
                                    [
                                      @bridge.value((v_x : @bridge.V) => {
                                        @bridge.call(v_x, "toFixed", [
                                          @bridge.value(4),
                                        ])
                                      }),
                                    ],
                                  ),
                                ]),
                              ]),
                            ),
                          ])
                          |> ignore
                          @bridge.missing
                        }),
                      ],
                    )
                    |> ignore
                    @bridge.call(v_poses, "add", [
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_visible,
                      ]),
                    ])
                    |> ignore
                  }
                  return @bridge.list([
                    @bridge.get(
                      @bridge.get(
                        v_stations,
                        @bridge.text(@bridge.get(v_machine, "index")),
                      ),
                      "id",
                    ),
                    v_title,
                    @bridge.get(v_poses, "size"),
                  ])
                }),
              ],
            )
          }),
        ],
      )
    })
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let group_1379 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./fab-model.js"), []),
      )
      let v_stations : @bridge.V = @bridge.get(group_1379, "stations")
      let group_1436 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./fab-route.js"), []),
      )
      let v_make_route : @bridge.V = @bridge.get(group_1436, "makeRoute")
      let v_remaining_transport_path : @bridge.V = @bridge.get(
        group_1436, "remainingTransportPath",
      )
      let v_start_lots : @bridge.V = @bridge.get(group_1436, "startLots")
      let v_tick_routes : @bridge.V = @bridge.get(group_1436, "tickRoutes")
      let v_route_view : @bridge.V = @bridge.get(group_1436, "routeView")
      let v_rail_position : @bridge.V = @bridge.get(group_1436, "railPosition")
      let v_route : @bridge.V = @bridge.checked_invoke(v_make_route, [
        v_stations,
      ])
      let v_lots : @bridge.V = @bridge.checked_invoke(v_start_lots, [v_route])
      let mut v_minimum : @bridge.V = @bridge.global("Infinity")
      let mut v_saw_trays : @bridge.V = @bridge.value(false)
      let mut v_crossed_corner : @bridge.V = @bridge.value(false)
      let mut v_saw_tray_path : @bridge.V = @bridge.value(false)
      let mut v_route_aligned : @bridge.V = @bridge.value(true)
      {
        let mut v_tick : @bridge.V = @bridge.value(0)
        let mut first_1732 = true
        while true {
          if first_1732 {
            first_1732 = false
          } else {
            ({
              let prior = v_tick
              ({
                v_tick = @bridge.add(v_tick, @bridge.value(1))
                v_tick
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_tick, @bridge.value(24000), "<")),
            ) {
            break
          }
          @bridge.checked_invoke(v_tick_routes, [
            v_route,
            v_lots,
            @bridge.value(0.05),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_1815 = true
            while true {
              if first_1815 {
                first_1815 = false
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
                    @bridge.compare(v_i, @bridge.get(v_lots, "length"), "<"),
                  ),
                ) {
                break
              }
              let mut v_j : @bridge.V = @bridge.add(v_i, @bridge.value(1))
              let mut first_1845 = true
              while true {
                if first_1845 {
                  first_1845 = false
                } else {
                  ({
                    let prior = v_j
                    ({
                      v_j = @bridge.add(v_j, @bridge.value(1))
                      v_j
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_j, @bridge.get(v_lots, "length"), "<"),
                    ),
                  ) {
                  break
                }
                let v_gap : @bridge.V = @bridge.checked_call(
                  @bridge.global("Math"),
                  "abs",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_lots, @bridge.text(v_i)),
                          "distance",
                        ),
                      ) -
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_lots, @bridge.text(v_j)),
                          "distance",
                        ),
                      ),
                    ),
                  ],
                )
                ({
                  v_minimum = @bridge.checked_call(
                    @bridge.global("Math"),
                    "min",
                    [
                      v_minimum,
                      v_gap,
                      @bridge.value(
                        @bridge.number(@bridge.value(96.8)) -
                        @bridge.number(v_gap),
                      ),
                    ],
                  )
                  v_minimum
                })
                |> ignore
              }
            }
          }
          for item_2020 in @bridge.entries(v_lots) {
            let v_lot : @bridge.V = item_2020
            let v_state : @bridge.V = @bridge.checked_invoke(v_route_view, [
              v_route, v_lot,
            ])
            let v_path : @bridge.V = @bridge.checked_invoke(
              v_remaining_transport_path,
              [v_route, v_lot, v_state],
            )
            ({
              v_saw_trays = @bridge.alternative(v_saw_trays, () => {
                @bridge.get(v_state, "packages")
              })
              v_saw_trays
            })
            |> ignore
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_path, "length"))),
              ) {
              ({
                v_route_aligned = @bridge.and_then(v_route_aligned, () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state, "transfer")),
                  )
                })
                v_route_aligned
              })
              |> ignore
              continue
            }
            if @bridge.truth(@bridge.get(v_state, "packages")) {
              ({
                v_saw_tray_path = @bridge.value(true)
                v_saw_tray_path
              })
              |> ignore
              ({
                v_route_aligned = @bridge.and_then(v_route_aligned, () => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_path, @bridge.text(@bridge.value(0))),
                            @bridge.text(@bridge.value(2)),
                          ),
                          @bridge.get(v_state, "packageZ"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.checked_call(v_path, "at", [
                                @bridge.value(-@bridge.number(@bridge.value(1))),
                              ]),
                              @bridge.text(@bridge.value(2)),
                            ),
                            @bridge.value(20),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.checked_call(v_path, "every", [
                        @bridge.value((arg_0 : @bridge.V) => {
                          let group_2406 : @bridge.V = arg_0
                          let v_x : @bridge.V = @bridge.get(group_2406, "0")
                          let v_y : @bridge.V = @bridge.get(group_2406, "1")
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.equal(v_x, @bridge.value(6.91)),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(v_y, @bridge.value(1.38)),
                              )
                            },
                          )
                        }),
                      ])
                    },
                  )
                })
                v_route_aligned
              })
              |> ignore
            } else {
              ({
                v_crossed_corner = @bridge.alternative(v_crossed_corner, () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_path, "length"),
                      @bridge.value(2),
                      ">",
                    ),
                  )
                })
                v_crossed_corner
              })
              |> ignore
              let v_end : @bridge.V = @bridge.checked_invoke(v_rail_position, [
                @bridge.get(
                  @bridge.get(
                    v_route,
                    @bridge.text(@bridge.get(v_state, "destinationIndex")),
                  ),
                  "stop",
                ),
              ])
              ({
                v_route_aligned = @bridge.and_then(v_route_aligned, () => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(
                                v_path,
                                @bridge.text(@bridge.value(0)),
                              ),
                              @bridge.text(@bridge.value(0)),
                            ),
                            @bridge.get(v_state, "x"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(
                                  v_path,
                                  @bridge.text(@bridge.value(0)),
                                ),
                                @bridge.text(@bridge.value(2)),
                              ),
                              @bridge.get(v_state, "z"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.checked_call(v_path, "at", [
                                @bridge.value(-@bridge.number(@bridge.value(1))),
                              ]),
                              @bridge.text(@bridge.value(0)),
                            ),
                            @bridge.get(v_end, "x"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.checked_call(v_path, "at", [
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                            ]),
                            @bridge.text(@bridge.value(2)),
                          ),
                          @bridge.get(v_end, "z"),
                        ),
                      )
                    },
                  )
                })
                v_route_aligned
              })
              |> ignore
              ({
                v_route_aligned = @bridge.and_then(v_route_aligned, () => {
                  @bridge.checked_call(
                    @bridge.checked_call(v_path, "slice", [@bridge.value(1)]),
                    "every",
                    [
                      @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
                        let group_2750 : @bridge.V = arg_0
                        let v_x : @bridge.V = @bridge.get(group_2750, "0")
                        let v_y : @bridge.V = @bridge.get(group_2750, "1")
                        let v_z : @bridge.V = @bridge.get(group_2750, "2")
                        @bridge.and_then(
                          @bridge.value(@bridge.equal(v_y, @bridge.value(4.42))),
                          () => {
                            @bridge.alternative(
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.call(@bridge.global("Math"), "abs", [
                                    @bridge.value(
                                      @bridge.number(v_x) -
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_path, @bridge.text(v_i)),
                                          @bridge.text(@bridge.value(0)),
                                        ),
                                      ),
                                    ),
                                  ]),
                                  @bridge.value(1.0e-7),
                                  "<",
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.call(
                                      @bridge.global("Math"),
                                      "abs",
                                      [
                                        @bridge.value(
                                          @bridge.number(v_z) -
                                          @bridge.number(
                                            @bridge.get(
                                              @bridge.get(
                                                v_path,
                                                @bridge.text(v_i),
                                              ),
                                              @bridge.text(@bridge.value(2)),
                                            ),
                                          ),
                                        ),
                                      ],
                                    ),
                                    @bridge.value(1.0e-7),
                                    "<",
                                  ),
                                )
                              },
                            )
                          },
                        )
                      }),
                    ],
                  )
                })
                v_route_aligned
              })
              |> ignore
            }
          }
        }
      }
      return @bridge.object([
        ("minimum", v_minimum),
        ("sawTrays", v_saw_trays),
        ("crossedCorner", v_crossed_corner),
        ("sawTrayPath", v_saw_tray_path),
        ("routeAligned", v_route_aligned),
        (
          "completed",
          @bridge.checked_call(v_lots, "map", [
            @bridge.value((v_lot : @bridge.V) => @bridge.get(v_lot, "completed")),
          ]),
        ),
        (
          "trackVisits",
          @bridge.checked_call(
            @bridge.checked_call(v_route, "filter", [
              @bridge.value((v_visit : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_visit, "id"),
                    @bridge.value("CT-08"),
                  ),
                )
              }),
            ]),
            "map",
            [
              @bridge.value((v_visit : @bridge.V) => {
                @bridge.get(v_visit, "operation")
              }),
            ],
          ),
        ),
        (
          "implantPass",
          @bridge.checked_call(
            @bridge.checked_call(v_route, "filter", [
              @bridge.value((v_visit : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_visit, "section"),
                    @bridge.value("掺杂窗口"),
                  ),
                )
              }),
            ]),
            "map",
            [@bridge.value((v_visit : @bridge.V) => @bridge.get(v_visit, "id"))],
          ),
        ),
      ])
    })
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      @bridge.global("navigator"),
      @bridge.value("deviceMemory"),
      @bridge.object([("get", @bridge.value(() => @bridge.value(4)))]),
    ])
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.get(
      @bridge.get(@bridge.global("document"), "documentElement"),
      "scrollWidth",
    )
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
  ])
}
