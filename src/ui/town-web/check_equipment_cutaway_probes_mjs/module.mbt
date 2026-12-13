///|
/// scripts/check-equipment-cutaway-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_expected : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("equipment-stage"),
            ]),
            "dataset",
          ),
          "camera",
        ),
        v_expected,
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("equipment-phase"),
            ]),
            "value",
          ),
        ]),
        @bridge.value(0),
        ">",
      ),
    )
  })
  let v_probe2 : @bridge.V = @bridge.value((v_ids : @bridge.V) => {
    @bridge.promise(() => {
      let v_local_transforms : Ref[@bridge.V] = Ref(@bridge.missing)
      v_local_transforms.val = @bridge.value((v_root : @bridge.V) => {
        @bridge.call(v_root, "updateMatrixWorld", [@bridge.value(true)])
        |> ignore
        let v_matrices : @bridge.V = @bridge.list([])
        @bridge.call(v_root, "traverse", [
          @bridge.value((v_object : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.get(v_object, "matrix"), "elements"),
                      "every",
                      [@bridge.get(@bridge.global("Number"), "isFinite")],
                    ),
                  ),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.value("Non-finite cutaway transform: "),
                    @bridge.get(v_object, "name"),
                  ),
                ]),
              )
            }
            if @bridge.truth(@bridge.value(!@bridge.equal(v_object, v_root))) {
              @bridge.call(v_matrices, "push", [
                @bridge.call(
                  @bridge.get(@bridge.get(v_object, "matrix"), "elements"),
                  "map",
                  [
                    @bridge.value((v_value : @bridge.V) => {
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.call(v_value, "toFixed", [@bridge.value(5)]),
                      ])
                    }),
                  ],
                ),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        return @bridge.call(@bridge.global("JSON"), "stringify", [v_matrices])
      })
      let group_243 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./equipment-cutaway.js"), []),
      )
      let v_load_cutaway : @bridge.V = @bridge.get(group_243, "loadCutaway")
      let group_309 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./vendor/moonrend-v1.js"), []),
      )
      let v__box3 : @bridge.V = @bridge.get(group_309, "Box3")
      let v__matrix4 : @bridge.V = @bridge.get(group_309, "Matrix4")
      let v__raycaster : @bridge.V = @bridge.get(group_309, "Raycaster")
      let v__vector3 : @bridge.V = @bridge.get(group_309, "Vector3")
      let v_results : @bridge.V = @bridge.list([])
      for item_835 in @bridge.entries(v_ids) {
        let v_id : @bridge.V = item_835
        let group_871 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_load_cutaway, [v_id]),
        )
        let v_root : @bridge.V = @bridge.get(group_871, "root")
        let v_shell : @bridge.V = @bridge.get(group_871, "shell")
        let v_assemblies : @bridge.V = @bridge.get(group_871, "assemblies")
        let v_animate : @bridge.V = @bridge.get(group_871, "animate")
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @equipment_shapes.checked_call(v_root, "getObjectById", [
                  @bridge.get(v_shell, "id"),
                ]),
                v_shell,
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                v_id,
                @bridge.value(" shell must belong to its model"),
              ),
            ]),
          )
        }
        verify_cutaway_mechanisms(
          v__box3, v__raycaster, v__vector3, v_id, v_root, v_assemblies, v_animate,
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("CP-10"))),
          ) {
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_sample : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP face-down wafer")],
          )
          let v_ring : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP retaining ring")],
          )
          let v_pad : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP pad contact surface")],
          )
          v_y.val = @bridge.value((v_object : @bridge.V) => {
            @bridge.get(
              @bridge.call(v_object, "getWorldPosition", [
                @bridge.construct(v__vector3, []),
              ]),
              "y",
            )
          })
          let v_pad_plane : @bridge.V = @bridge.add(
            @bridge.checked_invoke(v_y.val, [v_pad]),
            @bridge.value(0.1995),
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.29),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.checked_invoke(v_y.val, [v_ring]),
                            ) -
                            @bridge.number(@bridge.value(0.497)),
                          ),
                        ) -
                        @bridge.number(v_pad_plane),
                      ),
                    ]),
                    @bridge.value(0.0001),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.checked_invoke(v_y.val, [v_sample]),
                        ) -
                        @bridge.number(@bridge.value(0.0145)),
                      ),
                      v_pad_plane,
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 ring must seat before the wafer makes contact",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.54),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.checked_invoke(v_y.val, [v_sample]),
                                ) -
                                @bridge.number(@bridge.value(0.0145)),
                              ),
                            ) -
                            @bridge.number(v_pad_plane),
                          ),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.checked_invoke(v_y.val, [v_ring]),
                                  ) -
                                  @bridge.number(@bridge.value(0.497)),
                                ),
                              ) -
                              @bridge.number(v_pad_plane),
                            ),
                          ]),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_call(v_root, "getObjectByName", [
                              @bridge.value("Rotating pressure zones"),
                            ]),
                            "rotation",
                          ),
                          "y",
                        ),
                        @bridge.value(0),
                        "<=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_pad, "parent"), "rotation"),
                        "y",
                      ),
                      @bridge.value(0),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 head and pad must rotate in opposite directions at the common contact plane",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(1),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_invoke(v_y.val, [v_sample]),
                      ) -
                      @bridge.number(@bridge.value(0.0145)),
                    ),
                    v_pad_plane,
                    "<=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.checked_invoke(v_y.val, [v_ring]),
                        ) -
                        @bridge.number(@bridge.value(0.497)),
                      ),
                      v_pad_plane,
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 must release both surfaces from the pad"),
              ]),
            )
          }
          let v_wear : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP removable polymer ring")],
          )
          let v_steel : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP steel backer with mounting bores")],
          )
          let v_witnesses : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [
              @bridge.value("name"),
              @bridge.value("CMP slurry through ring groove"),
            ],
          )
          let v_groove_parts : @bridge.V = @bridge.checked_call(
            @bridge.get(v_wear, "children"),
            "filter",
            [
              @bridge.value((v_piece : @bridge.V) => {
                @bridge.get(v_piece, "isMesh")
              }),
            ],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("assemble"),
            @bridge.value(0.46),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_wear, "rotation"), "x"),
                    @bridge.value(0),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_wear, "position"), "z"),
                      @bridge.value(0.8),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 withdraw the polymer ring before turning it over",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("assemble"),
            @bridge.value(0.14),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_wear, "rotation"), "x"),
                      @bridge.value(-@bridge.number(@bridge.value(1.6))),
                      ">=",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_wear, "position"), "z"),
                        @bridge.value(1.09),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(v_witnesses, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.get(v_dot, "visible")
                    }),
                  ])
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 underside inspection must flip the detached ring with slurry off",
                ),
              ]),
            )
          }
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_steel_ray : @bridge.V = @bridge.value((
            v_r : @bridge.V,
            v_angle : @bridge.V,
          ) => {
            let v_from : @bridge.V = @bridge.call(
              @bridge.get(v_steel, "parent"),
              "localToWorld",
              [
                @bridge.construct(v__vector3, [
                  @bridge.value(
                    @bridge.number(v_r) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                    ),
                  ),
                  @bridge.value(0.172),
                  @bridge.value(
                    @bridge.number(v_r) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                    ),
                  ),
                ]),
              ],
            )
            return @bridge.get(
              @bridge.call(
                @bridge.construct(v__raycaster, [
                  v_from,
                  @bridge.construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                    @bridge.value(0),
                  ]),
                  @bridge.value(0),
                  @bridge.value(0.074),
                ]),
                "intersectObject",
                [v_steel],
              ),
              "length",
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.checked_invoke(v_steel_ray, [
                  @bridge.value(0.585),
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
                    @bridge.number(@bridge.value(12)),
                  ),
                ]),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_steel_ray, [
                        @bridge.value(0.585),
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(@bridge.global("Math"), "PI"),
                            ) /
                            @bridge.number(@bridge.value(12)),
                          ),
                          @bridge.value(0.067),
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 the backer needs actual mounting bores"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("run"),
            @bridge.value(0.29),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(v_witnesses, "some", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ]),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 must keep slurry off until both surfaces are seated",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("run"),
            @bridge.value(0.56),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_aligned_ray : @bridge.V = @bridge.value((
            v_height : @bridge.V,
            v_offset : @bridge.V,
          ) => {
            let v_a : @bridge.V = @bridge.call(v_wear, "localToWorld", [
              @bridge.construct(v__vector3, [
                @bridge.add(@bridge.value(0.685), v_offset),
                v_height,
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.059))),
                  v_offset,
                ),
              ]),
            ])
            let v_b : @bridge.V = @bridge.call(v_wear, "localToWorld", [
              @bridge.construct(v__vector3, [
                @bridge.add(@bridge.value(0.457), v_offset),
                v_height,
                @bridge.add(@bridge.value(0.169), v_offset),
              ]),
            ])
            return @bridge.get(
              @bridge.call(
                @bridge.construct(v__raycaster, [
                  v_a,
                  @equipment_shapes.call(
                    @bridge.call(@bridge.call(v_b, "clone", []), "sub", [v_a]),
                    "normalize",
                    [],
                  ),
                  @bridge.value(0),
                  @bridge.call(v_a, "distanceTo", [v_b]),
                ]),
                "intersectObjects",
                [v_groove_parts],
              ),
              "length",
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.checked_invoke(v_aligned_ray, [
                            @bridge.value(0.012),
                            @bridge.value(0),
                          ]),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_invoke(v_aligned_ray, [
                                  @bridge.value(0.012),
                                  @bridge.value(0.044),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.checked_invoke(v_aligned_ray, [
                            @bridge.value(0.036),
                            @bridge.value(0),
                          ])
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_invoke(v_aligned_ray, [
                              @bridge.value(0.036),
                              @bridge.value(0.012),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_aligned_ray, [
                            @bridge.value(0.055),
                            @bridge.value(0),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_witnesses, "length"),
                        @bridge.value(36),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(v_witnesses, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_dot, "visible")),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(@bridge.global("Math"), "abs", [
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.invoke(v_y.val, [v_dot]),
                                      ) -
                                      @bridge.number(v_pad_plane),
                                    ),
                                  ) -
                                  @bridge.number(@bridge.value(0.012)),
                                ),
                              ]),
                              @bridge.value(0.0001),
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
                  "CP-10 the whole slanted path must open below an arched ceiling and carry slurry just above the pad",
                ),
              ]),
            )
          }
          let v_flow_point : @bridge.V = @bridge.checked_call(
            @bridge.get(
              @bridge.get(v_witnesses, @bridge.text(@bridge.value(0))),
              "position",
            ),
            "clone",
            [],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("run"),
            @bridge.value(0.58),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.get(v_witnesses, @bridge.text(@bridge.value(0))),
                      "position",
                    ),
                    "distanceTo",
                    [v_flow_point],
                  ),
                  @bridge.value(0.005),
                  "<",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 slurry must travel through the rotating ring",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(5),
            @bridge.value("run"),
            @bridge.value(0.93),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.checked_call(v_witnesses, "some", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ]),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(v_y.val, [v_wear]),
                      v_pad_plane,
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 slurry must stop as the ring lifts"),
              ]),
            )
          }
          let v_upper : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Upper PVA brush")],
          )
          let v_lower : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Lower PVA brush")],
          )
          let v_edge : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Brush bay edge drive")],
          )
          let v_wash_wafer : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Post-polish wafer")],
          )
          let v_water : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Upper PVA brush water supply witness")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.29),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_wash_wafer, "position"), "z"),
                        @bridge.value(-@bridge.number(@bridge.value(0.14))),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_wash_wafer, "rotation"),
                            "y",
                          ),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => @bridge.get(v_water, "visible"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_edge, "position"), "x"),
                      @bridge.value(0.59),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 wafer must arrive before scrubbing"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.56),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.compare(
                                @bridge.checked_call(
                                  @bridge.global("Math"),
                                  "abs",
                                  [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(
                                            @bridge.get(
                                              @bridge.get(
                                                @bridge.get(v_upper, "parent"),
                                                "position",
                                              ),
                                              "y",
                                            ),
                                          ) -
                                          @bridge.number(@bridge.value(0.175)),
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.add(
                                          @bridge.get(
                                            @bridge.get(
                                              v_wash_wafer, "position",
                                            ),
                                            "y",
                                          ),
                                          @bridge.value(0.0145),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                @bridge.value(0.0001),
                                ">",
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.checked_call(
                                    @bridge.global("Math"),
                                    "abs",
                                    [
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.add(
                                            @bridge.get(
                                              @bridge.get(
                                                @bridge.get(v_lower, "parent"),
                                                "position",
                                              ),
                                              "y",
                                            ),
                                            @bridge.value(0.175),
                                          ),
                                        ) -
                                        @bridge.number(
                                          @bridge.value(
                                            @bridge.number(
                                              @bridge.get(
                                                @bridge.get(
                                                  v_wash_wafer, "position",
                                                ),
                                                "y",
                                              ),
                                            ) -
                                            @bridge.number(
                                              @bridge.value(0.0145),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                  @bridge.value(0.0001),
                                  ">",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_sample, "parent"),
                                v_wash_wafer,
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_water, "visible")),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "abs",
                              [
                                @bridge.add(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        @bridge.get(v_edge, "rotation"),
                                        "y",
                                      ),
                                    ) *
                                    @bridge.number(@bridge.value(0.099)),
                                  ),
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        @bridge.get(v_wash_wafer, "rotation"),
                                        "y",
                                      ),
                                    ) *
                                    @bridge.number(@bridge.value(0.515)),
                                  ),
                                ),
                              ],
                            ),
                            @bridge.value(0.0001),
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
                                @bridge.checked_call(
                                  @bridge.global("Math"),
                                  "hypot",
                                  [
                                    @bridge.get(
                                      @bridge.get(v_edge, "position"),
                                      "x",
                                    ),
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_edge, "position"),
                                          "z",
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_wash_wafer, "position"),
                                          "z",
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                              ) -
                              @bridge.number(@bridge.value(0.614)),
                            ),
                          ]),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_upper, "rotation"), "x"),
                        @bridge.value(0),
                        "<=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.add(
                        @bridge.get(@bridge.get(v_upper, "rotation"), "x"),
                        @bridge.get(@bridge.get(v_lower, "rotation"), "x"),
                      ),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 both brushes and edge drive must contact and rotate the wafer together",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.815),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_wash_wafer, "position"), "z"),
                        @bridge.value(-@bridge.number(@bridge.value(0.14))),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_upper, "parent"),
                              "position",
                            ),
                            "y",
                          ),
                          @bridge.value(0.64),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_lower, "parent"),
                            "position",
                          ),
                          "y",
                        ),
                        @bridge.value(0.03),
                        ">",
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_water, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 brushes must separate before unload"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.13),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_sample, "parent"), "name"),
                  @bridge.value("CMP polish-to-brush fork"),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 must carry the actual polished wafer on the transfer fork",
                ),
              ]),
            )
          }
          let v_disk : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP diamond abrasive disk")],
          )
          let v_grit : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Diamond grit working face")],
          )
          let v_cup : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Conditioner rinse cup")],
          )
          let v_spray : @bridge.V = @bridge.checked_call(
            v_cup,
            "getObjectByName",
            [@bridge.value("Dresser cup spray")],
          )
          let v_rotor : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Conditioner drive spindle")],
          )
          let v_arm : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Conditioner swing arm")],
          )
          let v_location : @bridge.V = @bridge.value((v_object : @bridge.V) => {
            @bridge.call(v_object, "getWorldPosition", [
              @bridge.construct(v__vector3, []),
            ])
          })
          let v_pad_center : @bridge.V = @bridge.checked_invoke(v_location, [
            v_pad,
          ])
          let v_radius : @bridge.V = @bridge.value((
            v_first : @bridge.V,
            v_second : @bridge.V,
          ) => {
            @bridge.call(@bridge.global("Math"), "hypot", [
              @bridge.value(
                @bridge.number(@bridge.get(v_first, "x")) -
                @bridge.number(@bridge.get(v_second, "x")),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_first, "z")) -
                @bridge.number(@bridge.get(v_second, "z")),
              ),
            ])
          })
          let v_close : @bridge.V = @bridge.value((
            v_a : @bridge.V,
            v_b : @bridge.V,
          ) => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(@bridge.number(v_a) - @bridge.number(v_b)),
                ]),
                @bridge.value(0.00001),
                "<",
              ),
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.18),
          ])
          |> ignore
          let v_moving_y : @bridge.V = @bridge.value(
            @bridge.number(@bridge.checked_invoke(v_y.val, [v_grit])) -
            @bridge.number(@bridge.value(0.008)),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    v_moving_y,
                    @bridge.add(v_pad_plane, @bridge.value(0.18)),
                    "<",
                  ),
                ),
                () => {
                  @bridge.checked_call(
                    @bridge.get(v_spray, "children"),
                    "some",
                    [
                      @bridge.value((v_drop : @bridge.V) => {
                        @bridge.get(v_drop, "visible")
                      }),
                    ],
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 dresser must clear the pad edge before lowering",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.32),
          ])
          |> ignore
          let v_edge_radius : @bridge.V = @bridge.checked_invoke(v_radius, [
            @bridge.checked_invoke(v_location, [v_disk]),
            v_pad_center,
          ])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.46),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_invoke(v_close, [
                              @bridge.value(
                                @bridge.number(
                                  @bridge.checked_invoke(v_y.val, [v_grit]),
                                ) -
                                @bridge.number(@bridge.value(0.008)),
                              ),
                              v_pad_plane,
                            ]),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_invoke(v_radius, [
                                @bridge.checked_invoke(v_location, [v_disk]),
                                v_pad_center,
                              ]),
                              @bridge.value(
                                @bridge.number(v_edge_radius) -
                                @bridge.number(@bridge.value(0.5)),
                              ),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.add(v_edge_radius, @bridge.value(0.223)),
                            @bridge.value(1.255),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
                          @bridge.value(0),
                          "<=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(@bridge.get(v_pad, "parent"), "rotation"),
                          "y",
                        ),
                        @bridge.value(0),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(
                    @bridge.get(v_spray, "children"),
                    "some",
                    [
                      @bridge.value((v_drop : @bridge.V) => {
                        @bridge.get(v_drop, "visible")
                      }),
                    ],
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 diamond tips must contact the pad throughout the radial sweep",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.82),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.checked_invoke(v_y.val, [v_grit]),
                        ) -
                        @bridge.number(@bridge.value(0.008)),
                      ),
                      @bridge.add(v_pad_plane, @bridge.value(0.18)),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_arm, "rotation"), "y"),
                        @bridge.value(-@bridge.number(@bridge.value(0.17))),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(
                    @bridge.get(v_spray, "children"),
                    "some",
                    [
                      @bridge.value((v_drop : @bridge.V) => {
                        @bridge.get(v_drop, "visible")
                      }),
                    ],
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 dresser must lift before returning to the rinse cup",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.93),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(v_radius, [
                        @bridge.checked_invoke(v_location, [v_disk]),
                        @bridge.checked_invoke(v_location, [v_cup]),
                      ]),
                      @bridge.value(0.001),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.get(v_spray, "children"),
                          "every",
                          [
                            @bridge.value((v_drop : @bridge.V) => {
                              @bridge.get(v_drop, "visible")
                            }),
                          ],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(v_radius, [
                        @bridge.checked_invoke(v_location, [v_disk]),
                        v_pad_center,
                      ]),
                      @bridge.add(@bridge.value(1.255), @bridge.value(0.223)),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 rinse runs only with the disk docked in its off-pad cup",
                ),
              ]),
            )
          }
          let v_slurry : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("CMP slurry drop")],
          )
          let v_rinse : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("CMP rinse drop")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(0.32),
          ])
          |> ignore
          let v_slurry_color : @bridge.V = @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_slurry, @bridge.text(@bridge.value(0))),
                "material",
              ),
              "color",
            ),
            "getHex",
            [],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_slurry, "every", [
                        @bridge.value((v_drop : @bridge.V) => {
                          @bridge.get(v_drop, "visible")
                        }),
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.checked_call(v_rinse, "some", [
                      @bridge.value((v_drop : @bridge.V) => {
                        @bridge.get(v_drop, "visible")
                      }),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_slurry, "every", [
                        @bridge.value((v_drop : @bridge.V) => {
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.compare(
                                @bridge.invoke(v_y.val, [v_drop]),
                                v_pad_plane,
                                ">",
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.invoke(v_radius, [
                                    @bridge.invoke(v_location, [v_drop]),
                                    v_pad_center,
                                  ]),
                                  @bridge.value(1.2),
                                  "<",
                                ),
                              )
                            },
                          )
                        }),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 each slurry outlet must feed the pad while the rinse row stays dry",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(0.75),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_rinse, "every", [
                        @bridge.value((v_drop : @bridge.V) => {
                          @bridge.get(v_drop, "visible")
                        }),
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_slurry, "every", [
                          @bridge.value((v_drop : @bridge.V) => {
                            @bridge.and_then(@bridge.get(v_drop, "visible"), () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_drop, "material"),
                                  @bridge.get(
                                    @bridge.get(
                                      v_rinse,
                                      @bridge.text(@bridge.value(0)),
                                    ),
                                    "material",
                                  ),
                                ),
                              )
                            })
                          }),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.checked_call(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              v_slurry,
                              @bridge.text(@bridge.value(0)),
                            ),
                            "material",
                          ),
                          "color",
                        ),
                        "getHex",
                        [],
                      ),
                      v_slurry_color,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 rinse must flush the slurry row as well as the independent rinse row",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(1),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_slurry]),
                    @bridge.call(@bridge.global("Array"), "from", [v_rinse]),
                  ]),
                ),
                "some",
                [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.get(v_drop, "visible")
                  }),
                ],
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 flush must shut off at the end of the cycle",
                ),
              ]),
            )
          }
          let v_optical_ray : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP gated incidence and reflectance")],
          )
          let v_window : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP rotating flush optical window")],
          )
          let v_plate_bore : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP platen with optical bore")],
          )
          let v_pad_bore : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("CMP pad band with optical bore")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(6),
            @bridge.value("run"),
            @bridge.value(0.34),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_optical_ray, "visible")) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CP-10 light stays off before the wafer seats"),
              ]),
            )
          }
          let v_fixed_sensor : @bridge.V = @bridge.checked_invoke(v_location, [
            v_optical_ray,
          ])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(6),
            @bridge.value("run"),
            @bridge.value(0.64),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_center : @bridge.V = @bridge.checked_invoke(v_location, [
            v_window,
          ])
          let v_up : @bridge.V = @bridge.value((v_point : @bridge.V) => {
            @bridge.get(
              @bridge.call(
                @bridge.construct(v__raycaster, [
                  v_point,
                  @bridge.construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(1),
                    @bridge.value(0),
                  ]),
                  @bridge.value(0),
                  @bridge.value(0.44),
                ]),
                "intersectObjects",
                [@bridge.list([v_plate_bore, v_pad_bore])],
              ),
              "length",
            )
          })
          let v_origin : @bridge.V = @bridge.checked_invoke(v_location, [
            v_optical_ray,
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_optical_ray, "visible")),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_invoke(v_radius, [
                                v_center, v_origin,
                              ]),
                              @bridge.value(0.03),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(v_origin, "distanceTo", [
                              v_fixed_sensor,
                            ]),
                            @bridge.value(0.00001),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.value(
                              @bridge.number(
                                @bridge.checked_invoke(v_y.val, [v_sample]),
                              ) -
                              @bridge.number(@bridge.value(0.0145)),
                            ),
                            v_pad_plane,
                          ]),
                        ),
                      )
                    },
                  ),
                  () => @bridge.checked_invoke(v_up, [v_origin]),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_up, [
                        @bridge.checked_call(
                          @bridge.checked_call(v_origin, "clone", []),
                          "add",
                          [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0.07),
                              @bridge.value(0),
                              @bridge.value(0),
                            ]),
                          ],
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 the flush window and true platen bore align with the stationary light only during contact",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(6),
            @bridge.value("run"),
            @bridge.value(0.72),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_optical_ray, "visible")) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CP-10 solid platen must block the sampling path after the optical window passes",
                ),
              ]),
            )
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("IN-05"))),
          ) {
          let v_axis : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_ports : @bridge.V = @equipment_shapes.checked_call(
            v_shell,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("Wafer pod docking plate")],
          )
          let v_pods : @bridge.V = @equipment_shapes.checked_call(
            v_shell,
            "getObjectsByProperty",
            [
              @bridge.value("name"),
              @bridge.value("YieldStar compatible dimensioned FOUP"),
            ],
          )
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_pod_bounds : @bridge.V = @bridge.value((v_object : @bridge.V) => {
            @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
              v_object,
            ])
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_ports, "length"),
                      @bridge.value(3),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_pods, "length"),
                        @bridge.value(2),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(v_pods, "some", [
                    @bridge.value((v_pod : @bridge.V) => {
                      let v_box : @bridge.V = @bridge.invoke(v_pod_bounds, [
                        v_pod,
                      ])
                      let v_size : @bridge.V = @equipment_shapes.call(
                        @bridge.call(v_box, "getSize", [
                          @bridge.construct(v__vector3, []),
                        ]),
                        "multiplyScalar",
                        [
                          @bridge.value(
                            @bridge.number(@bridge.value(300)) /
                            @bridge.number(@bridge.value(0.92)),
                          ),
                        ],
                      )
                      let v_seats : @bridge.V = @equipment_shapes.call(
                        @bridge.get(v_pod, "parent"),
                        "getObjectsByProperty",
                        [
                          @bridge.value("name"),
                          @bridge.value("YieldStar pod seating pin"),
                        ],
                      )
                      return @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(v_size, "distanceTo", [
                                @bridge.construct(v__vector3, [
                                  @bridge.value(416),
                                  @bridge.value(335),
                                  @bridge.value(333),
                                ]),
                              ]),
                              @bridge.value(0.0001),
                              ">",
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_seats, "length"),
                                @bridge.value(3),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.call(v_seats, "some", [
                            @bridge.value((v_pin : @bridge.V) => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.call(@bridge.global("Math"), "abs", [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(
                                            @bridge.invoke(v_pod_bounds, [v_pin]),
                                            "max",
                                          ),
                                          "y",
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_box, "min"),
                                          "y",
                                        ),
                                      ),
                                    ),
                                  ]),
                                  @bridge.value(0.000001),
                                  ">",
                                ),
                              )
                            }),
                          ])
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
                  "IN-05 two compatible dimensioned pods must seat on three pins beside the open third port",
                ),
              ]),
            )
          }
          let v_find : @bridge.V = @bridge.value((v_name : @bridge.V) => {
            @bridge.call(v_root, "getObjectByName", [
              @bridge.add(@bridge.value("Inspection "), v_name),
            ])
          })
          let v_x_axis : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("X carriage"),
          ])
          let v_z_axis : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("Z carriage"),
          ])
          let v_datum : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("isolated platen"),
          ])
          let v_floor : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("isolator input"),
          ])
          let v_piston : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("isolator piston"),
          ])
          let v_wafer : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("raster wafer"),
          ])
          for
            item_79683 in @bridge.entries(
              @bridge.list([@bridge.value("X"), @bridge.value("Z")]),
            ) {
            let v_axis : @bridge.V = item_79683
            let v_carriage : @bridge.V = @bridge.checked_invoke(v_find, [
              @bridge.add(v_axis, @bridge.value(" carriage")),
            ])
            let v_bed : @bridge.V = @bridge.checked_invoke(v_find, [
              @bridge.add(v_axis, @bridge.value(" fixed bed")),
            ])
            let v_cage : @bridge.V = @bridge.checked_invoke(v_find, [
              @bridge.add(v_axis, @bridge.value(" cross-roller cage 1")),
            ])
            let v_rollers : @bridge.V = @bridge.checked_call(
              @bridge.get(v_cage, "children"),
              "find",
              [
                @bridge.value((v_child : @bridge.V) => {
                  @bridge.get(v_child, "isInstancedMesh")
                }),
              ],
            )
            let v_dir : @bridge.V = @bridge.value((v_i : @bridge.V) => {
              let v_matrix : @bridge.V = @bridge.construct(v__matrix4, [])
              @bridge.call(v_rollers, "getMatrixAt", [v_i, v_matrix]) |> ignore
              return @bridge.call(
                @bridge.construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(1),
                  @bridge.value(0),
                ]),
                "transformDirection",
                [v_matrix],
              )
            })
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.checked_invoke(v_find, [
                              @bridge.add(
                                v_axis,
                                @bridge.value(" magnet track"),
                              ),
                            ]),
                            "parent",
                          ),
                          v_bed,
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.checked_invoke(v_find, [
                                @bridge.add(
                                  v_axis,
                                  @bridge.value(" encoder scale"),
                                ),
                              ]),
                              "parent",
                            ),
                            v_bed,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.checked_invoke(v_find, [
                              @bridge.add(
                                v_axis,
                                @bridge.value(" encoder readhead"),
                              ),
                            ]),
                            "parent",
                          ),
                          v_carriage,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.checked_call(
                            @bridge.checked_invoke(v_dir, [@bridge.value(0)]),
                            "dot",
                            [@bridge.checked_invoke(v_dir, [@bridge.value(1)])],
                          ),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "IN-05 each guided axis needs a fixed motor track and scale, moving readhead and orthogonal rollers",
                  ),
                ]),
              )
            }
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.04),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_piston, "parent"), v_datum),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.add(
                            @bridge.get(@bridge.get(v_floor, "position"), "y"),
                            @bridge.value(0.425),
                          ),
                        ]),
                        @bridge.value(0.02),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.get(@bridge.get(v_datum, "position"), "y"),
                      ]),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.3)) *
                        @bridge.number(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.add(
                              @bridge.get(@bridge.get(v_floor, "position"), "y"),
                              @bridge.value(0.425),
                            ),
                          ]),
                        ),
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 the isolated platen must attenuate the illustrated floor pulse",
                ),
              ]),
            )
          }
          let v_sample_at : @bridge.V = @bridge.value(() => {
            @bridge.call(v_wafer, "getWorldPosition", [
              @bridge.construct(v__vector3, []),
            ])
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.15),
          ])
          |> ignore
          let v_along : @bridge.V = @bridge.checked_invoke(v_sample_at, [])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.21),
          ])
          |> ignore
          let v_end : @bridge.V = @bridge.checked_invoke(v_sample_at, [])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.27),
          ])
          |> ignore
          let v_indexed : @bridge.V = @bridge.checked_invoke(v_sample_at, [])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_end, "x")) -
                              @bridge.number(@bridge.get(v_along, "x")),
                            ),
                            @bridge.value(0.1),
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_call(
                                @bridge.global("Math"),
                                "abs",
                                [
                                  @bridge.value(
                                    @bridge.number(@bridge.get(v_end, "z")) -
                                    @bridge.number(@bridge.get(v_along, "z")),
                                  ),
                                ],
                              ),
                              @bridge.value(0.0001),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_indexed, "z")) -
                              @bridge.number(@bridge.get(v_end, "z")),
                            ),
                            @bridge.value(0.1),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(@bridge.get(v_indexed, "x")) -
                              @bridge.number(@bridge.get(v_end, "x")),
                            ),
                          ]),
                          @bridge.value(0.0001),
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
                              @bridge.get(
                                @bridge.get(
                                  @bridge.checked_invoke(v_find, [
                                    @bridge.value("X cross-roller cage 1"),
                                  ]),
                                  "position",
                                ),
                                "x",
                              ),
                            ) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(v_x_axis, "position"),
                                    "x",
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(0.0001),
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
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_find, [
                                  @bridge.value("Z cross-roller cage 1"),
                                ]),
                                "position",
                              ),
                              "x",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_z_axis, "position"),
                                  "x",
                                ),
                              ) /
                              @bridge.number(@bridge.value(2)),
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 wafer must raster along independent axes with half-travel roller cages",
                ),
              ]),
            )
          }
          let v_lift : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("focus lift platen"),
          ])
          let v_piezo : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("piezo stack"),
          ])
          let v_aperture : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF slit mask"),
          ])
          let v_lens : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF projection lens cell"),
          ])
          let v_reflected : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF specular return"),
          ])
          let v_incident : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF slit illumination"),
          ])
          let v_relay : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF return through receiver"),
          ])
          let v_reflector : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("AF visible paths"),
          ])
          let v_sensor : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("detector slit image"),
          ])
          let v_status : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("focus confirmed"),
          ])
          let v_beam : @bridge.V = @bridge.checked_invoke(v_find, [
            @bridge.value("focus beam"),
          ])
          let v_endpoint : @bridge.V = @bridge.value((
            v_part : @bridge.V,
            v_tip : @bridge.V,
          ) => {
            @bridge.call(v_part, "localToWorld", [
              @bridge.construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_tip) * @bridge.number(@bridge.value(0.5)),
                ),
                @bridge.value(0),
              ]),
            ])
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("assemble"),
            @bridge.value(0.23),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_lens, "position"), "y"),
                          @bridge.value(-@bridge.number(@bridge.value(0.15))),
                          ">=",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_aperture, "parent"),
                                "position",
                              ),
                              "y",
                            ),
                            @bridge.value(0.41),
                            "<=",
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_reflector, "visible"),
                  ),
                  () => @bridge.get(v_sensor, "visible"),
                ),
                () => @bridge.get(v_beam, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 slit and lens assemblies must separate with the illumination off",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.24),
          ])
          |> ignore
          let v_slit_hit : @bridge.V = @bridge.checked_invoke(v_endpoint, [
            v_incident,
            @bridge.value(1),
          ])
          let v_inward : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_slit_hit, "clone", []),
              "sub",
              [
                @bridge.checked_invoke(v_endpoint, [
                  v_incident,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ],
            ),
            "normalize",
            [],
          )
          let v_outward : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_endpoint, [v_reflected, @bridge.value(1)]),
              "sub",
              [
                @bridge.checked_invoke(v_endpoint, [
                  v_reflected,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ],
            ),
            "normalize",
            [],
          )
          let v_displaced : @bridge.V = @bridge.checked_invoke(v_sample_at, [])
          let v_ray_through : @bridge.V = @bridge.value((v_x : @bridge.V) => {
            let v_from : @bridge.V = @bridge.call(v_aperture, "localToWorld", [
              @bridge.construct(v__vector3, [
                v_x,
                @bridge.value(0),
                @bridge.value(0.08),
              ]),
            ])
            let v_direction : @bridge.V = @equipment_shapes.call(
              @bridge.call(
                @bridge.call(v_aperture, "localToWorld", [
                  @bridge.construct(v__vector3, [
                    v_x,
                    @bridge.value(0),
                    @bridge.value(-@bridge.number(@bridge.value(0.08))),
                  ]),
                ]),
                "sub",
                [v_from],
              ),
              "normalize",
              [],
            )
            return @bridge.get(
              @bridge.call(
                @bridge.construct(v__raycaster, [
                  v_from,
                  v_direction,
                  @bridge.value(0),
                  @bridge.value(0.16),
                ]),
                "intersectObject",
                [v_aperture],
              ),
              "length",
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.checked_invoke(v_ray_through, [
                                        @bridge.value(0),
                                      ]),
                                      () => {
                                        @bridge.value(
                                          !@bridge.truth(
                                            @bridge.checked_invoke(
                                              v_ray_through,
                                              [@bridge.value(0.06)],
                                            ),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.get(v_reflector, "visible"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.get(v_sensor, "visible"),
                                      ),
                                    )
                                  },
                                ),
                                () => @bridge.get(v_beam, "visible"),
                              ),
                              () => @bridge.get(v_status, "visible"),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(
                                    @bridge.get(v_sensor, "position"),
                                    "x",
                                  ),
                                  @bridge.value(
                                    -@bridge.number(@bridge.value(0.12)),
                                  ),
                                  ">=",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  @bridge.get(v_lift, "position"),
                                  "y",
                                ),
                                @bridge.value(0.1),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(@bridge.get(v_piezo, "scale"), "y"),
                              @bridge.value(2),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "abs",
                              [
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(v_slit_hit, "y"),
                                      ) -
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.checked_call(
                                            @bridge.checked_invoke(v_find, [
                                              @bridge.value("focus datum"),
                                            ]),
                                            "getWorldPosition",
                                            [
                                              @bridge.checked_construct(
                                                v__vector3,
                                                [],
                                              ),
                                            ],
                                          ),
                                          "y",
                                        ),
                                      ),
                                    ),
                                  ) -
                                  @bridge.number(@bridge.value(0.011)),
                                ),
                              ],
                            ),
                            @bridge.value(0.0001),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(v_slit_hit, "distanceTo", [
                            @bridge.checked_invoke(v_endpoint, [
                              v_reflected,
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                            ]),
                          ]),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.checked_call(v_inward, "setY", [
                            @bridge.value(
                              -@bridge.number(@bridge.get(v_inward, "y")),
                            ),
                          ]),
                          "distanceTo",
                          [v_outward],
                        ),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_invoke(v_endpoint, [
                          v_relay,
                          @bridge.value(1),
                        ]),
                        "distanceTo",
                        [
                          @bridge.checked_call(v_sensor, "getWorldPosition", [
                            @bridge.checked_construct(v__vector3, []),
                          ]),
                        ],
                      ),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 the physical slit and specular return must reveal the focus error before measurement",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.75),
          ])
          |> ignore
          let v_focused_wafer : @bridge.V = @bridge.checked_invoke(
            v_sample_at,
            [],
          )
          let v_target_point : @bridge.V = @bridge.checked_call(
            @bridge.checked_invoke(v_find, [@bridge.value("focus datum")]),
            "localToWorld",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_beam, "visible")),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_status, "visible")),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_sensor, "visible")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_call(
                                @bridge.global("Math"),
                                "abs",
                                [
                                  @bridge.get(
                                    @bridge.get(v_sensor, "position"),
                                    "x",
                                  ),
                                ],
                              ),
                              @bridge.value(0.001),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "abs",
                              [
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(v_focused_wafer, "x"),
                                  ) -
                                  @bridge.number(@bridge.get(v_displaced, "x")),
                                ),
                              ],
                            ),
                            @bridge.value(0.0001),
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
                              @bridge.number(@bridge.get(v_focused_wafer, "z")) -
                              @bridge.number(@bridge.get(v_displaced, "z")),
                            ),
                          ]),
                          @bridge.value(0.0001),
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
                                @bridge.number(@bridge.get(v_displaced, "y")) -
                                @bridge.number(
                                  @bridge.get(v_focused_wafer, "y"),
                                ),
                              ),
                            ) -
                            @bridge.number(@bridge.value(0.102)),
                          ),
                        ]),
                        @bridge.value(0.0001),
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
                            @bridge.checked_call(
                              @bridge.checked_invoke(v_endpoint, [
                                v_beam,
                                @bridge.value(1),
                              ]),
                              "distanceTo",
                              [v_target_point],
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.008)),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 correct the same wafer vertically and center the reflected slit before metrology",
                ),
              ]),
            )
          }
          let v_incident_dark : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Dark-field incident at wafer")],
          )
          let v_zero_order : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Zero-order ray to stop")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.3),
          ])
          |> ignore
          let v_inc : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_endpoint, [
                v_incident_dark,
                @bridge.value(1),
              ]),
              "sub",
              [
                @bridge.checked_invoke(v_endpoint, [
                  v_incident_dark,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ],
            ),
            "normalize",
            [],
          )
          let v_reflected_dark : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_endpoint, [
                v_zero_order,
                @bridge.value(1),
              ]),
              "sub",
              [
                @bridge.checked_invoke(v_endpoint, [
                  v_zero_order,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ],
            ),
            "normalize",
            [],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @equipment_shapes.checked_call(v_inc, "reflect", [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(1),
                              @bridge.value(0),
                            ]),
                          ]),
                          "distanceTo",
                          [v_reflected_dark],
                        ),
                        @bridge.value(0.00001),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(
                            @bridge.checked_invoke(v_endpoint, [
                              v_incident_dark,
                              @bridge.value(1),
                            ]),
                            "distanceTo",
                            [
                              @bridge.checked_invoke(v_endpoint, [
                                v_zero_order,
                                @bridge.value(-@bridge.number(@bridge.value(1))),
                              ]),
                            ],
                          ),
                          @bridge.value(0.00001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.checked_call(v_root, "getObjectByName", [
                            @bridge.value("Negative order transmitted"),
                          ]),
                          "visible",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.checked_call(v_root, "getObjectByName", [
                      @bridge.value("Positive order transmitted"),
                    ]),
                    "visible",
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 zero-order and transmitted first order must follow the common objective and selector",
                ),
              ]),
            )
          }
          let v_raster : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Inspection raster wafer")],
          )
          let v_stage : @bridge.V = @bridge.get(v_raster, "parent")
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.71),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_raster, "parent"), "name"),
                  @bridge.value("Metrology transfer fork"),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 transfer must carry the same metrology wafer",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.95),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_raster, "parent"), v_stage),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 transfer must seat the same wafer before withdrawing",
                ),
              ]),
            )
          }
          let v_specimen : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Prealigner wafer with cut notch")],
          )
          let v_reader : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Transmissive edge reader")],
          )
          let v_pixels : @bridge.V = @equipment_shapes.checked_call(
            v_reader,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("Prealigner receiving pixel")],
          )
          let v_verified : @bridge.V = @bridge.checked_call(
            v_reader,
            "getObjectByName",
            [@bridge.value("Prealigner notch verified")],
          )
          let v_hit : @bridge.V = @bridge.value((
            v_x : @bridge.V,
            v_z : @bridge.V,
          ) => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(v__raycaster, [
                      @bridge.call(v_reader, "localToWorld", [
                        @bridge.construct(v__vector3, [
                          v_x,
                          @bridge.value(0.8),
                          v_z,
                        ]),
                      ]),
                      @bridge.construct(v__vector3, [
                        @bridge.value(0),
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                        @bridge.value(0),
                      ]),
                    ]),
                    "intersectObject",
                    [v_specimen],
                  ),
                  "length",
                ),
                @bridge.value(0),
                ">",
              ),
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(0.18),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_before_center : @bridge.V = @bridge.checked_call(
            v_specimen,
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          v_axis.val = @bridge.checked_call(
            @bridge.get(v_reader, "parent"),
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_before_center, "x")) -
                        @bridge.number(@bridge.get(v_axis.val, "x")),
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_before_center, "z")) -
                        @bridge.number(@bridge.get(v_axis.val, "z")),
                      ),
                    ]),
                    @bridge.value(0.1),
                    "<",
                  ),
                ),
                () => @bridge.get(v_verified, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 prealigner must scan before applying the offset",
                ),
              ]),
            )
          }
          for
            item_86385 in @bridge.entries(
              @bridge.list([
                @bridge.value(0.18),
                @bridge.value(0.33),
                @bridge.value(0.44),
                @bridge.value(0.56),
                @bridge.value(0.96),
              ]),
            ) {
            let v_p : @bridge.V = item_86385
            @bridge.checked_invoke(v_animate, [
              @bridge.value(4),
              @bridge.value("run"),
              v_p,
            ])
            |> ignore
            @bridge.checked_call(v_root, "updateMatrixWorld", [
              @bridge.value(true),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.checked_call(v_pixels, "some", [
                  @bridge.value((v_pixel : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_pixel, "visible"),
                        @bridge.invoke(v_hit, [
                          @bridge.get(@bridge.get(v_pixel, "position"), "x"),
                          @bridge.get(@bridge.get(v_pixel, "position"), "z"),
                        ]),
                      ),
                    )
                  }),
                ]),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "IN-05 through-beam reading must agree with the actual wafer outline",
                  ),
                ]),
              )
            }
          }
          let v_centered : @bridge.V = @bridge.checked_call(
            v_specimen,
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_verified, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(
                            @bridge.global("Math"),
                            "hypot",
                            [
                              @bridge.value(
                                @bridge.number(@bridge.get(v_centered, "x")) -
                                @bridge.number(@bridge.get(v_axis.val, "x")),
                              ),
                              @bridge.value(
                                @bridge.number(@bridge.get(v_centered, "z")) -
                                @bridge.number(@bridge.get(v_axis.val, "z")),
                              ),
                            ],
                          ),
                          @bridge.value(0.002),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_invoke(v_hit, [
                      @bridge.value(0),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.557)) -
                        @bridge.number(
                          @bridge.get(@bridge.get(v_reader, "position"), "z"),
                        ),
                      ),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_hit, [
                        @bridge.value(0.085),
                        @bridge.value(
                          @bridge.number(@bridge.value(0.557)) -
                          @bridge.number(
                            @bridge.get(@bridge.get(v_reader, "position"), "z"),
                          ),
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "IN-05 must bring the notch to the reader and correct both slide axes",
                ),
              ]),
            )
          }
          let v_stop : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Dark-field pupil stop")],
          )
          let v_negative : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Negative order transmitted")],
          )
          let v_positive : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Positive order transmitted")],
          )
          let v_camera : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Dark-field camera exposure")],
          )
          for
            item_87362 in @bridge.entries(
              @bridge.list([
                @bridge.list([
                  @bridge.value(0.28),
                  @bridge.list([@bridge.value(true), @bridge.value(false)]),
                ]),
                @bridge.list([
                  @bridge.value(0.51),
                  @bridge.list([@bridge.value(false), @bridge.value(false)]),
                ]),
                @bridge.list([
                  @bridge.value(0.79),
                  @bridge.list([@bridge.value(false), @bridge.value(true)]),
                ]),
              ]),
            ) {
            let group_87373 : @bridge.V = item_87362
            let v_phase : @bridge.V = @bridge.get(group_87373, "0")
            let v_expected : @bridge.V = @bridge.get(group_87373, "1")
            @bridge.checked_invoke(v_animate, [
              @bridge.value(2),
              @bridge.value("run"),
              v_phase,
            ])
            |> ignore
            @bridge.checked_call(v_root, "updateMatrixWorld", [
              @bridge.value(true),
            ])
            |> ignore
            let v_center : @bridge.V = @bridge.checked_call(
              v_stop,
              "getWorldPosition",
              [@bridge.checked_construct(v__vector3, [])],
            )
            let v_passes : @bridge.V = @bridge.value((v_x : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.call(
                      @bridge.construct(v__raycaster, [
                        @bridge.construct(v__vector3, [
                          @bridge.add(@bridge.get(v_center, "x"), v_x),
                          @bridge.add(
                            @bridge.get(v_center, "y"),
                            @bridge.value(0.7),
                          ),
                          @bridge.get(v_center, "z"),
                        ]),
                        @bridge.construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(-@bridge.number(@bridge.value(1))),
                          @bridge.value(0),
                        ]),
                      ]),
                      "intersectObject",
                      [v_stop],
                    ),
                    "length",
                  ),
                ),
              )
            })
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.checked_invoke(v_passes, [@bridge.value(0)]),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.checked_invoke(v_passes, [
                                  @bridge.value(
                                    -@bridge.number(@bridge.value(0.259)),
                                  ),
                                ]),
                                @bridge.get(
                                  v_expected,
                                  @bridge.text(@bridge.value(0)),
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.checked_invoke(v_passes, [
                                @bridge.value(0.259),
                              ]),
                              @bridge.get(
                                v_expected,
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_negative, "visible"),
                            @bridge.get(
                              v_expected,
                              @bridge.text(@bridge.value(0)),
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_positive, "visible"),
                          @bridge.get(
                            v_expected,
                            @bridge.text(@bridge.value(1)),
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_camera, "visible"),
                        @bridge.checked_call(v_expected, "some", [
                          @bridge.global("Boolean"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "IN-05 aperture geometry must govern the selected order and shared camera",
                  ),
                ]),
              )
            }
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
          ) {
          let v_shoe : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_parallel : @bridge.V = @bridge.checked_call(
            v_assemblies,
            "findIndex",
            [
              @bridge.value((v_assembly : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_assembly, "name"),
                    @bridge.value("M4871 基础八工位压接"),
                  ),
                )
              }),
            ],
          )
          @bridge.checked_invoke(v_animate, [
            v_parallel,
            @bridge.value("run"),
            @bridge.value(0.68),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_socket_contacts : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("M4871 fixed socket contact")],
          )
          let v_pressure_shoes : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("M4871 pressure shoe")],
          )
          let v_parallel_devices : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("M4871 seated DUT")],
          )
          let v_perforated : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("M4871 carrier with eight open socket bores")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.checked_call(
                  @bridge.list([
                    v_socket_contacts, v_pressure_shoes, v_parallel_devices,
                  ]),
                  "some",
                  [
                    @bridge.value((v_objects : @bridge.V) => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_objects, "length"),
                          @bridge.value(8),
                        ),
                      )
                    }),
                  ],
                ),
                () => {
                  @bridge.checked_call(v_parallel_devices, "some", [
                    @bridge.value((v_device : @bridge.V, v_index : @bridge.V) => {
                      let v_bottom : @bridge.V = @bridge.call(
                        v_device,
                        "localToWorld",
                        [
                          @bridge.construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(-@bridge.number(@bridge.value(0.5))),
                            @bridge.value(0),
                          ]),
                        ],
                      )
                      let v_top : @bridge.V = @bridge.call(
                        v_device,
                        "localToWorld",
                        [
                          @bridge.construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(0.5),
                            @bridge.value(0),
                          ]),
                        ],
                      )
                      let v_socket : @bridge.V = @bridge.call(
                        @bridge.get(v_socket_contacts, @bridge.text(v_index)),
                        "localToWorld",
                        [
                          @bridge.construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(0.5),
                            @bridge.value(0),
                          ]),
                        ],
                      )
                      let v_shoe : @bridge.V = @bridge.call(
                        @bridge.get(v_pressure_shoes, @bridge.text(v_index)),
                        "localToWorld",
                        [
                          @bridge.construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(-@bridge.number(@bridge.value(0.5))),
                            @bridge.value(0),
                          ]),
                        ],
                      )
                      return @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.call(v_bottom, "distanceTo", [v_socket]),
                              @bridge.value(0.000001),
                              ">",
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.call(v_top, "distanceTo", [v_shoe]),
                                @bridge.value(0.000001),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.get(
                            @bridge.call(
                              @bridge.construct(v__raycaster, [
                                v_top,
                                @bridge.construct(v__vector3, [
                                  @bridge.value(0),
                                  @bridge.value(
                                    -@bridge.number(@bridge.value(1)),
                                  ),
                                  @bridge.value(0),
                                ]),
                              ]),
                              "intersectObject",
                              [v_perforated],
                            ),
                            "length",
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
                  "FT-12 all eight DUTs must touch socket and shoe through their own open bores",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            v_parallel,
            @bridge.value("run"),
            @bridge.value(0.96),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.checked_call(
                          @bridge.get(
                            v_parallel_devices,
                            @bridge.text(@bridge.value(0)),
                          ),
                          "localToWorld",
                          [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(-@bridge.number(@bridge.value(0.5))),
                              @bridge.value(0),
                            ]),
                          ],
                        ),
                        "y",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.checked_call(
                          @bridge.get(
                            v_socket_contacts,
                            @bridge.text(@bridge.value(0)),
                          ),
                          "localToWorld",
                          [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(0.5),
                              @bridge.value(0),
                            ]),
                          ],
                        ),
                        "y",
                      ),
                    ),
                  ),
                  @bridge.value(0.25),
                  "<",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the parallel carrier must release all devices after retracting the common head",
                ),
              ]),
            )
          }
          let v_precision : @bridge.V = @bridge.checked_call(
            v_assemblies,
            "findIndex",
            [
              @bridge.value((v_assembly : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_assembly, "name"),
                    @bridge.value("AT93000 测试头对接"),
                  ),
                )
              }),
            ],
          )
          let v_enclosure : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("AT93000 dimensioned cage enclosure")],
          )
          let v_lower_datum : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("AT93000 lower docking datum")],
          )
          let v_cage_datum : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("AT93000 cage bottom datum")],
          )
          let v_loadboard : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("AT93000 loadboard bottom datum")],
          )
          let v_pogo : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("E8028-PSD populated pogo segment")],
          )
          let v_board : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("AT93000 removable DUT loadboard")],
          )
          @bridge.checked_invoke(v_animate, [
            v_precision,
            @bridge.value("run"),
            @bridge.value(0.39),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_bounds : @bridge.V = @bridge.value((v_node : @bridge.V) => {
            @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
              v_node,
            ])
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_bounds, [v_enclosure]),
                          "getSize",
                          [@bridge.checked_construct(v__vector3, [])],
                        ),
                        "distanceTo",
                        [
                          @bridge.checked_construct(v__vector3, [
                            @bridge.value(2.08),
                            @bridge.value(0.64),
                            @bridge.value(1.52),
                          ]),
                        ],
                      ),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.checked_invoke(v_bounds, [
                                    v_cage_datum,
                                  ]),
                                  "min",
                                ),
                                "y",
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.checked_invoke(v_bounds, [
                                    v_lower_datum,
                                  ]),
                                  "max",
                                ),
                                "y",
                              ),
                            ),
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
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.checked_invoke(v_bounds, [v_loadboard]),
                              "min",
                            ),
                            "y",
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.checked_invoke(v_bounds, [v_enclosure]),
                              "max",
                            ),
                            "y",
                          ),
                        ),
                      ),
                      @bridge.value(0.6),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the dimensioned AT93000 cage must dock on its own before the loadboard seats",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            v_precision,
            @bridge.value("run"),
            @bridge.value(0.95),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.checked_invoke(v_bounds, [v_loadboard]),
                              "min",
                            ),
                            "y",
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.checked_invoke(v_bounds, [v_enclosure]),
                              "max",
                            ),
                            "y",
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
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_bounds, [v_pogo]),
                                "max",
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_bounds, [v_board]),
                                "min",
                              ),
                              "y",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 final loadboard must seat against the cage and touch the populated pogo segment",
                ),
              ]),
            )
          }
          let v_heat_cover : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Sealed coolant cover")],
          )
          v_shoe.val = @bridge.checked_call(v_root, "getObjectByName", [
            @bridge.value("Thermal contact shoe"),
          ])
          let v_heater : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Ceramic heater and RTD")],
          )
          let v_floor : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Perforated cold block floor")],
          )
          let v_streams : @bridge.V = @bridge.checked_call(
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
            "map",
            [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.call(v_root, "getObjectByName", [
                  @bridge.add(
                    @bridge.add(@bridge.value("Counterflow tracer "), v_id),
                    @bridge.value(" 0"),
                  ),
                ])
              }),
            ],
          )
          let v_apertures : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.147))),
              @bridge.value(-@bridge.number(@bridge.value(0.112))),
            ]),
            @bridge.list([
              @bridge.value(0.106),
              @bridge.value(-@bridge.number(@bridge.value(0.112))),
            ]),
            @bridge.list([
              @bridge.value(0.147),
              @bridge.value(-@bridge.number(@bridge.value(0.08))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.106))),
              @bridge.value(-@bridge.number(@bridge.value(0.08))),
            ]),
          ])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("assemble"),
            @bridge.value(0),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_heat_cover, "position"), "y"),
                        @bridge.value(0.25),
                        "<",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_shoe.val, "position"), "y"),
                          @bridge.get(@bridge.get(v_heater, "position"), "y"),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_heater, "position"), "y"),
                        @bridge.value(0),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(v_streams, "some", [
                    @bridge.value((v_stream : @bridge.V) => {
                      @bridge.get(v_stream, "visible")
                    }),
                  ])
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 must separate the dry cover, heater and shoe during assembly",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.36),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          for item_91972 in @bridge.entries(v_apertures) {
            let group_91983 : @bridge.V = item_91972
            let v_x : @bridge.V = @bridge.get(group_91983, "0")
            let v_z : @bridge.V = @bridge.get(group_91983, "1")
            let v_at : @bridge.V = @bridge.checked_call(
              @bridge.get(v_floor, "parent"),
              "localToWorld",
              [
                @bridge.checked_construct(v__vector3, [
                  v_x,
                  @bridge.value(0.045),
                  v_z,
                ]),
              ],
            )
            if @bridge.truth(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_construct(v__raycaster, [
                      v_at,
                      @bridge.checked_construct(v__vector3, [
                        @bridge.value(0),
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                        @bridge.value(0),
                      ]),
                      @bridge.value(0),
                      @bridge.value(0.035),
                    ]),
                    "intersectObject",
                    [v_floor],
                  ),
                  "length",
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "FT-12 each cold-block feed must pass through a real bore",
                  ),
                ]),
              )
            }
          }
          let v_in_flow : @bridge.V = @bridge.checked_call(v_streams, "map", [
            @bridge.value((v_stream : @bridge.V) => {
              @bridge.call(@bridge.get(v_stream, "position"), "clone", [])
            }),
          ])
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.385),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.checked_call(v_streams, "some", [
                      @bridge.value((v_stream : @bridge.V) => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_stream, "visible")),
                        )
                      }),
                    ]),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                v_streams,
                                @bridge.text(@bridge.value(0)),
                              ),
                              "position",
                            ),
                            "x",
                          ),
                          @bridge.get(
                            @bridge.get(
                              v_in_flow,
                              @bridge.text(@bridge.value(0)),
                            ),
                            "x",
                          ),
                          "<=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              v_streams,
                              @bridge.text(@bridge.value(1)),
                            ),
                            "position",
                          ),
                          "x",
                        ),
                        @bridge.get(
                          @bridge.get(v_in_flow, @bridge.text(@bridge.value(1))),
                          "x",
                        ),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.checked_call(v_streams, "some", [
                    @bridge.value((v_stream : @bridge.V, v_i : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_stream, "position"),
                                  "z",
                                ),
                              ) -
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_in_flow, @bridge.text(v_i)),
                                  "z",
                                ),
                              ),
                            ),
                          ]),
                          @bridge.value(0.0001),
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
                  "FT-12 coolant must counterflow in separate alternating channels",
                ),
              ]),
            )
          }
          let v_chip_top : @bridge.V = @bridge.add(
            @bridge.get(
              @bridge.checked_call(
                @bridge.checked_call(v_root, "getObjectByName", [
                  @bridge.value("Tracked BGA 1"),
                ]),
                "getWorldPosition",
                [@bridge.checked_construct(v__vector3, [])],
              ),
              "y",
            ),
            @bridge.value(0.028),
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(
                                v_shoe.val,
                                "getWorldPosition",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.065)),
                        ),
                      ) -
                      @bridge.number(v_chip_top),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the thermal shoe must touch the same package the socket compresses",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.9),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(v_streams, "some", [
                @bridge.value((v_stream : @bridge.V) => {
                  @bridge.get(v_stream, "visible")
                }),
              ]),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 must clear the contact demonstration when open",
                ),
              ]),
            )
          }
          let v_first : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tracked BGA 1")],
          )
          let v_second : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tracked BGA 2")],
          )
          let v_pin : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("BGA upper plungers")],
          )
          let v_spring : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("BGA witness spring")],
          )
          let v_tested : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("温控插座")],
          )
          let v_accepted : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("合格盘")],
          )
          let v_review : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("复核盘")],
          )
          let v_card : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 service cassette")],
          )
          let v_guide : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 telescopic service guides")],
          )
          let v_lock : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 cassette retaining lever")],
          )
          let v_cold_lid : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 cassette cold plate lid")],
          )
          let v_fixed_valve : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 rack supply poppet")],
          )
          let v_card_valve : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 card supply poppet")],
          )
          let v_pusher_tip : @bridge.V = @bridge.value((v_name : @bridge.V) => {
            @bridge.call(
              @bridge.call(v_root, "getObjectByName", [
                @bridge.add(
                  @bridge.add(@bridge.value("FT-12 "), v_name),
                  @bridge.value(" supply pusher"),
                ),
              ]),
              "localToWorld",
              [
                @bridge.construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(0),
                ]),
              ],
            )
          })
          let v_rack_coolant : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [
              @bridge.value("name"),
              @bridge.value("FT-12 instrument coolant tracer"),
            ],
          )
          let v_pulse : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FT-12 BGA test pulse")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("assemble"),
            @bridge.value(0.12),
          ])
          |> ignore
          let v_rack_port : @bridge.V = @bridge.checked_call(
            @bridge.get(v_fixed_valve, "parent"),
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(@bridge.get(v_card, "position"), "z"),
                              @bridge.value(0.59),
                              "<",
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  @bridge.get(v_cold_lid, "position"),
                                  "y",
                                ),
                                @bridge.value(0.11),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_call(
                                @bridge.global("Math"),
                                "abs",
                                [
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.add(
                                        @bridge.get(
                                          @bridge.get(v_guide, "position"),
                                          "z",
                                        ),
                                        @bridge.value(0.46),
                                      ),
                                    ) -
                                    @bridge.number(
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.add(
                                            @bridge.get(
                                              @bridge.get(v_card, "position"),
                                              "z",
                                            ),
                                            @bridge.value(0.46),
                                          ),
                                        ) /
                                        @bridge.number(@bridge.value(2)),
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                              @bridge.value(0.0001),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_fixed_valve, "position"),
                              "y",
                            ),
                            @bridge.value(0.011),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_card_valve, "position"),
                            "y",
                          ),
                          @bridge.value(0.011),
                        ),
                      )
                    },
                  ),
                  () => @bridge.get(v_pulse, "visible"),
                ),
                () => {
                  @bridge.checked_call(v_rack_coolant, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.get(v_dot, "visible")
                    }),
                  ])
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the withdrawn cassette must expose its cold plate while both valves stay shut",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.28),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_lock, "rotation"), "x"),
                            @bridge.value(-@bridge.number(@bridge.value(0.82))),
                            ">=",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                @bridge.get(v_card_valve, "position"),
                                "y",
                              ),
                              @bridge.value(0.011),
                              "<=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_card_valve, "position"),
                              "y",
                            ),
                            @bridge.value(0.055),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(
                            @bridge.checked_invoke(v_pusher_tip, [
                              @bridge.value("rack"),
                            ]),
                            "distanceTo",
                            [
                              @bridge.checked_invoke(v_pusher_tip, [
                                @bridge.value("card"),
                              ]),
                            ],
                          ),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => @bridge.get(v_pulse, "visible"),
                ),
                () => {
                  @bridge.checked_call(v_rack_coolant, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.get(v_dot, "visible")
                    }),
                  ])
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 quick-disconnect poppets may begin to move before locking but must not show operating flow",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.42),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.compare(
                                @bridge.checked_call(
                                  @bridge.global("Math"),
                                  "abs",
                                  [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_fixed_valve, "position"),
                                          "y",
                                        ),
                                      ) -
                                      @bridge.number(@bridge.value(0.055)),
                                    ),
                                  ],
                                ),
                                @bridge.value(0.0001),
                                ">",
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.checked_call(
                                    @bridge.global("Math"),
                                    "abs",
                                    [
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.get(
                                            @bridge.get(
                                              v_card_valve, "position",
                                            ),
                                            "y",
                                          ),
                                        ) -
                                        @bridge.number(@bridge.value(0.055)),
                                      ),
                                    ],
                                  ),
                                  @bridge.value(0.0001),
                                  ">",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.checked_call(
                                  @bridge.checked_call(
                                    @bridge.get(v_card_valve, "parent"),
                                    "getWorldPosition",
                                    [@bridge.checked_construct(v__vector3, [])],
                                  ),
                                  "distanceTo",
                                  [v_rack_port],
                                ),
                                @bridge.value(0.0001),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_call(
                                @bridge.checked_call(
                                  @bridge.get(v_fixed_valve, "parent"),
                                  "getWorldPosition",
                                  [@bridge.checked_construct(v__vector3, [])],
                                ),
                                "distanceTo",
                                [v_rack_port],
                              ),
                              @bridge.value(0.0001),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(@bridge.get(v_lock, "rotation"), "x"),
                            @bridge.value(0),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_rack_coolant, "length")),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(v_rack_coolant, "some", [
                      @bridge.value((v_dot : @bridge.V) => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_dot, "visible")),
                        )
                      }),
                    ])
                  },
                ),
                () => @bridge.get(v_pulse, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 both couplings must seat before the selected card starts to cool",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.663),
          ])
          |> ignore
          let v_pad : @bridge.V = @bridge.checked_call(
            v_first,
            "localToWorld",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0.063),
                @bridge.value(-@bridge.number(@bridge.value(0.054))),
                @bridge.value(0.063),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_pulse, "visible"))),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_pin, "position"), "y"),
                        @bridge.value(-@bridge.number(@bridge.value(0.035))),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(v_pulse, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "distanceTo",
                        [v_pad],
                      ),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the test signal must end on the actual compressed BGA ball",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.73),
          ])
          |> ignore
          let v_earlier_return : @bridge.V = @bridge.checked_call(
            @bridge.get(v_pulse, "position"),
            "clone",
            [],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.755),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_pulse, "visible"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_pulse, "position"), "x"),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_earlier_return, "x")) -
                        @bridge.number(@bridge.value(0.1)),
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 response must follow the same channel back to the instrument",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.94),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.checked_call(v_rack_coolant, "some", [
                        @bridge.value((v_dot : @bridge.V) => {
                          @bridge.get(v_dot, "visible")
                        }),
                      ]),
                      () => @bridge.get(v_pulse, "visible"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_pin, "position"), "y"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_card_valve, "position"), "y"),
                        @bridge.value(0.011),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_fixed_valve, "position"), "y"),
                      @bridge.value(0.011),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 disconnect must shut off both sides after the signal and fluid end",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.305),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_first, "position"), "x"),
                          @bridge.get(@bridge.get(v_tested, "position"), "x"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(@bridge.get(v_first, "position"), "z"),
                            @bridge.get(@bridge.get(v_tested, "position"), "z"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_pin, "position"), "y"),
                          @bridge.value(-@bridge.number(@bridge.value(0.035))),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_spring, "scale"), "y"),
                        @bridge.value(1),
                        ">=",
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
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(
                                      @bridge.get(v_first, "position"),
                                      "y",
                                    ),
                                  ) -
                                  @bridge.number(@bridge.value(0.054)),
                                ),
                              ) -
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_tested, "position"),
                                  "y",
                                ),
                              ),
                            ),
                          ) -
                          @bridge.number(
                            @bridge.add(
                              @bridge.value(0.239),
                              @bridge.get(@bridge.get(v_pin, "position"), "y"),
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 BGA solder balls must meet the compressed plungers during the transfer cycle",
                ),
              ]),
            )
          }
          let v_measured : @bridge.V = @bridge.checked_call(
            v_first,
            "getObjectByName",
            [@bridge.value("FT-12 package test result 1")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_pulse, "visible"))),
                  () => @bridge.get(v_measured, "visible"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_first, "userData"),
                        "testResult",
                      ),
                      @bridge.null_value,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 must receive the simulated response before assigning a result",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.322),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_measured, "visible")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_first, "userData"),
                        "testResult",
                      ),
                      @bridge.value("pass"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the packaged sample must carry the returned result",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.385),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_pin, "position"), "y"),
                      @bridge.value(0),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_spring, "scale"), "y"),
                        @bridge.value(1),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_first, "position"), "x"),
                      @bridge.get(@bridge.get(v_tested, "position"), "x"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("FT-12 spring pins must release before pickup"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.99),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_first, "position"), "x"),
                        @bridge.get(@bridge.get(v_accepted, "position"), "x"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_first, "position"), "z"),
                          @bridge.get(@bridge.get(v_accepted, "position"), "z"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_second, "position"), "x"),
                        @bridge.get(@bridge.get(v_review, "position"), "x"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_second, "position"), "z"),
                      @bridge.get(@bridge.get(v_review, "position"), "z"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 must sort the two tracked samples into different trays",
                ),
              ]),
            )
          }
          let v_response : @bridge.V = @bridge.get(
            @bridge.get(v_first, "userData"),
            "simulatedReturn",
          )
          @bridge.put(
            @bridge.get(v_first, "userData"),
            "simulatedReturn",
            @bridge.value(0.18),
          )
          |> ignore
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.49),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_first, "position"), "x"),
                    @bridge.get(@bridge.get(v_review, "position"), "x"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_first, "userData"),
                        "testResult",
                      ),
                      @bridge.value("review"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 changing the measured return must change the same package destination",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.99),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_second, "position"), "x"),
                    @bridge.get(@bridge.get(v_review, "position"), "x"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_second, "position"),
                                  "z",
                                ),
                              ) -
                              @bridge.number(
                                @bridge.get(
                                  @bridge.get(v_first, "position"),
                                  "z",
                                ),
                              ),
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.22)),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 two matching results must allocate separate pockets in the same tray",
                ),
              ]),
            )
          }
          @bridge.put(
            @bridge.get(v_first, "userData"),
            "simulatedReturn",
            v_response,
          )
          |> ignore
          let v_infeed : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Input tray singulator")],
          )
          let v_tray : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("上料盘")],
          )
          let v_elevator : @bridge.V = @bridge.checked_call(
            v_infeed,
            "getObjectByName",
            [@bridge.value("Input tray elevator")],
          )
          let v_stack : @bridge.V = @bridge.checked_call(
            v_infeed,
            "getObjectByName",
            [@bridge.value("Retained device trays")],
          )
          let v_upper : @bridge.V = @bridge.checked_call(
            v_stack,
            "getObjectByName",
            [@bridge.value("Upper JEDEC tray")],
          )
          let v_fingers : @bridge.V = @equipment_shapes.checked_call(
            v_infeed,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("Tray singulator finger")],
          )
          let v_support_height : @bridge.V = @bridge.value(() => {
            @bridge.add(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_fingers, @bridge.text(@bridge.value(0))),
                  "position",
                ),
                "y",
              ),
              @bridge.value(0.023),
            )
          })
          let v_close : @bridge.V = @bridge.value((
            v_a : @bridge.V,
            v_b : @bridge.V,
          ) => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(@bridge.number(v_a) - @bridge.number(v_b)),
                ]),
                @bridge.value(0.00001),
                "<",
              ),
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.28),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_infeed, "visible")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.get(@bridge.get(v_elevator, "position"), "y"),
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(@bridge.get(v_tray, "position"), "y"),
                            ) -
                            @bridge.number(@bridge.value(0.055)),
                          ),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.get(v_tray, "position"), "y"),
                          ) -
                          @bridge.number(@bridge.value(0.055)),
                        ),
                        @bridge.checked_invoke(v_support_height, []),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 lift must take the load before finger withdrawal",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.42),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.checked_call(v_fingers, "some", [
                  @bridge.value((v_finger : @bridge.V) => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.get(@bridge.get(v_finger, "position"), "x"),
                        ]),
                        @bridge.value(0.67),
                        "<",
                      ),
                    )
                  }),
                ]),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              @bridge.get(@bridge.get(v_upper, "position"), "y"),
                              @bridge.get(@bridge.get(v_stack, "position"), "y"),
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(@bridge.get(v_tray, "position"), "y"),
                          ),
                        ),
                        @bridge.value(0.154),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the stack must index together with fingers clear",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.7),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.checked_call(v_fingers, "some", [
                    @bridge.value((v_finger : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.get(@bridge.get(v_finger, "position"), "x"),
                          ]),
                          @bridge.value(0.52),
                          ">",
                        ),
                      )
                    }),
                  ]),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.value(
                            @bridge.number(
                              @bridge.add(
                                @bridge.get(
                                  @bridge.get(v_upper, "position"),
                                  "y",
                                ),
                                @bridge.get(
                                  @bridge.get(v_stack, "position"),
                                  "y",
                                ),
                              ),
                            ) -
                            @bridge.number(@bridge.value(0.055)),
                          ),
                          @bridge.checked_invoke(v_support_height, []),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.get(v_tray, "position"), "y"),
                          ) -
                          @bridge.number(@bridge.value(0.055)),
                        ),
                        @bridge.get(@bridge.get(v_elevator, "position"), "y"),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 fingers must retain the upper stack before the bottom tray descends",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.95),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.get(@bridge.get(v_tray, "position"), "y"),
                            @bridge.value(0.96),
                          ]),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_tray, "position"), "z"),
                            @bridge.value(0.75),
                            "<=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.get(@bridge.get(v_first, "position"), "z"),
                            @bridge.get(@bridge.get(v_tray, "position"), "z"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.get(@bridge.get(v_second, "position"), "z"),
                          @bridge.add(
                            @bridge.get(@bridge.get(v_tray, "position"), "z"),
                            @bridge.value(0.22),
                          ),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_elevator, "position"), "y"),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.get(v_tray, "position"), "y"),
                        ) -
                        @bridge.number(@bridge.value(0.055)),
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the tracked tray and packages must travel together over the roller bed",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_infeed, "visible"), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_close, [
                      @bridge.get(@bridge.get(v_tray, "position"), "z"),
                      @bridge.value(0.96),
                    ]),
                  ),
                )
              }),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "FT-12 the infeed must hand off at the existing pickup datum",
                ),
              ]),
            )
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("LI-03"))),
          ) {
          let v_position : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_droplet : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tracked target tin droplet")],
          )
          let v_prepulse : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tin shaping pre-pulse")],
          )
          let v_main : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tin exciting main pulse")],
          )
          let v_plasma : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV plasma at primary focus")],
          )
          let v_mirror : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV ellipsoidal collector")],
          )
          let v_rays : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Collector rays to intermediate focus")],
          )
          let v_port : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV intermediate focus port")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.33),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_droplet, "visible")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_prepulse, "visible")),
                        )
                      },
                    ),
                    () => @bridge.get(v_plasma, "visible"),
                  ),
                  () => @bridge.get(v_rays, "visible"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_droplet, "scale"), "x"),
                      @bridge.get(@bridge.get(v_droplet, "scale"), "y"),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 pre-pulse must reshape the droplet before any EUV is emitted",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.595),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_impact : @bridge.V = @bridge.checked_call(
            v_plasma,
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          let v_bore : @bridge.V = @bridge.checked_construct(v__raycaster, [
            @bridge.checked_call(
              @bridge.checked_call(v_impact, "clone", []),
              "add",
              [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(0),
                  @bridge.value(0),
                ]),
              ],
            ),
            @bridge.checked_construct(v__vector3, [
              @bridge.value(1),
              @bridge.value(0),
              @bridge.value(0),
            ]),
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_main, "visible")),
                      ),
                      () => @bridge.get(v_droplet, "visible"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_plasma, "visible")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_rays, "visible")),
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.checked_call(v_bore, "intersectObject", [v_mirror]),
                    "length",
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 main pulse must pass through the collector bore and emit at the primary focus",
                ),
              ]),
            )
          }
          let v_focus : @bridge.V = @bridge.checked_call(
            v_port,
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          for
            item_101850 in @bridge.entries(
              @bridge.checked_call(
                @bridge.checked_call(@bridge.get(v_rays, "children"), "slice", [
                  @bridge.value(1),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                "filter",
                [
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.value(
                          @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                        ),
                        @bridge.value(0),
                      ),
                    )
                  }),
                ],
              ),
            ) {
            let v_segment : @bridge.V = item_101850
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.checked_call(v_segment, "localToWorld", [
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(0.5),
                          @bridge.value(0),
                        ]),
                      ]),
                      "distanceTo",
                      [v_focus],
                    ),
                    @bridge.value(0.0001),
                    ">",
                  ),
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "LI-03 every reflected ray must reach the intermediate focus",
                  ),
                ]),
              )
            }
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.996),
          ])
          |> ignore
          let v_catcher : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tin droplet catcher")],
          )
          let v_bypass : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Unstruck tin droplet")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_bypass, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_bypass, "position"), "x"),
                          @bridge.get(@bridge.get(v_catcher, "position"), "x"),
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
                                @bridge.get(v_bypass, "position"),
                                "y",
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_catcher, "position"),
                                "y",
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(0.05),
                        ">",
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_rays, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 unstruck droplet must reach the catcher without EUV emission",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0),
          ])
          |> ignore
          let v_reticle : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Reflective reticle stage")],
          )
          let v_stage : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Projection wafer stage")],
          )
          let v_blank : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Scanner six-inch reflective mask blank")],
          )
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_blank_size : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_construct(v__box3, []),
                "setFromObject",
                [v_blank],
              ),
              "getSize",
              [@bridge.checked_construct(v__vector3, [])],
            ),
            "multiplyScalar",
            [
              @bridge.value(
                @bridge.number(@bridge.value(300)) /
                @bridge.number(@bridge.value(0.725)),
              ),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(v_blank_size, "distanceTo", [
                      @bridge.checked_construct(v__vector3, [
                        @bridge.value(152.4),
                        @bridge.value(6.35),
                        @bridge.value(152.4),
                      ]),
                    ]),
                    @bridge.value(0.00001),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(v_blank, "localToWorld", [
                                @bridge.checked_construct(v__vector3, [
                                  @bridge.value(0),
                                  @bridge.value(
                                    -@bridge.number(@bridge.value(0.5)),
                                  ),
                                  @bridge.value(0),
                                ]),
                              ]),
                              "y",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(
                                v_reticle,
                                "getWorldPosition",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                              "y",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 the six-inch blank must retain its specified thickness and live reflection plane",
                ),
              ]),
            )
          }
          let v_reticle_home : @bridge.V = @bridge.get(
            @bridge.get(v_reticle, "position"),
            "x",
          )
          let v_stage_home : @bridge.V = @bridge.get(
            @bridge.get(v_stage, "position"),
            "x",
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.25),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_reticle, "position"), "x"),
                    v_reticle_home,
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_reticle, "position"),
                                "x",
                              ),
                            ) -
                            @bridge.number(v_reticle_home),
                          ),
                          @bridge.value(
                            @bridge.number(@bridge.value(4)) *
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(v_stage, "position"),
                                    "x",
                                  ),
                                ) -
                                @bridge.number(v_stage_home),
                              ),
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 reticle and wafer must scan in opposite directions at a 4:1 ratio",
                ),
              ]),
            )
          }
          let v_path : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Six-mirror exposure path")],
          )
          let v_path_direction : @bridge.V = @bridge.value((
            v_segment : @bridge.V,
          ) => {
            @equipment_shapes.call(
              @bridge.call(
                @bridge.call(v_segment, "localToWorld", [
                  @bridge.construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(0.5),
                    @bridge.value(0),
                  ]),
                ]),
                "sub",
                [
                  @bridge.call(v_segment, "localToWorld", [
                    @bridge.construct(v__vector3, [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(0.5))),
                      @bridge.value(0),
                    ]),
                  ]),
                ],
              ),
              "normalize",
              [],
            )
          })
          let v_slit : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Arcuate wafer exposure slit")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_path, "visible"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_slit, "visible")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_path, "children"), "length"),
                      @bridge.value(8),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 must show illumination, six reflections and the exposure slit",
                ),
              ]),
            )
          }
          {
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_104058 = true
            while true {
              if first_104058 {
                first_104058 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<=")),
                ) {
                break
              }
              let v_surface : @bridge.V = @bridge.checked_call(
                v_root,
                "getObjectByName",
                [@bridge.add(@bridge.value("Projection mirror M"), v_i)],
              )
              let v_surface_normal : @bridge.V = @equipment_shapes.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_surface, "localToWorld", [
                    @bridge.checked_construct(v__vector3, [
                      @bridge.value(0),
                      @bridge.value(1),
                      @bridge.value(0),
                    ]),
                  ]),
                  "sub",
                  [
                    @bridge.checked_call(v_surface, "getWorldPosition", [
                      @bridge.checked_construct(v__vector3, []),
                    ]),
                  ],
                ),
                "normalize",
                [],
              )
              let v_reflected : @bridge.V = @equipment_shapes.checked_call(
                @bridge.checked_invoke(v_path_direction, [
                  @bridge.get(
                    @bridge.get(v_path, "children"),
                    @bridge.text(v_i),
                  ),
                ]),
                "reflect",
                [v_surface_normal],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(v_reflected, "distanceTo", [
                          @bridge.checked_invoke(v_path_direction, [
                            @bridge.get(
                              @bridge.get(v_path, "children"),
                              @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                            ),
                          ]),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(
                            @bridge.checked_call(
                              @bridge.get(
                                @bridge.get(v_path, "children"),
                                @bridge.text(v_i),
                              ),
                              "localToWorld",
                              [
                                @bridge.checked_construct(v__vector3, [
                                  @bridge.value(0),
                                  @bridge.value(0.5),
                                  @bridge.value(0),
                                ]),
                              ],
                            ),
                            "distanceTo",
                            [
                              @bridge.checked_call(
                                v_surface,
                                "getWorldPosition",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                            ],
                          ),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "LI-03 each mirror normal must steer the chief ray to the next surface",
                    ),
                  ]),
                )
              }
            }
          }
          let v_mirrors : @bridge.V = @bridge.checked_call(
            @bridge.global("Array"),
            "from",
            [
              @bridge.object([("length", @bridge.value(6))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                @bridge.get(
                  @bridge.get(
                    @bridge.call(v_root, "getObjectByName", [
                      @bridge.add(
                        @bridge.value("Projection mirror M"),
                        @bridge.add(v_i, @bridge.value(1)),
                      ),
                    ]),
                    "children",
                  ),
                  @bridge.text(@bridge.value(0)),
                )
              }),
            ],
          )
          for
            item_104844 in @bridge.entries(
              @bridge.checked_call(@bridge.get(v_path, "children"), "entries", []),
            ) {
            let group_104855 : @bridge.V = item_104844
            let v_i : @bridge.V = @bridge.get(group_104855, "0")
            let v_segment : @bridge.V = @bridge.get(group_104855, "1")
            let v_start : @bridge.V = @bridge.checked_call(
              v_segment,
              "localToWorld",
              [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(0),
                ]),
              ],
            )
            let v_end : @bridge.V = @bridge.checked_call(
              v_segment,
              "localToWorld",
              [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(0.5),
                  @bridge.value(0),
                ]),
              ],
            )
            let v_direction : @bridge.V = @equipment_shapes.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_end, "clone", []),
                "sub",
                [v_start],
              ),
              "normalize",
              [],
            )
            let v_between_mirrors : @bridge.V = @bridge.checked_construct(
              v__raycaster,
              [
                v_start,
                v_direction,
                @bridge.value(0.004),
                @bridge.value(
                  @bridge.number(
                    @bridge.checked_call(v_start, "distanceTo", [v_end]),
                  ) -
                  @bridge.number(@bridge.value(0.004)),
                ),
              ],
            )
            let v_shadow : @bridge.V = @bridge.checked_call(
              @bridge.checked_call(v_between_mirrors, "intersectObjects", [
                v_mirrors,
              ]),
              "find",
              [
                @bridge.value((v_hit : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_hit, "object"),
                        @bridge.get(
                          v_mirrors,
                          @bridge.text(
                            @bridge.value(
                              @bridge.number(v_i) -
                              @bridge.number(@bridge.value(2)),
                            ),
                          ),
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_hit, "object"),
                          @bridge.get(
                            v_mirrors,
                            @bridge.text(
                              @bridge.value(
                                @bridge.number(v_i) -
                                @bridge.number(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            if @bridge.truth(v_shadow) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(@bridge.value("LI-03 segment "), v_i),
                      @bridge.value(" is obstructed by "),
                    ),
                    @bridge.get(
                      @bridge.get(@bridge.get(v_shadow, "object"), "parent"),
                      "name",
                    ),
                  ),
                ]),
              )
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(0), ">")),
                  () => {
                    @bridge.get(
                      @bridge.checked_call(
                        v_between_mirrors,
                        "intersectObject",
                        [
                          @bridge.checked_call(v_root, "getObjectByName", [
                            @bridge.value("Bored EUV illumination port"),
                          ]),
                        ],
                      ),
                      "length",
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "LI-03 a reflected ray must clear the illuminator body",
                  ),
                ]),
              )
            }
          }
          let v_relay : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Intermediate focus to illuminator")],
          )
          let v_collector_port : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV intermediate focus port")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_relay, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.checked_call(v_root, "getObjectByName", [
                              @bridge.value(
                                "Collector rays to intermediate focus",
                              ),
                            ]),
                            "visible",
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.get(v_relay, "children"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            "localToWorld",
                            [
                              @bridge.checked_construct(v__vector3, [
                                @bridge.value(0),
                                @bridge.value(
                                  -@bridge.number(@bridge.value(0.5)),
                                ),
                                @bridge.value(0),
                              ]),
                            ],
                          ),
                          "distanceTo",
                          [
                            @bridge.checked_call(
                              v_collector_port,
                              "getWorldPosition",
                              [@bridge.checked_construct(v__vector3, [])],
                            ),
                          ],
                        ),
                        @bridge.value(0.00001),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.get(
                            @bridge.get(v_relay, "children"),
                            @bridge.text(@bridge.value(2)),
                          ),
                          "localToWorld",
                          [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(0.5),
                              @bridge.value(0),
                            ]),
                          ],
                        ),
                        "distanceTo",
                        [
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.get(v_path, "children"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            "localToWorld",
                            [
                              @bridge.checked_construct(v__vector3, [
                                @bridge.value(0),
                                @bridge.value(
                                  -@bridge.number(@bridge.value(0.5)),
                                ),
                                @bridge.value(0),
                              ]),
                            ],
                          ),
                        ],
                      ),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 source focus and projection entrance must share the illumination relay",
                ),
              ]),
            )
          }
          let v_fixed : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Fixed long-stroke stator")],
          )
          let v_fine : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Projection wafer stage short stroke")],
          )
          let v_fixed_home : @bridge.V = @bridge.checked_call(
            v_fixed,
            "getWorldPosition",
            [@bridge.checked_construct(v__vector3, [])],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.29),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(@bridge.get(v_fine, "parent"), v_stage),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "abs",
                              [
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(
                                      @bridge.get(v_stage, "position"),
                                      "x",
                                    ),
                                  ) -
                                  @bridge.number(v_stage_home),
                                ),
                              ],
                            ),
                            @bridge.value(0.3),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.get(@bridge.get(v_fine, "position"), "x"),
                          ]),
                          @bridge.value(0.02),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.get(@bridge.get(v_fine, "rotation"), "z"),
                        ]),
                        @bridge.value(0.02),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(v_fixed, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "distanceTo",
                        [v_fixed_home],
                      ),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 must move the fine stage relative to the carriage and keep the stator fixed",
                ),
              ]),
            )
          }
          let v_measuring : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Measurement wafer stage")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0),
          ])
          |> ignore
          let v_first_table : @bridge.V = @bridge.checked_call(
            @bridge.get(v_stage, "position"),
            "clone",
            [],
          )
          let v_second_table : @bridge.V = @bridge.checked_call(
            @bridge.get(v_measuring, "position"),
            "clone",
            [],
          )
          for
            item_107147 in @bridge.entries(
              @bridge.list([
                @bridge.value(0.43),
                @bridge.value(0.52),
                @bridge.value(0.6),
                @bridge.value(0.68),
                @bridge.value(0.73),
                @bridge.value(0.85),
              ]),
            ) {
            let v_p : @bridge.V = item_107147
            @bridge.checked_invoke(v_animate, [
              @bridge.value(2),
              @bridge.value("run"),
              v_p,
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.get(v_stage, "position"),
                      "distanceTo",
                      [@bridge.get(v_measuring, "position")],
                    ),
                    @bridge.value(1.3),
                    "<",
                  ),
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value("LI-03 tables must pass at separate clearances"),
                ]),
              )
            }
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.94),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.get(v_stage, "position"),
                      "distanceTo",
                      [v_second_table],
                    ),
                    @bridge.value(0.00001),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.get(v_measuring, "position"),
                        "distanceTo",
                        [v_first_table],
                      ),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 both physical tables must exchange stations",
                ),
              ]),
            )
          }
          let v_gate : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV wafer transfer slit valve")],
          )
          let v_fork : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("EUV wafer transfer fork")],
          )
          let v_sample : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Measurement wafer stage wafer")],
          )
          let v_chuck : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Measurement wafer stage ceramic chuck")],
          )
          let v_clamp : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Measurement wafer stage clamp indicator")],
          )
          let v_pins : @bridge.V = @bridge.checked_call(
            @bridge.global("Array"),
            "from",
            [
              @bridge.object([("length", @bridge.value(6))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                @bridge.call(v_root, "getObjectByName", [
                  @bridge.add(
                    @bridge.value("Measurement wafer stage lift pin "),
                    v_i,
                  ),
                ])
              }),
            ],
          )
          v_position.val = @bridge.value((v_item : @bridge.V) => {
            @bridge.call(v_item, "getWorldPosition", [
              @bridge.construct(v__vector3, []),
            ])
          })
          let v_top : @bridge.V = @bridge.value((v_item : @bridge.V) => {
            @bridge.get(
              @bridge.call(v_item, "localToWorld", [
                @bridge.construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(0.5),
                  @bridge.value(0),
                ]),
              ]),
              "y",
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.25),
          ])
          |> ignore
          let v_open_valve : @bridge.V = @bridge.get(
            @bridge.get(v_gate, "position"),
            "y",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_position.val, [v_sample]),
                      "distanceTo",
                      [@bridge.checked_invoke(v_position.val, [v_fork])],
                    ),
                    @bridge.value(0.0001),
                    ">",
                  ),
                ),
                () => @bridge.get(v_clamp, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 the incoming wafer must ride the fork until transfer",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.54),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_pad_y : @bridge.V = @bridge.get(
            @bridge.checked_call(v_chuck, "localToWorld", [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.054),
              ]),
            ]),
            "y",
          )
          for item_108642 in @bridge.entries(v_pins) {
            let v_pin : @bridge.V = item_108642
            let v_ray : @bridge.V = @bridge.checked_construct(v__raycaster, [
              @bridge.checked_call(
                @bridge.checked_invoke(v_position.val, [v_pin]),
                "setY",
                [@bridge.add(v_pad_y, @bridge.value(0.02))],
              ),
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(0),
              ]),
              @bridge.value(0),
              @bridge.value(0.08),
            ])
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.get(
                    @bridge.checked_call(v_ray, "intersectObject", [v_chuck]),
                    "length",
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.checked_invoke(v_top, [v_pin]),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.checked_invoke(v_position.val, [
                                  v_sample,
                                ]),
                                "y",
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "LI-03 each lift pin must pass through a chuck bore and support the wafer",
                  ),
                ]),
              )
            }
          }
          let v_wafer_x : @bridge.V = @bridge.get(
            @bridge.checked_invoke(v_position.val, [v_sample]),
            "x",
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.65),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(v_wafer_x) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_invoke(v_position.val, [v_sample]),
                              "x",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_invoke(v_position.val, [v_fork]),
                              "x",
                            ),
                          ) -
                          @bridge.number(v_wafer_x),
                        ),
                        @bridge.value(0.45),
                        "<",
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_clamp, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 fork withdrawal must leave the wafer on the pins",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.98),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_clamp, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  @bridge.checked_invoke(v_position.val, [
                                    v_sample,
                                  ]),
                                  "y",
                                ),
                              ) -
                              @bridge.number(v_pad_y),
                            ),
                          ]),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_invoke(v_top, [
                          @bridge.get(v_pins, @bridge.text(@bridge.value(0))),
                        ]),
                        v_pad_y,
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_gate, "position"), "y"),
                      @bridge.value(
                        @bridge.number(v_open_valve) -
                        @bridge.number(@bridge.value(0.4)),
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 wafer must seat before clamping and gate closure",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_clamp, "visible"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_invoke(v_position.val, [v_sample]),
                              "y",
                            ),
                          ) -
                          @bridge.number(v_pad_y),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "LI-03 transfer state must reset when switching assemblies",
                ),
              ]),
            )
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("TE-06"))),
          ) {
          let v_test_head : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Movable wafer test head")],
          )
          let v_cam : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Rotary docking cam 1")],
          )
          let v_track : @bridge.V = @bridge.checked_call(
            v_cam,
            "getObjectByName",
            [@bridge.value("Cam slotted plate")],
          )
          let v_follower : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Stationary cam follower 1")],
          )
          let v_leaf : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Docking witness spring")],
          )
          let v_terminal : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Docking contact 7")],
          )
          let v_contact_pad : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Probe card docking pad 7")],
          )
          let v_signal : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Docked probe test signal")],
          )
          let v_position : @bridge.V = @bridge.value((v_object : @bridge.V) => {
            @bridge.call(v_object, "getWorldPosition", [
              @bridge.construct(v__vector3, []),
            ])
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.24),
          ])
          |> ignore
          let v_unlocked_height : @bridge.V = @bridge.get(
            @bridge.get(v_test_head, "position"),
            "y",
          )
          let v_stationary : @bridge.V = @bridge.checked_invoke(v_position, [
            v_follower,
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_cam, "rotation"), "x"),
                      @bridge.value(0),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_leaf, "scale"), "y"),
                        @bridge.value(1),
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_signal, "visible"),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 must first align the guides without pressure or test signal",
                ),
              ]),
            )
          }
          let v_bars : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("Bored tester docking bar")],
          )
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          for item_110811 in @bridge.entries(v_bars) {
            let v_bar : @bridge.V = item_110811
            for
              item_110847 in @bridge.entries(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.23))),
                  @bridge.value(0.23),
                ]),
              ) {
              let v_z : @bridge.V = item_110847
              let v_from : @bridge.V = @bridge.checked_call(
                @bridge.get(v_bar, "parent"),
                "localToWorld",
                [
                  @bridge.checked_construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(0.13),
                    v_z,
                  ]),
                ],
              )
              if @bridge.truth(
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_construct(v__raycaster, [
                        v_from,
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(-@bridge.number(@bridge.value(1))),
                          @bridge.value(0),
                        ]),
                        @bridge.value(0),
                        @bridge.value(0.17),
                      ]),
                      "intersectObject",
                      [v_bar],
                    ),
                    "length",
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "TE-06 tester guide pins must enter real bores",
                    ),
                  ]),
                )
              }
            }
          }
          for
            item_111166 in @bridge.entries(
              @bridge.list([
                @bridge.value(0.265),
                @bridge.value(0.3),
                @bridge.value(0.35),
                @bridge.value(0.4),
                @bridge.value(0.445),
              ]),
            ) {
            let v_phase : @bridge.V = item_111166
            @bridge.checked_invoke(v_animate, [
              @bridge.value(2),
              @bridge.value("run"),
              v_phase,
            ])
            |> ignore
            @bridge.checked_call(v_root, "updateMatrixWorld", [
              @bridge.value(true),
            ])
            |> ignore
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_111297 = true
            while true {
              if first_111297 {
                first_111297 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(8), "<")),
                ) {
                break
              }
              let v_angle : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) *
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                  ),
                ) /
                @bridge.number(@bridge.value(4)),
              )
              let v_from : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_stationary, "clone", []),
                "add",
                [
                  @bridge.checked_construct(v__vector3, [
                    @bridge.value(0.12),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.024)) *
                      @bridge.number(
                        @bridge.checked_call(@bridge.global("Math"), "cos", [
                          v_angle,
                        ]),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.024)) *
                      @bridge.number(
                        @bridge.checked_call(@bridge.global("Math"), "sin", [
                          v_angle,
                        ]),
                      ),
                    ),
                  ]),
                ],
              )
              if @bridge.truth(
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_construct(v__raycaster, [
                        v_from,
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(-@bridge.number(@bridge.value(1))),
                          @bridge.value(0),
                          @bridge.value(0),
                        ]),
                        @bridge.value(0),
                        @bridge.value(0.24),
                      ]),
                      "intersectObject",
                      [v_track],
                    ),
                    "length",
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.add(
                      @bridge.value(
                        "TE-06 stationary follower left the rotary slot at ",
                      ),
                      v_phase,
                    ),
                  ]),
                )
              }
            }
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_test_head, "position"), "y"),
                          @bridge.value(
                            @bridge.number(v_unlocked_height) -
                            @bridge.number(@bridge.value(0.1)),
                          ),
                          ">=",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_leaf, "scale"), "y"),
                            @bridge.value(1),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_signal, "visible"),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_position, [v_follower]),
                          "distanceTo",
                          [v_stationary],
                        ),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_position, [v_terminal]),
                          "add",
                          [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(
                                -@bridge.number(@bridge.value(0.013)),
                              ),
                              @bridge.value(0),
                            ]),
                          ],
                        ),
                        "distanceTo",
                        [
                          @bridge.checked_call(v_contact_pad, "localToWorld", [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(0.5),
                              @bridge.value(0),
                            ]),
                          ]),
                        ],
                      ),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 cam must draw down the head, seat the pogo contact and leave the wafer inactive",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.628),
          ])
          |> ignore
          let v_device_pad : @bridge.V = @bridge.get(
            @equipment_shapes.checked_call(v_root, "getObjectsByProperty", [
              @bridge.value("name"),
              @bridge.value("Aligned wafer contact pad"),
            ]),
            @bridge.text(@bridge.value(7)),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_signal, "visible"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_invoke(v_position, [v_signal]),
                        "distanceTo",
                        [
                          @bridge.checked_call(v_device_pad, "localToWorld", [
                            @bridge.checked_construct(v__vector3, [
                              @bridge.value(0),
                              @bridge.value(0.5),
                              @bridge.value(0),
                            ]),
                          ]),
                        ],
                      ),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 bidirectional test signal must reach the actual wafer pad after contact",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.91),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_signal, "visible"), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_cam, "rotation"), "x"),
                        @bridge.value(0),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_leaf, "scale"), "y"),
                        @bridge.value(1),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_test_head, "position"), "y"),
                      v_unlocked_height,
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the head may lift only after the probes and cam release",
                ),
              ]),
            )
          }
          let v_pad : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Aligned wafer contact pad")],
          )
          let v_tip : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Vertical probe tip 0")],
          )
          let v_fiber : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Probe flex segment 0")],
          )
          let v_guide : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Lower probe guide plate")],
          )
          let v_gap : @bridge.V = @bridge.value(() => {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(
                          @bridge.call(v_tip, "getWorldPosition", [
                            @bridge.construct(v__vector3, []),
                          ]),
                          "y",
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.009)),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(
                      @bridge.call(v_pad, "getWorldPosition", [
                        @bridge.construct(v__vector3, []),
                      ]),
                      "y",
                    ),
                  ),
                ),
              ) -
              @bridge.number(@bridge.value(0.004)),
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.44),
          ])
          |> ignore
          let v_straight : @bridge.V = @bridge.get(
            @bridge.get(v_fiber, "position"),
            "x",
          )
          let v_fixed_y : @bridge.V = @bridge.get(
            @bridge.checked_call(v_guide, "getWorldPosition", [
              @bridge.checked_construct(v__vector3, []),
            ]),
            "y",
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.checked_invoke(v_gap, []),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 initial contact must align the actual tip and pad",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.63),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.checked_invoke(v_gap, []),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_fiber, "position"), "x"),
                        v_straight,
                        "<=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.checked_call(v_guide, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "y",
                      ),
                      v_fixed_y,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 overdrive must flex between guides while tracking the pad",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(1),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_invoke(v_gap, []),
                    @bridge.value(0.05),
                    "<=",
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_fiber, "position"), "x"),
                      v_straight,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("TE-06 probe must relax when the wafer retracts"),
              ]),
            )
          }
          let v_dock : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FOUP docking shuttle")],
          )
          let v_port : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("FIMS port door carriage")],
          )
          let v_door : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Removable FOUP door")],
          )
          let v_fork : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Prober wafer transfer fork")],
          )
          let v_sample : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tracked FOUP slot wafer")],
          )
          let v_silicon : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Prexa 300 mm silicon wafer")],
          )
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_silicon_size : @bridge.V = @equipment_shapes.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_construct(v__box3, []),
                "setFromObject",
                [v_silicon],
              ),
              "getSize",
              [@bridge.checked_construct(v__vector3, [])],
            ),
            "multiplyScalar",
            [
              @bridge.value(
                @bridge.number(@bridge.value(300)) /
                @bridge.number(@bridge.value(0.862)),
              ),
            ],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(v_silicon_size, "distanceTo", [
                    @bridge.checked_construct(v__vector3, [
                      @bridge.value(300),
                      @bridge.value(0.775),
                      @bridge.value(300),
                    ]),
                  ]),
                  @bridge.value(0.00001),
                  ">",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the transferred silicon wafer must keep its nominal diameter and thickness",
                ),
              ]),
            )
          }
          let v_keys : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("FIMS latch key")],
          )
          let v_cams : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("FOUP door latch cam")],
          )
          let v_bolts : @bridge.V = @equipment_shapes.checked_call(
            v_root,
            "getObjectsByProperty",
            [@bridge.value("name"), @bridge.value("FOUP sliding latch bolt")],
          )
          let v_close : @bridge.V = @bridge.value((
            v_a : @bridge.V,
            v_b : @bridge.V,
          ) => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(@bridge.number(v_a) - @bridge.number(v_b)),
                ]),
                @bridge.value(0.00001),
                "<",
              ),
            )
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(0),
            @bridge.value("run"),
            @bridge.value(0.075),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(v_root, "getObjectByName", [
                            @bridge.value("Probe X carriage"),
                          ]),
                          "position",
                        ),
                        "x",
                      ),
                    ]),
                    @bridge.value(0.15),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(v_root, "getObjectByName", [
                            @bridge.value("Probe Y carriage"),
                          ]),
                          "position",
                        ),
                        "z",
                      ),
                      @bridge.value(0.12),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("TE-06 must demonstrate both horizontal axes"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.12),
          ])
          |> ignore
          let v_fork_park : @bridge.V = @bridge.get(
            @bridge.get(v_fork, "position"),
            "x",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_dock, "position"), "x"),
                      @bridge.value(0),
                      ">=",
                    ),
                  ),
                  () => {
                    @bridge.checked_call(v_keys, "some", [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(@bridge.get(v_key, "rotation"), "x"),
                            @bridge.value(0),
                          ),
                        )
                      }),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.get(@bridge.get(v_sample, "position"), "x"),
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.get(v_dock, "position"), "x"),
                          ) -
                          @bridge.number(@bridge.value(0.62)),
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the closed door and wafer must dock before latch rotation",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.35),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.get(@bridge.get(v_dock, "position"), "x"),
                          @bridge.value(0),
                        ]),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.get(@bridge.get(v_door, "position"), "x"),
                            @bridge.value(0),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(v_keys, "some", [
                      @bridge.value((v_key : @bridge.V, v_i : @bridge.V) => {
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.invoke(v_close, [
                                @bridge.get(@bridge.get(v_key, "rotation"), "x"),
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(@bridge.global("Math"), "PI"),
                                  ) /
                                  @bridge.number(@bridge.value(2)),
                                ),
                              ]),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(@bridge.get(v_key, "rotation"), "x"),
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.get(v_cams, @bridge.text(v_i)),
                                    "rotation",
                                  ),
                                  "x",
                                ),
                              ),
                            )
                          },
                        )
                      }),
                    ])
                  },
                ),
                () => {
                  @bridge.checked_call(v_bolts, "some", [
                    @bridge.value((v_bolt : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.get(@bridge.get(v_bolt, "position"), "y"),
                          ]),
                          @bridge.value(0.09),
                          "<",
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
                  "TE-06 both keys must release the sliding bolts before retracting the door",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.48),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(@bridge.get(v_port, "position"), "x"),
                            ) -
                            @bridge.number(
                              @bridge.get(@bridge.get(v_door, "position"), "x"),
                            ),
                          ),
                          @bridge.value(0.095),
                        ]),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.get(@bridge.get(v_door, "position"), "x"),
                            @bridge.value(0.34),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.get(@bridge.get(v_door, "position"), "y"),
                          @bridge.value(0.132),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.get(@bridge.get(v_fork, "position"), "x"),
                        v_fork_park,
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("TE-06 retract before lowering or entering"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.775),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.add(
                          @bridge.get(@bridge.get(v_door, "position"), "y"),
                          @bridge.value(0.464),
                        ),
                        @bridge.value(-@bridge.number(@bridge.value(0.428))),
                        ">=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_close, [
                            @bridge.get(@bridge.get(v_sample, "position"), "y"),
                            @bridge.value(0.167),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_close, [
                          @bridge.get(@bridge.get(v_fork, "position"), "x"),
                          @bridge.get(@bridge.get(v_sample, "position"), "x"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.add(
                        @bridge.get(@bridge.get(v_fork, "position"), "y"),
                        @bridge.value(0.0065),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.get(v_sample, "position"), "y"),
                        ) -
                        @bridge.number(@bridge.value(0.013)),
                      ),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the fork must pass under the wafer after the door clears",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.91),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_close, [
                      @bridge.get(@bridge.get(v_fork, "position"), "x"),
                      @bridge.get(@bridge.get(v_sample, "position"), "x"),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_close, [
                        @bridge.add(
                          @bridge.get(@bridge.get(v_fork, "position"), "y"),
                          @bridge.value(0.0065),
                        ),
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.get(v_sample, "position"), "y"),
                          ) -
                          @bridge.number(@bridge.value(0.013)),
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the same wafer must leave in contact with the fork pads",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.989),
          ])
          |> ignore
          let v_prober_chuck : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Probe wafer Z carriage")],
          )
          let v_chuck_face : @bridge.V = @bridge.checked_call(
            @bridge.checked_call(v_root, "getObjectByName", [
              @bridge.value("Prober ceramic chuck"),
            ]),
            "localToWorld",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_sample, "parent"),
                      v_prober_chuck,
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_position, [v_sample]),
                          "distanceTo",
                          [
                            @bridge.checked_call(
                              v_prober_chuck,
                              "localToWorld",
                              [
                                @bridge.checked_construct(v__vector3, [
                                  @bridge.value(0),
                                  @bridge.value(0.324),
                                  @bridge.value(0),
                                ]),
                              ],
                            ),
                          ],
                        ),
                        @bridge.value(0.00001),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(
                        @bridge.checked_call(v_silicon, "localToWorld", [
                          @bridge.checked_construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(-@bridge.number(@bridge.value(0.5))),
                            @bridge.value(0),
                          ]),
                        ]),
                        "distanceTo",
                        [v_chuck_face],
                      ),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "TE-06 the FOUP wafer must land on the real prober chuck",
                ),
              ]),
            )
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("CT-08"))),
          ) {
          let v_process_wafer : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Track wafer through all stations")],
          )
          for
            item_117155 in @bridge.entries(
              @bridge.list([
                @bridge.list([
                  @bridge.value(0.14),
                  @bridge.value(-@bridge.number(@bridge.value(0.96))),
                  @bridge.value(1.23),
                  @bridge.value(-@bridge.number(@bridge.value(0.52))),
                ]),
                @bridge.list([
                  @bridge.value(0.28),
                  @bridge.value(0.81),
                  @bridge.value(1.245),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                ]),
                @bridge.list([
                  @bridge.value(0.42),
                  @bridge.value(0.8),
                  @bridge.value(2.11),
                  @bridge.value(0.43),
                ]),
                @bridge.list([
                  @bridge.value(0.56),
                  @bridge.value(2.92),
                  @bridge.value(1.624),
                  @bridge.value(0.45),
                ]),
                @bridge.list([
                  @bridge.value(0.7),
                  @bridge.value(0.81),
                  @bridge.value(1.245),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                ]),
                @bridge.list([
                  @bridge.value(0.84),
                  @bridge.value(0.8),
                  @bridge.value(2.11),
                  @bridge.value(0.43),
                ]),
                @bridge.list([
                  @bridge.value(0.99),
                  @bridge.value(2.49),
                  @bridge.value(1.23),
                  @bridge.value(-@bridge.number(@bridge.value(0.53))),
                ]),
              ]),
            ) {
            let group_117166 : @bridge.V = item_117155
            let v_phase : @bridge.V = @bridge.get(group_117166, "0")
            let v_x : @bridge.V = @bridge.get(group_117166, "1")
            let v_y : @bridge.V = @bridge.get(group_117166, "2")
            let v_z : @bridge.V = @bridge.get(group_117166, "3")
            @bridge.checked_invoke(v_animate, [
              @bridge.value(0),
              @bridge.value("run"),
              v_phase,
            ])
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_process_wafer, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(
                            @bridge.get(v_process_wafer, "position"),
                            "distanceTo",
                            [
                              @bridge.checked_construct(v__vector3, [
                                v_x, v_y, v_z,
                              ]),
                            ],
                          ),
                          @bridge.value(0.00001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.get(
                      @bridge.checked_call(v_root, "getObjectByName", [
                        @bridge.value("Transferred wafer"),
                      ]),
                      "visible",
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "CT-08 the same wafer must land at each track module",
                  ),
                ]),
              )
            }
          }
          let v_sample : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Tracked bake wafer")],
          )
          let v_plate : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Hotplate with lift-pin bores")],
          )
          let v_fork : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Vertical fork")],
          )
          let v_lid : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Driven hotplate cover")],
          )
          let v_pins : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Three hotplate lift pins")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.23),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_bore_origin : @bridge.V = @bridge.checked_call(
            @bridge.checked_call(v_plate, "getWorldPosition", [
              @bridge.checked_construct(v__vector3, []),
            ]),
            "add",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0.32),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_construct(v__raycaster, [
                    v_bore_origin,
                    @bridge.checked_construct(v__vector3, [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                      @bridge.value(0),
                    ]),
                  ]),
                  "intersectObject",
                  [v_plate],
                ),
                "length",
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 pin must travel through a real bore"),
              ]),
            )
          }
          let v_received_y : @bridge.V = @bridge.get(
            @bridge.get(v_sample, "position"),
            "y",
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.32),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_fork, "position"), "z"),
                        @bridge.value(-@bridge.number(@bridge.value(0.13))),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          v_received_y,
                          @bridge.get(@bridge.get(v_sample, "position"), "y"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_lid, "position"), "y"),
                        @bridge.value(0.66),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_sample, "position"), "z"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CT-08 pin handoff must hold the wafer while the fork clears",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.55),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_sample, "position"),
                                "y",
                              ),
                            ) -
                            @bridge.number(@bridge.value(0.215)),
                          ),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_pins, "position"), "y"),
                          @bridge.value(0.199),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_lid, "position"), "y"),
                        @bridge.value(0.3),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_fork, "position"), "z"),
                      @bridge.value(-@bridge.number(@bridge.value(0.13))),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 cover must close only after seating"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(2),
            @bridge.value("run"),
            @bridge.value(0.98),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_sample, "position"), "z"),
                      @bridge.value(0),
                      "<=",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_lid, "position"), "y"),
                        @bridge.value(0.66),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_pins, "position"), "y"),
                      @bridge.value(0.199),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CT-08 pickup must follow cover opening and pin release",
                ),
              ]),
            )
          }
          let v_coater : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Spin coater")],
          )
          let v_nozzle : @bridge.V = @bridge.checked_call(
            v_coater,
            "getObjectByName",
            [@bridge.value("Metered nozzle assembly")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(1),
            @bridge.value("run"),
            @bridge.value(0.35),
          ])
          |> ignore
          let v_centered : @bridge.V = @bridge.checked_call(
            v_coater,
            "worldToLocal",
            [
              @bridge.checked_call(v_nozzle, "localToWorld", [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0.61),
                ]),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "hypot", [
                    @bridge.get(v_centered, "x"),
                    @bridge.get(v_centered, "z"),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 dispense must land at the spindle center"),
              ]),
            )
          }
          let v_developer : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Developer slit carriage")],
          )
          let v_rinse : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Rinse slit carriage")],
          )
          let v_developer_curtain : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Developer slit carriage curtain")],
          )
          let v_rinse_curtain : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Rinse slit carriage curtain")],
          )
          let v_puddle : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Developer puddle")],
          )
          let v_rinsed : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Rinsed area")],
          )
          let v_spin : @bridge.V = @bridge.checked_call(
            @bridge.checked_call(v_root, "getObjectByName", [
              @bridge.value("Developer and rinse bowl"),
            ]),
            "getObjectByName",
            [@bridge.value("Wafer and spindle")],
          )
          let v_scan_edges : @bridge.V = @bridge.value((v_film : @bridge.V) => {
            let v_xyz : @bridge.V = @bridge.call(
              @bridge.get(v_film, "geometry"),
              "getAttribute",
              [@bridge.value("position")],
            )
            return @bridge.list([
              @bridge.call(v_xyz, "getX", [@bridge.value(0)]),
              @bridge.call(v_xyz, "getX", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_xyz, "count")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ]),
            ])
          })
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.27),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(v_developer_curtain, "visible"),
                          ),
                        ),
                        () => @bridge.get(v_rinse_curtain, "visible"),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_puddle, "visible")),
                        )
                      },
                    ),
                    () => @bridge.get(v_rinsed, "visible"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_spin, "rotation"), "y"),
                        @bridge.value(0),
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
                              @bridge.checked_invoke(v_scan_edges, [v_puddle]),
                              @bridge.text(@bridge.value(1)),
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_developer, "position"),
                              "x",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CT-08 develop slit must fill only behind its scan line",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.46),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(v_developer_curtain, "visible"),
                    () => @bridge.get(v_rinse_curtain, "visible"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_puddle, "visible")),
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
                              @bridge.checked_invoke(v_scan_edges, [v_puddle]),
                              @bridge.text(@bridge.value(1)),
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.552)),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 puddle must cover the wafer during dwell"),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.69),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(v_rinse_curtain, "visible"),
                              ),
                            ),
                            () => @bridge.get(v_developer_curtain, "visible"),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_puddle, "visible")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_rinsed, "visible")),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_rinse_curtain, "rotation"),
                              "z",
                            ),
                            @bridge.value(0),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.checked_call(@bridge.global("Math"), "abs", [
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.checked_invoke(v_scan_edges, [
                                      v_rinsed,
                                    ]),
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ) -
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(v_rinse, "position"),
                                    "x",
                                  ),
                                ),
                              ),
                              @bridge.value(0.053),
                            ),
                          ]),
                          @bridge.value(0.00001),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.checked_invoke(v_scan_edges, [v_puddle]),
                          @bridge.text(@bridge.value(0)),
                        ),
                        @bridge.get(
                          @bridge.checked_invoke(v_scan_edges, [v_rinsed]),
                          @bridge.text(@bridge.value(1)),
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_spin, "rotation"), "y"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CT-08 rinse must clear the puddle behind a rearward jet",
                ),
              ]),
            )
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(3),
            @bridge.value("run"),
            @bridge.value(0.95),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_puddle, "visible"), () => {
                    @bridge.get(v_rinsed, "visible")
                  }),
                  () => @bridge.get(v_rinse_curtain, "visible"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_spin, "rotation"), "y"),
                      @bridge.value(0),
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 must finish by spinning the cleared wafer"),
              ]),
            )
          }
          let v_rinse_bay : @bridge.V = @bridge.checked_call(
            v_root,
            "getObjectByName",
            [@bridge.value("Pro Z alkali-develop backside rinse")],
          )
          let v_drain : @bridge.V = @bridge.checked_call(
            v_rinse_bay,
            "getObjectByName",
            [@bridge.value("Developer cup with direct outlet bore")],
          )
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(0.47),
          ])
          |> ignore
          @bridge.checked_call(v_root, "updateMatrixWorld", [
            @bridge.value(true),
          ])
          |> ignore
          let v_drain_from : @bridge.V = @bridge.checked_call(
            v_rinse_bay,
            "localToWorld",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0.48),
                @bridge.value(0.1),
                @bridge.value(0.45),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_construct(v__raycaster, [
                    v_drain_from,
                    @bridge.checked_construct(v__vector3, [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                      @bridge.value(0),
                    ]),
                    @bridge.value(0),
                    @bridge.value(0.4),
                  ]),
                  "intersectObject",
                  [v_drain],
                ),
                "length",
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("CT-08 the back rinse needs a through drain"),
              ]),
            )
          }
          for
            item_121664 in @bridge.entries(
              @bridge.list([@bridge.value(1), @bridge.value(2)]),
            ) {
            let v_side : @bridge.V = item_121664
            let v_nozzle : @bridge.V = @bridge.checked_call(
              v_rinse_bay,
              "getObjectByName",
              [@bridge.add(@bridge.value("Fixed backside nozzle "), v_side)],
            )
            let v_tip : @bridge.V = @bridge.checked_call(
              v_nozzle,
              "getObjectByName",
              [@bridge.value("Through-bore backside nozzle tip")],
            )
            let v_at : @bridge.V = @bridge.checked_call(
              v_nozzle,
              "getWorldPosition",
              [@bridge.checked_construct(v__vector3, [])],
            )
            let v_axis : @bridge.V = @equipment_shapes.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_nozzle, "localToWorld", [
                  @bridge.checked_construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(1),
                    @bridge.value(0),
                  ]),
                ]),
                "sub",
                [v_at],
              ),
              "normalize",
              [],
            )
            let v_jet : @bridge.V = @equipment_shapes.checked_call(
              v_rinse_bay,
              "getObjectsByProperty",
              [
                @bridge.value("name"),
                @bridge.add(@bridge.value("Developer backside spray "), v_side),
              ],
            )
            let v_blocked : @bridge.V = @bridge.get(
              @bridge.checked_call(
                @bridge.checked_construct(v__raycaster, [
                  @bridge.checked_call(
                    @bridge.checked_call(v_at, "clone", []),
                    "addScaledVector",
                    [
                      v_axis,
                      @bridge.value(-@bridge.number(@bridge.value(0.13))),
                    ],
                  ),
                  v_axis,
                  @bridge.value(0),
                  @bridge.value(0.3),
                ]),
                "intersectObject",
                [v_tip],
              ),
              "length",
            )
            let v_deviation : @bridge.V = @bridge.checked_call(
              @bridge.global("Math"),
              "max",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_jet, "map", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.call(
                        @bridge.call(
                          @bridge.call(
                            @bridge.call(v_dot, "getWorldPosition", [
                              @bridge.construct(v__vector3, []),
                            ]),
                            "sub",
                            [v_at],
                          ),
                          "cross",
                          [v_axis],
                        ),
                        "length",
                        [],
                      )
                    }),
                  ]),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(v_blocked, () => {
                      @bridge.checked_call(v_jet, "some", [
                        @bridge.value((v_dot : @bridge.V) => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_dot, "visible")),
                          )
                        }),
                      ])
                    }),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Number"),
                            "isFinite",
                            [v_deviation],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_deviation, @bridge.value(0.0001), ">"),
                    )
                  },
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("CT-08 backside nozzle "),
                        v_side,
                      ),
                      @bridge.value(" flow or bore is misaligned: "),
                    ),
                    @bridge.list([v_blocked, v_deviation]),
                  ),
                ]),
              )
            }
          }
          @bridge.checked_invoke(v_animate, [
            @bridge.value(4),
            @bridge.value("run"),
            @bridge.value(0.92),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @equipment_shapes.checked_call(
                        v_rinse_bay,
                        "getObjectsByProperty",
                        [
                          @bridge.value("name"),
                          @bridge.value("Developer backside spray 1"),
                        ],
                      ),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @equipment_shapes.checked_call(
                        v_rinse_bay,
                        "getObjectsByProperty",
                        [
                          @bridge.value("name"),
                          @bridge.value("Developer backside spray 2"),
                        ],
                      ),
                    ]),
                  ]),
                ),
                "some",
                [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ],
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "CT-08 rear jets must stop before the wafer finishes spin drying",
                ),
              ]),
            )
          }
        }
        let mut v_meshes : @bridge.V = @bridge.value(0)
        let mut v_shell_meshes : @bridge.V = @bridge.value(0)
        @bridge.checked_call(v_root, "traverse", [
          @bridge.value((v_object : @bridge.V) => {
            ({
              v_meshes = @bridge.add(
                v_meshes,
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_object, "isMesh"),
                      @bridge.value(true),
                    ),
                  ),
                ]),
              )
              v_meshes
            })
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.checked_call(v_shell, "traverse", [
          @bridge.value((v_object : @bridge.V) => {
            ({
              v_shell_meshes = @bridge.add(
                v_shell_meshes,
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_object, "isMesh"),
                      @bridge.value(true),
                    ),
                  ),
                ]),
              )
              v_shell_meshes
            })
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_motion : @bridge.V = @bridge.checked_call(v_assemblies, "map", [
          @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
            let group_123158 : @bridge.V = arg_0
            let v_name : @bridge.V = @bridge.get(group_123158, "name")
            let v_target : @bridge.V = @bridge.get(group_123158, "target")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.method_if(
                      @bridge.method_if(v_target, "toArray", []),
                      "every",
                      [@bridge.get(@bridge.global("Number"), "isFinite")],
                    ),
                  ),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.add(@bridge.add(v_id, @bridge.value(" ")), v_name),
                    @bridge.value(" has no usable camera target"),
                  ),
                ]),
              )
            }
            let v_modes : @bridge.V = @bridge.call(
              @bridge.list([@bridge.value("assemble"), @bridge.value("run")]),
              "map",
              [
                @bridge.value((v_mode : @bridge.V) => {
                  @bridge.invoke(v_animate, [v_index, v_mode, @bridge.value(0)])
                  |> ignore
                  let v_initial : @bridge.V = @bridge.invoke(
                    v_local_transforms.val,
                    [v_root],
                  )
                  let v_snapshots : @bridge.V = @bridge.call(
                    @bridge.list([
                      @bridge.value(0.25),
                      @bridge.value(0.5),
                      @bridge.value(0.75),
                      @bridge.value(1),
                    ]),
                    "map",
                    [
                      @bridge.value((v_phase : @bridge.V) => {
                        @bridge.invoke(v_animate, [v_index, v_mode, v_phase])
                        |> ignore
                        return @bridge.invoke(v_local_transforms.val, [v_root])
                      }),
                    ],
                  )
                  @bridge.invoke(v_animate, [v_index, v_mode, @bridge.value(0)])
                  |> ignore
                  return @bridge.object([
                    ("mode", v_mode),
                    (
                      "moving",
                      @bridge.call(v_snapshots, "some", [
                        @bridge.value((v_snapshot : @bridge.V) => {
                          @bridge.value(!@bridge.equal(v_initial, v_snapshot))
                        }),
                      ]),
                    ),
                    (
                      "repeatable",
                      @bridge.value(
                        @bridge.equal(
                          v_initial,
                          @bridge.invoke(v_local_transforms.val, [v_root]),
                        ),
                      ),
                    ),
                  ])
                }),
              ],
            )
            return @bridge.object([("name", v_name), ("modes", v_modes)])
          }),
        ])
        @bridge.checked_call(v_results, "push", [
          @bridge.object([
            ("id", v_id),
            ("meshes", v_meshes),
            ("shellMeshes", v_shell_meshes),
            ("motion", v_motion),
          ]),
        ])
        |> ignore
      }
      return v_results
    })
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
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
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
  ])
}

///|
fn verify_cutaway_mechanisms(
  v__box3 : @bridge.V,
  v__raycaster : @bridge.V,
  v__vector3 : @bridge.V,
  v_id : @bridge.V,
  v_root : @bridge.V,
  v_assemblies : @bridge.V,
  v_animate : @bridge.V,
) -> @bridge.V raise {
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("ST-01")))) {
    let v_carrier : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("试验晶圆盒")],
    )
    let v_envelope : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(
        @bridge.checked_construct(v__box3, []),
        "setFromObject",
        [v_carrier],
      ),
      "getSize",
      [@bridge.checked_construct(v__vector3, [])],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_envelope, "z")) /
                      @bridge.number(@bridge.get(v_envelope, "x")),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(333)) /
                      @bridge.number(@bridge.value(416)),
                    ),
                  ),
                ),
              ]),
              @bridge.value(0.001),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_envelope, "y")) /
                        @bridge.number(@bridge.get(v_envelope, "x")),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(335)) /
                        @bridge.number(@bridge.value(416)),
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ST-01 load must use the published Spectra envelope ratios",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.checked_call(v_root, "getObjectByName", [
          @bridge.value("TAS300 J1 measured enclosure"),
        ]),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must defer the dock until its chapter opens"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("assemble"),
      @bridge.value(1),
    ])
    |> ignore
    let v_port : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("TAS300 J1 measured enclosure"),
    ])
    let v_dimensions : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(
        @bridge.checked_construct(v__box3, []),
        "setFromObject",
        [v_port],
      ),
      "getSize",
      [@bridge.checked_construct(v__vector3, [])],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.checked_call(v_dimensions, "distanceTo", [
              @equipment_shapes.checked_call(
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(472),
                  @bridge.value(1386),
                  @bridge.value(493),
                ]),
                "multiplyScalar",
                [@bridge.value(0.003)],
              ),
            ]),
            @bridge.value(0.000001),
            ">",
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ST-01 dock must reproduce the TAS300 J1 external dimensions",
          ),
        ]),
      )
    }
    let v_utilities : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("TAS300 three pneumatic connections")],
    )
    for
      item_2020 in @bridge.entries(
        @bridge.list([
          @bridge.value("CDA"),
          @bridge.value("VAC"),
          @bridge.value("EXH"),
        ]),
      ) {
      let v_name : @bridge.V = item_2020
      let v_line : @bridge.V = @bridge.checked_call(
        v_utilities,
        "getObjectByName",
        [
          @bridge.add(
            @bridge.add(@bridge.value("TAS300 "), v_name),
            @bridge.value(" 6 mm tube"),
          ),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_line)), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_line, "scale"), "x"),
                      ) -
                      @bridge.number(@bridge.value(0.018)),
                    ),
                  ]),
                  @bridge.value(0.000001),
                  ">",
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.get(@bridge.get(v_line, "position"), "y"),
                  ]),
                  @bridge.value(0.000001),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "ST-01 dock must show three distinct 6 mm pneumatic connections",
            ),
          ]),
        )
      }
    }
    let v_stage : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Pneumatic docking table"),
    ])
    let v_docked_pod : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Mounted Spectra carrier")],
    )
    let v_pod_door : @bridge.V = @bridge.checked_call(
      v_docked_pod,
      "getObjectByName",
      [@bridge.value("Spectra removable door")],
    )
    let v_fims : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("FIMS door contact plane"),
    ])
    let v_coupled : @bridge.V = @bridge.value(() => {
      @bridge.call(v_root, "updateMatrixWorld", [@bridge.value(true)]) |> ignore
      return @bridge.value(
        @bridge.compare(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.get(
                    @bridge.call(
                      @bridge.construct(v__box3, []),
                      "setFromObject",
                      [v_fims],
                    ),
                    "max",
                  ),
                  "z",
                ),
              ) -
              @bridge.number(
                @bridge.get(
                  @bridge.get(
                    @bridge.call(
                      @bridge.construct(v__box3, []),
                      "setFromObject",
                      [v_pod_door],
                    ),
                    "min",
                  ),
                  "z",
                ),
              ),
            ),
          ]),
          @bridge.value(0.0001),
          "<",
        ),
      )
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.34),
    ])
    |> ignore
    let v_sealed_height : @bridge.V = @bridge.get(
      @bridge.checked_call(v_pod_door, "getWorldPosition", [
        @bridge.checked_construct(v__vector3, []),
      ]),
      "y",
    )
    let v_seated : @bridge.V = @bridge.checked_call(
      v_docked_pod,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.add(
                  @bridge.get(@bridge.get(v_stage, "position"), "z"),
                  @bridge.value(
                    @bridge.number(@bridge.value(70)) *
                    @bridge.number(@bridge.value(0.003)),
                  ),
                ),
              ]),
              @bridge.value(0.000001),
              ">",
            ),
          ),
          () => {
            @bridge.value(!@bridge.truth(@bridge.checked_invoke(v_coupled, [])))
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 70 mm stroke must mate both door faces"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.63),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.checked_invoke(v_coupled, []))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.checked_call(v_pod_door, "getWorldPosition", [
                      @bridge.checked_construct(v__vector3, []),
                    ]),
                    "y",
                  ),
                  @bridge.value(
                    @bridge.number(v_sealed_height) -
                    @bridge.number(@bridge.value(0.7)),
                  ),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @equipment_shapes.checked_call(
                  @bridge.checked_call(v_docked_pod, "getWorldPosition", [
                    @bridge.checked_construct(v__vector3, []),
                  ]),
                  "equals",
                  [v_seated],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ST-01 FIMS must lower both mated doors while the carrier stays seated",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.get(@bridge.get(v_stage, "position"), "z"),
              ]),
              @bridge.value(0.000001),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.checked_call(v_pod_door, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "y",
                      ),
                    ) -
                    @bridge.number(v_sealed_height),
                  ),
                ]),
                @bridge.value(0.000001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must restore both doors before undocking"),
        ]),
      )
    }
    let v_pickup : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("HID pickup and inverter"),
    ])
    let v_field : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Insulated induction conductor")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_field, "length"), @bridge.value(2)),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must show two fixed induction conductors"),
        ]),
      )
    }
    let v_initial_position : @bridge.V = @bridge.checked_call(
      v_pickup,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_fixed_position : @bridge.V = @bridge.checked_call(
      @bridge.get(v_field, @bridge.text(@bridge.value(0))),
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_conductors : @bridge.V = @bridge.checked_call(v_field, "map", [
      @bridge.value((v_cable : @bridge.V) => {
        @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [v_cable])
      }),
    ])
    let v_core : @bridge.V = @bridge.checked_call(v_pickup, "getObjectByName", [
      @bridge.value("Open ferrite core"),
    ])
    let v_winding : @bridge.V = @equipment_shapes.checked_call(
      v_pickup,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Pickup winding")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.25),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(
                          @bridge.checked_call(v_pickup, "getWorldPosition", [
                            @bridge.checked_construct(v__vector3, []),
                          ]),
                          "x",
                        ),
                      ) -
                      @bridge.number(@bridge.get(v_initial_position, "x")),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.52)),
                ),
              ]),
              @bridge.value(0.00001),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @equipment_shapes.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_field, @bridge.text(@bridge.value(0))),
                    "getWorldPosition",
                    [@bridge.checked_construct(v__vector3, [])],
                  ),
                  "equals",
                  [v_fixed_position],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must move the pickup along the fixed feed"),
        ]),
      )
    }
    for
      item_4579 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_core, "children"),
            ]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.checked_call(v_winding, "flatMap", [
                @bridge.value((v_coil : @bridge.V) => {
                  @bridge.get(v_coil, "children")
                }),
              ]),
            ]),
          ]),
        ),
      ) {
      let v_metal : @bridge.V = item_4579
      let v_volume : @bridge.V = @bridge.checked_call(
        @bridge.checked_construct(v__box3, []),
        "setFromObject",
        [v_metal],
      )
      if @bridge.truth(
          @bridge.checked_call(v_conductors, "some", [
            @bridge.value((v_cable : @bridge.V) => {
              @equipment_shapes.call(v_volume, "intersectsBox", [v_cable])
            }),
          ]),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("ST-01 HID air gap closes"),
          ]),
        )
      }
    }
    let v_side_rollers : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Rail side guide roller")],
    )
    let v_faces : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Guide rail contact face")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_tangency : @bridge.V = @bridge.checked_call(v_side_rollers, "every", [
      @bridge.value((v_roller : @bridge.V) => {
        let v_center : @bridge.V = @bridge.call(v_roller, "getWorldPosition", [
          @bridge.construct(v__vector3, []),
        ])
        let v_side : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
          @bridge.get(v_center, "z"),
        ])
        let v_hit : @bridge.V = @bridge.get(
          @bridge.call(
            @bridge.construct(v__raycaster, [
              v_center,
              @bridge.construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(0),
                v_side,
              ]),
              @bridge.value(0),
              @bridge.value(0.18),
            ]),
            "intersectObjects",
            [v_faces],
          ),
          @bridge.text(@bridge.value(0)),
        )
        return @bridge.and_then(
          @bridge.and_then(v_hit, () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_hit, "distance")) -
                    @bridge.number(@bridge.value(0.135)),
                  ),
                ]),
                @bridge.value(0.00001),
                "<",
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.get(@bridge.get(v_roller, "rotation"), "y"),
                ]),
                @bridge.value(0),
                ">",
              ),
            )
          },
        )
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_side_rollers, "length"),
              @bridge.value(4),
            ),
          ),
          () => @bridge.value(!@bridge.truth(v_tangency)),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 side guides must roll against the rail faces"),
        ]),
      )
    }
    let v_cushion : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Jaw docking cushion")],
    )
    let v_foup : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("试验晶圆盒"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.29),
    ])
    |> ignore
    let v_free_height : @bridge.V = @bridge.get(
      @bridge.get(v_cushion, "scale"),
      "y",
    )
    let v_load_height : @bridge.V = @bridge.get(
      @bridge.get(v_foup, "position"),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.555),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_cushion, "scale"), "y"),
              v_free_height,
              ">=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_foup, "position"), "y"),
                v_load_height,
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must compress the pads only after lifting"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.65),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_cushion, "scale"), "y"),
              v_free_height,
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_foup, "position"), "y"),
                v_load_height,
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ST-01 dock must disengage while the still-clamped load descends",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.79),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_foup, "position"), "y"),
            v_load_height,
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ST-01 must place the same load back on the stand"),
        ]),
      )
    }
    let v_windings : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Wound suspension tape")],
    )
    let v_tapes : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Hanging tape span")],
    )
    let v_leads : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Reel-to-roller tape span")],
    )
    let v_gripper : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("抓具总成")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_radius : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_windings, @bridge.text(@bridge.value(0))),
            "scale",
          ),
          "x",
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    let v_initial_length : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_tapes, @bridge.text(@bridge.value(0))), "scale"),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.5),
    ])
    |> ignore
    for
      item_6775 in @bridge.entries(
        @bridge.checked_call(v_windings, "entries", []),
      ) {
      let group_6786 : @bridge.V = item_6775
      let v_i : @bridge.V = @bridge.get(group_6786, "0")
      let v_winding : @bridge.V = @bridge.get(group_6786, "1")
      let v_reeled_radius : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(@bridge.get(v_winding, "scale"), "x")) /
        @bridge.number(@bridge.value(2)),
      )
      let v_spool : @bridge.V = @bridge.get(v_winding, "parent")
      let v_r : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.get(v_leads, @bridge.text(v_i)),
          "localToWorld",
          [
            @bridge.checked_construct(v__vector3, [
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.5))),
              @bridge.value(0),
            ]),
          ],
        ),
        "sub",
        [
          @bridge.checked_call(v_spool, "getWorldPosition", [
            @bridge.checked_construct(v__vector3, []),
          ]),
        ],
      )
      let v_tangent : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.get(v_leads, @bridge.text(v_i)),
          "localToWorld",
          [
            @bridge.checked_construct(v__vector3, [
              @bridge.value(0),
              @bridge.value(0.5),
              @bridge.value(0),
            ]),
          ],
        ),
        "sub",
        [
          @bridge.checked_call(
            @bridge.get(v_leads, @bridge.text(v_i)),
            "localToWorld",
            [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.5))),
                @bridge.value(0),
              ]),
            ],
          ),
        ],
      )
      let v_clamp : @bridge.V = @bridge.checked_call(
        v_gripper,
        "localToWorld",
        [
          @bridge.checked_construct(v__vector3, [
            @bridge.get(@bridge.get(v_spool, "position"), "x"),
            @bridge.value(0.124),
            @bridge.value(0.096),
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(v_reeled_radius, v_radius, ">="),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        @bridge.get(v_spool, "rotation"),
                                        "x",
                                      ),
                                    ) *
                                    @bridge.number(
                                      @bridge.add(v_radius, v_reeled_radius),
                                    ),
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ) -
                            @bridge.number(@bridge.value(0.56)),
                          ),
                        ]),
                        @bridge.value(0.0001),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.checked_call(v_r, "dot", [v_tangent]),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.get(v_tapes, @bridge.text(v_i)),
                        "localToWorld",
                        [
                          @bridge.checked_construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(0.5),
                            @bridge.value(0),
                          ]),
                        ],
                      ),
                      "distanceTo",
                      [v_clamp],
                    ),
                    @bridge.value(0.0001),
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
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_tapes, @bridge.text(v_i)),
                                "scale",
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(v_initial_length),
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.56)),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "ST-01 winding, tangent and hanging spans must agree with the same payout",
            ),
          ]),
        )
      }
    }
  }
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("DP-02")))) {
    let v_transfer : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Tracked transfer wafer")],
    )
    let v_shutter : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Isolation valve blade")],
    )
    let v_fork : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Twin-prong transfer fork"),
    ])
    let v_pins : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Receiving lift pins"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_outside : @bridge.V = @bridge.get(
      @bridge.get(v_fork, "position"),
      "x",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.18),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_shutter, "position"), "y"),
              @bridge.value(0),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_fork, "position"), "x"),
                v_outside,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 valve must open before the fork enters"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.46),
    ])
    |> ignore
    let v_delivered : @bridge.V = @bridge.checked_call(
      @bridge.get(v_transfer, "position"),
      "toArray",
      [],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.56),
    ])
    |> ignore
    let v_picked : @bridge.V = @bridge.checked_call(
      @bridge.get(v_transfer, "position"),
      "toArray",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_picked, @bridge.text(@bridge.value(0))),
                @bridge.get(v_delivered, @bridge.text(@bridge.value(0))),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_picked, @bridge.text(@bridge.value(1))),
                  @bridge.get(v_delivered, @bridge.text(@bridge.value(1))),
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_pins, "position"), "y"),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 pins must lift the delivered wafer"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.81),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_fork, "position"), "x"),
              v_outside,
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_transfer, "position"),
                    "toArray",
                    [],
                  ),
                  "join",
                  [],
                ),
                @bridge.checked_call(v_picked, "join", []),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 wafer must stay on the pins as the fork withdraws",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_pins, "position"), "y"),
                @bridge.value(0),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_shutter, "position"), "y"),
                  @bridge.value(0),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_transfer, "position"), "y"),
                @bridge.get(v_delivered, @bridge.text(@bridge.value(1))),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 wafer must seat after the fork clears"),
        ]),
      )
    }
    let v_forks : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Lift-and-rotate indexing spider"),
    ])
    let v_fixed : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Fixed heated chuck"),
    ])
    let v_ring_carrier : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexed wafer carrier 0")],
    )
    let v_indexed_wafer : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexed wafer 0")],
    )
    let v_floor_with_bore : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Chamber floor with indexer bore")],
    )
    let v_spindle : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexer through-shaft")],
    )
    let v_lift_stage : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexer Z carriage")],
    )
    let v_lead_screw : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexer Z lead screw")],
    )
    let v_rotary_seal : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Axial vacuum bellows")],
    )
    let v_lower_seal : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Moving lower seal flange")],
    )
    let v_theta_stator : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Elevating theta stator")],
    )
    let v_fork_pads : @bridge.V = @equipment_shapes.checked_call(
      @bridge.checked_call(@bridge.get(v_forks, "children"), "find", [
        @bridge.value((v_part : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_part, "name"),
              @bridge.value("Rim-contact lifting fork"),
            ),
          )
        }),
      ]),
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Indexer ring support contact")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_lid : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("QSM shared four-opening top plate"),
    ])
    @bridge.checked_call(v_lid, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    let v_top_ray : @bridge.V = @bridge.value((v_x : @bridge.V, v_z : @bridge.V) => {
      @bridge.construct(v__raycaster, [
        @bridge.call(@bridge.get(v_lid, "parent"), "localToWorld", [
          @bridge.construct(v__vector3, [v_x, @bridge.value(0.4), v_z]),
        ]),
        @bridge.construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(0),
        ]),
        @bridge.value(0),
        @bridge.value(0.4),
      ])
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.checked_call(
            @bridge.list([
              @bridge.list([@bridge.value(0), @bridge.value(1.12)]),
              @bridge.list([@bridge.value(1.12), @bridge.value(0)]),
              @bridge.list([
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1.12))),
              ]),
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1.12))),
                @bridge.value(0),
              ]),
            ]),
            "some",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_10200 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_10200, "0")
                let v_z : @bridge.V = @bridge.get(group_10200, "1")
                @bridge.get(
                  @bridge.call(
                    @bridge.invoke(v_top_ray, [v_x, v_z]),
                    "intersectObject",
                    [v_lid],
                  ),
                  "length",
                )
              }),
            ],
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_top_ray, [
                      @bridge.value(0),
                      @bridge.value(0),
                    ]),
                    "intersectObject",
                    [v_lid],
                  ),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 four showerheads need actual openings in a common lid",
          ),
        ]),
      )
    }
    let v_seated_y : @bridge.V = @bridge.get(
      @bridge.get(v_forks, "position"),
      "y",
    )
    let v_seat_point : @bridge.V = @bridge.checked_call(
      v_indexed_wafer,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_bellows_length : @bridge.V = @bridge.get(
      @bridge.get(v_rotary_seal, "scale"),
      "y",
    )
    let v_fixed_seal_top : @bridge.V = @bridge.get(
      @bridge.checked_call(v_rotary_seal, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ]),
      ]),
      "y",
    )
    @bridge.checked_call(v_fixed, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    let v_fixed_pose : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.get(v_fixed, "matrixWorld"), "toArray", []),
      "join",
      [@bridge.value(",")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.048),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_forks, "position"), "y"),
              v_seated_y,
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.checked_call(v_indexed_wafer, "getWorldPosition", [
                    @bridge.checked_construct(v__vector3, []),
                  ]),
                  "distanceTo",
                  [v_seat_point],
                ),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the landing shoulder must support the wafer while the fork takes up clearance",
          ),
        ]),
      )
    }
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_axial_ray : @bridge.V = @bridge.value((v_x : @bridge.V) => {
      @bridge.construct(v__raycaster, [
        @bridge.call(@bridge.get(v_floor_with_bore, "parent"), "localToWorld", [
          @bridge.construct(v__vector3, [
            v_x,
            @bridge.value(1.147),
            @bridge.value(0),
          ]),
        ]),
        @bridge.construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(0),
        ]),
        @bridge.value(0),
        @bridge.value(0.2),
      ])
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_invoke(v_axial_ray, [@bridge.value(0)]),
              "intersectObject",
              [v_floor_with_bore],
            ),
            "length",
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_axial_ray, [@bridge.value(0.285)]),
                    "intersectObject",
                    [v_floor_with_bore],
                  ),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 shaft must go through an actual chamber opening"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.22),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_forks, "position"), "y"),
              v_seated_y,
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_forks, "rotation"), "y"),
                @bridge.value(0),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 must lift before rotating"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.59),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_forks, "position"), "y"),
              v_seated_y,
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_forks, "rotation"), "y"),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 must turn with the wafer clear of the fixed chucks",
          ),
        ]),
      )
    }
    let v_lift_travel : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.get(v_forks, "position"), "y")) -
      @bridge.number(v_seated_y),
    )
    let v_carrier_bottom : @bridge.V = @bridge.get(
      @bridge.checked_call(v_ring_carrier, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(0.236),
          @bridge.value(0),
        ]),
      ]),
      "y",
    )
    let v_shaft_at : @bridge.V = @bridge.checked_call(
      v_spindle,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.compare(
                                @bridge.checked_call(
                                  @bridge.global("Math"),
                                  "abs",
                                  [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_spindle, "rotation"),
                                          "y",
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_forks, "rotation"),
                                          "y",
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                @bridge.value(0.0001),
                                ">",
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(
                                    @bridge.get(v_theta_stator, "rotation"),
                                    "y",
                                  ),
                                  @bridge.value(0),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.checked_call(
                                  @bridge.global("Math"),
                                  "abs",
                                  [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(v_shaft_at, "y"),
                                      ) -
                                      @bridge.number(v_lift_travel),
                                    ),
                                  ],
                                ),
                                @bridge.value(0.0001),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_call(
                                @bridge.global("Math"),
                                "abs",
                                [
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        @bridge.get(v_lift_stage, "position"),
                                        "y",
                                      ),
                                    ) -
                                    @bridge.number(v_lift_travel),
                                  ),
                                ],
                              ),
                              @bridge.value(0.0001),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "abs",
                              [
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(
                                            @bridge.get(
                                              @bridge.get(
                                                v_lead_screw, "rotation",
                                              ),
                                              "y",
                                            ),
                                          ) *
                                          @bridge.number(@bridge.value(0.049)),
                                        ),
                                      ) /
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(@bridge.value(2)) *
                                          @bridge.number(
                                            @bridge.get(
                                              @bridge.global("Math"),
                                              "PI",
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ) -
                                  @bridge.number(v_lift_travel),
                                ),
                              ],
                            ),
                            @bridge.value(0.0001),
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
                                @bridge.add(
                                  @bridge.get(
                                    @bridge.get(v_rotary_seal, "scale"),
                                    "y",
                                  ),
                                  v_lift_travel,
                                ),
                              ) -
                              @bridge.number(v_bellows_length),
                            ),
                          ]),
                          @bridge.value(0.0001),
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
                              @bridge.get(
                                @bridge.checked_call(
                                  v_rotary_seal,
                                  "localToWorld",
                                  [
                                    @bridge.checked_construct(v__vector3, [
                                      @bridge.value(0),
                                      @bridge.value(1),
                                      @bridge.value(0),
                                    ]),
                                  ],
                                ),
                                "y",
                              ),
                            ) -
                            @bridge.number(v_fixed_seal_top),
                          ),
                        ]),
                        @bridge.value(0.0001),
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
                            @bridge.get(
                              @bridge.checked_call(
                                v_rotary_seal,
                                "localToWorld",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(
                                v_lower_seal,
                                "getWorldPosition",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                              "y",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_fork_pads, "length"),
                    @bridge.value(3),
                  ),
                )
              },
            ),
            () => {
              @bridge.checked_call(v_fork_pads, "some", [
                @bridge.value((v_pad : @bridge.V) => {
                  let v_at : @bridge.V = @bridge.call(
                    v_ring_carrier,
                    "worldToLocal",
                    [
                      @bridge.call(v_pad, "localToWorld", [
                        @bridge.construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(0.5),
                          @bridge.value(0),
                        ]),
                      ]),
                    ],
                  )
                  return @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(@bridge.get(v_at, "y")) -
                              @bridge.number(@bridge.value(0.236)),
                            ),
                          ]),
                          @bridge.value(0.0001),
                          ">",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "hypot", [
                              @bridge.get(v_at, "x"),
                              @bridge.get(v_at, "z"),
                            ]),
                            @bridge.value(0.397),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "hypot", [
                            @bridge.get(v_at, "x"),
                            @bridge.get(v_at, "z"),
                          ]),
                          @bridge.value(0.502),
                          ">",
                        ),
                      )
                    },
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.checked_call(
                                  v_indexed_wafer,
                                  "getWorldPosition",
                                  [@bridge.checked_construct(v__vector3, [])],
                                ),
                                "y",
                              ),
                            ) -
                            @bridge.number(@bridge.value(0.022)),
                          ),
                        ) -
                        @bridge.number(v_carrier_bottom),
                      ),
                    ) -
                    @bridge.number(@bridge.value(0.042)),
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 rings, wafers, fork, drive and seals must maintain their mating geometry during indexing",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(1),
    ])
    |> ignore
    @bridge.checked_call(v_fixed, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_fixed, "matrixWorld"),
                    "toArray",
                    [],
                  ),
                  "join",
                  [@bridge.value(",")],
                ),
                v_fixed_pose,
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_forks, "rotation"), "y"),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ]),
                  @bridge.value(0.001),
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
                      @bridge.get(@bridge.get(v_forks, "position"), "y"),
                    ) -
                    @bridge.number(v_seated_y),
                  ),
                ]),
                @bridge.value(0.001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 must reseat after a quarter turn without moving the chuck",
          ),
        ]),
      )
    }
    let v_destination : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(v_root, "getObjectByName", [
        @bridge.value("Fixed station 2"),
      ]),
      "localToWorld",
      [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(0.3),
          @bridge.value(0),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(
                @bridge.checked_call(v_indexed_wafer, "getWorldPosition", [
                  @bridge.checked_construct(v__vector3, []),
                ]),
                "distanceTo",
                [v_destination],
              ),
              @bridge.value(0.0001),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_rotary_seal, "scale"), "y"),
                    ) -
                    @bridge.number(v_bellows_length),
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the same wafer must seat at the next station as the bellows returns home",
          ),
        ]),
      )
    }
    let v_ceramic : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AlN wafer seat")],
    )
    let v_carrier : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Perforated ceramic heater carrier")],
    )
    let v_heated_wafer : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Tracked heated wafer")],
    )
    let v_bellows : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Sectioned pedestal bellows")],
    )
    let v_circuits : @bridge.V = @bridge.checked_call(
      @bridge.list([@bridge.value(0), @bridge.value(1)]),
      "map",
      [
        @bridge.value((v_i : @bridge.V) => {
          @bridge.call(v_root, "getObjectByName", [
            @bridge.add(@bridge.value("Heater resistive circuit "), v_i),
          ])
        }),
      ],
    )
    let v_tips : @bridge.V = @bridge.checked_call(
      @bridge.list([@bridge.value(0), @bridge.value(1), @bridge.value(2)]),
      "map",
      [
        @bridge.value((v_i : @bridge.V) => {
          @bridge.call(v_root, "getObjectByName", [
            @bridge.add(@bridge.value("Heater lift pin tip "), v_i),
          ])
        }),
      ],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_ceramic, "position"), "y"),
              @bridge.add(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_circuits, @bridge.text(@bridge.value(0))),
                      "parent",
                    ),
                    "position",
                  ),
                  "y",
                ),
                @bridge.value(0.3),
              ),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_circuits, @bridge.text(@bridge.value(0))),
                        "parent",
                      ),
                      "position",
                    ),
                    "y",
                  ),
                  @bridge.value(0.209),
                ),
                @bridge.add(
                  @bridge.get(@bridge.get(v_carrier, "position"), "y"),
                  @bridge.value(0.08),
                ),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the ceramic and buried heater must separate in assembly",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_bellows_home : @bridge.V = @bridge.get(
      @bridge.get(v_bellows, "scale"),
      "y",
    )
    let v_pad_surface : @bridge.V = @bridge.get(
      @bridge.checked_call(v_ceramic, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.066),
        ]),
      ]),
      "y",
    )
    for item_14615 in @bridge.entries(v_tips) {
      let v_tip : @bridge.V = item_14615
      let v_ray : @bridge.V = @bridge.checked_construct(v__raycaster, [
        @bridge.checked_call(
          @bridge.checked_call(v_tip, "getWorldPosition", [
            @bridge.checked_construct(v__vector3, []),
          ]),
          "setY",
          [@bridge.add(v_pad_surface, @bridge.value(0.03))],
        ),
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(0),
        ]),
        @bridge.value(0),
        @bridge.value(0.22),
      ])
      if @bridge.truth(
          @bridge.get(
            @bridge.checked_call(v_ray, "intersectObjects", [
              @bridge.list([v_ceramic, v_carrier]),
            ]),
            "length",
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("DP-02 both ceramic layers need open pin bores"),
          ]),
        )
      }
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.41),
    ])
    |> ignore
    let v_underside : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.checked_call(v_heated_wafer, "getWorldPosition", [
            @bridge.checked_construct(v__vector3, []),
          ]),
          "y",
        ),
      ) -
      @bridge.number(@bridge.value(0.022)),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                v_underside,
                @bridge.add(v_pad_surface, @bridge.value(0.15)),
                "<=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_bellows, "scale"), "y"),
                  @bridge.add(v_bellows_home, @bridge.value(0.15)),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_circuits, "some", [
              @bridge.value((v_trace : @bridge.V) => {
                @bridge.call(
                  @bridge.get(@bridge.get(v_trace, "material"), "emissive"),
                  "getHex",
                  [],
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 pin lift must extend the bellows and keep the separated wafer unheated",
          ),
        ]),
      )
    }
    for item_15271 in @bridge.entries(v_tips) {
      let v_tip : @bridge.V = item_15271
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.checked_call(v_tip, "localToWorld", [
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(0.5),
                          @bridge.value(0),
                        ]),
                      ]),
                      "y",
                    ),
                  ) -
                  @bridge.number(v_underside),
                ),
              ]),
              @bridge.value(0.0001),
              ">",
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("DP-02 each pin must carry the same wafer on its tip"),
          ]),
        )
      }
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.78),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(
                                v_heated_wafer,
                                "getWorldPosition",
                                [@bridge.checked_construct(v__vector3, [])],
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.022)),
                        ),
                      ) -
                      @bridge.number(v_pad_surface),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_bellows, "scale"), "y"),
                    v_bellows_home,
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_circuits, @bridge.text(@bridge.value(0))),
                        "material",
                      ),
                      "emissive",
                    ),
                    "getHex",
                    [],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_circuits, @bridge.text(@bridge.value(1))),
                  "material",
                ),
                "emissive",
              ),
              "getHex",
              [],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the wafer must seat before the first zone energizes",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.9),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.checked_call(v_circuits, "some", [
          @bridge.value((v_trace : @bridge.V) => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.get(v_trace, "material"), "emissive"),
                  "getHex",
                  [],
                ),
              ),
            )
          }),
        ]),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the second heating circuit must turn on independently",
          ),
        ]),
      )
    }
    let v_face : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Perforated showerhead face"),
    ])
    let v_center_dots : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Center plenum tracer")],
    )
    let v_edge_dots : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Edge plenum tracer")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.23),
    ])
    |> ignore
    let v_origin : @bridge.V = @bridge.checked_call(
      v_face,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_hits_face : @bridge.V = @bridge.value((v_x : @bridge.V) => {
      @bridge.value(
        @bridge.compare(
          @bridge.get(
            @bridge.call(
              @bridge.construct(v__raycaster, [
                @bridge.call(@bridge.call(v_origin, "clone", []), "add", [
                  @bridge.construct(v__vector3, [
                    v_x,
                    @bridge.value(0.6),
                    @bridge.value(0),
                  ]),
                ]),
                @bridge.construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(0),
                ]),
              ]),
              "intersectObject",
              [v_face],
            ),
            "length",
          ),
          @bridge.value(0),
          ">",
        ),
      )
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.checked_invoke(v_hits_face, [@bridge.value(0)]),
            () => @bridge.checked_invoke(v_hits_face, [@bridge.value(0.463)]),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(v_hits_face, [@bridge.value(0.4)]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 must have separate center and edge openings"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_center_dots, "every", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ]),
            ),
          ),
          () => {
            @bridge.checked_call(v_edge_dots, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 center supply must start independently"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.52),
    ])
    |> ignore
    let v_emitted : @bridge.V = @bridge.value((
      v_dots : @bridge.V,
      v_lower : @bridge.V,
      v_upper : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.call(v_dots, "filter", [
          @bridge.value((v_dot : @bridge.V) => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_dot, "position"), "y"),
                @bridge.value(-@bridge.number(@bridge.value(0.2))),
                "<",
              ),
            )
          }),
        ]),
        "every",
        [
          @bridge.value((v_dot : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.get(@bridge.get(v_dot, "position"), "x"),
                    @bridge.get(@bridge.get(v_dot, "position"), "z"),
                  ]),
                  v_lower,
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @bridge.get(@bridge.get(v_dot, "position"), "x"),
                      @bridge.get(@bridge.get(v_dot, "position"), "z"),
                    ]),
                    v_upper,
                    "<=",
                  ),
                )
              },
            )
          }),
        ],
      )
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          v_center_dots,
                        ]),
                        @bridge.call(@bridge.global("Array"), "from", [
                          v_edge_dots,
                        ]),
                      ]),
                    ),
                    "every",
                    [
                      @bridge.value((v_dot : @bridge.V) => {
                        @bridge.get(v_dot, "visible")
                      }),
                    ],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_emitted, [
                      v_center_dots,
                      @bridge.value(0),
                      @bridge.value(0.35),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_invoke(v_emitted, [
                    v_edge_dots,
                    @bridge.value(0.45),
                    @bridge.value(0.48),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        v_center_dots,
                      ]),
                      @bridge.call(@bridge.global("Array"), "from", [
                        v_edge_dots,
                      ]),
                    ]),
                  ),
                  "some",
                  [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_dot, "position"), "y"),
                          @bridge.value(-@bridge.number(@bridge.value(0.24))),
                          "<",
                        ),
                      )
                    }),
                  ],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 each active plenum must exhaust through its own outlets",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.77),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.checked_call(v_center_dots, "some", [
            @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
          ]),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_edge_dots, "every", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("DP-02 edge supply must end independently"),
        ]),
      )
    }
    let v_lock : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Single wafer load lock"),
    ])
    let v_air : @bridge.V = @bridge.checked_call(v_lock, "getObjectByName", [
      @bridge.value("Atmosphere-side gate"),
    ])
    let v_vacuum : @bridge.V = @bridge.checked_call(v_lock, "getObjectByName", [
      @bridge.value("Vacuum-side gate"),
    ])
    let v_air_fork : @bridge.V = @bridge.checked_call(
      v_lock,
      "getObjectByName",
      [@bridge.value("Atmosphere-side fork")],
    )
    let v_vacuum_fork : @bridge.V = @bridge.checked_call(
      v_lock,
      "getObjectByName",
      [@bridge.value("Vacuum-side fork")],
    )
    let v_tracked : @bridge.V = @bridge.checked_call(
      v_lock,
      "getObjectByName",
      [@bridge.value("Load lock tracked wafer")],
    )
    let v_plate : @bridge.V = @bridge.checked_call(v_lock, "getObjectByName", [
      @bridge.value("Load lock floor with through ports"),
    ])
    let v_pump : @bridge.V = @equipment_shapes.checked_call(
      v_lock,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Pumpdown trace")],
    )
    let v_vent : @bridge.V = @equipment_shapes.checked_call(
      v_lock,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Vent trace")],
    )
    let v_close : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
      @bridge.value(
        @bridge.compare(
          @bridge.call(@bridge.global("Math"), "abs", [
            @bridge.value(@bridge.number(v_a) - @bridge.number(v_b)),
          ]),
          @bridge.value(0.0001),
          "<",
        ),
      )
    })
    let v_sealed : @bridge.V = @bridge.value(() => {
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_air, "position"), "y"),
            @bridge.value(0),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_vacuum, "position"), "y"),
              @bridge.value(0),
            ),
          )
        },
      )
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.15),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    for
      item_18341 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value(0), @bridge.value(0)]),
          @bridge.list([@bridge.value(0.29), @bridge.value(0.39)]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(0.37),
          ]),
        ]),
      ) {
      let group_18352 : @bridge.V = item_18341
      let v_x : @bridge.V = @bridge.get(group_18352, "0")
      let v_z : @bridge.V = @bridge.get(group_18352, "1")
      let v_port : @bridge.V = @bridge.checked_call(v_lock, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          v_z,
        ]),
      ])
      if @bridge.truth(
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(v__raycaster, [
                v_port,
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(0),
                ]),
              ]),
              "intersectObject",
              [v_plate],
            ),
            "length",
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("DP-02 load lock must have physical through ports"),
          ]),
        )
      }
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_lock, "visible"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_air, "position"), "y"),
                      @bridge.value(-@bridge.number(@bridge.value(0.37))),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_vacuum, "position"), "y"),
                    @bridge.value(0),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_invoke(v_close, [
                    @bridge.get(@bridge.get(v_tracked, "position"), "x"),
                    @bridge.get(@bridge.get(v_air_fork, "position"), "x"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(v_close, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_tracked, "position"), "y"),
                    ) -
                    @bridge.number(@bridge.value(0.022)),
                  ),
                  @bridge.get(@bridge.get(v_air_fork, "position"), "y"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 atmosphere-side wafer must follow its fork through the open door",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.27),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_tracked, "position"), "x"),
                @bridge.value(0),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_tracked, "position"), "y"),
                  @bridge.value(0.022),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_air_fork, "position"), "x"),
                @bridge.value(0),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 fixed pins must support the wafer during withdrawal",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.46),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.checked_invoke(v_sealed, [])),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_pump, "every", [
                      @bridge.value((v_dot : @bridge.V) => {
                        @bridge.get(v_dot, "visible")
                      }),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.checked_call(v_vent, "some", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_tracked, "position"), "y"),
                @bridge.value(0.09),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 pump-down requires both gates to close and the wafer to rest on the raised pedestal",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.8),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_air, "position"), "y"),
                  @bridge.value(0),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_vacuum, "position"), "y"),
                    @bridge.value(-@bridge.number(@bridge.value(0.37))),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_invoke(v_close, [
                    @bridge.get(@bridge.get(v_tracked, "position"), "x"),
                    @bridge.get(@bridge.get(v_vacuum_fork, "position"), "x"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(v_close, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_tracked, "position"), "y"),
                    ) -
                    @bridge.number(@bridge.value(0.022)),
                  ),
                  @bridge.get(@bridge.get(v_vacuum_fork, "position"), "y"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 vacuum-side fork must take the same wafer after pressure match",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.95),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.checked_invoke(v_sealed, []))),
            () => {
              @bridge.checked_call(v_pump, "some", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_vent, "every", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 venting requires the closed chamber and the separate inlet",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.5),
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_lock, "visible")) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 load lock inspection must restore the chamber transfer view on exit",
          ),
        ]),
      )
    }
    let v_continuous : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Wafer through load lock and deposition")],
    )
    let v_film : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Deposited film on tracked wafer"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.135),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_continuous, "visible")),
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_lock, "visible")))
                },
              ),
              () => @bridge.get(v_tracked, "visible"),
            ),
            () => @bridge.get(v_film, "visible"),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_pump, "every", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 only the tracked process wafer may be present during pumpdown",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.4),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.add(
                    @bridge.get(@bridge.get(v_continuous, "position"), "x"),
                    @bridge.value(0.15),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_pins, "position"), "y"),
                  @bridge.value(0.14),
                  "<=",
                ),
              )
            },
          ),
          () => @bridge.get(v_film, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the extended vacuum fork must deliver the tracked wafer to the receiving pins",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.63),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.add(
                    @bridge.get(@bridge.get(v_continuous, "position"), "x"),
                    @bridge.value(0.15),
                  ),
                ]),
                @bridge.value(0.4),
                "<",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_continuous, "position"), "y"),
                  @bridge.value(1.65),
                  "<=",
                ),
              )
            },
          ),
          () => @bridge.get(v_film, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 lift and transfer the same wafer before showing growth",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.89),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_film, "visible"))),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_center_dots, "some", [
                      @bridge.value((v_dot : @bridge.V) => {
                        @bridge.get(v_dot, "visible")
                      }),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_edge_dots, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.get(v_dot, "visible")
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.get(v_continuous, "position"),
                  "distanceTo",
                  [
                    @bridge.checked_construct(v__vector3, [
                      @bridge.value(0.97),
                      @bridge.value(1.48),
                      @bridge.value(1.12),
                    ]),
                  ],
                ),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "DP-02 the indexed wafer must seat beneath the active dual-zone showerhead",
          ),
        ]),
      )
    }
  }
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("PK-11")))) {
    let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_sizes : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_scale : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
            @bridge.call(v_root, "getObjectByName", [v_name]),
          ]),
          "getSize",
          [@bridge.construct(v__vector3, [])],
        ),
        "divideScalar",
        [v_scale],
      )
    })
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.checked_call(
              @bridge.checked_invoke(v_sizes, [
                @bridge.value("DFD6363 1200×1550×1800 body datum"),
                @bridge.value(2.86),
              ]),
              "distanceTo",
              [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(1.2),
                  @bridge.value(1.8),
                  @bridge.value(1.55),
                ]),
              ],
            ),
            @bridge.value(0.00001),
            ">",
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 cabinet body must preserve the DISCO nominal envelope",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.checked_call(
              @bridge.checked_invoke(v_sizes, [
                @bridge.value("AD830Plus 1740×1240×2080 envelope"),
                @bridge.value(2.04),
              ]),
              "distanceTo",
              [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(1.74),
                  @bridge.value(2.08),
                  @bridge.value(1.24),
                ]),
              ],
            ),
            @bridge.value(0.00001),
            ">",
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the AD830 Plus enclosure must preserve the published model dimensions",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("assemble"),
      @bridge.value(1),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_measured_frame : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus 300×102×0.76 leadframe")],
    )
    let v_bearing_face : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus anvil bearing face")],
    )
    let v_receiving_face : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus insert receiving face")],
    )
    let v_rail_shoe : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus rail contact shoe")],
    )
    let v_leadframe_rails : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus leadframe guide rails")],
    )
    let v_y_gap : @bridge.V = @bridge.value((
      v_upper : @bridge.V,
      v_lower : @bridge.V,
    ) => {
      @bridge.value(
        @bridge.number(
          @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
                v_upper,
              ]),
              "min",
            ),
            "y",
          ),
        ) -
        @bridge.number(
          @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.construct(v__box3, []), "setFromObject", [
                v_lower,
              ]),
              "max",
            ),
            "y",
          ),
        ),
      )
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(
                @bridge.checked_invoke(v_sizes, [
                  @bridge.get(v_measured_frame, "name"),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.31)) /
                    @bridge.number(@bridge.value(0.102)),
                  ),
                ]),
                "distanceTo",
                [
                  @bridge.checked_construct(v__vector3, [
                    @bridge.value(0.3),
                    @bridge.value(0.00076),
                    @bridge.value(0.102),
                  ]),
                ],
              ),
              @bridge.value(0.000001),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "max", [
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.checked_invoke(v_y_gap, [
                      v_measured_frame, v_bearing_face,
                    ]),
                  ]),
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.checked_invoke(v_y_gap, [
                      v_bearing_face, v_receiving_face,
                    ]),
                  ]),
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.checked_invoke(v_y_gap, [
                      v_rail_shoe, v_leadframe_rails,
                    ]),
                  ]),
                ]),
                @bridge.value(0.000001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the leadframe, anvil insert and rail shoes must each seat on their support",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.checked_invoke(v_y_gap, [
                        v_measured_frame, v_bearing_face,
                      ]),
                    ) -
                    @bridge.number(@bridge.value(0.32)),
                  ),
                ]),
                @bridge.value(0.000001),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_invoke(v_y_gap, [
                          v_bearing_face, v_receiving_face,
                        ]),
                      ) -
                      @bridge.number(@bridge.value(0.2)),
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
                  @bridge.checked_invoke(v_y_gap, [
                    v_rail_shoe, v_leadframe_rails,
                  ]),
                ]),
                @bridge.value(0.000001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the magnetic insert must separate while its rail shoes remain seated",
          ),
        ]),
      )
    }
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_23320 = true
      while true {
        if first_23320 {
          first_23320 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<=")),
          ) {
          break
        }
        let v_harness : @bridge.V = @bridge.checked_call(
          v_root,
          "getObjectByName",
          [@bridge.add(@bridge.value("AD830Plus service cable bundle "), v_i)],
        )
        let v_tube : @bridge.V = @bridge.checked_call(
          v_harness,
          "getObjectByName",
          [@bridge.value("Visible joined wiring bundle")],
        )
        let v_route : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_tube, "geometry"), "parameters"),
          "path",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(
                    @bridge.checked_call(v_tube, "localToWorld", [
                      @bridge.checked_call(v_route, "getPoint", [
                        @bridge.value(0),
                      ]),
                    ]),
                    "distanceTo",
                    [
                      @bridge.checked_call(
                        @bridge.checked_call(v_harness, "getObjectByName", [
                          @bridge.value("Drive-side plug"),
                        ]),
                        "getWorldPosition",
                        [@bridge.checked_construct(v__vector3, [])],
                      ),
                    ],
                  ),
                  @bridge.value(0.000001),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(
                      @bridge.checked_call(v_tube, "localToWorld", [
                        @bridge.checked_call(v_route, "getPoint", [
                          @bridge.value(1),
                        ]),
                      ]),
                      "distanceTo",
                      [
                        @bridge.checked_call(
                          @bridge.checked_call(v_harness, "getObjectByName", [
                            @bridge.value("Terminal-bank plug"),
                          ]),
                          "getWorldPosition",
                          [@bridge.checked_construct(v__vector3, [])],
                        ),
                      ],
                    ),
                    @bridge.value(0.000001),
                    ">",
                  ),
                )
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "PK-11 each visible AD830 Plus cable bundle must land at both connectors",
              ),
            ]),
          )
        }
      }
    }
    let v_service : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("AD830Plus visible controller service bay")],
    )
    let v_service_index : @bridge.V = @bridge.checked_call(
      v_assemblies,
      "findIndex",
      [
        @bridge.value((v_assembly : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_assembly, "name"),
              @bridge.value("AD830 Plus 维修舱"),
            ),
          )
        }),
      ],
    )
    let v_cable_marker : @bridge.V = @bridge.checked_call(
      v_service,
      "getObjectByName",
      [@bridge.value("AD830Plus visible harness inspection mark")],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @equipment_shapes.checked_call(
                    v_service,
                    "getObjectsByProperty",
                    [
                      @bridge.value("name"),
                      @bridge.value("AD830Plus slotted vertical drive"),
                    ],
                  ),
                  "length",
                ),
                @bridge.value(6),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_service, "getObjectByName", [
                    @bridge.value("AD830Plus four upper metal plugs"),
                  ]),
                ),
              )
            },
          ),
          () => @bridge.get(v_cable_marker, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 must expose the six rear drives and leave the inspection mark off normally",
          ),
        ]),
      )
    }
    let v_seated_z : @bridge.V = @bridge.get(
      @bridge.get(v_service, "position"),
      "z",
    )
    @bridge.checked_invoke(v_animate, [
      v_service_index,
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_service, "position"), "z"),
              @bridge.value(
                @bridge.number(v_seated_z) - @bridge.number(@bridge.value(0.2)),
              ),
              ">=",
            ),
          ),
          () => @bridge.get(v_cable_marker, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 rear service cutaway must move towards the rear viewer for inspection",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      v_service_index,
      @bridge.value("run"),
      @bridge.value(0.55),
    ])
    |> ignore
    let v_tracked_harness : @bridge.V = @bridge.checked_call(
      v_service,
      "getObjectByName",
      [@bridge.value("AD830Plus service cable bundle 4")],
    )
    let v_visible_route : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.get(
          @bridge.checked_call(v_tracked_harness, "getObjectByName", [
            @bridge.value("Visible joined wiring bundle"),
          ]),
          "geometry",
        ),
        "parameters",
      ),
      "path",
    )
    let v_routed_cable_point : @bridge.V = @equipment_shapes.checked_call(
      v_visible_route,
      "getPointAt",
      [@bridge.value(0.3)],
    )
    @bridge.put(
      v_routed_cable_point,
      "z",
      @bridge.value(
        @bridge.number(@bridge.get(v_routed_cable_point, "z")) -
        @bridge.number(@bridge.value(0.043)),
      ),
    )
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_cable_marker, "visible")),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(
                    @bridge.get(v_cable_marker, "position"),
                    "distanceTo",
                    [v_routed_cable_point],
                  ),
                  @bridge.value(0.000001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_service, "position"), "z"),
                v_seated_z,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 inspection mark must follow an actual seated cable curve",
          ),
        ]),
      )
    }
    let v_changer_index : @bridge.V = @bridge.checked_call(
      v_assemblies,
      "findIndex",
      [
        @bridge.value((v_assembly : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_assembly, "name"),
              @bridge.value("DFD6363 自动换刀"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.checked_call(v_root, "getObjectByName", [
          @bridge.value("DFD6363 ABC one-axis cutaway"),
        ]),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 must defer the optional changer until it is inspected",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      v_changer_index,
      @bridge.value("run"),
      @bridge.value(0.19),
    ])
    |> ignore
    let v_changer_spindle : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC exchange spindle")],
    )
    let v_used : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("ABC tracked used blade"),
    ])
    let v_fresh : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("ABC tracked replacement blade"),
    ])
    let v_receiving : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC stocker face 1")],
    )
    let v_replacement : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC stocker face 2")],
    )
    let v_indexed : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC six-position hub-blade stocker")],
    )
    let v_pockets : @bridge.V = @equipment_shapes.checked_call(
      v_indexed,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("ABC spare blade nest")],
    )
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_gap : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(v__box3, []),
              "setFromObject",
              [v_receiving],
            ),
            "min",
          ),
          "x",
        ),
      ) -
      @bridge.number(
        @bridge.get(
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(v__box3, []),
              "setFromObject",
              [
                @bridge.checked_call(v_used, "getObjectByName", [
                  @bridge.value("ABC blade edge"),
                ]),
              ],
            ),
            "max",
          ),
          "x",
        ),
      ),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_used, "parent"), v_changer_spindle),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [v_gap]),
                  @bridge.value(0.00001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_pockets, "length"), @bridge.value(6)),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the first coaxial stocker position must contact the original blade at the spindle",
          ),
        ]),
      )
    }
    for item_26623 in @bridge.entries(v_pockets) {
      let v_pocket : @bridge.V = item_26623
      let v_center : @bridge.V = @bridge.checked_call(
        v_pocket,
        "getWorldPosition",
        [@bridge.checked_construct(v__vector3, [])],
      )
      let v_axis : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(v_pocket, "localToWorld", [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(0),
          ]),
        ]),
        "sub",
        [v_center],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(v_axis, "distanceTo", [
                  @bridge.checked_construct(v__vector3, [
                    @bridge.value(1),
                    @bridge.value(0),
                    @bridge.value(0),
                  ]),
                ]),
                @bridge.value(0.000001),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(@bridge.get(v_center, "y")) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_indexed, "position"),
                                "y",
                              ),
                            ),
                          ),
                          @bridge.get(v_center, "z"),
                        ]),
                      ) -
                      @bridge.number(@bridge.value(0.52)),
                    ),
                  ]),
                  @bridge.value(0.000001),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "PK-11 all six stocker faces must be parallel around the horizontal axis",
            ),
          ]),
        )
      }
    }
    @bridge.checked_invoke(v_animate, [
      v_changer_index,
      @bridge.value("run"),
      @bridge.value(0.48),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_used, "parent"),
                  @bridge.get(v_receiving, "parent"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.get(@bridge.get(v_indexed, "rotation"), "x"),
                    ]),
                    @bridge.value(0.2),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_fresh, "parent"),
                  @bridge.get(v_replacement, "parent"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_changer_spindle, "position"), "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_indexed, "position"), "x"),
                  ) -
                  @bridge.number(@bridge.value(0.26)),
                ),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 index only after the retracted spindle has left the old blade on its pocket",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      v_changer_index,
      @bridge.value("run"),
      @bridge.value(0.76),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_mounting_face : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC spindle seating face")],
    )
    let v_mount_center : @bridge.V = @bridge.checked_call(
      v_changer_spindle,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_fresh_center : @bridge.V = @bridge.checked_call(
      @bridge.get(v_replacement, "parent"),
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_fresh, "parent"),
                    v_changer_spindle,
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_used, "parent"),
                      @bridge.get(v_receiving, "parent"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.add(
                        @bridge.get(@bridge.get(v_indexed, "rotation"), "x"),
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ) /
                          @bridge.number(@bridge.value(3)),
                        ),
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
                  @bridge.checked_call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_mount_center, "y")) -
                      @bridge.number(@bridge.get(v_fresh_center, "y")),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_mount_center, "z")) -
                      @bridge.number(@bridge.get(v_fresh_center, "z")),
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
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(
                            @bridge.checked_construct(v__box3, []),
                            "setFromObject",
                            [
                              @bridge.checked_call(v_fresh, "getObjectByName", [
                                @bridge.value("ABC blade edge"),
                              ]),
                            ],
                          ),
                          "min",
                        ),
                        "x",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(
                            @bridge.checked_construct(v__box3, []),
                            "setFromObject",
                            [v_mounting_face],
                          ),
                          "max",
                        ),
                        "x",
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the indexed stocker must transfer the replacement onto the original spindle axis and seating face",
          ),
        ]),
      )
    }
    let v_tool_check : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("ABC tool-check blocked ray")],
    )
    if @bridge.truth(@bridge.get(v_tool_check, "visible")) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 must defer the tool check until the changer has retracted",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      v_changer_index,
      @bridge.value("run"),
      @bridge.value(0.98),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_ray_origin : @bridge.V = @bridge.checked_call(
      v_tool_check,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    @bridge.put(
      v_ray_origin,
      "z",
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
    )
    |> ignore
    let v_optical_hit : @bridge.V = @bridge.get(
      @bridge.checked_call(
        @bridge.checked_construct(v__raycaster, [
          v_ray_origin,
          @bridge.checked_construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(1),
          ]),
          @bridge.value(0),
          @bridge.value(0.24),
        ]),
        "intersectObject",
        [v_fresh, @bridge.value(true)],
      ),
      @bridge.text(@bridge.value(0)),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_tool_check, "visible"))),
            () => @bridge.value(!@bridge.truth(v_optical_hit)),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(
                            @bridge.checked_construct(v__box3, []),
                            "setFromObject",
                            [v_tool_check],
                          ),
                          "max",
                        ),
                        "z",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_optical_hit, "point"), "z"),
                    ),
                  ),
                ]),
                @bridge.value(0.004),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 replacement blade must interrupt the exposed tool-check beam",
          ),
        ]),
      )
    }
    let v_precision : @bridge.V = @bridge.checked_call(
      v_assemblies,
      "findIndex",
      [
        @bridge.value((v_assembly : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_assembly, "name"),
              @bridge.value("DFD6363 标称轴行程"),
            ),
          )
        }),
      ],
    )
    let v_feed_table : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("DFD6363 X cutting table")],
    )
    let v_indexing_head : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("DFD6363 Y1 indexing head")],
    )
    let v_spindle_carriage : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("DFD6363 Z1 spindle carriage")],
    )
    let v_rotary_datum : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("DFD6363 theta table")],
    )
    let v_position_at : @bridge.V = @bridge.value((
      v_node : @bridge.V,
      v_axis : @bridge.V,
      v_p : @bridge.V,
    ) => {
      @bridge.invoke(v_animate, [v_precision, @bridge.value("run"), v_p])
      |> ignore
      return @bridge.get(@bridge.get(v_node, "position"), @bridge.text(v_axis))
    })
    let v_rated_travel : @bridge.V = @bridge.list([
      @bridge.list([
        v_feed_table,
        @bridge.value("z"),
        @bridge.value(0.06),
        @bridge.value(0.3),
        @bridge.value(0.31),
      ]),
      @bridge.list([
        v_indexing_head,
        @bridge.value("x"),
        @bridge.value(0.38),
        @bridge.value(0.59),
        @bridge.value(0.31),
      ]),
      @bridge.list([
        v_spindle_carriage,
        @bridge.value("y"),
        @bridge.value(0.73),
        @bridge.value(0.89),
        @bridge.value(0.0147),
      ]),
    ])
    for item_29610 in @bridge.entries(v_rated_travel) {
      let group_29621 : @bridge.V = item_29610
      let v_node : @bridge.V = @bridge.get(group_29621, "0")
      let v_axis : @bridge.V = @bridge.get(group_29621, "1")
      let v_from : @bridge.V = @bridge.get(group_29621, "2")
      let v_to : @bridge.V = @bridge.get(group_29621, "3")
      let v_metres : @bridge.V = @bridge.get(group_29621, "4")
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.checked_invoke(v_position_at, [
                            v_node, v_axis, v_to,
                          ]),
                        ) -
                        @bridge.number(
                          @bridge.checked_invoke(v_position_at, [
                            v_node, v_axis, v_from,
                          ]),
                        ),
                      ),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_metres) *
                      @bridge.number(@bridge.value(4)),
                    ),
                  ),
                ),
              ]),
              @bridge.value(1.0e-7),
              ">",
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "PK-11 DFD6363 must reproduce its published axis travel",
            ),
          ]),
        )
      }
    }
    @bridge.checked_invoke(v_animate, [
      v_precision,
      @bridge.value("run"),
      @bridge.value(0.89),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_rotary_datum, "rotation"), "y"),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(380)) *
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ),
                        ),
                      ) /
                      @bridge.number(@bridge.value(180)),
                    ),
                  ),
                ),
              ]),
              @bridge.value(1.0e-7),
              ">",
            ),
          ),
          () => {
            @bridge.checked_call(
              @bridge.list([@bridge.value(1), @bridge.value(2)]),
              "some",
              [
                @bridge.value((v_index : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(
                                @bridge.call(
                                  @bridge.construct(v__box3, []),
                                  "setFromObject",
                                  [
                                    @bridge.call(v_root, "getObjectByName", [
                                      @bridge.add(
                                        @bridge.value(
                                          "DFD6363 2-inch dicing wheel ",
                                        ),
                                        v_index,
                                      ),
                                    ]),
                                  ],
                                ),
                                "min",
                              ),
                              "y",
                            ),
                          ) -
                          @bridge.number(@bridge.value(0.779)),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 rated theta range and both blades must agree with the model wafer datum",
          ),
        ]),
      )
    }
    let v_theta : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing theta rotor"),
    ])
    let v_shaft : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Bored fixed vacuum shaft"),
    ])
    let v_seal : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Seal plate through port"),
    ])
    let v_porcelain : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing ceramic face with open pores")],
    )
    let v_carrier : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing film-frame carrier")],
    )
    let v_indexed_wafer : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing indexed wafer")],
    )
    let v_saw_clear : @bridge.V = @bridge.value(() => {
      @bridge.call(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
        "every",
        [
          @bridge.value((v_side : @bridge.V) => {
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.call(
                        @bridge.call(v_root, "getObjectByName", [
                          @bridge.add(@bridge.value("Dicing blade "), v_side),
                        ]),
                        "getWorldPosition",
                        [@bridge.construct(v__vector3, [])],
                      ),
                      "y",
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.36)),
                ),
                @bridge.add(
                  @bridge.get(
                    @bridge.call(v_indexed_wafer, "localToWorld", [
                      @bridge.construct(v__vector3, [
                        @bridge.value(0),
                        @bridge.value(0),
                        @bridge.value(0.038),
                      ]),
                    ]),
                    "y",
                  ),
                  @bridge.value(0.04),
                ),
                ">",
              ),
            )
          }),
        ],
      )
    })
    let v_motor_stator : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing stationary torque motor stator")],
    )
    let v_motor_magnets : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing rotating torque motor magnets")],
    )
    let v_fluid : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing rotating suction paths"),
    ])
    let v_conduit : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Fixed rotary vacuum feed")],
    )
    let v_pad : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing frame contact pad 1"),
    ])
    let v_ring_frame : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Stainless dicing frame")],
    )
    let v_sealed : @bridge.V = @bridge.checked_construct(v__vector3, [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(1))),
      @bridge.value(0),
    ])
    let v_probe : @bridge.V = @bridge.value((
      v_x : @bridge.V,
      v_z : @bridge.V,
      v_y : @bridge.V,
    ) => {
      @bridge.construct(v__raycaster, [
        @bridge.call(v_theta, "localToWorld", [
          @bridge.construct(v__vector3, [v_x, v_y, v_z]),
        ]),
        v_sealed,
        @bridge.value(0),
        @bridge.value(0.42),
      ])
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("assemble"),
      @bridge.value(0.14),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_carrier, "position"), "y"),
                      @bridge.value(0.45),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_porcelain, "parent"),
                            "position",
                          ),
                          "y",
                        ),
                        @bridge.value(0.32),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_seal, "parent"), "position"),
                        "y",
                      ),
                      @bridge.value(0.08),
                      "<",
                    ),
                  )
                },
              ),
              () => @bridge.get(v_fluid, "visible"),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_pad, "parent"), "rotation"),
                    "y",
                  ),
                  @bridge.value(1.4),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.checked_invoke(v_saw_clear, [])),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 assembly must separate the tape frame, porous face and rotary seal with suction off",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.19),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_pad, "parent"), "rotation"),
                    "y",
                  ),
                  @bridge.value(0.001),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_pad, "parent"), "position"),
                      "y",
                    ),
                    @bridge.value(0),
                    "<=",
                  ),
                )
              },
            ),
            () => @bridge.get(v_fluid, "visible"),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_carrier, "position"), "y"),
                @bridge.value(0),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the jaw must swing over the seated frame before lowering into contact",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_fluid, "visible"))),
                  () => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_invoke(v_probe, [
                          @bridge.value(0),
                          @bridge.value(0),
                          @bridge.value(0.4),
                        ]),
                        "intersectObjects",
                        [@bridge.list([v_porcelain, v_shaft, v_seal])],
                      ),
                      "length",
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_probe, [
                        @bridge.value(0),
                        @bridge.value(0.51),
                        @bridge.value(0.4),
                      ]),
                      "intersectObject",
                      [v_porcelain],
                    ),
                    "length",
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_invoke(v_probe, [
                          @bridge.value(0.071),
                          @bridge.value(0),
                          @bridge.value(0.37),
                        ]),
                        "intersectObject",
                        [v_shaft],
                      ),
                      "length",
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_probe, [
                        @bridge.value(0.061),
                        @bridge.value(0.3),
                        @bridge.value(0.4),
                      ]),
                      "intersectObject",
                      [v_porcelain],
                    ),
                    "length",
                  ),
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
                        @bridge.checked_call(v_pad, "localToWorld", [
                          @bridge.checked_construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(-@bridge.number(@bridge.value(0.5))),
                            @bridge.value(0),
                          ]),
                        ]),
                        "y",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.checked_call(v_ring_frame, "localToWorld", [
                          @bridge.checked_construct(v__vector3, [
                            @bridge.value(0),
                            @bridge.value(0.344),
                            @bridge.value(0),
                          ]),
                        ]),
                        "y",
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 actual suction bores and frame-pad contact must align in the fitted chuck",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.452),
    ])
    |> ignore
    let v_fixed_pose : @bridge.V = @bridge.checked_call(
      v_conduit,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_fixed_direction : @bridge.V = @equipment_shapes.checked_call(
      v_motor_stator,
      "getWorldQuaternion",
      [
        @bridge.checked_call(
          @bridge.get(v_motor_stator, "quaternion"),
          "clone",
          [],
        ),
      ],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.51),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_theta, "rotation"), "y"),
                          @bridge.value(0.2),
                          "<=",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_theta, "rotation"), "y"),
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(@bridge.global("Math"), "PI"),
                                  ) /
                                  @bridge.number(@bridge.value(2)),
                                ),
                              ) -
                              @bridge.number(@bridge.value(0.2)),
                            ),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_motor_magnets, "parent"),
                          v_theta,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_fluid, "visible")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_carrier, "position"), "y"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.checked_invoke(v_saw_clear, [])),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(v_fixed_pose, "distanceTo", [
                    @bridge.checked_call(v_conduit, "getWorldPosition", [
                      @bridge.checked_construct(v__vector3, []),
                    ]),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @equipment_shapes.checked_call(v_fixed_direction, "angleTo", [
                  @equipment_shapes.checked_call(
                    v_motor_stator,
                    "getWorldQuaternion",
                    [
                      @bridge.checked_call(
                        @bridge.get(v_motor_stator, "quaternion"),
                        "clone",
                        [],
                      ),
                    ],
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 theta indexing must keep the stator and suction feed fixed at the carriage datum",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.69),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_theta, "rotation"), "y"),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ) /
                        @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_fluid, "visible"))),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.checked_call(v_conduit, "getWorldPosition", [
                        @bridge.checked_construct(v__vector3, []),
                      ]),
                      "z",
                    ),
                  ) -
                  @bridge.number(@bridge.get(v_fixed_pose, "z")),
                ),
                @bridge.value(0.54),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 second traverse must use the orthogonal wafer streets under suction",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.975),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_fluid, "visible"), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_carrier, "position"), "y"),
                @bridge.value(0),
                "<=",
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.get(@bridge.get(v_pad, "parent"), "rotation"),
                  "y",
                ),
                @bridge.value(1.4),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 release the suction and clear the clamps before lifting the tape frame",
          ),
        ]),
      )
    }
    let v_emitter : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Blade setup emitter path")],
    )
    let v_receiver : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Blade setup receiver path")],
    )
    let v_spindle : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing rotating shaft -1")],
    )
    let v_blade : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing blade -1"),
    ])
    let v_stator : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing motor stator -1"),
    ])
    let v_coolant : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dicing coolant jets -1")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_spindle, "position"), "x"),
                @bridge.value(-@bridge.number(@bridge.value(0.6))),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_stator, "parent"),
                  @bridge.get(v_spindle, "parent"),
                ),
              )
            },
          ),
          () => @bridge.get(v_coolant, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 dry assembly must reveal the shaft outside the motor stator",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_emitter, "visible"))),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_receiver, "visible")))
            },
          ),
          () => @bridge.get(v_coolant, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 must show the uninterrupted beam in the dry setup",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.17),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_emitter, "visible"))),
          () => @bridge.get(v_receiver, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 must interrupt only the receiver side when the blade enters the beam",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.35),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_emitter, "visible"), () => {
          @bridge.get(v_receiver, "visible")
        }),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("PK-11 calibration must end before cutting"),
        ]),
      )
    }
    let v_mark : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Dicing kerf witness -1"),
    ])
    for
      item_35253 in @bridge.entries(
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.29),
          @bridge.value(0.31),
          @bridge.value(0.35),
        ]),
      ) {
      let v_p : @bridge.V = item_35253
      @bridge.checked_invoke(v_animate, [
        @bridge.value(1),
        @bridge.value("run"),
        v_p,
      ])
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.checked_invoke(v_saw_clear, [])),
              ),
              () => @bridge.get(v_mark, "visible"),
            ),
            () => {
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_p, @bridge.value(0.35))),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_coolant, "visible")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(@bridge.get(v_spindle, "rotation"), "x"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  )
                },
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "PK-11 both blades must clear the wafer until spindle rotation and prewet",
            ),
          ]),
        )
      }
    }
    let v_stator_rotation : @bridge.V = @equipment_shapes.checked_call(
      v_stator,
      "getWorldQuaternion",
      [@bridge.checked_call(@bridge.get(v_stator, "quaternion"), "clone", [])],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.72),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_mark, "visible"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_coolant, "visible")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_spindle, "position"), "x"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.get(@bridge.get(v_spindle, "rotation"), "x"),
                    ]),
                    @bridge.value(1),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_blade, "parent"), v_spindle),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @equipment_shapes.checked_call(
                  @equipment_shapes.checked_call(
                    v_stator,
                    "getWorldQuaternion",
                    [
                      @bridge.checked_call(
                        @bridge.get(v_stator, "quaternion"),
                        "clone",
                        [],
                      ),
                    ],
                  ),
                  "angleTo",
                  [v_stator_rotation],
                ),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 only the spindle and blade should turn while the stator supplies cutting fluid",
          ),
        ]),
      )
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_36040 = true
      while true {
        if first_36040 {
          first_36040 = false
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
        let v_jet : @bridge.V = @bridge.checked_call(
          v_root,
          "getObjectByName",
          [@bridge.add(@bridge.value("Dicing coolant stream -1 "), v_i)],
        )
        let v_target : @bridge.V = @bridge.checked_call(
          v_blade,
          "worldToLocal",
          [
            @bridge.checked_call(v_jet, "localToWorld", [
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ]),
          ],
        )
        let v_radius : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "hypot",
          [@bridge.get(v_target, "y"), @bridge.get(v_target, "z")],
        )
        if @bridge.truth(
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_i, @bridge.value(2), "<")),
              ) {
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_target, "x")) -
                        @bridge.number(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(v_i, @bridge.value(0)),
                              ),
                            ) {
                            @bridge.value(-@bridge.number(@bridge.value(0.018)))
                          } else {
                            @bridge.value(0.018)
                          },
                        ),
                      ),
                    ]),
                    @bridge.value(0.0001),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_radius, @bridge.value(0.36), ">"),
                  )
                },
              )
            } else {
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.get(v_target, "x"),
                    ]),
                    @bridge.value(0.0001),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(v_radius) -
                          @bridge.number(@bridge.value(0.36)),
                        ),
                      ]),
                      @bridge.value(0.0001),
                      ">",
                    ),
                  )
                },
              )
            },
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "PK-11 coolant must land on each blade face and cutting fluid on its rim",
              ),
            ]),
          )
        }
      }
    }
    let v_engaged_height : @bridge.V = @bridge.get(
      @bridge.checked_call(v_spindle, "getWorldPosition", [
        @bridge.checked_construct(v__vector3, []),
      ]),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.55),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_coolant, "visible"), () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.checked_call(v_spindle, "getWorldPosition", [
                  @bridge.checked_construct(v__vector3, []),
                ]),
                "y",
              ),
              @bridge.add(v_engaged_height, @bridge.value(0.04)),
              "<=",
            ),
          )
        }),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the blade must lift and stop spraying as the table leaves the cutting area",
          ),
        ]),
      )
    }
    let v_tape : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Flexible dicing tape"),
    ])
    let v_specimen : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Tracked picked bare die")],
    )
    let v_nozzle : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("真空吸针"),
    ])
    let v_witness : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Die pickup vacuum witness")],
    )
    let v_vertices : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_tape, "geometry"), "attributes"),
      "position",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_collet : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("AD830Plus through-bored rotary collet"),
    ])
    @bridge.checked_call(v_collet, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    let v_collet_ray : @bridge.V = @bridge.value((v_x : @bridge.V) => {
      @bridge.construct(v__raycaster, [
        @bridge.call(v_nozzle, "localToWorld", [
          @bridge.construct(v__vector3, [
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.4))),
            @bridge.value(0),
          ]),
        ]),
        @bridge.construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ]),
      ])
    })
    let v_annular_contact : @bridge.V = @bridge.get(
      @bridge.checked_call(
        @bridge.checked_invoke(v_collet_ray, [@bridge.value(0.022)]),
        "intersectObject",
        [v_collet],
      ),
      @bridge.text(@bridge.value(0)),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_collet_ray, [@bridge.value(0)]),
                    "intersectObject",
                    [v_collet],
                  ),
                  "length",
                ),
                @bridge.value(0),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_annular_contact)),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.get(v_annular_contact, "point"),
                  "distanceTo",
                  [
                    @bridge.checked_call(v_nozzle, "localToWorld", [
                      @bridge.checked_construct(v__vector3, [
                        @bridge.value(0.022),
                        @bridge.value(-@bridge.number(@bridge.value(0.285))),
                        @bridge.value(0),
                      ]),
                    ]),
                  ],
                ),
                @bridge.value(0.000001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 the rotary collet must have an open axial bore and an annular pickup face",
          ),
        ]),
      )
    }
    let v_flat : @bridge.V = @bridge.checked_call(v_vertices, "getY", [
      @bridge.value(0),
    ])
    let v_outer : @bridge.V = @bridge.checked_call(v_vertices, "getY", [
      @bridge.value(
        @bridge.number(@bridge.get(v_vertices, "count")) -
        @bridge.number(@bridge.value(1)),
      ),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.2),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(v_vertices, "getY", [@bridge.value(0)]),
                @bridge.add(v_flat, @bridge.value(0.06)),
                "<=",
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(v_vertices, "getY", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_vertices, "count")) -
                      @bridge.number(@bridge.value(1)),
                    ),
                  ]),
                  v_outer,
                ),
              )
            },
          ),
          () => @bridge.get(v_witness, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "PK-11 ejector must lift only the tape inside the vacuum ring before pickup",
          ),
        ]),
      )
    }
    for
      item_38196 in @bridge.entries(
        @bridge.list([@bridge.value(0.225), @bridge.value(0.55)]),
      ) {
      let v_phase : @bridge.V = item_38196
      @bridge.checked_invoke(v_animate, [
        @bridge.value(3),
        @bridge.value("run"),
        v_phase,
      ])
      |> ignore
      let v_tip : @bridge.V = @bridge.checked_call(v_nozzle, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.285))),
          @bridge.value(0),
        ]),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_witness, "visible"))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(v_tip, "distanceTo", [
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.get(v_specimen, "position"),
                        "clone",
                        [],
                      ),
                      "add",
                      [
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(0.02),
                          @bridge.value(0),
                        ]),
                      ],
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "PK-11 same die must meet and follow the nozzle without a jump",
            ),
          ]),
        )
      }
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.9),
    ])
    |> ignore
    v_target.val = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("封装基板导轨"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_call(v_vertices, "getY", [
                          @bridge.value(0),
                        ]),
                      ) -
                      @bridge.number(v_flat),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              ),
              () => @bridge.get(v_witness, "visible"),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_specimen, "position"), "x"),
                      ) -
                      @bridge.number(
                        @bridge.get(@bridge.get(v_target.val, "position"), "x"),
                      ),
                    ),
                  ]),
                  @bridge.value(0.0001),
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
                      @bridge.get(@bridge.get(v_specimen, "position"), "z"),
                    ) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_target.val, "position"), "z"),
                    ),
                  ),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("PK-11 must leave the released die on the substrate"),
        ]),
      )
    }
  }
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("ET-04")))) {
    let v_window : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Etch dielectric window"),
    ])
    let v_view_port : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Kiyo optical emission viewport")],
    )
    @bridge.checked_call(v_view_port, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(true),
    ])
    |> ignore
    let v_view_from_chamber : @bridge.V = @bridge.checked_call(
      v_view_port,
      "localToWorld",
      [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.14))),
          @bridge.value(0),
        ]),
      ],
    )
    let v_emission_direction : @bridge.V = @equipment_shapes.checked_call(
      @bridge.checked_call(
        @bridge.checked_call(v_view_port, "localToWorld", [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(0.24),
            @bridge.value(0),
          ]),
        ]),
        "sub",
        [v_view_from_chamber],
      ),
      "normalize",
      [],
    )
    let v_entrance : @bridge.V = @bridge.get(
      @bridge.checked_call(
        @bridge.checked_construct(v__raycaster, [
          v_view_from_chamber,
          v_emission_direction,
          @bridge.value(0),
          @bridge.value(0.45),
        ]),
        "intersectObject",
        [v_view_port, @bridge.value(true)],
      ),
      @bridge.text(@bridge.value(0)),
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_entrance, "object"), "name"),
            @bridge.value("Quartz viewport window"),
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 optical emission must enter through the open viewport and meet quartz before the receiver",
          ),
        ]),
      )
    }
    let v_plasma : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Etch plasma below window"),
    ])
    let v_antenna : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("TCP antenna assembly")],
    )
    let v_buses : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("TCP coax and return connections"),
    ])
    let v_inner_fixed : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Inner branch C5 fixed electrode bank")],
    )
    let v_inner_moving : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Inner branch C5 moving electrode bank")],
    )
    let v_outer_moving : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Outer branch C4 moving electrode bank")],
    )
    let v_match_bellows : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Inner branch C5 vacuum bellows")],
    )
    let v_windings : @bridge.V = @bridge.checked_call(
      @bridge.list([@bridge.value("Inner"), @bridge.value("Outer")]),
      "map",
      [
        @bridge.value((v_zone : @bridge.V) => {
          @bridge.call(
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
            "map",
            [
              @bridge.value((v_i : @bridge.V) => {
                @bridge.call(v_root, "getObjectByName", [
                  @bridge.add(
                    @bridge.add(v_zone, @bridge.value(" TCP winding ")),
                    v_i,
                  ),
                ])
              }),
            ],
          )
        }),
      ],
    )
    let v_signals : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(v_windings, "flat", []),
      "map",
      [
        @bridge.value((v_winding : @bridge.V) => {
          @bridge.call(v_winding, "getObjectByName", [
            @bridge.add(
              @bridge.get(v_winding, "name"),
              @bridge.value(" current witness"),
            ),
          ])
        }),
      ],
    )
    for item_40452 in @bridge.entries(v_windings) {
      let v_pairs : @bridge.V = item_40452
      for
        item_40494 in @bridge.entries(
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0.35),
            @bridge.value(0.75),
            @bridge.value(1),
          ]),
        ) {
        let v_t : @bridge.V = item_40494
        let v_points : @bridge.V = @bridge.checked_call(v_pairs, "map", [
          @bridge.value((v_winding : @bridge.V) => {
            @bridge.call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_winding, "children"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "geometry",
                  ),
                  "parameters",
                ),
                "path",
              ),
              "getPoint",
              [v_t],
            )
          }),
        ])
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_points, @bridge.text(@bridge.value(0))),
                    "add",
                    [@bridge.get(v_points, @bridge.text(@bridge.value(1)))],
                  ),
                  "length",
                  [],
                ),
                @bridge.value(0.0001),
                ">",
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "ET-04 each zone must have two interleaved, diametrically opposed spirals",
              ),
            ]),
          )
        }
      }
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    let v_separated_y : @bridge.V = @bridge.get(
      @bridge.get(v_antenna, "position"),
      "y",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_buses, "visible"), () => {
            @bridge.get(v_plasma, "visible")
          }),
          () => {
            @bridge.checked_call(v_signals, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 assembly must open the RF stack with power off"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_buses, "visible"))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_antenna, "position"), "y"),
                    v_separated_y,
                    ">=",
                  ),
                )
              },
            ),
            () => @bridge.get(v_plasma, "visible"),
          ),
          () => {
            @bridge.checked_call(v_signals, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 RF paths must remain off until the demo starts"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.54),
    ])
    |> ignore
    let v_inner_first : @bridge.V = @bridge.get(
      @bridge.get(v_inner_moving, "position"),
      "y",
    )
    let v_outer_first : @bridge.V = @bridge.get(
      @bridge.get(v_outer_moving, "position"),
      "y",
    )
    let v_inner_stationary : @bridge.V = @bridge.checked_call(
      v_inner_fixed,
      "getWorldPosition",
      [@bridge.checked_construct(v__vector3, [])],
    )
    let v_bellows_lid : @bridge.V = @bridge.add(
      @bridge.get(@bridge.get(v_match_bellows, "position"), "y"),
      @bridge.get(@bridge.get(v_match_bellows, "scale"), "y"),
    )
    let v_bellows_stroke : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.get(v_match_bellows, "position"), "y")) -
      @bridge.number(v_inner_first),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_plasma, "visible"))),
              () => {
                @bridge.checked_call(v_signals, "some", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_dot, "visible")))
                  }),
                ])
              },
            ),
            () => {
              @bridge.value(@bridge.compare(v_inner_first, v_outer_first, ">="))
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @bridge.get(
                    @bridge.checked_call(v_plasma, "getWorldPosition", [
                      @bridge.checked_construct(v__vector3, []),
                    ]),
                    "y",
                  ),
                  @bridge.value(0.11),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.checked_call(v_window, "getWorldPosition", [
                        @bridge.checked_construct(v__vector3, []),
                      ]),
                      "y",
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.0795)),
                ),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 coils must couple across the dielectric window with separate tuning",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.85),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_inner_moving, "position"), "y"),
                    v_inner_first,
                    "<=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_outer_moving, "position"), "y"),
                      v_outer_first,
                      ">=",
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
                          @bridge.add(
                            @bridge.get(
                              @bridge.get(v_match_bellows, "position"),
                              "y",
                            ),
                            @bridge.get(
                              @bridge.get(v_match_bellows, "scale"),
                              "y",
                            ),
                          ),
                        ) -
                        @bridge.number(v_bellows_lid),
                      ),
                    ]),
                    @bridge.value(0.0001),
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
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_match_bellows, "position"),
                              "y",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_inner_moving, "position"),
                              "y",
                            ),
                          ),
                        ),
                      ) -
                      @bridge.number(v_bellows_stroke),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.checked_call(v_inner_fixed, "getWorldPosition", [
                    @bridge.checked_construct(v__vector3, []),
                  ]),
                  "distanceTo",
                  [v_inner_stationary],
                ),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 tuning must adjust only the moving electrode bank in each capacitor",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.96),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_plasma, "visible"), () => {
          @bridge.checked_call(v_signals, "some", [
            @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
          ])
        }),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 plasma and traces must turn off at cycle end"),
        ]),
      )
    }
    let v_fixed : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Fixed confinement ring"),
    ])
    let v_rotating : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indexed pressure control ring")],
    )
    let v_witness : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Confinement exhaust tracer")],
    )
    let v_test_ray : @bridge.V = @bridge.checked_construct(v__raycaster, [
      @bridge.checked_construct(v__vector3, [
        @bridge.value(0.38),
        @bridge.value(1.5),
        @bridge.value(1.13),
      ]),
      @bridge.checked_construct(v__vector3, [
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(0),
      ]),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_fixed_pose : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.get(v_fixed, "matrixWorld"), "toArray", []),
      "join",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_witness, "visible"))),
          () => {
            @bridge.get(
              @bridge.checked_call(v_test_ray, "intersectObjects", [
                @bridge.list([v_fixed, v_rotating]),
              ]),
              "length",
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 aligned slots must be physically open"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.5),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_witness, "visible"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.get(v_fixed, "matrixWorld"),
                      "toArray",
                      [],
                    ),
                    "join",
                    [],
                  ),
                  v_fixed_pose,
                ),
              )
            }),
            () => {
              @bridge.get(
                @bridge.checked_call(v_test_ray, "intersectObject", [v_fixed]),
                "length",
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(v_test_ray, "intersectObject", [
                    v_rotating,
                  ]),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 lower ring must occlude the fixed slot"),
        ]),
      )
    }
    let v_wafer : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Etch transfer wafer"),
    ])
    let v_gate : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Etch isolation valve blade"),
    ])
    let v_fork : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Etch load fork"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_outside : @bridge.V = @bridge.get(
      @bridge.get(v_fork, "position"),
      "x",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.2),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_gate, "position"), "y"),
              @bridge.value(0),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_fork, "position"), "x"),
                v_outside,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 gate must open before loading"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.57),
    ])
    |> ignore
    let v_received : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.get(v_wafer, "position"), "toArray", []),
      "join",
      [],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.78),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_fork, "position"), "x"),
                v_outside,
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.get(v_wafer, "position"),
                      "toArray",
                      [],
                    ),
                    "join",
                    [],
                  ),
                  v_received,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_gate, "position"), "y"),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 pins must hold the same wafer until the fork clears",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_wafer, "position"), "x"),
                @bridge.value(0.38),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_wafer, "position"), "y"),
                  @bridge.value(1.335),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_gate, "position"), "y"),
                @bridge.value(0),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 must seat the wafer and close the valve"),
        ]),
      )
    }
    let v_chuck : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Electrostatic chuck"),
    ])
    let v_puck : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Perforated ceramic puck"),
    ])
    let v_dielectric : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Dielectric face with lift-pin and helium bores")],
    )
    let v_cover : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Bored aluminum cold plate cover"),
    ])
    let v_pins : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("ESC ceramic lift pin")],
    )
    let v_lift_ring : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Common lift ring")],
    )
    let v_cold_plate_base : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Cold plate base and pin passages")],
    )
    let v_electrodes : @bridge.V = @bridge.checked_call(
      @bridge.list([@bridge.value("Inner"), @bridge.value("Outer")]),
      "map",
      [
        @bridge.value((v_zone : @bridge.V) => {
          @bridge.call(v_root, "getObjectByName", [
            @bridge.add(v_zone, @bridge.value(" clamping electrode")),
          ])
        }),
      ],
    )
    let v_gas_zones : @bridge.V = @bridge.checked_call(
      @bridge.list([@bridge.value("Inner"), @bridge.value("Outer")]),
      "map",
      [
        @bridge.value((v_zone : @bridge.V) => {
          @equipment_shapes.call(v_root, "getObjectsByProperty", [
            @bridge.value("name"),
            @bridge.add(v_zone, @bridge.value(" helium surface tracer")),
          ])
        }),
      ],
    )
    let v_coolant : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Liquid coolant tracer")],
    )
    let v_sealed : @bridge.V = @bridge.value((
      v_port_x : @bridge.V,
      v_port_z : @bridge.V,
    ) => {
      let v_ray : @bridge.V = @bridge.construct(v__raycaster, [
        @bridge.call(v_chuck, "localToWorld", [
          @bridge.construct(v__vector3, [
            v_port_x,
            @bridge.value(0.17),
            v_port_z,
          ]),
        ]),
        @bridge.construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(0),
        ]),
        @bridge.value(0),
        @bridge.value(0.3),
      ])
      return @bridge.value(
        !@bridge.equal(
          @bridge.get(
            @bridge.call(v_ray, "intersectObjects", [
              @bridge.list([v_dielectric, v_cover]),
            ]),
            "length",
          ),
          @bridge.value(0),
        ),
      )
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("assemble"),
      @bridge.value(0.16),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_puck, "position"), "y"),
              @bridge.add(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_electrodes, @bridge.text(@bridge.value(0))),
                      "parent",
                    ),
                    "position",
                  ),
                  "y",
                ),
                @bridge.value(0.09),
              ),
              "<=",
            ),
          ),
          () => {
            @bridge.checked_call(
              @bridge.checked_call(v_gas_zones, "flat", []),
              "some",
              [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 chuck must separate the dielectric and bipolar electrodes in dry assembly",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_pins, "length"),
                          @bridge.value(3),
                        ),
                      ),
                      () => {
                        @bridge.checked_call(v_pins, "some", [
                          @bridge.value((v_pin : @bridge.V) => {
                            @bridge.alternative(
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.call(@bridge.global("Math"), "abs", [
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.call(v_pin, "localToWorld", [
                                            @bridge.construct(v__vector3, [
                                              @bridge.value(0),
                                              @bridge.value(0.5),
                                              @bridge.value(0),
                                            ]),
                                          ]),
                                          "y",
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(
                                            @bridge.get(
                                              @bridge.get(v_wafer, "position"),
                                              "y",
                                            ),
                                          ) -
                                          @bridge.number(@bridge.value(0.022)),
                                        ),
                                      ),
                                    ),
                                  ]),
                                  @bridge.value(0.00001),
                                  ">",
                                ),
                              ),
                              () => {
                                @bridge.invoke(v_sealed, [
                                  @bridge.get(
                                    @bridge.get(v_pin, "position"),
                                    "x",
                                  ),
                                  @bridge.get(
                                    @bridge.get(v_pin, "position"),
                                    "z",
                                  ),
                                ])
                              },
                            )
                          }),
                        ])
                      },
                    ),
                    () => {
                      @bridge.checked_invoke(v_sealed, [
                        @bridge.value(0),
                        @bridge.value(0.19),
                      ])
                    },
                  ),
                  () => {
                    @bridge.checked_invoke(v_sealed, [
                      @bridge.value(0),
                      @bridge.value(0.54),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_sealed, [
                        @bridge.value(0.25),
                        @bridge.value(-@bridge.number(@bridge.value(0.17))),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(
                      @bridge.get(
                        @bridge.checked_call(v_lift_ring, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "y",
                      ),
                      @bridge.value(0.022),
                    ),
                    @bridge.get(
                      @bridge.checked_call(
                        v_cold_plate_base,
                        "getWorldPosition",
                        [@bridge.checked_construct(v__vector3, [])],
                      ),
                      "y",
                    ),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.checked_call(
                @bridge.checked_call(v_gas_zones, "flat", []),
                "some",
                [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ],
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_coolant, "every", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 each pin must touch the raised wafer through a true bore while the independent coolant is on",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.32),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(
                @bridge.get(v_gas_zones, @bridge.text(@bridge.value(0))),
                "every",
                [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ],
              ),
            ),
          ),
          () => {
            @bridge.checked_call(
              @bridge.get(v_gas_zones, @bridge.text(@bridge.value(1))),
              "some",
              [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 backside helium zones must activate separately"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.51),
    ])
    |> ignore
    let v_radii : @bridge.V = @bridge.list([
      @bridge.value(0.19),
      @bridge.value(0.54),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_wafer, "position"), "y"),
                  @bridge.value(1.335),
                ),
              ),
              () => {
                @bridge.checked_call(v_electrodes, "some", [
                  @bridge.value((v_part : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(
                            @bridge.get(v_part, "material"),
                            "emissive",
                          ),
                          "getHex",
                          [],
                        ),
                      ),
                    )
                  }),
                ])
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_gas_zones, "every", [
                    @bridge.value((v_dots : @bridge.V, v_i : @bridge.V) => {
                      @bridge.and_then(@bridge.get(v_dots, "length"), () => {
                        @bridge.call(v_dots, "every", [
                          @bridge.value((v_dot : @bridge.V) => {
                            @bridge.and_then(
                              @bridge.and_then(@bridge.get(v_dot, "visible"), () => {
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.call(
                                      @bridge.global("Math"),
                                      "abs",
                                      [
                                        @bridge.value(
                                          @bridge.number(
                                            @bridge.call(
                                              @bridge.global("Math"),
                                              "hypot",
                                              [
                                                @bridge.get(
                                                  @bridge.get(v_dot, "position"),
                                                  "x",
                                                ),
                                                @bridge.get(
                                                  @bridge.get(v_dot, "position"),
                                                  "z",
                                                ),
                                              ],
                                            ),
                                          ) -
                                          @bridge.number(
                                            @bridge.get(
                                              v_radii,
                                              @bridge.text(v_i),
                                            ),
                                          ),
                                        ),
                                      ],
                                    ),
                                    @bridge.value(0.00001),
                                    "<",
                                  ),
                                )
                              }),
                              () => {
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.add(
                                      @bridge.get(
                                        @bridge.get(v_chuck, "position"),
                                        "y",
                                      ),
                                      @bridge.get(
                                        @bridge.get(v_dot, "position"),
                                        "y",
                                      ),
                                    ),
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.get(
                                          @bridge.get(v_wafer, "position"),
                                          "y",
                                        ),
                                      ) -
                                      @bridge.number(@bridge.value(0.022)),
                                    ),
                                    "<",
                                  ),
                                )
                              },
                            )
                          }),
                        ])
                      })
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_coolant, "some", [
              @bridge.value((v_dot : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_dot, "position"), "y"),
                    @bridge.value(-@bridge.number(@bridge.value(0.13))),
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
            "ET-04 gas must stay in separate backside zones above the independent liquid coolant",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.89),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_wafer, "position"), "y"),
                @bridge.value(1.335),
                "<=",
              ),
            ),
            () => {
              @bridge.checked_call(
                @bridge.checked_call(v_gas_zones, "flat", []),
                "some",
                [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.get(v_dot, "visible")
                  }),
                ],
              )
            },
          ),
          () => {
            @bridge.checked_call(v_electrodes, "some", [
              @bridge.value((v_part : @bridge.V) => {
                @bridge.call(
                  @bridge.get(@bridge.get(v_part, "material"), "emissive"),
                  "getHex",
                  [],
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 stop backside gas and release clamp before lifting",
          ),
        ]),
      )
    }
    let v_disc : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Butterfly shutoff disc"),
    ])
    let v_rotor : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("ET turbo rotor shaft"),
    ])
    let v_stator : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("ET turbo fixed stator"),
    ])
    let v_tracers : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Throttle exhaust tracer")],
    )
    let v_lane : @bridge.V = @bridge.checked_construct(v__raycaster, [
      @bridge.checked_construct(v__vector3, [
        @bridge.value(1.68),
        @bridge.value(1.224),
        @bridge.value(-@bridge.number(@bridge.value(0.272))),
      ]),
      @bridge.checked_construct(v__vector3, [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ]),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_stator_pose : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.get(v_stator, "matrixWorld"), "toArray", []),
      "join",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.checked_call(v_lane, "intersectObject", [v_disc]),
                "length",
              ),
            ),
          ),
          () => {
            @bridge.checked_call(v_tracers, "some", [
              @bridge.value((v_dot : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_dot, "position"), "x"),
                    @bridge.value(2.02),
                    ">=",
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 closed disc must block the modeled gas lane"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.5),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.get(
                @bridge.checked_call(v_lane, "intersectObject", [v_disc]),
                "length",
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_tracers, "some", [
                      @bridge.value((v_dot : @bridge.V) => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(@bridge.get(v_dot, "position"), "y"),
                              @bridge.value(1),
                              "<",
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(@bridge.get(v_dot, "position"), "x"),
                                @bridge.value(2.5),
                                ">",
                              ),
                            )
                          },
                        )
                      }),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
                  @bridge.value(4),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_stator, "matrixWorld"),
                    "toArray",
                    [],
                  ),
                  "join",
                  [],
                ),
                v_stator_pose,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 open valve must feed the turning rotor while stator stays fixed",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.97),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.checked_call(v_tracers, "some", [
            @bridge.value((v_dot : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_dot, "position"), "x"),
                  @bridge.value(2.02),
                  ">=",
                ),
              )
            }),
          ]),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
                @bridge.value(4),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 closing the throttle must leave the rotor running",
          ),
        ]),
      )
    }
    let v_exposed : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Etch exposed film segment")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.2),
    ])
    |> ignore
    let v_coat : @bridge.V = @bridge.get(@bridge.get(v_exposed, "scale"), "y")
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_plasma, "visible"), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_tracers, "some", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("ET-04 pump flow must begin before plasma"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.57),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_plasma, "visible"))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_exposed, "scale"), "y"),
                    v_coat,
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_tracers, "some", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_dot, "position"), "x"),
                          @bridge.value(1.53),
                          "<",
                        ),
                      )
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_tracers, "some", [
                  @bridge.value((v_dot : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_dot, "position"), "x"),
                          @bridge.value(2.8),
                          ">",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_dot, "position"), "y"),
                            @bridge.value(1),
                            "<",
                          ),
                        )
                      },
                    )
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 etch profile and pump must operate on one connected process cycle",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.98),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_plasma, "visible"), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_exposed, "scale"), "y"),
                @bridge.value(0.007),
                ">",
              ),
            )
          }),
          () => {
            @bridge.checked_call(v_tracers, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "ET-04 closure must retain the etched profile and cut off the plasma and exhaust",
          ),
        ]),
      )
    }
  }
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("WC-07")))) {
    let v_chuck : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner spin chuck"),
    ])
    let v_pin : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner eccentric pin"),
    ])
    let v_wafer : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner edge-held wafer"),
    ])
    let v_cup : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Spin cup and seal"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_open : @bridge.V = @bridge.get(@bridge.get(v_pin, "rotation"), "y")
    let v_initial_height : @bridge.V = @bridge.get(
      @bridge.get(v_wafer, "position"),
      "y",
    )
    let v_cup_pose : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.get(v_cup, "position"), "toArray", []),
      "join",
      [],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.28),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_pin, "rotation"), "y"),
                v_open,
                ">=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_wafer, "position"), "y"),
                  v_initial_height,
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_chuck, "rotation"), "y"),
                @bridge.value(0),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 must seat the wafer before spinning"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.6),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_pin, "rotation"), "y"),
                @bridge.value(0),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_chuck, "rotation"), "y"),
                  @bridge.value(0),
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_cup, "position"),
                    "toArray",
                    [],
                  ),
                  "join",
                  [],
                ),
                v_cup_pose,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 must only spin the clamped chuck"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.8),
    ])
    |> ignore
    let v_stopped : @bridge.V = @bridge.get(
      @bridge.get(v_chuck, "rotation"),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(1),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_pin, "rotation"), "y"),
                v_open,
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_chuck, "rotation"), "y"),
                  v_stopped,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_wafer, "position"), "y"),
                v_initial_height,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 must stop before releasing the wafer"),
        ]),
      )
    }
    let v_front : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Front spray impact"),
    ])
    let v_mixing : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Internal mixing nozzle"),
    ])
    let v_mouth : @bridge.V = @bridge.checked_call(
      v_mixing,
      "getObjectByName",
      [@bridge.value("Atomizer outlet bore")],
    )
    let v_cartridge : @bridge.V = @bridge.checked_call(
      v_mixing,
      "getObjectByName",
      [@bridge.value("Sectioned atomizer outlet")],
    )
    let v_traces : @bridge.V = @bridge.value((v_name : @bridge.V) => {
      @equipment_shapes.call(v_root, "getObjectsByProperty", [
        @bridge.value("name"),
        v_name,
      ])
    })
    let v_pre : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Front pre-rinse tracer"),
    ])
    let v_water : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Atomizer inlet tracer 0"),
    ])
    let v_gas : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Atomizer inlet tracer 1"),
    ])
    let v_mixed : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Mixed spray tracer"),
    ])
    let v_back : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Backside rinse tracer"),
    ])
    let v_streams : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_pre]),
        @bridge.call(@bridge.global("Array"), "from", [v_water]),
        @bridge.call(@bridge.global("Array"), "from", [v_gas]),
        @bridge.call(@bridge.global("Array"), "from", [v_mixed]),
        @bridge.call(@bridge.global("Array"), "from", [v_back]),
      ]),
    )
    let v_at : @bridge.V = @bridge.value((v_object : @bridge.V) => {
      @bridge.call(v_object, "getWorldPosition", [
        @bridge.construct(v__vector3, []),
      ])
    })
    let v_radial : @bridge.V = @bridge.value((v_object : @bridge.V) => {
      let v_offset : @bridge.V = @bridge.call(
        @bridge.invoke(v_at, [v_object]),
        "sub",
        [@bridge.invoke(v_at, [v_wafer])],
      )
      return @bridge.call(@bridge.global("Math"), "hypot", [
        @bridge.get(v_offset, "x"),
        @bridge.get(v_offset, "z"),
      ])
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("assemble"),
      @bridge.value(0),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_cartridge, "position"), "y"),
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              ">",
            ),
          ),
          () => {
            @bridge.checked_call(v_streams, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.get(v_drop, "visible")
              }),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 atomizer must open without spray during assembly",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.17),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_pre, "every", [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.get(v_drop, "visible")
                  }),
                ]),
              ),
            ),
            () => {
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_water]),
                    @bridge.call(@bridge.global("Array"), "from", [v_gas]),
                    @bridge.call(@bridge.global("Array"), "from", [v_mixed]),
                    @bridge.call(@bridge.global("Array"), "from", [v_back]),
                  ]),
                ),
                "some",
                [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.get(v_drop, "visible")
                  }),
                ],
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_invoke(v_radial, [v_front]),
                @bridge.value(0.34),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 the independent rinse must wet near the wafer center",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.25),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_opening : @bridge.V = @bridge.checked_call(v_mouth, "localToWorld", [
      @bridge.checked_construct(v__vector3, [
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.32))),
        @bridge.value(0),
      ]),
    ])
    if @bridge.truth(
        @bridge.get(
          @bridge.checked_call(
            @bridge.checked_construct(v__raycaster, [
              v_opening,
              @bridge.checked_construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(1),
                @bridge.value(0),
              ]),
              @bridge.value(0),
              @bridge.value(0.14),
            ]),
            "intersectObject",
            [v_mouth],
          ),
          "length",
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 mixing nozzle requires an open tapered discharge",
          ),
        ]),
      )
    }
    let v_scan_start : @bridge.V = @bridge.checked_invoke(v_radial, [v_front])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.555),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(v_water, "every", [
                            @bridge.value((v_drop : @bridge.V) => {
                              @bridge.get(v_drop, "visible")
                            }),
                          ]),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_call(v_gas, "every", [
                              @bridge.value((v_drop : @bridge.V) => {
                                @bridge.get(v_drop, "visible")
                              }),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(v_mixed, "every", [
                            @bridge.value((v_drop : @bridge.V) => {
                              @bridge.get(v_drop, "visible")
                            }),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [v_pre]),
                          @bridge.call(@bridge.global("Array"), "from", [v_back]),
                        ]),
                      ),
                      "some",
                      [
                        @bridge.value((v_drop : @bridge.V) => {
                          @bridge.get(v_drop, "visible")
                        }),
                      ],
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(v_radial, [v_front]),
                      @bridge.add(v_scan_start, @bridge.value(0.4)),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_invoke(v_radial, [v_front]),
                    @bridge.value(0.76),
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
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_invoke(v_at, [v_front]),
                              "y",
                            ),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_invoke(v_at, [v_wafer]),
                              "y",
                            ),
                          ),
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.019)),
                    ),
                  ]),
                  @bridge.value(0.0001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_mixed, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.invoke(v_at, [v_drop]), "y"),
                      @bridge.add(
                        @bridge.get(@bridge.invoke(v_at, [v_wafer]), "y"),
                        @bridge.value(0.016),
                      ),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.invoke(v_radial, [v_drop]),
                        @bridge.value(0.76),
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
            "WC-07 the mixed jet must sweep within the front surface after wetting",
          ),
        ]),
      )
    }
    let v_inside : @bridge.V = @bridge.checked_call(v_mixed, "filter", [
      @bridge.value((v_drop : @bridge.V) => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.get(v_drop, "position"), "y"),
            @bridge.value(-@bridge.number(@bridge.value(0.298))),
            ">",
          ),
        )
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_inside, "length"))),
          () => {
            @bridge.checked_call(v_inside, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @bridge.get(@bridge.get(v_drop, "position"), "x"),
                      @bridge.get(@bridge.get(v_drop, "position"), "z"),
                    ]),
                    @bridge.value(0.0001),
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
            "WC-07 spray divergence must begin after the tapered discharge",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.72),
    ])
    |> ignore
    let v_nozzle : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Angled back rinse tip"),
    ])
    let v_origin : @bridge.V = @bridge.checked_invoke(v_at, [v_nozzle])
    let v_normal : @bridge.V = @equipment_shapes.checked_call(
      @bridge.checked_call(
        @bridge.checked_call(v_nozzle, "localToWorld", [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(1),
            @bridge.value(0),
          ]),
        ]),
        "sub",
        [v_origin],
      ),
      "normalize",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_pre]),
                    @bridge.call(@bridge.global("Array"), "from", [v_water]),
                    @bridge.call(@bridge.global("Array"), "from", [v_gas]),
                    @bridge.call(@bridge.global("Array"), "from", [v_mixed]),
                  ]),
                ),
                "some",
                [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.get(v_drop, "visible")
                  }),
                ],
              ),
              () => @bridge.get(v_front, "visible"),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_back, "every", [
                    @bridge.value((v_drop : @bridge.V) => {
                      @bridge.get(v_drop, "visible")
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_back, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.invoke(v_at, [v_drop]), "y"),
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(@bridge.invoke(v_at, [v_wafer]), "y"),
                          ) -
                          @bridge.number(@bridge.value(0.016)),
                        ),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.invoke(v_radial, [v_drop]),
                          @bridge.value(0.76),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(
                          @bridge.call(
                            @bridge.call(
                              @bridge.invoke(v_at, [v_drop]),
                              "sub",
                              [v_origin],
                            ),
                            "cross",
                            [v_normal],
                          ),
                          "length",
                          [],
                        ),
                        @bridge.value(0.0001),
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
            "WC-07 the backside jet must follow its separate nozzle and stop at the wafer underside",
          ),
        ]),
      )
    }
    let v_rinse_rotation : @bridge.V = @bridge.get(
      @bridge.get(v_chuck, "rotation"),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.9),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.checked_call(v_streams, "some", [
            @bridge.value((v_drop : @bridge.V) => @bridge.get(v_drop, "visible")),
          ]),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_chuck, "rotation"), "y"),
                v_rinse_rotation,
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 the chuck must continue spinning after all jets shut off",
          ),
        ]),
      )
    }
    let v_membrane : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Flexible valve diaphragm")],
    )
    let v_seat : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Diaphragm weir seat"),
    ])
    let v_spring : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Diaphragm return spring"),
    ])
    let v_piston : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Diaphragm piston and stem"),
    ])
    let v_liquid : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Valve liquid marker")],
    )
    let v_membrane_y : @bridge.V = @bridge.value((v_z : @bridge.V) => {
      @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.call(
              @bridge.construct(v__raycaster, [
                @bridge.call(v_membrane, "localToWorld", [
                  @bridge.construct(v__vector3, [
                    @bridge.value(0),
                    @bridge.value(0.42),
                    v_z,
                  ]),
                ]),
                @bridge.construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(0),
                ]),
              ]),
              "intersectObject",
              [v_membrane],
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "point",
        ),
        "y",
      )
    })
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_seat_y : @bridge.V = @bridge.get(
      @bridge.checked_call(@bridge.get(v_seat, "parent"), "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(0.153),
          @bridge.value(0),
        ]),
      ]),
      "y",
    )
    for
      item_54688 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          @bridge.value(0),
          @bridge.value(0.1),
        ]),
      ) {
      let v_z : @bridge.V = item_54688
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(@bridge.checked_invoke(v_membrane_y, [v_z])) -
                  @bridge.number(v_seat_y),
                ),
              ]),
              @bridge.value(0.00001),
              ">",
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("WC-07 diaphragm must seat across the wetted bore"),
          ]),
        )
      }
    }
    let v_rim_y : @bridge.V = @bridge.checked_invoke(v_membrane_y, [
      @bridge.value(0.16),
    ])
    let v_wire : @bridge.V = @bridge.checked_call(
      @bridge.get(v_spring, "geometry"),
      "getAttribute",
      [@bridge.value("position")],
    )
    let v_spring_top : @bridge.V = @bridge.value(() => {
      @bridge.add(
        @bridge.get(@bridge.get(v_spring, "position"), "y"),
        @bridge.call(v_wire, "getY", [
          @bridge.value(
            @bridge.number(@bridge.get(v_wire, "count")) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      )
    })
    let v_fixed_cap : @bridge.V = @bridge.checked_invoke(v_spring_top, [])
    if @bridge.truth(
        @bridge.checked_call(v_liquid, "some", [
          @bridge.value((v_drop : @bridge.V) => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_drop, "position"), "x"),
                @bridge.value(0),
                ">=",
              ),
            )
          }),
        ]),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 a closed valve must block downstream liquid"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.54),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_invoke(v_membrane_y, [@bridge.value(0)]),
                      ) -
                      @bridge.number(v_seat_y),
                    ),
                    @bridge.value(0.13),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.checked_invoke(v_membrane_y, [
                              @bridge.value(0.17),
                            ]),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.checked_call(v_membrane, "localToWorld", [
                                @bridge.checked_construct(v__vector3, [
                                  @bridge.value(0),
                                  @bridge.value(0.278),
                                  @bridge.value(0),
                                ]),
                              ]),
                              "y",
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_piston, "position"), "y"),
                    @bridge.value(0.13),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.checked_invoke(v_spring_top, [])) -
                      @bridge.number(v_fixed_cap),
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
              !@bridge.truth(
                @bridge.checked_call(v_liquid, "some", [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.and_then(@bridge.get(v_drop, "visible"), () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_drop, "position"), "x"),
                          @bridge.value(0),
                          ">",
                        ),
                      )
                    })
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 pilot lift must open the diaphragm and compress the spring against its fixed cap",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.91),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_piston, "position"), "y"),
                @bridge.value(0),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_invoke(v_membrane_y, [
                          @bridge.value(0.16),
                        ]),
                      ) -
                      @bridge.number(v_rim_y),
                    ),
                  ]),
                  @bridge.value(0.00001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_liquid, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_drop, "position"), "x"),
                    @bridge.value(0),
                    ">=",
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 the return spring must reseat the diaphragm"),
        ]),
      )
    }
    let v_recovery_floor : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Cleaner recovery floor with two ports")],
    )
    let v_hood : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner outer splash cup"),
    ])
    let v_skirt : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner chevron guide and hanging skirt"),
    ])
    let v_baffle : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Cleaner mist separation baffle"),
    ])
    let v_runoff : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.checked_invoke(v_traces, [
            @bridge.value("Cleaner shed liquid tracer"),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.checked_invoke(v_traces, [
            @bridge.value("Cleaner waste outlet tracer"),
          ]),
        ]),
      ]),
    )
    let v_exhaust : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Cleaner exhaust tracer"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("assemble"),
      @bridge.value(0.18),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_hood, "position"), "y"),
                      @bridge.get(@bridge.get(v_skirt, "position"), "y"),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_skirt, "position"), "y"),
                        @bridge.get(@bridge.get(v_baffle, "position"), "y"),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_baffle, "position"), "y"),
                      @bridge.value(0.1),
                      ">",
                    ),
                  )
                },
              ),
            ),
          ),
          () => {
            @bridge.checked_call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_runoff]),
                  @bridge.call(@bridge.global("Array"), "from", [v_exhaust]),
                ]),
              ),
              "some",
              [
                @bridge.value((v_drop : @bridge.V) => {
                  @bridge.get(v_drop, "visible")
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 the cup must separate without showing flow"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.46),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_through_floor : @bridge.V = @bridge.value((v_radius : @bridge.V) => {
      @bridge.get(
        @bridge.call(
          @bridge.construct(v__raycaster, [
            @bridge.call(v_cup, "localToWorld", [
              @bridge.construct(v__vector3, [
                @bridge.value(
                  @bridge.number(v_radius) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.value(0.81),
                    ]),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.159))),
                @bridge.value(
                  @bridge.number(v_radius) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [
                      @bridge.value(0.81),
                    ]),
                  ),
                ),
              ]),
            ]),
            @bridge.construct(v__vector3, [
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(0),
            ]),
            @bridge.value(0),
            @bridge.value(0.12),
          ]),
          "intersectObject",
          [v_recovery_floor],
        ),
        "length",
      )
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.checked_invoke(v_through_floor, [@bridge.value(1.096)]),
            () => {
              @bridge.checked_invoke(v_through_floor, [@bridge.value(0.815)])
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(v_through_floor, [@bridge.value(0.97)]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 the drain and exhaust need separate open bores"),
        ]),
      )
    }
    let v_cup_radius : @bridge.V = @bridge.value((v_dot : @bridge.V) => {
      @bridge.call(@bridge.global("Math"), "hypot", [
        @bridge.get(@bridge.get(v_dot, "position"), "x"),
        @bridge.get(@bridge.get(v_dot, "position"), "z"),
      ])
    })
    let mut v_below_skirt : @bridge.V = @bridge.value(false)
    let mut v_above_baffle : @bridge.V = @bridge.value(false)
    {
      let mut v_step : @bridge.V = @bridge.value(0)
      let mut first_57203 = true
      while true {
        if first_57203 {
          first_57203 = false
        } else {
          ({
            let prior = v_step
            ({
              v_step = @bridge.add(v_step, @bridge.value(1))
              v_step
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_step, @bridge.value(20), "<=")),
          ) {
          break
        }
        let v_p : @bridge.V = @bridge.add(
          @bridge.value(0.4),
          @bridge.value(
            @bridge.number(v_step) * @bridge.number(@bridge.value(0.01)),
          ),
        )
        @bridge.checked_invoke(v_animate, [
          @bridge.value(3),
          @bridge.value("run"),
          v_p,
        ])
        |> ignore
        for item_57322 in @bridge.entries(v_exhaust) {
          let v_dot : @bridge.V = item_57322
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_r : @bridge.V = @bridge.checked_invoke(v_cup_radius, [v_dot])
          v_y.val = @bridge.get(@bridge.get(v_dot, "position"), "y")
          ({
            v_below_skirt = @bridge.alternative(v_below_skirt, () => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_r, @bridge.value(0.995), ">"),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_r, @bridge.value(1.026), "<"),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_y.val,
                        @bridge.value(-@bridge.number(@bridge.value(0.12))),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_y.val,
                      @bridge.value(-@bridge.number(@bridge.value(0.16))),
                      ">",
                    ),
                  )
                },
              )
            })
            v_below_skirt
          })
          |> ignore
          ({
            v_above_baffle = @bridge.alternative(v_above_baffle, () => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_r, @bridge.value(0.893), ">"),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_r, @bridge.value(0.93), "<"),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_y.val,
                        @bridge.value(-@bridge.number(@bridge.value(0.04))),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(@bridge.compare(v_y.val, @bridge.value(0), "<"))
                },
              )
            })
            v_above_baffle
          })
          |> ignore
        }
      }
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_below_skirt))) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 exhaust must pass under the guide skirt"),
        ]),
      )
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_above_baffle))) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 exhaust must pass over the raised baffle"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_runoff]),
                    @bridge.call(@bridge.global("Array"), "from", [v_exhaust]),
                  ]),
                ),
                "every",
                [
                  @bridge.value((v_drop : @bridge.V) => {
                    @bridge.get(v_drop, "visible")
                  }),
                ],
              ),
            ),
          ),
          () => {
            @bridge.checked_call(
              @bridge.checked_invoke(v_traces, [
                @bridge.value("Cleaner waste outlet tracer"),
              ]),
              "some",
              [
                @bridge.value((v_drop : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.invoke(v_cup_radius, [v_drop]),
                      @bridge.value(1.08),
                      "<",
                    ),
                  )
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 waste must stay outside the baffle until it reaches the drain",
          ),
        ]),
      )
    }
    let v_wet_rotation : @bridge.V = @bridge.get(
      @bridge.get(v_chuck, "rotation"),
      "y",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.88),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.checked_call(v_runoff, "some", [
              @bridge.value((v_drop : @bridge.V) => {
                @bridge.get(v_drop, "visible")
              }),
            ]),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_exhaust, "every", [
                    @bridge.value((v_drop : @bridge.V) => {
                      @bridge.get(v_drop, "visible")
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_chuck, "rotation"), "y"),
                v_wet_rotation,
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 the wafer must continue spinning with exhaust after the rinse",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.98),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.checked_call(v_exhaust, "some", [
          @bridge.value((v_drop : @bridge.V) => @bridge.get(v_drop, "visible")),
        ]),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 exhaust animation must finish at the end of the cycle",
          ),
        ]),
      )
    }
    let v_selector : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Cleaner lifted drain selector")],
    )
    let v_rinse_route : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Cleaner rinse stream"),
    ])
    let v_reuse_route : @bridge.V = @bridge.checked_invoke(v_traces, [
      @bridge.value("Cleaner reuse stream"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.27),
    ])
    |> ignore
    let v_low : @bridge.V = @bridge.get(
      @bridge.get(v_selector, "position"),
      "y",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_rinse_route, "every", [
                @bridge.value((v_dot : @bridge.V) => {
                  @bridge.get(v_dot, "visible")
                }),
              ]),
            ),
          ),
          () => {
            @bridge.checked_call(v_reuse_route, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("WC-07 rinse must enter only the waste route"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(5),
      @bridge.value("run"),
      @bridge.value(0.69),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_selector, "position"), "y"),
                @bridge.add(v_low, @bridge.value(0.12)),
                "<",
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_reuse_route, "every", [
                    @bridge.value((v_dot : @bridge.V) => {
                      @bridge.get(v_dot, "visible")
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.checked_call(v_rinse_route, "some", [
              @bridge.value((v_dot : @bridge.V) => @bridge.get(v_dot, "visible")),
            ])
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "WC-07 lift the guard before switching to the reuse route",
          ),
        ]),
      )
    }
    for
      item_59172 in @bridge.entries(
        @bridge.list([@bridge.value("rinse"), @bridge.value("reuse")]),
      ) {
      let v_branch : @bridge.V = item_59172
      let v_port : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
        @bridge.add(
          @bridge.add(@bridge.value("Cleaner "), v_branch),
          @bridge.value(" port"),
        ),
      ])
      let v_gutter : @bridge.V = @bridge.checked_call(
        v_root,
        "getObjectByName",
        [
          @bridge.add(
            @bridge.add(@bridge.value("Cleaner "), v_branch),
            @bridge.value(" gutter"),
          ),
        ],
      )
      let v_origin : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(v_port, "getWorldPosition", [
          @bridge.checked_construct(v__vector3, []),
        ]),
        "add",
        [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(0),
            @bridge.value(0.1),
            @bridge.value(0),
          ]),
        ],
      )
      let v_obstructed : @bridge.V = @bridge.value((v_from : @bridge.V) => {
        @bridge.get(
          @bridge.call(
            @bridge.construct(v__raycaster, [
              v_from,
              @bridge.construct(v__vector3, [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(0),
              ]),
              @bridge.value(0),
              @bridge.value(0.5),
            ]),
            "intersectObject",
            [v_gutter],
          ),
          "length",
        )
      })
      if @bridge.truth(
          @bridge.alternative(
            @bridge.checked_invoke(v_obstructed, [v_origin]),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_invoke(v_obstructed, [
                    @bridge.checked_call(
                      @bridge.checked_call(v_origin, "clone", []),
                      "add",
                      [
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(0),
                          @bridge.value(0),
                          @bridge.value(0.055),
                        ]),
                      ],
                    ),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "WC-07 each chemistry gutter needs its own real drain bore",
            ),
          ]),
        )
      }
    }
  }
  if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.value("IM-09")))) {
    let v_left : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Negative side current sample"),
    ])
    let v_flood_floor : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Beam tunnel floor with electron flood aperture")],
    )
    @bridge.checked_call(v_flood_floor, "updateWorldMatrix", [
      @bridge.value(true),
      @bridge.value(false),
    ])
    |> ignore
    let v_aperture_ray : @bridge.V = @bridge.value((v_x : @bridge.V) => {
      @bridge.construct(v__raycaster, [
        @bridge.call(@bridge.get(v_flood_floor, "parent"), "localToWorld", [
          @bridge.construct(v__vector3, [
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.04))),
            @bridge.value(0),
          ]),
        ]),
        @bridge.construct(v__vector3, [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(0),
        ]),
        @bridge.value(0),
        @bridge.value(0.21),
      ])
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_invoke(v_aperture_ray, [
                @bridge.value(-@bridge.number(@bridge.value(0.018))),
              ]),
              "intersectObject",
              [v_flood_floor],
            ),
            "length",
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_aperture_ray, [
                      @bridge.value(0.083),
                    ]),
                    "intersectObject",
                    [v_flood_floor],
                  ),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 electron flood needs a real through port centered on the mounted source",
          ),
        ]),
      )
    }
    let v_right : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Positive side current sample"),
    ])
    let v_spot : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Wafer scan spot"),
    ])
    let v_stage : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Linear wafer stage"),
    ])
    let v_wafer : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Implant wafer"),
    ])
    let v_arm : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Direct-drive upper scan link"),
    ])
    let v_elbow : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Direct-drive elbow joint"),
    ])
    let v_wrist : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("SCARA wrist tilt housing"),
    ])
    let v_chuck_datum : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("SCARA chuck attachment datum")],
    )
    let v_trace : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.get(
          @bridge.checked_call(v_root, "getObjectByName", [
            @bridge.value("Terminal scan beam"),
          ]),
          "geometry",
        ),
        "attributes",
      ),
      "position",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0),
    ])
    |> ignore
    let v_stage_height : @bridge.V = @bridge.get(
      @bridge.get(v_stage, "position"),
      "y",
    )
    let v_neutral_wrist : @bridge.V = @equipment_shapes.checked_call(
      v_wrist,
      "getWorldQuaternion",
      [@bridge.checked_call(@bridge.get(v_wrist, "quaternion"), "clone", [])],
    )
    let v_upper_angle : @bridge.V = @bridge.get(
      @bridge.get(v_arm, "rotation"),
      "x",
    )
    let v_elbow_angle : @bridge.V = @bridge.get(
      @bridge.get(v_elbow, "rotation"),
      "x",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_left, "visible"))),
              () => @bridge.get(v_right, "visible"),
            ),
            () => @bridge.get(v_spot, "visible"),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(v_trace, "getZ", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_trace, "count")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ]),
                @bridge.value(0),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 must sample only the first side cup at the negative end",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.02),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_left, "visible"), () => {
              @bridge.get(v_right, "visible")
            }),
            () => @bridge.get(v_spot, "visible"),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(v_trace, "getX", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_trace, "count")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ]),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("IM-09 must catch a missed scan at the rear"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.0625),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_left, "visible"), () => {
              @bridge.get(v_right, "visible")
            }),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_spot, "visible"))),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_stage, "position"), "y"),
                v_stage_height,
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("IM-09 spot must track the wafer on the moving stage"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_arm, "rotation"), "x"),
                      ) -
                      @bridge.number(v_upper_angle),
                    ),
                  ]),
                  @bridge.value(0.01),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.get(v_elbow, "rotation"), "x"),
                        ) -
                        @bridge.number(v_elbow_angle),
                      ),
                    ]),
                    @bridge.value(0.01),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @equipment_shapes.checked_call(v_neutral_wrist, "angleTo", [
                    @equipment_shapes.checked_call(
                      v_wrist,
                      "getWorldQuaternion",
                      [
                        @bridge.checked_call(
                          @bridge.get(v_wrist, "quaternion"),
                          "clone",
                          [],
                        ),
                      ],
                    ),
                  ]),
                  @bridge.value(0.00001),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(
                  @bridge.checked_call(v_chuck_datum, "getWorldPosition", [
                    @bridge.checked_construct(v__vector3, []),
                  ]),
                  "distanceTo",
                  [
                    @bridge.checked_call(v_stage, "getWorldPosition", [
                      @bridge.checked_construct(v__vector3, []),
                    ]),
                  ],
                ),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 two articulated links must drive the chuck while its wrist holds the wafer plane",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.checked_call(v_wafer, "localToWorld", [
                @bridge.checked_construct(v__vector3, [
                  @bridge.value(0),
                  @bridge.value(1),
                  @bridge.value(0),
                ]),
              ]),
              "x",
            ),
            @bridge.get(
              @bridge.checked_call(v_wafer, "localToWorld", [
                @bridge.checked_construct(v__vector3, []),
              ]),
              "x",
            ),
            ">=",
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("IM-09 wafer face must point upstream toward the beam"),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.125),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_left, "visible"), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_right, "visible")))
            }),
            () => @bridge.get(v_spot, "visible"),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(v_trace, "getZ", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_trace, "count")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ]),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 must sample only the opposite cup at the positive end",
          ),
        ]),
      )
    }
    let v_good : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Selected ion path"),
    ])
    let v_nominal_beam : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_good, "geometry"), "attributes"),
      "position",
    )
    let v_beam_point : @bridge.V = @bridge.value((v_i : @bridge.V) => {
      @bridge.call(@bridge.construct(v__vector3, []), "fromBufferAttribute", [
        v_nominal_beam, v_i,
      ])
    })
    let v_inlet_direction : @bridge.V = @bridge.checked_call(
      @bridge.checked_invoke(v_beam_point, [@bridge.value(1)]),
      "sub",
      [@bridge.checked_invoke(v_beam_point, [@bridge.value(0)])],
    )
    let v_outlet_direction : @bridge.V = @bridge.checked_call(
      @bridge.checked_invoke(v_beam_point, [
        @bridge.value(
          @bridge.number(@bridge.get(v_nominal_beam, "count")) -
          @bridge.number(@bridge.value(1)),
        ),
      ]),
      "sub",
      [
        @bridge.checked_invoke(v_beam_point, [
          @bridge.value(
            @bridge.number(@bridge.get(v_nominal_beam, "count")) -
            @bridge.number(@bridge.value(2)),
          ),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.checked_call(@bridge.global("Math"), "abs", [
              @bridge.value(
                @bridge.number(
                  @equipment_shapes.checked_call(v_inlet_direction, "angleTo", [
                    v_outlet_direction,
                  ]),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(110)) *
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ),
                      ),
                    ) /
                    @bridge.number(@bridge.value(180)),
                  ),
                ),
              ),
            ]),
            @bridge.value(0.00001),
            ">",
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 analyzer must turn the selected beam by the documented 110 degrees",
          ),
        ]),
      )
    }
    let v_rejected : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Rejected ion path")],
    )
    let v_jaws : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Resolving slit jaw")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(1),
      @bridge.value("run"),
      @bridge.value(0.42),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_at_slit : @bridge.V = @bridge.value((v_z : @bridge.V) => {
      @bridge.get(
        @bridge.call(
          @bridge.construct(v__raycaster, [
            @bridge.construct(v__vector3, [
              @bridge.value(-@bridge.number(@bridge.value(0.39))),
              @bridge.value(1.88),
              v_z,
            ]),
            @bridge.construct(v__vector3, [
              @bridge.value(1),
              @bridge.value(0),
              @bridge.value(0),
            ]),
          ]),
          "intersectObjects",
          [v_jaws, @bridge.value(true)],
        ),
        @bridge.text(@bridge.value(0)),
      )
    })
    let v_ends : @bridge.V = @bridge.checked_call(v_rejected, "map", [
      @bridge.value((v_path : @bridge.V) => {
        let v_positions : @bridge.V = @bridge.call(
          @bridge.get(v_path, "geometry"),
          "getAttribute",
          [@bridge.value("position")],
        )
        return @bridge.call(
          @bridge.construct(v__vector3, []),
          "fromBufferAttribute",
          [
            v_positions,
            @bridge.value(
              @bridge.number(@bridge.get(v_positions, "count")) -
              @bridge.number(@bridge.value(1)),
            ),
          ],
        )
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_good, "visible"))),
              () => @bridge.checked_invoke(v_at_slit, [@bridge.value(0.45)]),
            ),
            () => {
              @bridge.checked_call(v_rejected, "some", [
                @bridge.value((v_path : @bridge.V) => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_path, "visible")))
                }),
              ])
            },
          ),
          () => {
            @bridge.checked_call(v_ends, "some", [
              @bridge.value((v_end : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.or_else(
                            @bridge.get(
                              @bridge.get(
                                @bridge.invoke(v_at_slit, [
                                  @bridge.get(v_end, "z"),
                                ]),
                                "point",
                              ),
                              "x",
                            ),
                            () => @bridge.value(0),
                          ),
                        ) -
                        @bridge.number(@bridge.get(v_end, "x")),
                      ),
                    ]),
                    @bridge.value(0.002),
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
            "IM-09 only the selected path may pass the physical jaws; both rejected paths must stop at their faces",
          ),
        ]),
      )
    }
    let v_source : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Source and extraction stack"),
    ])
    let v_inside : @bridge.V = @bridge.checked_call(v_source, "localToWorld", [
      @bridge.checked_construct(v__vector3, [
        @bridge.value(-@bridge.number(@bridge.value(0.07))),
        @bridge.value(0),
        @bridge.value(0),
      ]),
    ])
    let v_along : @bridge.V = @equipment_shapes.checked_call(
      @bridge.checked_call(
        @bridge.checked_call(v_source, "localToWorld", [
          @bridge.checked_construct(v__vector3, [
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(0),
          ]),
        ]),
        "sub",
        [v_inside],
      ),
      "normalize",
      [],
    )
    let v_lane : @bridge.V = @bridge.checked_construct(v__raycaster, [
      v_inside,
      v_along,
      @bridge.value(0),
      @bridge.value(1.05),
    ])
    let v_chamber_slit : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Arc extraction slit plate")],
    )
    let v_hardware : @bridge.V = @bridge.list([
      v_chamber_slit,
      @bridge.checked_call(v_root, "getObjectByName", [
        @bridge.value("Extraction electrodes"),
      ]),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(
            @bridge.checked_call(v_lane, "intersectObjects", [
              v_hardware,
              @bridge.value(true),
            ]),
            "length",
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_construct(v__raycaster, [
                      @bridge.checked_call(v_source, "localToWorld", [
                        @bridge.checked_construct(v__vector3, [
                          @bridge.value(-@bridge.number(@bridge.value(0.07))),
                          @bridge.value(0),
                          @bridge.value(0.125),
                        ]),
                      ]),
                      v_along,
                      @bridge.value(0),
                      @bridge.value(1.05),
                    ]),
                    "intersectObject",
                    [v_chamber_slit],
                  ),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 source beam must pass through the aligned slit stack while nearby off-axis rays are blocked",
          ),
        ]),
      )
    }
    let v_floor : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Arc chamber floor with gas inlet"),
    ])
    let v_vent : @bridge.V = @bridge.checked_construct(v__raycaster, [
      @bridge.checked_call(v_source, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(-@bridge.number(@bridge.value(0.057))),
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
      ]),
      @bridge.checked_construct(v__vector3, [
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
      ]),
      @bridge.value(0),
      @bridge.value(0.2),
    ])
    let v_solid : @bridge.V = @bridge.checked_construct(v__raycaster, [
      @bridge.checked_call(v_source, "localToWorld", [
        @bridge.checked_construct(v__vector3, [
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(-@bridge.number(@bridge.value(0.155))),
        ]),
      ]),
      @bridge.checked_construct(v__vector3, [
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
      ]),
      @bridge.value(0),
      @bridge.value(0.2),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(
            @bridge.checked_call(v_vent, "intersectObject", [v_floor]),
            "length",
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.checked_call(v_solid, "intersectObject", [v_floor]),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("IM-09 gas feed needs a true through hole"),
        ]),
      )
    }
    let v_filament : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("External filament winding")],
    )
    let v_cathode : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Indirectly heated cathode face")],
    )
    let v_repeller : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Arc chamber repeller face")],
    )
    let v_column : @bridge.V = @bridge.checked_call(v_root, "getObjectByName", [
      @bridge.value("Arc plasma column"),
    ])
    let v_electron : @bridge.V = @bridge.checked_call(
      v_source,
      "getObjectByName",
      [@bridge.value("Arc electron tracer 0")],
    )
    let v_emitted : @bridge.V = @bridge.checked_call(
      v_source,
      "getObjectByName",
      [@bridge.value("Extracted ion tracer 0")],
    )
    let v_gas : @bridge.V = @bridge.checked_call(v_source, "getObjectByName", [
      @bridge.value("Source gas tracer 0"),
    ])
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("assemble"),
      @bridge.value(0.16),
    ])
    |> ignore
    let v_expanded : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_filament, "parent"), "position"),
      "z",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    v_expanded,
                    @bridge.value(-@bridge.number(@bridge.value(0.9))),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(
                          @bridge.checked_call(v_root, "getObjectByName", [
                            @bridge.value("Removable arc chamber cover"),
                          ]),
                          "position",
                        ),
                        "y",
                      ),
                      @bridge.value(0.5),
                      "<",
                    ),
                  )
                },
              ),
              () => @bridge.get(v_column, "visible"),
            ),
            () => @bridge.get(v_emitted, "visible"),
          ),
          () => {
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_filament, "material"), "emissive"),
              "getHex",
              [],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 assembly must separate the filament and cover while the source is off",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.115),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(v_filament, "material"),
                        "emissive",
                      ),
                      "getHex",
                      [],
                    ),
                  ),
                ),
                () => @bridge.get(v_column, "visible"),
              ),
              () => @bridge.get(v_electron, "visible"),
            ),
            () => @bridge.get(v_emitted, "visible"),
          ),
          () => @bridge.get(v_gas, "visible"),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 filament preheat must precede gas, arc and extraction in the demonstration",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.32),
    ])
    |> ignore
    let v_electrode : @bridge.V = @bridge.value((v_part : @bridge.V) => {
      @bridge.call(v_part, "getWorldPosition", [
        @bridge.construct(v__vector3, []),
      ])
    })
    let v_axis : @bridge.V = @equipment_shapes.checked_call(
      @bridge.checked_call(
        @bridge.checked_invoke(v_electrode, [v_repeller]),
        "sub",
        [@bridge.checked_invoke(v_electrode, [v_cathode])],
      ),
      "normalize",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_column, "visible"))),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_electron, "visible")),
                  )
                },
              ),
              () => @bridge.value(!@bridge.truth(@bridge.get(v_gas, "visible"))),
            ),
            () => @bridge.get(v_emitted, "visible"),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.checked_call(v_axis, "dot", [v_along]),
                ]),
                @bridge.value(0.0001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 arc discharge must form between the opposed electrodes before side extraction",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.55),
    ])
    |> ignore
    let v_earlier : @bridge.V = @bridge.get(
      @bridge.get(v_emitted, "position"),
      "x",
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.57),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_emitted, "visible"))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_emitted, "position"), "x"),
                    v_earlier,
                    "<=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_column, "visible")))
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.get(@bridge.get(v_emitted, "position"), "z"),
                ]),
                @bridge.value(0.027),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 extracted ions must follow the central slit axis",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(0),
      @bridge.value("run"),
      @bridge.value(0.975),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_gas, "visible"), () => {
                @bridge.get(v_electron, "visible")
              }),
              () => @bridge.get(v_emitted, "visible"),
            ),
            () => @bridge.get(v_column, "visible"),
          ),
          () => {
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_filament, "material"), "emissive"),
              "getHex",
              [],
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("IM-09 source witnesses must clear when the cycle ends"),
        ]),
      )
    }
    let v_limits : @bridge.V = @equipment_shapes.checked_call(
      v_root,
      "getObjectsByProperty",
      [@bridge.value("name"), @bridge.value("Scan limit")],
    )
    @bridge.checked_invoke(v_animate, [
      @bridge.value(2),
      @bridge.value("run"),
      @bridge.value(0.125),
    ])
    |> ignore
    let v_last : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_trace, "count")) -
      @bridge.number(@bridge.value(1)),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_limits, "every", [
                        @bridge.value((v_limit : @bridge.V) => {
                          @bridge.get(v_limit, "visible")
                        }),
                      ]),
                    ),
                  ),
                  () => @bridge.get(v_good, "visible"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.checked_call(v_trace, "getZ", [@bridge.value(0)]),
                      ]),
                      @bridge.value(0.00001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(v_trace, "getZ", [
                      @bridge.checked_call(@bridge.global("Math"), "round", [
                        @bridge.value(
                          @bridge.number(v_last) *
                          @bridge.number(@bridge.value(0.55)),
                        ),
                      ]),
                    ]),
                    @bridge.value(0.35),
                    "<",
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
                        @bridge.checked_call(v_trace, "getZ", [v_last]),
                      ) -
                      @bridge.number(
                        @bridge.checked_call(v_trace, "getZ", [
                          @bridge.value(
                            @bridge.number(v_last) -
                            @bridge.number(@bridge.value(3)),
                          ),
                        ]),
                      ),
                    ),
                  ]),
                  @bridge.value(0.00001),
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
                      @bridge.checked_call(v_trace, "getZ", [v_last]),
                    ) -
                    @bridge.number(@bridge.value(0.71)),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 scanner must deflect the beam and the corrector must produce a parallel exit",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(3),
      @bridge.value("run"),
      @bridge.value(0.125),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.checked_call(v_limits, "some", [
              @bridge.value((v_limit : @bridge.V) => {
                @bridge.get(v_limit, "visible")
              }),
            ]),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.checked_call(v_trace, "getZ", [v_last]),
                      ) -
                      @bridge.number(
                        @bridge.checked_call(v_trace, "getZ", [
                          @bridge.value(
                            @bridge.number(v_last) -
                            @bridge.number(@bridge.value(3)),
                          ),
                        ]),
                      ),
                    ),
                  ]),
                  @bridge.value(0.00001),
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
                      @bridge.checked_call(v_trace, "getZ", [v_last]),
                    ) -
                    @bridge.number(@bridge.value(0.71)),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 terminal view must retain the same corrected trajectory",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(v_animate, [
      @bridge.value(4),
      @bridge.value("run"),
      @bridge.value(0.0625),
    ])
    |> ignore
    @bridge.checked_call(v_root, "updateMatrixWorld", [@bridge.value(true)])
    |> ignore
    let v_catcher : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Undeflected neutral catcher")],
    )
    let v_neutral : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Neutral path through deceleration gap")],
    )
    let v_neutral_path : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_neutral, "geometry"), "attributes"),
      "position",
    )
    let v_start : @bridge.V = @bridge.checked_call(v_neutral, "localToWorld", [
      @bridge.checked_call(
        @bridge.checked_construct(v__vector3, []),
        "fromBufferAttribute",
        [v_neutral_path, @bridge.value(0)],
      ),
    ])
    let v_neutral_hit : @bridge.V = @bridge.get(
      @bridge.checked_call(
        @bridge.checked_construct(v__raycaster, [
          v_start,
          @bridge.checked_construct(v__vector3, [
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(0),
          ]),
          @bridge.value(0),
          @bridge.value(1),
        ]),
        "intersectObject",
        [v_catcher],
      ),
      @bridge.text(@bridge.value(0)),
    )
    let v_terminal : @bridge.V = @bridge.checked_call(
      v_root,
      "getObjectByName",
      [@bridge.value("Terminal scan beam")],
    )
    let v_finish : @bridge.V = @bridge.checked_call(
      v_terminal,
      "localToWorld",
      [
        @bridge.checked_call(
          @bridge.checked_construct(v__vector3, []),
          "fromBufferAttribute",
          [v_trace, v_last],
        ),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_neutral, "visible")),
                  ),
                  () => @bridge.value(!@bridge.truth(v_neutral_hit)),
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_good, "visible")))
                },
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_spot, "visible")))
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_finish, "y"),
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_neutral_hit, "point"), "y"),
                    ) -
                    @bridge.number(@bridge.value(0.22)),
                  ),
                  ">=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_finish, "y")) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.checked_call(v_spot, "getWorldPosition", [
                          @bridge.checked_construct(v__vector3, []),
                        ]),
                        "y",
                      ),
                    ),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "IM-09 the unbent neutral must stop above the deflected accepted beam",
          ),
        ]),
      )
    }
  }
  @bridge.missing
}
