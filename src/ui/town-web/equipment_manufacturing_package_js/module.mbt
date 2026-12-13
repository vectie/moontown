///|
/// src/ui/landmark-studio/web/equipment-manufacturing-package.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_blade_offsets : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    return @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_rim : @bridge.V = @bridge.invoke(v_find, [
            @bridge.add(@bridge.value("Dicing cutting rim "), v_side),
          ])
          let v_nominal : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_rim, "geometry"), "parameters"),
                    "points",
                  ),
                  "map",
                  [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_1521 : @bridge.V = arg_0
                      let v_x : @bridge.V = @bridge.get(group_1521, "x")
                      return v_x
                    }),
                  ],
                ),
              ]),
            ]),
          )
          return @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_nominal) *
                @bridge.number(@bridge.get(@bridge.get(v_rim, "scale"), "x")),
              ),
            ) -
            @bridge.number(@bridge.value(0.36)),
          )
        }),
      ],
    )
  })
  let v_force_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("FT-12 Kelvin reference load board"),
                ]),
                "userData",
              ),
              "contact",
            ),
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_cell : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 contact force bridge"),
    ])
    let v_plate : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 press force witness plate"),
    ])
    let v_spring : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("BGA witness spring"),
    ])
    let v_stroke : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.098)) *
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(1)) -
          @bridge.number(@bridge.get(@bridge.get(v_spring, "scale"), "y")),
        ),
      ),
    )
    let v_strain_deflection : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(0.018)) -
      @bridge.number(@bridge.get(@bridge.get(v_plate, "position"), "y")),
    )
    let v_stack_force : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(4)) * @bridge.number(@bridge.value(18)),
        ),
      ) *
      @bridge.number(v_stroke),
    )
    let v_load_reading : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(4)) *
                @bridge.number(@bridge.value(18)),
              ),
            ) *
            @bridge.number(v_strain_deflection),
          ),
        ) /
        @bridge.number(@bridge.value(0.24)),
      ),
      @bridge.get(@bridge.get(v_cell, "userData"), "offsetN"),
    )
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(v_stack_force) - @bridge.number(@bridge.value(2.52)),
        ),
      ]),
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(v_stack_force) - @bridge.number(v_load_reading),
        ),
      ]),
    ])
  })
  let v_reference_gain : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    return @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("FT-12 reference resistor 2"),
                ]),
                "userData",
              ),
              "ohms",
            ),
          ) *
          @bridge.number(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(v_find, [
                  @bridge.value("FT-12 Kelvin sense amplifier"),
                ]),
                "userData",
              ),
              "gain",
            ),
          ),
        ),
      ) /
      @bridge.number(@bridge.value(47)),
    )
  })
  let v_point : @bridge.V = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
      v_x, v_y, v_z,
    ])
  })
  let v_kerf_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_1601 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_prior : @bridge.V = @bridge.get(group_1601, "prior")
    let v_offsets : @bridge.V = @bridge.get(
      @bridge.method_if(v_prior, "get", [@bridge.value("双刀非接触测高")]),
      "adjustment",
    )
    let v_kerfs : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_kerf : @bridge.V = @bridge.invoke(v_find, [
            @bridge.add(@bridge.value("Dicing kerf witness "), v_side),
          ])
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_kerf, "visible"))),
            ) {
            return @bridge.global("Infinity")
          }
          let v_applied : @bridge.V = @bridge.get(
            @bridge.get(
              @bridge.invoke(v_find, [
                @bridge.add(@bridge.value("Dicing cutting rim "), v_side),
              ]),
              "userData",
            ),
            "appliedZeroOffset",
          )
          if @bridge.truth(
              @bridge.and_then(v_offsets, () => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isFinite", [
                        v_applied,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                v_offsets,
                                @bridge.text(
                                  if @bridge.truth(
                                      @bridge.value(
                                        @bridge.compare(
                                          v_side,
                                          @bridge.value(0),
                                          "<",
                                        ),
                                      ),
                                    ) {
                                    @bridge.value(0)
                                  } else {
                                    @bridge.value(1)
                                  },
                                ),
                              ),
                            ) -
                            @bridge.number(v_applied),
                          ),
                        ]),
                        @bridge.value(1.0e-7),
                        ">",
                      ),
                    )
                  },
                )
              }),
            ) {
            return @bridge.global("Infinity")
          }
          let v_street : @bridge.V = @bridge.invoke(v_find, [
            @bridge.add(@bridge.value("Dicing coupon street "), v_side),
          ])
          let v_start : @bridge.V = @bridge.call(v_street, "localToWorld", [
            @bridge.invoke(v_point, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.5))),
            ]),
          ])
          let v_end : @bridge.V = @bridge.call(v_street, "localToWorld", [
            @bridge.invoke(v_point, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.5),
            ]),
          ])
          let v_cut_start : @bridge.V = @bridge.call(v_kerf, "localToWorld", [
            @bridge.invoke(v_point, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.5))),
            ]),
          ])
          let v_cut_end : @bridge.V = @bridge.call(v_kerf, "localToWorld", [
            @bridge.invoke(v_point, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.5),
            ]),
          ])
          return @bridge.call(@bridge.global("Math"), "max", [
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.value(
                @bridge.number(@bridge.get(v_start, "x")) -
                @bridge.number(@bridge.get(v_cut_start, "x")),
              ),
            ]),
            @bridge.value(
              @bridge.number(@bridge.get(v_cut_start, "z")) -
              @bridge.number(@bridge.get(v_start, "z")),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_end, "z")) -
              @bridge.number(@bridge.get(v_cut_end, "z")),
            ),
          ])
        }),
      ],
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_kerfs])]),
    )
  })
  let v_ball_surface : @bridge.V = @bridge.value((
    v_specimen : @bridge.V,
    v_index : @bridge.V,
  ) => {
    let v_radius : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_balls : @bridge.V = @bridge.call(v_specimen, "getObjectByName", [
      @bridge.value("BGA solder ball array"),
    ])
    let v_transform : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"),
      [],
    )
    @bridge.call(v_balls, "getMatrixAt", [v_index, v_transform]) |> ignore
    v_radius.val = @bridge.get(
      @bridge.get(@bridge.get(v_balls, "geometry"), "parameters"),
      "radius",
    )
    return @bridge.call(v_balls, "localToWorld", [
      @bridge.call(
        @bridge.invoke(v_point, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(v_radius.val)),
          @bridge.value(0),
        ]),
        "applyMatrix4",
        [v_transform],
      ),
    ])
  })
  let v_reference_resistance_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
  ) => {
    let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_4562 : @bridge.V = @bridge.get(
      @bridge.invoke(v_find, [
        @bridge.value("FT-12 Kelvin reference load board"),
      ]),
      "userData",
    )
    let v_sample : @bridge.V = @bridge.get(group_4562, "sample")
    let v_contact : @bridge.V = @bridge.get(group_4562, "contact")
    if @bridge.truth(@bridge.value(!@bridge.truth(v_contact))) {
      return @bridge.global("Infinity")
    }
    let v_specimen : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(@bridge.value("Tracked BGA "), v_sample),
    ])
    let v_contacts : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(0),
        @bridge.value(3),
        @bridge.value(12),
        @bridge.value(15),
      ]),
      "map",
      [
        @bridge.value((v_index : @bridge.V) => {
          let v_tip : @bridge.V = @bridge.invoke(v_find, [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(15))),
              ) {
              @bridge.value("FT-12 reference pogo tip")
            } else {
              @bridge.add(@bridge.value("FT-12 Kelvin pogo "), v_index)
            },
          ])
          return @bridge.call(
            @bridge.call(v_tip, "localToWorld", [
              @bridge.invoke(v_point, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ]),
            "distanceTo",
            [@bridge.invoke(v_ball_surface, [v_specimen, v_index])],
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.call(v_contacts, "some", [
          @bridge.value((v_gap : @bridge.V) => {
            @bridge.value(@bridge.compare(v_gap, @bridge.value(0.003), ">"))
          }),
        ]),
      ) {
      return @bridge.global("Infinity")
    }
    let v_source : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 Kelvin force source"),
    ])
    let v_sense : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 Kelvin sense amplifier"),
    ])
    let v_reference : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.invoke(v_find, [
          @bridge.add(@bridge.value("FT-12 reference resistor "), v_sample),
        ]),
        "userData",
      ),
      "ohms",
    )
    v_current.val = @bridge.get(@bridge.get(v_source, "userData"), "current")
    let v_lead_resistance : @bridge.V = @bridge.value(0.7)
    let v_drive_voltage : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "min",
      [
        @bridge.value(0.66),
        @bridge.value(
          @bridge.number(v_current.val) *
          @bridge.number(@bridge.add(v_reference, v_lead_resistance)),
        ),
      ],
    )
    let v_total_current : @bridge.V = @bridge.value(
      @bridge.number(v_drive_voltage) /
      @bridge.number(@bridge.add(v_reference, v_lead_resistance)),
    )
    let v_sensed_voltage : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_sense, "userData"), "gain")) *
          @bridge.number(v_total_current),
        ),
      ) *
      @bridge.number(v_reference),
    )
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_sensed_voltage) / @bridge.number(v_current.val),
          ),
        ) -
        @bridge.number(
          @bridge.get(
            @bridge.list([@bridge.value(10), @bridge.value(47)]),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_sample) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
        ),
      ),
    ])
  })
  let v_position : @bridge.V = @bridge.value((v_object : @bridge.V) => {
    @bridge.call(v_object, "getWorldPosition", [@bridge.invoke(v_point, [])])
  })
  let v_blade_height_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
            "map",
            [
              @bridge.value((v_side : @bridge.V) => {
                let v_suffix : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_side, @bridge.value(0), "<"),
                    ),
                  ) {
                  @bridge.value("")
                } else {
                  @bridge.value(" right")
                }
                let v_emitter : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.add(
                    @bridge.value("Blade setup emitter path"),
                    v_suffix,
                  ),
                ])
                let v_receiver : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.add(
                    @bridge.value("Blade setup receiver path"),
                    v_suffix,
                  ),
                ])
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_emitter, "visible")),
                    ),
                  ) {
                  return @bridge.global("Infinity")
                }
                let v_sensor_axis : @bridge.V = @bridge.call(
                  @bridge.invoke(v_position, [v_emitter]),
                  "lerp",
                  [@bridge.invoke(v_position, [v_receiver]), @bridge.value(0.5)],
                )
                let v_rim : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.add(@bridge.value("Dicing cutting rim "), v_side),
                ])
                let v_radius : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_rim, "geometry"),
                            "parameters",
                          ),
                          "points",
                        ),
                        "map",
                        [
                          @bridge.value((arg_0 : @bridge.V) => {
                            let group_695 : @bridge.V = arg_0
                            let v_x : @bridge.V = @bridge.get(group_695, "x")
                            return v_x
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
                let v_edge : @bridge.V = @bridge.call(v_rim, "localToWorld", [
                  @bridge.invoke(v_point, [v_radius]),
                ])
                return @bridge.call(v_edge, "distanceTo", [v_sensor_axis])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_transfer_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_3147 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_phase : @bridge.V = @bridge.defaulted(
      @bridge.get(group_3147, "phase"),
      () => @bridge.value(0.66),
    )
    let v_die : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Tracked picked bare die"),
    ])
    let v_mate : @bridge.V = @bridge.invoke(v_position, [
      @bridge.invoke(v_find, [@bridge.value("PK-11 reference die aperture")]),
    ])
    let v_frame : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("PK-11 film-frame transfer datum"),
    ])
    let v_grip : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("PK-11 frame gripper"),
    ])
    let v_seating : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.66), "<")),
      ) {
      @bridge.value(0)
    } else {
      @bridge.call(
        @bridge.call(
          @bridge.invoke(v_find, [@bridge.value("Dicing film-frame carrier")]),
          "localToWorld",
          [
            @bridge.invoke(v_point, [
              @bridge.value(0),
              @bridge.value(0.306),
              @bridge.value(0),
            ]),
          ],
        ),
        "distanceTo",
        [
          @bridge.invoke(v_position, [
            @bridge.invoke(v_find, [
              @bridge.value("PK-11 frame receiver socket"),
            ]),
          ]),
        ],
      )
    }
    let v_grip_contacts : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.call(
            @bridge.call(
              @bridge.invoke(v_find, [
                @bridge.add(@bridge.value("PK-11 grip shoe "), v_side),
              ]),
              "localToWorld",
              [
                @bridge.invoke(v_point, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(0),
                ]),
              ],
            ),
            "distanceTo",
            [
              @bridge.call(
                @bridge.invoke(v_find, [
                  @bridge.add(
                    @bridge.value("PK-11 frame handling lug "),
                    v_side,
                  ),
                ]),
                "localToWorld",
                [
                  @bridge.invoke(v_point, [
                    @bridge.value(0),
                    @bridge.value(0.5),
                    @bridge.value(0),
                  ]),
                ],
              ),
            ],
          )
        }),
      ],
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([
          @bridge.call(
            @bridge.call(v_die, "localToWorld", [
              @bridge.invoke(v_point, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
                @bridge.value(0),
              ]),
            ]),
            "distanceTo",
            [v_mate],
          ),
        ]),
        @bridge.list([
          @bridge.call(@bridge.invoke(v_position, [v_frame]), "distanceTo", [
            @bridge.invoke(v_position, [v_grip]),
          ]),
        ]),
        @bridge.list([v_seating]),
        @bridge.call(@bridge.global("Array"), "from", [v_grip_contacts]),
      ]),
    )
  })
  let v_thermal_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let group_5521 : @bridge.V = @bridge.get(
      @bridge.invoke(v_find, [
        @bridge.value("FT-12 Kelvin reference load board"),
      ]),
      "userData",
    )
    let v_sample : @bridge.V = @bridge.get(group_5521, "sample")
    let v_contact : @bridge.V = @bridge.get(group_5521, "contact")
    if @bridge.truth(@bridge.value(!@bridge.truth(v_contact))) {
      return @bridge.global("Infinity")
    }
    let v_sensor : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 RTD sensor"),
    ])
    let v_specimen : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(@bridge.value("Tracked BGA "), v_sample),
    ])
    let v_at : @bridge.V = @bridge.call(v_specimen, "worldToLocal", [
      @bridge.invoke(v_position, [v_sensor]),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.get(v_at, "x"),
                ]),
                @bridge.value(0.084),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.get(v_at, "z"),
                  ]),
                  @bridge.value(0.084),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_at, "y")) -
                    @bridge.number(@bridge.value(0.028)),
                  ),
                ]),
                @bridge.value(0.004),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_rtd_error : @bridge.V = @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(
          @bridge.get(@bridge.get(v_sensor, "userData"), "temperatureC"),
        ) -
        @bridge.number(
          @bridge.get(
            @bridge.list([@bridge.value(36), @bridge.value(54)]),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_sample) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
        ),
      ),
    ])
    return v_rtd_error
  })
  let v_vision_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_specimen : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Tracked BGA 1"),
    ])
    let v_first : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 fiducial -1"),
    ])
    let v_last : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 fiducial 1"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_first, "parent"), "visible")),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.call(
        @bridge.invoke(v_ball_surface, [v_specimen, @bridge.value(0)]),
        "distanceTo",
        [@bridge.invoke(v_position, [v_first])],
      ),
      @bridge.call(
        @bridge.invoke(v_ball_surface, [v_specimen, @bridge.value(15)]),
        "distanceTo",
        [@bridge.invoke(v_position, [v_last])],
      ),
    ])
  })
  let v_continuity_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_pulse : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("FT-12 BGA test pulse"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_pulse, "visible"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_find, [
                    @bridge.value("FT-12 instrument coolant tracer"),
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
    let v_ball : @bridge.V = @bridge.invoke(v_ball_surface, [
      @bridge.invoke(v_find, [@bridge.value("Tracked BGA 1")]),
      @bridge.value(15),
    ])
    let v_pogo : @bridge.V = @bridge.call(
      @bridge.invoke(v_find, [@bridge.value("FT-12 reference pogo tip")]),
      "localToWorld",
      [
        @bridge.invoke(v_point, [
          @bridge.value(0),
          @bridge.value(0.5),
          @bridge.value(0),
        ]),
      ],
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([@bridge.call(v_ball, "distanceTo", [v_pogo])]),
        @bridge.list([
          @bridge.call(v_ball, "distanceTo", [
            @bridge.invoke(v_position, [v_pulse]),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([@bridge.value("supply"), @bridge.value("return")]),
            "map",
            [
              @bridge.value((v_side : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_position, [
                    @bridge.invoke(v_find, [
                      @bridge.add(@bridge.value("FT-12 rack "), v_side),
                    ]),
                  ]),
                  "distanceTo",
                  [
                    @bridge.invoke(v_position, [
                      @bridge.invoke(v_find, [
                        @bridge.add(@bridge.value("FT-12 card "), v_side),
                      ]),
                    ]),
                  ],
                )
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_horizontal_gap : @bridge.V = @bridge.value((
    v_a : @bridge.V,
    v_b : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(@bridge.get(v_a, "x")) -
        @bridge.number(@bridge.get(v_b, "x")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_a, "z")) -
        @bridge.number(@bridge.get(v_b, "z")),
      ),
    ])
  })
  let v_ejector_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_cap : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Vacuum ejector cap with real bores"),
    ])
    let v_tape : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Flexible dicing tape"),
    ])
    let v_tape_height : @bridge.V = @bridge.get(
      @bridge.call(v_tape, "localToWorld", [
        @bridge.invoke(v_point, [
          @bridge.value(0),
          @bridge.call(
            @bridge.get(
              @bridge.get(@bridge.get(v_tape, "geometry"), "attributes"),
              "position",
            ),
            "getY",
            [@bridge.value(0)],
          ),
          @bridge.value(0),
        ]),
      ]),
      "y",
    )
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.041))),
              @bridge.value(0.041),
            ]),
            "flatMap",
            [
              @bridge.value((v_x : @bridge.V) => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(0.041))),
                    @bridge.value(0.041),
                  ]),
                  "map",
                  [
                    @bridge.value((v_z : @bridge.V, v_i : @bridge.V) => {
                      let v_pin : @bridge.V = @bridge.invoke(v_find, [
                        @bridge.add(
                          @bridge.value("Tape ejector pin "),
                          @bridge.add(
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.compare(v_x, @bridge.value(0), ">"),
                                ),
                              ) {
                              @bridge.value(2)
                            } else {
                              @bridge.value(0)
                            },
                            v_i,
                          ),
                        ),
                      ])
                      let v_tip : @bridge.V = @bridge.call(
                        v_pin,
                        "localToWorld",
                        [
                          @bridge.invoke(v_point, [
                            @bridge.value(0),
                            @bridge.value(0.5),
                            @bridge.value(0),
                          ]),
                        ],
                      )
                      let v_bore : @bridge.V = @bridge.call(
                        v_cap,
                        "localToWorld",
                        [
                          @bridge.invoke(v_point, [
                            v_x,
                            @bridge.value(-@bridge.number(v_z)),
                            @bridge.value(0.036),
                          ]),
                        ],
                      )
                      return @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.invoke(v_horizontal_gap, [v_tip, v_bore]),
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(@bridge.get(v_tip, "y")) -
                            @bridge.number(v_tape_height),
                          ),
                        ]),
                      ])
                    }),
                  ],
                )
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_groove_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_optics : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("PK-11 groove profiler head"),
    ])
    let group_2461 : @bridge.V = @bridge.get(v_optics, "userData")
    let v_active_side : @bridge.V = @bridge.get(group_2461, "activeSide")
    let v_active_section : @bridge.V = @bridge.get(group_2461, "activeSection")
    let v_key : @bridge.V = @bridge.add(
      @bridge.add(v_active_side, @bridge.value(" ")),
      v_active_section,
    )
    let v_rim : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(@bridge.value("PK-11 cut section "), v_key),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_horizontal_gap, [
              @bridge.invoke(v_position, [v_optics]),
              @bridge.invoke(v_position, [v_rim]),
            ]),
            @bridge.value(0.008),
            ">",
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_left : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(
        @bridge.add(@bridge.value("PK-11 groove wall "), v_key),
        @bridge.value(" -1"),
      ),
    ])
    let v_right : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(
        @bridge.add(@bridge.value("PK-11 groove wall "), v_key),
        @bridge.value(" 1"),
      ),
    ])
    let v_floor : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(@bridge.value("PK-11 groove floor "), v_key),
    ])
    let v_chip : @bridge.V = @bridge.invoke(v_find, [
      @bridge.add(@bridge.value("PK-11 chip boundary "), v_key),
    ])
    let v_width : @bridge.V = @bridge.call(
      @bridge.invoke(v_position, [v_left]),
      "distanceTo",
      [@bridge.invoke(v_position, [v_right])],
    )
    let v_depth : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.invoke(v_position, [v_rim]), "y")) -
      @bridge.number(@bridge.get(@bridge.invoke(v_position, [v_floor]), "y")),
    )
    let v_edge_loss : @bridge.V = @bridge.call(
      @bridge.invoke(v_position, [v_chip]),
      "distanceTo",
      [@bridge.invoke(v_position, [v_right])],
    )
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(0.036)),
        ),
      ]),
      @bridge.call(@bridge.global("Math"), "abs", [
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.011)),
        ),
      ]),
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_edge_loss) - @bridge.number(@bridge.value(0.004)),
        ),
      ]),
    ])
  })
  let v_placement_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_die : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Tracked picked bare die"),
    ])
    let v_pad : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Die attach witness pad"),
    ])
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([
          @bridge.call(
            @bridge.call(v_die, "localToWorld", [
              @bridge.invoke(v_point, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
                @bridge.value(0),
              ]),
            ]),
            "distanceTo",
            [
              @bridge.call(v_pad, "localToWorld", [
                @bridge.invoke(v_point, [
                  @bridge.value(0),
                  @bridge.value(0.5),
                  @bridge.value(0),
                ]),
              ]),
            ],
          ),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
            "map",
            [
              @bridge.value((v_index : @bridge.V) => {
                @bridge.invoke(v_horizontal_gap, [
                  @bridge.invoke(v_position, [
                    @bridge.invoke(v_find, [
                      @bridge.add(@bridge.value("PK-11 die corner "), v_index),
                    ]),
                  ]),
                  @bridge.invoke(v_position, [
                    @bridge.invoke(v_find, [
                      @bridge.add(
                        @bridge.value("PK-11 placement fiducial "),
                        v_index,
                      ),
                    ]),
                  ]),
                ])
              }),
            ],
          ),
        ]),
      ]),
    )
  })
  let v_sorting_errors : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_7477 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_prior : @bridge.V = @bridge.get(group_7477, "prior")
    let v_gain : @bridge.V = @bridge.get(
      @bridge.method_if(v_prior, "get", [
        @bridge.value("两颗参考件四线校验"),
      ]),
      "adjustment",
    )
    return @bridge.get(
      @bridge.call(
        @bridge.list([
          @bridge.list([@bridge.value("pass"), @bridge.value("合格盘")]),
          @bridge.list([@bridge.value("review"), @bridge.value("复核盘")]),
        ]),
        "filter",
        [
          @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
            let group_7592 : @bridge.V = arg_0
            let v_result : @bridge.V = @bridge.get(group_7592, "0")
            let v_tray : @bridge.V = @bridge.get(group_7592, "1")
            let v_specimen : @bridge.V = @bridge.invoke(v_find, [
              @bridge.add(
                @bridge.value("Tracked BGA "),
                @bridge.add(v_index, @bridge.value(1)),
              ),
            ])
            return @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_specimen, "userData"),
                      "testResult",
                    ),
                    v_result,
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(!@bridge.equal(v_gain, @bridge.missing)),
                    () => {
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(@bridge.global("Number"), "isFinite", [
                              @bridge.get(
                                @bridge.get(v_specimen, "userData"),
                                "appliedReferenceGain",
                              ),
                            ]),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(@bridge.global("Math"), "abs", [
                                @bridge.value(
                                  @bridge.number(v_gain) -
                                  @bridge.number(
                                    @bridge.get(
                                      @bridge.get(v_specimen, "userData"),
                                      "appliedReferenceGain",
                                    ),
                                  ),
                                ),
                              ]),
                              @bridge.value(1.0e-7),
                              ">",
                            ),
                          )
                        },
                      )
                    },
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(v_horizontal_gap, [
                      @bridge.invoke(v_position, [v_specimen]),
                      @bridge.invoke(v_position, [
                        @bridge.invoke(v_find, [v_tray]),
                      ]),
                    ]),
                    @bridge.value(0.01),
                    ">",
                  ),
                )
              },
            )
          }),
        ],
      ),
      "length",
    )
  })
  let v_package_manufacturing : @bridge.V = @bridge.object([
    (
      "PK-11",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value(
                "DISCO · DFD6363 实机、对向双主轴与切槽检查",
              ),
              @bridge.value(
                "https://www.disco.co.jp/eg/products/dicer/dfd6363.html",
              ),
            ]),
            @bridge.list([
              @bridge.value(
                "DISCO · 6000 系列刀片安装、非接触测高与试切",
              ),
              @bridge.value(
                "https://www-hq.disco.co.jp/eg/training/course/doc/dicing/DFD6560_OP.pdf#page=4",
              ),
            ]),
            @bridge.list([
              @bridge.value("DISCO · 刀刃对射传感器剖图"),
              @bridge.value("https://patents.google.com/patent/US6552811B2/en"),
            ]),
            @bridge.list([
              @bridge.value("DISCO · DFD6363 三维轮廓仪"),
              @bridge.value(
                "https://www.disco.co.jp/eg/news/corp/2023_3d_profiler.html",
              ),
            ]),
            @bridge.list([
              @bridge.value("DISCO · 切槽与崩边抽样检查"),
              @bridge.value(
                "https://www.disco.co.jp/eg/support/manual_dl/shopping/sample/UD0WVEAK00A__.PDF#page=11",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASMPT · AD830Plus 贴片设备实机"),
              @bridge.value(
                "https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASM · 顶针测高与帽孔示意图"),
              @bridge.value(
                "https://patents.google.com/patent/US20210354355A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("ASM · 吸嘴、视觉和落片反馈图"),
              @bridge.value("https://patents.google.com/patent/US8651159B2/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="走台与真空盘",
              detail="先装旋转接头与气密盖，再就位多孔陶瓷盘和夹框。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.96))),
                @bridge.value(1.13),
                @bridge.value(0.35),
              ]),
              installs=@bridge.list([
                @bridge.value("Dicing stationary vacuum shaft"),
                @bridge.value("Dicing rotary bearing cage"),
                @bridge.value("Dicing theta rotor"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装入相向主轴",
              detail="两侧气浮主轴沿轴心进入定子。刀片、法兰和冷却喷口随各自的主轴就位。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.96))),
                @bridge.value(1.65),
                @bridge.value(-@bridge.number(@bridge.value(0.14))),
              ]),
              installs=@bridge.list([
                @bridge.value("Dicing opposed spindle -1"),
                @bridge.value("Dicing opposed spindle 1"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装顶针与吸嘴",
              detail="贴装工位装入帽孔定位的顶针和真空吸嘴，再放入参考裸晶。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(1.74),
                @bridge.value(1.35),
                @bridge.value(0.6),
              ]),
              installs=@bridge.list([
                @bridge.value("Tape underside ejector"),
                @bridge.value("旋转吸嘴臂"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装贴膜框转运桥",
              detail="把夹具滑车装上横轨，检查垂直伸缩轴与下游接框座。",
              chapter=4,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.54))),
                @bridge.value(2.13),
                @bridge.value(0.5),
              ]),
              installs=@bridge.list([
                @bridge.value("PK-11 film-frame transfer bridge"),
              ]),
              tool_target=@bridge.value("PK-11 bridge carriage"),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="双刀非接触测高",
              detail="走台把对射传感器送到两片刀下。以刀刃刚进入光束的位置建立两侧高度基准。",
              chapter=1,
              from_time=@bridge.value(0.07),
              to=0.134,
              metric="双刀最大测高偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_blade_height_error,
              calibration=v_blade_offsets,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.96))),
                @bridge.value(1.32),
                @bridge.value(0),
              ]),
              tool_target=@bridge.value("Non-contact blade tip setup -1"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Non-contact blade tip setup 1"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Non-contact blade tip setup 1"),
                        ]),
                        "position",
                      ),
                      "y",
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
              name="顶针帽孔与高度",
              detail="顶针穿过帽孔顶起膜面。检查四针与各自孔轴以及膜面基准的偏差。",
              chapter=3,
              from_time=@bridge.value(0.015),
              to=0.16,
              metric="针尖最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.004,
              measure=v_ejector_error,
              fixture="mechanical",
              focus=@bridge.list([
                @bridge.value(1.38),
                @bridge.value(1.11),
                @bridge.value(0.63),
              ]),
              tool_target=@bridge.value("Vacuum ejector cap with real bores"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("Tape ejector pin 0")]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Tape ejector pin 0"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.028),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="见证晶圆湿切",
              detail="先应用双刀 Z 基准，再转刀预润湿。两条试切线均与见证切割道重合后才放行。",
              chapter=1,
              from_time=@bridge.value(0.3),
              to=0.94,
              metric="切槽最大偏离或缺口",
              unit=@bridge.value("模型单位"),
              limit=0.026,
              measure=v_kerf_error,
              fixture="fluid",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.96))),
                @bridge.value(1.18),
                @bridge.value(0.1),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Dicing coupon street -1"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Dicing coupon street -1"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.065),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="切槽宽度、深度与崩边",
              detail="轮廓仪依次对准两槽各三个截面。按模型阈值检查开口、槽底和边缘崩口。",
              chapter=5,
              from_time=@bridge.value(0.02),
              to=0.9,
              samples=@bridge.list([
                @bridge.value(0.1),
                @bridge.value(0.25),
                @bridge.value(0.4),
                @bridge.value(0.6),
                @bridge.value(0.75),
                @bridge.value(0.9),
              ]),
              metric="截面最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_groove_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.96))),
                @bridge.value(1.71),
                @bridge.value(0.46),
              ]),
              tool_target=@bridge.value("PK-11 groove profiler head"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("PK-11 chip boundary -1 1"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("PK-11 chip boundary -1 1"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.025),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="同框转运和接框",
              detail="同一贴膜框随夹具离开走台。参考裸片留在实际膜框上，直到同一个框落入贴装接框座。",
              chapter=4,
              from_time=@bridge.value(0),
              to=0.66,
              samples=@bridge.list([
                @bridge.value(0.21),
                @bridge.value(0.45),
                @bridge.value(0.66),
              ]),
              metric="夹具、贴膜框与接框座最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_transfer_error,
              fixture="mechanical",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.48))),
                @bridge.value(1.79),
                @bridge.value(0.56),
              ]),
              tool_target=@bridge.value("PK-11 frame gripper"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("PK-11 frame receiver socket"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("PK-11 frame receiver socket"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.045),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="同颗裸晶落片与转角",
              detail="从同一个膜框取参考裸晶并落到基板。用底面接触和两个角基准核验平移与转角。",
              chapter=4,
              from_time=@bridge.value(0.66),
              to=0.99,
              samples=@bridge.list([@bridge.value(0.955), @bridge.value(0.99)]),
              metric="落片接触与角基准最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.006,
              measure=v_placement_error,
              fixture="contact",
              focus=@bridge.list([
                @bridge.value(2.05),
                @bridge.value(1.29),
                @bridge.value(0.55),
              ]),
              tool_target=@bridge.value("Die attach witness pad"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("真空吸针")]),
                    "userData",
                  ),
                  "angularBias",
                  @bridge.value(0.32),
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
      "FT-12",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value(
                "Advantest · M4871 实机、视觉对准与温控资料",
              ),
              @bridge.value(
                "https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1",
              ),
            ]),
            @bridge.list([
              @bridge.value("Advantest · V93000 平台与仪器卡实机"),
              @bridge.value(
                "https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/",
              ),
            ]),
            @bridge.list([
              @bridge.value(
                "Advantest · V93000 维护、诊断与校准课程",
              ),
              @bridge.value(
                "https://www.advantest.com/en/customer-services/customer-training/onsite-training-na/maintenance-training/v93000/",
              ),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 参考靶、相机与插座校准图"),
              @bridge.value("https://patents.google.com/patent/US8294759B2/en"),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 焊球和插座中心对位图"),
              @bridge.value("https://patents.google.com/patent/US9316686B2/en"),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 触针至负载板的校准示意图"),
              @bridge.value(
                "https://www3.advantest.com/documents/11348/d0bf6389-2381-4930-9281-0069c1ea2b86#page=5",
              ),
            ]),
            @bridge.list([
              @bridge.value(
                "Advantest · Kelvin 测量的独立激励与采样",
              ),
              @bridge.value(
                "https://www.advantest.com/en/news/2018/20180502.html",
              ),
            ]),
            @bridge.list([
              @bridge.value("Advantest · 参考电阻测量与自校准"),
              @bridge.value(
                "https://www3.advantest.com/documents/11348/87c46e1e-af46-4d55-8c7f-0e2a3968a65e#page=1",
              ),
            ]),
            @bridge.list([
              @bridge.value(
                "测试分选机 · 温度传感器、压头和插座附图",
              ),
              @bridge.value("https://patents.google.com/patent/US11307248B2/en"),
            ]),
            @bridge.list([
              @bridge.value(
                "NEC · BGA 插座对位与接触载荷检测附图",
              ),
              @bridge.value("https://patents.google.com/patent/US6445201B1/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="安装料盘升降与挡爪",
              detail="料仓和升降台就位，四个挡爪承接上层托盘，下层托盘沿滚轮送出。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.15))),
                @bridge.value(1.36),
                @bridge.value(0.55),
              ]),
              installs=@bridge.list([
                @bridge.value("Input tray singulator"),
                @bridge.value("Infeed rollers"),
              ]),
            ),
            @equipment_plan.assembly(
              name="安装温控压头和插座",
              detail="把弹簧触针插座、铜热靴、陶瓷加热片和冷却盖装在同一接触轴线上。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(1.16),
                @bridge.value(1.59),
                @bridge.value(-@bridge.number(@bridge.value(0.66))),
              ]),
              installs=@bridge.list([@bridge.value("温控插座")]),
            ),
            @equipment_plan.assembly(
              name="插入仪器卡并锁紧",
              detail="卡盒沿导轨与背板对接。先锁紧卡盒及供回液快接，再允许冷却液进入。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.33))),
                @bridge.value(1.69),
                @bridge.value(-@bridge.number(@bridge.value(0.26))),
              ]),
              installs=@bridge.list([
                @bridge.value("FT-12 automatic test instrument rack"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="仰视焊球对位",
              detail="取放头携带校准样件通过仰视镜头。用两个角部焊球与靶标校正平移和旋转。",
              chapter=4,
              from_time=@bridge.value(0),
              to=0.93,
              metric="双靶标最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.004,
              measure=v_vision_error,
              fixture="optical",
              focus=@bridge.list([
                @bridge.value(0.56),
                @bridge.value(1.31),
                @bridge.value(-@bridge.number(@bridge.value(0.39))),
              ]),
              tool_target=@bridge.value("FT-12 upward alignment camera"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("FT-12 package alignment reticle"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("FT-12 package alignment reticle"),
                        ]),
                        "position",
                      ),
                      "x",
                    ),
                    @bridge.value(0.065),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="压头与样件接触零点",
              detail="热靴接触样件上表面时建立压接零点。检查热靴和样件是否同步压下。",
              chapter=2,
              from_time=@bridge.value(0.08),
              to=0.55,
              metric="热靴接触偏差",
              unit=@bridge.value("模型单位"),
              limit=0.004,
              fixture="contact",
              focus=@bridge.list([
                @bridge.value(1.16),
                @bridge.value(1.57),
                @bridge.value(-@bridge.number(@bridge.value(0.64))),
              ]),
              tool_target=@bridge.value("Thermal contact shoe"),
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.call(
                  @bridge.call(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Thermal contact shoe"),
                        ]),
                        "children",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "localToWorld",
                    [
                      @bridge.invoke(v_point, [
                        @bridge.value(0),
                        @bridge.value(-@bridge.number(@bridge.value(0.5))),
                        @bridge.value(0),
                      ]),
                    ],
                  ),
                  "distanceTo",
                  [
                    @bridge.call(
                      @bridge.invoke(v_find, [@bridge.value("Tracked BGA 1")]),
                      "localToWorld",
                      [
                        @bridge.invoke(v_point, [
                          @bridge.value(0),
                          @bridge.value(0.028),
                          @bridge.value(0),
                        ]),
                      ],
                    ),
                  ],
                )
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Thermal contact shoe"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Thermal contact shoe"),
                        ]),
                        "position",
                      ),
                      "z",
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
              name="两颗参考件四线校验",
              detail="四个触头把电流和电压分开接入两颗标准电阻。以模拟读数计算电阻误差。",
              chapter=5,
              from_time=@bridge.value(0),
              to=0.885,
              samples=@bridge.list([
                @bridge.value(0.35),
                @bridge.value(0.385),
                @bridge.value(0.85),
                @bridge.value(0.885),
              ]),
              metric="参考电阻最大偏差",
              unit=@bridge.value("Ω（模拟）"),
              limit=0.3,
              measure=v_reference_resistance_error,
              calibration=v_reference_gain,
              fixture="electrical",
              focus=@bridge.list([
                @bridge.value(1.16),
                @bridge.value(1.46),
                @bridge.value(-@bridge.number(@bridge.value(0.66))),
              ]),
              tool_target=@bridge.value("FT-12 Kelvin reference load board"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("FT-12 Kelvin sense amplifier"),
                    ]),
                    "userData",
                  ),
                  "gain",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("FT-12 Kelvin sense amplifier"),
                        ]),
                        "userData",
                      ),
                      "gain",
                    ),
                    @bridge.value(0.075),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="冷却互锁与回路联试",
              detail="供回液快接到位，弹簧触点压住参考焊球，才允许测试信号经背板抵达被测件。",
              chapter=3,
              from_time=@bridge.value(0.27),
              to=0.663,
              metric="快接与电触点最大偏差",
              unit=@bridge.value("模型单位"),
              limit=0.004,
              measure=v_continuity_error,
              fixture="electrical",
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.67))),
                @bridge.value(1.56),
                @bridge.value(-@bridge.number(@bridge.value(0.51))),
              ]),
              tool_target=@bridge.value("FT-12 card supply"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("FT-12 card supply")]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("FT-12 card supply"),
                        ]),
                        "position",
                      ),
                      "y",
                    ),
                    @bridge.value(0.055),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="压接载荷抽检",
              detail="参考件压接时，同时读取四只见证弹簧行程和独立载荷桥，核对模型中的总压接力。",
              chapter=5,
              from_time=@bridge.value(0),
              to=0.885,
              samples=@bridge.list([
                @bridge.value(0.35),
                @bridge.value(0.385),
                @bridge.value(0.85),
                @bridge.value(0.885),
              ]),
              metric="弹簧行程与独立载荷桥最大偏差",
              unit=@bridge.value("N（模拟）"),
              limit=0.24,
              measure=v_force_error,
              fixture="contact",
              focus=@bridge.list([
                @bridge.value(1.16),
                @bridge.value(1.56),
                @bridge.value(-@bridge.number(@bridge.value(0.57))),
              ]),
              tool_target=@bridge.value("FT-12 press force witness plate"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("FT-12 contact force bridge"),
                    ]),
                    "userData",
                  ),
                  "offsetN",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("FT-12 contact force bridge"),
                        ]),
                        "userData",
                      ),
                      "offsetN",
                    ),
                    @bridge.value(0.55),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="双温保温回读",
              detail="热靴在两个模拟温度台阶分别压紧参考件。保温时分两次读取接触面温度。",
              chapter=5,
              from_time=@bridge.value(0),
              to=0.885,
              samples=@bridge.list([
                @bridge.value(0.365),
                @bridge.value(0.385),
                @bridge.value(0.865),
                @bridge.value(0.885),
              ]),
              metric="RTD 最大温差",
              unit=@bridge.value("°C（模拟）"),
              limit=0.45,
              measure=v_thermal_error,
              fixture="thermal",
              focus=@bridge.list([
                @bridge.value(1.16),
                @bridge.value(1.6),
                @bridge.value(-@bridge.number(@bridge.value(0.66))),
              ]),
              tool_target=@bridge.value("FT-12 RTD sensor"),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("FT-12 RTD sensor")]),
                    "userData",
                  ),
                  "offsetC",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("FT-12 RTD sensor"),
                        ]),
                        "userData",
                      ),
                      "offsetC",
                    ),
                    @bridge.value(1.8),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="双参考件分盘验收",
              detail="按四线参考增益校正回测，再检查两颗已知样件是否实际落入各自指定料盘。",
              chapter=1,
              from_time=@bridge.value(0),
              to=0.99,
              metric="错盘数",
              unit=@bridge.value("件"),
              limit=0.0,
              measure=v_sorting_errors,
              fixture="mechanical",
              focus=@bridge.list([
                @bridge.value(1.05),
                @bridge.value(1.48),
                @bridge.value(0.48),
              ]),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("Tracked BGA 1")]),
                    "userData",
                  ),
                  "simulatedReturn",
                  @bridge.value(0.17),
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
  @bridge.object([("packageManufacturing", v_package_manufacturing)])
}
