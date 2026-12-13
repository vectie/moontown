///|
/// src/ui/landmark-studio/web/equipment-manufacturing-vacuum.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_load_lock_cycle_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_1055 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_1055, "phase")
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    v_state.val = @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("Load lock pressure status")]),
        "userData",
      ),
      "state",
    )
    let v_intake : @bridge.V = @bridge.value(
      @bridge.compare(v_phase, @bridge.value(0.3), "<"),
    )
    let v_processing : @bridge.V = @bridge.and_then(
      @bridge.value(@bridge.compare(v_phase, @bridge.value(0.36), ">=")),
      () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.56), "<")),
    )
    let v_transfer : @bridge.V = @bridge.and_then(
      @bridge.value(@bridge.compare(v_phase, @bridge.value(0.64), ">=")),
      () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.88), "<")),
    )
    let v_vent : @bridge.V = @bridge.and_then(
      @bridge.value(@bridge.compare(v_phase, @bridge.value(0.932), ">=")),
      () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.985), "<")),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_state.val, "pumping"),
                  v_processing,
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_state.val, "vacuumOpen"),
                    v_transfer,
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_state.val, "venting"), v_vent),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_state.val, "intakeOpen"), v_intake),
            )
          },
        ),
      ) {
      return @bridge.value(1)
    }
    return if @bridge.truth(
        @bridge.alternative(v_intake, () => {
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.985), ">"))
        }),
      ) {
      @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(@bridge.get(v_state.val, "ratio")),
      )
    } else if @bridge.truth(v_transfer) {
      @bridge.get(v_state.val, "ratio")
    } else {
      @bridge.value(0)
    }
  })
  let v_deposition_profile_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.invoke(v_find, [@bridge.value("Deposition film profile")]),
              "visible",
            ),
          ),
        ),
      ) {
      return @bridge.value(1)
    }
    let v_thicknesses : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(5))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_find, [
                @bridge.add(@bridge.value("Deposition profile thickness "), v_i),
              ]),
              "scale",
            ),
            "y",
          )
        }),
      ],
    )
    let v_mean : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(v_thicknesses, "reduce", [
          @bridge.value((v_sum : @bridge.V, v_value : @bridge.V) => {
            @bridge.add(v_sum, v_value)
          }),
          @bridge.value(0),
        ]),
      ) /
      @bridge.number(@bridge.get(v_thicknesses, "length")),
    )
    return if @bridge.truth(
        @bridge.value(@bridge.compare(v_mean, @bridge.value(0), ">")),
      ) {
      @bridge.value(
        @bridge.number(
          @bridge.call(
            @bridge.global("Math"),
            "max",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_thicknesses, "map", [
                  @bridge.value((v_thickness : @bridge.V) => {
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(v_thickness) - @bridge.number(v_mean),
                          ),
                        ]),
                      ) /
                      @bridge.number(v_mean),
                    )
                  }),
                ]),
              ]),
            ]),
          ),
        ) *
        @bridge.number(@bridge.value(100)),
      )
    } else {
      @bridge.value(100)
    }
  })
  let v_chuck_seat_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_mesas : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Ceramic contact mesas"),
    ])
    let v_transform : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "Matrix4"),
      [],
    )
    @bridge.call(v_mesas, "getMatrixAt", [@bridge.value(0), v_transform])
    |> ignore
    let v_contact : @bridge.V = @bridge.call(v_mesas, "localToWorld", [
      @bridge.call(
        @bridge.construct(@bridge.get(bindings, "Vector3"), [
          @bridge.value(0),
          @bridge.value(0.5),
          @bridge.value(0),
        ]),
        "applyMatrix4",
        [v_transform],
      ),
    ])
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Etch transfer wafer"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("Inner helium surface tracer"),
                ]),
                "visible",
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Outer helium surface tracer"),
                  ]),
                  "visible",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.add(
        @bridge.get(@bridge.call(v_wafer, "worldToLocal", [v_contact]), "y"),
        @bridge.value(0.022),
      ),
    ])
  })
  let v_etch_depth_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("Etch plasma below window"),
                ]),
                "visible",
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Throttle exhaust tracer"),
                  ]),
                  "visible",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_protected_film : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("Etch protected film segment")]),
        "scale",
      ),
      "y",
    )
    let v_exposed_film : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("Etch exposed film segment")]),
        "scale",
      ),
      "y",
    )
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_protected_film) - @bridge.number(v_exposed_film),
          ),
        ) -
        @bridge.number(@bridge.value(0.036)),
      ),
    ])
  })
  let v_etched_profile_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_4041 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_4041, "phase")
    let v_target : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.get(bindings, "MathUtils"), "smoothstep", [
          v_phase,
          @bridge.value(0.3),
          @bridge.value(0.77),
        ]),
      ) *
      @bridge.number(@bridge.value(0.036)),
    )
    let v_remaining : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(4))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.add(@bridge.value("Etch coupon protected "), v_i),
                  ]),
                  "scale",
                ),
                "y",
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.add(@bridge.value("Etch coupon exposed "), v_i),
                  ]),
                  "scale",
                ),
                "y",
              ),
            ),
          )
        }),
      ],
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_remaining, "map", [
            @bridge.value((v_removal : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(v_removal) - @bridge.number(v_target),
                ),
              ])
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_helium_pressure_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_5068 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_5068, "phase")
    let v_expected : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.7), "<")),
      ) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([@bridge.value("Inner"), @bridge.value("Outer")]),
            "map",
            [
              @bridge.value((v_zone : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(v_expected) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          @bridge.invoke(v_find, [
                            @bridge.add(
                              v_zone,
                              @bridge.value(" helium supply line"),
                            ),
                          ]),
                          "userData",
                        ),
                        "pressure",
                      ),
                    ),
                  ),
                ])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_exhaust_throughput_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_5273 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_5273, "phase")
    let v_throughput : Ref[@bridge.V] = Ref(@bridge.missing)
    v_throughput.val = @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("Turbomolecular pump section")]),
        "userData",
      ),
      "throughput",
    )
    return if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.9), ">")),
      ) {
      v_throughput.val
    } else {
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(0.74)) - @bridge.number(v_throughput.val),
        ),
      ])
    }
  })
  let v_rf_reflection_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("Inner TCP winding 0 current witness"),
                ]),
                "visible",
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Outer TCP winding 0 current witness"),
                  ]),
                  "visible",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(1)
    }
    return @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("RF directional coupler")]),
        "userData",
      ),
      "reflection",
    )
  })
  let v_point : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.get(bindings, "Vector3"), [])
  })
  let v_world : @bridge.V = @bridge.value((
    v_part : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    @bridge.call(v_part, "localToWorld", [
      @bridge.construct(@bridge.get(bindings, "Vector3"), [v_x, v_y, v_z]),
    ])
  })
  let v_deposition_center_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_seat : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("AlN wafer seat"),
    ])
    let v_wafer : @bridge.V = @bridge.call(
      @bridge.get(v_seat, "parent"),
      "worldToLocal",
      [
        @bridge.invoke(v_world, [
          @bridge.invoke(v_find, [@bridge.value("Indexed wafer 3")]),
        ]),
      ],
    )
    return @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(@bridge.get(v_wafer, "x")) -
        @bridge.number(@bridge.get(@bridge.get(v_seat, "position"), "x")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_wafer, "z")) -
        @bridge.number(@bridge.get(@bridge.get(v_seat, "position"), "z")),
      ),
    ])
  })
  let v_gate_seal_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_closure : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([
              @bridge.value("Atmosphere-side valve plate"),
              @bridge.value("Vacuum-side valve plate"),
            ]),
            "map",
            [
              @bridge.value((v_name : @bridge.V) => {
                let v_plate : @bridge.V = @bridge.invoke(v_find, [v_name])
                return @bridge.call(
                  @bridge.invoke(v_world, [v_plate]),
                  "distanceTo",
                  [
                    @bridge.invoke(v_world, [
                      @bridge.get(@bridge.get(v_plate, "parent"), "parent"),
                    ]),
                  ],
                )
              }),
            ],
          ),
        ]),
      ]),
    )
    return if @bridge.truth(
        @bridge.get(
          @bridge.invoke(v_find, [@bridge.value("Pumpdown trace")]),
          "visible",
        ),
      ) {
      v_closure
    } else {
      @bridge.add(@bridge.value(1), v_closure)
    }
  })
  let v_pedestal_gap_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_chamber : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Shared vacuum chamber"),
    ])
    let v_instrument_samples : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0), @bridge.value(0)]),
      @bridge.list([@bridge.value(0.27), @bridge.value(0)]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
        @bridge.value(0),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0.27)]),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
      ]),
    ])
    let mut v_maximum : @bridge.V = @bridge.value(0)
    {
      let mut v_station : @bridge.V = @bridge.value(0)
      let mut first_1636 = true
      while true {
        if first_1636 {
          first_1636 = false
        } else {
          ({
            let prior = v_station
            ({
              v_station = @bridge.add(v_station, @bridge.value(1))
              v_station
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_station, @bridge.value(4), "<")),
          ) {
          break
        }
        let v_pedestal : @bridge.V = @bridge.invoke(v_find, [
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_station, @bridge.value(0))),
            ) {
            @bridge.value("AlN wafer seat")
          } else {
            @bridge.add(@bridge.value("Deposition pedestal face "), v_station)
          },
        ])
        let v_shower : @bridge.V = @bridge.invoke(v_find, [
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_station, @bridge.value(0))),
            ) {
            @bridge.value("Perforated showerhead face")
          } else {
            @bridge.add(@bridge.value("Deposition shower face "), v_station)
          },
        ])
        for item_1870 in @bridge.entries(v_instrument_samples) {
          let group_1880 : @bridge.V = item_1870
          let v_x : @bridge.V = @bridge.get(group_1880, "0")
          let v_z : @bridge.V = @bridge.get(group_1880, "1")
          let v_bottom : @bridge.V = @bridge.call(v_chamber, "worldToLocal", [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_station, @bridge.value(0))),
              ) {
              @bridge.invoke(v_world, [
                v_pedestal,
                v_x,
                @bridge.value(-@bridge.number(v_z)),
                @bridge.value(0.066),
              ])
            } else {
              @bridge.invoke(v_world, [
                v_pedestal,
                @bridge.value(
                  @bridge.number(v_x) /
                  @bridge.number(
                    @bridge.get(@bridge.get(v_pedestal, "scale"), "x"),
                  ),
                ),
                @bridge.value(0.5),
                @bridge.value(
                  @bridge.number(v_z) /
                  @bridge.number(
                    @bridge.get(@bridge.get(v_pedestal, "scale"), "z"),
                  ),
                ),
              ])
            },
          ])
          let v_top : @bridge.V = @bridge.call(v_chamber, "worldToLocal", [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_station, @bridge.value(0))),
              ) {
              @bridge.invoke(v_world, [
                v_shower,
                v_x,
                @bridge.value(-@bridge.number(v_z)),
                @bridge.value(0),
              ])
            } else {
              @bridge.invoke(v_world, [
                v_shower,
                @bridge.value(
                  @bridge.number(v_x) /
                  @bridge.number(
                    @bridge.get(@bridge.get(v_shower, "scale"), "x"),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
                @bridge.value(
                  @bridge.number(v_z) /
                  @bridge.number(
                    @bridge.get(@bridge.get(v_shower, "scale"), "z"),
                  ),
                ),
              ])
            },
          ])
          ({
            v_maximum = @bridge.call(@bridge.global("Math"), "max", [
              v_maximum,
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_top, "y")) -
                      @bridge.number(@bridge.get(v_bottom, "y")),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.523)),
                ),
              ]),
            ])
            v_maximum
          })
          |> ignore
        }
      }
    }
    return v_maximum
  })
  let v_deposition_film_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_film : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Deposited film on tracked wafer"),
    ])
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Deposition witness wafer surface"),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_film, "visible"))),
      ) {
      return @bridge.global("Infinity")
    }
    let v_seat_error : @bridge.V = @bridge.call(
      @bridge.invoke(v_world, [
        v_film,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.5))),
        @bridge.value(0),
      ]),
      "distanceTo",
      [
        @bridge.invoke(v_world, [
          v_wafer,
          @bridge.value(0),
          @bridge.value(0.5),
          @bridge.value(0),
        ]),
      ],
    )
    return @bridge.call(@bridge.global("Math"), "max", [
      v_seat_error,
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_film, "scale"), "y")) -
          @bridge.number(@bridge.value(0.014)),
        ),
      ]),
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_film, "scale"), "x")) -
          @bridge.number(@bridge.value(0.8)),
        ),
      ]),
    ])
  })
  let v_etch_wafer_cycle_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_4347 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_4347, "phase")
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Etch transfer wafer"),
    ])
    let v_valve : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Etch isolation valve blade"),
    ])
    let v_plasma : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Etch plasma below window"),
    ])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.28), ">")),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.78), "<"))
          },
        ),
      ) {
      return if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_valve, "position"), "y"),
                @bridge.value(0),
              ),
            ),
            () => @bridge.get(v_plasma, "visible"),
          ),
        ) {
        @bridge.call(@bridge.global("Math"), "abs", [
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_wafer, "position"), "y")) -
            @bridge.number(@bridge.value(1.335)),
          ),
        ])
      } else {
        @bridge.value(1)
      }
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_valve, "position"), "y"),
              @bridge.value(0.2),
              "<",
            ),
          ),
          () => @bridge.get(v_plasma, "visible"),
        ),
      ) {
      return @bridge.value(1)
    }
    let v_pads : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(4))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        @bridge.invoke(v_find, [
          @bridge.add(@bridge.value("Etch fork contact pad "), v_i),
        ])
      }),
    ])
    let v_contact : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_pads, "map", [
            @bridge.value((v_pad : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.add(
                  @bridge.get(
                    @bridge.call(v_wafer, "worldToLocal", [
                      @bridge.invoke(v_world, [
                        v_pad,
                        @bridge.value(0),
                        @bridge.value(0.5),
                        @bridge.value(0),
                      ]),
                    ]),
                    "y",
                  ),
                  @bridge.value(0.022),
                ),
              ])
            }),
          ]),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.28), "<")),
      ) {
      return v_contact
    }
    let v_profile : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_find, [
              @bridge.value("Etch protected film segment"),
            ]),
            "scale",
          ),
          "y",
        ),
      ) -
      @bridge.number(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_find, [@bridge.value("Etch exposed film segment")]),
            "scale",
          ),
          "y",
        ),
      ),
    )
    return @bridge.call(@bridge.global("Math"), "max", [
      v_contact,
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(v_profile) - @bridge.number(@bridge.value(0.036)),
        ),
      ]),
    ])
  })
  let v_implant_transfer_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_7711 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_7711, "phase")
    let v_sample : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Implant wafer"),
    ])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_phase, @bridge.value(0.47), ">=")),
          () => {
            @bridge.value(@bridge.compare(v_phase, @bridge.value(0.53), "<="))
          },
        ),
      ) {
      return @bridge.call(@bridge.invoke(v_world, [v_sample]), "distanceTo", [
        @bridge.invoke(v_world, [
          @bridge.invoke(v_find, [@bridge.value("Implant handoff datum")]),
        ]),
      ])
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([
              @bridge.value("Implant fork edge pad"),
              @bridge.value("Implant opposite edge pad"),
            ]),
            "map",
            [
              @bridge.value((v_name : @bridge.V) => {
                let v_rim : @bridge.V = @bridge.call(v_sample, "worldToLocal", [
                  @bridge.invoke(v_world, [
                    @bridge.invoke(v_find, [v_name]),
                    @bridge.value(0),
                    @bridge.value(0.5),
                    @bridge.value(0),
                  ]),
                ])
                return @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "hypot", [
                        @bridge.get(v_rim, "x"),
                        @bridge.get(v_rim, "z"),
                      ]),
                    ) -
                    @bridge.number(@bridge.value(0.575)),
                  ),
                  @bridge.get(v_rim, "y"),
                ])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_end_of : @bridge.V = @bridge.value((
    v_line : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_offset : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_positions : @bridge.V = @bridge.call(
      @bridge.get(v_line, "geometry"),
      "getAttribute",
      [@bridge.value("position")],
    )
    return @bridge.call(v_line, "localToWorld", [
      @bridge.call(@bridge.invoke(v_point, []), "fromBufferAttribute", [
        v_positions,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_positions, "count")) -
              @bridge.number(@bridge.value(1)),
            ),
          ) -
          @bridge.number(v_offset),
        ),
      ]),
    ])
  })
  let v_selected_slit_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_slit : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Resolving aperture frame"),
    ])
    let v_faces : @bridge.V = @bridge.call(
      @equipment_shapes.dispatch_get_objects_by_property(
        v_slit,
        "getObjectsByProperty",
        [@bridge.value("name"), @bridge.value("Resolving slit jaw")],
      ),
      "map",
      [
        @bridge.value((v_jaw : @bridge.V) => {
          @bridge.invoke(v_world, [
            @bridge.get(
              @bridge.get(v_jaw, "children"),
              @bridge.text(@bridge.value(0)),
            ),
          ])
        }),
      ],
    )
    let v_center : @bridge.V = @bridge.call(v_slit, "worldToLocal", [
      @bridge.call(
        @bridge.get(v_faces, @bridge.text(@bridge.value(0))),
        "lerp",
        [
          @bridge.get(v_faces, @bridge.text(@bridge.value(1))),
          @bridge.value(0.5),
        ],
      ),
    ])
    let v_path : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Selected ion path"),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_path, "visible"))),
      ) {
      return @bridge.global("Infinity")
    }
    let v_ion : @bridge.V = @bridge.call(v_slit, "worldToLocal", [
      @bridge.invoke(v_end_of, [v_path]),
    ])
    return @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(@bridge.get(v_ion, "y")) -
        @bridge.number(@bridge.get(v_center, "y")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_ion, "z")) -
        @bridge.number(@bridge.get(v_center, "z")),
      ),
    ])
  })
  let v_faraday_center_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_positive : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Positive side current sample"),
    ])
    let v_reading : @bridge.V = if @bridge.truth(
        @bridge.get(v_positive, "visible"),
      ) {
      v_positive
    } else {
      @bridge.invoke(v_find, [@bridge.value("Negative side current sample")])
    }
    let v_path : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Terminal scan beam"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_reading, "visible"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_path, "visible"))),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_collector : @bridge.V = @bridge.call(
      @bridge.get(v_reading, "parent"),
      "getObjectByName",
      [@bridge.value("Faraday collector electrode")],
    )
    return @bridge.call(@bridge.invoke(v_end_of, [v_path]), "distanceTo", [
      @bridge.invoke(v_world, [
        v_collector,
        @bridge.value(0),
        @bridge.value(0.5),
        @bridge.value(0),
      ]),
    ])
  })
  let v_wafer_impact_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_spot : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Wafer scan spot"),
    ])
    let v_sample : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Implant wafer"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_spot, "visible"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("Neutral path through deceleration gap"),
                  ]),
                  "visible",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_relative : @bridge.V = @bridge.call(v_sample, "worldToLocal", [
      @bridge.invoke(v_end_of, [
        @bridge.invoke(v_find, [@bridge.value("Terminal scan beam")]),
      ]),
    ])
    let v_wafer_surface : @bridge.V = @bridge.get(
      @bridge.get(v_sample, "children"),
      @bridge.text(@bridge.value(1)),
    )
    let v_surface : @bridge.V = @bridge.add(
      @bridge.get(@bridge.get(v_wafer_surface, "position"), "y"),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.get(v_wafer_surface, "scale"), "y")) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    let v_outside : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.get(v_relative, "x"),
            @bridge.get(v_relative, "z"),
          ]),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(v_wafer_surface, "scale"), "x"),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        ),
      ),
    ])
    let v_catcher : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Undeflected neutral catcher"),
    ])
    let v_neutral : @bridge.V = @bridge.call(v_catcher, "worldToLocal", [
      @bridge.invoke(v_end_of, [
        @bridge.invoke(v_find, [
          @bridge.value("Neutral path through deceleration gap"),
        ]),
      ]),
    ])
    let v_impact : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.global("Math"), "abs", [
          @bridge.add(@bridge.get(v_neutral, "x"), @bridge.value(0.5)),
        ]),
      ) *
      @bridge.number(@bridge.get(@bridge.get(v_catcher, "scale"), "x")),
    )
    let v_missed : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.get(v_neutral, "y"),
          ]),
        ) -
        @bridge.number(@bridge.value(0.5)),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.get(v_neutral, "z"),
          ]),
        ) -
        @bridge.number(@bridge.value(0.5)),
      ),
    ])
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.call(@bridge.global("Math"), "hypot", [
        @bridge.value(
          @bridge.number(@bridge.get(v_relative, "y")) -
          @bridge.number(v_surface),
        ),
        v_outside,
      ]),
      v_impact,
      v_missed,
    ])
  })
  let v_dose_profile_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_8655 : @bridge.V = arg_1
    let v_phase : @bridge.V = @bridge.get(group_8655, "phase")
    let v_zones : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(9))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        @bridge.invoke(v_find, [
          @bridge.add(@bridge.value("Implant dose zone "), v_i),
        ])
      }),
    ])
    let v_sweep : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(9)) *
      @bridge.number(
        @bridge.call(@bridge.get(bindings, "MathUtils"), "smoothstep", [
          v_phase,
          @bridge.value(0.02),
          @bridge.value(0.91),
        ]),
      ),
    )
    let v_probe : @bridge.V = @bridge.get(
      v_zones,
      @bridge.text(
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(
            @bridge.number(@bridge.get(v_zones, "length")) -
            @bridge.number(@bridge.value(1)),
          ),
          @bridge.call(@bridge.global("Math"), "floor", [v_sweep]),
        ]),
      ),
    )
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Implant wafer"),
    ])
    let v_hit : @bridge.V = @bridge.call(v_wafer, "worldToLocal", [
      @bridge.invoke(v_end_of, [
        @bridge.invoke(v_find, [@bridge.value("Terminal scan beam")]),
      ]),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v_find, [@bridge.value("Wafer scan spot")]),
                "visible",
              ),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_hit, "x")) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_probe, "position"), "x"),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_hit, "z")) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_probe, "position"), "z"),
                    ),
                  ),
                ]),
                @bridge.value(0.012),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.value(100)
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_zones, "map", [
            @bridge.value((v_zone : @bridge.V, v_i : @bridge.V) => {
              let v_dwell : @bridge.V = @bridge.call(
                @bridge.get(bindings, "MathUtils"),
                "clamp",
                [
                  @bridge.value(@bridge.number(v_sweep) - @bridge.number(v_i)),
                  @bridge.value(0),
                  @bridge.value(1),
                ],
              )
              return if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_zone, "visible"),
                      @bridge.value(
                        @bridge.compare(v_dwell, @bridge.value(0), ">"),
                      ),
                    ),
                  ),
                ) {
                @bridge.value(100)
              } else {
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_zone, "userData"),
                            "normalizedDose",
                          ),
                        ) -
                        @bridge.number(v_dwell),
                      ),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(100)),
                )
              }
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_towards : @bridge.V = @bridge.value((
    v_part : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @equipment_shapes.dispatch_normalize(
      @bridge.call(@bridge.invoke(v_world, [v_part, v_x, v_y, v_z]), "sub", [
        @bridge.invoke(v_world, [v_part]),
      ]),
      "normalize",
      [],
    )
  })
  let v_degrees : @bridge.V = @bridge.value((v_angle : @bridge.V) => {
    @bridge.call(@bridge.get(bindings, "MathUtils"), "radToDeg", [v_angle])
  })
  let v_throttle_end_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_disc_normal : @bridge.V = @bridge.invoke(v_towards, [
      @bridge.invoke(v_find, [@bridge.value("Butterfly shutoff disc")]),
      @bridge.value(0),
      @bridge.value(1),
      @bridge.value(0),
    ])
    let v_duct_axis : @bridge.V = @bridge.invoke(v_towards, [
      @bridge.invoke(v_find, [@bridge.value("Sectioned butterfly valve")]),
      @bridge.value(1),
      @bridge.value(0),
      @bridge.value(0),
    ])
    return @bridge.invoke(v_degrees, [
      @bridge.call(@bridge.global("Math"), "asin", [
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.call(v_disc_normal, "dot", [v_duct_axis]),
          ]),
        ]),
      ]),
    ])
  })
  let v_parallel_exit_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_field : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Magnetic scanner and corrector"),
    ])
    let v_axis : @bridge.V = @bridge.invoke(v_towards, [
      v_field,
      @bridge.value(1),
      @bridge.value(0),
      @bridge.value(0),
    ])
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @equipment_shapes.dispatch_get_objects_by_property(
              v_field,
              "getObjectsByProperty",
              [@bridge.value("name"), @bridge.value("Scan limit")],
            ),
            "map",
            [
              @bridge.value((v_line : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_line, "visible")),
                    ),
                  ) {
                  return @bridge.global("Infinity")
                }
                let v_beam : @bridge.V = @equipment_shapes.dispatch_normalize(
                  @bridge.call(@bridge.invoke(v_end_of, [v_line]), "sub", [
                    @bridge.invoke(v_end_of, [v_line, @bridge.value(3)]),
                  ]),
                  "normalize",
                  [],
                )
                return @bridge.invoke(v_degrees, [
                  @equipment_shapes.dispatch_angle_to(v_axis, "angleTo", [
                    v_beam,
                  ]),
                ])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_implant_vertical_angle_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
  ) => {
    let v_entry : @bridge.V = @bridge.invoke(v_world, [
      @bridge.invoke(v_find, [@bridge.value("Implant vertical entry slit")]),
    ])
    let v_exit : @bridge.V = @bridge.invoke(v_world, [
      @bridge.invoke(v_find, [@bridge.value("Implant vertical exit slit")]),
    ])
    let v_terminal : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Wafer end station"),
    ])
    let v_beam_world_end : @bridge.V = @bridge.invoke(v_end_of, [
      @bridge.invoke(v_find, [@bridge.value("Terminal scan beam")]),
    ])
    let v_beam : @bridge.V = @bridge.call(
      @bridge.call(v_terminal, "worldToLocal", [
        @bridge.call(v_beam_world_end, "clone", []),
      ]),
      "sub",
      [
        @bridge.call(v_terminal, "worldToLocal", [
          @bridge.invoke(v_end_of, [
            @bridge.invoke(v_find, [@bridge.value("Terminal scan beam")]),
            @bridge.value(2),
          ]),
        ]),
      ],
    )
    let v_measure : @bridge.V = @bridge.call(
      @bridge.call(v_terminal, "worldToLocal", [v_exit]),
      "sub",
      [@bridge.call(v_terminal, "worldToLocal", [v_entry])],
    )
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.invoke(v_degrees, [
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [
              @bridge.get(v_beam, "y"),
              @bridge.get(v_beam, "x"),
            ]),
          ) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [
              @bridge.get(v_measure, "y"),
              @bridge.get(v_measure, "x"),
            ]),
          ),
        ),
      ]),
    ])
  })
  let v_vacuum_manufacturing : @bridge.V = @bridge.object([
    (
      "DP-02",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("Lam Research · VECTOR PECVD 实机系列"),
              @bridge.value(
                "https://www.lamresearch.com/product/vector-product-family/",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 相机晶圆找正与测距附图"),
              @bridge.value(
                "https://patents.google.com/patent/US20220282380A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 四工位腔体与转位附图"),
              @bridge.value(
                "https://patents.google.com/patent/US20160179005A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 独立分气腔剖面"),
              @bridge.value(
                "https://patents.google.com/patent/US20160340781A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 多工位间隙及膜厚关系"),
              @bridge.value("https://patents.google.com/patent/US12421602B2/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装载锁合装",
              detail="装入两侧隔离阀，再合上装载锁盖和密封面。",
              chapter=4,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.25))),
                @bridge.value(1.45),
                @bridge.value(0.1),
              ]),
              installs=@bridge.list([
                @bridge.value("Load lock lid"),
                @bridge.value("Atmosphere-side gate"),
                @bridge.value("Vacuum-side gate"),
              ]),
            ),
            @equipment_plan.assembly(
              name="四工位转位轴",
              detail="升降轴穿过腔底密封，四组托叉对准固定工位。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.16),
                @bridge.value(0.08),
              ]),
              installs=@bridge.list([
                @bridge.value("Lift-and-rotate indexing spider"),
                @bridge.value("Indexer lift and rotary drive"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装加热盘与顶针",
              detail="陶瓷盘落到支座，三个顶针穿过盘孔，两区电热引线接到各自端子。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.41),
                @bridge.value(2.24),
              ]),
              installs=@bridge.list([@bridge.value("Fixed heated chuck")]),
            ),
            @equipment_plan.assembly(
              name="合装双区分气盘",
              detail="中央腔和外环分别接入供气，再将穿孔面板合到腔体。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(2.15),
                @bridge.value(1.12),
              ]),
              installs=@bridge.list([
                @bridge.value("Gas showerheads and manifold"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="校准片对中",
              detail="先起升再转位，承载环落下后比较校准片与加热盘的中心。",
              chapter=1,
              from_time=@bridge.value(0.055),
              to=0.96,
              metric="中心偏差",
              unit=@bridge.value("模型单位"),
              limit=0.01,
              measure=v_deposition_center_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.45),
                @bridge.value(1.12),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("AlN wafer seat")]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [@bridge.value("AlN wafer seat")]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.06),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="四工位面间距与平行度",
              detail="合拢后，对每块加热盘与分气面测中心和四个边缘点。",
              chapter=1,
              from_time=@bridge.value(0.78),
              to=0.96,
              samples=@bridge.list([@bridge.value(0.92), @bridge.value(0.96)]),
              metric="20 点最大间隙偏差",
              unit=@bridge.value("模型单位"),
              limit=0.012,
              measure=v_pedestal_gap_error,
              fixture="contact",
              tool_target=@bridge.value("Deposition pedestal face 2"),
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.66),
                @bridge.value(0.12),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Deposition shower face 2"),
                    ]),
                    "rotation",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Deposition shower face 2"),
                        ]),
                        "rotation",
                      ),
                      "x",
                    ),
                    @bridge.value(0.12),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="双阀抽空联锁",
              detail="两枚阀片均在密封位置才允许抽空。动阀移离密封，泵送和真空侧传片同时被锁住。",
              chapter=4,
              from_time=@bridge.value(0.1),
              to=0.525,
              samples=@bridge.list([
                @bridge.value(0.39),
                @bridge.value(0.46),
                @bridge.value(0.525),
              ]),
              metric="双阀联锁与密封偏差",
              unit=@bridge.value("模型单位"),
              limit=0.01,
              measure=v_gate_seal_error,
              fixture="vacuum",
              tool_target=@bridge.value("Load lock pressure status"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.25))),
                @bridge.value(1.45),
                @bridge.value(0.1),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Atmosphere-side valve plate"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Atmosphere-side valve plate"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.08),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="抽空、开门与复压时序",
              detail="检查进片、闭阀抽气、压力到位后真空侧开门、闭阀复压的状态。",
              chapter=4,
              from_time=@bridge.value(0.1),
              to=0.995,
              samples=@bridge.list([
                @bridge.value(0.2),
                @bridge.value(0.49),
                @bridge.value(0.675),
                @bridge.value(0.955),
                @bridge.value(0.995),
              ]),
              metric="模拟时序与压力偏差",
              unit=@bridge.value("比值"),
              limit=0.04,
              measure=v_load_lock_cycle_error,
              fixture="vacuum",
              tool_target=@bridge.value("Load lock pressure status"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.25))),
                @bridge.value(1.45),
                @bridge.value(0.1),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Load lock pressure status"),
                    ]),
                    "userData",
                  ),
                  "pumpCapacity",
                  @bridge.value(0.2),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="见证片成膜",
              detail="同一晶圆通过装载锁和腔内转位，再检查成膜厚度、覆盖尺寸和落座。",
              chapter=5,
              from_time=@bridge.value(0),
              to=0.989,
              metric="最大成膜偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_deposition_film_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.55),
                @bridge.value(1.12),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Deposition witness wafer surface"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Deposition witness wafer surface"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.04),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="五点膜厚轮廓",
              detail="分开读取中心和四个边缘标记，比较各点膜厚与片内均值。",
              chapter=5,
              from_time=@bridge.value(0.78),
              to=0.99,
              samples=@bridge.list([@bridge.value(0.973), @bridge.value(0.99)]),
              metric="片内最大相对偏差",
              unit=@bridge.value("%"),
              limit=3.0,
              measure=v_deposition_profile_error,
              fixture="optical",
              tool_target=@bridge.value("Deposition film profile"),
              focus=@bridge.list([
                @bridge.value(0.97),
                @bridge.value(1.55),
                @bridge.value(1.12),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Deposition film profile"),
                    ]),
                    "userData",
                  ),
                  "edgeBias",
                  @bridge.value(0.22),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
    (
      "ET-04",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("Lam Research · Kiyo45 实机照片"),
              @bridge.value(
                "https://newsroom.lamresearch.com/A-New-Life-for-Older-Equipment",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · Kiyo 系列与对称腔"),
              @bridge.value(
                "https://www.lamresearch.com/product/kiyo-product-family/",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 静电吸盘背氦与冷却剖面"),
              @bridge.value("https://patents.google.com/patent/US8520360B2/en"),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · 双区感应线圈及匹配回路"),
              @bridge.value("https://patents.google.com/patent/US9059678B2/en"),
            ]),
            @bridge.list([
              @bridge.value("VAT · 蝶阀图纸及操作手册"),
              @bridge.value(
                "https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001",
              ),
            ]),
            @bridge.list([
              @bridge.value("Lam Research · Kiyo 片内均匀性控制"),
              @bridge.value(
                "https://newsroom.lamresearch.com/2014-07-07-Lams-New-Etch-and-Deposition-Products-Control-Process-Variability-to-Enable-Advanced-Multiple-Patterning",
              ),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装双极静电吸盘",
              detail="叠装冷板、绝缘层、电极和陶瓷接触面，顶针穿过对应孔，最后放置边缘环。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(1.34),
                @bridge.value(0.16),
              ]),
              installs=@bridge.list([
                @bridge.value("Electrostatic chuck"),
                @bridge.value("Replaceable edge ring"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装介质窗与射频线圈",
              detail="将内外两区线圈降到介质窗上方，接通各自匹配支路。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.43))),
                @bridge.value(2.44),
                @bridge.value(0.04),
              ]),
              installs=@bridge.list([@bridge.value("Inductive source lid")]),
            ),
            @equipment_plan.assembly(
              name="接蝶阀与涡轮泵",
              detail="排气蝶阀连接腔体和涡轮泵，固定静叶与旋转轴各自落位。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(2.45),
                @bridge.value(1),
                @bridge.value(-@bridge.number(@bridge.value(0.33))),
              ]),
              installs=@bridge.list([
                @bridge.value("Sectioned butterfly valve"),
                @bridge.value("Turbomolecular pump section"),
              ]),
            ),
            @equipment_plan.assembly(
              name="合装传片狭缝与机械叉",
              detail="把狭缝组件装到腔室入口，托叉从通道侧对准三根升降顶针。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.26))),
                @bridge.value(1.49),
                @bridge.value(0.13),
              ]),
              installs=@bridge.list([
                @bridge.value("Etch wafer transfer slit"),
                @bridge.value("Etch load fork"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="校准蝶阀全开止点",
              detail="扫过开度行程后，以阀体轴线检查全开时阀片的平行度。",
              chapter=3,
              from_time=@bridge.value(0.1),
              to=0.5,
              metric="开位角偏差",
              unit=@bridge.value("°"),
              limit=1.0,
              measure=v_throttle_end_error,
              fixture="vacuum",
              focus=@bridge.list([
                @bridge.value(2.02),
                @bridge.value(1.224),
                @bridge.value(-@bridge.number(@bridge.value(0.36))),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Butterfly shutoff disc"),
                    ]),
                    "rotation",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Butterfly shutoff disc"),
                        ]),
                        "rotation",
                      ),
                      "y",
                    ),
                    @bridge.value(0.14),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="校准吸盘零位",
              detail="校准片随顶针落下，夹持后比较片底与陶瓷接触面的高度。",
              chapter=2,
              from_time=@bridge.value(0.06),
              to=0.5,
              metric="吸盘接触偏差",
              unit=@bridge.value("模型单位"),
              limit=0.009,
              measure=v_chuck_seat_error,
              fixture="contact",
              focus=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(1.313),
                @bridge.value(0.16),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Ceramic contact mesas"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Ceramic contact mesas"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.04),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="双区射频匹配",
              detail="内外支路调节机械电容，在方向耦合器读取归一化反射量。",
              chapter=1,
              from_time=@bridge.value(0.24),
              to=0.91,
              samples=@bridge.list([
                @bridge.value(0.84),
                @bridge.value(0.88),
                @bridge.value(0.91),
              ]),
              metric="模拟反射幅度",
              unit=@bridge.value("比值"),
              limit=0.06,
              measure=v_rf_reflection_error,
              fixture="electrical",
              tool_target=@bridge.value("RF directional coupler"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.76))),
                @bridge.value(2.74),
                @bridge.value(0.09),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Inner branch C5 moving electrode bank"),
                    ]),
                    "userData",
                  ),
                  "trimError",
                  @bridge.value(0.026),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="双区背氦保压与关断",
              detail="分别检查中心和外环供压。在夹持结束前关闭两路背氦。",
              chapter=2,
              from_time=@bridge.value(0.25),
              to=0.74,
              samples=@bridge.list([
                @bridge.value(0.44),
                @bridge.value(0.52),
                @bridge.value(0.65),
                @bridge.value(0.74),
              ]),
              metric="最大背氦模拟压力偏差",
              unit=@bridge.value("比值"),
              limit=0.07,
              measure=v_helium_pressure_error,
              fixture="vacuum",
              tool_target=@bridge.value("Inner helium supply line"),
              focus=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(1.313),
                @bridge.value(0.16),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Outer helium supply line"),
                    ]),
                    "userData",
                  ),
                  "conductance",
                  @bridge.value(0.66),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="真空抽排全行程验收",
              detail="蝶阀打开后记录泵送能力，并验证在关闭阀门后切断通量。",
              chapter=3,
              from_time=@bridge.value(0.2),
              to=0.94,
              samples=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(0.5),
                @bridge.value(0.62),
                @bridge.value(0.94),
              ]),
              metric="归一化通量超差",
              unit=@bridge.value("比值"),
              limit=0.04,
              measure=v_exhaust_throughput_error,
              fixture="vacuum",
              tool_target=@bridge.value("Turbomolecular pump section"),
              focus=@bridge.list([
                @bridge.value(2.45),
                @bridge.value(1.13),
                @bridge.value(-@bridge.number(@bridge.value(0.33))),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Turbomolecular pump section"),
                    ]),
                    "userData",
                  ),
                  "efficiency",
                  @bridge.value(0.62),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="刻蚀见证片",
              detail="抽排建立后点燃等离子体，对照保护区和暴露区的深度差。",
              chapter=5,
              from_time=@bridge.value(0.03),
              to=0.775,
              metric="台阶深度偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_etch_depth_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(1.39),
                @bridge.value(0.32),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Etch protected film segment"),
                    ]),
                    "scale",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Etch protected film segment"),
                        ]),
                        "scale",
                      ),
                      "y",
                    ),
                    @bridge.value(0.02),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="多点刻蚀台阶取样",
              detail="坐标固定的中心和边缘四点，每个位置都有保护区与暴露区。记录三个时刻的台阶深度。",
              chapter=5,
              from_time=@bridge.value(0.3),
              to=0.775,
              samples=@bridge.list([
                @bridge.value(0.45),
                @bridge.value(0.61),
                @bridge.value(0.775),
              ]),
              metric="四点最大台阶偏差",
              unit=@bridge.value("模型单位"),
              limit=0.005,
              measure=v_etched_profile_error,
              fixture="optical",
              tool_target=@bridge.value("Etch coupon profile"),
              focus=@bridge.list([
                @bridge.value(0.38),
                @bridge.value(1.39),
                @bridge.value(0.13),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Etch coupon profile"),
                    ]),
                    "userData",
                  ),
                  "edgeBias",
                  @bridge.value(0.3),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="同片上料、刻蚀与退料",
              detail="逐段检查托叉支承、闭阀刻蚀及试片退回时保留的台阶。",
              chapter=6,
              from_time=@bridge.value(0.03),
              to=0.965,
              samples=@bridge.list([
                @bridge.value(0.12),
                @bridge.value(0.49),
                @bridge.value(0.58),
                @bridge.value(0.91),
                @bridge.value(0.94),
              ]),
              metric="传片与轮廓最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.009,
              measure=v_etch_wafer_cycle_error,
              fixture="contact",
              tool_target=@bridge.value("Etch fork contact pad 0"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.6))),
                @bridge.value(1.49),
                @bridge.value(0.13),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Etch fork contact pad 0"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Etch fork contact pad 0"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.04),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
    (
      "IM-09",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("Applied Materials · VIISta Trident 实机照片"),
              @bridge.value(
                "https://www.appliedmaterials.com/us/en/product-library/viista-trident.html",
              ),
            ]),
            @bridge.list([
              @bridge.value("Axcelis · Purion 扫束和双弯校正图"),
              @bridge.value(
                "https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=2",
              ),
            ]),
            @bridge.list([
              @bridge.value("Axcelis · 束角监测及法拉第杯剖面"),
              @bridge.value(
                "https://www.axcelis.com/wp-content/uploads/2019/02/Axcelis_AnglePerformanceControl.pdf#page=2",
              ),
            ]),
            @bridge.list([
              @bridge.value("Axcelis · Purion H6 剂量监测"),
              @bridge.value(
                "https://www.axcelis.com/wp-content/uploads/2026/11/Tkach_Purion-H6-Next-Generation-High-Current-Ion-Implanter.pdf#page=2",
              ),
            ]),
            @bridge.list([
              @bridge.value("Axcelis · 末端晶圆搬送和阀室参考图"),
              @bridge.value(
                "https://www.axcelis.com/wp-content/uploads/2023/05/Father_of_Ion_Implantation.pdf#page=5",
              ),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="合装离子源与引出极",
              detail="灯丝盒、阴极与反射极装入弧腔，依次合上引出、抑制和接地极。",
              chapter=0,
              to=1.0,
              installs=@bridge.list([
                @bridge.value("Source and extraction stack"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装分析极靴和解析缝",
              detail="曲面极靴装到下磁轭，解析缝两片石墨挡块对向就位。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.02))),
                @bridge.value(1.88),
                @bridge.value(0.03),
              ]),
              installs=@bridge.list([
                @bridge.value("Curved analysis dipole"),
                @bridge.value("Resolving aperture frame"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装双弯校正磁铁",
              detail="扫束磁极及两组反向磁极分别对齐束线，后段将发散束线变为平行。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(1.3),
                @bridge.value(1.88),
                @bridge.value(0.48),
              ]),
              installs=@bridge.list([
                @bridge.value("Magnetic scanner and corrector"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装承片台与收集杯",
              detail="承片台装到双连杆扫描机构，两侧法拉第杯沿束线方向就位。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(2.59),
                @bridge.value(1.65),
                @bridge.value(0.45),
              ]),
              installs=@bridge.list([
                @bridge.value("Linear wafer stage"),
                @bridge.value("Negative-side Faraday cup"),
                @bridge.value("Positive-side Faraday cup"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装末端狭缝与托叉",
              detail="装入末端狭缝阀，对准导向与承片台。叉臂可沿导向送片。",
              chapter=5,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(2.74),
                @bridge.value(1.42),
                @bridge.value(-@bridge.number(@bridge.value(0.26))),
              ]),
              installs=@bridge.list([
                @bridge.value("Implant terminal handling module"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="解析缝束心对准",
              detail="以两块石墨挡片的中点为基准，读取选中轨迹的横向与高度偏差。",
              chapter=1,
              from_time=@bridge.value(0.17),
              to=0.42,
              metric="束心偏差",
              unit=@bridge.value("模型单位"),
              limit=0.014,
              measure=v_selected_slit_error,
              fixture="electrical",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.083))),
                @bridge.value(1.88),
                @bridge.value(0.45),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Resolving slit jaw"),
                        ]),
                        "children",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(
                            @bridge.invoke(v_find, [
                              @bridge.value("Resolving slit jaw"),
                            ]),
                            "children",
                          ),
                          @bridge.text(@bridge.value(0)),
                        ),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.09),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="校准出射平行度",
              detail="分别测量扫描两端离开校正磁铁后的方向，并与下游束管轴向比较。",
              chapter=2,
              from_time=@bridge.value(0.12),
              to=0.6,
              metric="最大出射角偏差",
              unit=@bridge.value("°"),
              limit=0.7,
              measure=v_parallel_exit_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(2.2),
                @bridge.value(1.88),
                @bridge.value(0.45),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("Scan limit")]),
                    "rotation",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [@bridge.value("Scan limit")]),
                        "rotation",
                      ),
                      "y",
                    ),
                    @bridge.value(0.1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="纵向束角与双狭缝",
              detail="转动两个狭缝至校准位置，以两缝中心线作为纵向束角基准。",
              chapter=6,
              from_time=@bridge.value(0.17),
              to=0.94,
              samples=@bridge.list([
                @bridge.value(0.84),
                @bridge.value(0.91),
                @bridge.value(0.94),
              ]),
              metric="纵向束角偏差",
              unit=@bridge.value("°"),
              limit=1.0,
              measure=v_implant_vertical_angle_error,
              fixture="optical",
              tool_target=@bridge.value("Implant vertical exit slit"),
              focus=@bridge.list([
                @bridge.value(2.61),
                @bridge.value(1.65),
                @bridge.value(0.45),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Implant vertical exit slit"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Implant vertical exit slit"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.035),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="末端交接与退叉验收",
              detail="分别在送片、落座和卸片检查同一晶圆，量取低位叉垫到片边以及晶圆到末端基准的偏差。",
              chapter=5,
              from_time=@bridge.value(0.04),
              to=0.93,
              samples=@bridge.list([
                @bridge.value(0.28),
                @bridge.value(0.32),
                @bridge.value(0.49),
                @bridge.value(0.51),
                @bridge.value(0.68),
                @bridge.value(0.72),
              ]),
              metric="最大交接偏差",
              unit=@bridge.value("模型单位"),
              limit=0.012,
              measure=v_implant_transfer_error,
              fixture="contact",
              tool_target=@bridge.value("Implant handoff datum"),
              focus=@bridge.list([
                @bridge.value(2.74),
                @bridge.value(1.42),
                @bridge.value(-@bridge.number(@bridge.value(0.26))),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Implant fork edge pad"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Implant fork edge pad"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.05),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="双侧法拉第杯收集校验",
              detail="横扫两端，分别检查正侧和负侧束线实际落到两个杯的收集电极。",
              chapter=3,
              from_time=@bridge.value(0),
              to=0.125,
              samples=@bridge.list([@bridge.value(0), @bridge.value(0.125)]),
              metric="两杯最大收集极偏差",
              unit=@bridge.value("模型单位"),
              limit=0.012,
              measure=v_faraday_center_error,
              fixture="electrical",
              tool_target=@bridge.value("Positive side current sample"),
              focus=@bridge.list([
                @bridge.value(2.65),
                @bridge.value(1.645),
                @bridge.value(1.16),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.call(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Positive side current sample"),
                        ]),
                        "parent",
                      ),
                      "getObjectByName",
                      [@bridge.value("Faraday collector electrode")],
                    ),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.call(
                          @bridge.get(
                            @bridge.invoke(v_find, [
                              @bridge.value("Positive side current sample"),
                            ]),
                            "parent",
                          ),
                          "getObjectByName",
                          [@bridge.value("Faraday collector electrode")],
                        ),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.07),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="见证片试扫与中性拦截",
              detail="在三处同时检查下弯束流落在移动晶圆上、直行中性束碰到挡块的实际入口面。",
              chapter=4,
              from_time=@bridge.value(0),
              to=0.082,
              samples=@bridge.list([
                @bridge.value(0.052),
                @bridge.value(0.0625),
                @bridge.value(0.082),
              ]),
              metric="着靶与截停最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.01,
              measure=v_wafer_impact_error,
              fixture="electrical",
              tool_target=@bridge.value("Undeflected neutral catcher"),
              focus=@bridge.list([
                @bridge.value(2.63),
                @bridge.value(1.66),
                @bridge.value(0.45),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Undeflected neutral catcher"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Undeflected neutral catcher"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.06),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="九点模拟剂量验收",
              detail="三条扫描带依次累积归一化剂量，对照片面实际着点和各点累计目标。",
              chapter=7,
              from_time=@bridge.value(0.06),
              to=0.98,
              samples=@bridge.list([
                @bridge.value(0.4),
                @bridge.value(0.64),
                @bridge.value(0.92),
                @bridge.value(0.98),
              ]),
              metric="九点最大剂量偏差",
              unit=@bridge.value("%"),
              limit=4.0,
              measure=v_dose_profile_error,
              fixture="electrical",
              tool_target=@bridge.value("Implant dose profile"),
              focus=@bridge.list([
                @bridge.value(2.75),
                @bridge.value(1.66),
                @bridge.value(0.45),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Implant dose profile"),
                    ]),
                    "userData",
                  ),
                  "lateralSlope",
                  @bridge.value(0.38),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ),
  ])
  @bridge.object([("vacuumManufacturing", v_vacuum_manufacturing)])
}
