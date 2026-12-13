///|
/// src/ui/landmark-studio/web/equipment-workshop-core.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_group : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
    let v_node : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.put(v_node, "name", v_name) |> ignore
    @bridge.call(@bridge.get(v_node, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(v_parent, "add", [v_node]) |> ignore
    return v_node
  })
  let v_batch_architecture : @bridge.V = @bridge.value((
    v_source : @bridge.V,
    v_destination : @bridge.V,
  ) => {
    let v_batches : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    @bridge.call(v_source, "updateMatrixWorld", [@bridge.value(true)]) |> ignore
    @bridge.call(v_source, "traverse", [
      @bridge.value((v_mesh : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_mesh, "isMesh"))),
          ) {
          return @bridge.missing
        }
        let v_key : @bridge.V = @equipment_shapes.batch_key(v_mesh)
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_batches, "has", [v_key])),
            ),
          ) {
          @bridge.call(v_batches, "set", [v_key, @bridge.list([])]) |> ignore
        }
        @bridge.call(@bridge.call(v_batches, "get", [v_key]), "push", [v_mesh])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    for item_4034 in @bridge.entries(@bridge.call(v_batches, "values", [])) {
      let v_meshes : @bridge.V = item_4034
      let group_4085 : @bridge.V = v_meshes
      let v_first : @bridge.V = @bridge.get(group_4085, "0")
      let v_instances : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
        [
          @bridge.get(v_first, "geometry"),
          @bridge.get(v_first, "material"),
          @bridge.get(v_meshes, "length"),
        ],
      )
      @bridge.call(v_meshes, "forEach", [
        @bridge.value((v_mesh : @bridge.V, v_index : @bridge.V) => {
          @bridge.call(v_instances, "setMatrixAt", [
            v_index,
            @bridge.get(v_mesh, "matrixWorld"),
          ])
        }),
      ])
      |> ignore
      @bridge.call(v_instances, "computeBoundingSphere", []) |> ignore
      @bridge.call(v_destination, "add", [v_instances]) |> ignore
    }
    @bridge.missing
  })
  let v_animate_agent : @bridge.V = @bridge.value((
    v_agent : @bridge.V,
    v_t : @bridge.V,
    v_stage : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_transport : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let group_13473 : @bridge.V = v_agent
    let v_root : @bridge.V = @bridge.get(group_13473, "root")
    let v_limbs : @bridge.V = @bridge.get(group_13473, "limbs")
    let v_x : @bridge.V = @bridge.get(group_13473, "x")
    let v_z : @bridge.V = @bridge.get(group_13473, "z")
    let v_index : @bridge.V = @bridge.get(group_13473, "index")
    let v_active : @bridge.V = @bridge.value(@bridge.equal(v_stage, v_index))
    let v_walking : @bridge.V = @bridge.and_then(v_transport, () => v_active)
    let v_phase : @bridge.V = @bridge.add(
      @bridge.value(@bridge.number(v_t) * @bridge.number(@bridge.value(2.8))),
      @bridge.value(
        @bridge.number(v_index) * @bridge.number(@bridge.value(0.85)),
      ),
    )
    @bridge.put(
      @bridge.get(v_root, "position"),
      "x",
      if @bridge.truth(v_walking) {
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.value(-@bridge.number(@bridge.value(5.7))),
            @bridge.value(7.2),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_t) - @bridge.number(@bridge.value(18)),
                  ),
                ) /
                @bridge.number(@bridge.value(9)),
              ),
            ]),
          ],
        )
      } else {
        v_x
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_root, "position"),
      "z",
      @bridge.add(
        v_z,
        if @bridge.truth(
            @bridge.and_then(v_active, () => {
              @bridge.value(!@bridge.truth(v_walking))
            }),
          ) {
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(0.4)),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.16)),
          )
        } else {
          @bridge.value(0)
        },
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_root, "position"),
      "y",
      if @bridge.truth(v_walking) {
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(2)),
                ),
              ]),
            ]),
          ) *
          @bridge.number(@bridge.value(0.055)),
        )
      } else {
        @bridge.value(0)
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_root, "rotation"),
      "y",
      if @bridge.truth(v_walking) {
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        )
      } else {
        @bridge.add(
          @bridge.get(@bridge.global("Math"), "PI"),
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(0.44)),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.16)),
          ),
        )
      },
    )
    |> ignore
    for item_13882 in @bridge.entries(@bridge.call(v_limbs, "entries", [])) {
      let group_13893 : @bridge.V = item_13882
      let v_i : @bridge.V = @bridge.get(group_13893, "0")
      let group_13896 : @bridge.V = @bridge.get(group_13893, "1")
      let v_arm : @bridge.V = @bridge.get(group_13896, "arm")
      let v_leg : @bridge.V = @bridge.get(group_13896, "leg")
      let v_side : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
        ) {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      } else {
        @bridge.value(1)
      }
      @bridge.put(
        @bridge.get(v_arm, "rotation"),
        "x",
        if @bridge.truth(v_walking) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(v_phase) * @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ),
              ),
            ) *
            @bridge.number(@bridge.value(0.45)),
          )
        } else if @bridge.truth(v_active) {
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.95))),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.add(
                    v_phase,
                    @bridge.value(
                      @bridge.number(v_i) * @bridge.number(@bridge.value(0.7)),
                    ),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(0.23)),
            ),
          )
        } else {
          @bridge.value(-@bridge.number(@bridge.value(0.16)))
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_arm, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            if @bridge.truth(v_active) {
              @bridge.value(0.19)
            } else {
              @bridge.value(0.12)
            },
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_leg, "rotation"),
        "x",
        if @bridge.truth(v_walking) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_side))) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(v_phase) * @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ),
              ),
            ) *
            @bridge.number(@bridge.value(0.43)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
    }
    @bridge.missing
  })
  let v_checkpoint_results : @bridge.V = @bridge.value((
    v_stages : @bridge.V,
    v_settle : @bridge.V,
    v_find : @bridge.V,
    v_root : @bridge.V,
  ) => {
    let v_readings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prior : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_invalidate.val = @bridge.value(() => {
      @bridge.put(v_readings.val, "length", @bridge.value(0)) |> ignore
      @bridge.call(v_prior.val, "clear", []) |> ignore
      @bridge.missing
    })
    v_readings.val = @bridge.list([])
    v_prior.val = @bridge.construct(@bridge.global("Map"), [])
    let mut v_last_time : @bridge.V = @bridge.value(0)
    let mut v_restore_fault : @bridge.V = @bridge.missing
    return @bridge.object([
      (
        "evaluate",
        @bridge.value((v_time : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_time, v_last_time, "<")),
            ) {
            @bridge.invoke(v_invalidate.val, []) |> ignore
          }
          ({
            v_last_time = v_time
            v_last_time
          })
          |> ignore
          for
            item_22846 in @bridge.entries(@bridge.call(v_stages, "entries", [])) {
            let group_22857 : @bridge.V = item_22846
            let v_index : @bridge.V = @bridge.get(group_22857, "0")
            let v_step : @bridge.V = @bridge.get(group_22857, "1")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_step, "measure"))),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_time,
                        @bridge.get(v_step, "checkAt"),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              continue
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(v_readings.val, @bridge.text(v_index)),
                  ),
                ),
              ) {
              let v_samples : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
              v_samples.val = @bridge.call(
                @bridge.or_else(@bridge.get(v_step, "samples"), () => {
                  @bridge.list([
                    @bridge.or_else(@bridge.get(v_step, "to"), () => {
                      @bridge.value(1)
                    }),
                  ])
                }),
                "map",
                [
                  @bridge.value((v_phase : @bridge.V) => {
                    @bridge.invoke(v_settle, [
                      @bridge.get(v_step, "checkAt"),
                      v_index,
                      v_phase,
                    ])
                    |> ignore
                    return @bridge.object([
                      ("phase", v_phase),
                      (
                        "value",
                        @bridge.call(v_step, "measure", [
                          v_find,
                          @bridge.object([
                            ("phase", v_phase),
                            ("prior", v_prior.val),
                          ]),
                        ]),
                      ),
                    ])
                  }),
                ],
              )
              let v_valid : @bridge.V = @bridge.call(v_samples.val, "every", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_23213 : @bridge.V = arg_0
                  let v_value : @bridge.V = @bridge.get(group_23213, "value")
                  @bridge.and_then(
                    @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_value, @bridge.value(0), ">="),
                      )
                    },
                  )
                }),
              ])
              v_value.val = if @bridge.truth(v_valid) {
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_samples.val, "map", [
                        @bridge.value((v_sample : @bridge.V) => {
                          @bridge.get(v_sample, "value")
                        }),
                      ]),
                    ]),
                  ]),
                )
              } else {
                @bridge.global("Infinity")
              }
              let v_reading : @bridge.V = @bridge.object([
                ("label", @bridge.get(v_step, "metric")),
                ("unit", @bridge.get(v_step, "unit")),
                ("limit", @bridge.get(v_step, "limit")),
                ("value", v_value.val),
                ("samples", v_samples.val),
                (
                  "passed",
                  @bridge.and_then(v_valid, () => {
                    @bridge.value(
                      @bridge.compare(
                        v_value.val,
                        @bridge.get(v_step, "limit"),
                        "<=",
                      ),
                    )
                  }),
                ),
              ])
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_reading, "passed"), () => {
                    @bridge.get(v_step, "calibration")
                  }),
                ) {
                @bridge.put(
                  v_reading,
                  "adjustment",
                  @bridge.call(v_step, "calibration", [v_find]),
                )
                |> ignore
              }
              @bridge.put(v_readings.val, @bridge.text(v_index), v_reading)
              |> ignore
              @bridge.call(v_prior.val, "set", [
                @bridge.get(v_step, "name"),
                v_reading,
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(v_readings.val, @bridge.text(v_index)),
                      "passed",
                    ),
                  ),
                ),
              ) {
              return v_index
            }
          }
          return @bridge.value(-@bridge.number(@bridge.value(1)))
        }),
      ),
      (
        "reading",
        @bridge.value((v_index : @bridge.V) => {
          return @bridge.get(v_readings.val, @bridge.text(v_index))
        }),
      ),
      ("prior", v_prior.val),
      (
        "injectFault",
        @bridge.value((v_index : @bridge.V) => {
          let v_fault : Ref[@bridge.V] = Ref(@bridge.missing)
          v_fault.val = @bridge.get(
            @bridge.get(v_stages, @bridge.text(v_index)),
            "fault",
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_fault.val))) {
            return @bridge.value(false)
          }
          @bridge.invoke_if(v_restore_fault, []) |> ignore
          ({
            v_restore_fault = @bridge.invoke(
              @bridge.get(bindings, "applyFixtureFault"),
              [
                v_root,
                @bridge.value(() => @bridge.invoke(v_fault.val, [v_find])),
              ],
            )
            v_restore_fault
          })
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "repairFault",
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_restore_fault))) {
            return @bridge.value(false)
          }
          @bridge.invoke(v_restore_fault, []) |> ignore
          ({
            v_restore_fault = @bridge.missing
            v_restore_fault
          })
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          return @bridge.value(true)
        }),
      ),
    ])
  })
  let v_geometry : @bridge.V = @bridge.object([
    (
      "box",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
        [],
      ),
    ),
    (
      "cylinder",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
        [
          @bridge.value(0.5),
          @bridge.value(0.5),
          @bridge.value(1),
          @bridge.value(18),
        ],
      ),
    ),
    (
      "head",
      @equipment_shapes.sphere(
        @bridge.get(@bridge.get(bindings, "Rend"), "SphereGeometry"),
        [@bridge.value(0.5), @bridge.value(14), @bridge.value(10)],
      ),
    ),
    (
      "shadow",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CircleGeometry"),
        [@bridge.value(0.5), @bridge.value(24)],
      ),
    ),
  ])
  let v_paint : @bridge.V = @bridge.call(
    @bridge.global("Object"),
    "fromEntries",
    [
      @bridge.call(
        @bridge.call(@bridge.global("Object"), "entries", [
          @bridge.object([
            ("foundation", @bridge.value(10004639)),
            ("floor", @bridge.value(14344154)),
            ("aisle", @bridge.value(12769482)),
            ("wall", @bridge.value(15263964)),
            ("column", @bridge.value(12110017)),
            ("bench", @bridge.value(6457228)),
            ("shell", @bridge.value(15788501)),
            ("rail", @bridge.value(5467508)),
            ("steel", @bridge.value(8033435)),
            ("dark", @bridge.value(3296341)),
            ("teal", @bridge.value(5742231)),
            ("glass", @bridge.value(10733514)),
            ("amber", @bridge.value(14788428)),
            ("orange", @bridge.value(13004617)),
            ("copper", @bridge.value(11105106)),
            ("rubber", @bridge.value(3885130)),
            ("crate", @bridge.value(13939328)),
            ("stripe", @bridge.value(16048299)),
            ("foam", @bridge.value(7701891)),
            ("navy", @bridge.value(4219757)),
            ("lawn", @bridge.value(11716493)),
            ("leaf", @bridge.value(7970668)),
            ("bark", @bridge.value(8548956)),
            ("green", @bridge.value(7726759)),
            ("red", @bridge.value(14386270)),
          ]),
        ]),
        "map",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2602 : @bridge.V = arg_0
            let v_name : @bridge.V = @bridge.get(group_2602, "0")
            let v_color : @bridge.V = @bridge.get(group_2602, "1")
            @bridge.list([
              v_name,
              @bridge.construct(
                @bridge.get(
                  @bridge.get(bindings, "Rend"),
                  "MeshStandardMaterial",
                ),
                [
                  @bridge.object([
                    ("color", v_color),
                    ("roughness", @bridge.value(0.82)),
                  ]),
                ],
              ),
            ])
          }),
        ],
      ),
    ],
  )
  let v_part : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_shape : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    let v_mesh : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.get(v_geometry, @bridge.text(v_shape)),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_material)),
                @bridge.value("string"),
              ),
            ),
          ) {
          @bridge.get(v_paint, @bridge.text(v_material))
        } else {
          v_material
        },
      ],
    )
    @bridge.call(@bridge.get(v_mesh, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(@bridge.get(v_mesh, "scale"), "set", [v_w, v_h, v_d]) |> ignore
    @bridge.call(v_parent, "add", [v_mesh]) |> ignore
    return v_mesh
  })
  let v_box : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    return @bridge.invoke(v_part, [
      v_parent,
      @bridge.value("box"),
      v_material,
      v_x,
      v_y,
      v_z,
      v_w,
      v_h,
      v_d,
    ])
  })
  let v_shadow : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_d : @bridge.V,
  ) => {
    let v_mesh : @bridge.V = @bridge.invoke(v_part, [
      v_parent,
      @bridge.value("shadow"),
      @bridge.value("shadow"),
      v_x,
      @bridge.value(0.014),
      v_z,
      v_w,
      v_d,
      @bridge.value(1),
    ])
    @bridge.put(
      @bridge.get(v_mesh, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.missing
  })
  let v_workbench : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_w : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(2.6))
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("bench"),
      v_x,
      @bridge.value(0.72),
      v_z,
      v_w,
      @bridge.value(0.14),
      @bridge.value(1.16),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("glass"),
      v_x,
      @bridge.value(0.65),
      v_z,
      @bridge.add(v_w, @bridge.value(0.03)),
      @bridge.value(0.03),
      @bridge.value(1.18),
    ])
    |> ignore
    for
      item_6148 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_dx : @bridge.V = item_6148
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("rail"),
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_dx) * @bridge.number(v_w)),
            ) *
            @bridge.number(@bridge.value(0.42)),
          ),
        ),
        @bridge.value(0.34),
        v_z,
        @bridge.value(0.13),
        @bridge.value(0.69),
        @bridge.value(0.95),
      ])
      |> ignore
    }
    @bridge.invoke(v_shadow, [
      v_parent,
      v_x,
      v_z,
      @bridge.add(v_w, @bridge.value(0.32)),
      @bridge.value(1.5),
    ])
    |> ignore
    @bridge.missing
  })
  let v_controller : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("steel"),
      v_x,
      @bridge.value(0.66),
      v_z,
      @bridge.value(0.72),
      @bridge.value(1.32),
      @bridge.value(0.56),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("navy"),
      v_x,
      @bridge.value(0.68),
      @bridge.add(v_z, @bridge.value(0.29)),
      @bridge.value(0.6),
      @bridge.value(1.08),
      @bridge.value(0.04),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("glass"),
      v_x,
      @bridge.value(1.23),
      @bridge.add(v_z, @bridge.value(0.29)),
      @bridge.value(0.53),
      @bridge.value(0.26),
      @bridge.value(0.04),
    ])
    |> ignore
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_6442 = true
      while true {
        if first_6442 {
          first_6442 = false
        } else {
          ({
            let prior = v_index
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_index, @bridge.value(3), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("amber"),
          @bridge.add(
            @bridge.value(
              @bridge.number(v_x) - @bridge.number(@bridge.value(0.16)),
            ),
            @bridge.value(
              @bridge.number(v_index) * @bridge.number(@bridge.value(0.16)),
            ),
          ),
          @bridge.value(1),
          @bridge.add(v_z, @bridge.value(0.323)),
          @bridge.value(0.075),
          @bridge.value(0.06),
          @bridge.value(0.035),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  let v_serial_plate : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_serial : @bridge.V,
  ) => {
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("navy"),
      @bridge.value(-@bridge.number(@bridge.value(0.19))),
      @bridge.value(0.117),
      @bridge.value(0.522),
      @bridge.value(0.79),
      @bridge.value(0.14),
      @bridge.value(0.037),
    ])
    |> ignore
    let v_canvas : @bridge.V = @bridge.method_if(
      @bridge.get(@bridge.global("globalThis"), "document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    let v_surface : @bridge.V = @bridge.method_if(v_canvas, "getContext", [
      @bridge.value("2d"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      return @bridge.missing
    }
    @bridge.put(v_canvas, "width", @bridge.value(400)) |> ignore
    @bridge.put(v_canvas, "height", @bridge.value(68)) |> ignore
    @bridge.put(v_surface, "fillStyle", @bridge.value("#31545d")) |> ignore
    @bridge.call(v_surface, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(400),
      @bridge.value(68),
    ])
    |> ignore
    @bridge.put(v_surface, "fillStyle", @bridge.value("#f4ebd8")) |> ignore
    @bridge.put(v_surface, "font", @bridge.value("bold 32px monospace"))
    |> ignore
    @bridge.put(v_surface, "textAlign", @bridge.value("center")) |> ignore
    @bridge.put(v_surface, "textBaseline", @bridge.value("middle")) |> ignore
    @bridge.call(v_surface, "fillText", [
      v_serial,
      @bridge.value(200),
      @bridge.value(34),
    ])
    |> ignore
    let v_texture : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "CanvasTexture"),
      [v_canvas],
    )
    @bridge.put(
      v_texture,
      "colorSpace",
      @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
    )
    |> ignore
    let v_label : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [@bridge.value(0.77), @bridge.value(0.13)],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
          [@bridge.object([("map", v_texture)])],
        ),
      ],
    )
    @bridge.call(@bridge.get(v_label, "position"), "set", [
      @bridge.value(-@bridge.number(@bridge.value(0.19))),
      @bridge.value(0.117),
      @bridge.value(0.544),
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_label]) |> ignore
    @bridge.missing
  })
  let v_make_agent : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_index : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_color : @bridge.V,
  ) => {
    let v_root : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.add(
        @bridge.value("Agent "),
        @bridge.add(v_index, @bridge.value(1)),
      ),
      v_x,
      @bridge.value(0),
      v_z,
    ])
    let v_uniform : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [@bridge.object([("color", v_color), ("roughness", @bridge.value(0.86))])],
    )
    @bridge.invoke(v_part, [
      v_root,
      @bridge.value("head"),
      v_uniform,
      @bridge.value(0),
      @bridge.value(1.01),
      @bridge.value(0),
      @bridge.value(0.47),
      @bridge.value(0.57),
      @bridge.value(0.34),
    ])
    |> ignore
    @bridge.invoke(v_part, [
      v_root,
      @bridge.value("head"),
      @bridge.value("skin"),
      @bridge.value(0),
      @bridge.value(1.45),
      @bridge.value(0.015),
      @bridge.value(0.33),
      @bridge.value(0.38),
      @bridge.value(0.33),
    ])
    |> ignore
    @bridge.invoke(v_part, [
      v_root,
      @bridge.value("head"),
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(1.56),
      @bridge.value(0),
      @bridge.value(0.35),
      @bridge.value(0.25),
      @bridge.value(0.35),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_root,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(1.454),
      @bridge.value(0.164),
      @bridge.value(0.24),
      @bridge.value(0.069),
      @bridge.value(0.031),
    ])
    |> ignore
    let v_limbs : @bridge.V = @bridge.list([])
    for
      item_12922 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_12922
      let v_arm : @bridge.V = @bridge.invoke(v_group, [
        v_root,
        @bridge.value("Arm"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.24)),
        ),
        @bridge.value(1.16),
        @bridge.value(0),
      ])
      @bridge.invoke(v_part, [
        v_arm,
        @bridge.value("head"),
        v_uniform,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.17))),
        @bridge.value(0),
        @bridge.value(0.15),
        @bridge.value(0.39),
        @bridge.value(0.158),
      ])
      |> ignore
      let v_hand : @bridge.V = @bridge.invoke(v_part, [
        v_arm,
        @bridge.value("head"),
        @bridge.value("shell"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.36))),
        @bridge.value(0),
        @bridge.value(0.128),
        @bridge.value(0.15),
        @bridge.value(0.14),
      ])
      @bridge.put(v_hand, "name", @bridge.value("Glove")) |> ignore
      let v_leg : @bridge.V = @bridge.invoke(v_group, [
        v_root,
        @bridge.value("Leg"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.12)),
        ),
        @bridge.value(0.83),
        @bridge.value(0),
      ])
      @bridge.invoke(v_part, [
        v_leg,
        @bridge.value("head"),
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.33))),
        @bridge.value(0),
        @bridge.value(0.17),
        @bridge.value(0.68),
        @bridge.value(0.16),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_leg,
        @bridge.value("rubber"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.737))),
        @bridge.value(0.045),
        @bridge.value(0.16),
        @bridge.value(0.13),
        @bridge.value(0.26),
      ])
      |> ignore
      @bridge.call(v_limbs, "push", [
        @bridge.object([("arm", v_arm), ("leg", v_leg), ("hand", v_hand)]),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      @bridge.get(@bridge.get(v_limbs, @bridge.text(@bridge.value(1))), "arm"),
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.38))),
      @bridge.value(0.075),
      @bridge.value(0.08),
      @bridge.value(0.13),
      @bridge.value(0.075),
    ])
    |> ignore
    return @bridge.object([
      ("root", v_root),
      ("limbs", v_limbs),
      ("x", v_x),
      ("z", v_z),
      ("index", v_index),
    ])
  })
  let v_draw_transfer_lane : @bridge.V = @bridge.value((
    v_architecture : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
  ) => {
    let v_dx : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_to, "x")) -
      @bridge.number(@bridge.get(v_from, "x")),
    )
    let v_dz : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_to, "z")) -
      @bridge.number(@bridge.get(v_from, "z")),
    )
    let v_length : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
      v_dx, v_dz,
    ])
    let v_angle : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
      v_dx, v_dz,
    ])
    for
      item_27499 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.52))),
          @bridge.value(2.52),
        ]),
      ) {
      let v_offset : @bridge.V = item_27499
      let v_side_x : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_dz) / @bridge.number(v_length)),
        ) *
        @bridge.number(v_offset),
      )
      let v_side_z : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_dx))) /
            @bridge.number(v_length),
          ),
        ) *
        @bridge.number(v_offset),
      )
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_box, [
            v_architecture,
            @bridge.value("stripe"),
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_from, "x"), @bridge.get(v_to, "x")),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
              v_side_x,
            ),
            @bridge.value(0.028),
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_from, "z"), @bridge.get(v_to, "z")),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
              v_side_z,
            ),
            @bridge.value(0.09),
            @bridge.value(0.014),
            v_length,
          ]),
          "rotation",
        ),
        "y",
        v_angle,
      )
      |> ignore
    }
    {
      let mut v_distance : @bridge.V = @bridge.value(2)
      let mut first_27713 = true
      while true {
        if first_27713 {
          first_27713 = false
        } else {
          ({
            v_distance = @bridge.add(v_distance, @bridge.value(3))
            v_distance
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_distance, v_length, "<")),
          ) {
          break
        }
        let v_fraction : @bridge.V = @bridge.value(
          @bridge.number(v_distance) / @bridge.number(v_length),
        )
        @bridge.put(
          @bridge.get(
            @bridge.invoke(v_box, [
              v_architecture,
              @bridge.value("shell"),
              @bridge.add(
                @bridge.get(v_from, "x"),
                @bridge.value(@bridge.number(v_dx) * @bridge.number(v_fraction)),
              ),
              @bridge.value(0.035),
              @bridge.add(
                @bridge.get(v_from, "z"),
                @bridge.value(@bridge.number(v_dz) * @bridge.number(v_fraction)),
              ),
              @bridge.value(0.13),
              @bridge.value(0.018),
              @bridge.value(0.62),
            ]),
            "rotation",
          ),
          "y",
          v_angle,
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  @bridge.call(
    @bridge.get(@bridge.get(v_paint, "green"), "emissive"),
    "setHex",
    [@bridge.value(2717788)],
  )
  |> ignore
  @bridge.call(@bridge.get(@bridge.get(v_paint, "red"), "emissive"), "setHex", [
    @bridge.value(6238754),
  ])
  |> ignore
  @bridge.put(
    v_paint,
    "shadow",
    @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(4023137)),
          ("transparent", @bridge.value(true)),
          ("opacity", @bridge.value(0.15)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    ),
  )
  |> ignore
  @bridge.put(
    v_paint,
    "skin",
    @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(14132356)),
          ("roughness", @bridge.value(0.95)),
        ]),
      ],
    ),
  )
  |> ignore
  let v_running_datum : @bridge.V = @bridge.value(2.84)
  let v_ease : @bridge.V = @bridge.value((
    v_time : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
  ) => {
    // Successive operations at the same dock have a zero-duration transfer.
    // Resolve its endpoints before normalizing time to avoid 0 / 0.
    if @bridge.number(v_time) <= @bridge.number(v_from) {
      return @bridge.value(0)
    }
    if @bridge.number(v_time) >= @bridge.number(v_to) {
      return @bridge.value(1)
    }
    @bridge.call(
      @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
      "smoothstep",
      [v_time, v_from, v_to],
    )
  })
  let v_disc : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_height : @bridge.V,
  ) => {
    return @bridge.invoke(v_part, [
      v_parent,
      @bridge.value("cylinder"),
      v_material,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_height,
      v_diameter,
    ])
  })
  let v_make_hall : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_rail_aisle : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(true)
    })
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("foundation"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.38))),
      @bridge.value(0),
      @bridge.value(53),
      @bridge.value(0.62),
      @bridge.value(19),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("floor"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0),
      @bridge.value(52),
      @bridge.value(0.16),
      @bridge.value(18),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("aisle"),
      @bridge.value(0),
      @bridge.value(0.012),
      @bridge.value(5),
      @bridge.value(51.5),
      @bridge.value(0.024),
      @bridge.value(3.7),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("lawn"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(8.52),
      @bridge.value(52),
      @bridge.value(0.12),
      @bridge.value(1),
    ])
    |> ignore
    for
      item_4575 in @bridge.entries(
        @bridge.list([@bridge.value(3.05), @bridge.value(6.95)]),
      ) {
      let v_z : @bridge.V = item_4575
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("stripe"),
        @bridge.value(0),
        @bridge.value(0.025),
        v_z,
        @bridge.value(51.5),
        @bridge.value(0.014),
        @bridge.value(0.09),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("wall"),
      @bridge.value(0),
      @bridge.value(2.18),
      @bridge.value(-@bridge.number(@bridge.value(8.55))),
      @bridge.value(51.8),
      @bridge.value(4.36),
      @bridge.value(0.24),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("column"),
      @bridge.value(0),
      @bridge.value(4.38),
      @bridge.value(-@bridge.number(@bridge.value(8.55))),
      @bridge.value(51.9),
      @bridge.value(0.26),
      @bridge.value(0.4),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("column"),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(-@bridge.number(@bridge.value(8.39))),
      @bridge.value(51.6),
      @bridge.value(0.68),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(3.3),
      @bridge.value(-@bridge.number(@bridge.value(8.36))),
      @bridge.value(51.6),
      @bridge.value(0.11),
      @bridge.value(0.09),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_parent,
      @bridge.value("column"),
      @bridge.value(0),
      @bridge.value(4.75),
      @bridge.value(-@bridge.number(@bridge.value(6.12))),
      @bridge.value(52),
      @bridge.value(0.28),
      @bridge.value(0.21),
    ])
    |> ignore
    {
      let mut v_x : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(25.5)),
      )
      let mut first_4904 = true
      while true {
        if first_4904 {
          first_4904 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(8.5))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(25.5), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("column"),
          v_x,
          @bridge.value(2.17),
          @bridge.value(-@bridge.number(@bridge.value(8.31))),
          @bridge.value(0.29),
          @bridge.value(4.34),
          @bridge.value(0.42),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("column"),
          v_x,
          @bridge.value(2.35),
          @bridge.value(-@bridge.number(@bridge.value(6.13))),
          @bridge.value(0.23),
          @bridge.value(4.7),
          @bridge.value(0.24),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("column"),
          v_x,
          @bridge.value(4.75),
          @bridge.value(-@bridge.number(@bridge.value(5.19))),
          @bridge.value(0.19),
          @bridge.value(0.23),
          @bridge.value(1.96),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("shell"),
          @bridge.add(v_x, @bridge.value(0.65)),
          @bridge.value(4.59),
          @bridge.value(-@bridge.number(@bridge.value(5))),
          @bridge.value(1.35),
          @bridge.value(0.08),
          @bridge.value(0.21),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(v_x, @bridge.value(0.65)),
          @bridge.value(4.67),
          @bridge.value(-@bridge.number(@bridge.value(5))),
          @bridge.value(1.45),
          @bridge.value(0.08),
          @bridge.value(0.28),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(25), ">=")),
          ) {
          continue
        }
        for
          item_5227 in @bridge.entries(
            @bridge.list([
              @bridge.value(1.55),
              @bridge.value(3.45),
              @bridge.value(5.35),
              @bridge.value(7.25),
            ]),
          ) {
          let v_offset : @bridge.V = item_5227
          @bridge.invoke(v_box, [
            v_parent,
            @bridge.value("glass"),
            @bridge.add(v_x, v_offset),
            @bridge.value(2.27),
            @bridge.value(-@bridge.number(@bridge.value(8.37))),
            @bridge.value(1.6),
            @bridge.value(1.5),
            @bridge.value(0.1),
          ])
          |> ignore
          @bridge.invoke(v_box, [
            v_parent,
            @bridge.value("shell"),
            @bridge.add(v_x, v_offset),
            @bridge.value(2.4),
            @bridge.value(-@bridge.number(@bridge.value(8.3))),
            @bridge.value(0.05),
            @bridge.value(1.45),
            @bridge.value(0.04),
          ])
          |> ignore
        }
      }
    }
    for
      item_5402 in @bridge.entries(
        if @bridge.truth(v_rail_aisle) {
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(22))),
            @bridge.value(-@bridge.number(@bridge.value(13))),
            @bridge.value(-@bridge.number(@bridge.value(4.5))),
            @bridge.value(5.5),
            @bridge.value(14.5),
            @bridge.value(24.6),
          ])
        } else {
          @bridge.list([])
        },
      ) {
      let v_x : @bridge.V = item_5402
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("stripe"),
        v_x,
        @bridge.value(0.026),
        @bridge.value(-@bridge.number(@bridge.value(0.45))),
        @bridge.value(0.08),
        @bridge.value(0.017),
        @bridge.value(6.68),
      ])
      |> ignore
      for
        item_5519 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.45))),
            @bridge.value(0),
            @bridge.value(0.45),
          ]),
        ) {
        let v_dx : @bridge.V = item_5519
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("shell"),
          @bridge.add(v_x, v_dx),
          @bridge.value(0.036),
          @bridge.value(5.95),
          @bridge.value(0.17),
          @bridge.value(0.02),
          @bridge.value(1.12),
        ])
        |> ignore
      }
    }
    for
      item_5619 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(24))),
          @bridge.value(-@bridge.number(@bridge.value(13))),
          @bridge.value(-@bridge.number(@bridge.value(3))),
          @bridge.value(7),
          @bridge.value(17),
          @bridge.value(25),
        ]),
      ) {
      let v_x : @bridge.V = item_5619
      @bridge.invoke(v_disc, [
        v_parent,
        @bridge.value("bark"),
        v_x,
        @bridge.value(0.33),
        @bridge.value(8.6),
        @bridge.value(0.15),
        @bridge.value(0.65),
      ])
      |> ignore
      @bridge.invoke(v_part, [
        v_parent,
        @bridge.value("head"),
        @bridge.value("leaf"),
        v_x,
        @bridge.value(0.79),
        @bridge.value(8.57),
        @bridge.value(1.1),
        @bridge.value(0.8),
        @bridge.value(0.74),
      ])
      |> ignore
      @bridge.invoke(v_part, [
        v_parent,
        @bridge.value("head"),
        @bridge.value("lawn"),
        @bridge.add(v_x, @bridge.value(0.36)),
        @bridge.value(0.98),
        @bridge.value(8.56),
        @bridge.value(0.6),
        @bridge.value(0.55),
        @bridge.value(0.56),
      ])
      |> ignore
    }
    for
      item_5821 in @bridge.entries(
        if @bridge.truth(v_rail_aisle) {
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(19.4))),
            @bridge.value(-@bridge.number(@bridge.value(10.5))),
            @bridge.value(-@bridge.number(@bridge.value(1.4))),
            @bridge.value(7.7),
            @bridge.value(17),
            @bridge.value(23.8),
          ])
        } else {
          @bridge.list([])
        },
      ) {
      let v_x : @bridge.V = item_5821
      @bridge.invoke(v_box, [
        v_parent,
        @bridge.value("navy"),
        v_x,
        @bridge.value(0.26),
        @bridge.value(2.75),
        @bridge.value(0.76),
        @bridge.value(0.18),
        @bridge.value(0.24),
      ])
      |> ignore
      for
        item_5937 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.3))),
            @bridge.value(0.3),
          ]),
        ) {
        let v_dx : @bridge.V = item_5937
        @bridge.invoke(v_box, [
          v_parent,
          @bridge.value("rail"),
          @bridge.add(v_x, v_dx),
          @bridge.value(0.11),
          @bridge.value(2.75),
          @bridge.value(0.075),
          @bridge.value(0.22),
          @bridge.value(0.075),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  let v_make_instrument : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_kind : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_fixture : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.add(v_kind, @bridge.value(" calibration fixture")),
      v_x,
      @bridge.value(0),
      v_z,
    ])
    let v_solids : @bridge.V = @bridge.invoke(v_group, [
      v_fixture,
      @bridge.value("Fixture frame"),
    ])
    let v_bench : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.invoke(v_workbench, [
      v_bench,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.72),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_bench,
      @bridge.value("dark"),
      @bridge.value(0.57),
      @bridge.value(1.08),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0.43),
      @bridge.value(0.43),
      @bridge.value(0.33),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_bench,
      @bridge.value("glass"),
      @bridge.value(0.57),
      @bridge.value(1.14),
      @bridge.value(-@bridge.number(@bridge.value(0.038))),
      @bridge.value(0.31),
      @bridge.value(0.16),
      @bridge.value(0.025),
    ])
    |> ignore
    let v_base : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(0.36)))
    let v_pillar : @bridge.V = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_height : @bridge.V,
    ) => {
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("steel"),
        v_x,
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(0.31))),
        @bridge.value(0.084),
        v_height,
        @bridge.value(0.11),
      ])
    })
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("optical"))),
      ) {
      @bridge.invoke(v_pillar, [
        v_base,
        @bridge.value(1.23),
        @bridge.value(0.78),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("rail"),
        v_base,
        @bridge.value(1.6),
        @bridge.value(-@bridge.number(@bridge.value(0.21))),
        @bridge.value(0.34),
        @bridge.value(0.26),
        @bridge.value(0.45),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_disc, [
            v_bench,
            @bridge.value("glass"),
            v_base,
            @bridge.value(1.6),
            @bridge.value(0.029),
            @bridge.value(0.17),
            @bridge.value(0.078),
          ]),
          "rotation",
        ),
        "x",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("amber"),
        @bridge.value(-@bridge.number(@bridge.value(0.11))),
        @bridge.value(1.35),
        @bridge.value(0.29),
        @bridge.value(0.055),
        @bridge.value(0.34),
        @bridge.value(0.29),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("vacuum"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("fluid"))),
        ),
      ) {
      for
        item_24869 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.22))),
            @bridge.value(0.22),
          ]),
        ) {
        let v_offset : @bridge.V = item_24869
        @bridge.invoke(v_disc, [
          v_bench,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("fluid"))),
            ) {
            @bridge.value("glass")
          } else {
            @bridge.value("steel")
          },
          @bridge.add(v_base, v_offset),
          @bridge.value(1.1),
          @bridge.value(-@bridge.number(@bridge.value(0.09))),
          @bridge.value(0.24),
          @bridge.value(0.55),
        ])
        |> ignore
        @bridge.invoke(v_disc, [
          v_bench,
          @bridge.value("copper"),
          @bridge.add(v_base, v_offset),
          @bridge.value(1.4),
          @bridge.value(-@bridge.number(@bridge.value(0.09))),
          @bridge.value(0.14),
          @bridge.value(0.04),
        ])
        |> ignore
      }
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("copper"),
        v_base,
        @bridge.value(1.49),
        @bridge.value(-@bridge.number(@bridge.value(0.09))),
        @bridge.value(0.47),
        @bridge.value(0.055),
        @bridge.value(0.05),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("electrical"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("thermal"))),
        ),
      ) {
      for
        item_25159 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.9),
            @bridge.value(1.08),
            @bridge.value(1.26),
          ]),
        ) {
        let v_y : @bridge.V = item_25159
        @bridge.invoke(v_box, [
          v_bench,
          @bridge.value("rail"),
          v_base,
          v_y,
          @bridge.value(-@bridge.number(@bridge.value(0.09))),
          @bridge.value(0.65),
          @bridge.value(0.14),
          @bridge.value(0.49),
        ])
        |> ignore
        for
          item_25249 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.18))),
              @bridge.value(0),
              @bridge.value(0.18),
            ]),
          ) {
          let v_dx : @bridge.V = item_25249
          @bridge.invoke(v_box, [
            v_bench,
            @bridge.value("amber"),
            @bridge.add(v_base, v_dx),
            v_y,
            @bridge.value(0.164),
            @bridge.value(0.07),
            @bridge.value(0.04),
            @bridge.value(0.025),
          ])
          |> ignore
        }
      }
      @bridge.invoke(v_box, [
        v_bench,
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("thermal"))),
          ) {
          @bridge.value("copper")
        } else {
          @bridge.value("teal")
        },
        v_base,
        @bridge.value(1.43),
        @bridge.value(-@bridge.number(@bridge.value(0.09))),
        @bridge.value(0.48),
        @bridge.value(0.084),
        @bridge.value(0.39),
      ])
      |> ignore
    } else {
      @bridge.invoke(v_pillar, [
        v_base,
        @bridge.value(1.21),
        @bridge.value(0.76),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("steel"),
        v_base,
        @bridge.value(1.55),
        @bridge.value(0.012),
        @bridge.value(0.69),
        @bridge.value(0.085),
        @bridge.value(0.105),
      ])
      |> ignore
      @bridge.invoke(v_disc, [
        v_bench,
        @bridge.value("copper"),
        @bridge.add(v_base, @bridge.value(0.3)),
        @bridge.value(1.32),
        @bridge.value(0.012),
        @bridge.value(0.062),
        @bridge.value(0.44),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_bench,
        @bridge.value("teal"),
        @bridge.add(v_base, @bridge.value(0.3)),
        @bridge.value(1),
        @bridge.value(0.012),
        @bridge.value(0.37),
        @bridge.value(0.09),
        @bridge.value(0.39),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_bench,
      @bridge.value("navy"),
      @bridge.value(0.57),
      @bridge.value(1.017),
      @bridge.value(0.418),
      @bridge.value(0.236),
      @bridge.value(0.21),
      @bridge.value(0.27),
    ])
    |> ignore
    @bridge.invoke(v_batch_architecture, [v_bench, v_solids]) |> ignore
    let v_control : @bridge.V = @bridge.invoke(v_box, [
      v_fixture,
      @bridge.value("amber"),
      @bridge.value(0.57),
      @bridge.value(1.082),
      @bridge.value(0.567),
      @bridge.value(0.09),
      @bridge.value(0.048),
      @bridge.value(0.07),
    ])
    @bridge.put(v_control, "name", @bridge.value("Fixture start control"))
    |> ignore
    let v_arm : @bridge.V = @bridge.invoke(v_group, [
      v_fixture,
      @bridge.value("Fixture head"),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(1.51),
      @bridge.value(0.1),
    ])
    @bridge.invoke(v_box, [
      v_arm,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.093),
      @bridge.value(0.12),
      @bridge.value(0.4),
    ])
    |> ignore
    let v_terminal : @bridge.V = @bridge.invoke(v_box, [
      v_arm,
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("optical"))),
        ) {
        @bridge.value("glass")
      } else {
        @bridge.value("copper")
      },
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.22),
      @bridge.value(0.12),
      @bridge.value(0.082),
      @bridge.value(0.072),
    ])
    @bridge.put(v_terminal, "name", @bridge.value("Fixture head tip")) |> ignore
    let v_sample : @bridge.V = @bridge.invoke(v_box, [
      v_fixture,
      @bridge.value("teal"),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(1.51),
      @bridge.value(0.479),
      @bridge.value(0.14),
      @bridge.value(0.1),
      @bridge.value(0.065),
    ])
    @bridge.put(v_sample, "name", @bridge.value("Fixture reference coupon"))
    |> ignore
    return @bridge.object([
      ("fixture", v_fixture),
      ("solids", v_solids),
      ("control", v_control),
      ("arm", v_arm),
      ("terminal", v_terminal),
      ("sample", v_sample),
      ("kind", v_kind),
    ])
  })
  let v_dress_service : @bridge.V = @bridge.value((
    v_parent : @bridge.V,
    v_dock : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_dock, "service"))),
      ) {
      return @bridge.missing
    }
    let v_rack : @bridge.V = @bridge.invoke(v_group, [
      v_parent,
      @bridge.add(@bridge.get(v_dock, "service"), @bridge.value(" service")),
      @bridge.get(v_dock, "x"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(6.95))),
    ])
    @bridge.invoke(v_workbench, [
      v_rack,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(2.74),
    ])
    |> ignore
    let v_twin : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_dock, "service"),
              @bridge.value("dualDrain"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_dock, "service"),
                @bridge.value("fluid"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_dock, "service"),
              @bridge.value("slurry"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_dock, "service"), @bridge.value("gas")),
        )
      },
    )
    if @bridge.truth(
        @bridge.alternative(v_twin, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_dock, "service"),
              @bridge.value("roughing"),
            ),
          )
        }),
      ) {
      let v_color : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_dock, "service"), @bridge.value("gas")),
          ),
        ) {
        @bridge.value("amber")
      } else {
        @bridge.value("teal")
      }
      for
        item_26554 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.74))),
            @bridge.value(0.66),
          ]),
        ) {
        let v_x : @bridge.V = item_26554
        @bridge.invoke(v_disc, [
          v_rack,
          v_color,
          v_x,
          @bridge.value(1.24),
          @bridge.value(0),
          @bridge.value(0.52),
          @bridge.value(0.92),
        ])
        |> ignore
        @bridge.invoke(v_disc, [
          v_rack,
          @bridge.value("steel"),
          v_x,
          @bridge.value(1.73),
          @bridge.value(0),
          @bridge.value(0.25),
          @bridge.value(0.095),
        ])
        |> ignore
        @bridge.invoke(v_box, [
          v_rack,
          @bridge.value("copper"),
          v_x,
          @bridge.value(1.86),
          @bridge.value(0),
          @bridge.value(0.078),
          @bridge.value(0.26),
          @bridge.value(0.079),
        ])
        |> ignore
      }
      @bridge.invoke(v_box, [
        v_rack,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(1.96),
        @bridge.value(0),
        @bridge.value(1.56),
        @bridge.value(0.066),
        @bridge.value(0.08),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_dock, "service"),
              @bridge.value("dualDrain"),
            ),
          ),
        ) {
        @bridge.invoke(v_box, [
          v_rack,
          @bridge.value("navy"),
          @bridge.value(0),
          @bridge.value(1.32),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(2.34),
          @bridge.value(0.16),
          @bridge.value(0.22),
        ])
        |> ignore
      }
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_dock, "service"),
              @bridge.value("isolation"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_dock, "service"),
                @bridge.value("optics"),
              ),
            )
          },
        ),
      ) {
      for
        item_26914 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.94))),
            @bridge.value(0.94),
          ]),
        ) {
        let v_x : @bridge.V = item_26914
        @bridge.invoke(v_disc, [
          v_rack,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.98),
          @bridge.value(0),
          @bridge.value(0.3),
          @bridge.value(0.52),
        ])
        |> ignore
      }
      @bridge.invoke(v_box, [
        v_rack,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(1.28),
        @bridge.value(0),
        @bridge.value(2.31),
        @bridge.value(0.16),
        @bridge.value(0.84),
      ])
      |> ignore
      for
        item_27024 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
            @bridge.value(0.66),
          ]),
        ) {
        let v_x : @bridge.V = item_27024
        @bridge.invoke(v_box, [
          v_rack,
          @bridge.value("glass"),
          v_x,
          @bridge.value(1.44),
          @bridge.value(0),
          @bridge.value(0.26),
          @bridge.value(0.28),
          @bridge.value(0.37),
        ])
        |> ignore
      }
    } else {
      for
        item_27103 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.96),
            @bridge.value(1.26),
            @bridge.value(1.56),
          ]),
        ) {
        let v_y : @bridge.V = item_27103
        @bridge.invoke(v_box, [
          v_rack,
          @bridge.value("dark"),
          @bridge.value(0),
          v_y,
          @bridge.value(0),
          @bridge.value(2.34),
          @bridge.value(0.242),
          @bridge.value(0.72),
        ])
        |> ignore
        for
          item_27186 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.76))),
              @bridge.value(0),
              @bridge.value(0.76),
            ]),
          ) {
          let v_x : @bridge.V = item_27186
          @bridge.invoke(v_box, [
            v_rack,
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_dock, "service"),
                    @bridge.value("thermal"),
                  ),
                ),
              ) {
              @bridge.value("copper")
            } else {
              @bridge.value("navy")
            },
            v_x,
            v_y,
            @bridge.value(0.38),
            @bridge.value(0.43),
            @bridge.value(0.14),
            @bridge.value(0.07),
          ])
          |> ignore
        }
        @bridge.invoke(v_box, [
          v_rack,
          @bridge.value("glass"),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          v_y,
          @bridge.value(0.42),
          @bridge.value(0.62),
          @bridge.value(0.068),
          @bridge.value(0.026),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  let v_manufacturing_families : @bridge.V = @bridge.list([
    @bridge.list([
      @bridge.list([
        @bridge.value("DP-02"),
        @bridge.value("ET-04"),
        @bridge.value("IM-09"),
      ]),
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./equipment-manufacturing-vacuum.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.get(v_module, "vacuumManufacturing")
            }),
          ],
        )
      }),
    ]),
    @bridge.list([
      @bridge.list([
        @bridge.value("LI-03"),
        @bridge.value("IN-05"),
        @bridge.value("TE-06"),
      ]),
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./equipment-manufacturing-optics.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.get(v_module, "opticsManufacturing")
            }),
          ],
        )
      }),
    ]),
    @bridge.list([
      @bridge.list([
        @bridge.value("WC-07"),
        @bridge.value("CT-08"),
        @bridge.value("CP-10"),
      ]),
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./equipment-manufacturing-wet.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.get(v_module, "wetManufacturing")
            }),
          ],
        )
      }),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("PK-11"), @bridge.value("FT-12")]),
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./equipment-manufacturing-package.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.get(v_module, "packageManufacturing")
            }),
          ],
        )
      }),
    ]),
  ])
  let v_load_manufacturing_plan : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    // Keep lookup failures as rejected promises and load only the selected family.
    let ready = @bridge.call(@bridge.global("Promise"), "resolve", [])
    let plans = @bridge.call(ready, "then", [
      @bridge.value(() => {
        let family = @bridge.call(v_manufacturing_families, "find", [
          @bridge.value((entry : @bridge.V) => {
            @bridge.call(@bridge.get(entry, "0"), "includes", [v_id])
          }),
        ])
        @bridge.call(family, "1", [])
      }),
    ])
    @bridge.call(plans, "then", [
      @bridge.value((catalog : @bridge.V) => {
        @bridge.get(catalog, @bridge.text(v_id))
      }),
    ])
  })
  let v_arm_down : @bridge.V = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(1))),
      @bridge.value(0),
    ],
  )
  let v_hand_direction : @bridge.V = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [],
  )
  let v_pressing : @bridge.V = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Quaternion"),
    [],
  )
  let v_operate_instrument : @bridge.V = @bridge.value((
    v_actor : @bridge.V,
    v_instrument : @bridge.V,
    v_engagement : @bridge.V,
  ) => {
    let group_28079 : @bridge.V = v_instrument
    let v_control : @bridge.V = @bridge.get(group_28079, "control")
    let v_fixture : @bridge.V = @bridge.get(group_28079, "fixture")
    let v_arm : @bridge.V = @bridge.get(group_28079, "arm")
    let v_kind : @bridge.V = @bridge.get(group_28079, "kind")
    let v_control_x : @bridge.V = @bridge.add(
      @bridge.get(@bridge.get(v_fixture, "position"), "x"),
      @bridge.get(@bridge.get(v_control, "position"), "x"),
    )
    let v_control_z : @bridge.V = @bridge.add(
      @bridge.get(@bridge.get(v_fixture, "position"), "z"),
      @bridge.get(@bridge.get(v_control, "position"), "z"),
    )
    let v_aim_y : @bridge.V = @bridge.get(
      @bridge.get(v_control, "position"),
      "y",
    )
    let v_extension : @bridge.V = @bridge.call(@bridge.global("Math"), "sqrt", [
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "pow", [
            @bridge.value(0.36),
            @bridge.value(2),
          ]),
        ) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "pow", [
            @bridge.value(
              @bridge.number(@bridge.value(1.16)) - @bridge.number(v_aim_y),
            ),
            @bridge.value(2),
          ]),
        ),
      ),
    ])
    let v_station_x : @bridge.V = @bridge.add(v_control_x, @bridge.value(0.24))
    let v_station_z : @bridge.V = @bridge.add(v_control_z, v_extension)
    @bridge.put(
      @bridge.get(@bridge.get(v_actor, "root"), "position"),
      "x",
      @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "lerp",
        [@bridge.get(v_actor, "x"), v_station_x, v_engagement],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_actor, "root"), "position"),
      "z",
      @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "lerp",
        [@bridge.get(v_actor, "z"), v_station_z, v_engagement],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_actor, "root"), "rotation"),
      "y",
      @bridge.get(@bridge.global("Math"), "PI"),
    )
    |> ignore
    @equipment_shapes.dispatch_normalize(
      @bridge.call(v_hand_direction, "set", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_aim_y) - @bridge.number(@bridge.value(1.16)),
        ),
        v_extension,
      ]),
      "normalize",
      [],
    )
    |> ignore
    let v_shoulder : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_actor, "limbs"), @bridge.text(@bridge.value(1))),
      "arm",
    )
    @bridge.call(v_pressing, "setFromUnitVectors", [
      v_arm_down, v_hand_direction,
    ])
    |> ignore
    @equipment_shapes.dispatch_slerp(
      @bridge.get(v_shoulder, "quaternion"),
      "slerp",
      [v_pressing, v_engagement],
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_arm, "position"),
      "z",
      @bridge.add(
        @bridge.value(0.1),
        @bridge.value(
          @bridge.number(v_engagement) *
          @bridge.number(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("optical"))),
              ) {
              @bridge.value(0.062)
            } else {
              @bridge.value(0.0905)
            },
          ),
        ),
      ),
    )
    |> ignore
    @bridge.missing
  })
  let v_build_device_workshop : @bridge.V = @bridge.value((
    v_scene : @bridge.V,
    v_room : @bridge.V,
    v_model : @bridge.V,
    v_plan : @bridge.V,
  ) => {
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_duration : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_instruments : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pallet : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wheels : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_locks : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_witness : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_witness_marker : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_station_kinds : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_agents : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_witnesses : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending_parts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_masked_parts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_inspection_at : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_settle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_checks : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_animate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_find.val = @bridge.value((v_name : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_witnesses.val, "has", [v_name])),
          ),
        ) {
        @bridge.call(v_witnesses.val, "set", [
          v_name,
          @bridge.call(@bridge.get(v_model, "root"), "getObjectByName", [v_name]),
        ])
        |> ignore
      }
      let v_part : @bridge.V = @bridge.call(v_witnesses.val, "get", [v_name])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_part))) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_room, "id")) +
              " missing acceptance witness " +
              @bridge.text(v_name) +
              "",
            ),
          ]),
        )
      }
      return v_part
    })
    v_inspection_at.val = @bridge.value((
      v_time : @bridge.V,
      v_stage : @bridge.V,
    ) => {
      let v_active : @bridge.V = @bridge.get(
        v_stages.val,
        @bridge.text(v_stage),
      )
      let v_previous : @bridge.V = @bridge.get(
        v_stages.val,
        @bridge.text(
          @bridge.value(
            @bridge.number(v_stage) - @bridge.number(@bridge.value(1)),
          ),
        ),
      )
      let v_step : @bridge.V = if @bridge.truth(
          @bridge.and_then(v_previous, () => {
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_active, "kind"),
                  @bridge.value("release"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_time, @bridge.get(v_active, "readyAt"), "<"),
                )
              },
            )
          }),
        ) {
        v_previous
      } else {
        v_active
      }
      let v_phase : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "lerp",
        [
          @bridge.or_else(@bridge.get(v_step, "from"), () => @bridge.value(0)),
          @bridge.get(v_step, "to"),
          @bridge.invoke(v_ease, [
            v_time,
            @bridge.get(v_step, "readyAt"),
            @bridge.get(v_step, "checkAt"),
          ]),
        ],
      )
      return @bridge.object([
        ("index", @bridge.get(v_step, "chapter")),
        ("mode", @bridge.get(v_step, "mode")),
        ("phase", v_phase),
      ])
    })
    v_settle.val = @bridge.value((
      v_time : @bridge.V,
      v_index : @bridge.V,
      v_phase : @bridge.V,
    ) => {
      let v_step : @bridge.V = @bridge.get(v_stages.val, @bridge.text(v_index))
      let v_releasing : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_step, "kind"), @bridge.value("release")),
      )
      let v_travel : @bridge.V = @bridge.invoke(v_ease, [
        v_time,
        if @bridge.truth(v_releasing) {
          @bridge.get(v_step, "readyAt")
        } else {
          @bridge.get(v_step, "start")
        },
        if @bridge.truth(v_releasing) {
          v_duration.val
        } else {
          @bridge.get(v_step, "readyAt")
        },
      ])
      @bridge.put(
        @bridge.get(v_pallet.val, "position"),
        "x",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.get(@bridge.get(v_step, "originDock"), "x"),
            @bridge.get(v_step, "x"),
            v_travel,
          ],
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_pallet.val, "position"),
        "z",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.get(@bridge.get(v_step, "originDock"), "z"),
            @bridge.get(v_step, "z"),
            v_travel,
          ],
        ),
      )
      |> ignore
      let v_steering_angle : @bridge.V = if @bridge.truth(
          @bridge.get(v_step, "distance"),
        ) {
        @bridge.value(
          -@bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [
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
      } else {
        @bridge.value(0)
      }
      for item_34130 in @bridge.entries(v_wheels.val) {
        let group_34140 : @bridge.V = item_34130
        let v_steering : @bridge.V = @bridge.get(group_34140, "steering")
        let v_hub : @bridge.V = @bridge.get(group_34140, "hub")
        @bridge.put(@bridge.get(v_steering, "rotation"), "y", v_steering_angle)
        |> ignore
        @bridge.put(
          @bridge.get(v_hub, "rotation"),
          "z",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                -@bridge.number(
                  @bridge.add(
                    @bridge.get(v_step, "travelOffset"),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_step, "distance")) *
                      @bridge.number(v_travel),
                    ),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(0.11)),
          ),
        )
        |> ignore
      }
      let v_active : @bridge.V = @bridge.invoke(v_inspection_at.val, [
        v_time, v_index,
      ])
      for item_34329 in @bridge.entries(v_masked_parts.val) {
        let group_34339 : @bridge.V = item_34329
        let v_part : @bridge.V = @bridge.get(group_34339, "0")
        let v_visible : @bridge.V = @bridge.get(group_34339, "1")
        @bridge.put(v_part, "visible", v_visible) |> ignore
      }
      @bridge.call(v_masked_parts.val, "clear", []) |> ignore
      @bridge.call(v_model, "animate", [
        @bridge.get(v_active, "index"),
        @bridge.get(v_active, "mode"),
        @bridge.or_else(v_phase, () => @bridge.get(v_active, "phase")),
      ])
      |> ignore
      for
        item_34485 in @bridge.entries(
          @bridge.get(v_pending_parts.val, @bridge.text(v_index)),
        ) {
        let v_part : @bridge.V = item_34485
        @bridge.call(v_masked_parts.val, "set", [
          v_part,
          @bridge.get(v_part, "visible"),
        ])
        |> ignore
        @bridge.put(v_part, "visible", @bridge.value(false)) |> ignore
      }
      @bridge.put(
        @bridge.get(v_model, "shell"),
        "visible",
        @bridge.and_then(v_releasing, () => {
          @bridge.value(
            @bridge.compare(v_time, @bridge.get(v_step, "readyAt"), ">="),
          )
        }),
      )
      |> ignore
      @bridge.missing
    })
    v_animate.val = @bridge.value((v_time : @bridge.V) => {
      let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_reading : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_requested : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "clamp",
        [v_time, @bridge.value(0), v_duration.val],
      )
      let v_failure : @bridge.V = @bridge.call(v_checks.val, "evaluate", [
        v_requested,
      ])
      let v_blocked : @bridge.V = @bridge.value(
        @bridge.compare(v_failure, @bridge.value(0), ">="),
      )
      let v_t : @bridge.V = if @bridge.truth(v_blocked) {
        @bridge.get(
          @bridge.get(v_stages.val, @bridge.text(v_failure)),
          "checkAt",
        )
      } else {
        v_requested
      }
      let v_stage : @bridge.V = if @bridge.truth(v_blocked) {
        v_failure
      } else {
        @bridge.call(v_stages.val, "findLastIndex", [
          @bridge.value((v_step : @bridge.V) => {
            @bridge.value(
              @bridge.compare(v_t, @bridge.get(v_step, "start"), ">="),
            )
          }),
        ])
      }
      v_step.val = @bridge.get(v_stages.val, @bridge.text(v_stage))
      @bridge.invoke(v_settle.val, [v_t, v_stage]) |> ignore
      let v_releasing : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_step.val, "kind"), @bridge.value("release")),
      )
      let v_locking : @bridge.V = if @bridge.truth(v_releasing) {
        @bridge.invoke(v_ease, [
          v_t,
          @bridge.get(v_step.val, "start"),
          @bridge.get(v_step.val, "readyAt"),
        ])
      } else {
        @bridge.value(0)
      }
      for
        item_35274 in @bridge.entries(@bridge.call(v_locks.val, "entries", [])) {
        let group_35285 : @bridge.V = item_35274
        let v_index : @bridge.V = @bridge.get(group_35285, "0")
        let v_lock : @bridge.V = @bridge.get(group_35285, "1")
        @bridge.put(
          @bridge.get(v_lock, "position"),
          "x",
          @bridge.value(
            @bridge.number(
              if @bridge.truth(v_index) {
                @bridge.value(1)
              } else {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              },
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(3.72)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.18)) *
                    @bridge.number(v_locking),
                  ),
                ),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(v_lock, "visible", v_releasing) |> ignore
      }
      v_reading.val = @bridge.call(v_checks.val, "reading", [v_stage])
      let v_instrument : @bridge.V = @bridge.call(v_instruments.val, "get", [
        @bridge.add(
          @bridge.get(v_step.val, "kind"),
          @bridge.get(v_step.val, "fixture"),
        ),
      ])
      let v_engagement : @bridge.V = @bridge.invoke(v_ease, [
        v_t,
        @bridge.get(v_step.val, "readyAt"),
        @bridge.add(@bridge.get(v_step.val, "readyAt"), @bridge.value(1.1)),
      ])
      @bridge.put(
        v_witness.val,
        "visible",
        @bridge.and_then(
          @bridge.invoke(@bridge.global("Boolean"), [v_instrument]),
          () => {
            @bridge.value(@bridge.compare(v_engagement, @bridge.value(0), ">"))
          },
        ),
      )
      |> ignore
      if @bridge.truth(v_instrument) {
        @bridge.put(
          @bridge.get(v_witness.val, "position"),
          "x",
          @bridge.add(
            @bridge.get(
              @bridge.get(@bridge.get(v_instrument, "fixture"), "position"),
              "x",
            ),
            @bridge.value(0.57),
          ),
        )
        |> ignore
      }
      @bridge.put(
        v_witness.val,
        "material",
        if @bridge.truth(v_reading.val) {
          if @bridge.truth(@bridge.get(v_reading.val, "passed")) {
            @bridge.get(v_paint, "green")
          } else {
            @bridge.get(v_paint, "red")
          }
        } else {
          @bridge.get(v_paint, "amber")
        },
      )
      |> ignore
      @bridge.put(
        v_witness_marker.val,
        "visible",
        @bridge.and_then(
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(v_step.val, "toolTarget"),
          ]),
          () => {
            @bridge.value(
              @bridge.compare(v_engagement, @bridge.value(0.96), ">"),
            )
          },
        ),
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_witness_marker.val, "visible")) {
        let v_target : @bridge.V = @bridge.invoke(v_find.val, [
          @bridge.get(v_step.val, "toolTarget"),
        ])
        {
          let mut v_part : @bridge.V = v_target
          let mut first_35941 = true
          while true {
            if first_35941 {
              first_35941 = false
            } else {
              ({
                v_part = @bridge.get(v_part, "parent")
                v_part
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.and_then(v_part, () => {
                  @bridge.value(!@bridge.equal(v_part, v_root.val))
                }),
              ) {
              break
            }
            @bridge.put(
              v_witness_marker.val,
              "visible",
              @bridge.and_then(@bridge.get(v_witness_marker.val, "visible"), () => {
                @bridge.get(v_part, "visible")
              }),
            )
            |> ignore
          }
        }
        if @bridge.truth(@bridge.get(v_witness_marker.val, "visible")) {
          @bridge.call(v_target, "getWorldPosition", [
            @bridge.get(v_witness_marker.val, "position"),
          ])
          |> ignore
        }
      }
      for
        item_36124 in @bridge.entries(
          @bridge.call(v_instruments.val, "values", []),
        ) {
        let v_tool : @bridge.V = item_36124
        @bridge.put(
          @bridge.get(@bridge.get(v_tool, "arm"), "position"),
          "z",
          @bridge.value(0.1),
        )
        |> ignore
      }
      for
        item_36192 in @bridge.entries(@bridge.call(v_agents.val, "entries", [])) {
        let group_36203 : @bridge.V = item_36192
        let v_index : @bridge.V = @bridge.get(group_36203, "0")
        let v_agent : @bridge.V = @bridge.get(group_36203, "1")
        let v_active : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(v_station_kinds.val, @bridge.text(v_index)),
            @bridge.get(v_step.val, "kind"),
          ),
        )
        @bridge.invoke(v_animate_agent, [
          v_agent,
          v_t,
          if @bridge.truth(v_active) {
            @bridge.get(v_agent, "index")
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          },
        ])
        |> ignore
        if @bridge.truth(@bridge.and_then(v_active, () => v_instrument)) {
          @bridge.invoke(v_operate_instrument, [
            v_agent, v_instrument, v_engagement,
          ])
          |> ignore
        }
      }
      let v_loaded : @bridge.V = @bridge.and_then(v_releasing, () => {
        @bridge.value(@bridge.compare(v_t, v_duration.val, ">="))
      })
      return @bridge.object([
        ("stage", v_stage),
        ("time", v_t),
        ("blocked", v_blocked),
        ("reading", v_reading.val),
        (
          "completed",
          if @bridge.truth(v_loaded) {
            @bridge.get(v_stages.val, "length")
          } else {
            v_stage
          },
        ),
        ("loaded", v_loaded),
        (
          "status",
          if @bridge.truth(v_blocked) {
            @bridge.value("未通过 · 设备留在工位")
          } else if @bridge.truth(v_loaded) {
            @bridge.value("通过模拟验收 · 已交付")
          } else {
            @bridge.missing
          },
        ),
      ])
    })
    v_root.val = @bridge.invoke(v_group, [
      v_scene,
      @bridge.value(
        "" + @bridge.text(@bridge.get(v_room, "id")) + " manufacturing workshop",
      ),
    ])
    let v_architecture : @bridge.V = @bridge.invoke(v_group, [
      v_root.val,
      @bridge.value("Manufacturing hall fixtures"),
    ])
    @bridge.invoke(v_make_hall, [v_architecture, @bridge.value(false)])
    |> ignore
    let v_docks : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "workshopLayout"),
      [@bridge.get(v_room, "id")],
    )
    let v_serial : @bridge.V = @bridge.value(
      "MT-" + @bridge.text(@bridge.get(v_room, "id")) + "-001",
    )
    let v_release : @bridge.V = @bridge.object([
      ("kind", @bridge.value("release")),
      ("name", @bridge.value("锁固交付")),
      (
        "detail",
        @bridge.value("所有模拟校准和测试通过，整机可交付。"),
      ),
    ])
    v_duration.val = @bridge.value(0)
    let mut v_completed_distance : @bridge.V = @bridge.value(0)
    v_stages.val = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(v_plan, "steps"),
          ]),
          @bridge.list([v_release]),
        ]),
      ),
      "map",
      [
        @bridge.value((v_step : @bridge.V, v_index : @bridge.V) => {
          let group_29317 : @bridge.V = v_step
          let v_kind : @bridge.V = @bridge.get(group_29317, "kind")
          let v_focus : @bridge.V = @bridge.get(group_29317, "focus")
          let v_dock : @bridge.V = @bridge.get(v_docks, @bridge.text(v_kind))
          let v_previous : @bridge.V = @bridge.get(
            @bridge.get(v_plan, "steps"),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_origin_dock : @bridge.V = if @bridge.truth(v_previous) {
            @bridge.get(v_docks, @bridge.text(@bridge.get(v_previous, "kind")))
          } else {
            v_dock
          }
          let v_distance : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "hypot",
            [
              @bridge.value(
                @bridge.number(@bridge.get(v_dock, "x")) -
                @bridge.number(@bridge.get(v_origin_dock, "x")),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_dock, "z")) -
                @bridge.number(@bridge.get(v_origin_dock, "z")),
              ),
            ],
          )
          let v_offset : @bridge.V = v_completed_distance
          ({
            v_completed_distance = @bridge.add(v_completed_distance, v_distance)
            v_completed_distance
          })
          |> ignore
          let v_start : @bridge.V = v_duration.val
          let v_ready_at : @bridge.V = @bridge.add(
            v_start,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("release"))),
              ) {
              @bridge.value(1)
            } else {
              @bridge.value(
                @bridge.number(v_distance) / @bridge.number(@bridge.value(5.7)),
              )
            },
          )
          let v_check_at : @bridge.V = @bridge.add(
            v_ready_at,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("assembly"))),
              ) {
              @bridge.value(3.3)
            } else {
              @bridge.value(3.8)
            },
          )
          ({
            v_duration.val = @bridge.add(v_check_at, @bridge.value(0.6))
            v_duration.val
          })
          |> ignore
          let v_preview_at : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("assembly"))),
            ) {
            @bridge.add(v_ready_at, @bridge.value(1.7))
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("release"))),
            ) {
            v_duration.val
          } else {
            v_check_at
          }
          return {
            let object_29857 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_29857, v_step,
            ])
            |> ignore
            @bridge.put(object_29857, "dock", v_dock) |> ignore
            @bridge.put(object_29857, "originDock", v_origin_dock) |> ignore
            @bridge.put(object_29857, "distance", v_distance) |> ignore
            @bridge.put(object_29857, "travelOffset", v_offset) |> ignore
            @bridge.put(object_29857, "start", v_start) |> ignore
            @bridge.put(object_29857, "readyAt", v_ready_at) |> ignore
            @bridge.put(object_29857, "checkAt", v_check_at) |> ignore
            @bridge.put(object_29857, "previewAt", v_preview_at) |> ignore
            @bridge.put(object_29857, "x", @bridge.get(v_dock, "x")) |> ignore
            @bridge.put(object_29857, "z", @bridge.get(v_dock, "z")) |> ignore
            @bridge.put(
              object_29857,
              "position",
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [
                  @bridge.add(
                    @bridge.get(v_dock, "x"),
                    @bridge.or_else(
                      @bridge.get(v_focus, @bridge.text(@bridge.value(0))),
                      () => @bridge.value(0),
                    ),
                  ),
                  if @bridge.truth(v_focus) {
                    @bridge.add(
                      @bridge.get(v_focus, @bridge.text(@bridge.value(1))),
                      @bridge.value(0.51),
                    )
                  } else {
                    @bridge.value(1.55)
                  },
                  @bridge.add(
                    @bridge.get(v_dock, "z"),
                    @bridge.or_else(
                      @bridge.get(v_focus, @bridge.text(@bridge.value(2))),
                      () => @bridge.value(0),
                    ),
                  ),
                ],
              ),
            )
            |> ignore
            @bridge.put(
              object_29857,
              "offset",
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [@bridge.value(3.1), @bridge.value(3.2), @bridge.value(11.8)],
              ),
            )
            |> ignore
            object_29857
          }
        }),
      ],
    )
    let v_accent : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.get(v_room, "color")),
          ("roughness", @bridge.value(0.72)),
        ]),
      ],
    )
    let mut v_previous_dock : @bridge.V = @bridge.missing
    for
      item_30231 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "values", [v_docks]),
      ) {
      let v_dock : @bridge.V = item_30231
      if @bridge.truth(v_previous_dock) {
        @bridge.invoke(v_draw_transfer_lane, [
          v_architecture, v_previous_dock, v_dock,
        ])
        |> ignore
      }
      ({
        v_previous_dock = v_dock
        v_previous_dock
      })
      |> ignore
      @bridge.invoke(v_box, [
        v_architecture,
        v_accent,
        @bridge.get(v_dock, "x"),
        @bridge.value(0.008),
        @bridge.get(v_dock, "z"),
        @bridge.value(8),
        @bridge.value(0.016),
        @bridge.value(4.89),
      ])
      |> ignore
      for
        item_30434 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_30434
        @bridge.invoke(v_box, [
          v_architecture,
          @bridge.value("stripe"),
          @bridge.add(
            @bridge.get(v_dock, "x"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(4.02)),
            ),
          ),
          @bridge.value(0.026),
          @bridge.get(v_dock, "z"),
          @bridge.value(0.045),
          @bridge.value(0.014),
          @bridge.value(4.9),
        ])
        |> ignore
      }
      @bridge.invoke(v_dress_service, [v_architecture, v_dock]) |> ignore
    }
    @bridge.invoke(v_workbench, [
      v_architecture,
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.get(v_docks, "assembly"), "x")) -
        @bridge.number(@bridge.value(3.9)),
      ),
      @bridge.value(4.25),
      @bridge.value(2.02),
    ])
    |> ignore
    @bridge.invoke(v_controller, [
      v_architecture,
      @bridge.add(
        @bridge.get(@bridge.get(v_docks, "release"), "x"),
        @bridge.value(3.66),
      ),
      @bridge.value(4.25),
    ])
    |> ignore
    for
      item_30687 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_docks, "release"), "x")) -
            @bridge.number(@bridge.value(4.1)),
          ),
          @bridge.add(
            @bridge.get(@bridge.get(v_docks, "release"), "x"),
            @bridge.value(4.1),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_30687
      @bridge.invoke(v_box, [
        v_architecture,
        @bridge.value("column"),
        v_x,
        @bridge.value(1.13),
        @bridge.value(-@bridge.number(@bridge.value(6.1))),
        @bridge.value(0.23),
        @bridge.value(2.27),
        @bridge.value(0.26),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_architecture,
        @bridge.value("crate"),
        v_x,
        @bridge.value(2.19),
        @bridge.value(-@bridge.number(@bridge.value(6.1))),
        @bridge.value(0.25),
        @bridge.value(0.13),
        @bridge.value(0.31),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_architecture,
      @bridge.value("crate"),
      @bridge.get(@bridge.get(v_docks, "release"), "x"),
      @bridge.value(2.28),
      @bridge.value(-@bridge.number(@bridge.value(6.1))),
      @bridge.value(8.28),
      @bridge.value(0.18),
      @bridge.value(0.23),
    ])
    |> ignore
    v_instruments.val = @bridge.construct(@bridge.global("Map"), [])
    for
      item_30969 in @bridge.entries(
        @bridge.list([@bridge.value("calibration"), @bridge.value("test")]),
      ) {
      let v_kind : @bridge.V = item_30969
      let v_tools : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [
              @bridge.call(
                @bridge.call(v_stages.val, "filter", [
                  @bridge.value((v_step : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_step, "kind"), v_kind),
                      ),
                      () => @bridge.get(v_step, "fixture"),
                    )
                  }),
                ]),
                "map",
                [
                  @bridge.value((v_step : @bridge.V) => {
                    @bridge.get(v_step, "fixture")
                  }),
                ],
              ),
            ]),
          ]),
        ]),
      )
      @bridge.call(v_tools, "forEach", [
        @bridge.value((v_fixture : @bridge.V, v_index : @bridge.V) => {
          let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
          v_x.val = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_docks, @bridge.text(v_kind)), "x"),
              ) -
              @bridge.number(@bridge.value(3.05)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_index) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_tools, "length")) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(1.9)),
            ),
          )
          @bridge.call(v_instruments.val, "set", [
            @bridge.add(v_kind, v_fixture),
            @bridge.invoke(v_make_instrument, [
              v_root.val,
              v_fixture,
              v_x.val,
              @bridge.value(4.25),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.invoke(v_batch_architecture, [v_architecture, v_root.val]) |> ignore
    @bridge.call(v_architecture, "removeFromParent", []) |> ignore
    let v_walk_obstacles : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_instruments.val, "values", []),
          ]),
        ]),
      ),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_31438 : @bridge.V = arg_0
          let v_solids : @bridge.V = @bridge.get(group_31438, "solids")
          @bridge.call(v_solids, "updateWorldMatrix", [
            @bridge.value(true),
            @bridge.value(true),
          ])
          |> ignore
          return @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
              [],
            ),
            "setFromObject",
            [v_solids],
          )
        }),
      ],
    )
    v_pallet.val = @bridge.invoke(v_group, [
      v_root.val,
      @bridge.value("Tracked equipment pallet"),
      @bridge.get(@bridge.get(v_docks, "assembly"), "x"),
      @bridge.value(0),
      @bridge.get(@bridge.get(v_docks, "assembly"), "z"),
    ])
    @bridge.invoke(v_box, [
      v_pallet.val,
      @bridge.value("rail"),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(0),
      @bridge.value(7.6),
      @bridge.value(0.24),
      @bridge.value(4.44),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_pallet.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.474),
      @bridge.value(0),
      @bridge.value(7.6),
      @bridge.value(0.065),
      @bridge.value(4.44),
    ])
    |> ignore
    v_wheels.val = @bridge.list([])
    for
      item_31754 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.66))),
          @bridge.value(2.66),
        ]),
      ) {
      let v_x : @bridge.V = item_31754
      for
        item_31784 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.77))),
            @bridge.value(1.77),
          ]),
        ) {
        let v_z : @bridge.V = item_31784
        let v_steering : @bridge.V = @bridge.invoke(v_group, [
          v_pallet.val,
          @bridge.value("Transport steering bogie"),
          v_x,
          @bridge.value(0.116),
          v_z,
        ])
        @bridge.invoke(v_box, [
          v_steering,
          @bridge.value("navy"),
          @bridge.value(0),
          @bridge.value(0.06),
          @bridge.value(0),
          @bridge.value(0.22),
          @bridge.value(0.127),
          @bridge.value(0.21),
        ])
        |> ignore
        let v_hub : @bridge.V = @bridge.invoke(v_group, [
          v_steering,
          @bridge.value("Pallet wheel"),
        ])
        let v_wheel : @bridge.V = @bridge.invoke(v_part, [
          v_hub,
          @bridge.value("cylinder"),
          @bridge.value("rubber"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.22),
          @bridge.value(0.083),
          @bridge.value(0.22),
        ])
        @bridge.put(
          @bridge.get(v_wheel, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.invoke(v_box, [
          v_hub,
          @bridge.value("steel"),
          @bridge.value(0.045),
          @bridge.value(0),
          @bridge.value(0.045),
          @bridge.value(0.041),
          @bridge.value(0.039),
          @bridge.value(0.013),
        ])
        |> ignore
        @bridge.call(v_wheels.val, "push", [
          @bridge.object([("steering", v_steering), ("hub", v_hub)]),
        ])
        |> ignore
      }
    }
    let v_system : @bridge.V = @bridge.invoke(v_group, [
      v_pallet.val,
      v_serial,
      @bridge.value(0),
      @bridge.value(0.51),
      @bridge.value(0),
    ])
    @bridge.put(@bridge.get(v_system, "userData"), "serial", v_serial) |> ignore
    @bridge.call(v_system, "add", [@bridge.get(v_model, "root")]) |> ignore
    let v_label : @bridge.V = @bridge.invoke(v_group, [
      v_pallet.val,
      @bridge.value("Equipment serial plate"),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(1.7),
    ])
    @bridge.invoke(v_serial_plate, [v_label, v_serial]) |> ignore
    v_locks.val = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.invoke(v_box, [
            v_pallet.val,
            @bridge.value("amber"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(3.72)),
            ),
            @bridge.value(0.617),
            @bridge.value(0.14),
            @bridge.value(0.3),
            @bridge.value(0.23),
            @bridge.value(4.1),
          ])
        }),
      ],
    )
    v_witness.val = @bridge.invoke(v_disc, [
      v_root.val,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(1.61),
      @bridge.value(4.25),
      @bridge.value(0.18),
      @bridge.value(0.12),
    ])
    @bridge.put(
      v_witness.val,
      "name",
      @bridge.value(
        "" + @bridge.text(@bridge.get(v_room, "id")) + " instrument result",
      ),
    )
    |> ignore
    v_witness_marker.val = @bridge.invoke(v_part, [
      v_root.val,
      @bridge.value("head"),
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.085),
      @bridge.value(0.085),
      @bridge.value(0.085),
    ])
    @bridge.put(
      v_witness_marker.val,
      "name",
      @bridge.value("Active measurement point"),
    )
    |> ignore
    v_station_kinds.val = @bridge.call(@bridge.global("Object"), "keys", [
      v_docks,
    ])
    v_agents.val = @bridge.call(v_station_kinds.val, "map", [
      @bridge.value((v_kind : @bridge.V, v_index : @bridge.V) => {
        @bridge.invoke(v_make_agent, [
          v_root.val,
          v_index,
          @bridge.add(
            @bridge.get(@bridge.get(v_docks, @bridge.text(v_kind)), "x"),
            @bridge.value(2.55),
          ),
          @bridge.value(5.38),
          @bridge.get(
            @bridge.list([
              @bridge.get(v_room, "color"),
              @bridge.value(6388923),
              @bridge.value(5016963),
              @bridge.value(12748624),
            ]),
            @bridge.text(v_index),
          ),
        ])
      }),
    ])
    v_witnesses.val = @bridge.construct(@bridge.global("Map"), [])
    v_pending_parts.val = @bridge.call(v_stages.val, "map", [
      @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
        @bridge.call(
          @bridge.call(v_stages.val, "slice", [
            @bridge.add(v_index, @bridge.value(1)),
          ]),
          "flatMap",
          [
            @bridge.value((v_step : @bridge.V) => {
              @bridge.call(
                @bridge.or_else(@bridge.get(v_step, "installs"), () => {
                  @bridge.list([])
                }),
                "map",
                [v_find.val],
              )
            }),
          ],
        )
      }),
    ])
    v_masked_parts.val = @bridge.construct(@bridge.global("Map"), [])
    v_checks.val = @bridge.invoke(v_checkpoint_results, [
      v_stages.val,
      @bridge.value((
        v_time : @bridge.V,
        v_index : @bridge.V,
        v_phase : @bridge.V,
      ) => {
        @bridge.invoke(v_settle.val, [v_time, v_index, v_phase]) |> ignore
        @bridge.call(@bridge.get(v_model, "root"), "updateWorldMatrix", [
          @bridge.value(true),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      }),
      v_find.val,
      @bridge.get(v_model, "root"),
    ])
    @bridge.invoke(v_animate.val, [@bridge.value(0)]) |> ignore
    return @bridge.object([
      ("serial", v_serial),
      ("stages", v_stages.val),
      ("duration", v_duration.val),
      ("animate", v_animate.val),
      ("inspectionAt", v_inspection_at.val),
      ("system", v_system),
      ("pallet", v_pallet.val),
      (
        "agents",
        @bridge.call(v_agents.val, "map", [
          @bridge.value((v_agent : @bridge.V) => @bridge.get(v_agent, "root")),
        ]),
      ),
      ("docks", v_docks),
      (
        "fixtures",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_instruments.val, "values", []),
            ]),
          ]),
        ),
      ),
      (
        "canWalk",
        @bridge.value((v_x : @bridge.V, v_z : @bridge.V) => {
          return @bridge.value(
            !@bridge.truth(
              @bridge.call(v_walk_obstacles, "some", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_36865 : @bridge.V = arg_0
                  let v_min : @bridge.V = @bridge.get(group_36865, "min")
                  let v_max : @bridge.V = @bridge.get(group_36865, "max")
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            v_x,
                            @bridge.value(
                              @bridge.number(@bridge.get(v_min, "x")) -
                              @bridge.number(@bridge.value(0.22)),
                            ),
                            ">",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              v_x,
                              @bridge.add(
                                @bridge.get(v_max, "x"),
                                @bridge.value(0.22),
                              ),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_z,
                            @bridge.value(
                              @bridge.number(@bridge.get(v_min, "z")) -
                              @bridge.number(@bridge.value(0.22)),
                            ),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_z,
                          @bridge.add(
                            @bridge.get(v_max, "z"),
                            @bridge.value(0.22),
                          ),
                          "<",
                        ),
                      )
                    },
                  )
                }),
              ]),
            ),
          )
        }),
      ),
      ("references", @bridge.get(v_plan, "references")),
      ("injectFault", @bridge.get(v_checks.val, "injectFault")),
      ("repairFault", @bridge.get(v_checks.val, "repairFault")),
      (
        "walkBounds",
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(22))),
          @bridge.value(22),
          @bridge.value(2.8),
          @bridge.value(7.5),
        ]),
      ),
    ])
  })
  @bridge.object([
    (
      "workshopTools",
      @bridge.object([
        ("group", v_group),
        ("batch_architecture", v_batch_architecture),
        ("animate_agent", v_animate_agent),
        ("checkpoint_results", v_checkpoint_results),
        ("paint", v_paint),
        ("box", v_box),
        ("workbench", v_workbench),
        ("shadow", v_shadow),
        ("controller", v_controller),
        ("make_agent", v_make_agent),
        ("running_datum", v_running_datum),
        ("ease", v_ease),
        ("disc", v_disc),
        ("make_hall", v_make_hall),
        ("serial_plate", v_serial_plate),
      ]),
    ),
    ("loadManufacturingPlan", v_load_manufacturing_plan),
    ("buildDeviceWorkshop", v_build_device_workshop),
  ])
}
