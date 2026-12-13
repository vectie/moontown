///|
/// src/ui/landmark-studio/web/districts.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_options : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_streets : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_life : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_clock : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sky : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sun : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_night : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_paused : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_db : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_site : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cam : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ctrl : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_world : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_extent : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_source_names : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mat : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_boot : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_reset : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_shrink : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_skin_materials : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_facade_batch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lighting : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_jump : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scene_actions : Ref[@bridge.V] = Ref(@bridge.missing)
    v_schedule.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_frame.val)), () => {
              v_world.val
            }),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_canvas.val, "hidden")))
            },
          ),
        ) {
        ({
          v_frame.val = @bridge.value(true)
          v_frame.val
        })
        |> ignore
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            ({
              v_frame.val = @bridge.value(false)
              v_frame.val
            })
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_canvas.val, "hidden")),
                ),
              ) {
              @bridge.call(v_renderer.val, "render", [v_scene.val, v_cam.val])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_boot.val = @bridge.value(() => {
      if @bridge.truth(v_renderer.val) {
        return @bridge.missing
      }
      ({
        v_renderer.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "WebGLRenderer"),
          [
            @bridge.object([
              ("canvas", v_canvas.val),
              (
                "antialias",
                @bridge.value(
                  !@bridge.truth(@bridge.get(bindings, "compactGraphics")),
                ),
              ),
              ("alpha", @bridge.value(false)),
            ]),
          ],
        )
        v_renderer.val
      })
      |> ignore
      @bridge.put(
        v_renderer.val,
        "toneMapping",
        @bridge.get(@bridge.get(bindings, "T"), "ACESFilmicToneMapping"),
      )
      |> ignore
      @bridge.put(v_renderer.val, "toneMappingExposure", @bridge.value(0.98))
      |> ignore
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "enabled",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "type",
        @bridge.get(@bridge.get(bindings, "T"), "PCFSoftShadowMap"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "autoUpdate",
        @bridge.value(false),
      )
      |> ignore
      ({
        v_scene.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "Scene"),
          [],
        )
        v_scene.val
      })
      |> ignore
      @bridge.put(
        v_scene.val,
        "background",
        @bridge.construct(@bridge.get(@bridge.get(bindings, "T"), "Color"), [
          @bridge.value(15133928),
        ]),
      )
      |> ignore
      ({
        v_cam.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "PerspectiveCamera"),
          [
            @bridge.value(35),
            @bridge.value(1),
            @bridge.value(0.4),
            @bridge.value(6000),
          ],
        )
        v_cam.val
      })
      |> ignore
      ({
        v_ctrl.val = @bridge.construct(@bridge.get(bindings, "OrbitControls"), [
          v_cam.val,
          v_canvas.val,
        ])
        v_ctrl.val
      })
      |> ignore
      @bridge.put(
        v_ctrl.val,
        "maxPolarAngle",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
          @bridge.number(@bridge.value(0.485)),
        ),
      )
      |> ignore
      @bridge.call(v_ctrl.val, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
              "dataset",
            ),
            "camera",
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.get(v_cam.val, "position"), "toArray", []),
                "map",
                [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.call(v_v, "toFixed", [@bridge.value(2)])
                  }),
                ],
              ),
              "join",
              [@bridge.value(",")],
            ),
          )
          |> ignore
          @bridge.invoke(v_schedule.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      ({
        v_sky.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "HemisphereLight"),
          [
            @bridge.value(16186367),
            @bridge.value(10135707),
            @bridge.value(1.55),
          ],
        )
        v_sky.val
      })
      |> ignore
      @bridge.call(v_scene.val, "add", [v_sky.val]) |> ignore
      ({
        v_sun.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "DirectionalLight"),
          [@bridge.value(16774107), @bridge.value(2)],
        )
        v_sun.val
      })
      |> ignore
      @bridge.call(@bridge.get(v_sun.val, "position"), "set", [
        @bridge.value(-@bridge.number(@bridge.value(350))),
        @bridge.value(650),
        @bridge.value(220),
      ])
      |> ignore
      @bridge.put(v_sun.val, "castShadow", @bridge.value(true)) |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_sun.val, "shadow"), "mapSize"),
        "set",
        [
          @bridge.invoke(@bridge.get(bindings, "shadowSize"), [
            @bridge.value(2048),
          ]),
          @bridge.invoke(@bridge.get(bindings, "shadowSize"), [
            @bridge.value(2048),
          ]),
        ],
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "assign", [
        @bridge.get(@bridge.get(v_sun.val, "shadow"), "camera"),
        @bridge.object([
          ("left", @bridge.value(-@bridge.number(@bridge.value(650)))),
          ("right", @bridge.value(650)),
          ("top", @bridge.value(650)),
          ("bottom", @bridge.value(-@bridge.number(@bridge.value(650)))),
          ("near", @bridge.value(1)),
          ("far", @bridge.value(2000)),
        ]),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_sun.val, "shadow"), "camera"),
        "updateProjectionMatrix",
        [],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "normalBias",
        @bridge.value(0.15),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "bias",
        @bridge.value(-@bridge.number(@bridge.value(0.00022))),
      )
      |> ignore
      @bridge.call(v_scene.val, "add", [v_sun.val]) |> ignore
      @bridge.call(
        @bridge.construct(@bridge.global("ResizeObserver"), [v_resize.val]),
        "observe",
        [@bridge.invoke(v__dollar.val, [@bridge.value("viewport")])],
      )
      |> ignore
      @bridge.invoke(v_resize.val, []) |> ignore
      @bridge.missing
    })
    v_resize.val = @bridge.value(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_renderer.val))) {
        return @bridge.missing
      }
      let v_r : @bridge.V = @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "getBoundingClientRect",
        [],
      )
      @bridge.invoke(@bridge.get(bindings, "resizeScene"), [
        v_renderer.val,
        @bridge.get(v_r, "width"),
        @bridge.get(v_r, "height"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.put(
        v_cam.val,
        "aspect",
        @bridge.value(
          @bridge.number(@bridge.get(v_r, "width")) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.get(v_r, "height"),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_cam.val, "updateProjectionMatrix", []) |> ignore
      @bridge.invoke(v_schedule.val, []) |> ignore
      @bridge.missing
    })
    v_reset.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_top : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(false)
      })
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_ctrl.val)), () => {
            @bridge.value(!@bridge.truth(v_world.val))
          }),
        ) {
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_ctrl.val, "target"), "set", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      let v_r : @bridge.V = @bridge.value(
        @bridge.number(v_extent.val) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1)) /
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0.25),
                  @bridge.get(v_cam.val, "aspect"),
                ]),
              ),
            ),
          ]),
        ),
      )
      @bridge.call(
        @bridge.get(v_cam.val, "position"),
        "set",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(v_top) {
              @bridge.list([
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(2.1)),
                ),
                @bridge.value(0.01),
              ])
            } else {
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(0.94)),
                ),
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(1.02)),
                ),
                @bridge.value(
                  @bridge.number(v_r) * @bridge.number(@bridge.value(1.2)),
                ),
              ])
            },
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        v_cam.val,
        "far",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1800),
          @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(8))),
        ]),
      )
      |> ignore
      @bridge.call(v_cam.val, "updateProjectionMatrix", []) |> ignore
      @bridge.put(
        v_ctrl.val,
        "maxDistance",
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(6))),
      )
      |> ignore
      @bridge.put(
        v_ctrl.val,
        "minDistance",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(5),
          @bridge.value(
            @bridge.number(v_r) * @bridge.number(@bridge.value(0.05)),
          ),
        ]),
      )
      |> ignore
      @bridge.call(v_ctrl.val, "update", []) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("plan")]),
        "setAttribute",
        [@bridge.value("aria-pressed"), v_top],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("orbit")]),
        "setAttribute",
        [@bridge.value("aria-pressed"), @bridge.value(!@bridge.truth(v_top))],
      )
      |> ignore
      @bridge.invoke(v_schedule.val, []) |> ignore
      @bridge.missing
    })
    v_mesh.val = @bridge.value((
      v_ring : @bridge.V,
      v_h : @bridge.V,
      v_bottom : @bridge.V,
      v_color : @bridge.V,
      v_roof : @bridge.V,
      arg_5 : @bridge.V,
    ) => {
      let v_court : @bridge.V = @bridge.defaulted(arg_5, () => @bridge.list([]))
      let v_sh : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "Shape"),
        [],
      )
      @bridge.call(v_ring, "forEach", [
        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
          let group_3927 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_3927, "0")
          let v_z : @bridge.V = @bridge.get(group_3927, "1")
          if @bridge.truth(v_i) {
            @bridge.call(v_sh, "lineTo", [
              v_x,
              @bridge.value(-@bridge.number(v_z)),
            ])
          } else {
            @bridge.call(v_sh, "moveTo", [
              v_x,
              @bridge.value(-@bridge.number(v_z)),
            ])
          }
        }),
      ])
      |> ignore
      @bridge.call(v_sh, "closePath", []) |> ignore
      if @bridge.truth(@bridge.get(v_court, "length")) {
        let v_hole : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "Path"),
          [],
        )
        @bridge.call(v_court, "forEach", [
          @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
            let group_4045 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_4045, "0")
            let v_z : @bridge.V = @bridge.get(group_4045, "1")
            if @bridge.truth(v_i) {
              @bridge.call(v_hole, "lineTo", [
                v_x,
                @bridge.value(-@bridge.number(v_z)),
              ])
            } else {
              @bridge.call(v_hole, "moveTo", [
                v_x,
                @bridge.value(-@bridge.number(v_z)),
              ])
            }
          }),
        ])
        |> ignore
        @bridge.call(v_hole, "closePath", []) |> ignore
        @bridge.call(@bridge.get(v_sh, "holes"), "push", [v_hole]) |> ignore
      }
      let v_g : @bridge.V = if @bridge.truth(v_h) {
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "ExtrudeGeometry"),
          [
            v_sh,
            @bridge.object([
              ("depth", v_h),
              ("bevelEnabled", @bridge.value(false)),
            ]),
          ],
        )
      } else {
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "ShapeGeometry"),
          [v_sh],
        )
      }
      @bridge.call(v_g, "rotateX", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
      let v_m : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "Mesh"),
        [
          v_g,
          if @bridge.truth(v_roof) {
            @bridge.list([
              @bridge.invoke(v_mat.val, [v_roof]),
              @bridge.invoke(v_mat.val, [v_color]),
            ])
          } else {
            @bridge.invoke(v_mat.val, [v_color])
          },
        ],
      )
      @bridge.put(@bridge.get(v_m, "position"), "y", v_bottom) |> ignore
      @bridge.put(
        v_m,
        "castShadow",
        @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_h)))),
      )
      |> ignore
      @bridge.put(v_m, "receiveShadow", @bridge.value(true)) |> ignore
      @bridge.call(v_world.val, "add", [v_m]) |> ignore
      @bridge.missing
    })
    v_facade_batch.val = @bridge.value(() => {
      let v_batches : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_helper : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_face : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
      v_face.val = @bridge.value((v_plan : @bridge.V, v_edge : @bridge.V) => {
        let v_yaw : @bridge.V = @bridge.value(
          -@bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [
              @bridge.get(v_edge, "tz"),
              @bridge.get(v_edge, "tx"),
            ]),
          ),
        )
        @bridge.invoke(@bridge.get(bindings, "elevation"), [
          v_plan,
          v_edge,
          @bridge.value((
            v_u : @bridge.V,
            v_y : @bridge.V,
            v_w : @bridge.V,
            v_h : @bridge.V,
            v_role : @bridge.V,
            v_depth : @bridge.V,
          ) => {
            let v_group : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.equal(v_role, @bridge.value("lamp"))),
              ) {
              @bridge.value("lit")
            } else if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_role, @bridge.value("glass"))),
                    () => {
                      @bridge.value(@bridge.equal(v_role, @bridge.value("sky")))
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(v_role, @bridge.value("reveal")),
                    )
                  },
                ),
              ) {
              @bridge.value("glass")
            } else {
              @bridge.value("relief")
            }
            let v_distance : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.equal(v_group, @bridge.value("relief"))),
              ) {
              @bridge.value(
                @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
              )
            } else {
              v_depth
            }
            @bridge.call(@bridge.get(v_helper.val, "position"), "set", [
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_edge, "x"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_edge, "tx")) *
                    @bridge.number(
                      @bridge.add(
                        v_u,
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.get(v_edge, "nx")) *
                  @bridge.number(v_distance),
                ),
              ),
              @bridge.add(
                v_y,
                @bridge.value(
                  @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                ),
              ),
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_edge, "z"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_edge, "tz")) *
                    @bridge.number(
                      @bridge.add(
                        v_u,
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.get(v_edge, "nz")) *
                  @bridge.number(v_distance),
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_helper.val, "rotation"), "set", [
              @bridge.value(0),
              v_yaw,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_helper.val, "scale"), "set", [
              v_w,
              v_h,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_group, @bridge.value("relief"))),
                ) {
                v_depth
              } else {
                @bridge.value(1)
              },
            ])
            |> ignore
            @bridge.call(v_helper.val, "updateMatrix", []) |> ignore
            @bridge.call(
              @bridge.get(v_batches.val, @bridge.text(v_group)),
              "push",
              [
                @bridge.list([
                  @bridge.call(@bridge.get(v_helper.val, "matrix"), "clone", []),
                  @bridge.get(
                    @bridge.get(v_plan, "colors"),
                    @bridge.text(v_role),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      })
      v_finish.val = @bridge.value(() => {
        let v_color : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "Color"),
          [],
        )
        for
          item_5624 in @bridge.entries(
            @bridge.call(@bridge.global("Object"), "entries", [v_batches.val]),
          ) {
          let group_5634 : @bridge.V = item_5624
          let v_key : @bridge.V = @bridge.get(group_5634, "0")
          let v_instances : @bridge.V = @bridge.get(group_5634, "1")
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_instances, "length"))),
            ) {
            continue
          }
          let v_geometry : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_key, @bridge.value("relief"))),
            ) {
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "T"), "BoxGeometry"),
              [@bridge.value(1), @bridge.value(1), @bridge.value(1)],
            )
          } else {
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "T"), "PlaneGeometry"),
              [@bridge.value(1), @bridge.value(1)],
            )
          }
          let v_mesh : @bridge.V = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "T"), "InstancedMesh"),
            [
              v_geometry,
              @bridge.get(v_skin_materials.val, @bridge.text(v_key)),
              @bridge.get(v_instances, "length"),
            ],
          )
          @bridge.call(v_instances, "forEach", [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_5912 : @bridge.V = arg_0
              let v_matrix : @bridge.V = @bridge.get(group_5912, "0")
              let v_tint : @bridge.V = @bridge.get(group_5912, "1")
              @bridge.call(v_mesh, "setMatrixAt", [v_i, v_matrix]) |> ignore
              @bridge.call(v_mesh, "setColorAt", [
                v_i,
                @bridge.call(v_color, "set", [v_tint]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.put(
            v_mesh,
            "castShadow",
            @bridge.value(@bridge.equal(v_key, @bridge.value("relief"))),
          )
          |> ignore
          @bridge.put(v_mesh, "receiveShadow", @bridge.value(true)) |> ignore
          @bridge.call(v_world.val, "add", [v_mesh]) |> ignore
        }
        @bridge.missing
      })
      v_batches.val = @bridge.object([
        ("relief", @bridge.list([])),
        ("glass", @bridge.list([])),
        ("lit", @bridge.list([])),
      ])
      v_helper.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "Object3D"),
        [],
      )
      return @bridge.object([("face", v_face.val), ("finish", v_finish.val)])
    })
    v_model.val = @bridge.value((v_blocks : @bridge.V) => {
      let v_fixtures : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_helper : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
      v_box.val = @bridge.value((
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_z : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_d : @bridge.V,
        v_angle : @bridge.V,
        v_color : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_fixtures.val, "has", [v_color])),
            ),
          ) {
          @bridge.call(v_fixtures.val, "set", [v_color, @bridge.list([])])
          |> ignore
        }
        @bridge.call(@bridge.get(v_helper.val, "position"), "set", [
          v_x, v_y, v_z,
        ])
        |> ignore
        @bridge.call(@bridge.get(v_helper.val, "scale"), "set", [v_w, v_h, v_d])
        |> ignore
        @bridge.call(@bridge.get(v_helper.val, "rotation"), "set", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(v_angle)),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_helper.val, "updateMatrix", []) |> ignore
        @bridge.call(@bridge.call(v_fixtures.val, "get", [v_color]), "push", [
          @bridge.call(@bridge.get(v_helper.val, "matrix"), "clone", []),
        ])
        |> ignore
        @bridge.missing
      })
      @bridge.invoke(v_boot.val, []) |> ignore
      @bridge.method_if(v_clock.val, "dispose", []) |> ignore
      ({
        v_clock.val = @bridge.null_value
        v_clock.val
      })
      |> ignore
      if @bridge.truth(v_world.val) {
        @bridge.call(v_scene.val, "remove", [v_world.val]) |> ignore
        @bridge.call(v_world.val, "traverse", [
          @bridge.value((v_o : @bridge.V) => {
            @bridge.method_if(@bridge.get(v_o, "geometry"), "dispose", [])
            |> ignore
            if @bridge.truth(@bridge.get(v_o, "isInstancedMesh")) {
              @bridge.call(v_o, "dispose", []) |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
      }
      ({
        v_world.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "Group"),
          [],
        )
        v_world.val
      })
      |> ignore
      @bridge.call(v_scene.val, "add", [v_world.val]) |> ignore
      let v_first : @bridge.V = @bridge.get(
        @bridge.get(v_blocks, @bridge.text(@bridge.value(0))),
        "base",
      )
      let v_to : @bridge.V = @bridge.value((v_b : @bridge.V, v_p : @bridge.V) => {
        @bridge.list([
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(0)))) *
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(2)))),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                  ) -
                  @bridge.number(
                    @bridge.get(v_first, @bridge.text(@bridge.value(0))),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(85130)),
            ),
          ),
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))) *
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(3)))),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_first, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(
                    @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(111045)),
            ),
          ),
        ])
      })
      let v_all : @bridge.V = @bridge.call(v_blocks, "flatMap", [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(@bridge.get(v_b, "ring"), "map", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.invoke(v_to, [@bridge.get(v_b, "base"), v_p])
            }),
          ])
        }),
      ])
      let v_xs : @bridge.V = @bridge.call(v_all, "map", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.get(v_p, @bridge.text(@bridge.value(0)))
        }),
      ])
      let v_zs : @bridge.V = @bridge.call(v_all, "map", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.get(v_p, @bridge.text(@bridge.value(1)))
        }),
      ])
      let v_cx : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_xs]),
              ]),
            ),
            @bridge.call(
              @bridge.global("Math"),
              "max",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_xs]),
              ]),
            ),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      )
      let v_cz : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_zs]),
              ]),
            ),
            @bridge.call(
              @bridge.global("Math"),
              "max",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_zs]),
              ]),
            ),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      )
      let v_pos : @bridge.V = @bridge.value((v_b : @bridge.V, v_p : @bridge.V) => {
        let v_v : @bridge.V = @bridge.invoke(v_to, [v_b, v_p])
        return @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(0)))) -
            @bridge.number(v_cx),
          ),
          @bridge.value(
            @bridge.number(@bridge.get(v_v, @bridge.text(@bridge.value(1)))) -
            @bridge.number(v_cz),
          ),
        ])
      })
      ({
        v_extent.val = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(80),
          @bridge.value(
            @bridge.number(
              @bridge.call(
                @bridge.global("Math"),
                "max",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                ]),
              ),
            ) -
            @bridge.number(
              @bridge.call(
                @bridge.global("Math"),
                "min",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                ]),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.call(
                @bridge.global("Math"),
                "max",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                ]),
              ),
            ) -
            @bridge.number(
              @bridge.call(
                @bridge.global("Math"),
                "min",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                ]),
              ),
            ),
          ),
        ])
        v_extent.val
      })
      |> ignore
      let v_floor : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "Mesh"),
        [
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "T"), "CircleGeometry"),
            [
              @bridge.value(
                @bridge.number(v_extent.val) * @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(80),
            ],
          ),
          @bridge.invoke(v_mat.val, [@bridge.value(13490637)]),
        ],
      )
      @bridge.put(
        @bridge.get(v_floor, "rotation"),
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
      @bridge.put(
        @bridge.get(v_floor, "position"),
        "y",
        @bridge.value(-@bridge.number(@bridge.value(0.6))),
      )
      |> ignore
      @bridge.put(v_floor, "receiveShadow", @bridge.value(true)) |> ignore
      @bridge.call(v_world.val, "add", [v_floor]) |> ignore
      v_fixtures.val = @bridge.construct(@bridge.global("Map"), [])
      v_helper.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "T"), "Object3D"),
        [],
      )
      let v_facades : @bridge.V = @bridge.invoke(v_facade_batch.val, [])
      let v_inside : @bridge.V = @bridge.value((
        v_p : @bridge.V,
        v_r : @bridge.V,
      ) => {
        let mut v_yes : @bridge.V = @bridge.value(false)
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut v_j : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_r, "length")) -
            @bridge.number(@bridge.value(1)),
          )
          let mut first_7368 = true
          while true {
            if first_7368 {
              first_7368 = false
            } else {
              ({
                v_j = {
                  let prior = v_i
                  ({
                    v_i = @bridge.add(v_i, @bridge.value(1))
                    v_i
                  })
                  |> ignore
                  prior
                }
                v_j
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_r, "length"), "<"),
                ),
              ) {
              break
            }
            let v_a : @bridge.V = @bridge.get(v_r, @bridge.text(v_i))
            let v_b : @bridge.V = @bridge.get(v_r, @bridge.text(v_j))
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                          @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                          ">",
                        ),
                      ),
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                          @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                          ">",
                        ),
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        v_b,
                                        @bridge.text(@bridge.value(0)),
                                      ),
                                    ) -
                                    @bridge.number(
                                      @bridge.get(
                                        v_a,
                                        @bridge.text(@bridge.value(0)),
                                      ),
                                    ),
                                  ),
                                ) *
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.get(
                                        v_p,
                                        @bridge.text(@bridge.value(1)),
                                      ),
                                    ) -
                                    @bridge.number(
                                      @bridge.get(
                                        v_a,
                                        @bridge.text(@bridge.value(1)),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ) /
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_b,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ) -
                                @bridge.number(
                                  @bridge.get(
                                    v_a,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                        ),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              ({
                v_yes = @bridge.value(!@bridge.truth(v_yes))
                v_yes
              })
              |> ignore
            }
          }
        }
        return v_yes
      })
      for item_7530 in @bridge.entries(v_blocks) {
        let v_b : @bridge.V = item_7530
        let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
        v_ring.val = @bridge.call(@bridge.get(v_b, "ring"), "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.invoke(v_pos, [@bridge.get(v_b, "base"), v_p])
          }),
        ])
        let v_roofs : @bridge.V = @bridge.list([])
        @bridge.invoke(v_mesh.val, [
          v_ring.val,
          @bridge.value(0.42),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          if @bridge.truth(@bridge.get(@bridge.get(v_b, "units"), "length")) {
            @bridge.value(12241577)
          } else {
            @bridge.value(12897193)
          },
        ])
        |> ignore
        for item_7656 in @bridge.entries(@bridge.get(v_b, "units")) {
          let group_7666 : @bridge.V = item_7656
          let v_form : @bridge.V = @bridge.get(group_7666, "0")
          let v_height : @bridge.V = @bridge.get(group_7666, "1")
          let v_points : @bridge.V = @bridge.get(group_7666, "2")
          let v_id : @bridge.V = @bridge.get(group_7666, "3")
          let v_whole : @bridge.V = @bridge.call(v_points, "map", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.invoke(v_pos, [@bridge.get(v_b, "base"), v_p])
            }),
          ])
          for
            item_7751 in @bridge.entries(
              @bridge.invoke(@bridge.get(bindings, "buildingBands"), [
                v_id, v_whole, v_height,
              ]),
            ) {
            let v_band : @bridge.V = item_7751
            let v_d : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_r : @bridge.V = @bridge.call(v_band, "shape", [v_whole])
            let v_h : @bridge.V = @bridge.get(v_band, "height")
            let v_plan : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "facadePlan"),
              [@bridge.get(v_site.val, "id"), v_form, v_h, v_r, v_id],
            )
            @bridge.call(v_roofs, "push", [v_r]) |> ignore
            let v_court : @bridge.V = if @bridge.truth(
                @bridge.get(@bridge.get(v_b, "courts"), @bridge.text(v_id)),
              ) {
              @bridge.call(
                @bridge.invoke(@bridge.get(bindings, "decodeStudyRing"), [
                  @bridge.get(@bridge.get(v_b, "courts"), @bridge.text(v_id)),
                ]),
                "map",
                [
                  @bridge.value((v_p : @bridge.V) => {
                    @bridge.invoke(v_pos, [@bridge.get(v_b, "base"), v_p])
                  }),
                ],
              )
            } else {
              @bridge.list([])
            }
            @bridge.invoke(v_mesh.val, [
              v_r,
              v_h,
              @bridge.value(0),
              @bridge.get(@bridge.get(v_plan, "colors"), "wall"),
              @bridge.get(@bridge.get(v_plan, "colors"), "roof"),
              v_court,
            ])
            |> ignore
            for item_8046 in @bridge.entries(@bridge.get(v_plan, "edges")) {
              let v_edge : @bridge.V = item_8046
              @bridge.call(v_facades, "face", [v_plan, v_edge]) |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_plan, "family"),
                    @bridge.value("xingke"),
                  ),
                ),
              ) {
              for
                item_8136 in @bridge.entries(
                  @bridge.invoke(@bridge.get(bindings, "solarRows"), [
                    v_plan, v_r,
                  ]),
                ) {
                let group_8146 : @bridge.V = item_8136
                let v_a : @bridge.V = @bridge.get(group_8146, "0")
                let v_b : @bridge.V = @bridge.get(group_8146, "1")
                let v_c : @bridge.V = @bridge.get(group_8146, "2")
                let v_d : @bridge.V = @bridge.get(group_8146, "3")
                @bridge.invoke(v_box.val, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_c, @bridge.text(@bridge.value(0))),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.add(v_h, @bridge.value(0.16)),
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_c, @bridge.text(@bridge.value(1))),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                  @bridge.value(0.28),
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_d, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_d, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                  @bridge.call(@bridge.global("Math"), "atan2", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                  ]),
                  @bridge.value(4677222),
                ])
                |> ignore
              }
              continue
            }
            let v_center : @bridge.V = @bridge.call(v_r, "reduce", [
              @bridge.value((v_a : @bridge.V, v_p : @bridge.V) => {
                @bridge.list([
                  @bridge.add(
                    @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      ) /
                      @bridge.number(@bridge.get(v_r, "length")),
                    ),
                  ),
                  @bridge.add(
                    @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                      ) /
                      @bridge.number(@bridge.get(v_r, "length")),
                    ),
                  ),
                ])
              }),
              @bridge.list([@bridge.value(0), @bridge.value(0)]),
            ])
            if @bridge.truth(
                @bridge.alternative(@bridge.get(v_court, "length"), () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.invoke(v_inside, [v_center, v_r])),
                  )
                }),
              ) {
              continue
            }
            let v_clearance_at : @bridge.V = @bridge.value((
              v_x : @bridge.V,
              v_z : @bridge.V,
            ) => {
              @bridge.call(
                @bridge.global("Math"),
                "min",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(@bridge.get(v_plan, "edges"), "map", [
                      @bridge.value((v_e : @bridge.V) => {
                        let v_u : @bridge.V = @bridge.call(
                          @bridge.global("Math"),
                          "max",
                          [
                            @bridge.value(0),
                            @bridge.call(@bridge.global("Math"), "min", [
                              @bridge.get(v_e, "len"),
                              @bridge.add(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(v_x) -
                                      @bridge.number(@bridge.get(v_e, "x")),
                                    ),
                                  ) *
                                  @bridge.number(@bridge.get(v_e, "tx")),
                                ),
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(v_z) -
                                      @bridge.number(@bridge.get(v_e, "z")),
                                    ),
                                  ) *
                                  @bridge.number(@bridge.get(v_e, "tz")),
                                ),
                              ),
                            ]),
                          ],
                        )
                        return @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_x) -
                                @bridge.number(@bridge.get(v_e, "x")),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_u) *
                                @bridge.number(@bridge.get(v_e, "tx")),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_z) -
                                @bridge.number(@bridge.get(v_e, "z")),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_u) *
                                @bridge.number(@bridge.get(v_e, "tz")),
                              ),
                            ),
                          ),
                        ])
                      }),
                    ]),
                  ]),
                ]),
              )
            })
            let v_clearance : @bridge.V = @bridge.invoke(
              v_clearance_at,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_center]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_clearance, @bridge.value(2.7), "<"),
                ),
              ) {
              continue
            }
            let v_axis : @bridge.V = @bridge.call(
              @bridge.get(v_plan, "edges"),
              "reduce",
              [
                @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_a, "len"),
                          @bridge.get(v_b, "len"),
                          ">",
                        ),
                      ),
                    ) {
                    v_a
                  } else {
                    v_b
                  }
                }),
              ],
            )
            let v_yaw : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "atan2",
              [@bridge.get(v_axis, "tz"), @bridge.get(v_axis, "tx")],
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_plan, "family"),
                    @bridge.value("robotics"),
                  ),
                ),
              ) {
              let v_spacing : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(4),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_axis, "len")) /
                    @bridge.number(@bridge.value(13)),
                  ),
                ],
              )
              {
                let mut v_i : @bridge.V = @bridge.value(
                  -@bridge.number(@bridge.value(2)),
                )
                let mut first_9092 = true
                while true {
                  if first_9092 {
                    first_9092 = false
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
                        @bridge.compare(v_i, @bridge.value(2), "<="),
                      ),
                    ) {
                    break
                  }
                  let v_x : @bridge.V = @bridge.add(
                    @bridge.get(v_center, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(v_spacing),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_axis, "tx")),
                    ),
                  )
                  let v_z : @bridge.V = @bridge.add(
                    @bridge.get(v_center, @bridge.text(@bridge.value(1))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) * @bridge.number(v_spacing),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_axis, "tz")),
                    ),
                  )
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.invoke(v_clearance_at, [v_x, v_z]),
                            @bridge.value(2.12),
                            ">",
                          ),
                        ),
                        () => {
                          @bridge.invoke(v_inside, [
                            @bridge.list([v_x, v_z]),
                            v_r,
                          ])
                        },
                      ),
                    ) {
                    @bridge.invoke(v_box.val, [
                      v_x,
                      @bridge.add(v_h, @bridge.value(0.17)),
                      v_z,
                      @bridge.value(2.1),
                      @bridge.value(0.32),
                      @bridge.value(3.65),
                      v_yaw,
                      @bridge.value(4415341),
                    ])
                    |> ignore
                  }
                }
              }
              continue
            }
            let v_w : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(
                @bridge.number(v_clearance) * @bridge.number(@bridge.value(1.4)),
              ),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_form, @bridge.value("homes"))),
                ) {
                @bridge.value(7)
              } else {
                @bridge.value(11)
              },
            ])
            v_d.val = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(
                @bridge.number(v_clearance) *
                @bridge.number(@bridge.value(0.85)),
              ),
              @bridge.value(5),
            ])
            let v_tall : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.equal(v_form, @bridge.value("homes"))),
              ) {
              @bridge.value(1.65)
            } else {
              @bridge.value(1.18)
            }
            @bridge.invoke(v_box.val, [
              @bridge.get(v_center, @bridge.text(@bridge.value(0))),
              @bridge.add(
                v_h,
                @bridge.value(
                  @bridge.number(v_tall) / @bridge.number(@bridge.value(2)),
                ),
              ),
              @bridge.get(v_center, @bridge.text(@bridge.value(1))),
              v_w,
              v_tall,
              v_d.val,
              v_yaw,
              @bridge.get(@bridge.get(v_plan, "colors"), "base"),
            ])
            |> ignore
            @bridge.invoke(v_box.val, [
              @bridge.get(v_center, @bridge.text(@bridge.value(0))),
              @bridge.add(@bridge.add(v_h, @bridge.value(0.09)), v_tall),
              @bridge.get(v_center, @bridge.text(@bridge.value(1))),
              @bridge.add(v_w, @bridge.value(0.18)),
              @bridge.value(0.18),
              @bridge.add(v_d.val, @bridge.value(0.18)),
              v_yaw,
              @bridge.get(@bridge.get(v_plan, "colors"), "trim"),
            ])
            |> ignore
          }
        }
        if @bridge.truth(@bridge.get(@bridge.get(v_b, "units"), "length")) {
          let v_p : @bridge.V = @bridge.invoke(v_shrink.val, [
            v_ring.val,
            @bridge.value(0.89),
          ])
          let mut v_j : @bridge.V = @bridge.value(0)
          let mut first_9707 = true
          while true {
            if first_9707 {
              first_9707 = false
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
                  @bridge.compare(v_j, @bridge.get(v_p, "length"), "<"),
                ),
              ) {
              break
            }
            let v_a : @bridge.V = @bridge.get(v_p, @bridge.text(v_j))
            let v_b : @bridge.V = @bridge.get(
              v_p,
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.add(v_j, @bridge.value(1))) %
                  @bridge.number(@bridge.get(v_p, "length")),
                ),
              ),
            )
            let v_n : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "floor",
              [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ]),
                  ) /
                  @bridge.number(@bridge.value(18)),
                ),
              ],
            )
            let mut v_k : @bridge.V = @bridge.value(0)
            let mut first_9817 = true
            while true {
              if first_9817 {
                first_9817 = false
              } else {
                ({
                  let prior = v_k
                  ({
                    v_k = @bridge.add(v_k, @bridge.value(1))
                    v_k
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(@bridge.value(@bridge.compare(v_k, v_n, "<"))) {
                break
              }
              let v_t : @bridge.V = @bridge.value(
                @bridge.number(@bridge.add(v_k, @bridge.value(0.5))) /
                @bridge.number(v_n),
              )
              let v_x : @bridge.V = @bridge.add(
                @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_t),
                ),
              )
              let v_z : @bridge.V = @bridge.add(
                @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_t),
                ),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_inside, [
                          @bridge.list([v_x, v_z]),
                          v_ring.val,
                        ]),
                      ),
                    ),
                    () => {
                      @bridge.call(v_roofs, "some", [
                        @bridge.value((v_r : @bridge.V) => {
                          @bridge.invoke(v_inside, [
                            @bridge.list([v_x, v_z]),
                            @bridge.invoke(v_shrink.val, [
                              v_r,
                              @bridge.value(1.22),
                            ]),
                          ])
                        }),
                      ])
                    },
                  ),
                ) {
                continue
              }
              @bridge.invoke(v_box.val, [
                v_x,
                @bridge.value(1.05),
                v_z,
                @bridge.value(0.43),
                @bridge.value(1.8),
                @bridge.value(0.43),
                @bridge.value(0),
                @bridge.value(8680538),
              ])
              |> ignore
              let v_g : @bridge.V = @bridge.construct(
                @bridge.get(@bridge.get(bindings, "T"), "IcosahedronGeometry"),
                [
                  @bridge.add(
                    @bridge.value(2),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_k) % @bridge.number(@bridge.value(3)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(0.16)),
                    ),
                  ),
                  @bridge.value(0),
                ],
              )
              let v_tree : @bridge.V = @bridge.construct(
                @bridge.get(@bridge.get(bindings, "T"), "Mesh"),
                [
                  v_g,
                  @bridge.invoke(v_mat.val, [
                    @bridge.get(
                      @bridge.list([
                        @bridge.value(7442538),
                        @bridge.value(8560241),
                        @bridge.value(6850408),
                      ]),
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_k) % @bridge.number(@bridge.value(3)),
                        ),
                      ),
                    ),
                  ]),
                ],
              )
              @bridge.call(@bridge.get(v_tree, "position"), "set", [
                v_x,
                @bridge.value(3.05),
                v_z,
              ])
              |> ignore
              @bridge.call(@bridge.get(v_tree, "scale"), "set", [
                @bridge.value(1),
                @bridge.value(1.18),
                @bridge.value(1),
              ])
              |> ignore
              @bridge.put(v_tree, "castShadow", @bridge.value(true)) |> ignore
              @bridge.call(v_world.val, "add", [v_tree]) |> ignore
            }
          }
        }
      }
      for item_10223 in @bridge.entries(v_fixtures.val) {
        let group_10233 : @bridge.V = item_10223
        let v_color : @bridge.V = @bridge.get(group_10233, "0")
        let v_instances : @bridge.V = @bridge.get(group_10233, "1")
        let v_m : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "T"), "InstancedMesh"),
          [
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "T"), "BoxGeometry"),
              [@bridge.value(1), @bridge.value(1), @bridge.value(1)],
            ),
            @bridge.invoke(v_mat.val, [v_color]),
            @bridge.get(v_instances, "length"),
          ],
        )
        @bridge.call(v_instances, "forEach", [
          @bridge.value((v_x : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_m, "setMatrixAt", [v_i, v_x])
          }),
        ])
        |> ignore
        @bridge.put(v_m, "receiveShadow", @bridge.value(true)) |> ignore
        @bridge.call(v_world.val, "add", [v_m]) |> ignore
      }
      @bridge.call(v_facades, "finish", []) |> ignore
      let v_mapped : @bridge.V = @bridge.call(
        @bridge.call(v_streets.val, "filter", [
          @bridge.value((v_v : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_v, "k"),
                @bridge.get(v_site.val, "id"),
              ),
            )
          }),
        ]),
        "map",
        [
          @bridge.value((v_v : @bridge.V) => {
            let object_10500 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [object_10500, v_v])
            |> ignore
            @bridge.put(
              object_10500,
              "p",
              @bridge.call(@bridge.get(v_v, "p"), "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_10517 : @bridge.V = arg_0
                  let v_x : @bridge.V = @bridge.get(group_10517, "0")
                  let v_z : @bridge.V = @bridge.get(group_10517, "1")
                  @bridge.list([
                    @bridge.value(@bridge.number(v_x) - @bridge.number(v_cx)),
                    @bridge.value(@bridge.number(v_z) - @bridge.number(v_cz)),
                  ])
                }),
              ]),
            )
            |> ignore
            object_10500
          }),
        ],
      )
      let v_roads : @bridge.V = if @bridge.truth(
          @bridge.get(v_mapped, "length"),
        ) {
        v_mapped
      } else {
        @bridge.invoke(@bridge.get(bindings, "frontage"), [
          @bridge.call(v_blocks, "map", [
            @bridge.value((v_b : @bridge.V) => {
              @bridge.call(@bridge.get(v_b, "ring"), "map", [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.invoke(v_pos, [@bridge.get(v_b, "base"), v_p])
                }),
              ])
            }),
          ]),
        ])
      }
      let v_crossing : @bridge.V = @bridge.call(v_roads, "find", [
        @bridge.value((v_r : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_r, "p"), "length"),
                @bridge.value(2),
                ">=",
              ),
            ),
            () => {
              @bridge.alternative(@bridge.get(v_r, "closed"), () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.call(@bridge.get(v_r, "p"), "at", [
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                            ]),
                            @bridge.text(@bridge.value(0)),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_r, "p"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            @bridge.text(@bridge.value(0)),
                          ),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(
                            @bridge.call(@bridge.get(v_r, "p"), "at", [
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                            ]),
                            @bridge.text(@bridge.value(1)),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_r, "p"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            @bridge.text(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ]),
                    @bridge.value(60),
                    ">",
                  ),
                )
              })
            },
          )
        }),
      ])
      if @bridge.truth(v_crossing) {
        @bridge.put(v_crossing, "signal", @bridge.value(true)) |> ignore
      }
      ({
        v_life.val = @bridge.invoke(@bridge.get(bindings, "streetLife"), [
          v_roads,
          @bridge.object([("surface", @bridge.value(true))]),
        ])
        v_life.val
      })
      |> ignore
      @bridge.call(v_world.val, "add", [@bridge.get(v_life.val, "root")])
      |> ignore
      ({
        v_clock.val = @bridge.invoke(@bridge.get(bindings, "runStreet"), [
          v_life.val,
          v_canvas.val,
          v_schedule.val,
        ])
        v_clock.val
      })
      |> ignore
      @bridge.call(v_clock.val, "pause", [v_paused.val]) |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
          "dataset",
        ),
        "traffic",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.get(v_life.val, "count"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
          "dataset",
        ),
        "streets",
        if @bridge.truth(@bridge.get(v_mapped, "length")) {
          @bridge.value("osm")
        } else {
          @bridge.value("study")
        },
      )
      |> ignore
      @bridge.invoke(v_lighting.val, []) |> ignore
      @bridge.invoke(v_resize.val, []) |> ignore
      @bridge.invoke(v_reset.val, []) |> ignore
      let v_requested : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.get(@bridge.global("location"), "search"),
        ]),
        "get",
        [@bridge.value("unit")],
      )
      if @bridge.truth(v_requested) {
        for item_11130 in @bridge.entries(v_blocks) {
          let v_b : @bridge.V = item_11130
          let v_u : @bridge.V = @bridge.call(
            @bridge.get(v_b, "units"),
            "find",
            [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, @bridge.text(@bridge.value(3))),
                    v_requested,
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_u))) {
            continue
          }
          let v_ps : @bridge.V = @bridge.call(
            @bridge.get(v_u, @bridge.text(@bridge.value(2))),
            "map",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.invoke(v_pos, [@bridge.get(v_b, "base"), v_p])
              }),
            ],
          )
          let v_xs : @bridge.V = @bridge.call(v_ps, "map", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.get(v_p, @bridge.text(@bridge.value(0)))
            }),
          ])
          let v_zs : @bridge.V = @bridge.call(v_ps, "map", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.get(v_p, @bridge.text(@bridge.value(1)))
            }),
          ])
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.call(
                  @bridge.global("Math"),
                  "min",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                  ]),
                ),
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                  ]),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
          let v_z : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.call(
                  @bridge.global("Math"),
                  "min",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                  ]),
                ),
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                  ]),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
          let v_d : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(45),
                @bridge.get(v_u, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                      ]),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "min",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                      ]),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                      ]),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "min",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_zs]),
                      ]),
                    ),
                  ),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(1.75)),
          )
          @bridge.call(@bridge.get(v_ctrl.val, "target"), "set", [
            v_x,
            @bridge.value(
              @bridge.number(@bridge.get(v_u, @bridge.text(@bridge.value(1)))) *
              @bridge.number(@bridge.value(0.33)),
            ),
            v_z,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_cam.val, "position"), "set", [
            @bridge.add(v_x, v_d),
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.get(v_u, @bridge.text(@bridge.value(1)))) *
                @bridge.number(@bridge.value(0.55)),
              ),
              v_d,
            ),
            @bridge.add(v_z, v_d),
          ])
          |> ignore
          @bridge.call(v_ctrl.val, "update", []) |> ignore
          @bridge.invoke(v_schedule.val, []) |> ignore
          break
        }
      }
      @bridge.missing
    })
    v_lighting.val = @bridge.value(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_world.val))) {
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_scene.val, "background"), "setHex", [
        if @bridge.truth(v_night.val) {
          @bridge.value(4216679)
        } else {
          @bridge.value(15133928)
        },
      ])
      |> ignore
      @bridge.call(@bridge.get(v_sky.val, "color"), "setHex", [
        if @bridge.truth(v_night.val) {
          @bridge.value(11718367)
        } else {
          @bridge.value(16186367)
        },
      ])
      |> ignore
      @bridge.put(
        v_sky.val,
        "intensity",
        if @bridge.truth(v_night.val) {
          @bridge.value(0.68)
        } else {
          @bridge.value(1.55)
        },
      )
      |> ignore
      @bridge.call(@bridge.get(v_sun.val, "color"), "setHex", [
        if @bridge.truth(v_night.val) {
          @bridge.value(11978974)
        } else {
          @bridge.value(16774107)
        },
      ])
      |> ignore
      @bridge.put(
        v_sun.val,
        "intensity",
        if @bridge.truth(v_night.val) {
          @bridge.value(0.69)
        } else {
          @bridge.value(2)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_skin_materials.val, "lit"),
        "emissiveIntensity",
        if @bridge.truth(v_night.val) {
          @bridge.value(0.86)
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.method_if(v_life.val, "night", [v_night.val]) |> ignore
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
      @bridge.invoke(v_schedule.val, []) |> ignore
      @bridge.missing
    })
    v_action.val = @bridge.value((
      v_id : @bridge.V,
      v_icon : @bridge.V,
      v_label : @bridge.V,
      v_pressed : @bridge.V,
    ) => {
      let v_b : @bridge.V = @bridge.invoke(v__dollar.val, [v_id])
      @bridge.call(v_b, "replaceChildren", [
        @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [v_icon]),
      ])
      |> ignore
      @bridge.put(v_b, "title", v_label) |> ignore
      @bridge.call(v_b, "setAttribute", [@bridge.value("aria-label"), v_label])
      |> ignore
      @bridge.call(v_b, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_pressed]),
      ])
      |> ignore
      @bridge.missing
    })
    v_jump.val = @bridge.value((v_id : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.global("parent"), @bridge.global("window")),
          ),
        ) {
        @bridge.put(
          @bridge.global("location"),
          "hash",
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
        )
        |> ignore
        return @bridge.missing
      }
      @bridge.call(@bridge.global("history"), "replaceState", [
        @bridge.get(@bridge.global("history"), "state"),
        @bridge.value(""),
        @bridge.add(
          @bridge.value("#"),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
        ),
      ])
      |> ignore
      @bridge.invoke(v_show.val, []) |> ignore
      @bridge.missing
    })
    v_show.val = @bridge.value(() => {
      let v_blocks : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.method_if(v_clock.val, "dispose", []) |> ignore
      ({
        v_clock.val = @bridge.null_value
        v_clock.val
      })
      |> ignore
      ({
        v_life.val = @bridge.null_value
        v_life.val
      })
      |> ignore
      let v_id : @bridge.V = @bridge.invoke(
        @bridge.global("decodeURIComponent"),
        [
          @bridge.call(
            @bridge.get(@bridge.global("location"), "hash"),
            "slice",
            [@bridge.value(1)],
          ),
        ],
      )
      ({
        v_site.val = @bridge.alternative(
          @bridge.call(
            @bridge.get(@bridge.get(v_db.val, "catalog"), "projects"),
            "find",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.value(@bridge.equal(@bridge.get(v_p, "id"), v_id))
              }),
            ],
          ),
          () => {
            @bridge.get(
              @bridge.get(@bridge.get(v_db.val, "catalog"), "projects"),
              @bridge.text(@bridge.value(0)),
            )
          },
        )
        v_site.val
      })
      |> ignore
      @bridge.put(v_options.val, "value", @bridge.get(v_site.val, "id"))
      |> ignore
      v_blocks.val = @bridge.call(@bridge.get(v_db.val, "blocks"), "filter", [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_b, "key"),
                @bridge.get(v_site.val, "id"),
              ),
            ),
            () => @bridge.get(@bridge.get(v_b, "units"), "length"),
          )
        }),
      ])
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("title")]),
        "textContent",
        @bridge.get(v_site.val, "name"),
      )
      |> ignore
      @bridge.put(
        @bridge.global("document"),
        "title",
        @bridge.add(
          @bridge.get(v_site.val, "name"),
          @bridge.value(" · MoonTown"),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("note")]),
        "textContent",
        @bridge.get(v_site.val, "note"),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("gap")]),
        "textContent",
        @bridge.alternative(@bridge.get(v_site.val, "gap"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("gap")]),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_site.val, "gap"))),
      )
      |> ignore
      let v_sources : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("sources"),
      ])
      @bridge.call(v_sources, "replaceChildren", []) |> ignore
      for
        item_12756 in @bridge.entries(
          @bridge.call(@bridge.get(v_site.val, "refs"), "entries", []),
        ) {
        let group_12766 : @bridge.V = item_12756
        let v_i : @bridge.V = @bridge.get(group_12766, "0")
        let v_key : @bridge.V = @bridge.get(group_12766, "1")
        let v_a : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(
          v_a,
          "href",
          @bridge.get(
            @bridge.get(@bridge.get(v_db.val, "catalog"), "sources"),
            @bridge.text(v_key),
          ),
        )
        |> ignore
        @bridge.put(v_a, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_a, "rel", @bridge.value("noopener noreferrer")) |> ignore
        @bridge.put(
          v_a,
          "textContent",
          @bridge.alternative(
            @bridge.get(v_source_names.val, @bridge.text(v_key)),
            () => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.call(v_key, "startsWith", [@bridge.value("p")]),
                    () => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^p\\d+$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_key],
                      )
                    },
                  ),
                ) {
                @bridge.value("科创平台 · 项目资料")
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                ) {
                @bridge.value("集团官网 · 项目资料")
              } else {
                @bridge.add(
                  @bridge.value("项目依据 "),
                  @bridge.add(v_i, @bridge.value(1)),
                )
              }
            },
          ),
        )
        |> ignore
        @bridge.call(v_sources, "append", [v_a]) |> ignore
      }
      let v_credit : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("credit"),
      ])
      @bridge.call(v_credit, "replaceChildren", []) |> ignore
      if @bridge.truth(@bridge.get(v_blocks.val, "length")) {
        @bridge.call(v_credit, "append", [
          @bridge.value(
            "楼高、立面、灯光与车流为示意；方案项目的临街道路按地块外缘示意。",
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_blocks.val, @bridge.text(@bridge.value(0))),
                "base",
              ),
              @bridge.text(@bridge.value(0)),
            ),
          ) {
          for
            item_13193 in @bridge.entries(
              @bridge.list(
                @bridge.spread([
                  @bridge.list([
                    @bridge.list([
                      @bridge.value("© OpenStreetMap contributors"),
                      @bridge.value("https://www.openstreetmap.org/copyright"),
                    ]),
                  ]),
                  @bridge.list([
                    @bridge.list([
                      @bridge.value("Esri · World Imagery"),
                      @bridge.value(
                        "https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9",
                      ),
                    ]),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_site.val, "id"),
                            @bridge.value("tugou"),
                          ),
                        ),
                      ) {
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(
                            "Overture · Qian Shi 等（CC BY 4.0）",
                          ),
                          @bridge.value(
                            "https://docs.overturemaps.org/attribution/",
                          ),
                        ]),
                      ])
                    } else {
                      @bridge.list([])
                    },
                  ]),
                ]),
              ),
            ) {
            let group_13203 : @bridge.V = item_13193
            let v_t : @bridge.V = @bridge.get(group_13203, "0")
            let v_url : @bridge.V = @bridge.get(group_13203, "1")
            let v_a : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("a")],
            )
            @bridge.put(v_a, "textContent", v_t) |> ignore
            @bridge.put(v_a, "href", v_url) |> ignore
            @bridge.put(v_a, "target", @bridge.value("_blank")) |> ignore
            @bridge.put(v_a, "rel", @bridge.value("noopener noreferrer"))
            |> ignore
            @bridge.call(v_credit, "append", [@bridge.value(" · "), v_a])
            |> ignore
          }
        }
      }
      let v_host : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("host"),
      ])
      @bridge.put(
        v_host,
        "hidden",
        @bridge.value(
          !@bridge.truth(
            @bridge.alternative(@bridge.get(v_site.val, "reuse"), () => {
              @bridge.get(v_site.val, "host")
            }),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_host,
        "href",
        @bridge.alternative(@bridge.get(v_site.val, "reuse"), () => {
          @bridge.add(
            @bridge.value("#"),
            @bridge.alternative(@bridge.get(v_site.val, "host"), () => {
              @bridge.value("")
            }),
          )
        }),
      )
      |> ignore
      @bridge.put(
        v_host,
        "textContent",
        if @bridge.truth(@bridge.get(v_site.val, "reuse")) {
          @bridge.value("打开完整 3D")
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_site.val, "id"), @bridge.value("bio")),
            ),
          ) {
          @bridge.value("查看未来公元")
        } else {
          @bridge.value("查看所在园区")
        },
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-extra-host]"),
        ]),
        "forEach",
        [@bridge.value((v_el : @bridge.V) => @bridge.call(v_el, "remove", []))],
      )
      |> ignore
      for
        item_13885 in @bridge.entries(
          @bridge.call(
            @bridge.alternative(@bridge.get(v_site.val, "hosts"), () => {
              @bridge.list([])
            }),
            "filter",
            [
              @bridge.value((v_k : @bridge.V) => {
                @bridge.value(
                  !@bridge.equal(v_k, @bridge.get(v_site.val, "host")),
                )
              }),
            ],
          ),
        ) {
        let v_id : @bridge.V = item_13885
        let v_link : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "className", @bridge.value("viewer-link")) |> ignore
        @bridge.put(@bridge.get(v_link, "dataset"), "extraHost", v_id) |> ignore
        @bridge.put(v_link, "href", @bridge.add(@bridge.value("#"), v_id))
        |> ignore
        @bridge.put(
          v_link,
          "textContent",
          @bridge.add(
            @bridge.value("查看"),
            @bridge.get(
              @bridge.call(
                @bridge.get(@bridge.get(v_db.val, "catalog"), "projects"),
                "find",
                [
                  @bridge.value((v_p : @bridge.V) => {
                    @bridge.value(@bridge.equal(@bridge.get(v_p, "id"), v_id))
                  }),
                ],
              ),
              "name",
            ),
          ),
        )
        |> ignore
        @bridge.call(v_host, "after", [v_link]) |> ignore
      }
      let v_town : @bridge.V = if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.global("parent"), @bridge.global("window")),
          ),
        ) {
        @bridge.get(@bridge.global("parent"), "__townLandmarkPainter")
      } else {
        @bridge.null_value
      }
      let v_locate : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("locate"),
      ])
      let mut v_tour : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("xingke-tour"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_tour))) {
        ({
          v_tour = @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("a"),
          ])
          v_tour
        })
        |> ignore
        @bridge.put(v_tour, "id", @bridge.value("xingke-tour")) |> ignore
        @bridge.put(v_tour, "className", @bridge.value("viewer-link")) |> ignore
        @bridge.put(v_tour, "textContent", @bridge.value("能源谷漫游"))
        |> ignore
        @bridge.put(v_tour, "href", @bridge.value("wlxk.html")) |> ignore
        @bridge.call(v_locate, "before", [v_tour]) |> ignore
        if @bridge.truth(@bridge.get(v_town, "openXingkeTour")) {
          @bridge.put(
            v_tour,
            "onclick",
            @bridge.value((v_e : @bridge.V) => {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.call(v_town, "openXingkeTour", []) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
        }
      }
      @bridge.put(
        v_tour,
        "hidden",
        @bridge.value(
          !@bridge.equal(@bridge.get(v_site.val, "id"), @bridge.value("xingke")),
        ),
      )
      |> ignore
      @bridge.put(
        v_locate,
        "hidden",
        @bridge.and_then(@bridge.value(!@bridge.truth(v_town)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("location"), "pathname"),
                "includes",
                [@bridge.value("/landmark-studio/")],
              ),
            ),
          )
        }),
      )
      |> ignore
      @bridge.put(
        v_locate,
        "href",
        @bridge.add(
          @bridge.value("../?view=overview&district="),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.get(v_site.val, "id"),
          ]),
        ),
      )
      |> ignore
      @bridge.put(
        v_locate,
        "onclick",
        if @bridge.truth(v_town) {
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_e, "preventDefault", []) |> ignore
            @bridge.call(v_town, "visitDistrict", [
              @bridge.get(v_site.val, "id"),
            ])
            |> ignore
            @bridge.missing
          })
        } else {
          @bridge.null_value
        },
      )
      |> ignore
      let mut v_walk : @bridge.V = @bridge.invoke(v__dollar.val, [
        @bridge.value("street-walk"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_walk))) {
        ({
          v_walk = @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("button"),
          ])
          v_walk
        })
        |> ignore
        @bridge.put(v_walk, "id", @bridge.value("street-walk")) |> ignore
        @bridge.put(
          v_walk,
          "textContent",
          @bridge.value("从未来中心走到街边"),
        )
        |> ignore
        @bridge.call(v_locate, "after", [v_walk]) |> ignore
      }
      @bridge.put(
        v_walk,
        "hidden",
        @bridge.value(
          !@bridge.truth(
            @bridge.method_if(v_town, "canWalkDistrict", [
              @bridge.get(v_site.val, "id"),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_walk,
        "onclick",
        @bridge.value(() => {
          @bridge.method_if(v_town, "walkDistrict", [
            @bridge.get(v_site.val, "id"),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("state")]),
        "textContent",
        if @bridge.truth(@bridge.get(v_site.val, "reuse")) {
          @bridge.value("已有建筑模型")
        } else if @bridge.truth(@bridge.get(v_site.val, "host")) {
          @bridge.value("入驻空间")
        } else if @bridge.truth(@bridge.get(v_blocks.val, "length")) {
          @bridge.add(
            @bridge.add(
              @bridge.add(
                if @bridge.truth(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          v_blocks.val,
                          @bridge.text(@bridge.value(0)),
                        ),
                        "base",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ) {
                  @bridge.value("影像研究")
                } else {
                  @bridge.value("方案研究")
                },
                @bridge.value(" · "),
              ),
              @bridge.call(v_blocks.val, "reduce", [
                @bridge.value((v_n : @bridge.V, v_b : @bridge.V) => {
                  @bridge.add(
                    v_n,
                    @bridge.get(@bridge.get(v_b, "units"), "length"),
                  )
                }),
                @bridge.value(0),
              ]),
            ),
            @bridge.value(" 座"),
          )
        } else {
          @bridge.value("待核验")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("tools")]),
        "hidden",
        @bridge.put(
          v_canvas.val,
          "hidden",
          @bridge.value(!@bridge.truth(@bridge.get(v_blocks.val, "length"))),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("empty")]),
        "hidden",
        @bridge.value(
          !@bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_blocks.val, "length"))),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("empty")]),
        "textContent",
        if @bridge.truth(@bridge.get(v_site.val, "reuse")) {
          @bridge.value("使用已有建筑模型")
        } else if @bridge.truth(@bridge.get(v_site.val, "host")) {
          @bridge.value("沿用所在建筑")
        } else {
          @bridge.alternative(@bridge.get(v_site.val, "gap"), () => {
            @bridge.value("尚无可核验楼位")
          })
        },
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_blocks.val, "length")) {
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_model.val, [v_blocks.val]) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("empty")]),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("empty")]),
              "textContent",
              @bridge.value(
                "此设备无法显示 3D，可在资料中查看项目。",
              ),
            )
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [v_error])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
    v_scene_actions.val = @bridge.value(() => {
      @bridge.invoke(v_action.val, [
        @bridge.value("dusk"),
        @bridge.value("moon"),
        @bridge.value("夜景"),
        v_night.val,
      ])
      |> ignore
      @bridge.invoke(v_action.val, [
        @bridge.value("motion"),
        if @bridge.truth(v_paused.val) {
          @bridge.value("play")
        } else {
          @bridge.value("pause")
        },
        if @bridge.truth(v_paused.val) {
          @bridge.value("继续车流")
        } else {
          @bridge.value("暂停车流")
        },
        v_paused.val,
      ])
      |> ignore
      @bridge.missing
    })
    v__dollar.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_options.val = @bridge.checked_invoke(v__dollar.val, [
      @bridge.value("place"),
    ])
    v_canvas.val = @bridge.checked_invoke(v__dollar.val, [
      @bridge.value("scene"),
    ])
    v_streets.val = @bridge.list([])
    v_life.val = @bridge.missing
    v_clock.val = @bridge.missing
    v_sky.val = @bridge.missing
    v_sun.val = @bridge.missing
    v_night.val = @bridge.value(false)
    v_paused.val = @bridge.value(false)
    v_db.val = @bridge.missing
    v_site.val = @bridge.missing
    v_renderer.val = @bridge.missing
    v_scene.val = @bridge.missing
    v_cam.val = @bridge.missing
    v_ctrl.val = @bridge.missing
    v_world.val = @bridge.missing
    v_extent.val = @bridge.value(150)
    v_frame.val = @bridge.value(false)
    v_source_names.val = @bridge.object([
      ("xingkeHandover", @bridge.value("二期 1 号厂房 · 交付实景")),
      ("xingkeOpening", @bridge.value("园区投运 · 楼栋规模")),
      ("xingkePhase1", @bridge.value("一期 · 用地四至")),
      ("xingkePhase2", @bridge.value("二期 · 用地四至")),
      ("visionPlan", @bridge.value("A21 · 验收总平")),
      ("siteImagery", @bridge.value("Esri · 参考影像")),
      ("z29Layout", @bridge.value("0029 · 总平图")),
      ("z55Layout", @bridge.value("0055 · 总平图")),
      ("southLayout", @bridge.value("0002、0003 · 联合总平图")),
      ("stars", @bridge.value("集团 · 星寰项目进展")),
      ("hyPlan", @bridge.value("寰宇未来 · 总平图")),
      ("gy77", @bridge.value("0077 宗 · 总平图")),
      ("gy78", @bridge.value("0078 宗 · 总平图")),
      ("xyPlan", @bridge.value("星耀未来 · 总平图")),
      ("hyDecision", @bridge.value("北京市 · 交通影响意见")),
      ("gyDecision", @bridge.value("北京市 · 规划许可")),
      ("xyDecision", @bridge.value("北京市 · 规划文件")),
      (
        "southPlan",
        @bridge.value("北京市 · 供地审核附图（第 10 页）"),
      ),
      ("southDecision", @bridge.value("北京市 · 工程公告")),
      ("west2", @bridge.value("北京市 · 项目与配套")),
      ("west55", @bridge.value("北京市 · 方案设计")),
      ("property", @bridge.value("集团 · 产城空间")),
      ("municipal", @bridge.value("北京市 · 未来科学城")),
      ("housing", @bridge.value("集团合作住宅")),
      ("group", @bridge.value("集团产业项目")),
      ("starplan", @bridge.value("星科 · 公开总平图")),
      ("robotref", @bridge.value("机器人园 · 公开鸟瞰图")),
      ("biosites", @bridge.value("北京市 · 入驻楼号")),
      ("relocation", @bridge.value("安置房项目资料")),
      ("beisi", @bridge.value("北四村规划许可")),
      ("innovation", @bridge.value("安置房核准批复")),
      ("newbuild", @bridge.value("规划设计公告")),
      ("cloud", @bridge.value("云谷楼宇资料")),
      ("delivery", @bridge.value("慧园交付资料")),
    ])
    let v_material : @bridge.V = @bridge.checked_construct(
      @bridge.global("Map"),
      [],
    )
    v_mat.val = @bridge.value((v_c : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_material, "has", [v_c]))),
        ) {
        @bridge.call(v_material, "set", [
          v_c,
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "T"), "MeshStandardMaterial"),
            [
              @bridge.object([
                ("color", v_c),
                ("roughness", @bridge.value(0.83)),
                ("metalness", @bridge.value(0.04)),
              ]),
            ],
          ),
        ])
        |> ignore
      }
      return @bridge.call(v_material, "get", [v_c])
    })
    @bridge.checked_call(@bridge.global("Object"), "assign", [
      v_source_names.val,
      @bridge.object([
        ("yiDrawings", @bridge.value("开发商 · 楼号位置与层数")),
        ("yiArchitect", @bridge.value("设计方 · 逸园立面实景")),
        ("xingkeHandover", @bridge.value("二期 1 号厂房 · 竣工实景")),
        ("huiSale", @bridge.value("慧园 · 住宅层数")),
        ("yanSale", @bridge.value("砚园 · 配售公告")),
        ("blueArchitect", @bridge.value("设计方 · 1 号楼四向立面")),
        ("crArchitect", @bridge.value("设计方 · 楼群与幕墙")),
      ]),
    ])
    |> ignore
    v_shrink.val = @bridge.value((v_ring : @bridge.V, v_k : @bridge.V) => {
      let v_c : @bridge.V = @bridge.call(v_ring, "reduce", [
        @bridge.value((v_a : @bridge.V, v_p : @bridge.V) => {
          @bridge.list([
            @bridge.add(
              @bridge.get(v_a, @bridge.text(@bridge.value(0))),
              @bridge.value(
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(0)))) /
                @bridge.number(@bridge.get(v_ring, "length")),
              ),
            ),
            @bridge.add(
              @bridge.get(v_a, @bridge.text(@bridge.value(1))),
              @bridge.value(
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))) /
                @bridge.number(@bridge.get(v_ring, "length")),
              ),
            ),
          ])
        }),
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
      ])
      return @bridge.call(v_ring, "map", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.list([
            @bridge.add(
              @bridge.get(v_c, @bridge.text(@bridge.value(0))),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_c, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                ) *
                @bridge.number(v_k),
              ),
            ),
            @bridge.add(
              @bridge.get(v_c, @bridge.text(@bridge.value(1))),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_c, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ) *
                @bridge.number(v_k),
              ),
            ),
          ])
        }),
      ])
    })
    v_skin_materials.val = @bridge.object([
      (
        "relief",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "T"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value(16777215)),
              ("roughness", @bridge.value(0.81)),
            ]),
          ],
        ),
      ),
      (
        "glass",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "T"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value(16777215)),
              ("roughness", @bridge.value(0.31)),
              ("metalness", @bridge.value(0.16)),
              ("side", @bridge.get(@bridge.get(bindings, "T"), "DoubleSide")),
            ]),
          ],
        ),
      ),
      (
        "lit",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "T"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value(16777215)),
              ("roughness", @bridge.value(0.34)),
              ("metalness", @bridge.value(0.12)),
              ("side", @bridge.get(@bridge.get(bindings, "T"), "DoubleSide")),
              ("emissive", @bridge.value(16760182)),
              ("emissiveIntensity", @bridge.value(0)),
            ]),
          ],
        ),
      ),
    ])
    @bridge.put(
      @bridge.checked_invoke(v__dollar.val, [@bridge.value("dusk")]),
      "onclick",
      @bridge.value(() => {
        ({
          v_night.val = @bridge.value(!@bridge.truth(v_night.val))
          v_night.val
        })
        |> ignore
        @bridge.invoke(v_lighting.val, []) |> ignore
        @bridge.invoke(v_scene_actions.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.checked_invoke(v__dollar.val, [@bridge.value("motion")]),
      "onclick",
      @bridge.value(() => {
        ({
          v_paused.val = @bridge.value(!@bridge.truth(v_paused.val))
          v_paused.val
        })
        |> ignore
        @bridge.method_if(v_clock.val, "pause", [v_paused.val]) |> ignore
        @bridge.invoke(v_scene_actions.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.checked_invoke(v_scene_actions.val, []) |> ignore
    @bridge.put(
      v_options.val,
      "onchange",
      @bridge.value(() => {
        @bridge.invoke(v_jump.val, [@bridge.get(v_options.val, "value")])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.checked_invoke(v__dollar.val, [@bridge.value("orbit")]),
      "onclick",
      @bridge.value(() => @bridge.invoke(v_reset.val, [])),
    )
    |> ignore
    @bridge.put(
      @bridge.checked_invoke(v__dollar.val, [@bridge.value("plan")]),
      "onclick",
      @bridge.value(() => @bridge.invoke(v_reset.val, [@bridge.value(true)])),
    )
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onkeydown",
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_ctrl.val))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Home")),
            ),
          ) {
          @bridge.call(v_e, "preventDefault", []) |> ignore
          @bridge.invoke(v_reset.val, []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.call(@bridge.get(v_e, "key"), "startsWith", [
              @bridge.value("Arrow"),
            ]),
          ) {
          @bridge.call(v_e, "preventDefault", []) |> ignore
          let v_off : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_cam.val, "position"), "clone", []),
            "sub",
            [@bridge.get(v_ctrl.val, "target")],
          )
          let v_s : @bridge.V = @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "T"), "Spherical"),
              [],
            ),
            "setFromVector3",
            [v_off],
          )
          @bridge.put(
            v_s,
            "theta",
            @bridge.add(
              @bridge.get(v_s, "theta"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("ArrowLeft"),
                    ),
                  ),
                ) {
                @bridge.value(-@bridge.number(@bridge.value(0.12)))
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("ArrowRight"),
                    ),
                  ),
                ) {
                @bridge.value(0.12)
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
          @bridge.put(
            v_s,
            "phi",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.003),
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(0.48)),
                ),
                @bridge.add(
                  @bridge.get(v_s, "phi"),
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_e, "key"),
                          @bridge.value("ArrowUp"),
                        ),
                      ),
                    ) {
                    @bridge.value(-@bridge.number(@bridge.value(0.1)))
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_e, "key"),
                          @bridge.value("ArrowDown"),
                        ),
                      ),
                    ) {
                    @bridge.value(0.1)
                  } else {
                    @bridge.value(0)
                  },
                ),
              ]),
            ]),
          )
          |> ignore
          @bridge.call(
            @bridge.call(@bridge.get(v_cam.val, "position"), "copy", [
              @bridge.get(v_ctrl.val, "target"),
            ]),
            "add",
            [@bridge.call(v_off, "setFromSpherical", [v_s])],
          )
          |> ignore
          @bridge.call(v_ctrl.val, "update", []) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    match
      @bridge.attempt_async(() => {
        ({
          let targets_16341 = @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "all", [
              @bridge.checked_call(
                @bridge.list([
                  @bridge.value("district-studies.json"),
                  @bridge.value("district-streets.json"),
                ]),
                "map",
                [
                  @bridge.value((v_f : @bridge.V) => {
                    @bridge.promise(() => {
                      let v_r : @bridge.V = @bridge.resolve(
                        @bridge.checked_invoke(@bridge.global("fetch"), [
                          @bridge.checked_construct(@bridge.global("URL"), [
                            v_f,
                            @bridge.get(@bridge.get(bindings, "meta"), "url"),
                          ]),
                        ]),
                      )
                      if @bridge.truth(
                          @bridge.value(!@bridge.truth(@bridge.get(v_r, "ok"))),
                        ) {
                        return @bridge.invalid(
                          @bridge.checked_invoke(@bridge.global("Error"), [v_f]),
                        )
                      }
                      return @bridge.checked_call(v_r, "json", [])
                    })
                  }),
                ],
              ),
            ]),
          )
          ({
            v_db.val = @bridge.get(targets_16341, "0")
            v_db.val
          })
          |> ignore
          ({
            v_streets.val = @bridge.get(targets_16341, "1")
            v_streets.val
          })
          |> ignore
          targets_16341
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_db.val, "encoding"),
                @bridge.value("xy-i16le-decimetre-v1"),
              ),
            ),
          ) {
          return Some(
            @bridge.invalid(
              @bridge.checked_invoke(@bridge.global("Error"), [
                @bridge.value("Unsupported district geometry"),
              ]),
            ),
          )
        }
        for item_16617 in @bridge.entries(@bridge.get(v_db.val, "blocks")) {
          let v_b : @bridge.V = item_16617
          @bridge.put(
            v_b,
            "ring",
            @bridge.checked_invoke(@bridge.get(bindings, "decodeStudyRing"), [
              @bridge.get(v_b, "ring"),
            ]),
          )
          |> ignore
          for item_16674 in @bridge.entries(@bridge.get(v_b, "units")) {
            let v_u : @bridge.V = item_16674
            @bridge.put(
              v_u,
              @bridge.text(@bridge.value(2)),
              @bridge.checked_invoke(@bridge.get(bindings, "decodeStudyRing"), [
                @bridge.get(v_u, @bridge.text(@bridge.value(2))),
              ]),
            )
            |> ignore
          }
        }
        for
          item_16726 in @bridge.entries(
            @bridge.list([
              @bridge.value("住宅"),
              @bridge.value("产业园"),
              @bridge.value("产业空间"),
            ]),
          ) {
          let v_type : @bridge.V = item_16726
          let v_g : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("optgroup")],
          )
          @bridge.put(v_g, "label", v_type) |> ignore
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_db.val, "catalog"), "projects"),
              "filter",
              [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(@bridge.equal(@bridge.get(v_p, "type"), v_type))
                }),
              ],
            ),
            "forEach",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.call(v_g, "append", [
                  @bridge.construct(@bridge.global("Option"), [
                    @bridge.get(v_p, "name"),
                    @bridge.get(v_p, "id"),
                  ]),
                ])
              }),
            ],
          )
          |> ignore
          @bridge.checked_call(v_options.val, "append", [v_g]) |> ignore
        }
        @bridge.checked_invoke(v_show.val, []) |> ignore
        @bridge.checked_invoke(@bridge.global("addEventListener"), [
          @bridge.value("hashchange"),
          v_show.val,
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_e : @bridge.V = failure
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("state")]),
          "textContent",
          @bridge.value("项目资料载入失败，请刷新重试。"),
        )
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "error", [v_e])
        |> ignore
      }
    }
    @bridge.object([])
  })
}
