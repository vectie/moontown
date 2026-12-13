///|
/// scripts/check-equipment-workshop-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_buttons : @bridge.V) => {
    @bridge.call(v_buttons, "map", [
      @bridge.value((v_button : @bridge.V) => {
        @bridge.get(@bridge.get(v_button, "dataset"), "room")
      }),
    ])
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
  let v_probe2 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_213 : @bridge.V = arg_0
    let v_field : @bridge.V = @bridge.get(group_213, "field")
    let v_value : @bridge.V = @bridge.get(group_213, "value")
    let v_current : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("equipment-stage"),
        ]),
        "dataset",
      ),
      @bridge.text(v_field),
    )
    return @bridge.and_then(v_current, () => {
      @bridge.value(!@bridge.equal(v_current, v_value))
    })
  })
  let v_probe3 : @bridge.V = @bridge.value((v_ids : @bridge.V) => {
    @bridge.promise(() => {
      let group_409 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./vendor/moonrend-v1.js"), []),
      )
      let v__box3 : @bridge.V = @bridge.get(group_409, "Box3")
      let v__scene : @bridge.V = @bridge.get(group_409, "Scene")
      let v__raycaster : @bridge.V = @bridge.get(group_409, "Raycaster")
      let v__vector3 : @bridge.V = @bridge.get(group_409, "Vector3")
      let group_493 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./equipment-cutaway.js"), []),
      )
      let v_load_cutaway : @bridge.V = @bridge.get(group_493, "loadCutaway")
      let group_559 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./equipment-workshop.js"), []),
      )
      let v_build_workshop : @bridge.V = @bridge.get(group_559, "buildWorkshop")
      let v_build_device_workshop : @bridge.V = @bridge.get(
        group_559, "buildDeviceWorkshop",
      )
      let v_load_manufacturing_plan : @bridge.V = @bridge.get(
        group_559, "loadManufacturingPlan",
      )
      let v_st_scene : @bridge.V = @bridge.checked_construct(v__scene, [])
      let v_st : @bridge.V = @bridge.checked_invoke(v_build_workshop, [
        v_st_scene,
      ])
      let v_rails : @bridge.V = @bridge.checked_call(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_st, "trolley"), "parent"),
            "parent",
          ),
          "children",
        ),
        "filter",
        [
          @bridge.value((v_part : @bridge.V) => {
            @bridge.get(v_part, "isInstancedMesh")
          }),
        ],
      )
      let v_st_stage : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        @bridge.call(@bridge.get(v_st, "stages"), "find", [
          @bridge.value((v_step : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_step, "name"), v_name))
          }),
        ])
      })
      for
        item_890 in @bridge.entries(
          @bridge.list([
            @bridge.get(
              @bridge.checked_invoke(v_st_stage, [
                @bridge.value("短轨停车标定"),
              ]),
              "checkAt",
            ),
            @bridge.get(
              @bridge.checked_invoke(v_st_stage, [
                @bridge.value("装载口示教"),
              ]),
              "start",
            ),
            @bridge.get(v_st, "duration"),
          ]),
        ) {
        let v_time : @bridge.V = item_890
        @bridge.checked_call(v_st, "animate", [v_time]) |> ignore
        @bridge.checked_call(v_st_scene, "updateMatrixWorld", [
          @bridge.value(true),
        ])
        |> ignore
        let v_wheels : @bridge.V = @equipment_shapes.checked_call(
          @bridge.get(v_st, "trolley"),
          "getObjectsByProperty",
          [@bridge.value("name"), @bridge.value("走行轮")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_wheels, "length"),
                  @bridge.value(4),
                ),
              ),
              () => {
                @bridge.checked_call(v_wheels, "some", [
                  @bridge.value((v_wheel : @bridge.V) => {
                    let v_from : @bridge.V = @bridge.call(
                      v_wheel,
                      "getWorldPosition",
                      [@bridge.construct(v__vector3, [])],
                    )
                    let v_hit : @bridge.V = @bridge.get(
                      @bridge.call(
                        @bridge.construct(v__raycaster, [
                          v_from,
                          @bridge.construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(-@bridge.number(@bridge.value(1))),
                            @bridge.value(0),
                          ]),
                          @bridge.value(0.01),
                          @bridge.value(0.18),
                        ]),
                        "intersectObjects",
                        [v_rails],
                      ),
                      @bridge.text(@bridge.value(0)),
                    )
                    return @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_hit)),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.value(
                                @bridge.number(@bridge.get(v_hit, "distance")) -
                                @bridge.number(@bridge.value(0.118)),
                              ),
                            ]),
                            @bridge.value(0.00001),
                            ">",
                          ),
                        )
                      },
                    )
                  }),
                ])
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "ST-01 actual test and installation rails must support all four running wheels",
              ),
            ]),
          )
        }
      }
      @bridge.checked_call(v_st, "animate", [
        @bridge.get(
          @bridge.checked_invoke(v_st_stage, [@bridge.value("首次接盒")]),
          "checkAt",
        ),
      ])
      |> ignore
      let v_flange : @bridge.V = @bridge.checked_call(
        @bridge.get(v_st, "foup"),
        "getObjectByName",
        [@bridge.value("First FOUP lifting flange")],
      )
      let v_flange_face : @bridge.V = @bridge.get(
        @bridge.checked_call(v_flange, "localToWorld", [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.5))),
            @bridge.value(0),
          ]),
        ]),
        "y",
      )
      let v_jaws : @bridge.V = @equipment_shapes.checked_call(
        @bridge.get(v_st, "trolley"),
        "getObjectsByProperty",
        [@bridge.value("name"), @bridge.value("夹爪")],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_jaws, "length"), @bridge.value(2)),
            ),
            () => {
              @bridge.checked_call(v_jaws, "some", [
                @bridge.value((v_jaw : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.call(
                                @bridge.call(
                                  @bridge.get(v_jaw, "children"),
                                  "at",
                                  [
                                    @bridge.value(
                                      -@bridge.number(@bridge.value(1)),
                                    ),
                                  ],
                                ),
                                "localToWorld",
                                [
                                  @bridge.construct(v__vector3, [
                                    @bridge.value(0),
                                    @bridge.value(0.5),
                                    @bridge.value(0),
                                  ]),
                                ],
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(v_flange_face),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                }),
              ])
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "ST-01 both jaw pads must contact the first FOUP before lifting",
            ),
          ]),
        )
      }
      let v_jig : @bridge.V = @bridge.checked_call(
        v_st_scene,
        "getObjectByName",
        [@bridge.value("Independent load port teaching target")],
      )
      let v_gripper : @bridge.V = @bridge.checked_call(
        @bridge.get(v_st, "trolley"),
        "getObjectByName",
        [@bridge.value("抓具总成")],
      )
      let v_teach_time : @bridge.V = @bridge.get(
        @bridge.checked_invoke(v_st_stage, [@bridge.value("装载口示教")]),
        "checkAt",
      )
      let v_pickup_time : @bridge.V = @bridge.get(
        @bridge.checked_invoke(v_st_stage, [@bridge.value("首次接盒")]),
        "checkAt",
      )
      let v_offset : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.checked_call(v_st, "animate", [v_teach_time]),
          "reading",
        ),
        "adjustment",
      )
      @bridge.checked_call(v_st, "animate", [v_pickup_time]) |> ignore
      let v_initial_height : @bridge.V = @bridge.get(
        @bridge.checked_call(v_gripper, "getWorldPosition", [
          @bridge.checked_construct(v__vector3, []),
        ]),
        "y",
      )
      @bridge.put(
        @bridge.get(v_jig, "position"),
        "y",
        @bridge.add(
          @bridge.get(@bridge.get(v_jig, "position"), "y"),
          @bridge.value(0.005),
        ),
      )
      |> ignore
      let v_retaught : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.checked_call(v_st, "animate", [v_teach_time]),
          "reading",
        ),
        "adjustment",
      )
      let v_pickup : @bridge.V = @bridge.checked_call(v_st, "animate", [
        v_pickup_time,
      ])
      let v_corrected_height : @bridge.V = @bridge.get(
        @bridge.checked_call(v_gripper, "getWorldPosition", [
          @bridge.checked_construct(v__vector3, []),
        ]),
        "y",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(@bridge.global("Number"), "isFinite", [
                      v_offset,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_retaught) -
                              @bridge.number(v_offset),
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.005)),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_corrected_height) -
                            @bridge.number(v_initial_height),
                          ),
                        ) -
                        @bridge.number(@bridge.value(0.005)),
                      ),
                    ]),
                    @bridge.value(0.000001),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_pickup, "reading"), "passed"),
                  @bridge.value(true),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "ST-01 the measured teaching adjustment must move the actual gripper on the downstream pickup",
            ),
          ]),
        )
      }
      @bridge.put(
        @bridge.get(v_jig, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_jig, "position"), "y")) -
          @bridge.number(@bridge.value(0.005)),
        ),
      )
      |> ignore
      let v_trolley_checks : @bridge.V = @bridge.list([])
      for
        item_2884 in @bridge.entries(
          @bridge.checked_call(@bridge.get(v_st, "stages"), "entries", []),
        ) {
        let group_2895 : @bridge.V = item_2884
        let v_index : @bridge.V = @bridge.get(group_2895, "0")
        let v_step : @bridge.V = @bridge.get(group_2895, "1")
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_step, "measure"))),
          ) {
          continue
        }
        let v_before : @bridge.V = @bridge.checked_call(v_st, "animate", [
          @bridge.value(
            @bridge.number(@bridge.get(v_step, "checkAt")) -
            @bridge.number(@bridge.value(0.001)),
          ),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_before, "stage"), v_index),
              ),
              () => @bridge.get(v_before, "reading"),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.value("ST-01 reported a result before "),
                @bridge.get(v_step, "name"),
              ),
            ]),
          )
        }
        let v_measured : @bridge.V = @bridge.checked_call(v_st, "animate", [
          @bridge.get(v_step, "checkAt"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_measured, "stage"), v_index),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_measured, "reading"), "passed"),
                      @bridge.value(true),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_measured, "reading"), "value"),
                    @bridge.get(@bridge.get(v_measured, "reading"), "limit"),
                    ">",
                  ),
                )
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("ST-01 invalid measurement at "),
                    @bridge.get(v_step, "name"),
                  ),
                  @bridge.value(": "),
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_measured,
                ]),
              ),
            ]),
          )
        }
        let v_faulty : @bridge.V = @bridge.checked_invoke(v_build_workshop, [
          @bridge.checked_construct(v__scene, []),
        ])
        @bridge.checked_call(v_faulty, "injectFault", [v_index]) |> ignore
        let v_stopped : @bridge.V = @bridge.checked_call(v_faulty, "animate", [
          @bridge.get(v_faulty, "duration"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_stopped, "blocked")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_stopped, "stage"), v_index),
                    )
                  },
                ),
                () => @bridge.get(v_stopped, "loaded"),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_stopped, "reading"), "passed"),
                    @bridge.value(false),
                  ),
                )
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("ST-01 moved after a failed "),
                    @bridge.get(v_step, "name"),
                  ),
                  @bridge.value(": "),
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_stopped,
                ]),
              ),
            ]),
          )
        }
        @bridge.checked_call(v_faulty, "animate", [@bridge.value(0)]) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(v_faulty, "animate", [
                    @bridge.get(v_faulty, "duration"),
                  ]),
                  "blocked",
                ),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value("ST-01 a rewind cleared the physical fault"),
            ]),
          )
        }
        @bridge.checked_call(v_faulty, "repairFault", []) |> ignore
        let v_repaired : @bridge.V = @bridge.checked_call(v_faulty, "animate", [
          @bridge.get(v_step, "checkAt"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_repaired, "blocked"), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_repaired, "reading"), "passed"),
                      @bridge.value(true),
                    ),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.checked_call(v_faulty, "animate", [
                          @bridge.get(v_faulty, "duration"),
                        ]),
                        "loaded",
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_faulty, "serial"),
                    @bridge.get(v_st, "serial"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.value(
                  "ST-01 must repair and remeasure on the same trolley at ",
                ),
                @bridge.get(v_step, "name"),
              ),
            ]),
          )
        }
        @bridge.checked_call(v_trolley_checks, "push", [
          @bridge.object([
            ("kind", @bridge.get(v_step, "kind")),
            ("name", @bridge.get(v_step, "name")),
            ("reading", @bridge.get(v_measured, "reading")),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.checked_call(v_st, "animate", [
                      @bridge.get(v_st, "duration"),
                    ]),
                    "loaded",
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.get(v_st, "stages"),
                        "filter",
                        [
                          @bridge.value((v_step : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_step, "kind"),
                                @bridge.value("calibration"),
                              ),
                            )
                          }),
                        ],
                      ),
                      "length",
                    ),
                    @bridge.value(2),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.get(v_st, "stages"),
                      "filter",
                      [
                        @bridge.value((v_step : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_step, "kind"),
                              @bridge.value("test"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(3),
                  "<",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "ST-01 must run short-rail, loaded stop and installation tests",
            ),
          ]),
        )
      }
      let v_results : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("ST-01")),
          ("serial", @bridge.get(v_st, "serial")),
          (
            "steps",
            @bridge.checked_call(@bridge.get(v_st, "stages"), "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_4624 : @bridge.V = arg_0
                let v_name : @bridge.V = @bridge.get(group_4624, "name")
                let v_kind : @bridge.V = @bridge.get(group_4624, "kind")
                @bridge.object([("name", v_name), ("kind", v_kind)])
              }),
            ]),
          ),
          ("checks", v_trolley_checks),
        ]),
      ])
      let v_bounds : @bridge.V = @bridge.value((v_object : @bridge.V) => {
        @bridge.call(v_object, "updateWorldMatrix", [
          @bridge.value(true),
          @bridge.value(true),
        ])
        |> ignore
        return @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
          v_object,
        ])
      })
      let v_point : @bridge.V = @bridge.value((v_object : @bridge.V) => {
        @bridge.call(v_object, "getWorldPosition", [
          @bridge.construct(v__vector3, []),
        ])
      })
      let v_tip : @bridge.V = @bridge.value((
        v_object : @bridge.V,
        v_z : @bridge.V,
      ) => {
        @bridge.call(v_object, "localToWorld", [
          @bridge.construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(0),
            v_z,
          ]),
        ])
      })
      let v_separated_by : @bridge.V = @bridge.value((
        v_a : @bridge.V,
        v_b : @bridge.V,
      ) => {
        @bridge.call(
          @bridge.global("Math"),
          "hypot",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(
                @bridge.list([
                  @bridge.value("x"),
                  @bridge.value("y"),
                  @bridge.value("z"),
                ]),
                "map",
                [
                  @bridge.value((v_axis : @bridge.V) => {
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(0),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_a, "min"),
                            @bridge.text(v_axis),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_b, "max"),
                            @bridge.text(v_axis),
                          ),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_b, "min"),
                            @bridge.text(v_axis),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(v_a, "max"),
                            @bridge.text(v_axis),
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
      let v_routes : @bridge.V = @bridge.checked_construct(
        @bridge.global("Set"),
        [],
      )
      for item_5104 in @bridge.entries(v_ids) {
        let v_id : @bridge.V = item_5104
        let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_workshop : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_failure : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_fixture_frames : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_minimum_clearance : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_check_clearance : Ref[@bridge.V] = Ref(@bridge.missing)
        v_check_clearance.val = @bridge.value((v_step : @bridge.V) => {
          let v_body : @bridge.V = @bridge.invoke(v_bounds, [
            @bridge.get(v_workshop.val, "pallet"),
          ])
          for item_6376 in @bridge.entries(v_fixture_frames.val) {
            let v_frame : @bridge.V = item_6376
            let v_margin : @bridge.V = @bridge.invoke(v_separated_by, [
              v_frame, v_body,
            ])
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isFinite", [
                        v_margin,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_margin, @bridge.value(0.001), "<="),
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_failure.val, [
                v_step,
                @bridge.add(
                  @bridge.value(
                    "transport/machine bounds meet a solid instrument frame: ",
                  ),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([("body", v_body), ("frame", v_frame)]),
                  ]),
                ),
              ])
              |> ignore
            }
            ({
              v_minimum_clearance.val = @bridge.call(
                @bridge.global("Math"),
                "min",
                [v_minimum_clearance.val, v_margin],
              )
              v_minimum_clearance.val
            })
            |> ignore
          }
          @bridge.missing
        })
        let v_plan : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_load_manufacturing_plan, [v_id]),
        )
        let v_make : @bridge.V = @bridge.value(() => {
          @bridge.promise(() => {
            let v_model : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_load_cutaway, [v_id]),
            )
            let v_workshop : @bridge.V = @bridge.checked_invoke(
              v_build_device_workshop,
              [
                @bridge.checked_construct(v__scene, []),
                @bridge.object([("id", v_id), ("color", @bridge.value(5938045))]),
                v_model,
                v_plan,
              ],
            )
            return @bridge.object([("model", v_model), ("workshop", v_workshop)])
          })
        })
        let group_5405 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_make, []),
        )
        v_model.val = @bridge.get(group_5405, "model")
        v_workshop.val = @bridge.get(group_5405, "workshop")
        let group_5453 : @bridge.V = v_workshop.val
        let v_duration : @bridge.V = @bridge.get(group_5453, "duration")
        let v_stages : @bridge.V = @bridge.get(group_5453, "stages")
        v_failure.val = @bridge.value((
          v_step : @bridge.V,
          v_message : @bridge.V,
        ) => {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "" +
                @bridge.text(v_id) +
                " " +
                @bridge.text(
                  @bridge.or_else(@bridge.get(v_step, "name"), () => {
                    @bridge.value("")
                  }),
                ) +
                " " +
                @bridge.text(v_message) +
                "",
              ),
            ]),
          )
        })
        let v_route : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(@bridge.global("Object"), "values", [
            @bridge.get(v_workshop.val, "docks"),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_5641 : @bridge.V = arg_0
              let v_x : @bridge.V = @bridge.get(group_5641, "x")
              let v_z : @bridge.V = @bridge.get(group_5641, "z")
              @bridge.list([v_x, v_z])
            }),
          ],
        )
        let v_route_key : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [v_route],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.checked_call(v_routes, "has", [v_route_key]),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.checked_construct(@bridge.global("Set"), [
                        @bridge.checked_call(v_route, "map", [
                          @bridge.value((arg_0 : @bridge.V) => {
                            let group_5754 : @bridge.V = arg_0
                            let v_z : @bridge.V = @bridge.get(group_5754, "1")
                            return v_z
                          }),
                        ]),
                      ]),
                      "size",
                    ),
                    @bridge.value(2),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.checked_invoke(v_failure.val, [
            @bridge.null_value,
            @bridge.value("shared a uniform straight transfer route"),
          ])
          |> ignore
        }
        @bridge.checked_call(v_routes, "add", [v_route_key]) |> ignore
        v_fixture_frames.val = @bridge.checked_call(
          @bridge.get(v_workshop.val, "fixtures"),
          "map",
          [
            @bridge.value((v_fixture : @bridge.V) => {
              @bridge.invoke(v_bounds, [@bridge.get(v_fixture, "solids")])
            }),
          ],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_workshop.val, "canWalk", [
                    @bridge.value(0),
                    @bridge.value(7.25),
                  ]),
                ),
              ),
              () => {
                @bridge.checked_call(v_fixture_frames.val, "some", [
                  @bridge.value((v_frame : @bridge.V) => {
                    let v_center : @bridge.V = @bridge.call(
                      v_frame,
                      "getCenter",
                      [@bridge.construct(v__vector3, [])],
                    )
                    return @bridge.call(v_workshop.val, "canWalk", [
                      @bridge.get(v_center, "x"),
                      @bridge.get(v_center, "z"),
                    ])
                  }),
                ])
              },
            ),
          ) {
          @bridge.checked_invoke(v_failure.val, [
            @bridge.null_value,
            @bridge.value(
              "the walker must stay outside translated instruments and use the open aisle",
            ),
          ])
          |> ignore
        }
        v_minimum_clearance.val = @bridge.global("Infinity")
        let mut v_operated_fixtures : @bridge.V = @bridge.value(0)
        let mut v_travel_legs : @bridge.V = @bridge.value(0)
        let v_moved_directly : @bridge.V = @bridge.checked_call(
          v_workshop.val,
          "animate",
          [v_duration],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_moved_directly, "loaded")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_moved_directly, "completed"),
                      @bridge.get(v_stages, "length"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_model.val, "shell"), "visible"),
                  ),
                )
              },
            ),
          ) {
          @bridge.checked_invoke(v_failure.val, [
            @bridge.null_value,
            @bridge.add(
              @bridge.value(
                "must re-evaluate every gate on direct end seek, then release: ",
              ),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_moved_directly,
              ]),
            ),
          ])
          |> ignore
        }
        let v_shipped_at : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_workshop.val, "pallet"), "position"),
          "x",
        )
        let v_kinds : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [
            @bridge.checked_call(v_stages, "map", [
              @bridge.value((v_step : @bridge.V) => @bridge.get(v_step, "kind")),
            ]),
          ],
        )
        let v_assemblies : @bridge.V = @bridge.get(
          @bridge.checked_call(v_stages, "filter", [
            @bridge.value((v_step : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_step, "kind"),
                  @bridge.value("assembly"),
                ),
              )
            }),
          ]),
          "length",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(v_assemblies, @bridge.value(2), "<"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_kinds, "has", [
                          @bridge.value("calibration"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_kinds, "has", [
                        @bridge.value("test"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.checked_call(v_stages, "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      "kind",
                    ),
                    @bridge.value("release"),
                  ),
                )
              },
            ),
          ) {
          @bridge.checked_invoke(v_failure.val, [
            @bridge.null_value,
            @bridge.value(
              "requires assembly, a separate calibration, a functional test and release",
            ),
          ])
          |> ignore
        }
        let v_order : @bridge.V = @bridge.list([
          @bridge.value("assembly"),
          @bridge.value("calibration"),
          @bridge.value("test"),
          @bridge.value("release"),
        ])
        if @bridge.truth(
            @bridge.checked_call(v_stages, "some", [
              @bridge.value((v_step : @bridge.V, v_index : @bridge.V) => {
                @bridge.and_then(v_index, () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(v_order, "indexOf", [
                        @bridge.get(v_step, "kind"),
                      ]),
                      @bridge.call(v_order, "indexOf", [
                        @bridge.get(
                          @bridge.get(
                            v_stages,
                            @bridge.text(
                              @bridge.value(
                                @bridge.number(v_index) -
                                @bridge.number(@bridge.value(1)),
                              ),
                            ),
                          ),
                          "kind",
                        ),
                      ]),
                      "<",
                    ),
                  )
                })
              }),
            ]),
          ) {
          @bridge.checked_invoke(v_failure.val, [
            @bridge.null_value,
            @bridge.value(
              "requires assembly before calibration, and calibration before tests",
            ),
          ])
          |> ignore
        }
        let v_checks : @bridge.V = @bridge.list([])
        for
          item_7693 in @bridge.entries(
            @bridge.checked_call(v_stages, "entries", []),
          ) {
          let group_7704 : @bridge.V = item_7693
          let v_index : @bridge.V = @bridge.get(group_7704, "0")
          let v_step : @bridge.V = @bridge.get(group_7704, "1")
          let v_reading : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_t : @bridge.V = @bridge.or_else(
            @bridge.get(v_step, "previewAt"),
            () => @bridge.get(v_step, "start"),
          )
          if @bridge.truth(
              @bridge.and_then(v_index, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_step, "start"),
                    @bridge.get(
                      @bridge.get(
                        v_stages,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(v_index) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                      "start",
                    ),
                    "<=",
                  ),
                )
              }),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value("stages must be ordered by time"),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_step, "distance"),
                  @bridge.value(0),
                  ">",
                ),
              ),
            ) {
            let v_traveling : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_step, "kind"),
                    @bridge.value("release"),
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_step, "readyAt"), v_duration),
                ) /
                @bridge.number(@bridge.value(2)),
              )
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(v_step, "start"),
                    @bridge.get(v_step, "readyAt"),
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              )
            }
            @bridge.checked_call(v_workshop.val, "animate", [v_traveling])
            |> ignore
            let group_8081 : @bridge.V = @bridge.get(
              @bridge.get(v_workshop.val, "pallet"),
              "position",
            )
            let v_x : @bridge.V = @bridge.get(group_8081, "x")
            let v_z : @bridge.V = @bridge.get(group_8081, "z")
            let v_expected_yaw : @bridge.V = @bridge.value(
              -@bridge.number(
                @bridge.checked_call(@bridge.global("Math"), "atan2", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_step, "z")) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_step, "originDock"), "z"),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_step, "x")) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_step, "originDock"), "x"),
                    ),
                  ),
                ]),
              ),
            )
            let v_steering : @bridge.V = @equipment_shapes.checked_call(
              @bridge.get(v_workshop.val, "pallet"),
              "getObjectsByProperty",
              [@bridge.value("name"), @bridge.value("Transport steering bogie")],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(v_x) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.get(
                                      @bridge.get(v_step, "originDock"),
                                      "x",
                                    ),
                                    @bridge.get(v_step, "x"),
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(v_z) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.get(
                                      @bridge.get(v_step, "originDock"),
                                      "z",
                                    ),
                                    @bridge.get(v_step, "z"),
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(0.000001),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_steering, "length"),
                          @bridge.value(4),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(v_steering, "some", [
                      @bridge.value((v_wheel : @bridge.V) => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(v_wheel, "rotation"),
                                    "y",
                                  ),
                                ) -
                                @bridge.number(v_expected_yaw),
                              ),
                            ]),
                            @bridge.value(0.000001),
                            ">",
                          ),
                        )
                      }),
                    ])
                  },
                ),
              ) {
              @bridge.checked_invoke(v_failure.val, [
                v_step,
                @bridge.value(
                  "the pallet must move between its true docks with all four steering bogies aligned",
                ),
              ])
              |> ignore
            }
            @bridge.checked_invoke(v_check_clearance.val, [v_step]) |> ignore
            ({
              let prior = v_travel_legs
              ({
                v_travel_legs = @bridge.add(v_travel_legs, @bridge.value(1))
                v_travel_legs
              })
              |> ignore
              prior
            })
            |> ignore
          }
          let v_preview : @bridge.V = @bridge.checked_call(
            v_workshop.val,
            "animate",
            [v_t],
          )
          @bridge.checked_invoke(v_check_clearance.val, [v_step]) |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_preview, "stage"), v_index),
                  ),
                  () => @bridge.get(v_preview, "blocked"),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_step, "kind"),
                        @bridge.value("release"),
                      ),
                    ),
                    () => {
                      @bridge.alternative(@bridge.get(v_preview, "loaded"), () => {
                        @bridge.get(
                          @bridge.get(v_model.val, "shell"),
                          "visible",
                        )
                      })
                    },
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.add(
                @bridge.value("unexpected preview state: "),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_preview,
                ]),
              ),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_workshop.val, "system"),
                          "userData",
                        ),
                        "serial",
                      ),
                      @bridge.get(v_workshop.val, "serial"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_model.val, "root"), "parent"),
                        @bridge.get(v_workshop.val, "system"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_workshop.val, "system"),
                        "parent",
                      ),
                      @bridge.get(v_workshop.val, "pallet"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value("lost the original equipment on its pallet"),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_step, "kind"),
                  @bridge.value("assembly"),
                ),
              ),
            ) {
            for
              item_9248 in @bridge.entries(
                @bridge.or_else(@bridge.get(v_step, "installs"), () => {
                  @bridge.list([])
                }),
              ) {
              let v_name : @bridge.V = item_9248
              let v_assembly : @bridge.V = @bridge.checked_call(
                @bridge.get(v_model.val, "root"),
                "getObjectByName",
                [v_name],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_assembly))) {
                @bridge.checked_invoke(v_failure.val, [
                  v_step,
                  @bridge.add(@bridge.value("is missing the physical "), v_name),
                ])
                |> ignore
              }
              if @bridge.truth(v_index) {
                @bridge.checked_call(v_workshop.val, "animate", [
                  @bridge.get(
                    @bridge.get(
                      v_stages,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_index) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    "previewAt",
                  ),
                ])
                |> ignore
                if @bridge.truth(@bridge.get(v_assembly, "visible")) {
                  @bridge.checked_invoke(v_failure.val, [
                    v_step,
                    @bridge.add(
                      @bridge.add(@bridge.value("showed "), v_name),
                      @bridge.value(" before its installation"),
                    ),
                  ])
                  |> ignore
                }
              }
              @bridge.checked_call(v_workshop.val, "animate", [v_t]) |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_assembly, "visible")),
                  ),
                ) {
                @bridge.checked_call(v_workshop.val, "animate", [
                  @bridge.get(
                    @bridge.get(
                      v_stages,
                      @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                    ),
                    "previewAt",
                  ),
                ])
                |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_assembly, "visible")),
                  ),
                ) {
                @bridge.checked_invoke(v_failure.val, [
                  v_step,
                  @bridge.add(
                    @bridge.add(@bridge.value("could not reassemble "), v_name),
                    @bridge.value(" after rewinding"),
                  ),
                ])
                |> ignore
              }
              @bridge.checked_call(v_workshop.val, "animate", [v_t]) |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_step, "kind"),
                    @bridge.value("calibration"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_step, "kind"),
                      @bridge.value("test"),
                    ),
                  )
                },
              ),
            ) {
            continue
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.global("Number"),
                        "isFinite",
                        [@bridge.get(v_step, "checkAt")],
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_step, "checkAt"),
                        @bridge.get(v_step, "start"),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_step, "checkAt"),
                      @bridge.get(
                        @bridge.get(
                          v_stages,
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                        ),
                        "start",
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value(
                "requires a timed measurement before the next stage",
              ),
            ])
            |> ignore
          }
          let v_before_check : @bridge.V = @bridge.checked_call(
            v_workshop.val,
            "animate",
            [
              @bridge.value(
                @bridge.number(@bridge.get(v_step, "checkAt")) -
                @bridge.number(@bridge.value(0.001)),
              ),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_before_check, "stage"), v_index),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_before_check, "reading"),
                        "passed",
                      ),
                      @bridge.value(true),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value(
                "displayed a passing measurement before it happened",
              ),
            ])
            |> ignore
          }
          let v_check : @bridge.V = @bridge.checked_call(
            v_workshop.val,
            "animate",
            [@bridge.get(v_step, "checkAt")],
          )
          v_reading.val = @bridge.get(v_check, "reading")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_check, "stage"),
                                  v_index,
                                ),
                              ),
                              () => @bridge.get(v_check, "blocked"),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_reading.val, "passed"),
                                  @bridge.value(true),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(v_reading.val, "label"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_reading.val, "unit")),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_call(
                              @bridge.global("Number"),
                              "isFinite",
                              [@bridge.get(v_reading.val, "value")],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_reading.val, "value"),
                          @bridge.value(0),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_reading.val, "value"),
                        @bridge.get(v_reading.val, "limit"),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.global("Number"),
                        "isFinite",
                        [@bridge.get(v_reading.val, "limit")],
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.add(
                @bridge.value(
                  "requires a finite passing reading at its checkpoint: ",
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_check,
                ]),
              ),
            ])
            |> ignore
          }
          let v_repeat : @bridge.V = @bridge.checked_call(
            v_workshop.val,
            "animate",
            [@bridge.get(v_step, "checkAt")],
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_repeat, "reading"),
                  ]),
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_reading.val,
                  ]),
                ),
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value(
                "must reproduce the same measurement on repeat seek",
              ),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Array"),
                            "isArray",
                            [@bridge.get(v_reading.val, "samples")],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_reading.val, "samples"),
                              "length",
                            ),
                            @bridge.or_else(
                              @bridge.get(
                                @bridge.get(v_step, "samples"),
                                "length",
                              ),
                              () => @bridge.value(1),
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.checked_construct(@bridge.global("Set"), [
                              @bridge.checked_call(
                                @bridge.get(v_reading.val, "samples"),
                                "map",
                                [
                                  @bridge.value((v_sample : @bridge.V) => {
                                    @bridge.get(v_sample, "phase")
                                  }),
                                ],
                              ),
                            ]),
                            "size",
                          ),
                          @bridge.get(
                            @bridge.get(v_reading.val, "samples"),
                            "length",
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(
                      @bridge.get(v_reading.val, "samples"),
                      "some",
                      [
                        @bridge.value((v_sample : @bridge.V) => {
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.call(
                                        @bridge.global("Number"),
                                        "isFinite",
                                        [@bridge.get(v_sample, "phase")],
                                      ),
                                    ),
                                  ),
                                  () => {
                                    @bridge.value(
                                      @bridge.compare(
                                        @bridge.get(v_sample, "phase"),
                                        @bridge.value(0),
                                        "<",
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    @bridge.compare(
                                      @bridge.get(v_sample, "phase"),
                                      @bridge.value(1),
                                      ">",
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.call(
                                      @bridge.global("Number"),
                                      "isFinite",
                                      [@bridge.get(v_sample, "value")],
                                    ),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(v_sample, "value"),
                                  @bridge.value(0),
                                  "<",
                                ),
                              )
                            },
                          )
                        }),
                      ],
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_reading.val, "value"),
                      @bridge.checked_call(
                        @bridge.global("Math"),
                        "max",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.checked_call(
                              @bridge.get(v_reading.val, "samples"),
                              "map",
                              [
                                @bridge.value((v_sample : @bridge.V) => {
                                  @bridge.get(v_sample, "value")
                                }),
                              ],
                            ),
                          ]),
                        ]),
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value(
                "must preserve distinct nominal samples and their numeric readings",
              ),
            ])
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_step, "fixture")) {
            let v_active : @bridge.V = @bridge.checked_call(
              @bridge.get(v_workshop.val, "fixtures"),
              "filter",
              [
                @bridge.value((v_instrument : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_instrument, "arm"),
                          "position",
                        ),
                        "z",
                      ),
                      @bridge.value(0.12),
                      ">",
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_active, "length"),
                      @bridge.value(1),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_active, @bridge.text(@bridge.value(0))),
                          "kind",
                        ),
                        @bridge.get(v_step, "fixture"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.checked_invoke(v_failure.val, [
                v_step,
                @bridge.value(
                  "the matching instrument must be the only engaged fixture",
                ),
              ])
              |> ignore
            }
            let group_11913 : @bridge.V = @bridge.get(
              v_active,
              @bridge.text(@bridge.value(0)),
            )
            let v_terminal : @bridge.V = @bridge.get(group_11913, "terminal")
            let v_sample : @bridge.V = @bridge.get(group_11913, "sample")
            let v_control : @bridge.V = @bridge.get(group_11913, "control")
            let v_sensor_gap : @bridge.V = @bridge.checked_call(
              @bridge.checked_invoke(v_tip, [v_terminal, @bridge.value(0.5)]),
              "distanceTo",
              [
                @bridge.checked_invoke(v_tip, [
                  v_sample,
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                ]),
              ],
            )
            let v_control_point : @bridge.V = @bridge.checked_invoke(v_point, [
              v_control,
            ])
            let v_hands : @bridge.V = @bridge.checked_call(
              @bridge.get(v_workshop.val, "agents"),
              "flatMap",
              [
                @bridge.value((v_actor : @bridge.V) => {
                  @equipment_shapes.call(v_actor, "getObjectsByProperty", [
                    @bridge.value("name"),
                    @bridge.value("Glove"),
                  ])
                }),
              ],
            )
            let v_hand_error : @bridge.V = @bridge.checked_call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_hands, "map", [
                    @bridge.value((v_hand : @bridge.V) => {
                      @bridge.call(
                        @bridge.invoke(v_point, [v_hand]),
                        "distanceTo",
                        [v_control_point],
                      )
                    }),
                  ]),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(v_sensor_gap) -
                          @bridge.number(
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_step, "fixture"),
                                    @bridge.value("optical"),
                                  ),
                                ),
                              ) {
                              @bridge.value(0.0285)
                            } else {
                              @bridge.value(0)
                            },
                          ),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_hand_error, @bridge.value(0.00001), ">"),
                    )
                  },
                ),
              ) {
              @bridge.checked_invoke(v_failure.val, [
                v_step,
                @bridge.value(
                  "gauge/reference or glove/control geometry is disconnected (" +
                  @bridge.text(v_sensor_gap) +
                  ", " +
                  @bridge.text(v_hand_error) +
                  ")",
                ),
              ])
              |> ignore
            }
            @bridge.checked_call(v_workshop.val, "animate", [
              @bridge.get(v_step, "readyAt"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.checked_call(
                  @bridge.get(v_workshop.val, "fixtures"),
                  "some",
                  [
                    @bridge.value((v_instrument : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.get(v_instrument, "arm"),
                                    "position",
                                  ),
                                  "z",
                                ),
                              ) -
                              @bridge.number(@bridge.value(0.1)),
                            ),
                          ]),
                          @bridge.value(0.000001),
                          ">",
                        ),
                      )
                    }),
                  ],
                ),
              ) {
              @bridge.checked_invoke(v_failure.val, [
                v_step,
                @bridge.value("a fixture failed to retract on rewind"),
              ])
              |> ignore
            }
            ({
              let prior = v_operated_fixtures
              ({
                v_operated_fixtures = @bridge.add(
                  v_operated_fixtures,
                  @bridge.value(1),
                )
                v_operated_fixtures
              })
              |> ignore
              prior
            })
            |> ignore
          }
          let v_faulty : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_make, []),
          )
          @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "injectFault",
            [v_index],
          )
          |> ignore
          let v_stopped : @bridge.V = @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "animate",
            [v_duration],
          )
          let v_blocked_at : @bridge.V = @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_faulty, "workshop"), "pallet"),
              "position",
            ),
            "x",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_stopped, "blocked")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_stopped, "stage"),
                              v_index,
                            ),
                          )
                        },
                      ),
                      () => @bridge.get(v_stopped, "loaded"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_stopped, "reading"),
                            "passed",
                          ),
                          @bridge.value(false),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(@bridge.get(v_faulty, "model"), "shell"),
                      "visible",
                    )
                  },
                ),
                () => @bridge.value(@bridge.equal(v_blocked_at, v_shipped_at)),
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.add(
                @bridge.value("could skip a failed measurement and ship: "),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_stopped,
                ]),
              ),
            ])
            |> ignore
          }
          let v_rewind : @bridge.V = @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "animate",
            [@bridge.value(0)],
          )
          let v_retry : @bridge.V = @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "animate",
            [v_duration],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_rewind, "stage"),
                          @bridge.value(0),
                        ),
                      ),
                      () => @bridge.get(v_rewind, "blocked"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_retry, "blocked")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_retry, "stage"), v_index),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_faulty, "workshop"),
                            "pallet",
                          ),
                          "position",
                        ),
                        "x",
                      ),
                      v_blocked_at,
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value("scrubbing bypassed a failed measurement"),
            ])
            |> ignore
          }
          let v_original_system : @bridge.V = @bridge.get(
            @bridge.get(v_faulty, "workshop"),
            "system",
          )
          @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "repairFault",
            [],
          )
          |> ignore
          let v_corrected : @bridge.V = @bridge.checked_call(
            @bridge.get(v_faulty, "workshop"),
            "animate",
            [@bridge.get(v_step, "checkAt")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.get(v_corrected, "blocked"),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_corrected, "stage"),
                                  v_index,
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(
                                  @bridge.get(v_corrected, "reading"),
                                  "passed",
                                ),
                                @bridge.value(true),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.checked_call(
                                  @bridge.get(v_faulty, "workshop"),
                                  "animate",
                                  [v_duration],
                                ),
                                "loaded",
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_faulty, "workshop"),
                              "serial",
                            ),
                            @bridge.get(v_workshop.val, "serial"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_faulty, "workshop"),
                            "system",
                          ),
                          v_original_system,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(@bridge.get(v_faulty, "model"), "root"),
                          "parent",
                        ),
                        v_original_system,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_corrected, "reading"),
                              "value",
                            ),
                          ) -
                          @bridge.number(@bridge.get(v_reading.val, "value")),
                        ),
                      ]),
                      @bridge.value(1.0e-9),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_failure.val, [
              v_step,
              @bridge.value(
                "requires a fresh passing reading and release after physically restoring the same unit",
              ),
            ])
            |> ignore
          }
          @bridge.checked_call(v_checks, "push", [
            @bridge.object([
              ("kind", @bridge.get(v_step, "kind")),
              ("name", @bridge.get(v_step, "name")),
              ("reading", v_reading.val),
            ]),
          ])
          |> ignore
        }
        @bridge.checked_call(v_results, "push", [
          @bridge.object([
            ("id", v_id),
            ("serial", @bridge.get(v_workshop.val, "serial")),
            (
              "steps",
              @bridge.checked_call(v_stages, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_14293 : @bridge.V = arg_0
                  let v_name : @bridge.V = @bridge.get(group_14293, "name")
                  let v_kind : @bridge.V = @bridge.get(group_14293, "kind")
                  let v_installs : @bridge.V = @bridge.get(
                    group_14293, "installs",
                  )
                  @bridge.object([
                    ("name", v_name),
                    ("kind", v_kind),
                    ("installs", v_installs),
                  ])
                }),
              ]),
            ),
            ("checks", v_checks),
            (
              "transport",
              @bridge.object([
                ("route", v_route),
                ("travelLegs", v_travel_legs),
                ("minimumClearance", v_minimum_clearance.val),
              ]),
            ),
            ("operatedFixtures", v_operated_fixtures),
          ]),
        ])
        |> ignore
      }
      return v_results
    })
  })
  let v_probe4 : @bridge.V = @bridge.value((v_progress : @bridge.V) => {
    @bridge.get(v_progress, "valueAsNumber")
  })
  let v_probe5 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_14534 : @bridge.V = arg_0
    let v_x : @bridge.V = @bridge.get(group_14534, "0")
    let v_z : @bridge.V = @bridge.get(group_14534, "2")
    let v_current : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("equipment-stage"),
        ]),
        "dataset",
      ),
      "camera",
    )
    let group_14642 : @bridge.V = @bridge.call(
      @bridge.call(v_current, "split", [@bridge.value(",")]),
      "map",
      [@bridge.global("Number")],
    )
    let v_next_x : @bridge.V = @bridge.get(group_14642, "0")
    let v_next_z : @bridge.V = @bridge.get(group_14642, "2")
    return @bridge.value(
      @bridge.compare(
        @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.value(@bridge.number(v_next_x) - @bridge.number(v_x)),
          @bridge.value(@bridge.number(v_next_z) - @bridge.number(v_z)),
        ]),
        @bridge.value(0.25),
        ">",
      ),
    )
  })
  let v_probe6 : @bridge.V = @bridge.value((v_rows : @bridge.V) => {
    @bridge.call(v_rows, "map", [
      @bridge.value((v_row : @bridge.V) => {
        @bridge.get(@bridge.get(v_row, "dataset"), "entry")
      }),
    ])
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "scrollWidth",
        ),
        @bridge.global("innerWidth"),
        "<=",
      ),
    )
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "scrollWidth",
        ),
        @bridge.global("innerWidth"),
        "<=",
      ),
    )
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(@bridge.global("document"), "images"),
                ]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_image : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.put(v_image, "loading", @bridge.value("eager"))
                  |> ignore
                  @bridge.resolve(@bridge.checked_call(v_image, "decode", []))
                  |> ignore
                  return @bridge.list([
                    @bridge.get(v_image, "naturalWidth"),
                    @bridge.get(v_image, "naturalHeight"),
                  ])
                })
              }),
            ],
          ),
        ]),
      )
    })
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
    ("probe9", v_probe9),
  ])
}
