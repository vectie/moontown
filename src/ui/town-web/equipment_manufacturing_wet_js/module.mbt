///|
/// src/ui/landmark-studio/web/equipment-manufacturing-wet.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_wet_envelope_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_1643 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_phase : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1643, "phase"),
      () => @bridge.value(0.566),
    )
    let v_film : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Cleaner rotating wet film"),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_film, "visible"))),
      ) {
      return @bridge.global("Infinity")
    }
    let v_radius : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.get(v_film, "scale"), "x")) /
      @bridge.number(@bridge.value(2)),
    )
    let group_1787 : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.3), "<")),
      ) {
      @bridge.list([@bridge.value(0.05), @bridge.value(0.14)])
    } else if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.5), "<")),
      ) {
      @bridge.list([@bridge.value(0.345), @bridge.value(0.56)])
    } else {
      @bridge.list([@bridge.value(0.748), @bridge.value(0.76)])
    }
    let v_min : @bridge.V = @bridge.get(group_1787, "0")
    let v_max : @bridge.V = @bridge.get(group_1787, "1")
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.value(@bridge.number(v_min) - @bridge.number(v_radius)),
      @bridge.value(@bridge.number(v_radius) - @bridge.number(v_max)),
    ])
  })
  let v_three_azimuth_planarity : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_pad : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("CMP pad contact surface"),
    ])
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("CMP face-down wafer"),
    ])
    let v_wear : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("CMP removable polymer ring"),
    ])
    @bridge.call(@bridge.get(v_pad, "geometry"), "computeBoundingBox", [])
    |> ignore
    let v_plane_y : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.get(@bridge.get(v_pad, "geometry"), "boundingBox"),
        "max",
      ),
      "y",
    )
    let v_samples : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_4970 = true
      while true {
        if first_4970 {
          first_4970 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
          ) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_i, @bridge.value(0.14))) *
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
          ) /
          @bridge.number(@bridge.value(3)),
        )
        let v_x : @bridge.V = @bridge.call(@bridge.global("Math"), "cos", [
          v_angle,
        ])
        let v_z : @bridge.V = @bridge.call(@bridge.global("Math"), "sin", [
          v_angle,
        ])
        @bridge.call(v_samples, "push", [
          @bridge.call(v_wafer, "localToWorld", [
            @bridge.construct(@bridge.get(bindings, "Vector3"), [
              @bridge.value(
                @bridge.number(@bridge.value(0.37)) * @bridge.number(v_x),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.5))),
              @bridge.value(
                @bridge.number(@bridge.value(0.37)) * @bridge.number(v_z),
              ),
            ]),
          ]),
          @bridge.call(v_wear, "localToWorld", [
            @bridge.construct(@bridge.get(bindings, "Vector3"), [
              @bridge.value(
                @bridge.number(@bridge.value(0.57)) * @bridge.number(v_x),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.value(0.57)) * @bridge.number(v_z),
              ),
            ]),
          ]),
        ])
        |> ignore
      }
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_samples, "map", [
            @bridge.value((v_point : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.call(v_pad, "worldToLocal", [v_point]),
                      "y",
                    ),
                  ) -
                  @bridge.number(v_plane_y),
                ),
              ])
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_units : @bridge.V = @bridge.value("模型单位")
  let v_origin : @bridge.V = @bridge.value((v_part : @bridge.V) => {
    @bridge.call(v_part, "getWorldPosition", [
      @bridge.construct(@bridge.get(bindings, "Vector3"), []),
    ])
  })
  let v_outlet_path_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    v_outlet_name : @bridge.V,
    v_marker_name : @bridge.V,
  ) => {
    let v_outlet : @bridge.V = @bridge.invoke(v_find, [v_outlet_name])
    let v_stream : @bridge.V = @bridge.call(
      @bridge.get(
        @bridge.get(@bridge.invoke(v_find, [v_marker_name]), "parent"),
        "children",
      ),
      "filter",
      [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_node, "name"), v_marker_name),
            ),
            () => @bridge.get(v_node, "visible"),
          )
        }),
      ],
    )
    let v_end : @bridge.V = @bridge.call(
      @bridge.call(v_stream, "map", [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.call(v_outlet, "worldToLocal", [
            @bridge.invoke(v_origin, [v_node]),
          ])
        }),
      ]),
      "filter",
      [
        @bridge.value((v_point : @bridge.V) => {
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.get(v_point, "y"),
              ]),
              @bridge.value(0.36),
              "<",
            ),
          )
        }),
      ],
    )
    return if @bridge.truth(@bridge.get(v_end, "length")) {
      @bridge.call(
        @bridge.global("Math"),
        "max",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_end, "map", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.get(v_point, "x"),
                  @bridge.get(v_point, "z"),
                ])
              }),
            ]),
          ]),
        ]),
      )
    } else {
      @bridge.global("Infinity")
    }
  })
  let v_spindle_runout_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_gauge : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Cleaner spindle runout gauge"),
    ])
    let v_probe : @bridge.V = @bridge.call(v_gauge, "worldToLocal", [
      @bridge.invoke(v_origin, [
        @bridge.invoke(v_find, [@bridge.value("Cleaner runout probe tip")]),
      ]),
    ])
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Cleaner wafer face"),
    ])
    let v_center : @bridge.V = @bridge.call(v_gauge, "worldToLocal", [
      @bridge.invoke(v_origin, [v_wafer]),
    ])
    let v_radius : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.get(v_wafer, "scale"), "x")) *
      @bridge.number(@bridge.value(0.5)),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.get(v_center, "z"),
            ]),
            v_radius,
            ">=",
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(@bridge.get(v_probe, "x")) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_center, "x")) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sqrt", [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "pow", [
                      v_radius,
                      @bridge.value(2),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "pow", [
                      @bridge.get(v_center, "z"),
                      @bridge.value(2),
                    ]),
                  ),
                ),
              ]),
            ),
          ),
        ),
      ),
    ])
  })
  let v_separated_exhaust_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_3088 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_phase : @bridge.V = @bridge.defaulted(
      @bridge.get(group_3088, "phase"),
      () => @bridge.value(0.89),
    )
    let v_exhaust : @bridge.V = @bridge.invoke(v_outlet_path_error, [
      v_find,
      @bridge.value("Cleaner exhaust outlet flange"),
      @bridge.value("Cleaner exhaust tracer"),
    ])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.82), ">=")),
      ) {
      let v_pipe : @bridge.V = @bridge.get(
        @bridge.invoke(v_find, [@bridge.value("Cleaner waste outlet tracer")]),
        "parent",
      )
      return if @bridge.truth(
          @bridge.call(@bridge.get(v_pipe, "children"), "some", [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "name"),
                    @bridge.value("Cleaner waste outlet tracer"),
                  ),
                ),
                () => @bridge.get(v_node, "visible"),
              )
            }),
          ]),
        ) {
        @bridge.global("Infinity")
      } else {
        v_exhaust
      }
    }
    return @bridge.call(@bridge.global("Math"), "max", [
      v_exhaust,
      @bridge.invoke(v_outlet_path_error, [
        v_find,
        @bridge.value("Cleaner liquid outlet flange"),
        @bridge.value("Cleaner waste outlet tracer"),
      ]),
    ])
  })
  let v_transfer_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    v_target : @bridge.V,
  ) => {
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Track wafer through all stations"),
    ])
    return if @bridge.truth(@bridge.get(v_wafer, "visible")) {
      @bridge.call(@bridge.invoke(v_origin, [v_wafer]), "distanceTo", [
        @bridge.invoke(v_origin, [@bridge.invoke(v_find, [v_target])]),
      ])
    } else {
      @bridge.global("Infinity")
    }
  })
  let v_face : @bridge.V = @bridge.value((v_part : @bridge.V, v_y : @bridge.V) => {
    @bridge.call(v_part, "localToWorld", [
      @bridge.construct(@bridge.get(bindings, "Vector3"), [
        @bridge.value(0),
        v_y,
        @bridge.value(0),
      ]),
    ])
  })
  let v_pad_height : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_pad : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("CMP pad contact surface"),
    ])
    @bridge.call(@bridge.get(v_pad, "geometry"), "computeBoundingBox", [])
    |> ignore
    return @bridge.invoke(v_face, [
      v_pad,
      @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.get(v_pad, "geometry"), "boundingBox"),
          "max",
        ),
        "y",
      ),
    ])
  })
  let v_offset : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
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
  let v_brush_gap : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("CMP face-down wafer"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_wafer, "parent"), "name"),
            @bridge.value("Post-polish wafer"),
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_matrix : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "Matrix4"),
      [],
    )
    let v_top : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Upper PVA brush"),
    ])
    let v_bottom : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Lower PVA brush"),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.get(v_top, "rotation"), "x")) *
              @bridge.number(
                @bridge.get(@bridge.get(v_bottom, "rotation"), "x"),
              ),
            ),
            @bridge.value(0),
            ">=",
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_errors : @bridge.V = @bridge.call(
      @bridge.list([v_top, v_bottom]),
      "map",
      [
        @bridge.value((v_roller : @bridge.V, v_index : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.add(
                        @bridge.get(v_roller, "name"),
                        @bridge.value(" water supply witness"),
                      ),
                    ]),
                    "visible",
                  ),
                ),
              ),
            ) {
            return @bridge.global("Infinity")
          }
          let v_nodules : @bridge.V = @bridge.invoke(v_find, [
            @bridge.add(
              @bridge.get(v_roller, "name"),
              @bridge.value(" nodules"),
            ),
          ])
          @bridge.call(v_nodules, "getMatrixAt", [@bridge.value(0), v_matrix])
          |> ignore
          let v_element : @bridge.V = @bridge.get(v_matrix, "elements")
          let v_radius : @bridge.V = @bridge.add(
            @bridge.call(@bridge.global("Math"), "hypot", [
              @bridge.get(v_element, @bridge.text(@bridge.value(13))),
              @bridge.get(v_element, @bridge.text(@bridge.value(14))),
            ]),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.get(v_element, @bridge.text(@bridge.value(5))),
                  @bridge.get(v_element, @bridge.text(@bridge.value(10))),
                ]),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          let v_sign : @bridge.V = if @bridge.truth(v_index) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else {
            @bridge.value(1)
          }
          return @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.invoke(v_origin, [v_nodules]), "y"),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_sign) * @bridge.number(v_radius),
                    ),
                  ),
                ),
              ) -
              @bridge.number(
                @bridge.get(
                  @bridge.invoke(v_face, [
                    v_wafer,
                    @bridge.value(
                      @bridge.number(v_sign) *
                      @bridge.number(@bridge.value(0.5)),
                    ),
                  ]),
                  "y",
                ),
              ),
            ),
          ])
        }),
      ],
    )
    let v_drives : @bridge.V = @equipment_shapes.dispatch_get_objects_by_property(
      @bridge.invoke(v_find, [@bridge.value("Brush bay edge drive assembly")]),
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Brush bay edge drive")],
    )
    let v_center : @bridge.V = @bridge.invoke(v_origin, [v_wafer])
    for item_6932 in @bridge.entries(v_drives) {
      let v_wheel : @bridge.V = item_6932
      let v_rim : @bridge.V = @bridge.call(
        @bridge.get(v_wheel, "children"),
        "find",
        [@bridge.value((v_child : @bridge.V) => @bridge.get(v_child, "isMesh"))],
      )
      let v_ideal_radius : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_wafer, "scale"), "x")) *
          @bridge.number(@bridge.value(0.5)),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_rim, "scale"), "x")) *
          @bridge.number(@bridge.value(0.5)),
        ),
      )
      @bridge.call(v_errors, "push", [
        @bridge.call(@bridge.global("Math"), "abs", [
          @bridge.value(
            @bridge.number(
              @bridge.invoke(v_offset, [
                v_center,
                @bridge.invoke(v_origin, [v_wheel]),
              ]),
            ) -
            @bridge.number(v_ideal_radius),
          ),
        ]),
      ])
      |> ignore
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_errors])]),
    )
  })
  let v_height_error : @bridge.V = @bridge.value((
    v_a : @bridge.V,
    v_b : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(@bridge.get(v_a, "y")) -
        @bridge.number(@bridge.get(v_b, "y")),
      ),
    ])
  })
  let v_valve_seat_gap : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_502 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_phase : @bridge.V = @bridge.defaulted(
      @bridge.get(group_502, "phase"),
      () => @bridge.value(0.88),
    )
    let v_membrane : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Flexible valve diaphragm"),
    ])
    let v_seat : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Diaphragm weir seat"),
    ])
    let v_vertices : @bridge.V = @bridge.call(
      @bridge.get(v_membrane, "geometry"),
      "getAttribute",
      [@bridge.value("position")],
    )
    let v_center : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.get(bindings, "Vector3"), []),
      "fromBufferAttribute",
      [
        v_vertices,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_vertices, "count")) -
              @bridge.number(@bridge.value(1)),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ],
    )
    @bridge.call(@bridge.get(v_seat, "geometry"), "computeBoundingBox", [])
    |> ignore
    let v_open : @bridge.V = @bridge.and_then(
      @bridge.value(@bridge.compare(v_phase, @bridge.value(0.37), ">")),
      () => @bridge.value(@bridge.compare(v_phase, @bridge.value(0.67), "<")),
    )
    let v_stream : @bridge.V = @bridge.call(
      @bridge.get(
        @bridge.get(
          @bridge.invoke(v_find, [@bridge.value("Valve liquid marker")]),
          "parent",
        ),
        "children",
      ),
      "filter",
      [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_node, "name"),
              @bridge.value("Valve liquid marker"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(v_stream, "some", [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.and_then(@bridge.get(v_node, "visible"), () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_node, "position"), "x"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                })
              }),
            ]),
            v_open,
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.value(
        @bridge.number(
          @bridge.invoke(v_height_error, [
            @bridge.call(v_membrane, "localToWorld", [v_center]),
            @bridge.invoke(v_face, [
              v_seat,
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_seat, "geometry"), "boundingBox"),
                  "max",
                ),
                "y",
              ),
            ]),
          ]),
        ) -
        @bridge.number(
          if @bridge.truth(v_open) {
            @bridge.value(0.137)
          } else {
            @bridge.value(0)
          },
        ),
      ),
    ])
  })
  let v_cleaner_handoff_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_2346 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_phase : @bridge.V = @bridge.defaulted(
      @bridge.get(group_2346, "phase"),
      () => @bridge.value(0.82),
    )
    let v_wafer : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Cleaner edge-held wafer"),
    ])
    let v_fork : @bridge.V = @bridge.invoke(v_find, [
      @bridge.value("Cleaner wafer delivery fork"),
    ])
    let v_contacts : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value(1), @bridge.value(2)]),
      "map",
      [
        @bridge.value((v_index : @bridge.V) => {
          @bridge.invoke(v_face, [
            @bridge.invoke(v_find, [
              @bridge.value(
                "Cleaner transfer fork contact " + @bridge.text(v_index) + "",
              ),
            ]),
            @bridge.value(0.5),
          ])
        }),
      ],
    )
    let v_sample : @bridge.V = @bridge.invoke(v_face, [
      @bridge.invoke(v_find, [@bridge.value("Cleaner wafer face")]),
      @bridge.value(-@bridge.number(@bridge.value(0.5))),
    ])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_phase, @bridge.value(0.61), "<")),
      ) {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_wafer, "parent"), v_fork),
            ),
            () => {
              @bridge.call(v_contacts, "some", [
                @bridge.value((v_contact : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.invoke(v_offset, [v_sample, v_contact]),
                      @bridge.value(0.76),
                      ">",
                    ),
                  )
                }),
              ])
            },
          ),
        ) {
        return @bridge.global("Infinity")
      }
      return @bridge.call(
        @bridge.global("Math"),
        "max",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_contacts, "map", [
              @bridge.value((v_contact : @bridge.V) => {
                @bridge.invoke(v_height_error, [v_sample, v_contact])
              }),
            ]),
          ]),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_wafer, "parent"),
            @bridge.invoke(v_find, [@bridge.value("Cleaner spin chuck")]),
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_clearance : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([@bridge.value(0)]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_contacts, "map", [
            @bridge.value((v_contact : @bridge.V) => {
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_contact, "y"), @bridge.value(0.06)),
                ) -
                @bridge.number(@bridge.get(v_sample, "y")),
              )
            }),
          ]),
        ]),
      ]),
    )
    return @bridge.call(@bridge.global("Math"), "max", [
      v_clearance,
      @bridge.call(@bridge.invoke(v_origin, [v_wafer]), "distanceTo", [
        @bridge.invoke(v_origin, [
          @bridge.invoke(v_find, [@bridge.value("Cleaner chuck handoff datum")]),
        ]),
      ]),
    ])
  })
  let v_lift_pin_error : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_wafer : @bridge.V = @bridge.invoke(v_face, [
      @bridge.invoke(v_find, [@bridge.value("Tracked bake wafer")]),
      @bridge.value(-@bridge.number(@bridge.value(0.016))),
    ])
    let v_tips : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value(1), @bridge.value(2), @bridge.value(3)]),
      "map",
      [
        @bridge.value((v_index : @bridge.V) => {
          @bridge.invoke(v_face, [
            @bridge.invoke(v_find, [
              @bridge.add(@bridge.value("Hotplate lift pin seat "), v_index),
            ]),
            @bridge.value(0.5),
          ])
        }),
      ],
    )
    let v_center : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "Vector3"),
      [],
    )
    for item_3717 in @bridge.entries(v_tips) {
      let v_tip : @bridge.V = item_3717
      @bridge.call(v_center, "addScaledVector", [
        v_tip,
        @bridge.value(
          @bridge.number(@bridge.value(1)) / @bridge.number(@bridge.value(3)),
        ),
      ])
      |> ignore
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.list([@bridge.invoke(v_offset, [v_center, v_wafer])]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_tips, "map", [
            @bridge.value((v_tip : @bridge.V) => {
              @bridge.invoke(v_height_error, [v_tip, v_wafer])
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_named_points : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    v_name : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(5))]),
      @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
        @bridge.invoke(v_find, [
          @bridge.value(
            "" +
            @bridge.text(v_name) +
            " " +
            @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
            "",
          ),
        ])
      }),
    ])
  })
  let v_thermal_uniformity : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.invoke(v_find, [@bridge.value("Hotplate survey wafer")]),
              "visible",
            ),
          ),
        ),
      ) {
      return @bridge.global("Infinity")
    }
    let v_sensors : @bridge.V = @bridge.invoke(v_named_points, [
      v_find,
      @bridge.value("Hotplate survey point"),
    ])
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_sensors, "map", [
            @bridge.value((v_point : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.get(@bridge.get(v_point, "userData"), "response"),
                  ),
                ),
              ])
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_thickness : @bridge.V = @bridge.value((v_part : @bridge.V) => {
    @bridge.call(
      @bridge.invoke(v_face, [v_part, @bridge.value(0.5)]),
      "distanceTo",
      [
        @bridge.invoke(v_face, [
          v_part,
          @bridge.value(-@bridge.number(@bridge.value(0.5))),
        ]),
      ],
    )
  })
  let v_resist_uniformity : @bridge.V = @bridge.value((v_find : @bridge.V) => {
    let v_witnesses : @bridge.V = @bridge.invoke(v_named_points, [
      v_find,
      @bridge.value("Track resist profile point"),
    ])
    if @bridge.truth(
        @bridge.call(v_witnesses, "some", [
          @bridge.value((v_point : @bridge.V) => {
            @bridge.value(!@bridge.truth(@bridge.get(v_point, "visible")))
          }),
        ]),
      ) {
      return @bridge.global("Infinity")
    }
    return @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_witnesses, "map", [
            @bridge.value((v_point : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.invoke(v_thickness, [v_point])) -
                  @bridge.number(@bridge.value(0.008)),
                ),
              ])
            }),
          ]),
        ]),
      ]),
    )
  })
  let v_before_c_m_p : @bridge.V = @bridge.value("抛光前五点轮廓标定")
  let v_cmp_profile_error : @bridge.V = @bridge.value((
    v_find : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let group_5353 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_prior : @bridge.V = @bridge.get(group_5353, "prior")
    let v_polished : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.and_then(@bridge.and_then(v_polished, () => v_prior), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.call(v_prior, "get", [v_before_c_m_p]),
                "passed",
              ),
            ),
          )
        }),
      ) {
      return @bridge.global("Infinity")
    }
    let v_measured : @bridge.V = @bridge.call(
      @bridge.invoke(v_named_points, [
        v_find,
        @bridge.value("CMP process film zone"),
      ]),
      "map",
      [v_thickness],
    )
    let v_reference : @bridge.V = @bridge.call(
      @bridge.invoke(v_named_points, [
        v_find,
        @bridge.value("CMP before profile reference"),
      ]),
      "map",
      [
        @bridge.value((v_part : @bridge.V) => {
          @bridge.value(
            @bridge.number(@bridge.invoke(v_thickness, [v_part])) /
            @bridge.number(@bridge.value(32)),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_polished))) {
      return @bridge.call(
        @bridge.global("Math"),
        "max",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_measured, "map", [
              @bridge.value((v_value : @bridge.V, v_index : @bridge.V) => {
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(v_value) -
                    @bridge.number(
                      @bridge.get(v_reference, @bridge.text(v_index)),
                    ),
                  ),
                ])
              }),
            ]),
          ]),
        ]),
      )
    }
    let v_variation : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(
          @bridge.global("Math"),
          "max",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_measured]),
          ]),
        ),
      ) -
      @bridge.number(
        @bridge.call(
          @bridge.global("Math"),
          "min",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_measured]),
          ]),
        ),
      ),
    )
    let v_target : @bridge.V = @bridge.value(0.0022)
    let v_endpoint : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_measured, "map", [
            @bridge.value((v_value : @bridge.V, v_index : @bridge.V) => {
              let v_removal : @bridge.V = @bridge.value(
                @bridge.number(@bridge.get(v_reference, @bridge.text(v_index))) -
                @bridge.number(v_value),
              )
              return @bridge.call(@bridge.global("Math"), "max", [
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(v_value) - @bridge.number(v_target),
                  ),
                ]),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.003)) -
                    @bridge.number(v_removal),
                  ),
                ]),
              ])
            }),
          ]),
        ]),
      ]),
    )
    return @bridge.call(@bridge.global("Math"), "max", [v_variation, v_endpoint])
  })
  let v_wet_manufacturing : @bridge.V = @bridge.object([
    (
      "WC-07",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("TEL · CELLESTA 实机与双流体清洗"),
              @bridge.value("https://www.tel.com/product/cellesta.html"),
            ]),
            @bridge.list([
              @bridge.value("TEL · 图 1–2，三点托持与内混喷头"),
              @bridge.value("https://patents.google.com/patent/EP1724820A1/en"),
            ]),
            @bridge.list([
              @bridge.value("TEL · 喷嘴高度调整与清洗腔剖面"),
              @bridge.value("https://patents.google.com/patent/JP5031542B2/en"),
            ]),
            @bridge.list([
              @bridge.value("TEL · 图 1、3–4，集液杯与排雾分路"),
              @bridge.value(
                "https://patents.google.com/patent/US20240085813A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("TEL · 从中心到外缘的供液轨迹"),
              @bridge.value(
                "https://patents.google.com/patent/JP2007067080A/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("TEL · 单片室外送片至旋转卡盘"),
              @bridge.value(
                "https://patents.google.com/patent/JP2012018980A/en",
              ),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装旋转卡盘与集液杯",
              detail="主轴组件对准腔底定位面。集液杯从上方装入，保持外杯与卡盘同轴。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
                @bridge.value(1.13),
                @bridge.value(0.14),
              ]),
              installs=@bridge.list([
                @bridge.value("Spin cup and seal"),
                @bridge.value("Spindle and motor cartridge"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装摆臂与双流体喷嘴",
              detail="将摆臂装上旋转座，再装内混喷嘴。液体和气体分别进到混合腔。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.43))),
                @bridge.value(1.61),
                @bridge.value(0.14),
              ]),
              installs=@bridge.list([
                @bridge.value("Swinging spray head"),
                @bridge.value("Backside and bevel nozzle"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装隔膜阀供液支路",
              detail="阀体定位后装回气动阀帽。弹簧卸压时把隔膜压回阀座。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.44))),
                @bridge.value(1.67),
                @bridge.value(0.23),
              ]),
              installs=@bridge.list([
                @bridge.value("Sectioned pneumatic diaphragm valve"),
                @bridge.value("Sectioned actuator bonnet"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装送料导轨与双指托叉",
              detail="托叉沿导轨对入清洗腔，支撑点从下方接触试片。",
              chapter=4,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
                @bridge.value(1.43),
                @bridge.value(1.81),
              ]),
              installs=@bridge.list([
                @bridge.value("Cleaner wafer loader guide"),
                @bridge.value("Cleaner wafer delivery fork"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="旋转主轴跳动检查",
              detail="用固定探头对比晶圆实际外缘，转动试片并在四个相位取最大读数。",
              chapter=0,
              from_time=@bridge.value(0.3),
              to=0.76,
              samples=@bridge.list([
                @bridge.value(0.37),
                @bridge.value(0.49),
                @bridge.value(0.62),
                @bridge.value(0.76),
              ]),
              fixture="contact",
              tool_target=@bridge.value("Cleaner runout probe tip"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.49))),
                @bridge.value(1.27),
                @bridge.value(0.17),
              ]),
              metric="四相位外缘最大偏差",
              unit=v_units,
              limit=0.01,
              measure=v_spindle_runout_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [@bridge.value("Cleaner wafer face")]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Cleaner wafer face"),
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
              name="喷口干跑对心与间距",
              detail="关闭供液。比较喷口轴线与片心，再用量规检查喷口距片面的高度。",
              chapter=1,
              to=0.129,
              fixture="optical",
              tool_target=@bridge.value("Cleaner nozzle height gauge"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
                @bridge.value(1.6),
                @bridge.value(0.14),
              ]),
              metric="喷口对心或高度最大偏差",
              unit=v_units,
              limit=0.01,
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_nozzle : @bridge.V = @bridge.invoke(v_face, [
                  @bridge.invoke(v_find, [@bridge.value("Atomizer outlet bore")]),
                  @bridge.value(-@bridge.number(@bridge.value(0.298))),
                ])
                return @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.invoke(v_offset, [
                    v_nozzle,
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Cleaner edge-held wafer"),
                      ]),
                    ]),
                  ]),
                  @bridge.invoke(v_height_error, [
                    v_nozzle,
                    @bridge.invoke(v_origin, [
                      @bridge.invoke(v_find, [
                        @bridge.value("Cleaner nozzle height gauge"),
                      ]),
                    ]),
                  ]),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Cleaner nozzle height gauge"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Cleaner nozzle height gauge"),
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
              name="送料叉与卡盘同片交接",
              detail="检查搬运与落片前的两个接触面。接片后确认同一片晶圆位于卡盘中心，托叉已降下。",
              chapter=4,
              from_time=@bridge.value(0.08),
              to=0.82,
              samples=@bridge.list([
                @bridge.value(0.27),
                @bridge.value(0.605),
                @bridge.value(0.82),
              ]),
              fixture="contact",
              tool_target=@bridge.value("Cleaner transfer fork contact 1"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
                @bridge.value(1.52),
                @bridge.value(0.57),
              ]),
              metric="送料与落片最大偏差",
              unit=v_units,
              limit=0.008,
              measure=v_cleaner_handoff_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Cleaner transfer fork contact 2"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Cleaner transfer fork contact 2"),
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
              name="隔膜阀开关三态",
              detail="检查静闭、起流与卸压回座三个时刻。开阀才允许液迹越过阀座。",
              chapter=2,
              from_time=@bridge.value(0.06),
              to=0.88,
              samples=@bridge.list([
                @bridge.value(0.08),
                @bridge.value(0.48),
                @bridge.value(0.88),
              ]),
              fixture="fluid",
              tool_target=@bridge.value("Sectioned pneumatic diaphragm valve"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(2.44))),
                @bridge.value(1.61),
                @bridge.value(0.2),
              ]),
              metric="三态阀座行程最大偏差",
              unit=v_units,
              limit=0.006,
              measure=v_valve_seat_gap,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Flexible valve diaphragm"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Flexible valve diaphragm"),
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
              name="旋转湿润三段扫掠",
              detail="按片心、中圈和外缘三段核对喷雾落点的径向包络。蓝色膜显示模型覆盖半径。",
              chapter=1,
              from_time=@bridge.value(0.24),
              to=0.566,
              samples=@bridge.list([
                @bridge.value(0.265),
                @bridge.value(0.41),
                @bridge.value(0.566),
              ]),
              fixture="fluid",
              tool_target=@bridge.value("Cleaner edge-held wafer"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.42))),
                @bridge.value(1.46),
                @bridge.value(0.16),
              ]),
              metric="湿润包络距目标最大偏差",
              unit=v_units,
              limit=0.013,
              measure=v_wet_envelope_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Swinging spray head"),
                    ]),
                    "userData",
                  ),
                  "sweepError",
                  @bridge.value(-@bridge.number(@bridge.value(0.24))),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="清水湿试与独立排雾",
              detail="在排液和干燥阶段分别核对排放口。清水停止后，液迹应消失，排雾仍持续。",
              chapter=3,
              from_time=@bridge.value(0.23),
              to=0.89,
              samples=@bridge.list([
                @bridge.value(0.31),
                @bridge.value(0.46),
                @bridge.value(0.66),
                @bridge.value(0.89),
              ]),
              fixture="fluid",
              tool_target=@bridge.value("Cleaner exhaust outlet flange"),
              focus=@bridge.list([
                @bridge.value(0.63),
                @bridge.value(0.98),
                @bridge.value(0.7),
              ]),
              metric="排放口径向最大偏差",
              unit=v_units,
              limit=0.028,
              measure=v_separated_exhaust_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Cleaner exhaust outlet flange"),
                    ]),
                    "position",
                  ),
                  "z",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Cleaner exhaust outlet flange"),
                        ]),
                        "position",
                      ),
                      "z",
                    ),
                    @bridge.value(0.13),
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
      "CT-08",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("TEL · CLEAN TRACK LITHIUS 模块与外观"),
              @bridge.value("https://www.tel.com/product/lithius.html"),
            ]),
            @bridge.list([
              @bridge.value("TEL · 图 4、8，坐标检测与热板交接"),
              @bridge.value(
                "https://patents.google.com/patent/JP2003218186A/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("TEL · 顶针交接与搬运坐标示教"),
              @bridge.value(
                "https://patents.google.com/patent/US20260084304A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("TEL · 多点测温片与热板"),
              @bridge.value("https://patents.google.com/patent/US12154798B2/en"),
            ]),
            @bridge.list([
              @bridge.value("SCREEN · 显影和反向出液冲洗剖面"),
              @bridge.value("https://patents.google.com/patent/US6752544B2/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装横轨、升降车和托叉",
              detail="先锁轨道，再把载台放上横轨。托叉沿升降轴装入并对准第一个片位。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.92))),
                @bridge.value(1.08),
                @bridge.value(0.75),
              ]),
              installs=@bridge.list([
                @bridge.value("Transfer guideway"),
                @bridge.value("Horizontal transfer carriage"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装旋涂集液环与排气分路",
              detail="旋涂杯模块落座后接回废液与腔体排气，排放走各自的管路。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.96))),
                @bridge.value(1.17),
                @bridge.value(-@bridge.number(@bridge.value(0.37))),
              ]),
              installs=@bridge.list([
                @bridge.value("Spin coater"),
                @bridge.value("Upper coat chamber"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装热板、升降顶针与盖",
              detail="三枚顶针分别穿过热板的孔。上盖与托叉留出各自的动作空间。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(0.81),
                @bridge.value(1.43),
                @bridge.value(-@bridge.number(@bridge.value(0.37))),
              ]),
              installs=@bridge.list([
                @bridge.value("Lower track hotplate module"),
                @bridge.value("Upper track hotplate module"),
              ]),
            ),
            @equipment_plan.assembly(
              name="装显影杯、双狭缝和回液",
              detail="两支狭缝沿各自滑轨定位在显影台上方。装入集液杯并接回显影废液。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(2.49),
                @bridge.value(1.36),
                @bridge.value(-@bridge.number(@bridge.value(0.48))),
              ]),
              installs=@bridge.list([
                @bridge.value("Developer and rinse bowl"),
                @bridge.value("Upper develop module"),
                @bridge.value("Separate developer drain"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="热板三点接片示教",
              detail="托叉将试片送到热板。顶针上升接片时，同时核对三处接触和片心。",
              chapter=2,
              from_time=@bridge.value(0.06),
              to=0.23,
              fixture="contact",
              tool_target=@bridge.value("Hotplate lift pin seat 2"),
              focus=@bridge.list([
                @bridge.value(0.81),
                @bridge.value(1.42),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
              ]),
              metric="接片最大偏差",
              unit=v_units,
              limit=0.008,
              measure=v_lift_pin_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Hotplate lift pin seat 2"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Hotplate lift pin seat 2"),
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
              name="热板五点响应校准",
              detail="装有五个测点的参考片保温。比较三个时刻各点相对模型目标的最大偏差。",
              chapter=2,
              from_time=@bridge.value(0.41),
              to=0.645,
              samples=@bridge.list([
                @bridge.value(0.55),
                @bridge.value(0.6),
                @bridge.value(0.645),
              ]),
              fixture="thermal",
              tool_target=@bridge.value("Hotplate survey point 1"),
              focus=@bridge.list([
                @bridge.value(0.81),
                @bridge.value(1.31),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
              ]),
              metric="五点归一化响应最大偏差",
              unit=@bridge.value("模型比例"),
              limit=0.035,
              measure=v_thermal_uniformity,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Hotplate survey point 3"),
                    ]),
                    "userData",
                  ),
                  "offset",
                  @bridge.value(-@bridge.number(@bridge.value(0.15))),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="旋涂喷嘴片心对位",
              detail="计量喷嘴摆到接片台上方。在供液前核对喷口与卡盘轴线。",
              chapter=1,
              from_time=@bridge.value(0.03),
              to=0.22,
              fixture="optical",
              tool_target=@bridge.value("Coater nozzle outlet datum"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.96))),
                @bridge.value(1.34),
                @bridge.value(-@bridge.number(@bridge.value(0.52))),
              ]),
              metric="计量喷口对心偏差",
              unit=v_units,
              limit=0.008,
              measure=@bridge.value((v_find : @bridge.V) => {
                @bridge.invoke(v_offset, [
                  @bridge.invoke(v_origin, [
                    @bridge.invoke(v_find, [
                      @bridge.value("Coater nozzle outlet datum"),
                    ]),
                  ]),
                  @bridge.invoke(v_origin, [
                    @bridge.call(
                      @bridge.invoke(v_find, [@bridge.value("Spin coater")]),
                      "getObjectByName",
                      [@bridge.value("Track process wafer")],
                    ),
                  ]),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Metered nozzle assembly"),
                    ]),
                    "position",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Metered nozzle assembly"),
                        ]),
                        "position",
                      ),
                      "x",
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
              name="试片五点旋涂膜厚",
              detail="读取量规片中心和四个外侧点。读数来自示意膜层的几何厚度。",
              chapter=0,
              from_time=@bridge.value(0.11),
              to=0.142,
              samples=@bridge.list([
                @bridge.value(0.138),
                @bridge.value(0.14),
                @bridge.value(0.142),
              ]),
              fixture="optical",
              tool_target=@bridge.value("Track resist profile point 1"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.96))),
                @bridge.value(1.29),
                @bridge.value(-@bridge.number(@bridge.value(0.52))),
              ]),
              metric="试片膜厚最大偏差",
              unit=v_units,
              limit=0.0011,
              measure=v_resist_uniformity,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Track resist profile point 4"),
                    ]),
                    "userData",
                  ),
                  "filmBias",
                  @bridge.value(0.025),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="曝光交接口接片与返回",
              detail="保持同一片量规晶圆。两端载台对接后，接片叉带片进站，再把它送回交接位置。",
              chapter=0,
              from_time=@bridge.value(0.142),
              to=0.56,
              samples=@bridge.list([
                @bridge.value(0.535),
                @bridge.value(0.55),
                @bridge.value(0.56),
              ]),
              fixture="optical",
              tool_target=@bridge.value("Exposure interface wafer datum"),
              focus=@bridge.list([
                @bridge.value(2.65),
                @bridge.value(1.57),
                @bridge.value(0.44),
              ]),
              metric="交接与行程最大偏差",
              unit=v_units,
              limit=0.012,
              measure=@bridge.value((v_find : @bridge.V, arg_1 : @bridge.V) => {
                let group_14194 : @bridge.V = @bridge.defaulted(arg_1, () => {
                  @bridge.object([])
                })
                let v_phase : @bridge.V = @bridge.defaulted(
                  @bridge.get(group_14194, "phase"),
                  () => @bridge.value(0.56),
                )
                if @bridge.truth(
                    @bridge.value(!@bridge.equal(v_phase, @bridge.value(0.55))),
                  ) {
                  return @bridge.invoke(v_transfer_error, [
                    v_find,
                    @bridge.value("Exposure interface wafer datum"),
                  ])
                }
                let v_receiver : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Exposure receiver fork"),
                ])
                let v_wafer : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Track wafer through all stations"),
                ])
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_wafer, "parent"), v_receiver),
                    ),
                  ) {
                  return @bridge.global("Infinity")
                }
                return @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.invoke(v_transfer_error, [
                    v_find,
                    @bridge.value("Exposure moving wafer seat"),
                  ]),
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.add(
                      @bridge.get(@bridge.get(v_receiver, "position"), "z"),
                      @bridge.value(0.305),
                    ),
                  ]),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Exposure moving wafer seat"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Exposure moving wafer seat"),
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
              name="回片、显影与冲洗试片",
              detail="曝光交接口返回后复验热板、冷却台和显影中心。确认清洗完成后模型露出试片图形。",
              chapter=0,
              from_time=@bridge.value(0.56),
              to=0.99,
              fixture="fluid",
              tool_target=@bridge.value("Develop chuck wafer datum"),
              focus=@bridge.list([
                @bridge.value(2.49),
                @bridge.value(1.36),
                @bridge.value(-@bridge.number(@bridge.value(0.48))),
              ]),
              metric="显影台落片偏差",
              unit=v_units,
              limit=0.012,
              measure=@bridge.value((v_find : @bridge.V) => {
                if @bridge.truth(
                    @bridge.get(
                      @bridge.invoke(v_find, [
                        @bridge.value("Developed test pattern"),
                      ]),
                      "visible",
                    ),
                  ) {
                  @bridge.invoke(v_transfer_error, [
                    v_find,
                    @bridge.value("Develop chuck wafer datum"),
                  ])
                } else {
                  @bridge.global("Infinity")
                }
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Develop chuck wafer datum"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Develop chuck wafer datum"),
                        ]),
                        "position",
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
          ]),
        ),
      ]),
    ),
    (
      "CP-10",
      @bridge.object([
        (
          "references",
          @bridge.list([
            @bridge.list([
              @bridge.value("Applied Materials · Opta CMP 实机"),
              @bridge.value(
                "https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html",
              ),
            ]),
            @bridge.list([
              @bridge.value("Applied Materials · 载头分区与抛后清洗"),
              @bridge.value(
                "https://www.appliedmaterials.com/us/en/semiconductor/products/shape/cmp.html",
              ),
            ]),
            @bridge.list([
              @bridge.value("CMP 载头定位 · 图 1–5，装片杯校准"),
              @bridge.value("https://patents.google.com/patent/US6068544A/en"),
            ]),
            @bridge.list([
              @bridge.value(
                "Applied Materials · 修整盘扫掠与接触监测",
              ),
              @bridge.value("https://patents.google.com/patent/US8758085B2/en"),
            ]),
            @bridge.list([
              @bridge.value(
                "Applied Materials · 抛光前轮廓与分区膜厚监测",
              ),
              @bridge.value(
                "https://patents.google.com/patent/US20100130100A1/en",
              ),
            ]),
            @bridge.list([
              @bridge.value("抛后清洗 · 对置刷辊与持片图纸"),
              @bridge.value("https://patents.google.com/patent/US7685667B2/en"),
            ]),
          ]),
        ),
        (
          "steps",
          @bridge.list([
            @equipment_plan.assembly(
              name="装主轴、托盘与沟槽垫",
              detail="轴承组件承托转盘，沟槽垫固定在转盘上并随主轴旋转。",
              chapter=0,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.94))),
                @bridge.value(1.19),
                @bridge.value(0.02),
              ]),
              installs=@bridge.list([@bridge.value("Platen bearing cartridge")]),
            ),
            @equipment_plan.assembly(
              name="装多区膜载头和限位环",
              detail="柔性膜、独立压力区和限位环依次就位，晶圆正面朝垫。",
              chapter=1,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.62))),
                @bridge.value(1.43),
                @bridge.value(0.06),
              ]),
              installs=@bridge.list([@bridge.value("Carrier head Z actuator")]),
            ),
            @equipment_plan.assembly(
              name="装球座及金刚石修整盘",
              detail="球面支座承受下压力，传扭销进入盘座。金刚石工作面朝下。",
              chapter=2,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.47))),
                @bridge.value(1.34),
                @bridge.value(0.89),
              ]),
              installs=@bridge.list([@bridge.value("Conditioner swing arm")]),
            ),
            @equipment_plan.assembly(
              name="装双面刷辊和边轮",
              detail="上、下刷辊装进各自滑座，晶圆靠边轮持住。刷液管接到中空辊芯。",
              chapter=3,
              to=1.0,
              focus=@bridge.list([
                @bridge.value(2.19),
                @bridge.value(1.44),
                @bridge.value(0.2),
              ]),
              installs=@bridge.list([
                @bridge.value("Upper PVA brush carriage"),
                @bridge.value("Lower PVA brush carriage"),
                @bridge.value("Brush bay edge drive assembly"),
              ]),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="载头和压环三方位找平",
              detail="在三个方位同时比对压环和试片距垫面的高度差，检查载头转过后是否仍贴合。",
              chapter=1,
              from_time=@bridge.value(0.07),
              to=0.63,
              samples=@bridge.list([
                @bridge.value(0.36),
                @bridge.value(0.44),
                @bridge.value(0.54),
                @bridge.value(0.63),
              ]),
              fixture="contact",
              tool_target=@bridge.value("CMP removable polymer ring"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.62))),
                @bridge.value(1.25),
                @bridge.value(-@bridge.number(@bridge.value(0.08))),
              ]),
              metric="三方位平面最大偏差",
              unit=v_units,
              limit=0.008,
              measure=v_three_azimuth_planarity,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("CMP pad contact surface"),
                    ]),
                    "rotation",
                  ),
                  "x",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("CMP pad contact surface"),
                        ]),
                        "rotation",
                      ),
                      "x",
                    ),
                    @bridge.value(0.07),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="calibration",
              name="金刚石修整盘贴垫零点",
              detail="暂停晶圆载头，让修整盘下降到转盘。用磨粒最低面和垫面校验接触零点。",
              chapter=2,
              from_time=@bridge.value(0.08),
              to=0.55,
              samples=@bridge.list([
                @bridge.value(0.36),
                @bridge.value(0.44),
                @bridge.value(0.55),
              ]),
              fixture="contact",
              tool_target=@bridge.value("Conditioner grit contact face"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.36))),
                @bridge.value(1.22),
                @bridge.value(0.84),
              ]),
              metric="磨粒面贴垫最大高度差",
              unit=v_units,
              limit=0.008,
              measure=@bridge.value((v_find : @bridge.V) => {
                let v_grit : @bridge.V = @bridge.invoke(v_find, [
                  @bridge.value("Conditioner grit contact face"),
                ])
                @bridge.call(
                  @bridge.get(v_grit, "geometry"),
                  "computeBoundingBox",
                  [],
                )
                |> ignore
                return @bridge.invoke(v_height_error, [
                  @bridge.invoke(v_face, [
                    v_grit,
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_grit, "geometry"),
                          "boundingBox",
                        ),
                        "min",
                      ),
                      "y",
                    ),
                  ]),
                  @bridge.invoke(v_pad_height, [v_find]),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Conditioner grit contact face"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Conditioner grit contact face"),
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
              kind="calibration",
              name=@bridge.text(v_before_c_m_p),
              detail="贴垫前读取试片五个膜层的位置，与独立的参考轮廓对照。",
              chapter=1,
              from_time=@bridge.value(0.02),
              to=0.18,
              fixture="optical",
              tool_target=@bridge.value("CMP film profile station"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.89))),
                @bridge.value(1.13),
                @bridge.value(1.64),
              ]),
              metric="抛光前轮廓最大偏差",
              unit=v_units,
              limit=0.0009,
              measure=v_cmp_profile_error,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("CMP process film zone 2"),
                    ]),
                    "userData",
                  ),
                  "baselineDrift",
                  @bridge.value(0.004),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="抛光后五点膜厚与余量",
              detail="对比前后五点的示意膜层，确认每点有去除量，检查剩余膜厚与面内均匀性。",
              chapter=1,
              from_time=@bridge.value(0.3),
              to=0.84,
              samples=@bridge.list([@bridge.value(0.8), @bridge.value(0.84)]),
              fixture="optical",
              tool_target=@bridge.value("CMP film profile station"),
              focus=@bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.89))),
                @bridge.value(1.13),
                @bridge.value(1.64),
              ]),
              metric="剩余膜厚与均匀性最大偏差",
              unit=v_units,
              limit=0.0008,
              measure=@bridge.value((v_find : @bridge.V, v_context : @bridge.V) => {
                @bridge.invoke(v_cmp_profile_error, [
                  v_find,
                  v_context,
                  @bridge.value(true),
                ])
              }),
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("CMP process film zone 3"),
                    ]),
                    "userData",
                  ),
                  "polishDrift",
                  @bridge.value(0.004),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            @equipment_plan.inspection(
              kind="test",
              name="试片交接与双面刷洗",
              detail="抛后托叉转移同一片试片。检查三个时刻的上下刷辊、边轮接触与供液。",
              chapter=3,
              to=0.66,
              samples=@bridge.list([
                @bridge.value(0.45),
                @bridge.value(0.56),
                @bridge.value(0.66),
              ]),
              fixture="fluid",
              tool_target=@bridge.value("Upper PVA brush carriage"),
              focus=@bridge.list([
                @bridge.value(2.19),
                @bridge.value(1.39),
                @bridge.value(0.19),
              ]),
              metric="双刷与边轮接触最大偏差",
              unit=v_units,
              limit=0.008,
              measure=v_brush_gap,
              fault=@bridge.value((v_find : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.invoke(v_find, [
                      @bridge.value("Upper PVA brush nodules"),
                    ]),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_find, [
                          @bridge.value("Upper PVA brush nodules"),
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
          ]),
        ),
      ]),
    ),
  ])
  @bridge.object([("wetManufacturing", v_wet_manufacturing)])
}
