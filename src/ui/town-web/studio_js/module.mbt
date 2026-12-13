///|
/// src/ui/landmark-studio/web/studio.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_life : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_life_clock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reduced_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sun : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hemi : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clay_material : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ground : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_light_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_raf : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame_count : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_aspect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_view_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_lighting : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_clay : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_choose_study : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_references : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fail.val = @bridge.value((v_error : @bridge.V) => {
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "hidden",
      @bridge.value(false),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "replaceChildren",
      [],
    )
    |> ignore
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(
      v_title,
      "textContent",
      @bridge.value("模型未能加载，请刷新重试。"),
    )
    |> ignore
    let v_detail : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("details")],
    )
    let v_summary : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("summary")],
    )
    let v_copy : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.put(v_summary, "textContent", @bridge.value("技术详情"))
    |> ignore
    @bridge.put(
      v_copy,
      "textContent",
      @bridge.alternative(@bridge.get(v_error, "message"), () => {
        @bridge.invoke(@bridge.global("String"), [v_error])
      }),
    )
    |> ignore
    @bridge.call(v_detail, "append", [v_summary, v_copy]) |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "append",
      [v_title, v_detail],
    )
    |> ignore
    @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
    @bridge.missing
  })
  v_invalidate.val = @bridge.value(() => {
    ({
      v_dirty.val = @bridge.value(30)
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
  v_render.val = @bridge.value((v_time : @bridge.V) => {
    ({
      v_raf.val = @bridge.value(0)
      v_raf.val
    })
    |> ignore
    if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
      return @bridge.missing
    }
    let v_delta : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_time) - @bridge.number(v_last_frame.val),
          ),
        ) /
        @bridge.number(@bridge.value(1000)),
      ),
      @bridge.value(0.05),
    ])
    ({
      v_last_frame.val = v_time
      v_last_frame.val
    })
    |> ignore
    @bridge.call(v_controls.val, "update", [
      @bridge.alternative(v_delta, () => @bridge.value(0.016)),
    ])
    |> ignore
    @bridge.call(v_renderer.val, "render", [v_scene.val, v_camera.val])
    |> ignore
    ({
      let prior = v_frame_count.val
      ({
        v_frame_count.val = @bridge.add(v_frame_count.val, @bridge.value(1))
        v_frame_count.val
      })
      |> ignore
      prior
    })
    |> ignore
    let v_direction : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(v_camera.val, "position"), "clone", []),
      "sub",
      [@bridge.get(v_controls.val, "target")],
    )
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("north-arrow")]),
        "style",
      ),
      "transform",
      @bridge.value(
        "rotate(" +
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    -@bridge.number(
                      @bridge.call(@bridge.global("Math"), "atan2", [
                        @bridge.get(v_direction, "x"),
                        @bridge.get(v_direction, "z"),
                      ]),
                    ),
                  ),
                ) *
                @bridge.number(@bridge.value(180)),
              ),
            ) /
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) +
        "deg)",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
      "frames",
      @bridge.invoke(@bridge.global("String"), [v_frame_count.val]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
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
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
      "drawCalls",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(
          @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
          "calls",
        ),
      ]),
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                {
                  v_dirty.val = @bridge.value(
                    @bridge.number(v_dirty.val) -
                    @bridge.number(@bridge.value(1)),
                  )
                  v_dirty.val
                },
                @bridge.value(0),
                ">",
              ),
            ),
            () => @bridge.get(v_controls.val, "autoRotate"),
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
    let v_w : @bridge.V = @bridge.get(
      @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
      "clientWidth",
    )
    let v_h : @bridge.V = @bridge.get(
      @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
      "clientHeight",
    )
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
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(v_last_aspect.val, @bridge.value(0), ">"),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(v_last_aspect.val) -
                      @bridge.number(v_aspect),
                    ),
                  ]),
                  @bridge.value(0.001),
                  ">",
                ),
              )
            },
          ),
        ) {
        let v_factor : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.3)) / @bridge.number(v_aspect),
              ),
            ]),
          ) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.3)) /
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
            [v_factor],
          ),
          "add",
          [@bridge.get(v_controls.val, "target")],
        )
        |> ignore
      }
      @bridge.put(v_camera.val, "aspect", v_aspect) |> ignore
    } else {
      let v_s : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.alternative(@bridge.get(v_current.val, "span"), () => {
                @bridge.value(310)
              }),
            ) *
            @bridge.number(@bridge.value(0.65)),
          ),
        ) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.3)) / @bridge.number(v_aspect),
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
  v_bind_controls.val = @bridge.value((v_target : @bridge.V) => {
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
      @bridge.value(
        !@bridge.truth(@bridge.get(v_reduced_motion.val, "matches")),
      ),
    )
    |> ignore
    @bridge.put(v_controls.val, "dampingFactor", @bridge.value(0.12)) |> ignore
    @bridge.put(v_controls.val, "minDistance", @bridge.value(8)) |> ignore
    @bridge.put(v_controls.val, "maxDistance", @bridge.value(1500)) |> ignore
    @bridge.put(v_controls.val, "minPolarAngle", @bridge.value(0.015)) |> ignore
    @bridge.put(
      v_controls.val,
      "maxPolarAngle",
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
        @bridge.number(@bridge.value(0.015)),
      ),
    )
    |> ignore
    @bridge.put(v_controls.val, "maxZoom", @bridge.value(12)) |> ignore
    @bridge.put(v_controls.val, "minZoom", @bridge.value(0.2)) |> ignore
    @bridge.put(v_controls.val, "autoRotateSpeed", @bridge.value(0.45))
    |> ignore
    @bridge.put(
      v_controls.val,
      "autoRotate",
      @bridge.and_then(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("rotate")]),
          "checked",
        ),
        () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(v_reduced_motion.val, "matches")),
          )
        },
      ),
    )
    |> ignore
    @bridge.call(v_controls.val, "addEventListener", [
      @bridge.value("change"),
      v_invalidate.val,
    ])
    |> ignore
    @bridge.call(v_controls.val, "addEventListener", [
      @bridge.value("start"),
      @bridge.value(() => {
        @bridge.invoke(v_select_view_control.val, [@bridge.value("")])
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_select_view_control.val = @bridge.value((v_name : @bridge.V) => {
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-view]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(@bridge.get(v_b, "classList"), "toggle", [
            @bridge.value("selected"),
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                v_name,
              ),
            ),
          ])
          |> ignore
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
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_view.val = @bridge.value((v_name : @bridge.V) => {
    let v_scale : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_current.val, "span")) /
      @bridge.number(@bridge.value(310)),
    )
    let v_target : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), []),
      "fromArray",
      [@bridge.get(v_current.val, "focus")],
    )
    @bridge.put(
      v_target,
      "y",
      @bridge.value(
        @bridge.number(@bridge.get(v_target, "y")) -
        @bridge.number(@bridge.value(18)),
      ),
    )
    |> ignore
    let mut v_offset : @bridge.V = @bridge.missing
    let v_aspect : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
          "clientWidth",
        ),
      ) /
      @bridge.number(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
          "clientHeight",
        ),
      ),
    )
    let v_fit : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_aspect, @bridge.value(1.3), "<")),
      ) {
      @bridge.value(
        @bridge.number(@bridge.value(1.3)) / @bridge.number(v_aspect),
      )
    } else {
      @bridge.value(1)
    }
    let checked_3618 = v_name
    if @bridge.equal(checked_3618, @bridge.value("detail")) {
      @bridge.call(v_target, "fromArray", [
        @bridge.get(v_current.val, "detail_focus"),
      ])
      |> ignore
      ({
        v_offset = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [],
          ),
          "fromArray",
          [@bridge.get(v_current.val, "detail_offset")],
        )
        v_offset
      })
      |> ignore
    } else if @bridge.equal(checked_3618, @bridge.value("top")) {
      ({
        v_offset = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [@bridge.value(0), @bridge.value(420), @bridge.value(0.01)],
        )
        v_offset
      })
      |> ignore
    } else if @bridge.equal(checked_3618, @bridge.value("front")) {
      ({
        v_offset = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [@bridge.value(0), @bridge.value(25), @bridge.value(440)],
        )
        v_offset
      })
      |> ignore
    } else if @bridge.equal(checked_3618, @bridge.value("side")) {
      ({
        v_offset = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [@bridge.value(440), @bridge.value(25), @bridge.value(0)],
        )
        v_offset
      })
      |> ignore
    } else if @bridge.equal(checked_3618, @bridge.value("reverse")) {
      ({
        v_offset = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            @bridge.value(-@bridge.number(@bridge.value(270))),
            @bridge.value(175),
            @bridge.value(-@bridge.number(@bridge.value(290))),
          ],
        )
        v_offset
      })
      |> ignore
    } else {
      ({
        v_offset = if @bridge.truth(
            @bridge.call(@bridge.get(v_current.val, "id"), "includes", [
              @bridge.value("bridge"),
            ]),
          ) {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(160), @bridge.value(150), @bridge.value(340)],
          )
        } else {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(265), @bridge.value(215), @bridge.value(295)],
          )
        }
        v_offset
      })
      |> ignore
    }
    @bridge.call(v_offset, "multiplyScalar", [
      @bridge.value(
        @bridge.number(v_scale) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [@bridge.value(1), v_fit]),
        ),
      ),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [v_target])
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [v_target]),
      "add",
      [v_offset],
    )
    |> ignore
    @bridge.put(v_camera.val, "zoom", @bridge.value(1)) |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.call(v_controls.val, "update", []) |> ignore
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_camera.val, "isOrthographicCamera"), () => {
          @bridge.value(@bridge.equal(v_name, @bridge.value("detail")))
        }),
      ) {
      @bridge.put(v_camera.val, "zoom", @bridge.value(3.2)) |> ignore
      @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    }
    @bridge.invoke(v_select_view_control.val, [v_name]) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_set_lighting.val = @bridge.value((v_mode : @bridge.V) => {
    @bridge.put(
      @bridge.get(v_renderer.val, "shadowMap"),
      "needsUpdate",
      @bridge.value(true),
    )
    |> ignore
    ({
      v_light_mode.val = v_mode
      v_light_mode.val
    })
    |> ignore
    @bridge.method_if(v_life.val, "night", [
      @bridge.value(!@bridge.equal(v_mode, @bridge.value("day"))),
    ])
    |> ignore
    let v_presets : @bridge.V = @bridge.object([
      (
        "day",
        @bridge.object([
          ("bg", @bridge.value("#dce6e0")),
          ("sun", @bridge.value("#fff1d7")),
          ("power", @bridge.value(2.2)),
          ("sky", @bridge.value("#d1e5f2")),
          ("ambient", @bridge.value(0.85)),
          (
            "pos",
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(100))),
              @bridge.value(220),
              @bridge.value(100),
            ]),
          ),
          ("exposure", @bridge.value(0.83)),
        ]),
      ),
      (
        "golden",
        @bridge.object([
          ("bg", @bridge.value("#e6d9c5")),
          ("sun", @bridge.value("#ffd09b")),
          ("power", @bridge.value(2.7)),
          ("sky", @bridge.value("#b6cdd8")),
          ("ambient", @bridge.value(0.65)),
          (
            "pos",
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(170))),
              @bridge.value(95),
              @bridge.value(90),
            ]),
          ),
          ("exposure", @bridge.value(0.87)),
        ]),
      ),
      (
        "blue",
        @bridge.object([
          ("bg", @bridge.value("#263e50")),
          ("sun", @bridge.value("#b5cee7")),
          ("power", @bridge.value(0.8)),
          ("sky", @bridge.value("#7c9abf")),
          ("ambient", @bridge.value(0.8)),
          (
            "pos",
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(90))),
              @bridge.value(150),
              @bridge.value(-@bridge.number(@bridge.value(100))),
            ]),
          ),
          ("exposure", @bridge.value(1)),
        ]),
      ),
    ])
    let v_l : @bridge.V = @bridge.get(v_presets, @bridge.text(v_mode))
    @bridge.put(
      v_scene.val,
      "background",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Color"), [
        @bridge.get(v_l, "bg"),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(@bridge.get(v_scene.val, "fog"), "color"), "set", [
      @bridge.get(v_l, "bg"),
    ])
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_ground.val, "material"), "color"),
      "set",
      [@bridge.get(v_l, "bg")],
    )
    |> ignore
    @bridge.call(@bridge.get(v_sun.val, "color"), "set", [
      @bridge.get(v_l, "sun"),
    ])
    |> ignore
    @bridge.put(v_sun.val, "intensity", @bridge.get(v_l, "power")) |> ignore
    @bridge.call(@bridge.get(v_sun.val, "position"), "fromArray", [
      @bridge.get(v_l, "pos"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_hemi.val, "color"), "set", [
      @bridge.get(v_l, "sky"),
    ])
    |> ignore
    @bridge.put(v_hemi.val, "intensity", @bridge.get(v_l, "ambient")) |> ignore
    @bridge.put(
      v_fill.val,
      "intensity",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("blue"))),
        ) {
        @bridge.value(0.2)
      } else {
        @bridge.value(0.3)
      },
    )
    |> ignore
    @bridge.put(
      v_renderer.val,
      "toneMappingExposure",
      @bridge.get(v_l, "exposure"),
    )
    |> ignore
    @bridge.put(
      v_scene.val,
      "environmentIntensity",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("blue"))),
        ) {
        @bridge.value(0.3)
      } else {
        @bridge.value(0.45)
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials.val, "lamp"),
      "emissiveIntensity",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("blue"))),
        ) {
        @bridge.value(4)
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("golden"))),
        ) {
        @bridge.value(1)
      } else {
        @bridge.value(0.1)
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials.val, "trimLight"),
      "emissiveIntensity",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("blue"))),
        ) {
        @bridge.value(2)
      } else {
        @bridge.value(0.1)
      },
    )
    |> ignore
    for
      item_5392 in @bridge.entries(
        @bridge.list([
          @bridge.value("glass"),
          @bridge.value("glassLight"),
          @bridge.value("glassAmber"),
        ]),
      ) {
      let v_k : @bridge.V = item_5392
      @bridge.call(
        @bridge.get(@bridge.get(v_materials.val, @bridge.text(v_k)), "emissive"),
        "set",
        [@bridge.value("#f5b75e")],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_materials.val, @bridge.text(v_k)),
        "emissiveIntensity",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("blue"))),
          ) {
          @bridge.value(0.1)
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
    }
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-light]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "light"),
                  v_mode,
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
      "lighting",
      v_mode,
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_set_clay.val = @bridge.value(() => {
    @bridge.call(@bridge.get(v_model.val, "landmark"), "traverse", [
      @bridge.value((v_o : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_o, "isMesh")) {
          @bridge.put(
            v_o,
            "material",
            if @bridge.truth(
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("clay")]),
                  "checked",
                ),
              ) {
              v_clay_material.val
            } else {
              @bridge.get(@bridge.get(v_o, "userData"), "originalMaterial")
            },
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_select.val = @bridge.value((v_id : @bridge.V) => {
    let v_next : @bridge.V = @bridge.alternative(
      @bridge.call(v_data.val, "find", [
        @bridge.value((v_d : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_d, "id"), v_id))
        }),
      ]),
      () => @bridge.get(v_data.val, @bridge.text(@bridge.value(0))),
    )
    if @bridge.truth(@bridge.value(@bridge.equal(v_next, v_current.val))) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "hidden",
      @bridge.value(false),
    )
    |> ignore
    @bridge.method_if(v_life_clock.val, "dispose", []) |> ignore
    if @bridge.truth(v_model.val) {
      @bridge.call(v_scene.val, "remove", [@bridge.get(v_model.val, "root")])
      |> ignore
      @bridge.call(v_model.val, "dispose", []) |> ignore
    }
    ({
      v_current.val = v_next
      v_current.val
    })
    |> ignore
    ({
      v_model.val = @bridge.invoke(@bridge.get(bindings, "buildStudy"), [
        @bridge.invoke(@bridge.get(bindings, "mobileStudy"), [v_current.val]),
        v_materials.val,
      ])
      v_model.val
    })
    |> ignore
    @bridge.call(v_scene.val, "add", [@bridge.get(v_model.val, "root")])
    |> ignore
    ({
      v_life.val = @bridge.invoke(@bridge.get(bindings, "streetLife"), [
        @bridge.invoke(@bridge.get(bindings, "modelRoads"), [v_current.val]),
      ])
      v_life.val
    })
    |> ignore
    @bridge.call(@bridge.get(v_model.val, "context"), "add", [
      @bridge.get(v_life.val, "root"),
    ])
    |> ignore
    @bridge.call(v_life.val, "night", [
      @bridge.value(!@bridge.equal(v_light_mode.val, @bridge.value("day"))),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_renderer.val, "shadowMap"),
      "needsUpdate",
      @bridge.value(true),
    )
    |> ignore
    ({
      v_life_clock.val = @bridge.invoke(@bridge.get(bindings, "runStreet"), [
        v_life.val,
        @bridge.invoke(v__dollar.val, [@bridge.value("scene")]),
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_raf.val))) {
            ({
              v_raf.val = @bridge.invoke(
                @bridge.global("requestAnimationFrame"),
                [v_render.val],
              )
              v_raf.val
            })
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(() => {
          @bridge.get(@bridge.get(v_model.val, "context"), "visible")
        }),
      ])
      v_life_clock.val
    })
    |> ignore
    @bridge.call(v_life_clock.val, "pause", [
      @bridge.value(
        !@bridge.truth(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("traffic")]),
            "checked",
          ),
        ),
      ),
    ])
    |> ignore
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
    if @bridge.truth(@bridge.get(v_model.val, "reflector")) {
      let v_reflect : @bridge.V = @bridge.get(
        @bridge.get(v_model.val, "reflector"),
        "onBeforeRender",
      )
      @bridge.put(
        @bridge.get(v_model.val, "reflector"),
        "onBeforeRender",
        @bridge.bind_method(context_6678 => {
          @bridge.variadic(
            @bridge.value((v_args : @bridge.V) => {
              let v_excluded : @bridge.V = @bridge.list([])
              @bridge.call(v_scene.val, "traverse", [
                @bridge.value((v_o : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.and_then(@bridge.get(v_o, "visible"), () => {
                        @bridge.alternative(
                          @bridge.value(@bridge.equal(v_o, v_ground.val)),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_o, "material"),
                                @bridge.get(v_materials.val, "earth"),
                              ),
                            )
                          },
                        )
                      }),
                    ) {
                    @bridge.call(v_excluded, "push", [v_o]) |> ignore
                    @bridge.put(v_o, "visible", @bridge.value(false)) |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              {
                let outcome = @bridge.attempt(() => {
                  @bridge.call(v_reflect, "apply", [context_6678, v_args])
                  |> ignore
                  None
                })
                @bridge.call(v_excluded, "forEach", [
                  @bridge.value((v_o : @bridge.V) => {
                    @bridge.put(v_o, "visible", @bridge.value(true))
                  }),
                ])
                |> ignore
                match outcome {
                  Ok(_) => ()
                  Err(cause) => @bridge.throw_error(cause) |> ignore
                }
              }
              @bridge.missing
            }),
          )
        }),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_model.val, "context"),
      "visible",
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("context")]),
        "checked",
      ),
    )
    |> ignore
    @bridge.invoke(v_set_clay.val, []) |> ignore
    for
      item_6994 in @bridge.entries(
        @bridge.list([
          @bridge.value("title"),
          @bridge.value("subtitle"),
          @bridge.value("description"),
          @bridge.value("note"),
        ]),
      ) {
      let v_key : @bridge.V = item_6994
      @bridge.put(
        @bridge.invoke(v__dollar.val, [v_key]),
        "textContent",
        @bridge.get(v_current.val, @bridge.text(v_key)),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("interior-link")]),
        "style",
      ),
      "display",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_current.val, "id"),
              @bridge.value("center"),
            ),
          ),
        ) {
        @bridge.value("flex")
      } else {
        @bridge.value("none")
      },
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("button[data-study]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "study"),
                  @bridge.get(v_current.val, "id"),
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
      "study",
      @bridge.get(v_current.val, "id"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
        "dataset",
      ),
      "parts",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(@bridge.get(v_current.val, "parts"), "length"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.global("document"),
      "title",
      @bridge.add(
        @bridge.get(v_current.val, "title"),
        @bridge.value(" · MoonTown"),
      ),
    )
    |> ignore
    @bridge.invoke(v_view.val, [@bridge.value("hero")]) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_choose_study.val = @bridge.value((v_id : @bridge.V) => {
    let v_hash : @bridge.V = @bridge.add(@bridge.value("#"), v_id)
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            v_hash,
            @bridge.get(@bridge.global("location"), "hash"),
          ),
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.global("parent"), @bridge.global("window")),
          ),
        ) {
        @bridge.call(@bridge.global("history"), "pushState", [
          @bridge.get(@bridge.global("history"), "state"),
          @bridge.value(""),
          v_hash,
        ])
        |> ignore
      } else {
        @bridge.call(@bridge.global("history"), "replaceState", [
          @bridge.get(@bridge.global("history"), "state"),
          @bridge.value(""),
          v_hash,
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_select.val, [v_id]) |> ignore
    @bridge.missing
  })
  v_show_references.val = @bridge.value(() => {
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("reference-title")]),
      "textContent",
      @bridge.add(
        @bridge.get(v_current.val, "title"),
        @bridge.value(" · 参考图"),
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("reference-grid")]),
      "replaceChildren",
      [],
    )
    |> ignore
    for
      item_7835 in @bridge.entries(
        @bridge.get(
          @bridge.get(bindings, "references"),
          @bridge.text(@bridge.get(v_current.val, "id")),
        ),
      ) {
      let group_7845 : @bridge.V = item_7835
      let v_title : @bridge.V = @bridge.get(group_7845, "0")
      let v_kind : @bridge.V = @bridge.get(group_7845, "1")
      let v_url : @bridge.V = @bridge.get(group_7845, "2")
      let v_source : @bridge.V = @bridge.get(group_7845, "3")
      let v_figure : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("figure")],
      )
      let v_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      let v_img : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("img")],
      )
      let v_caption : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("figcaption")],
      )
      let v_source_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(v_link, "href", v_url) |> ignore
      @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
      @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer")) |> ignore
      @bridge.put(v_img, "src", v_url) |> ignore
      @bridge.put(v_img, "alt", v_title) |> ignore
      @bridge.put(v_img, "loading", @bridge.value("lazy")) |> ignore
      @bridge.put(v_img, "referrerPolicy", @bridge.value("no-referrer"))
      |> ignore
      @bridge.call(v_link, "append", [v_img]) |> ignore
      @bridge.call(v_img, "addEventListener", [
        @bridge.value("error"),
        @bridge.value(() => {
          @bridge.put(
            v_img,
            "alt",
            @bridge.add(
              v_title,
              @bridge.value(" · 预览未加载，可打开原始来源"),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.put(v_caption, "textContent", v_title) |> ignore
      let v_tag : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_tag, "className", @bridge.value("source-kind")) |> ignore
      @bridge.put(v_tag, "textContent", v_kind) |> ignore
      @bridge.call(v_caption, "append", [v_tag]) |> ignore
      @bridge.put(v_source_link, "href", v_source) |> ignore
      @bridge.put(v_source_link, "target", @bridge.value("_blank")) |> ignore
      @bridge.put(v_source_link, "rel", @bridge.value("noopener noreferrer"))
      |> ignore
      @bridge.put(
        v_source_link,
        "textContent",
        @bridge.value("原始来源 ↗"),
      )
      |> ignore
      @bridge.call(v_caption, "append", [v_source_link]) |> ignore
      @bridge.call(v_figure, "append", [v_link, v_caption]) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("reference-grid")]),
        "append",
        [v_figure],
      )
      |> ignore
    }
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("reference-dialog")]),
      "showModal",
      [],
    )
    |> ignore
    @bridge.missing
  })
  v_start.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./models.js"), []),
      )
      |> ignore
      ({
        v_data.val = @bridge.get(
          @bridge.global("globalThis"),
          "wenyuLandmarkStudies",
        )
        v_data.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(@bridge.global("Array"), "isArray", [
                  v_data.val,
                ]),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_data.val, "length"),
                  @bridge.value(4),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "Model data is missing. Run the MoonBit studio build.",
            ),
          ]),
        )
      }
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
              ("alpha", @bridge.value(false)),
              ("powerPreference", @bridge.value("high-performance")),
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
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        v_renderer.val,
        "toneMapping",
        @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
      )
      |> ignore
      @bridge.put(
        v_renderer.val,
        "outputColorSpace",
        @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
      )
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
        "fog",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Fog"),
          [@bridge.value("#dce6e0"), @bridge.value(650), @bridge.value(1500)],
        ),
      )
      |> ignore
      ({
        v_camera.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PerspectiveCamera"),
          [
            @bridge.value(38),
            @bridge.value(1),
            @bridge.value(0.25),
            @bridge.value(2400),
          ],
        )
        v_camera.val
      })
      |> ignore
      ({
        v_materials.val = @bridge.checked_invoke(
          @bridge.get(bindings, "createMaterials"),
          [],
        )
        v_materials.val
      })
      |> ignore
      ({
        v_clay_material.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value("#d5d7cb")),
              ("roughness", @bridge.value(0.9)),
              ("side", @bridge.get(@bridge.get(bindings, "Rend"), "DoubleSide")),
            ]),
          ],
        )
        v_clay_material.val
      })
      |> ignore
      @bridge.put(v_scene.val, "studioLighting", @bridge.value(true)) |> ignore
      ({
        v_hemi.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
          [@bridge.value("#d1e5f2"), @bridge.value("#87906e"), @bridge.value(2)],
        )
        v_hemi.val
      })
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_hemi.val]) |> ignore
      ({
        v_sun.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
          [@bridge.value("#fff1d7"), @bridge.value(3)],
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
          ("left", @bridge.value(-@bridge.number(@bridge.value(250)))),
          ("right", @bridge.value(250)),
          ("top", @bridge.value(220)),
          ("bottom", @bridge.value(-@bridge.number(@bridge.value(220)))),
          ("near", @bridge.value(1)),
          ("far", @bridge.value(650)),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "bias",
        @bridge.value(-@bridge.number(@bridge.value(0.00015))),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sun.val, "shadow"),
        "normalBias",
        @bridge.value(0.35),
      )
      |> ignore
      @bridge.put(@bridge.get(v_sun.val, "shadow"), "radius", @bridge.value(3))
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_sun.val]) |> ignore
      ({
        v_fill.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
          [@bridge.value("#c4dfec"), @bridge.value(0.7)],
        )
        v_fill.val
      })
      |> ignore
      @bridge.checked_call(@bridge.get(v_fill.val, "position"), "set", [
        @bridge.value(80),
        @bridge.value(100),
        @bridge.value(-@bridge.number(@bridge.value(120))),
      ])
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_fill.val]) |> ignore
      ({
        v_ground.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
          [
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
              [@bridge.value(4000), @bridge.value(4000)],
            ),
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
              [
                @bridge.object([
                  ("color", @bridge.value("#dce6e0")),
                  ("roughness", @bridge.value(1)),
                ]),
              ],
            ),
          ],
        )
        v_ground.val
      })
      |> ignore
      @bridge.put(
        @bridge.get(v_ground.val, "rotation"),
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
        @bridge.get(v_ground.val, "position"),
        "y",
        @bridge.value(-@bridge.number(@bridge.value(9))),
      )
      |> ignore
      @bridge.put(v_ground.val, "receiveShadow", @bridge.value(true)) |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_ground.val]) |> ignore
      @bridge.checked_invoke(v_bind_controls.val, [
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [],
        ),
      ])
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("button[data-study]"),
        ]),
        "forEach",
        [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(v_b, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                @bridge.invoke(v_choose_study.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "study"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("studio-home")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_event, "ctrlKey"), () => {
                      @bridge.get(v_event, "metaKey")
                    }),
                    () => @bridge.get(v_event, "shiftKey"),
                  ),
                  () => @bridge.get(v_event, "altKey"),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_choose_study.val, [@bridge.value("center")])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-light]"),
        ]),
        "forEach",
        [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(v_b, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                @bridge.invoke(v_set_lighting.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "light"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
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
                @bridge.invoke(v_view.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("traffic")]),
        "addEventListener",
        [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.method_if(v_life_clock.val, "pause", [
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.invoke(v__dollar.val, [@bridge.value("traffic")]),
                    "checked",
                  ),
                ),
              ),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("context")]),
        "addEventListener",
        [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.put(
              @bridge.get(v_model.val, "context"),
              "visible",
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("context")]),
                "checked",
              ),
            )
            |> ignore
            @bridge.put(
              v_ground.val,
              "visible",
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("context")]),
                "checked",
              ),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_renderer.val, "shadowMap"),
              "needsUpdate",
              @bridge.value(true),
            )
            |> ignore
            @bridge.method_if(v_life_clock.val, "wake", []) |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("clay")]),
        "addEventListener",
        [@bridge.value("change"), v_set_clay.val],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("rotate")]),
        "addEventListener",
        [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.put(
              v_controls.val,
              "autoRotate",
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("rotate")]),
                "checked",
              ),
            )
            |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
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
            @bridge.invoke(v_view.val, [@bridge.value("hero")])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("projection")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
            ({
              v_projection.val = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_projection.val,
                      @bridge.value("perspective"),
                    ),
                  ),
                ) {
                @bridge.value("orthographic")
              } else {
                @bridge.value("perspective")
              }
              v_projection.val
            })
            |> ignore
            let v_pos : @bridge.V = @bridge.call(
              @bridge.get(v_camera.val, "position"),
              "clone",
              [],
            )
            v_target.val = @bridge.call(
              @bridge.get(v_controls.val, "target"),
              "clone",
              [],
            )
            @bridge.call(v_controls.val, "dispose", []) |> ignore
            ({
              v_camera.val = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_projection.val,
                      @bridge.value("perspective"),
                    ),
                  ),
                ) {
                @bridge.construct(
                  @bridge.get(
                    @bridge.get(bindings, "Rend"),
                    "PerspectiveCamera",
                  ),
                  [
                    @bridge.value(38),
                    @bridge.value(1),
                    @bridge.value(0.25),
                    @bridge.value(2400),
                  ],
                )
              } else {
                @bridge.construct(
                  @bridge.get(
                    @bridge.get(bindings, "Rend"),
                    "OrthographicCamera",
                  ),
                  [
                    @bridge.value(-@bridge.number(@bridge.value(250))),
                    @bridge.value(250),
                    @bridge.value(200),
                    @bridge.value(-@bridge.number(@bridge.value(200))),
                    @bridge.value(0.25),
                    @bridge.value(2400),
                  ],
                )
              }
              v_camera.val
            })
            |> ignore
            @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [v_pos])
            |> ignore
            @bridge.invoke(v_bind_controls.val, [v_target.val]) |> ignore
            @bridge.invoke(v_resize.val, []) |> ignore
            @bridge.call(v_controls.val, "update", []) |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("projection")]),
              "setAttribute",
              [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.value(
                    @bridge.equal(
                      v_projection.val,
                      @bridge.value("orthographic"),
                    ),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("viewport")]),
                "dataset",
              ),
              "projection",
              v_projection.val,
            )
            |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("references")]),
        "addEventListener",
        [@bridge.value("click"), v_show_references.val],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("close-references"),
        ]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("reference-dialog")]),
              "close",
              [],
            )
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("reference-dialog"),
        ]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value((v_e : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_e, "target"),
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("reference-dialog"),
                    ]),
                  ),
                ),
              ) {
              let v_r : @bridge.V = @bridge.call(
                @bridge.get(v_e, "target"),
                "getBoundingClientRect",
                [],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_e, "clientX"),
                            @bridge.get(v_r, "left"),
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_e, "clientX"),
                              @bridge.get(v_r, "right"),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_e, "clientY"),
                            @bridge.get(v_r, "top"),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_e, "clientY"),
                          @bridge.get(v_r, "bottom"),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.call(@bridge.get(v_e, "target"), "close", []) |> ignore
              }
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
              @bridge.invoke(v_view.val, [@bridge.value("hero")]) |> ignore
              return @bridge.missing
            }
            let v_arrows : @bridge.V = @bridge.object([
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
                @bridge.get(v_arrows, @bridge.text(@bridge.get(v_e, "key"))),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.invoke(v_select_view_control.val, [@bridge.value("")])
              |> ignore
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
                    @bridge.get(v_arrows, @bridge.text(@bridge.get(v_e, "key"))),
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
                          v_arrows,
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
              @bridge.call(v_controls.val, "update", []) |> ignore
              @bridge.invoke(v_invalidate.val, []) |> ignore
            }
            if @bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("+"),
                    @bridge.value("="),
                    @bridge.value("-"),
                    @bridge.value("_"),
                  ]),
                  "includes",
                  [@bridge.get(v_e, "key")],
                ),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.invoke(v_select_view_control.val, [@bridge.value("")])
              |> ignore
              let v_factor : @bridge.V = if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("+")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_e, "key"),
                          @bridge.value("="),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.value(0.85)
              } else {
                @bridge.value(1.18)
              }
              if @bridge.truth(@bridge.get(v_camera.val, "isPerspectiveCamera")) {
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.get(v_camera.val, "position"), "sub", [
                      @bridge.get(v_controls.val, "target"),
                    ]),
                    "multiplyScalar",
                    [v_factor],
                  ),
                  "add",
                  [@bridge.get(v_controls.val, "target")],
                )
                |> ignore
              } else {
                @bridge.put(
                  v_camera.val,
                  "zoom",
                  @bridge.call(
                    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                    "clamp",
                    [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_camera.val, "zoom")) /
                        @bridge.number(v_factor),
                      ),
                      @bridge.value(0.2),
                      @bridge.value(12),
                    ],
                  ),
                )
                |> ignore
                @bridge.call(v_camera.val, "updateProjectionMatrix", [])
                |> ignore
              }
              @bridge.call(v_controls.val, "update", []) |> ignore
              @bridge.invoke(v_invalidate.val, []) |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(v_reduced_motion.val, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.put(
            v_controls.val,
            "enableDamping",
            @bridge.value(
              !@bridge.truth(@bridge.get(v_reduced_motion.val, "matches")),
            ),
          )
          |> ignore
          if @bridge.truth(@bridge.get(v_reduced_motion.val, "matches")) {
            @bridge.put(v_controls.val, "autoRotate", @bridge.value(false))
            |> ignore
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("rotate")]),
              "checked",
              @bridge.value(false),
            )
            |> ignore
          }
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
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
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("webglcontextlost"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_e, "preventDefault", []) |> ignore
            @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_raf.val])
            |> ignore
            @bridge.invoke(v_fail.val, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("WebGL context lost"),
              ]),
            ])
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
          @bridge.value("webglcontextrestored"),
          @bridge.value(() => {
            @bridge.call(@bridge.global("location"), "reload", [])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_construct(@bridge.global("ResizeObserver"), [
          v_resize.val,
        ]),
        "observe",
        [@bridge.checked_invoke(v__dollar.val, [@bridge.value("viewport")])],
      )
      |> ignore
      let v_apply_location : @bridge.V = @bridge.value(() => {
        @bridge.invoke(v_select.val, [
          @bridge.call(
            @bridge.get(@bridge.global("location"), "hash"),
            "slice",
            [@bridge.value(1)],
          ),
        ])
      })
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("popstate"),
        v_apply_location,
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("hashchange"),
        v_apply_location,
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.global("location"), "hash")),
          ),
        ) {
        @bridge.checked_call(@bridge.global("history"), "replaceState", [
          @bridge.get(@bridge.global("history"), "state"),
          @bridge.value(""),
          @bridge.value("#center"),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_set_lighting.val, [@bridge.value("day")])
      |> ignore
      @bridge.checked_invoke(v_apply_location, []) |> ignore
      @bridge.checked_invoke(v_resize.val, []) |> ignore
      @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
        @bridge.global("globalThis"),
        @bridge.value("wenyuStudio"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              @bridge.object([
                ("study", @bridge.get(v_current.val, "id")),
                (
                  "parts",
                  @bridge.get(@bridge.get(v_current.val, "parts"), "length"),
                ),
                (
                  "drawCalls",
                  @bridge.get(
                    @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
                    "calls",
                  ),
                ),
                (
                  "triangles",
                  @bridge.get(
                    @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
                    "triangles",
                  ),
                ),
                (
                  "camera",
                  @bridge.call(
                    @bridge.get(v_camera.val, "position"),
                    "toArray",
                    [],
                  ),
                ),
                ("projection", v_projection.val),
                ("lightMode", v_light_mode.val),
                ("frames", v_frame_count.val),
              ])
            }),
          ),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_life.val = @bridge.missing
  v_life_clock.val = @bridge.missing
  @bridge.invoke(@bridge.get(bindings, "initViewerUI"), []) |> ignore
  v__dollar.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  v_reduced_motion.val = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(prefers-reduced-motion: reduce)"),
  ])
  v_renderer.val = @bridge.missing
  v_scene.val = @bridge.missing
  v_camera.val = @bridge.missing
  v_controls.val = @bridge.missing
  v_current.val = @bridge.missing
  v_data.val = @bridge.missing
  v_model.val = @bridge.missing
  v_sun.val = @bridge.missing
  v_fill.val = @bridge.missing
  v_hemi.val = @bridge.missing
  v_materials.val = @bridge.missing
  v_clay_material.val = @bridge.missing
  v_ground.val = @bridge.missing
  v_projection.val = @bridge.value("perspective")
  v_light_mode.val = @bridge.value("day")
  v_raf.val = @bridge.value(0)
  v_dirty.val = @bridge.value(0)
  v_last_frame.val = @bridge.value(0)
  v_frame_count.val = @bridge.value(0)
  v_last_aspect.val = @bridge.value(0)
  @bridge.call(@bridge.invoke(v_start.val, []), "catch", [v_fail.val]) |> ignore
  @bridge.object([])
}
