///|
/// src/ui/landmark-studio/web/interior.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_task_lights : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_viewport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reduced : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zones : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_highlight : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sun : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hemi : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_raf : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_warm : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_aspect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_label_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_center : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_extent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_zone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_layers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_lighting : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
  v_invalidate.val = @bridge.value(() => {
    ({
      v_dirty.val = @bridge.value(18)
      v_dirty.val
    })
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_raf.val))) {
      ({
        v_raf.val = @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          v_render.val,
        ])
        v_raf.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_render.val = @bridge.value(() => {
    ({
      v_raf.val = @bridge.value(0)
      v_raf.val
    })
    |> ignore
    if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
      return @bridge.missing
    }
    @bridge.call(v_controls.val, "update", []) |> ignore
    @bridge.call(v_renderer.val, "render", [v_scene.val, v_camera.val])
    |> ignore
    let v_w : @bridge.V = @bridge.get(v_viewport.val, "clientWidth")
    let v_h : @bridge.V = @bridge.get(v_viewport.val, "clientHeight")
    for item_1108 in @bridge.entries(v_zones.val) {
      let v_zone : @bridge.V = item_1108
      let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_point : @bridge.V = @bridge.invoke(v_center.val, [v_zone])
      @bridge.put(v_point, "y", @bridge.value(0.3)) |> ignore
      @bridge.call(v_point, "project", [v_camera.val]) |> ignore
      let v_node : @bridge.V = @bridge.call(v_label_nodes.val, "get", [
        @bridge.get(v_zone, "id"),
      ])
      v_x.val = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_point, "x")) *
              @bridge.number(@bridge.value(0.5)),
            ),
            @bridge.value(0.5),
          ),
        ) *
        @bridge.number(v_w),
      )
      v_y.val = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.get(v_point, "y"))),
              ) *
              @bridge.number(@bridge.value(0.5)),
            ),
            @bridge.value(0.5),
          ),
        ) *
        @bridge.number(v_h),
      )
      @bridge.put(
        v_node,
        "hidden",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.invoke(v__dollar.val, [
                              @bridge.value("labels"),
                            ]),
                            "checked",
                          ),
                        ),
                      ),
                      () => {
                        @bridge.get(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("ceiling"),
                          ]),
                          "checked",
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_point, "z"),
                          @bridge.value(1),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_point, "z"),
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_x.val, @bridge.value(15), "<"),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_x.val,
                    @bridge.value(
                      @bridge.number(v_w) - @bridge.number(@bridge.value(15)),
                    ),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(@bridge.compare(v_y.val, @bridge.value(125), "<"))
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_y.val,
                @bridge.value(
                  @bridge.number(v_h) - @bridge.number(@bridge.value(75)),
                ),
                ">",
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_node, "style"),
        "left",
        @bridge.add(v_x.val, @bridge.value("px")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_node, "style"),
        "top",
        @bridge.add(v_y.val, @bridge.value("px")),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "camera",
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.get(v_camera.val, "position"), "toArray", []),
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
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "drawCalls",
      @bridge.get(
        @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
        "calls",
      ),
    )
    |> ignore
    @bridge.put(@bridge.get(v_viewport.val, "dataset"), "view", v_mode.val)
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              {
                v_dirty.val = @bridge.value(
                  @bridge.number(v_dirty.val) - @bridge.number(@bridge.value(1)),
                )
                v_dirty.val
              },
              @bridge.value(0),
              ">",
            ),
          ),
          () => @bridge.value(!@bridge.truth(v_raf.val)),
        ),
      ) {
      ({
        v_raf.val = @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          v_render.val,
        ])
        v_raf.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_resize.val = @bridge.value(() => {
    let v_w : @bridge.V = @bridge.get(v_viewport.val, "clientWidth")
    let v_h : @bridge.V = @bridge.get(v_viewport.val, "clientHeight")
    let v_aspect : @bridge.V = @bridge.value(
      @bridge.number(v_w) / @bridge.number(v_h),
    )
    @bridge.invoke(@bridge.get(bindings, "resizeScene"), [
      v_renderer.val,
      v_w,
      v_h,
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_camera.val, "isPerspectiveCamera")) {
      @bridge.put(v_camera.val, "aspect", v_aspect) |> ignore
      if @bridge.truth(v_last_aspect.val) {
        let v_f : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.45)) / @bridge.number(v_aspect),
              ),
            ]),
          ) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.45)) /
                @bridge.number(v_last_aspect.val),
              ),
            ]),
          ),
        )
        @bridge.call(
          @bridge.call(
            @bridge.call(@bridge.get(v_camera.val, "position"), "sub", [
              @bridge.get(v_controls.val, "target"),
            ]),
            "multiplyScalar",
            [v_f],
          ),
          "add",
          [@bridge.get(v_controls.val, "target")],
        )
        |> ignore
      }
    } else {
      let v_s : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(32)) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.5)) / @bridge.number(v_aspect),
            ),
          ]),
        ),
      )
      @bridge.put(
        v_camera.val,
        "left",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_s))) *
          @bridge.number(v_aspect),
        ),
      )
      |> ignore
      @bridge.put(
        v_camera.val,
        "right",
        @bridge.value(@bridge.number(v_s) * @bridge.number(v_aspect)),
      )
      |> ignore
      @bridge.put(v_camera.val, "top", v_s) |> ignore
      @bridge.put(v_camera.val, "bottom", @bridge.value(-@bridge.number(v_s)))
      |> ignore
    }
    ({
      v_last_aspect.val = v_aspect
      v_last_aspect.val
    })
    |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_bind.val = @bridge.value((v_target : @bridge.V) => {
    ({
      v_controls.val = @bridge.construct(
        @bridge.get(bindings, "OrbitControls"),
        [v_camera.val, @bridge.invoke(v__dollar.val, [@bridge.value("scene")])],
      )
      v_controls.val
    })
    |> ignore
    @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [v_target])
    |> ignore
    @bridge.put(
      v_controls.val,
      "enableDamping",
      @bridge.value(!@bridge.truth(@bridge.get(v_reduced.val, "matches"))),
    )
    |> ignore
    @bridge.put(v_controls.val, "dampingFactor", @bridge.value(0.16)) |> ignore
    @bridge.put(v_controls.val, "minDistance", @bridge.value(2)) |> ignore
    @bridge.put(v_controls.val, "maxDistance", @bridge.value(600)) |> ignore
    @bridge.put(v_controls.val, "minPolarAngle", @bridge.value(0.02)) |> ignore
    @bridge.put(
      v_controls.val,
      "maxPolarAngle",
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
        @bridge.number(@bridge.value(0.02)),
      ),
    )
    |> ignore
    @bridge.put(v_controls.val, "maxZoom", @bridge.value(10)) |> ignore
    @bridge.put(v_controls.val, "minZoom", @bridge.value(0.4)) |> ignore
    @bridge.call(v_controls.val, "addEventListener", [
      @bridge.value("change"),
      v_invalidate.val,
    ])
    |> ignore
    @bridge.missing
  })
  v_set_view.val = @bridge.value((v_name : @bridge.V, arg_1 : @bridge.V) => {
    let v_zone : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.null_value)
    ({
      v_mode.val = v_name
      v_mode.val
    })
    |> ignore
    @bridge.method_if(v_controls.val, "dispose", []) |> ignore
    let v_aspect : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_viewport.val, "clientWidth")) /
      @bridge.number(@bridge.get(v_viewport.val, "clientHeight")),
    )
    let v_fit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(1),
      @bridge.value(
        @bridge.number(@bridge.value(1.45)) / @bridge.number(v_aspect),
      ),
    ])
    ({
      v_camera.val = if @bridge.truth(
          @bridge.value(@bridge.equal(v_name, @bridge.value("plan"))),
        ) {
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "OrthographicCamera"),
          [
            @bridge.value(-@bridge.number(@bridge.value(65))),
            @bridge.value(65),
            @bridge.value(35),
            @bridge.value(-@bridge.number(@bridge.value(35))),
            @bridge.value(0.1),
            @bridge.value(1000),
          ],
        )
      } else {
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PerspectiveCamera"),
          [
            @bridge.value(40),
            v_aspect,
            @bridge.value(0.08),
            @bridge.value(1000),
          ],
        )
      }
      v_camera.val
    })
    |> ignore
    let v_target : @bridge.V = if @bridge.truth(v_zone) {
      @bridge.invoke(v_center.val, [v_zone])
    } else {
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
    }
    let mut v_offset : @bridge.V = @bridge.missing
    if @bridge.truth(v_zone) {
      let group_2935 : @bridge.V = @bridge.invoke(v_extent.val, [v_zone])
      let v_w : @bridge.V = @bridge.get(group_2935, "0")
      let v_d : @bridge.V = @bridge.get(group_2935, "1")
      let v_span : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        v_w,
        v_d,
        @bridge.value(7),
      ])
      ({
        v_offset = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.value(
                @bridge.number(v_span) * @bridge.number(@bridge.value(0.6)),
              ),
              @bridge.value(
                @bridge.number(v_span) * @bridge.number(@bridge.value(0.9)),
              ),
              @bridge.value(
                @bridge.number(v_span) * @bridge.number(@bridge.value(1.1)),
              ),
            ],
          ),
          "multiplyScalar",
          [v_fit],
        )
        v_offset
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_name, @bridge.value("plan"))),
      ) {
      ({
        v_offset = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [@bridge.value(0), @bridge.value(125), @bridge.value(0.01)],
        )
        v_offset
      })
      |> ignore
    } else {
      ({
        v_offset = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("reverse"))),
                ) {
                @bridge.value(-@bridge.number(@bridge.value(25)))
              } else {
                @bridge.value(25)
              },
              @bridge.value(76),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("reverse"))),
                ) {
                @bridge.value(-@bridge.number(@bridge.value(83)))
              } else {
                @bridge.value(83)
              },
            ],
          ),
          "multiplyScalar",
          [v_fit],
        )
        v_offset
      })
      |> ignore
    }
    @bridge.call(
      @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [v_target]),
      "add",
      [v_offset],
    )
    |> ignore
    @bridge.invoke(v_bind.val, [v_target]) |> ignore
    ({
      v_last_aspect.val = @bridge.value(0)
      v_last_aspect.val
    })
    |> ignore
    @bridge.invoke(v_resize.val, []) |> ignore
    @bridge.call(v_controls.val, "update", []) |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-view]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                  v_name,
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("status")]),
      "textContent",
      if @bridge.truth(v_zone) {
        @bridge.get(v_zone, "name")
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_select_zone.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_focus : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    ({
      v_selected.val = @bridge.call(v_zones.val, "find", [
        @bridge.value((v_z : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_z, "id"), v_id))
        }),
      ])
      v_selected.val
    })
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_selected.val))) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("room-info")]),
      "hidden",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(@bridge.get(v_viewport.val, "dataset"), "selected", v_id)
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("room-id")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_id, @bridge.value("atrium"))),
        ) {
        @bridge.value("VOID / 非办公楼面")
      } else {
        @bridge.value("SPACE / " + @bridge.text(v_id) + "")
      },
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("room-title")]),
      "textContent",
      @bridge.get(v_selected.val, "name"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("room-area")]),
      "textContent",
      @bridge.value(
        "图纸标注：" +
        @bridge.text(@bridge.get(v_selected.val, "area")) +
        "",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("evidence")]),
      "textContent",
      @bridge.get(v_selected.val, "evidence"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("proposal")]),
      "textContent",
      @bridge.get(v_selected.val, "proposal"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("focus-room")]),
      "disabled",
      @bridge.value(false),
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("#zones button"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "zone"),
                  v_id,
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(v_label_nodes.val, "forEach", [
      @bridge.value((v_node : @bridge.V, v_key : @bridge.V) => {
        @bridge.call(@bridge.get(v_node, "classList"), "toggle", [
          @bridge.value("selected"),
          @bridge.value(@bridge.equal(v_key, v_id)),
        ])
      }),
    ])
    |> ignore
    if @bridge.truth(v_highlight.val) {
      @bridge.call(v_scene.val, "remove", [v_highlight.val]) |> ignore
      @bridge.call(@bridge.get(v_highlight.val, "geometry"), "dispose", [])
      |> ignore
      @bridge.call(@bridge.get(v_highlight.val, "material"), "dispose", [])
      |> ignore
    }
    let group_4242 : @bridge.V = @bridge.invoke(v_extent.val, [v_selected.val])
    let v_w : @bridge.V = @bridge.get(group_4242, "0")
    let v_d : @bridge.V = @bridge.get(group_4242, "1")
    let v_c : @bridge.V = @bridge.invoke(v_center.val, [v_selected.val])
    let v_points : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_d))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
        @bridge.list([
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_d))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
        @bridge.list([
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
          @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_d))) /
            @bridge.number(@bridge.value(2)),
          ),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_4363 : @bridge.V = arg_0
          let v_x : @bridge.V = @bridge.get(group_4363, "0")
          let v_z : @bridge.V = @bridge.get(group_4363, "1")
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.add(v_x, @bridge.get(v_c, "x")),
              @bridge.value(0.08),
              @bridge.add(v_z, @bridge.get(v_c, "z")),
            ],
          )
        }),
      ],
    )
    ({
      v_highlight.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Line"),
        [
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "BufferGeometry"),
              [],
            ),
            "setFromPoints",
            [v_points],
          ),
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "LineBasicMaterial"),
            [
              @bridge.object([
                ("color", @bridge.value("#416f51")),
                ("depthTest", @bridge.value(false)),
              ]),
            ],
          ),
        ],
      )
      v_highlight.val
    })
    |> ignore
    @bridge.put(v_highlight.val, "renderOrder", @bridge.value(8)) |> ignore
    @bridge.call(v_scene.val, "add", [v_highlight.val]) |> ignore
    if @bridge.truth(v_focus) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("ceiling")]),
        "checked",
        @bridge.value(false),
      )
      |> ignore
      @bridge.invoke(v_set_layers.val, []) |> ignore
      @bridge.invoke(v_set_view.val, [@bridge.value("room"), v_selected.val])
      |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_set_layers.val = @bridge.value(() => {
    if @bridge.truth(v_renderer.val) {
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("ceiling")]),
          "checked",
        ),
      ) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
        "checked",
        @bridge.value(false),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(
        @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
          @bridge.value("walls"),
        ]),
        "scale",
      ),
      "y",
      if @bridge.truth(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
            "checked",
          ),
        ) {
        @bridge.value(0.36)
      } else {
        @bridge.value(1)
      },
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
        @bridge.value("furniture"),
      ]),
      "visible",
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("furniture")]),
        "checked",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
        @bridge.value("ceiling"),
      ]),
      "visible",
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("ceiling")]),
        "checked",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "cutaway",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
          "checked",
        ),
      ]),
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_set_lighting.val = @bridge.value(() => {
    if @bridge.truth(v_renderer.val) {
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.call(@bridge.get(v_scene.val, "background"), "set", [
      if @bridge.truth(v_warm.val) {
        @bridge.value("#ded5c3")
      } else {
        @bridge.value("#e1e7dc")
      },
    ])
    |> ignore
    @bridge.call(@bridge.get(v_sun.val, "color"), "set", [
      if @bridge.truth(v_warm.val) {
        @bridge.value("#ffd2a0")
      } else {
        @bridge.value("#ffefd4")
      },
    ])
    |> ignore
    @bridge.put(
      v_sun.val,
      "intensity",
      if @bridge.truth(v_warm.val) {
        @bridge.value(2.4)
      } else {
        @bridge.value(2.7)
      },
    )
    |> ignore
    @bridge.call(@bridge.get(v_sun.val, "position"), "set", [
      if @bridge.truth(v_warm.val) {
        @bridge.value(-@bridge.number(@bridge.value(25)))
      } else {
        @bridge.value(-@bridge.number(@bridge.value(42)))
      },
      if @bridge.truth(v_warm.val) {
        @bridge.value(32)
      } else {
        @bridge.value(68)
      },
      @bridge.value(30),
    ])
    |> ignore
    @bridge.put(
      v_hemi.val,
      "intensity",
      if @bridge.truth(v_warm.val) {
        @bridge.value(1.15)
      } else {
        @bridge.value(1.3)
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials.val, "lamp"),
      "emissiveIntensity",
      if @bridge.truth(v_warm.val) {
        @bridge.value(2)
      } else {
        @bridge.value(0.35)
      },
    )
    |> ignore
    @bridge.put(v_task_lights.val, "visible", v_warm.val) |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("light")]),
      "setAttribute",
      [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_warm.val]),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "light",
      if @bridge.truth(v_warm.val) {
        @bridge.value("warm")
      } else {
        @bridge.value("day")
      },
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_start.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./models.js"), []),
      )
      |> ignore
      let v_data : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "wenyuInteriorStudy",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_data, "study"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_data, "zones"))),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "Interior data missing — rebuild the MoonBit module.",
            ),
          ]),
        )
      }
      ({
        v_zones.val = @bridge.get(v_data, "zones")
        v_zones.val
      })
      |> ignore
      ({
        v_renderer.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "WebGLRenderer"),
          [
            @bridge.object([
              (
                "canvas",
                @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
              ),
              (
                "antialias",
                @bridge.value(
                  !@bridge.truth(@bridge.get(bindings, "compactGraphics")),
                ),
              ),
            ]),
          ],
        )
        v_renderer.val
      })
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
        @bridge.get(@bridge.get(bindings, "Rend"), "PCFSoftShadowMap"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "autoUpdate",
        @bridge.value(!@bridge.truth(@bridge.get(bindings, "compactGraphics"))),
      )
      |> ignore
      @bridge.put(
        v_renderer.val,
        "outputColorSpace",
        @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
      )
      |> ignore
      @bridge.put(
        v_renderer.val,
        "toneMapping",
        @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
      )
      |> ignore
      @bridge.put(v_renderer.val, "toneMappingExposure", @bridge.value(0.88))
      |> ignore
      ({
        v_scene.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
          [],
        )
        v_scene.val
      })
      |> ignore
      @bridge.put(
        v_scene.val,
        "background",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Color"),
          [@bridge.value("#e1e7dc")],
        ),
      )
      |> ignore
      ({
        v_materials.val = @bridge.checked_invoke(
          @bridge.get(bindings, "createMaterials"),
          [],
        )
        v_materials.val
      })
      |> ignore
      @bridge.put(v_scene.val, "studioLighting", @bridge.value(true)) |> ignore
      @bridge.put(v_scene.val, "environmentIntensity", @bridge.value(0.28))
      |> ignore
      ({
        v_hemi.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
          [
            @bridge.value("#e3eff5"),
            @bridge.value("#b2a791"),
            @bridge.value(1.3),
          ],
        )
        v_hemi.val
      })
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_hemi.val]) |> ignore
      ({
        v_sun.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
          [@bridge.value("#ffefd4"), @bridge.value(2.7)],
        )
        v_sun.val
      })
      |> ignore
      @bridge.put(v_sun.val, "castShadow", @bridge.value(true)) |> ignore
      @bridge.checked_call(
        @bridge.get(@bridge.get(v_sun.val, "shadow"), "mapSize"),
        "set",
        [
          @bridge.checked_invoke(@bridge.get(bindings, "shadowSize"), [
            @bridge.value(4096),
          ]),
          @bridge.checked_invoke(@bridge.get(bindings, "shadowSize"), [
            @bridge.value(4096),
          ]),
        ],
      )
      |> ignore
      @bridge.checked_call(@bridge.global("Object"), "assign", [
        @bridge.get(@bridge.get(v_sun.val, "shadow"), "camera"),
        @bridge.object([
          ("left", @bridge.value(-@bridge.number(@bridge.value(66)))),
          ("right", @bridge.value(66)),
          ("top", @bridge.value(60)),
          ("bottom", @bridge.value(-@bridge.number(@bridge.value(60)))),
          ("near", @bridge.value(1)),
          ("far", @bridge.value(170)),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "normalBias",
        @bridge.value(0.025),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "bias",
        @bridge.value(-@bridge.number(@bridge.value(0.00006))),
      )
      |> ignore
      @bridge.put(@bridge.get(v_sun.val, "shadow"), "radius", @bridge.value(3))
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_sun.val]) |> ignore
      let v_fill : @bridge.V = @bridge.checked_construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
        [@bridge.value("#d9e8f1"), @bridge.value(0.5)],
      )
      @bridge.checked_call(@bridge.get(v_fill, "position"), "set", [
        @bridge.value(50),
        @bridge.value(35),
        @bridge.value(-@bridge.number(@bridge.value(20))),
      ])
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_fill]) |> ignore
      let v_floor : @bridge.V = @bridge.checked_construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
        [
          @bridge.checked_construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
            [@bridge.value(1000), @bridge.value(1000)],
          ),
          @bridge.checked_construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
            [
              @bridge.object([
                ("color", @bridge.value("#d4dbcd")),
                ("roughness", @bridge.value(1)),
              ]),
            ],
          ),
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
        @bridge.value(-@bridge.number(@bridge.value(4.3))),
      )
      |> ignore
      @bridge.put(v_floor, "receiveShadow", @bridge.value(true)) |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_floor]) |> ignore
      ({
        v_model.val = @bridge.checked_invoke(
          @bridge.get(bindings, "buildStudy"),
          [@bridge.get(v_data, "study"), v_materials.val],
        )
        v_model.val
      })
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [
        @bridge.get(v_model.val, "root"),
      ])
      |> ignore
      ({
        v_task_lights.val = @bridge.checked_invoke(
          @bridge.get(bindings, "fixtureLights"),
          [@bridge.get(v_data, "study"), v_model.val],
        )
        v_task_lights.val
      })
      |> ignore
      @bridge.put(
        @bridge.get(v_viewport.val, "dataset"),
        "parts",
        @bridge.get(
          @bridge.get(@bridge.get(v_data, "study"), "parts"),
          "length",
        ),
      )
      |> ignore
      for item_7103 in @bridge.entries(v_zones.val) {
        let v_zone : @bridge.V = item_7103
        let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_button : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "zone",
          @bridge.get(v_zone, "id"),
        )
        |> ignore
        @bridge.checked_call(v_button, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.value("false"),
        ])
        |> ignore
        v_id.val = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("strong")],
        )
        let v_name : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("span")],
        )
        @bridge.put(
          v_id.val,
          "textContent",
          if @bridge.truth(
              @bridge.checked_call(@bridge.get(v_zone, "id"), "startsWith", [
                @bridge.value("core"),
              ]),
            ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_zone, "id"),
                    @bridge.value("core-west"),
                  ),
                ),
              ) {
              @bridge.value("西")
            } else {
              @bridge.value("东")
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_zone, "id"),
                  @bridge.value("atrium"),
                ),
              ),
            ) {
            @bridge.value("空")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_zone, "id"),
                  @bridge.value("social"),
                ),
              ),
            ) {
            @bridge.value("共享")
          } else {
            @bridge.get(v_zone, "id")
          },
        )
        |> ignore
        @bridge.put(v_name, "textContent", @bridge.get(v_zone, "name"))
        |> ignore
        @bridge.checked_call(v_button, "append", [v_id.val, v_name]) |> ignore
        @bridge.checked_call(v_button, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_select_zone.val, [@bridge.get(v_zone, "id")])
          }),
        ])
        |> ignore
        @bridge.checked_call(v_button, "addEventListener", [
          @bridge.value("dblclick"),
          @bridge.value(() => {
            @bridge.invoke(v_select_zone.val, [
              @bridge.get(v_zone, "id"),
              @bridge.value(true),
            ])
          }),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("zones")]),
          "append",
          [v_button],
        )
        |> ignore
        let v_label : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_label, "className", @bridge.value("room-label")) |> ignore
        @bridge.put(
          v_label,
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_zone, "id"),
                  @bridge.value("atrium"),
                ),
              ),
            ) {
            @bridge.value("中央挑空")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_zone, "id"),
                  @bridge.value("social"),
                ),
              ),
            ) {
            @bridge.value("水吧")
          } else if @bridge.truth(
              @bridge.checked_call(@bridge.get(v_zone, "id"), "startsWith", [
                @bridge.value("core"),
              ]),
            ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_zone, "id"),
                    @bridge.value("core-west"),
                  ),
                ),
              ) {
              @bridge.value("西侧核心")
            } else {
              @bridge.value("东侧核心")
            }
          } else {
            @bridge.get(v_zone, "id")
          },
        )
        |> ignore
        @bridge.put(v_label, "title", @bridge.get(v_zone, "name")) |> ignore
        @bridge.checked_call(v_label, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.add(
            @bridge.add(@bridge.get(v_zone, "id"), @bridge.value(" ")),
            @bridge.get(v_zone, "name"),
          ),
        ])
        |> ignore
        @bridge.checked_call(v_label, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_select_zone.val, [@bridge.get(v_zone, "id")])
          }),
        ])
        |> ignore
        @bridge.checked_call(v_label, "addEventListener", [
          @bridge.value("dblclick"),
          @bridge.value(() => {
            @bridge.invoke(v_select_zone.val, [
              @bridge.get(v_zone, "id"),
              @bridge.value(true),
            ])
          }),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("room-labels")]),
          "append",
          [v_label],
        )
        |> ignore
        @bridge.checked_call(v_label_nodes.val, "set", [
          @bridge.get(v_zone, "id"),
          v_label,
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_set_view.val, [@bridge.value("overview")])
      |> ignore
      @bridge.checked_invoke(v_set_layers.val, []) |> ignore
      @bridge.checked_invoke(v_set_lighting.val, []) |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-view]"),
        ]),
        "forEach",
        [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(v_b, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                @bridge.invoke(v_set_view.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("reset")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_view.val, [@bridge.value("overview")])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("focus-room")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.and_then(v_selected.val, () => {
              @bridge.invoke(v_select_zone.val, [
                @bridge.get(v_selected.val, "id"),
                @bridge.value(true),
              ])
            })
          }),
        ],
      )
      |> ignore
      for
        item_8469 in @bridge.entries(
          @bridge.list([
            @bridge.value("cutaway"),
            @bridge.value("furniture"),
            @bridge.value("labels"),
            @bridge.value("ceiling"),
          ]),
        ) {
        let v_id : @bridge.V = item_8469
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [v_id]),
          "addEventListener",
          [
            @bridge.value("change"),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_id, @bridge.value("cutaway"))),
                    () => {
                      @bridge.get(
                        @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
                        "checked",
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  @bridge.invoke(v__dollar.val, [@bridge.value("ceiling")]),
                  "checked",
                  @bridge.value(false),
                )
                |> ignore
              }
              @bridge.invoke(v_set_layers.val, []) |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
      }
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("light")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            ({
              v_warm.val = @bridge.value(!@bridge.truth(v_warm.val))
              v_warm.val
            })
            |> ignore
            @bridge.invoke(v_set_lighting.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      let mut v_start_point : @bridge.V = @bridge.missing
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("pointerdown"),
          @bridge.value((v_e : @bridge.V) => {
            ({
              v_start_point = @bridge.list([
                @bridge.get(v_e, "clientX"),
                @bridge.get(v_e, "clientY"),
              ])
              v_start_point
            })
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("pointerup"),
          @bridge.value((v_e : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_start_point)),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "hypot", [
                            @bridge.value(
                              @bridge.number(@bridge.get(v_e, "clientX")) -
                              @bridge.number(
                                @bridge.get(
                                  v_start_point,
                                  @bridge.text(@bridge.value(0)),
                                ),
                              ),
                            ),
                            @bridge.value(
                              @bridge.number(@bridge.get(v_e, "clientY")) -
                              @bridge.number(
                                @bridge.get(
                                  v_start_point,
                                  @bridge.text(@bridge.value(1)),
                                ),
                              ),
                            ),
                          ]),
                          @bridge.value(5),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_e, "button"),
                        @bridge.value(0),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_r : @bridge.V = @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("scene")]),
              "getBoundingClientRect",
              [],
            )
            let v_ray : @bridge.V = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Raycaster"),
              [],
            )
            @bridge.call(v_ray, "setFromCamera", [
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector2"),
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.get(v_e, "clientX")) -
                                @bridge.number(@bridge.get(v_r, "left")),
                              ),
                            ) /
                            @bridge.number(@bridge.get(v_r, "width")),
                          ),
                        ) *
                        @bridge.number(@bridge.value(2)),
                      ),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              -@bridge.number(
                                @bridge.value(
                                  @bridge.number(@bridge.get(v_e, "clientY")) -
                                  @bridge.number(@bridge.get(v_r, "top")),
                                ),
                              ),
                            ),
                          ) /
                          @bridge.number(@bridge.get(v_r, "height")),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(1),
                  ),
                ],
              ),
              v_camera.val,
            ])
            |> ignore
            let v_hits : @bridge.V = @bridge.call(v_ray, "intersectObjects", [
              @bridge.get(
                @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
                  @bridge.value("zones"),
                ]),
                "children",
              ),
              @bridge.value(true),
            ])
            let v_hit : @bridge.V = @bridge.call(v_hits, "find", [
              @bridge.value((v_h : @bridge.V) => {
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "object"), "userData"),
                    "entities",
                  ),
                  @bridge.text(@bridge.get(v_h, "instanceId")),
                )
              }),
            ])
            if @bridge.truth(v_hit) {
              @bridge.invoke(v_select_zone.val, [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_hit, "object"), "userData"),
                    "entities",
                  ),
                  @bridge.text(@bridge.get(v_hit, "instanceId")),
                ),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("keydown"),
          @bridge.value((v_e : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Home")),
                ),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.invoke(v_set_view.val, [@bridge.value("overview")])
              |> ignore
              return @bridge.missing
            }
            let v_directions : @bridge.V = @bridge.object([
              (
                "ArrowLeft",
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.12))),
                  @bridge.value(0),
                ]),
              ),
              (
                "ArrowRight",
                @bridge.list([@bridge.value(0.12), @bridge.value(0)]),
              ),
              (
                "ArrowUp",
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                ]),
              ),
              (
                "ArrowDown",
                @bridge.list([@bridge.value(0), @bridge.value(0.1)]),
              ),
            ])
            if @bridge.truth(
                @bridge.get(v_directions, @bridge.text(@bridge.get(v_e, "key"))),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              let v_s : @bridge.V = @bridge.call(
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "Spherical"),
                  [],
                ),
                "setFromVector3",
                [
                  @bridge.call(
                    @bridge.call(
                      @bridge.get(v_camera.val, "position"),
                      "clone",
                      [],
                    ),
                    "sub",
                    [@bridge.get(v_controls.val, "target")],
                  ),
                ],
              )
              @bridge.put(
                v_s,
                "theta",
                @bridge.add(
                  @bridge.get(v_s, "theta"),
                  @bridge.get(
                    @bridge.get(
                      v_directions,
                      @bridge.text(@bridge.get(v_e, "key")),
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                v_s,
                "phi",
                @bridge.call(
                  @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                  "clamp",
                  [
                    @bridge.add(
                      @bridge.get(v_s, "phi"),
                      @bridge.get(
                        @bridge.get(
                          v_directions,
                          @bridge.text(@bridge.get(v_e, "key")),
                        ),
                        @bridge.text(@bridge.value(1)),
                      ),
                    ),
                    @bridge.value(0.02),
                    @bridge.value(
                      @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
                      @bridge.number(@bridge.value(0.02)),
                    ),
                  ],
                ),
              )
              |> ignore
              @bridge.call(
                @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
                  @bridge.get(v_controls.val, "target"),
                ]),
                "add",
                [
                  @bridge.call(
                    @bridge.construct(
                      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                      [],
                    ),
                    "setFromSpherical",
                    [v_s],
                  ),
                ],
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("+"),
                    @bridge.value("="),
                    @bridge.value("-"),
                  ]),
                  "includes",
                  [@bridge.get(v_e, "key")],
                ),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              let v_f : @bridge.V = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("-")),
                  ),
                ) {
                @bridge.value(1.15)
              } else {
                @bridge.value(0.87)
              }
              if @bridge.truth(
                  @bridge.get(v_camera.val, "isOrthographicCamera"),
                ) {
                @bridge.put(
                  v_camera.val,
                  "zoom",
                  @bridge.call(
                    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                    "clamp",
                    [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_camera.val, "zoom")) /
                        @bridge.number(v_f),
                      ),
                      @bridge.value(0.4),
                      @bridge.value(10),
                    ],
                  ),
                )
                |> ignore
                @bridge.call(v_camera.val, "updateProjectionMatrix", [])
                |> ignore
              } else {
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.get(v_camera.val, "position"), "sub", [
                      @bridge.get(v_controls.val, "target"),
                    ]),
                    "multiplyScalar",
                    [v_f],
                  ),
                  "add",
                  [@bridge.get(v_controls.val, "target")],
                )
                |> ignore
              }
            }
            @bridge.call(v_controls.val, "update", []) |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_construct(@bridge.global("ResizeObserver"), [
          v_resize.val,
        ]),
        "observe",
        [v_viewport.val],
      )
      |> ignore
      @bridge.checked_call(@bridge.global("document"), "addEventListener", [
        @bridge.value("visibilitychange"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              ),
            ) {
            @bridge.invoke(v_invalidate.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(v_reduced.val, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.put(
            v_controls.val,
            "enableDamping",
            @bridge.value(!@bridge.truth(@bridge.get(v_reduced.val, "matches"))),
          )
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("webglcontextlost"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_e, "preventDefault", []) |> ignore
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
              "textContent",
              @bridge.value("图形上下文丢失，请刷新页面。"),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("loading")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.checked_invoke(v_invalidate.val, []) |> ignore
      @bridge.missing
    })
  })
  v_task_lights.val = @bridge.missing
  @bridge.invoke(@bridge.get(bindings, "initViewerUI"), []) |> ignore
  v__dollar.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  v_viewport.val = @bridge.invoke(v__dollar.val, [@bridge.value("viewport")])
  v_reduced.val = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(prefers-reduced-motion: reduce)"),
  ])
  v_renderer.val = @bridge.missing
  v_scene.val = @bridge.missing
  v_camera.val = @bridge.missing
  v_controls.val = @bridge.missing
  v_model.val = @bridge.missing
  v_materials.val = @bridge.missing
  v_zones.val = @bridge.missing
  v_selected.val = @bridge.null_value
  v_highlight.val = @bridge.missing
  v_sun.val = @bridge.missing
  v_hemi.val = @bridge.missing
  v_raf.val = @bridge.value(0)
  v_dirty.val = @bridge.value(0)
  v_warm.val = @bridge.value(false)
  v_mode.val = @bridge.value("overview")
  v_last_aspect.val = @bridge.value(0)
  v_label_nodes.val = @bridge.construct(@bridge.global("Map"), [])
  v_center.val = @bridge.value((v_z : @bridge.V) => {
    @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(v_z, "bounds"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.get(
                      @bridge.get(v_z, "bounds"),
                      @bridge.text(@bridge.value(2)),
                    ),
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(840)),
          ),
        ) *
        @bridge.number(@bridge.value(0.06)),
      ),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(v_z, "bounds"),
                      @bridge.text(@bridge.value(1)),
                    ),
                    @bridge.get(
                      @bridge.get(v_z, "bounds"),
                      @bridge.text(@bridge.value(3)),
                    ),
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(710)),
          ),
        ) *
        @bridge.number(@bridge.value(0.06)),
      ),
    ])
  })
  v_extent.val = @bridge.value((v_z : @bridge.V) => {
    @bridge.list([
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(v_z, "bounds"),
                @bridge.text(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.get(v_z, "bounds"),
                @bridge.text(@bridge.value(0)),
              ),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.06)),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(v_z, "bounds"),
                @bridge.text(@bridge.value(3)),
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.get(v_z, "bounds"),
                @bridge.text(@bridge.value(1)),
              ),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.06)),
      ),
    ])
  })
  @bridge.call(@bridge.invoke(v_start.val, []), "catch", [
    @bridge.value((v_error : @bridge.V) => {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
        "hidden",
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
        "textContent",
        @bridge.add(
          @bridge.value("无法加载室内模型："),
          @bridge.get(v_error, "message"),
        ),
      )
      |> ignore
      @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
