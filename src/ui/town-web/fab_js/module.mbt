///|
/// src/ui/landmark-studio/web/fab.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_lot_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_runs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reduced : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lot_pin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pressed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_touches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_point : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_movement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_view_euler : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ray : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mouse : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route_segment : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lerp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ease : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chapter_duration : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chapter_hold : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chapter_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_elapsed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_playing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_following : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focused : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_itinerary_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active_visit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_detail_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_facility_deck : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_facility_system : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_yaw : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pitch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pointer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_orbit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_transport_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_station_buttons : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lot_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tool_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disposed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_context_lost : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize_observer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_pressed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_update_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_facility : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pause : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_orientation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_look_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_walk : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_animate_fab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_update_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_station : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_choose_station : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pick : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_inspection_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_step : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_assembly : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_return_inspected_machine : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_inspected_machine : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_advance_inspection_visit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_close_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame_lot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_follow : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_lot_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
  v_set_pressed.val = @bridge.value((v_element : @bridge.V, v_value : @bridge.V) => {
    @bridge.call(v_element, "setAttribute", [
      @bridge.value("aria-pressed"),
      @bridge.invoke(@bridge.global("String"), [v_value]),
    ])
    |> ignore
    @bridge.missing
  })
  v_set_text.val = @bridge.value((v_element : @bridge.V, v_text : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_element, "textContent"), v_text),
        ),
      ) {
      @bridge.put(v_element, "textContent", v_text) |> ignore
    }
    @bridge.missing
  })
  v_invalidate.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_frame.val)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              )
            }),
            () => @bridge.value(!@bridge.truth(v_disposed.val)),
          ),
          () => @bridge.value(!@bridge.truth(v_context_lost.val)),
        ),
      ) {
      ({
        v_frame.val = @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          v_draw.val,
        ])
        v_frame.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_update_projection.val = @bridge.value(() => {
    @bridge.put(
      v_camera.val,
      "zoom",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility"))),
        ) {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.value(
            @bridge.number(@bridge.get(v_camera.val, "aspect")) /
            @bridge.number(@bridge.value(1.18)),
          ),
        ])
      } else {
        @bridge.value(1)
      },
    )
    |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.missing
  })
  v_reset.val = @bridge.value(() => {
    if @bridge.truth(v_inspection.val) {
      let v_fit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(@bridge.value(1.04)) /
          @bridge.number(@bridge.get(v_camera.val, "aspect")),
        ),
      ])
      let group_3120 : @bridge.V = v_inspection.val
      let v_index : @bridge.V = @bridge.get(group_3120, "index")
      let v_step : @bridge.V = @bridge.get(group_3120, "step")
      let v_machine : @bridge.V = @bridge.get(group_3120, "machine")
      let v_assembly : @bridge.V = @bridge.call(
        @bridge.get(v_machine, "assemblies"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_machine, "assemblyFocus"),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(v_assembly) {
        @bridge.call(@bridge.get(v_orbit.val, "target"), "fromArray", [
          @bridge.get(v_assembly, "aim"),
        ])
        |> ignore
        @bridge.call(v_point.val, "fromArray", [
          @bridge.get(v_assembly, "direction"),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_index, @bridge.value(2))),
        ) {
        let v_targets : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(1.66),
            @bridge.value(1.19),
            @bridge.value(-@bridge.number(@bridge.value(0.56))),
          ]),
          @bridge.list([
            @bridge.value(0.05),
            @bridge.value(1.93),
            @bridge.value(-@bridge.number(@bridge.value(0.69))),
          ]),
          @bridge.list([
            @bridge.value(0.04),
            @bridge.value(1.92),
            @bridge.value(-@bridge.number(@bridge.value(0.52))),
          ]),
        ])
        let v_offsets : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(0.52),
            @bridge.value(1.3),
            @bridge.value(2.76),
          ]),
          @bridge.list([
            @bridge.value(1.05),
            @bridge.value(1.25),
            @bridge.value(7.9),
          ]),
          @bridge.list([
            @bridge.value(0.38),
            @bridge.value(1.77),
            @bridge.value(8.1),
          ]),
        ])
        @bridge.call(@bridge.get(v_orbit.val, "target"), "fromArray", [
          @bridge.get(v_targets, @bridge.text(v_step)),
        ])
        |> ignore
        @bridge.call(v_point.val, "fromArray", [
          @bridge.get(v_offsets, @bridge.text(v_step)),
        ])
        |> ignore
      } else if @bridge.truth(@bridge.get(v_inspection.val, "assemblyOverview")) {
        @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(1.8),
          @bridge.value(-@bridge.number(@bridge.value(0.73))),
        ])
        |> ignore
        @bridge.call(v_point.val, "set", [
          @bridge.value(3.2),
          @bridge.value(2.24),
          @bridge.value(5.92),
        ])
        |> ignore
      } else {
        let group_3730 : @bridge.V = @bridge.get(
          @bridge.get(
            v_chapter_views.val,
            @bridge.text(
              @bridge.get(
                @bridge.get(
                  @bridge.get(bindings, "stations"),
                  @bridge.text(v_index),
                ),
                "id",
              ),
            ),
          ),
          @bridge.text(v_step),
        )
        let v_x : @bridge.V = @bridge.get(group_3730, "0")
        let v_y : @bridge.V = @bridge.get(group_3730, "1")
        let v_z : @bridge.V = @bridge.get(group_3730, "2")
        let v_distance : @bridge.V = @bridge.get(group_3730, "3")
        @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [v_x, v_y, v_z])
        |> ignore
        @bridge.call(
          @bridge.call(v_point.val, "set", [
            @bridge.value(0.44),
            @bridge.value(0.45),
            @bridge.value(0.77),
          ]),
          "setLength",
          [v_distance],
        )
        |> ignore
      }
      @bridge.call(
        @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
          @bridge.get(v_orbit.val, "target"),
        ]),
        "add",
        [@bridge.call(v_point.val, "multiplyScalar", [v_fit])],
      )
      |> ignore
      @bridge.call(v_orbit.val, "update", []) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
      ) {
      ({
        v_yaw.val = @bridge.value(0.085)
        v_yaw.val
      })
      |> ignore
      ({
        v_pitch.val = @bridge.value(-@bridge.number(@bridge.value(0.025)))
        v_pitch.val
      })
      |> ignore
      @bridge.call(@bridge.get(v_camera.val, "position"), "set", [
        @bridge.value(0.15),
        @bridge.value(1.68),
        @bridge.value(24.9),
      ])
      |> ignore
      @bridge.invoke(v_orientation.val, []) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility"))),
      ) {
      let v_deck : @bridge.V = @bridge.call(
        @bridge.get(bindings, "decks"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_facility_deck.val),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [
        @bridge.value(0),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_deck, "id"), @bridge.value("stack")),
            ),
          ) {
          @bridge.value(-@bridge.number(@bridge.value(2.1)))
        } else {
          @bridge.add(@bridge.get(v_deck, "y"), @bridge.value(0.75))
        },
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_point.val, "fromArray", [
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_deck, "id"), @bridge.value("stack")),
            ),
          ) {
          @bridge.list([@bridge.value(68), @bridge.value(12), @bridge.value(29)])
        } else {
          @bridge.list([@bridge.value(39), @bridge.value(30), @bridge.value(43)])
        },
      ])
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
          @bridge.get(v_orbit.val, "target"),
        ]),
        "add",
        [v_point.val],
      )
      |> ignore
      @bridge.call(v_orbit.val, "update", []) |> ignore
    } else {
      let v_fit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(@bridge.value(1.18)) /
          @bridge.number(@bridge.get(v_camera.val, "aspect")),
        ),
      ])
      @bridge.call(@bridge.get(v_camera.val, "position"), "set", [
        @bridge.value(@bridge.number(@bridge.value(36)) * @bridge.number(v_fit)),
        @bridge.value(@bridge.number(@bridge.value(35)) * @bridge.number(v_fit)),
        @bridge.value(@bridge.number(@bridge.value(43)) * @bridge.number(v_fit)),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [
        @bridge.value(0),
        @bridge.value(0.2),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_orbit.val, "update", []) |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_select_mode.val = @bridge.value((v_next : @bridge.V) => {
    ({
      v_mode.val = v_next
      v_mode.val
    })
    |> ignore
    ({
      v_following.val = @bridge.value(false)
      v_following.val
    })
    |> ignore
    @bridge.call(v_pressed.val, "clear", []) |> ignore
    @bridge.call(v_touches.val, "clear", []) |> ignore
    @bridge.put(@bridge.get(v_stage.val, "dataset"), "mode", v_mode.val)
    |> ignore
    let v_facilities : @bridge.V = @bridge.value(
      @bridge.equal(v_mode.val, @bridge.value("facility")),
    )
    @bridge.put(
      v_orbit.val,
      "enabled",
      @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("walk"))),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_model.val, "ceiling"),
      "visible",
      @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_model.val, "yard"),
      "visible",
      @bridge.value(!@bridge.truth(v_facilities)),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_model.val, "hall"),
      "visible",
      @bridge.alternative(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_facilities)), () => {
          @bridge.value(
            @bridge.equal(v_facility_deck.val, @bridge.value("stack")),
          )
        }),
        () => {
          @bridge.value(
            @bridge.equal(v_facility_deck.val, @bridge.value("clean")),
          )
        },
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_model.val, "facilities"), "root"),
      "visible",
      v_facilities,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("facilities")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_facilities)),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("stations")]),
      "hidden",
      v_facilities,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("lot-panel")]),
      "hidden",
      v_facilities,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("selection")]),
      "hidden",
      @bridge.alternative(v_facilities, () => {
        @bridge.value(@bridge.compare(v_focused.val, @bridge.value(0), "<"))
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("motion")]),
      "hidden",
      @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("walk"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("reticle")]),
      "hidden",
      @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("walk"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("hint")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
        ) {
        @bridge.value("WASD 移动 · 拖动环视")
      } else {
        @bridge.value("拖动旋转 · 滚轮缩放")
      },
    )
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("walk")]),
      @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
    ])
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("overview")]),
      @bridge.value(@bridge.equal(v_mode.val, @bridge.value("overview"))),
    ])
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("facility")]),
      v_facilities,
    ])
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
      @bridge.value(false),
    ])
    |> ignore
    @bridge.put(
      v_camera.val,
      "fov",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
        ) {
        @bridge.value(64)
      } else {
        @bridge.value(43)
      },
    )
    |> ignore
    @bridge.invoke(v_update_projection.val, []) |> ignore
    if @bridge.truth(@bridge.get(v_lot_states.val, "length")) {
      @bridge.invoke(v_update_text.val, []) |> ignore
    }
    @bridge.invoke(v_reset.val, []) |> ignore
    @bridge.missing
  })
  v_select_facility.val = @bridge.value((v_deck : @bridge.V, arg_1 : @bridge.V) => {
    let v_system : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_changed_deck : @bridge.V = @bridge.value(
      !@bridge.equal(v_facility_deck.val, v_deck),
    )
    ({
      v_facility_deck.val = v_deck
      v_facility_deck.val
    })
    |> ignore
    ({
      v_facility_system.val = v_system
      v_facility_system.val
    })
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("deck")]),
      "value",
      v_deck,
    )
    |> ignore
    @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("systems")]),
              "children",
            ),
          ]),
        ]),
      ),
      "forEach",
      [
        @bridge.value((v_button : @bridge.V) => {
          @bridge.invoke(v_set_pressed.val, [
            v_button,
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_button, "dataset"), "system"),
                v_system,
              ),
            ),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("system-detail")]),
      "textContent",
      @bridge.alternative(
        @bridge.get(
          @bridge.call(@bridge.get(bindings, "systems"), "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_system))
            }),
          ]),
          "detail",
        ),
        () => @bridge.value(""),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_model.val, "facilities"), "show", [
      v_deck, v_system,
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("facility"))),
            () => @bridge.value(!@bridge.truth(v_system)),
          ),
          () => v_changed_deck,
        ),
      ) {
      @bridge.invoke(v_select_mode.val, [@bridge.value("facility")]) |> ignore
    } else {
      @bridge.put(
        @bridge.get(v_model.val, "hall"),
        "visible",
        @bridge.value(true),
      )
      |> ignore
      @bridge.invoke(v_invalidate.val, []) |> ignore
    }
    @bridge.missing
  })
  v_pause.val = @bridge.value((v_next : @bridge.V) => {
    ({
      v_playing.val = @bridge.value(!@bridge.truth(v_next))
      v_playing.val
    })
    |> ignore
    if @bridge.truth(@bridge.and_then(v_playing.val, () => v_inspection.val)) {
      @bridge.put(v_inspection.val, "still", @bridge.value(false)) |> ignore
    }
    let v_button : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("pause"),
    ])
    let v_label : @bridge.V = if @bridge.truth(v_playing.val) {
      @bridge.value("暂停模拟")
    } else {
      @bridge.value("播放模拟")
    }
    @bridge.call(v_button, "replaceChildren", [
      @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
        if @bridge.truth(v_playing.val) {
          @bridge.value("pause")
        } else {
          @bridge.value("play")
        },
      ]),
    ])
    |> ignore
    @bridge.call(v_button, "setAttribute", [
      @bridge.value("aria-label"),
      v_label,
    ])
    |> ignore
    @bridge.put(v_button, "title", v_label) |> ignore
    @bridge.invoke(v_set_pressed.val, [
      v_button,
      @bridge.value(!@bridge.truth(v_playing.val)),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "playing",
      @bridge.invoke(@bridge.global("String"), [v_playing.val]),
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_orientation.val = @bridge.value(() => {
    @bridge.call(v_view_euler.val, "set", [
      v_pitch.val,
      v_yaw.val,
      @bridge.value(0),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_camera.val, "quaternion"), "setFromEuler", [
      v_view_euler.val,
    ])
    |> ignore
    @bridge.missing
  })
  v_look_at.val = @bridge.value((
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.call(@bridge.call(v_point.val, "set", [v_x, v_y, v_z]), "sub", [
      @bridge.get(v_camera.val, "position"),
    ])
    |> ignore
    ({
      v_yaw.val = @bridge.call(@bridge.global("Math"), "atan2", [
        @bridge.value(-@bridge.number(@bridge.get(v_point.val, "x"))),
        @bridge.value(-@bridge.number(@bridge.get(v_point.val, "z"))),
      ])
      v_yaw.val
    })
    |> ignore
    ({
      v_pitch.val = @bridge.call(@bridge.global("Math"), "atan2", [
        @bridge.get(v_point.val, "y"),
        @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.get(v_point.val, "x"),
          @bridge.get(v_point.val, "z"),
        ]),
      ])
      v_pitch.val
    })
    |> ignore
    @bridge.invoke(v_orientation.val, []) |> ignore
    @bridge.missing
  })
  v_walk.val = @bridge.value((v_dt : @bridge.V) => {
    let v_active : @bridge.V = @bridge.value((v_key : @bridge.V) => {
      @bridge.alternative(@bridge.call(v_pressed.val, "has", [v_key]), () => {
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_touches.val, "values", []),
              ]),
            ]),
          ),
          "includes",
          [v_key],
        )
      })
    })
    let v_forward : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("KeyW")]),
        ]),
      ) -
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("KeyS")]),
        ]),
      ),
    )
    let v_sideways : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("KeyD")]),
        ]),
      ) -
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("KeyA")]),
        ]),
      ),
    )
    let v_turn : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("ArrowLeft")]),
        ]),
      ) -
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("ArrowRight")]),
        ]),
      ),
    )
    let v_tilt : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("ArrowUp")]),
        ]),
      ) -
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.invoke(v_active, [@bridge.value("ArrowDown")]),
        ]),
      ),
    )
    if @bridge.truth(@bridge.alternative(v_turn, () => v_tilt)) {
      ({
        v_yaw.val = @bridge.add(
          v_yaw.val,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_turn) * @bridge.number(v_dt)),
            ) *
            @bridge.number(@bridge.value(1.7)),
          ),
        )
        v_yaw.val
      })
      |> ignore
      ({
        v_pitch.val = @bridge.invoke(v_clamp.val, [
          @bridge.add(
            v_pitch.val,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_tilt) * @bridge.number(v_dt)),
              ) *
              @bridge.number(@bridge.value(1.45)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(1.23))),
          @bridge.value(1.23),
        ])
        v_pitch.val
      })
      |> ignore
      @bridge.invoke(v_orientation.val, []) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_forward)), () => {
          @bridge.value(!@bridge.truth(v_sideways))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(v_movement.val, "set", [
            v_sideways,
            @bridge.value(0),
            @bridge.value(-@bridge.number(v_forward)),
          ]),
          "normalize",
          [],
        ),
        "applyAxisAngle",
        [
          @bridge.get(
            @bridge.get(@bridge.get(bindings, "Rend"), "Object3D"),
            "DEFAULT_UP",
          ),
          v_yaw.val,
        ],
      ),
      "multiplyScalar",
      [@bridge.value(@bridge.number(v_dt) * @bridge.number(@bridge.value(3.2)))],
    )
    |> ignore
    let v_can_stand : @bridge.V = @bridge.value((
      v_x : @bridge.V,
      v_z : @bridge.V,
    ) => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "abs", [v_x]),
              @bridge.get(@bridge.get(bindings, "floorLimit"), "x"),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [v_z]),
                @bridge.get(@bridge.get(bindings, "floorLimit"), "z"),
                "<=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_model.val, "blocks"), "some", [
                @bridge.value((v_b : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            v_x,
                            @bridge.value(
                              @bridge.number(@bridge.get(v_b, "minX")) -
                              @bridge.number(@bridge.value(0.27)),
                            ),
                            ">",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              v_x,
                              @bridge.add(
                                @bridge.get(v_b, "maxX"),
                                @bridge.value(0.27),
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
                              @bridge.number(@bridge.get(v_b, "minZ")) -
                              @bridge.number(@bridge.value(0.27)),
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
                            @bridge.get(v_b, "maxZ"),
                            @bridge.value(0.27),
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
        },
      )
    })
    let v_p : @bridge.V = @bridge.get(v_camera.val, "position")
    if @bridge.truth(
        @bridge.invoke(v_can_stand, [
          @bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_movement.val, "x")),
          @bridge.get(v_p, "z"),
        ]),
      ) {
      @bridge.put(
        v_p,
        "x",
        @bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_movement.val, "x")),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.invoke(v_can_stand, [
          @bridge.get(v_p, "x"),
          @bridge.add(@bridge.get(v_p, "z"), @bridge.get(v_movement.val, "z")),
        ]),
      ) {
      @bridge.put(
        v_p,
        "z",
        @bridge.add(@bridge.get(v_p, "z"), @bridge.get(v_movement.val, "z")),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_animate_fab.val = @bridge.value(() => {
    ({
      v_lot_states.val = @bridge.call(v_runs.val, "map", [
        @bridge.value((v_run : @bridge.V) => {
          @bridge.invoke(@bridge.get(bindings, "routeView"), [
            v_route.val,
            v_run,
          ])
        }),
      ])
      v_lot_states.val
    })
    |> ignore
    ({
      v_tool_states.val = @bridge.call(
        @bridge.get(bindings, "stations"),
        "map",
        [
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_lot_states.val, "findIndex", [
              @bridge.value((v_s : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(@bridge.equal(@bridge.get(v_s, "step"), v_i)),
                  () => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_s, "transfer")))
                  },
                )
              }),
            ])
          }),
        ],
      )
      v_tool_states.val
    })
    |> ignore
    @bridge.call(v_lot_states.val, "forEach", [
      @bridge.value((v_s : @bridge.V, v_index : @bridge.V) => {
        let v_pod : @bridge.V = @bridge.get(
          @bridge.get(v_model.val, "pods"),
          @bridge.text(v_index),
        )
        @bridge.call(
          @bridge.get(@bridge.get(v_pod, "trolley"), "position"),
          "set",
          [@bridge.get(v_s, "x"), @bridge.value(4.07), @bridge.get(v_s, "z")],
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_pod, "trolley"), "rotation"),
          "y",
          @bridge.get(v_s, "heading"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_pod, "carrier"),
          "visible",
          @bridge.value(!@bridge.truth(@bridge.get(v_s, "empty"))),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_pod, "carrier"), "position"),
          "y",
          @bridge.value(-@bridge.number(@bridge.get(v_s, "lowering"))),
        )
        |> ignore
        let v_length : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_s, "lowering")) -
          @bridge.number(@bridge.value(0.59)),
        )
        @bridge.put(
          @bridge.get(v_pod, "hoist"),
          "visible",
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_s, "empty"))),
            () => {
              @bridge.value(@bridge.compare(v_length, @bridge.value(0), ">"))
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_pod, "hoist"), "position"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.28)))) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_length) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_pod, "hoist"), "scale"),
          "y",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.01),
            v_length,
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_model.val, "trays"), @bridge.text(v_index)),
          "visible",
          @bridge.get(v_s, "packages"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_model.val, "trays"),
              @bridge.text(v_index),
            ),
            "position",
          ),
          "z",
          @bridge.get(v_s, "packageZ"),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_model.val, "machines"), "forEach", [
      @bridge.value((v_machine : @bridge.V, v_i : @bridge.V) => {
        let v_local : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_busy : @bridge.V = @bridge.value(
          @bridge.compare(
            @bridge.get(v_tool_states.val, @bridge.text(v_i)),
            @bridge.value(0),
            ">=",
          ),
        )
        let v_state : @bridge.V = @bridge.get(
          v_lot_states.val,
          @bridge.text(@bridge.get(v_tool_states.val, @bridge.text(v_i))),
        )
        v_local.val = @bridge.alternative(@bridge.get(v_state, "local"), () => {
          @bridge.value(0)
        })
        let v_handling : @bridge.V = @bridge.and_then(
          @bridge.and_then(v_busy, () => {
            @bridge.value(
              @bridge.compare(v_local.val, @bridge.value(1.15), ">="),
            )
          }),
          () => {
            @bridge.value(
              @bridge.compare(v_local.val, @bridge.value(4.85), "<"),
            )
          },
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_inspection.val, "machine"),
                v_machine,
              ),
            ),
          ) {
          let v_step : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.compare(v_local.val, @bridge.value(2.25), "<"),
              ),
            ) {
            @bridge.value(0)
          } else if @bridge.truth(
              @bridge.value(
                @bridge.compare(v_local.val, @bridge.value(3.75), "<"),
              ),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(2)
          }
          let v_t : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
            ) {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_local.val) -
                  @bridge.number(@bridge.value(1.15)),
                ),
              ) /
              @bridge.number(@bridge.value(1.1)),
            )
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
            ) {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_local.val) -
                  @bridge.number(@bridge.value(2.25)),
                ),
              ) /
              @bridge.number(@bridge.value(1.5)),
            )
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_local.val) -
                  @bridge.number(@bridge.value(3.75)),
                ),
              ) /
              @bridge.number(@bridge.value(1.1)),
            )
          }
          @bridge.invoke(@bridge.get(bindings, "poseTool"), [
            v_machine,
            v_step,
            @bridge.invoke(v_ease.val, [
              @bridge.invoke(v_clamp.val, [
                v_t,
                @bridge.value(0),
                @bridge.value(1),
              ]),
            ]),
            v_handling,
            @bridge.value(false),
            @bridge.get(v_state, "operation"),
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.get(v_machine, "lamp"), "color"),
          "setHex",
          [
            if @bridge.truth(v_busy) {
              @bridge.value(6478242)
            } else {
              @bridge.value(5405317)
            },
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_machine, "lamp"), "emissive"),
          "copy",
          [@bridge.get(@bridge.get(v_machine, "lamp"), "color")],
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_model.val, "agents"), "forEach", [
      @bridge.value((v_agent : @bridge.V, v_index : @bridge.V) => {
        let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_legs : @bridge.V = @bridge.list([
          @bridge.value(20),
          @bridge.value(12),
          @bridge.value(4),
          @bridge.value(-@bridge.number(@bridge.value(4))),
          @bridge.value(-@bridge.number(@bridge.value(12))),
          @bridge.value(-@bridge.number(@bridge.value(20))),
          @bridge.value(-@bridge.number(@bridge.value(12))),
          @bridge.value(-@bridge.number(@bridge.value(4))),
          @bridge.value(4),
          @bridge.value(12),
          @bridge.value(20),
        ])
        let v_clock : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              v_elapsed.val,
              @bridge.value(
                @bridge.number(v_index) * @bridge.number(@bridge.value(29)),
              ),
            ),
          ) %
          @bridge.number(@bridge.value(90)),
        )
        let v_leg : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
          @bridge.value(
            @bridge.number(v_clock) / @bridge.number(@bridge.value(9)),
          ),
        ])
        let v_local : @bridge.V = @bridge.value(
          @bridge.number(v_clock) % @bridge.number(@bridge.value(9)),
        )
        let v_side : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
          @bridge.get(v_agent, "x"),
        ])
        let v_z : @bridge.V = @bridge.add(
          @bridge.invoke(v_lerp.val, [
            @bridge.get(v_legs, @bridge.text(v_leg)),
            @bridge.get(
              v_legs,
              @bridge.text(@bridge.add(v_leg, @bridge.value(1))),
            ),
            @bridge.invoke(v_ease.val, [
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(
                  @bridge.number(v_local) / @bridge.number(@bridge.value(6)),
                ),
                @bridge.value(1),
              ]),
            ]),
          ]),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(1.45)),
          ),
        )
        let v_moving : @bridge.V = @bridge.value(
          @bridge.compare(v_local, @bridge.value(6), "<"),
        )
        let v_at_console : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.compare(v_local, @bridge.value(6), "<")),
          ) {
          @bridge.value(0)
        } else {
          @bridge.invoke(v_ease.val, [
            @bridge.invoke(v_clamp.val, [
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(
                      @bridge.number(v_local) - @bridge.number(@bridge.value(6)),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(9)) - @bridge.number(v_local),
                    ),
                  ]),
                ) /
                @bridge.number(@bridge.value(0.72)),
              ),
              @bridge.value(0),
              @bridge.value(1),
            ]),
          ])
        }
        v_x.val = @bridge.add(
          @bridge.get(v_agent, "x"),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(v_at_console),
              ),
            ) *
            @bridge.number(@bridge.value(1.45)),
          ),
        )
        @bridge.call(
          @bridge.get(@bridge.get(v_agent, "person"), "position"),
          "set",
          [v_x.val, @bridge.value(0), v_z],
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_agent, "shadow"), "position"),
          "set",
          [v_x.val, @bridge.value(0.008), v_z],
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_agent, "person"), "rotation"),
          "y",
          if @bridge.truth(v_moving) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      v_legs,
                      @bridge.text(@bridge.add(v_leg, @bridge.value(1))),
                    ),
                    @bridge.get(v_legs, @bridge.text(v_leg)),
                    "<",
                  ),
                ),
              ) {
              @bridge.get(@bridge.global("Math"), "PI")
            } else {
              @bridge.value(0)
            }
          } else if @bridge.truth(v_index) {
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            )
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            )
          },
        )
        |> ignore
        let v_swing : @bridge.V = if @bridge.truth(v_moving) {
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(v_elapsed.val) *
                  @bridge.number(@bridge.value(11)),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.51)),
          )
        } else {
          @bridge.value(0)
        }
        @bridge.call(@bridge.get(v_agent, "legs"), "forEach", [
          @bridge.value((v_part : @bridge.V, v_i : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_part, "rotation"),
              "x",
              if @bridge.truth(v_i) {
                v_swing
              } else {
                @bridge.value(-@bridge.number(v_swing))
              },
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_agent, "arms"), "forEach", [
          @bridge.value((v_part : @bridge.V, v_i : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_part, "rotation"),
              "x",
              if @bridge.truth(v_moving) {
                if @bridge.truth(v_i) {
                  @bridge.value(-@bridge.number(v_swing))
                } else {
                  v_swing
                }
              } else {
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_at_console))) *
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(0.75),
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "sin", [
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_elapsed.val) *
                                @bridge.number(@bridge.value(5)),
                              ),
                              v_i,
                            ),
                          ]),
                        ) *
                        @bridge.number(@bridge.value(0.13)),
                      ),
                    ),
                  ),
                )
              },
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_update_text.val = @bridge.value(() => {
    let v_s : @bridge.V = @bridge.get(v_lot_states.val, @bridge.text(v_lot.val))
    let v_status : @bridge.V = if @bridge.truth(@bridge.get(v_s, "queued")) {
      @bridge.value("等待通行")
    } else if @bridge.truth(@bridge.get(v_s, "transfer")) {
      if @bridge.truth(@bridge.get(v_s, "packages")) {
        @bridge.value("料盘转运")
      } else {
        @bridge.value("晶圆盒转运")
      }
    } else if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_s, "local"), @bridge.value(1.15), "<"),
        ),
      ) {
      @bridge.value("正在装载")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_s, "local"), @bridge.value(4.85), ">="),
        ),
      ) {
      @bridge.value("正在出站")
    } else {
      @bridge.value("加工中")
    }
    @bridge.invoke(v_set_text.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("lot-status")]),
      @bridge.add(
        @bridge.add(v_status, @bridge.value(" · ")),
        @bridge.get(v_s, "destination"),
      ),
    ])
    |> ignore
    @bridge.invoke(v_set_text.val, [
      v_lot_pin.val,
      @bridge.get(v_lot_names.val, @bridge.text(v_lot.val)),
    ])
    |> ignore
    let v_pin_label : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.get(v_lot_names.val, @bridge.text(v_lot.val)),
        @bridge.value(" · "),
      ),
      @bridge.get(v_s, "destination"),
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_lot_pin.val, "title"), v_pin_label),
        ),
      ) {
      @bridge.put(v_lot_pin.val, "title", v_pin_label) |> ignore
      @bridge.call(v_lot_pin.val, "setAttribute", [
        @bridge.value("aria-label"),
        v_pin_label,
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("progress")]),
      "value",
      @bridge.get(v_s, "phase"),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            v_active_visit.val,
            @bridge.get(v_s, "destinationIndex"),
          ),
        ),
      ) {
      @bridge.method_if(
        @bridge.get(v_itinerary_rows.val, @bridge.text(v_active_visit.val)),
        "removeAttribute",
        [@bridge.value("aria-current")],
      )
      |> ignore
      ({
        v_active_visit.val = @bridge.get(v_s, "destinationIndex")
        v_active_visit.val
      })
      |> ignore
      @bridge.call(
        @bridge.get(v_itinerary_rows.val, @bridge.text(v_active_visit.val)),
        "setAttribute",
        [@bridge.value("aria-current"), @bridge.value("step")],
      )
      |> ignore
    }
    @bridge.invoke(v_set_text.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("completed")]),
      @bridge.invoke(@bridge.global("String"), [
        @bridge.call(v_runs.val, "reduce", [
          @bridge.value((v_sum : @bridge.V, v_run : @bridge.V) => {
            @bridge.add(v_sum, @bridge.get(v_run, "completed"))
          }),
          @bridge.value(0),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_set_text.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("active")]),
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(v_lot_names.val, "length"),
      ]),
    ])
    |> ignore
    @bridge.call(v_station_buttons.val, "forEach", [
      @bridge.value((v_button : @bridge.V, v_i : @bridge.V) => {
        @bridge.invoke(v_set_text.val, [
          @bridge.get(v_button, "lastChild"),
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_tool_states.val, @bridge.text(v_i)),
                  @bridge.value(0),
                  ">=",
                ),
              ),
            ) {
            @bridge.value("运行")
          } else {
            @bridge.value("待机")
          },
        ])
        |> ignore
        @bridge.call(v_button, "toggleAttribute", [
          @bridge.value("data-lot-destination"),
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_mode.val, @bridge.value("overview"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_i,
                  @bridge.get(
                    @bridge.get(
                      v_route.val,
                      @bridge.text(@bridge.get(v_s, "destinationIndex")),
                    ),
                    "station",
                  ),
                ),
              )
            },
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_focused.val, @bridge.value(0), ">=")),
      ) {
      let v_busy : @bridge.V = @bridge.get(
        v_tool_states.val,
        @bridge.text(v_focused.val),
      )
      @bridge.invoke(v_set_text.val, [
        @bridge.invoke(v__dollar.val, [@bridge.value("tool-status")]),
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_busy, @bridge.value(0), ">=")),
          ) {
          @bridge.add(
            @bridge.value("正在处理 "),
            @bridge.get(v_lot_names.val, @bridge.text(v_busy)),
          )
        } else {
          @bridge.value("等待批次")
        },
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_select_station.val = @bridge.value((v_index : @bridge.V) => {
    ({
      v_focused.val = v_index
      v_focused.val
    })
    |> ignore
    let v_station : @bridge.V = @bridge.get(
      @bridge.get(bindings, "stations"),
      @bridge.text(v_index),
    )
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("selection")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_station)),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("tool-name")]),
      "textContent",
      if @bridge.truth(v_station) {
        @bridge.add(
          @bridge.add(@bridge.get(v_station, "name"), @bridge.value(" · ")),
          @bridge.get(v_station, "id"),
        )
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.call(v_station_buttons.val, "forEach", [
      @bridge.value((v_button : @bridge.V, v_i : @bridge.V) => {
        @bridge.invoke(v_set_pressed.val, [
          v_button,
          @bridge.value(@bridge.equal(v_i, v_index)),
        ])
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_choose_station.val = @bridge.value((v_index : @bridge.V, v_move : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_inspection.val, "index"), v_index),
        ),
      ) {
      return @bridge.missing
    }
    let v_switching : @bridge.V = @bridge.value(
      !@bridge.equal(v_inspection.val, @bridge.null_value),
    )
    if @bridge.truth(v_switching) {
      @bridge.invoke(v_close_inspection.val, [@bridge.value(false)]) |> ignore
    }
    @bridge.invoke(v_select_station.val, [v_index]) |> ignore
    if @bridge.truth(v_switching) {
      @bridge.invoke(v_open_inspection.val, []) |> ignore
    } else if @bridge.truth(v_move) {
      let v_station : @bridge.V = @bridge.get(
        @bridge.get(bindings, "stations"),
        @bridge.text(v_index),
      )
      @bridge.invoke(v_select_mode.val, [@bridge.value("walk")]) |> ignore
      @bridge.call(@bridge.get(v_camera.val, "position"), "set", [
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sign", [
              @bridge.get(v_station, "x"),
            ]),
          ) *
          @bridge.number(@bridge.value(1.15)),
        ),
        @bridge.value(1.81),
        @bridge.add(@bridge.get(v_station, "z"), @bridge.value(0.74)),
      ])
      |> ignore
      @bridge.invoke(v_look_at.val, [
        @bridge.get(v_station, "x"),
        @bridge.value(1.55),
        @bridge.get(v_station, "z"),
      ])
      |> ignore
      @bridge.call(v_canvas.val, "focus", []) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(v_move, () => {
          @bridge.get(
            @bridge.invoke(@bridge.global("matchMedia"), [
              @bridge.value("(max-width: 700px)"),
            ]),
            "matches",
          )
        }),
      ) {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("selection")]),
        "scrollIntoView",
        [@bridge.object([("block", @bridge.value("nearest"))])],
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_lot_states.val, "length")) {
      @bridge.invoke(v_update_text.val, []) |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_pick.val = @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(v_inspection.val, () => {
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility")))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_mouse.val, "set", [v_x, v_y]) |> ignore
    @bridge.call(v_ray.val, "setFromCamera", [v_mouse.val, v_camera.val])
    |> ignore
    let v_hit : @bridge.V = @bridge.get(
      @bridge.call(v_ray.val, "intersectObjects", [
        @bridge.call(@bridge.get(v_model.val, "machines"), "flatMap", [
          @bridge.value((v_machine : @bridge.V) => {
            @bridge.get(v_machine, "pick")
          }),
        ]),
        @bridge.value(false),
      ]),
      @bridge.text(@bridge.value(0)),
    )
    if @bridge.truth(v_hit) {
      @bridge.invoke(v_choose_station.val, [
        @bridge.call(@bridge.get(v_model.val, "machines"), "findIndex", [
          @bridge.value((v_machine : @bridge.V) => {
            @bridge.call(@bridge.get(v_machine, "pick"), "includes", [
              @bridge.get(v_hit, "object"),
            ])
          }),
        ]),
        @bridge.value(false),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_set_inspection_controls.val = @bridge.value((v_open : @bridge.V) => {
    for
      item_11920 in @bridge.entries(
        @bridge.list([
          @bridge.value("walk"),
          @bridge.value("overview"),
          @bridge.value("facility"),
          @bridge.value("reticle"),
          @bridge.value("motion"),
          @bridge.value("lot-panel"),
          @bridge.value("open-tool"),
          @bridge.value("tool-status"),
        ]),
      ) {
      let v_id : @bridge.V = item_11920
      @bridge.put(@bridge.invoke(v__dollar.val, [v_id]), "hidden", v_open)
      |> ignore
    }
    for
      item_12055 in @bridge.entries(
        @bridge.list([
          @bridge.value("close-tool"),
          @bridge.value("process"),
          @bridge.value("play-cycle"),
        ]),
      ) {
      let v_id : @bridge.V = item_12055
      @bridge.put(
        @bridge.invoke(v__dollar.val, [v_id]),
        "hidden",
        @bridge.value(!@bridge.truth(v_open)),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_open))) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("motion")]),
        "hidden",
        @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("walk"))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("reticle")]),
        "hidden",
        @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("walk"))),
      )
      |> ignore
    }
    let v_hint : @bridge.V = if @bridge.truth(v_open) {
      @bridge.value("拖动旋转 · 滚轮缩放 · Esc 返回")
    } else {
      @bridge.value("")
    }
    if @bridge.truth(v_hint) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("hint")]),
        "textContent",
        v_hint,
      )
      |> ignore
    }
    @bridge.call(v_canvas.val, "setAttribute", [
      @bridge.value("aria-label"),
      if @bridge.truth(v_open) {
        @bridge.value(
          "设备剖视，拖动旋转，滚轮缩放，Esc 返回洁净室",
        )
      } else {
        @bridge.value(
          "洁净室，拖动环视，WASD 移动，方向键转向，回车查看设备",
        )
      },
    ])
    |> ignore
    @bridge.missing
  })
  v_show_step.val = @bridge.value((v_index : @bridge.V, arg_1 : @bridge.V) => {
    let v_assembly_overview : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
      return @bridge.missing
    }
    @bridge.put(v_inspection.val, "step", v_index) |> ignore
    @bridge.put(v_inspection.val, "assemblyOverview", v_assembly_overview)
    |> ignore
    @bridge.put(v_inspection.val, "time", @bridge.value(0)) |> ignore
    @bridge.put(
      v_inspection.val,
      "still",
      @bridge.value(!@bridge.truth(v_playing.val)),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "processStep",
      @bridge.invoke(@bridge.global("String"), [v_index]),
    )
    |> ignore
    @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("steps")]),
              "children",
            ),
          ]),
        ]),
      ),
      "forEach",
      [
        @bridge.value((v_button : @bridge.V, v_i : @bridge.V) => {
          @bridge.invoke(v_set_pressed.val, [
            v_button,
            @bridge.value(@bridge.equal(v_i, v_index)),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("step-detail")]),
      "textContent",
      @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(bindings, "stations"),
              @bridge.text(@bridge.get(v_inspection.val, "index")),
            ),
            "steps",
          ),
          @bridge.text(v_index),
        ),
        @bridge.text(@bridge.value(1)),
      ),
    )
    |> ignore
    @bridge.invoke(v_reset.val, []) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_select_assembly.val = @bridge.value((v_id : @bridge.V) => {
    let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_12873 : @bridge.V = v_inspection.val
    let v_machine : @bridge.V = @bridge.get(group_12873, "machine")
    let v_part : @bridge.V = @bridge.call(
      @bridge.get(v_machine, "assemblies"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_id))
        }),
      ],
    )
    @bridge.put(
      v_machine,
      "assemblyFocus",
      @bridge.alternative(@bridge.get(v_part, "id"), () => @bridge.value("")),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("assembly")]),
      "value",
      @bridge.get(v_machine, "assemblyFocus"),
    )
    |> ignore
    v_count.val = @bridge.or_else(@bridge.get(v_part, "count"), () => {
      @bridge.call(@bridge.get(v_machine, "assemblies"), "reduce", [
        @bridge.value((v_sum : @bridge.V, v_item : @bridge.V) => {
          @bridge.add(v_sum, @bridge.get(v_item, "count"))
        }),
        @bridge.value(0),
      ])
    })
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("assembly-detail")]),
      "textContent",
      if @bridge.truth(v_part) {
        @bridge.add(
          @bridge.add(
            @bridge.add(@bridge.get(v_part, "description"), @bridge.value(" ")),
            v_count.val,
          ),
          @bridge.value(" 个建模部件"),
        )
      } else {
        @bridge.add(v_count.val, @bridge.value(" 个建模部件"))
      },
    )
    |> ignore
    if @bridge.truth(v_part) {
      @bridge.put(v_inspection.val, "sequence", @bridge.value(false)) |> ignore
      @bridge.invoke(v_show_step.val, [@bridge.get(v_part, "step")]) |> ignore
    }
    @bridge.missing
  })
  v_return_inspected_machine.val = @bridge.value((v_machine : @bridge.V) => {
    @bridge.call(
      @bridge.get(@bridge.get(v_machine, "cover"), "position"),
      "set",
      [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_machine, "cover"), "rotation"),
      "set",
      [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
    )
    |> ignore
    @bridge.put(@bridge.get(v_machine, "cover"), "visible", @bridge.value(true))
    |> ignore
    @bridge.put(@bridge.get(v_machine, "label"), "visible", @bridge.value(true))
    |> ignore
    @bridge.call(@bridge.get(v_machine, "mount"), "add", [
      @bridge.get(v_machine, "root"),
    ])
    |> ignore
    @bridge.missing
  })
  v_show_inspected_machine.val = @bridge.value((
    v_station_index : @bridge.V,
    v_route_index : @bridge.V,
  ) => {
    let v_visit : @bridge.V = @bridge.get(
      v_route.val,
      @bridge.text(v_route_index),
    )
    let v_machine : @bridge.V = @bridge.get(
      @bridge.get(v_model.val, "machines"),
      @bridge.text(v_station_index),
    )
    @bridge.call(v_machine, "loadAssemblies", []) |> ignore
    if @bridge.truth(@bridge.get(v_inspection.val, "machine")) {
      @bridge.invoke(v_return_inspected_machine.val, [
        @bridge.get(v_inspection.val, "machine"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.global("Object"), "assign", [
      v_inspection.val,
      @bridge.object([
        ("machine", v_machine),
        ("index", v_station_index),
        ("routeIndex", v_route_index),
        ("opening", @bridge.value(0)),
        ("sequence", @bridge.value(!@bridge.truth(v_visit))),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_select_station.val, [v_station_index]) |> ignore
    @bridge.put(
      @bridge.get(v_machine, "label"),
      "visible",
      @bridge.value(false),
    )
    |> ignore
    @bridge.call(v_detail_scene.val, "add", [@bridge.get(v_machine, "root")])
    |> ignore
    let v_station : @bridge.V = @bridge.get(
      @bridge.get(bindings, "stations"),
      @bridge.text(v_station_index),
    )
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "machine",
      @bridge.get(v_station, "id"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("route-nav")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_visit)),
    )
    |> ignore
    if @bridge.truth(v_visit) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("tool-name")]),
        "textContent",
        @bridge.add(
          @bridge.add(@bridge.get(v_visit, "label"), @bridge.value(" · ")),
          @bridge.get(v_station, "id"),
        ),
      )
      |> ignore
      @bridge.invoke(v_set_text.val, [
        @bridge.invoke(v__dollar.val, [@bridge.value("route-position")]),
        @bridge.add(
          @bridge.add(
            @bridge.add(v_route_index, @bridge.value(1)),
            @bridge.value(" / "),
          ),
          @bridge.get(v_route.val, "length"),
        ),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("route-prev")]),
        "disabled",
        @bridge.value(@bridge.equal(v_route_index, @bridge.value(0))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("route-next")]),
        "disabled",
        @bridge.value(
          @bridge.equal(
            v_route_index,
            @bridge.value(
              @bridge.number(@bridge.get(v_route.val, "length")) -
              @bridge.number(@bridge.value(1)),
            ),
          ),
        ),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("stations")]),
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_visit)))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("assemblies")]),
      "hidden",
      @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.get(v_machine, "assemblies"), "length"),
          @bridge.value(0),
        ),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("assemblies")]),
      "open",
      @bridge.value(false),
    )
    |> ignore
    if @bridge.truth(
        @bridge.get(@bridge.get(v_machine, "assemblies"), "length"),
      ) {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("assembly")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.list([
            @bridge.construct(@bridge.global("Option"), [
              @bridge.value("整机"),
              @bridge.value(""),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_machine, "assemblies"), "map", [
              @bridge.value((v_part : @bridge.V) => {
                @bridge.construct(@bridge.global("Option"), [
                  @bridge.get(v_part, "label"),
                  @bridge.get(v_part, "id"),
                ])
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.invoke(v_select_assembly.val, [@bridge.value("")]) |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("references")]),
      "open",
      @bridge.value(false),
    )
    |> ignore
    for
      item_14599 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("tool-reference"),
            @bridge.get(
              @bridge.get(bindings, "toolReferences"),
              @bridge.text(@bridge.get(v_station, "id")),
            ),
          ]),
          @bridge.list([
            @bridge.value("process-reference"),
            @bridge.get(
              @bridge.get(bindings, "processReferences"),
              @bridge.text(@bridge.get(v_station, "id")),
            ),
          ]),
        ]),
      ) {
      let group_14609 : @bridge.V = item_14599
      let v_link : @bridge.V = @bridge.get(group_14609, "0")
      let group_14615 : @bridge.V = @bridge.get(group_14609, "1")
      let v_label : @bridge.V = @bridge.get(group_14615, "0")
      let v_url : @bridge.V = @bridge.get(group_14615, "1")
      @bridge.put(
        @bridge.invoke(v__dollar.val, [v_link]),
        "textContent",
        v_label,
      )
      |> ignore
      @bridge.put(@bridge.invoke(v__dollar.val, [v_link]), "href", v_url)
      |> ignore
    }
    let v_buttons : @bridge.V = @bridge.call(
      @bridge.get(v_station, "steps"),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_14825 : @bridge.V = arg_0
          let v_title : @bridge.V = @bridge.get(group_14825, "0")
          let v_button : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("button")],
          )
          @bridge.put(v_button, "textContent", v_title) |> ignore
          @bridge.put(
            v_button,
            "onclick",
            @bridge.value(() => {
              @bridge.put(v_inspection.val, "sequence", @bridge.value(false))
              |> ignore
              if @bridge.truth(@bridge.get(v_machine, "assemblyFocus")) {
                @bridge.invoke(v_select_assembly.val, [@bridge.value("")])
                |> ignore
              }
              @bridge.invoke(v_show_step.val, [v_index]) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          return v_button
        }),
      ],
    )
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("steps")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_buttons]),
      ]),
    )
    |> ignore
    @bridge.invoke(v_show_step.val, [
      @bridge.or_else(@bridge.get(v_visit, "chapter"), () => @bridge.value(0)),
    ])
    |> ignore
    @bridge.missing
  })
  v_open_inspection.val = @bridge.value((
    arg_0 : @bridge.V,
    v_opener : @bridge.V,
  ) => {
    let v_route_index : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    })
    if @bridge.truth(
        @bridge.alternative(v_inspection.val, () => {
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_route_index, @bridge.value(0), "<")),
            () => {
              @bridge.value(
                @bridge.compare(v_focused.val, @bridge.value(0), "<"),
              )
            },
          )
        }),
      ) {
      return @bridge.missing
    }
    let v_visit : @bridge.V = @bridge.get(
      v_route.val,
      @bridge.text(v_route_index),
    )
    let v_panel : @bridge.V = @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("lot-panel")]),
      "closest",
      [@bridge.value("aside")],
    )
    let v_route_return : @bridge.V = if @bridge.truth(v_visit) {
      @bridge.object([
        (
          "control",
          @bridge.or_else(v_opener, () => {
            @bridge.get(
              @bridge.get(v_itinerary_rows.val, @bridge.text(v_route_index)),
              "firstElementChild",
            )
          }),
        ),
        ("focused", v_focused.val),
        ("panel", v_panel),
        ("scrollTop", @bridge.get(v_panel, "scrollTop")),
        (
          "itineraryTop",
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("itinerary")]),
            "scrollTop",
          ),
        ),
      ])
    } else {
      @bridge.null_value
    }
    ({
      v_inspection.val = @bridge.object([
        ("mode", v_mode.val),
        ("routeReturn", v_route_return),
        (
          "position",
          @bridge.call(@bridge.get(v_camera.val, "position"), "clone", []),
        ),
        (
          "rotation",
          @bridge.call(@bridge.get(v_camera.val, "quaternion"), "clone", []),
        ),
        (
          "orbitTarget",
          @bridge.call(@bridge.get(v_orbit.val, "target"), "clone", []),
        ),
        ("yaw", v_yaw.val),
        ("pitch", v_pitch.val),
        ("following", v_following.val),
      ])
      v_inspection.val
    })
    |> ignore
    ({
      v_mode.val = @bridge.value("inspect")
      v_mode.val
    })
    |> ignore
    ({
      v_following.val = @bridge.value(false)
      v_following.val
    })
    |> ignore
    @bridge.call(v_pressed.val, "clear", []) |> ignore
    @bridge.call(v_touches.val, "clear", []) |> ignore
    @bridge.put(@bridge.get(v_stage.val, "dataset"), "mode", v_mode.val)
    |> ignore
    @bridge.put(v_orbit.val, "enabled", @bridge.value(true)) |> ignore
    @bridge.put(v_orbit.val, "enablePan", @bridge.value(false)) |> ignore
    @bridge.put(v_orbit.val, "minDistance", @bridge.value(2.2)) |> ignore
    @bridge.put(v_orbit.val, "maxDistance", @bridge.value(24)) |> ignore
    @bridge.put(v_camera.val, "fov", @bridge.value(43)) |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.invoke(v_set_inspection_controls.val, [@bridge.value(true)])
    |> ignore
    @bridge.invoke(v_show_inspected_machine.val, [
      @bridge.or_else(@bridge.get(v_visit, "station"), () => v_focused.val),
      v_route_index,
    ])
    |> ignore
    @bridge.invoke(v_update_text.val, []) |> ignore
    if @bridge.truth(
        @bridge.get(
          @bridge.invoke(@bridge.global("matchMedia"), [
            @bridge.value("(max-width: 700px)"),
          ]),
          "matches",
        ),
      ) {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("selection")]),
        "scrollIntoView",
        [@bridge.object([("block", @bridge.value("start"))])],
      )
      |> ignore
    }
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-tool")]),
      "focus",
      [@bridge.object([("preventScroll", @bridge.value(true))])],
    )
    |> ignore
    @bridge.missing
  })
  v_advance_inspection_visit.val = @bridge.value((
    v_direction : @bridge.V,
    v_control : @bridge.V,
    v_alternate : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(v_inspection.val, "routeReturn")),
        ),
      ) {
      return @bridge.missing
    }
    let v_index : @bridge.V = @bridge.add(
      @bridge.get(v_inspection.val, "routeIndex"),
      v_direction,
    )
    let v_visit : @bridge.V = @bridge.get(v_route.val, @bridge.text(v_index))
    if @bridge.truth(@bridge.value(!@bridge.truth(v_visit))) {
      return @bridge.missing
    }
    @bridge.invoke(v_show_inspected_machine.val, [
      @bridge.get(v_visit, "station"),
      v_index,
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_control, "disabled")) {
      @bridge.call(v_alternate, "focus", [
        @bridge.object([("preventScroll", @bridge.value(true))]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_close_inspection.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_restore_focus : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(true)
    })
    if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
      return @bridge.missing
    }
    let v_saved : @bridge.V = v_inspection.val
    ({
      v_inspection.val = @bridge.null_value
      v_inspection.val
    })
    |> ignore
    @bridge.invoke(v_return_inspected_machine.val, [
      @bridge.get(v_saved, "machine"),
    ])
    |> ignore
    @bridge.put(v_orbit.val, "enablePan", @bridge.value(true)) |> ignore
    @bridge.put(v_orbit.val, "minDistance", @bridge.value(3)) |> ignore
    @bridge.put(v_orbit.val, "maxDistance", @bridge.value(95)) |> ignore
    if @bridge.truth(@bridge.get(v_saved, "routeReturn")) {
      @bridge.invoke(v_select_station.val, [
        @bridge.get(@bridge.get(v_saved, "routeReturn"), "focused"),
      ])
      |> ignore
    }
    @bridge.invoke(v_select_mode.val, [@bridge.get(v_saved, "mode")]) |> ignore
    @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
      @bridge.get(v_saved, "position"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_orbit.val, "target"), "copy", [
      @bridge.get(v_saved, "orbitTarget"),
    ])
    |> ignore
    ({
      v_yaw.val = @bridge.get(v_saved, "yaw")
      v_yaw.val
    })
    |> ignore
    ({
      v_pitch.val = @bridge.get(v_saved, "pitch")
      v_pitch.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode.val, @bridge.value("overview"))),
      ) {
      @bridge.call(v_orbit.val, "update", []) |> ignore
    }
    @bridge.call(@bridge.get(v_camera.val, "quaternion"), "copy", [
      @bridge.get(v_saved, "rotation"),
    ])
    |> ignore
    ({
      v_following.val = @bridge.get(v_saved, "following")
      v_following.val
    })
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
      v_following.val,
    ])
    |> ignore
    @bridge.invoke(v_set_inspection_controls.val, [@bridge.value(false)])
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("route-nav")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.remove(@bridge.get(v_stage.val, "dataset"), "machine") |> ignore
    @bridge.remove(@bridge.get(v_stage.val, "dataset"), "processStep") |> ignore
    @bridge.remove(@bridge.get(v_stage.val, "dataset"), "coverLift") |> ignore
    @bridge.remove(@bridge.get(v_stage.val, "dataset"), "processMotion")
    |> ignore
    @bridge.invoke(v_animate_fab.val, []) |> ignore
    @bridge.invoke(v_update_text.val, []) |> ignore
    @bridge.invoke(v_draw_lot_route.val, []) |> ignore
    if @bridge.truth(v_restore_focus) {
      if @bridge.truth(@bridge.get(v_saved, "routeReturn")) {
        let group_17362 : @bridge.V = @bridge.get(v_saved, "routeReturn")
        let v_control : @bridge.V = @bridge.get(group_17362, "control")
        let v_panel : @bridge.V = @bridge.get(group_17362, "panel")
        let v_scroll_top : @bridge.V = @bridge.get(group_17362, "scrollTop")
        let v_itinerary_top : @bridge.V = @bridge.get(
          group_17362, "itineraryTop",
        )
        @bridge.put(v_panel, "scrollTop", v_scroll_top) |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("itinerary")]),
          "scrollTop",
          v_itinerary_top,
        )
        |> ignore
        @bridge.call(v_control, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
      } else {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("open-tool")]),
          "focus",
          [@bridge.object([("preventScroll", @bridge.value(true))])],
        )
        |> ignore
      }
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_draw_inspection.val = @bridge.value((v_dt : @bridge.V) => {
    let v_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_17654 : @bridge.V = v_inspection.val
    let v_machine : @bridge.V = @bridge.get(group_17654, "machine")
    @bridge.put(
      v_inspection.val,
      "opening",
      if @bridge.truth(@bridge.get(v_reduced.val, "matches")) {
        @bridge.value(1)
      } else {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.add(
            @bridge.get(v_inspection.val, "opening"),
            @bridge.value(
              @bridge.number(v_dt) * @bridge.number(@bridge.value(2.3)),
            ),
          ),
        ])
      },
    )
    |> ignore
    let v_lift : @bridge.V = @bridge.invoke(v_ease.val, [
      @bridge.get(v_inspection.val, "opening"),
    ])
    let v_nx : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_inspection.val, "index"), @bridge.value(2)),
    )
    @bridge.call(
      @bridge.get(@bridge.get(v_machine, "cover"), "position"),
      "set",
      [
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1.28)))) *
          @bridge.number(v_lift),
        ),
        @bridge.value(
          @bridge.number(
            if @bridge.truth(v_nx) {
              @bridge.value(2.4)
            } else {
              @bridge.value(1.03)
            },
          ) *
          @bridge.number(v_lift),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1.04)))) *
          @bridge.number(v_lift),
        ),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_machine, "cover"), "rotation"),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(0.11)) * @bridge.number(v_lift),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_machine, "cover"),
      "visible",
      @bridge.alternative(@bridge.value(!@bridge.truth(v_nx)), () => {
        @bridge.value(@bridge.compare(v_lift, @bridge.value(0.9), "<"))
      }),
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(v_playing.val, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_inspection.val, "opening"),
              @bridge.value(1),
            ),
          )
        }),
      ) {
      @bridge.put(
        v_inspection.val,
        "time",
        @bridge.add(@bridge.get(v_inspection.val, "time"), v_dt),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_inspection.val, "time"),
            @bridge.add(v_chapter_duration.val, v_chapter_hold.val),
            ">=",
          ),
        ),
      ) {
      if @bridge.truth(@bridge.get(v_inspection.val, "sequence")) {
        let v_next : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(@bridge.get(v_inspection.val, "step"), @bridge.value(1)),
          ) %
          @bridge.number(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(bindings, "stations"),
                  @bridge.text(@bridge.get(v_inspection.val, "index")),
                ),
                "steps",
              ),
              "length",
            ),
          ),
        )
        @bridge.invoke(v_show_step.val, [v_next]) |> ignore
      } else {
        @bridge.put(v_inspection.val, "time", @bridge.value(0)) |> ignore
      }
    }
    let group_18266 : @bridge.V = v_inspection.val
    v_step.val = @bridge.get(group_18266, "step")
    let v_motion : @bridge.V = if @bridge.truth(
        @bridge.get(v_inspection.val, "still"),
      ) {
      if @bridge.truth(
          @bridge.and_then(v_nx, () => {
            @bridge.value(@bridge.equal(v_step.val, @bridge.value(0)))
          }),
        ) {
        @bridge.value(0.69)
      } else {
        @bridge.value(1)
      }
    } else {
      @bridge.invoke(v_ease.val, [
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.value(
            @bridge.number(@bridge.get(v_inspection.val, "time")) /
            @bridge.number(v_chapter_duration.val),
          ),
        ]),
      ])
    }
    @bridge.invoke(@bridge.get(bindings, "poseTool"), [
      v_machine,
      v_step.val,
      v_motion,
      @bridge.value(true),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "coverLift",
      @bridge.call(v_lift, "toFixed", [@bridge.value(3)]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "processMotion",
      @bridge.call(v_motion, "toFixed", [@bridge.value(3)]),
    )
    |> ignore
    @bridge.missing
  })
  v_frame_lot.val = @bridge.value(() => {
    let v_s : @bridge.V = @bridge.get(v_lot_states.val, @bridge.text(v_lot.val))
    @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [
      if @bridge.truth(@bridge.get(v_s, "packages")) {
        @bridge.value(6.91)
      } else {
        @bridge.get(v_s, "x")
      },
      if @bridge.truth(@bridge.get(v_s, "packages")) {
        @bridge.value(1.4)
      } else {
        @bridge.value(2.5)
      },
      if @bridge.truth(@bridge.get(v_s, "packages")) {
        @bridge.get(v_s, "packageZ")
      } else {
        @bridge.get(v_s, "z")
      },
    ])
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
        @bridge.get(v_orbit.val, "target"),
      ]),
      "add",
      [
        @bridge.call(
          @bridge.call(v_point.val, "set", [
            @bridge.value(9),
            @bridge.value(9),
            @bridge.value(11),
          ]),
          "multiplyScalar",
          [
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(0.9)) /
                @bridge.number(@bridge.get(v_camera.val, "aspect")),
              ),
            ]),
          ],
        ),
      ],
    )
    |> ignore
    @bridge.call(v_orbit.val, "update", []) |> ignore
    @bridge.missing
  })
  v_follow.val = @bridge.value(() => {
    let v_next : @bridge.V = @bridge.value(!@bridge.truth(v_following.val))
    if @bridge.truth(v_next) {
      @bridge.invoke(v_select_mode.val, [@bridge.value("overview")]) |> ignore
    }
    ({
      v_following.val = v_next
      v_following.val
    })
    |> ignore
    @bridge.invoke(v_set_pressed.val, [
      @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
      v_following.val,
    ])
    |> ignore
    if @bridge.truth(v_following.val) {
      @bridge.invoke(v_frame_lot.val, []) |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_draw_lot_route.val = @bridge.value(() => {
    let v_s : @bridge.V = @bridge.get(v_lot_states.val, @bridge.text(v_lot.val))
    if @bridge.truth(
        @bridge.value(!@bridge.equal(v_mode.val, @bridge.value("overview"))),
      ) {
      @bridge.put(v_transport_path.val, "visible", @bridge.value(false))
      |> ignore
      @bridge.put(v_lot_pin.val, "hidden", @bridge.value(true)) |> ignore
      return @bridge.missing
    }
    let v_points : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "remainingTransportPath"),
      [v_route.val, @bridge.get(v_runs.val, @bridge.text(v_lot.val)), v_s],
    )
    let mut v_count : @bridge.V = @bridge.value(0)
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_19187 = true
      while true {
        if first_19187 {
          first_19187 = false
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
              @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
            ),
          ) {
          break
        }
        let group_19231 : @bridge.V = @bridge.get(
          v_points,
          @bridge.text(
            @bridge.value(
              @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
            ),
          ),
        )
        let v_x : @bridge.V = @bridge.get(group_19231, "0")
        let v_y : @bridge.V = @bridge.get(group_19231, "1")
        let v_z : @bridge.V = @bridge.get(group_19231, "2")
        let group_19252 : @bridge.V = @bridge.get(v_points, @bridge.text(v_i))
        let v_next_x : @bridge.V = @bridge.get(group_19252, "0")
        let v_next_z : @bridge.V = @bridge.get(group_19252, "2")
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(v_next_x) - @bridge.number(v_x),
        )
        let v_dz : @bridge.V = @bridge.value(
          @bridge.number(v_next_z) - @bridge.number(v_z),
        )
        let v_length : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "hypot",
          [v_dx, v_dz],
        )
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_length, @bridge.value(1.0e-7), "<")),
          ) {
          continue
        }
        @bridge.call(@bridge.get(v_route_segment.val, "position"), "set", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_dx) / @bridge.number(@bridge.value(2)),
            ),
          ),
          v_y,
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(v_dz) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_route_segment.val, "rotation"),
          "y",
          @bridge.call(@bridge.global("Math"), "atan2", [v_dx, v_dz]),
        )
        |> ignore
        @bridge.put(@bridge.get(v_route_segment.val, "scale"), "z", v_length)
        |> ignore
        @bridge.call(v_route_segment.val, "updateMatrix", []) |> ignore
        @bridge.call(v_transport_path.val, "setMatrixAt", [
          {
            let prior = v_count
            ({
              v_count = @bridge.add(v_count, @bridge.value(1))
              v_count
            })
            |> ignore
            prior
          },
          @bridge.get(v_route_segment.val, "matrix"),
        ])
        |> ignore
      }
    }
    @bridge.put(
      v_transport_path.val,
      "visible",
      @bridge.value(@bridge.compare(v_count, @bridge.value(0), ">")),
    )
    |> ignore
    @bridge.put(v_transport_path.val, "count", v_count) |> ignore
    if @bridge.truth(v_count) {
      @bridge.put(
        @bridge.get(v_transport_path.val, "instanceMatrix"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.call(v_camera.val, "updateMatrixWorld", []) |> ignore
    @bridge.call(
      @bridge.call(v_point.val, "set", [
        if @bridge.truth(@bridge.get(v_s, "packages")) {
          @bridge.value(6.91)
        } else {
          @bridge.get(v_s, "x")
        },
        if @bridge.truth(@bridge.get(v_s, "packages")) {
          @bridge.value(1.67)
        } else {
          @bridge.value(4.48)
        },
        if @bridge.truth(@bridge.get(v_s, "packages")) {
          @bridge.get(v_s, "packageZ")
        } else {
          @bridge.get(v_s, "z")
        },
      ]),
      "project",
      [v_camera.val],
    )
    |> ignore
    let v_left : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.add(@bridge.get(v_point.val, "x"), @bridge.value(1)),
          ) *
          @bridge.number(@bridge.get(v_stage.val, "clientWidth")),
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    let v_top : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(@bridge.get(v_point.val, "y")),
            ),
          ) *
          @bridge.number(@bridge.get(v_stage.val, "clientHeight")),
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    @bridge.put(
      v_lot_pin.val,
      "hidden",
      @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point.val, "z"),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                    "<=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_point.val, "z"),
                      @bridge.value(1),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_left, @bridge.value(52), "<"))
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_left,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_stage.val, "clientWidth")) -
                    @bridge.number(@bridge.value(52)),
                  ),
                  ">",
                ),
              )
            },
          ),
          () => @bridge.value(@bridge.compare(v_top, @bridge.value(52), "<")),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              v_top,
              @bridge.value(
                @bridge.number(@bridge.get(v_stage.val, "clientHeight")) -
                @bridge.number(@bridge.value(8)),
              ),
              ">",
            ),
          )
        },
      ),
    )
    |> ignore
    if @bridge.truth(@bridge.get(v_lot_pin.val, "hidden")) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_lot_pin.val, "style"),
      "left",
      @bridge.add(
        @bridge.call(@bridge.global("Math"), "round", [v_left]),
        @bridge.value("px"),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_lot_pin.val, "style"),
      "top",
      @bridge.add(
        @bridge.call(@bridge.global("Math"), "round", [v_top]),
        @bridge.value("px"),
      ),
    )
    |> ignore
    @bridge.put(v_lot_pin.val, "hidden", @bridge.value(false)) |> ignore
    @bridge.missing
  })
  v_draw.val = @bridge.value((v_now : @bridge.V) => {
    ({
      v_frame.val = @bridge.value(0)
      v_frame.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(v_disposed.val, () => v_context_lost.val),
            () => @bridge.get(@bridge.global("document"), "hidden"),
          ),
          () => {
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("visit")]),
              "open",
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_dt : @bridge.V = if @bridge.truth(v_last_frame.val) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(0.05),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_now) - @bridge.number(v_last_frame.val),
            ),
          ) /
          @bridge.number(@bridge.value(1000)),
        ),
      ])
    } else {
      @bridge.value(0)
    }
    ({
      v_last_frame.val = v_now
      v_last_frame.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
      ) {
      @bridge.invoke(v_walk.val, [v_dt]) |> ignore
    }
    if @bridge.truth(v_inspection.val) {
      @bridge.invoke(v_draw_inspection.val, [v_dt]) |> ignore
    } else {
      if @bridge.truth(v_playing.val) {
        ({
          v_elapsed.val = @bridge.add(v_elapsed.val, v_dt)
          v_elapsed.val
        })
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "tickRoutes"), [
          v_route.val,
          v_runs.val,
          v_dt,
        ])
        |> ignore
      }
      @bridge.invoke(v_animate_fab.val, []) |> ignore
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility"))),
      ) {
      @bridge.call(@bridge.get(v_model.val, "facilities"), "tick", [
        v_elapsed.val,
        v_facility_system.val,
      ])
      |> ignore
    }
    if @bridge.truth(v_following.val) {
      let v_s : @bridge.V = @bridge.get(
        v_lot_states.val,
        @bridge.text(v_lot.val),
      )
      @bridge.call(
        @bridge.call(v_target.val, "copy", [@bridge.get(v_orbit.val, "target")]),
        "lerp",
        [
          @bridge.call(v_point.val, "set", [
            if @bridge.truth(@bridge.get(v_s, "packages")) {
              @bridge.value(6.91)
            } else {
              @bridge.get(v_s, "x")
            },
            if @bridge.truth(@bridge.get(v_s, "packages")) {
              @bridge.value(1.4)
            } else {
              @bridge.value(2.5)
            },
            if @bridge.truth(@bridge.get(v_s, "packages")) {
              @bridge.get(v_s, "packageZ")
            } else {
              @bridge.get(v_s, "z")
            },
          ]),
          @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "exp", [
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_dt))) *
                  @bridge.number(@bridge.value(5)),
                ),
              ]),
            ),
          ),
        ],
      )
      |> ignore
      @bridge.call(@bridge.get(v_camera.val, "position"), "add", [
        @bridge.call(@bridge.call(v_point.val, "copy", [v_target.val]), "sub", [
          @bridge.get(v_orbit.val, "target"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_orbit.val, "target"), "copy", [v_target.val])
      |> ignore
      @bridge.call(v_orbit.val, "update", []) |> ignore
    }
    @bridge.invoke(v_draw_lot_route.val, []) |> ignore
    @bridge.call(v_renderer.val, "render", [
      if @bridge.truth(v_inspection.val) {
        v_detail_scene.val
      } else {
        v_scene.val
      },
      v_camera.val,
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "camera",
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.get(v_camera.val, "position"), "toArray", []),
          "map",
          [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_value, "toFixed", [@bridge.value(3)])
            }),
          ],
        ),
        "join",
        [@bridge.value(",")],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "pods",
      @bridge.call(
        @bridge.call(v_lot_states.val, "map", [
          @bridge.value((v_s : @bridge.V) => {
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.call(@bridge.get(v_s, "x"), "toFixed", [
                      @bridge.value(2),
                    ]),
                    @bridge.value(","),
                  ),
                  @bridge.call(@bridge.get(v_s, "z"), "toFixed", [
                    @bridge.value(2),
                  ]),
                ),
                @bridge.value(","),
              ),
              @bridge.call(@bridge.get(v_s, "lowering"), "toFixed", [
                @bridge.value(2),
              ]),
            )
          }),
        ]),
        "join",
        [@bridge.value(";")],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "agentPositions",
      @bridge.call(
        @bridge.call(@bridge.get(v_model.val, "agents"), "map", [
          @bridge.value((v_a : @bridge.V) => {
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.get(v_a, "person"), "position"),
                "z",
              ),
              "toFixed",
              [@bridge.value(2)],
            )
          }),
        ]),
        "join",
        [@bridge.value(",")],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "workingWafers",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(
          @bridge.call(@bridge.get(v_model.val, "machines"), "filter", [
            @bridge.value((v_machine : @bridge.V) => {
              @bridge.get(@bridge.get(v_machine, "wafer"), "visible")
            }),
          ]),
          "length",
        ),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "facility",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility"))),
        ) {
        v_facility_deck.val
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "system",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode.val, @bridge.value("facility"))),
        ) {
        v_facility_system.val
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "drawCalls",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(
          @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
          "calls",
        ),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "triangles",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(
          @bridge.get(@bridge.get(v_renderer.val, "info"), "render"),
          "triangles",
        ),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "buffer",
      @bridge.add(
        @bridge.add(
          @bridge.get(@bridge.get(v_renderer.val, "domElement"), "width"),
          @bridge.value("x"),
        ),
        @bridge.get(@bridge.get(v_renderer.val, "domElement"), "height"),
      ),
    )
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(v_now) - @bridge.number(v_last_text.val),
              ),
              @bridge.value(220),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                v_active_visit.val,
                @bridge.get(
                  @bridge.get(v_lot_states.val, @bridge.text(v_lot.val)),
                  "destinationIndex",
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_update_text.val, []) |> ignore
      ({
        v_last_text.val = v_now
        v_last_text.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(v_playing.val, () => {
              @bridge.get(v_pressed.val, "size")
            }),
            () => @bridge.get(v_touches.val, "size"),
          ),
          () => {
            @bridge.and_then(v_inspection.val, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_inspection.val, "opening"),
                  @bridge.value(1),
                  "<",
                ),
              )
            })
          },
        ),
      ) {
      @bridge.invoke(v_invalidate.val, []) |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_frame.val))) {
      ({
        v_last_frame.val = @bridge.value(0)
        v_last_frame.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_bind.val = @bridge.value(() => {
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("walk")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_select_mode.val, [@bridge.value("walk")]) |> ignore
        @bridge.call(v_canvas.val, "focus", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("overview")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_select_mode.val, [@bridge.value("overview")])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("facility")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_select_facility.val, [@bridge.value("stack")])
      }),
    )
    |> ignore
    for item_22086 in @bridge.entries(@bridge.get(bindings, "decks")) {
      let v_deck : @bridge.V = item_22086
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("deck")]),
        "add",
        [
          @bridge.construct(@bridge.global("Option"), [
            @bridge.get(v_deck, "name"),
            @bridge.get(v_deck, "id"),
          ]),
        ],
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("deck")]),
      "onchange",
      @bridge.value(() => {
        @bridge.invoke(v_select_facility.val, [
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("deck")]),
            "value",
          ),
        ])
      }),
    )
    |> ignore
    for item_22216 in @bridge.entries(@bridge.get(bindings, "systems")) {
      let v_system : @bridge.V = item_22216
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(
        @bridge.get(v_button, "dataset"),
        "system",
        @bridge.get(v_system, "id"),
      )
      |> ignore
      @bridge.put(v_button, "textContent", @bridge.get(v_system, "name"))
      |> ignore
      @bridge.put(
        v_button,
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_select_facility.val, [
            @bridge.value("stack"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_facility_system.val,
                    @bridge.get(v_system, "id"),
                  ),
                ),
              ) {
              @bridge.value("")
            } else {
              @bridge.get(v_system, "id")
            },
          ])
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("systems")]),
        "append",
        [v_button],
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("reset")]),
      "onclick",
      @bridge.value(() => {
        ({
          v_following.val = @bridge.value(false)
          v_following.val
        })
        |> ignore
        @bridge.invoke(v_set_pressed.val, [
          @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.invoke(v_reset.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("pause")]),
      "onclick",
      @bridge.value(() => @bridge.invoke(v_pause.val, [v_playing.val])),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("open-tool")]),
      "onclick",
      @bridge.value(() => @bridge.invoke(v_open_inspection.val, [])),
    )
    |> ignore
    let v_visit : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("visit"),
    ])
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
      "onclick",
      @bridge.value(() => {
        let v_id : @bridge.V = @bridge.get(
          @bridge.get(v_stage.val, "dataset"),
          "machine",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(v_inspection.val)),
                () => @bridge.value(!@bridge.truth(v_id)),
              ),
              () => @bridge.get(v_visit, "open"),
            ),
          ) {
          return @bridge.missing
        }
        let v_child : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("iframe")],
        )
        @bridge.put(
          v_child,
          "title",
          @bridge.add(v_id, @bridge.value(" · 机械剖视")),
        )
        |> ignore
        @bridge.put(
          v_child,
          "src",
          @bridge.add(
            @bridge.value("./equipment.html?inspect="),
            @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
          ),
        )
        |> ignore
        let v_receive : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "origin"),
                    @bridge.get(@bridge.global("location"), "origin"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_event, "source"),
                      @bridge.get(v_child, "contentWindow"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "data"),
                  @bridge.value("moontown:cutaway-ready"),
                ),
              ),
            ) {
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("visit-close")]),
              "hidden",
              @bridge.value(true),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "data"),
                  @bridge.value("moontown:close-cutaway"),
                ),
              ),
            ) {
            @bridge.call(v_visit, "close", []) |> ignore
          }
          @bridge.missing
        })
        @bridge.invoke(@bridge.global("addEventListener"), [
          @bridge.value("message"),
          v_receive,
        ])
        |> ignore
        @bridge.call(v_visit, "addEventListener", [
          @bridge.value("close"),
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("removeEventListener"), [
              @bridge.value("message"),
              v_receive,
            ])
            |> ignore
            @bridge.call(v_child, "remove", []) |> ignore
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("visit-close")]),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            ({
              v_last_frame.val = @bridge.value(0)
              v_last_frame.val
            })
            |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
              "focus",
              [@bridge.object([("preventScroll", @bridge.value(true))])],
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.call(v_pressed.val, "clear", []) |> ignore
        @bridge.call(v_touches.val, "clear", []) |> ignore
        @bridge.call(v_visit, "append", [v_child]) |> ignore
        @bridge.call(v_visit, "showModal", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("visit-close")]),
      "onclick",
      @bridge.value(() => @bridge.call(v_visit, "close", [])),
    )
    |> ignore
    @bridge.put(
      v_lot_pin.val,
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_open_inspection.val, [
          @bridge.get(
            @bridge.get(v_lot_states.val, @bridge.text(v_lot.val)),
            "destinationIndex",
          ),
          v_lot_pin.val,
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-tool")]),
      "onclick",
      @bridge.value(() => @bridge.invoke(v_close_inspection.val, [])),
    )
    |> ignore
    let v_previous : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("route-prev"),
    ])
    let v_next : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("route-next"),
    ])
    @bridge.put(
      v_previous,
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_advance_inspection_visit.val, [
          @bridge.value(-@bridge.number(@bridge.value(1))),
          v_previous,
          v_next,
        ])
      }),
    )
    |> ignore
    @bridge.put(
      v_next,
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_advance_inspection_visit.val, [
          @bridge.value(1),
          v_next,
          v_previous,
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("play-cycle")]),
      "onclick",
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.get(
              @bridge.get(v_inspection.val, "machine"),
              "assemblyFocus",
            ),
          ) {
          @bridge.invoke(v_select_assembly.val, [@bridge.value("")]) |> ignore
        }
        @bridge.put(v_inspection.val, "sequence", @bridge.value(true)) |> ignore
        @bridge.invoke(v_show_step.val, [@bridge.value(0)]) |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_playing.val))) {
          @bridge.invoke(v_pause.val, [@bridge.value(false)]) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("assembly")]),
      "onchange",
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        @bridge.invoke(v_select_assembly.val, [
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("assembly")]),
            "value",
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("assembly")]),
                  "value",
                ),
              ),
            ),
          ) {
          @bridge.put(v_inspection.val, "sequence", @bridge.value(false))
          |> ignore
          @bridge.invoke(v_show_step.val, [
            @bridge.value(1),
            @bridge.value(true),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
      "onclick",
      v_follow.val,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("lot")]),
      "onchange",
      @bridge.value(() => {
        ({
          v_lot.val = @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("lot")]),
              "value",
            ),
          ])
          v_lot.val
        })
        |> ignore
        if @bridge.truth(v_following.val) {
          @bridge.invoke(v_frame_lot.val, []) |> ignore
        }
        @bridge.invoke(v_update_text.val, []) |> ignore
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
              () => @bridge.get(v_visit, "open"),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_visit, "close", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
              () => v_inspection.val,
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_close_inspection.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    for
      item_24816 in @bridge.entries(
        @bridge.call(v_lot_names.val, "entries", []),
      ) {
      let group_24826 : @bridge.V = item_24816
      let v_index : @bridge.V = @bridge.get(group_24826, "0")
      let v_name : @bridge.V = @bridge.get(group_24826, "1")
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("lot")]),
        "add",
        [
          @bridge.construct(@bridge.global("Option"), [
            v_name,
            @bridge.invoke(@bridge.global("String"), [v_index]),
          ]),
        ],
      )
      |> ignore
    }
    let mut v_section : @bridge.V = @bridge.value("")
    let mut v_list : @bridge.V = @bridge.missing
    for item_24932 in @bridge.entries(@bridge.call(v_route.val, "entries", [])) {
      let group_24942 : @bridge.V = item_24932
      let v_index : @bridge.V = @bridge.get(group_24942, "0")
      let v_visit : @bridge.V = @bridge.get(group_24942, "1")
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_visit, "section"), v_section),
          ),
        ) {
        ({
          v_section = @bridge.get(v_visit, "section")
          v_section
        })
        |> ignore
        let v_title : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("h3")],
        )
        @bridge.put(v_title, "textContent", v_section) |> ignore
        ({
          v_list = @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("ol"),
          ])
          v_list
        })
        |> ignore
        @bridge.put(v_list, "start", @bridge.add(v_index, @bridge.value(1)))
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("itinerary")]),
          "append",
          [v_title, v_list],
        )
        |> ignore
      }
      let v_step : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("li")],
      )
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_button, "textContent", @bridge.get(v_visit, "label"))
      |> ignore
      @bridge.put(
        v_button,
        "onclick",
        @bridge.value(() => @bridge.invoke(v_open_inspection.val, [v_index])),
      )
      |> ignore
      @bridge.call(v_step, "append", [v_button]) |> ignore
      @bridge.call(v_list, "append", [v_step]) |> ignore
      @bridge.call(v_itinerary_rows.val, "push", [v_step]) |> ignore
    }
    ({
      v_station_buttons.val = @bridge.call(
        @bridge.get(bindings, "stations"),
        "map",
        [
          @bridge.value((v_s : @bridge.V, v_index : @bridge.V) => {
            let v_button : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("button")],
            )
            let v_status : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("small")],
            )
            @bridge.call(v_button, "append", [
              @bridge.get(v_s, "name"),
              v_status,
            ])
            |> ignore
            @bridge.invoke(v_set_pressed.val, [v_button, @bridge.value(false)])
            |> ignore
            @bridge.put(
              v_button,
              "onclick",
              @bridge.value(() => {
                @bridge.invoke(v_choose_station.val, [
                  v_index,
                  @bridge.value(true),
                ])
              }),
            )
            |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("stations")]),
              "append",
              [v_button],
            )
            |> ignore
            return v_button
          }),
        ],
      )
      v_station_buttons.val
    })
    |> ignore
    let v_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.list([
        @bridge.value("KeyW"),
        @bridge.value("KeyA"),
        @bridge.value("KeyS"),
        @bridge.value("KeyD"),
        @bridge.value("ArrowLeft"),
        @bridge.value("ArrowRight"),
        @bridge.value("ArrowUp"),
        @bridge.value("ArrowDown"),
      ]),
    ])
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_event, "ctrlKey"), () => {
                @bridge.get(v_event, "metaKey")
              }),
              () => @bridge.get(v_event, "altKey"),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "code"), @bridge.value("Home")),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("reset")]),
            "click",
            [],
          )
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "code"),
                @bridge.value("Enter"),
              ),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_pick.val, [@bridge.value(0), @bridge.value(0)])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
              () => @bridge.call(v_keys, "has", [@bridge.get(v_event, "code")]),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_pressed.val, "add", [@bridge.get(v_event, "code")])
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("keyup"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_pressed.val, "delete", [@bridge.get(v_event, "code")])
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("blur"),
      @bridge.value(() => @bridge.call(v_pressed.val, "clear", [])),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("blur"),
      @bridge.value(() => {
        @bridge.call(v_pressed.val, "clear", []) |> ignore
        @bridge.call(v_touches.val, "clear", []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("pointerdown"),
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_e, "button"), @bridge.value(0)),
              ),
              () => @bridge.value(!@bridge.truth(@bridge.get(v_e, "isPrimary"))),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_canvas.val, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        ({
          v_pointer.val = @bridge.object([
            ("id", @bridge.get(v_e, "pointerId")),
            ("x", @bridge.get(v_e, "clientX")),
            ("y", @bridge.get(v_e, "clientY")),
            ("distance", @bridge.value(0)),
          ])
          v_pointer.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
          ) {
          @bridge.call(v_canvas.val, "setPointerCapture", [
            @bridge.get(v_e, "pointerId"),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("pointermove"),
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_pointer.val, "id"),
                @bridge.get(v_e, "pointerId"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_e, "clientX")) -
          @bridge.number(@bridge.get(v_pointer.val, "x")),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_e, "clientY")) -
          @bridge.number(@bridge.get(v_pointer.val, "y")),
        )
        @bridge.put(v_pointer.val, "x", @bridge.get(v_e, "clientX")) |> ignore
        @bridge.put(v_pointer.val, "y", @bridge.get(v_e, "clientY")) |> ignore
        @bridge.put(
          v_pointer.val,
          "distance",
          @bridge.add(
            @bridge.get(v_pointer.val, "distance"),
            @bridge.call(@bridge.global("Math"), "hypot", [v_dx, v_dy]),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode.val, @bridge.value("walk"))),
          ) {
          ({
            v_yaw.val = @bridge.value(
              @bridge.number(v_yaw.val) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_dx) * @bridge.number(@bridge.value(0.0042)),
                ),
              ),
            )
            v_yaw.val
          })
          |> ignore
          ({
            v_pitch.val = @bridge.invoke(v_clamp.val, [
              @bridge.value(
                @bridge.number(v_pitch.val) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_dy) * @bridge.number(@bridge.value(0.0042)),
                  ),
                ),
              ),
              @bridge.value(-@bridge.number(@bridge.value(1.23))),
              @bridge.value(1.23),
            ])
            v_pitch.val
          })
          |> ignore
          @bridge.invoke(v_orientation.val, []) |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("pointerup"),
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_pointer.val, "id"),
                @bridge.get(v_e, "pointerId"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_pointer.val, "distance"),
                @bridge.value(6),
                "<",
              ),
            ),
          ) {
          let v_bounds : @bridge.V = @bridge.call(
            v_canvas.val,
            "getBoundingClientRect",
            [],
          )
          @bridge.invoke(v_pick.val, [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_e, "clientX")) -
                          @bridge.number(@bridge.get(v_bounds, "left")),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_bounds, "width")),
                ),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_e, "clientY")) -
                          @bridge.number(@bridge.get(v_bounds, "top")),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_bounds, "height")),
                ),
              ),
            ),
          ])
          |> ignore
        }
        ({
          v_pointer.val = @bridge.null_value
          v_pointer.val
        })
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    for
      item_27365 in @bridge.entries(
        @bridge.list([
          @bridge.value("pointercancel"),
          @bridge.value("lostpointercapture"),
        ]),
      ) {
      let v_type : @bridge.V = item_27365
      @bridge.call(v_canvas.val, "addEventListener", [
        v_type,
        @bridge.value(() => {
          ({
            v_pointer.val = @bridge.null_value
            v_pointer.val
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
    }
    for
      item_27475 in @bridge.entries(
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("motion")]),
          "querySelectorAll",
          [@bridge.value("button")],
        ),
      ) {
      let v_button : @bridge.V = item_27475
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("pointerdown"),
        @bridge.value((v_e : @bridge.V) => {
          @bridge.call(v_e, "preventDefault", []) |> ignore
          @bridge.call(v_button, "setPointerCapture", [
            @bridge.get(v_e, "pointerId"),
          ])
          |> ignore
          @bridge.call(v_touches.val, "set", [
            @bridge.get(v_e, "pointerId"),
            @bridge.get(@bridge.get(v_button, "dataset"), "move"),
          ])
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      for
        item_27724 in @bridge.entries(
          @bridge.list([
            @bridge.value("pointerup"),
            @bridge.value("pointercancel"),
            @bridge.value("lostpointercapture"),
          ]),
        ) {
        let v_type : @bridge.V = item_27724
        @bridge.call(v_button, "addEventListener", [
          v_type,
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_touches.val, "delete", [
              @bridge.get(v_e, "pointerId"),
            ])
          }),
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.global("parent"), @bridge.global("self")),
        ),
      ) {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("gallery")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("return")]),
        "hidden",
        @bridge.value(false),
      )
      |> ignore
      let v_leave : @bridge.V = @bridge.value(() => {
        @bridge.call(@bridge.global("parent"), "postMessage", [
          @bridge.value("moontown:close-fab"),
          @bridge.get(@bridge.global("location"), "origin"),
        ])
      })
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("return")]),
        "onclick",
        v_leave,
      )
      |> ignore
      @bridge.call(@bridge.global("document"), "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Escape"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_event, "defaultPrevented")),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_leave, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(@bridge.global("parent"), "postMessage", [
        @bridge.value("moontown:fab-controls-ready"),
        @bridge.get(@bridge.global("location"), "origin"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      @bridge.value(() => {
        @bridge.call(v_pressed.val, "clear", []) |> ignore
        @bridge.call(v_touches.val, "clear", []) |> ignore
        ({
          v_last_frame.val = @bridge.value(0)
          v_last_frame.val
        })
        |> ignore
        if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
          @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_frame.val])
          |> ignore
          ({
            v_frame.val = @bridge.value(0)
            v_frame.val
          })
          |> ignore
        } else {
          @bridge.invoke(v_invalidate.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_reduced.val, "addEventListener", [
      @bridge.value("change"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_event, "matches")) {
          ({
            v_following.val = @bridge.value(false)
            v_following.val
          })
          |> ignore
          @bridge.invoke(v_set_pressed.val, [
            @bridge.invoke(v__dollar.val, [@bridge.value("follow")]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.invoke(v_pause.val, [@bridge.value(true)]) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("webglcontextlost"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        ({
          v_context_lost.val = @bridge.value(true)
          v_context_lost.val
        })
        |> ignore
        @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_frame.val])
        |> ignore
        ({
          v_frame.val = @bridge.value(0)
          v_frame.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
          "textContent",
          @bridge.value("图形上下文丢失，请重新打开。"),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_canvas.val, "addEventListener", [
      @bridge.value("webglcontextrestored"),
      @bridge.value(() => {
        ({
          v_context_lost.val = @bridge.value(false)
          v_context_lost.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        ({
          v_last_frame.val = @bridge.value(0)
          v_last_frame.val
        })
        |> ignore
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("pagehide"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_event, "persisted")) {
          return @bridge.missing
        }
        ({
          v_disposed.val = @bridge.value(true)
          v_disposed.val
        })
        |> ignore
        @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_frame.val])
        |> ignore
        @bridge.call(v_resize_observer.val, "disconnect", []) |> ignore
        @bridge.call(v_orbit.val, "dispose", []) |> ignore
        @bridge.call(v_renderer.val, "dispose", []) |> ignore
        @bridge.call(@bridge.get(v_transport_path.val, "geometry"), "dispose", [])
        |> ignore
        @bridge.call(@bridge.get(v_transport_path.val, "material"), "dispose", [])
        |> ignore
        @bridge.call(v_transport_path.val, "dispose", []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_start.val = @bridge.value(() => {
    @bridge.invoke(@bridge.get(bindings, "initViewerUI"), []) |> ignore
    ({
      v_renderer.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "WebGLRenderer"),
        [
          @bridge.object([
            ("canvas", v_canvas.val),
            (
              "antialias",
              @bridge.value(
                !@bridge.truth(@bridge.get(bindings, "compactGraphics")),
              ),
            ),
            ("powerPreference", @bridge.value("high-performance")),
          ]),
        ],
      )
      v_renderer.val
    })
    |> ignore
    @bridge.put(
      v_renderer.val,
      "toneMapping",
      @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
    )
    |> ignore
    @bridge.put(v_renderer.val, "toneMappingExposure", @bridge.value(1.07))
    |> ignore
    ({
      v_scene.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
        [],
      )
      v_scene.val
    })
    |> ignore
    @bridge.put(
      v_scene.val,
      "background",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Color"), [
        @bridge.value(13099494),
      ]),
    )
    |> ignore
    @bridge.put(
      v_scene.val,
      "fog",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Fog"), [
        @bridge.value(14019051),
        @bridge.value(60),
        @bridge.value(130),
      ]),
    )
    |> ignore
    @bridge.call(v_scene.val, "add", [
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
        [@bridge.value(14808575), @bridge.value(11910323), @bridge.value(2.25)],
      ),
    ])
    |> ignore
    let v_key : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
      [@bridge.value(16774628), @bridge.value(2.1)],
    )
    @bridge.call(@bridge.get(v_key, "position"), "set", [
      @bridge.value(-@bridge.number(@bridge.value(7))),
      @bridge.value(16),
      @bridge.value(7),
    ])
    |> ignore
    @bridge.call(v_scene.val, "add", [v_key]) |> ignore
    let v_fill : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
      [@bridge.value(9947871), @bridge.value(0.65)],
    )
    @bridge.call(@bridge.get(v_fill, "position"), "set", [
      @bridge.value(9),
      @bridge.value(6),
      @bridge.value(-@bridge.number(@bridge.value(7))),
    ])
    |> ignore
    @bridge.call(v_scene.val, "add", [v_fill]) |> ignore
    ({
      v_detail_scene.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
        [],
      )
      v_detail_scene.val
    })
    |> ignore
    @bridge.put(
      v_detail_scene.val,
      "background",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Color"), [
        @bridge.value(14740719),
      ]),
    )
    |> ignore
    @bridge.put(
      v_detail_scene.val,
      "fog",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Fog"), [
        @bridge.get(v_detail_scene.val, "background"),
        @bridge.value(11),
        @bridge.value(38),
      ]),
    )
    |> ignore
    for item_29940 in @bridge.entries(@bridge.get(v_scene.val, "children")) {
      let v_light : @bridge.V = item_29940
      @bridge.call(v_detail_scene.val, "add", [
        @bridge.call(v_light, "clone", []),
      ])
      |> ignore
    }
    let v_floor : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [@bridge.value(180), @bridge.value(180)],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value(13885666)),
              ("roughness", @bridge.value(0.84)),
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
    @bridge.call(v_detail_scene.val, "add", [v_floor]) |> ignore
    ({
      v_model.val = @bridge.invoke(@bridge.get(bindings, "buildFab"), [])
      v_model.val
    })
    |> ignore
    @bridge.call(v_scene.val, "add", [@bridge.get(v_model.val, "root")])
    |> ignore
    let v_geometry : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
      [@bridge.value(0.24), @bridge.value(0.032), @bridge.value(1)],
    )
    let v_material : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(16758863)),
          ("toneMapped", @bridge.value(false)),
        ]),
      ],
    )
    ({
      v_transport_path.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
        [v_geometry, v_material, @bridge.value(5)],
      )
      v_transport_path.val
    })
    |> ignore
    @bridge.call(
      @bridge.get(v_transport_path.val, "instanceMatrix"),
      "setUsage",
      [@bridge.get(@bridge.get(bindings, "Rend"), "DynamicDrawUsage")],
    )
    |> ignore
    @bridge.put(v_transport_path.val, "frustumCulled", @bridge.value(false))
    |> ignore
    @bridge.call(v_scene.val, "add", [v_transport_path.val]) |> ignore
    ({
      v_camera.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "PerspectiveCamera"),
        [
          @bridge.value(64),
          @bridge.value(1),
          @bridge.value(0.07),
          @bridge.value(170),
        ],
      )
      v_camera.val
    })
    |> ignore
    ({
      v_orbit.val = @bridge.construct(@bridge.get(bindings, "OrbitControls"), [
        v_camera.val,
        v_canvas.val,
      ])
      v_orbit.val
    })
    |> ignore
    @bridge.put(v_orbit.val, "minDistance", @bridge.value(3)) |> ignore
    @bridge.put(v_orbit.val, "maxDistance", @bridge.value(95)) |> ignore
    @bridge.put(
      v_orbit.val,
      "maxPolarAngle",
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
        @bridge.number(@bridge.value(0.49)),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_orbit.val, "target"), "set", [
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.call(v_orbit.val, "addEventListener", [
      @bridge.value("change"),
      v_invalidate.val,
    ])
    |> ignore
    @bridge.invoke(v_bind.val, []) |> ignore
    let v_resize : @bridge.V = @bridge.value(() => {
      let v_w : @bridge.V = @bridge.get(v_stage.val, "clientWidth")
      let v_h : @bridge.V = @bridge.get(v_stage.val, "clientHeight")
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_w)), () => {
            @bridge.value(!@bridge.truth(v_h))
          }),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(@bridge.get(bindings, "resizeScene"), [
        v_renderer.val,
        v_w,
        v_h,
        @bridge.value(1.5),
      ])
      |> ignore
      @bridge.put(
        v_camera.val,
        "aspect",
        @bridge.value(@bridge.number(v_w) / @bridge.number(v_h)),
      )
      |> ignore
      @bridge.invoke(v_update_projection.val, []) |> ignore
      @bridge.invoke(v_invalidate.val, []) |> ignore
      @bridge.missing
    })
    ({
      v_resize_observer.val = @bridge.construct(
        @bridge.global("ResizeObserver"),
        [v_resize],
      )
      v_resize_observer.val
    })
    |> ignore
    @bridge.call(v_resize_observer.val, "observe", [v_stage.val]) |> ignore
    @bridge.invoke(v_resize, []) |> ignore
    @bridge.invoke(v_select_mode.val, [@bridge.value("walk")]) |> ignore
    @bridge.invoke(v_pause.val, [@bridge.value(!@bridge.truth(v_playing.val))])
    |> ignore
    @bridge.invoke(v_animate_fab.val, []) |> ignore
    @bridge.invoke(v_update_text.val, []) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_stage.val, "dataset"),
      "ready",
      @bridge.value("true"),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.global("parent"), @bridge.global("self")),
        ),
      ) {
      @bridge.call(v_canvas.val, "focus", [
        @bridge.object([("preventScroll", @bridge.value(true))]),
      ])
      |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_lot_names.val = @bridge.list([
    @bridge.value("WY-0241"),
    @bridge.value("WY-0242"),
    @bridge.value("WY-0243"),
  ])
  v_route.val = @bridge.invoke(@bridge.get(bindings, "makeRoute"), [
    @bridge.get(bindings, "stations"),
  ])
  v_runs.val = @bridge.invoke(@bridge.get(bindings, "startLots"), [v_route.val])
  v_reduced.val = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(prefers-reduced-motion: reduce)"),
  ])
  v__dollar.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [
      @bridge.add(@bridge.value("fab-"), v_id),
    ])
  })
  v_canvas.val = @bridge.invoke(v__dollar.val, [@bridge.value("canvas")])
  v_stage.val = @bridge.invoke(v__dollar.val, [@bridge.value("stage")])
  v_lot_pin.val = @bridge.invoke(v__dollar.val, [@bridge.value("lot-pin")])
  v_pressed.val = @bridge.construct(@bridge.global("Set"), [])
  v_touches.val = @bridge.construct(@bridge.global("Map"), [])
  v_point.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [],
  )
  v_target.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [],
  )
  v_movement.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [],
  )
  v_view_euler.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Euler"),
    [@bridge.value(0), @bridge.value(0), @bridge.value(0), @bridge.value("YXZ")],
  )
  v_ray.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Raycaster"),
    [],
  )
  v_mouse.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector2"),
    [],
  )
  v_route_segment.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Object3D"),
    [],
  )
  v_clamp.val = @bridge.get(
    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
    "clamp",
  )
  v_lerp.val = @bridge.get(
    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
    "lerp",
  )
  v_ease.val = @bridge.value((v_t : @bridge.V) => {
    @bridge.value(
      @bridge.number(@bridge.value(@bridge.number(v_t) * @bridge.number(v_t))) *
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(3)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_t),
            ),
          ),
        ),
      ),
    )
  })
  v_chapter_duration.val = @bridge.value(2.6)
  v_chapter_hold.val = @bridge.value(0.55)
  v_chapter_views.val = @bridge.object([
    (
      "ST-01",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(1.37),
          @bridge.value(-@bridge.number(@bridge.value(0.66))),
          @bridge.value(5.9),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
          @bridge.value(1.99),
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(6.5),
        ]),
        @bridge.list([
          @bridge.value(0.24),
          @bridge.value(2.3),
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(5.9),
        ]),
      ]),
    ),
    (
      "DP-02",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(1.37),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(5.2),
        ]),
        @bridge.list([
          @bridge.value(0.53),
          @bridge.value(1.6),
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
          @bridge.value(5.3),
        ]),
        @bridge.list([
          @bridge.value(0.02),
          @bridge.value(1.35),
          @bridge.value(-@bridge.number(@bridge.value(0.71))),
          @bridge.value(5.1),
        ]),
      ]),
    ),
    (
      "ET-04",
      @bridge.list([
        @bridge.list([
          @bridge.value(0.18),
          @bridge.value(1.44),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(5),
        ]),
        @bridge.list([
          @bridge.value(0.64),
          @bridge.value(1.69),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(5.2),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.81))),
          @bridge.value(1.53),
          @bridge.value(0.06),
          @bridge.value(3.7),
        ]),
      ]),
    ),
    (
      "IN-05",
      @bridge.list([
        @bridge.list([
          @bridge.value(0.51),
          @bridge.value(1.44),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(5.1),
        ]),
        @bridge.list([
          @bridge.value(0.66),
          @bridge.value(1.61),
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(3.8),
        ]),
        @bridge.list([
          @bridge.value(0.93),
          @bridge.value(1.56),
          @bridge.value(-@bridge.number(@bridge.value(0.13))),
          @bridge.value(4.4),
        ]),
      ]),
    ),
    (
      "TE-06",
      @bridge.list([
        @bridge.list([
          @bridge.value(0.62),
          @bridge.value(1.36),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(4.8),
        ]),
        @bridge.list([
          @bridge.value(0.67),
          @bridge.value(1.51),
          @bridge.value(-@bridge.number(@bridge.value(0.66))),
          @bridge.value(3.8),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
          @bridge.value(1.66),
          @bridge.value(-@bridge.number(@bridge.value(0.68))),
          @bridge.value(5.6),
        ]),
      ]),
    ),
    (
      "WC-07",
      @bridge.list([
        @bridge.list([
          @bridge.value(0.16),
          @bridge.value(1.31),
          @bridge.value(-@bridge.number(@bridge.value(0.68))),
          @bridge.value(5.2),
        ]),
        @bridge.list([
          @bridge.value(0.66),
          @bridge.value(1.45),
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(4.3),
        ]),
        @bridge.list([
          @bridge.value(0.71),
          @bridge.value(1.36),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(4.2),
        ]),
      ]),
    ),
    (
      "CT-08",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(1.39),
          @bridge.value(-@bridge.number(@bridge.value(0.59))),
          @bridge.value(4.3),
        ]),
        @bridge.list([
          @bridge.value(0.13),
          @bridge.value(1.51),
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
          @bridge.value(5.3),
        ]),
        @bridge.list([
          @bridge.value(0.84),
          @bridge.value(1.38),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(4.3),
        ]),
      ]),
    ),
    (
      "IM-09",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.16))),
          @bridge.value(1.83),
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
          @bridge.value(4.4),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.28))),
          @bridge.value(1.7),
          @bridge.value(-@bridge.number(@bridge.value(0.79))),
          @bridge.value(5),
        ]),
        @bridge.list([
          @bridge.value(0.47),
          @bridge.value(1.41),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(4.7),
        ]),
      ]),
    ),
    (
      "CP-10",
      @bridge.list([
        @bridge.list([
          @bridge.value(0.63),
          @bridge.value(1.43),
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(4.5),
        ]),
        @bridge.list([
          @bridge.value(0.58),
          @bridge.value(1.4),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(4.6),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(1.33),
          @bridge.value(-@bridge.number(@bridge.value(0.68))),
          @bridge.value(4.3),
        ]),
      ]),
    ),
    (
      "PK-11",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          @bridge.value(1.36),
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(4.6),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(1.48),
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(4.4),
        ]),
        @bridge.list([
          @bridge.value(0.12),
          @bridge.value(1.47),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(5.8),
        ]),
      ]),
    ),
    (
      "FT-12",
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.58))),
          @bridge.value(1.43),
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          @bridge.value(5),
        ]),
        @bridge.list([
          @bridge.value(0.06),
          @bridge.value(1.43),
          @bridge.value(-@bridge.number(@bridge.value(0.74))),
          @bridge.value(4.7),
        ]),
        @bridge.list([
          @bridge.value(0.47),
          @bridge.value(1.43),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(5.1),
        ]),
      ]),
    ),
  ])
  v_frame.val = @bridge.value(0)
  v_last_frame.val = @bridge.value(0)
  v_elapsed.val = @bridge.value(0)
  v_last_text.val = @bridge.value(-@bridge.number(@bridge.value(1)))
  v_mode.val = @bridge.value("walk")
  v_playing.val = @bridge.value(
    !@bridge.truth(@bridge.get(v_reduced.val, "matches")),
  )
  v_following.val = @bridge.value(false)
  v_focused.val = @bridge.value(-@bridge.number(@bridge.value(1)))
  v_lot.val = @bridge.value(0)
  v_itinerary_rows.val = @bridge.list([])
  v_active_visit.val = @bridge.value(-@bridge.number(@bridge.value(1)))
  v_inspection.val = @bridge.null_value
  v_detail_scene.val = @bridge.missing
  v_facility_deck.val = @bridge.value("stack")
  v_facility_system.val = @bridge.value("")
  v_yaw.val = @bridge.value(0)
  v_pitch.val = @bridge.value(0)
  v_pointer.val = @bridge.null_value
  v_scene.val = @bridge.missing
  v_renderer.val = @bridge.missing
  v_camera.val = @bridge.missing
  v_orbit.val = @bridge.missing
  v_model.val = @bridge.missing
  v_transport_path.val = @bridge.missing
  v_station_buttons.val = @bridge.list([])
  v_lot_states.val = @bridge.list([])
  v_tool_states.val = @bridge.list([])
  v_disposed.val = @bridge.value(false)
  v_context_lost.val = @bridge.value(false)
  v_resize_observer.val = @bridge.missing
  match
    @bridge.attempt(() => {
      @bridge.invoke(v_start.val, []) |> ignore
      None
    }) {
    Ok(Some(result)) => return result
    Ok(None) => ()
    Err(failure) => {
      let v_error : @bridge.V = failure
      @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
        "hidden",
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("loading")]),
        "textContent",
        @bridge.value(
          "无法载入晶圆厂，请检查三维图形支持后重试。",
        ),
      )
      |> ignore
    }
  }
  @bridge.object([])
}
