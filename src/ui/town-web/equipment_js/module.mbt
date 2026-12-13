///|
/// src/ui/landmark-studio/web/equipment.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_environment : Ref[@bridge.V] = Ref(@bridge.missing)
  v_environment.val = @bridge.value((v_background : @bridge.V) => {
    let v_scene : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
      [],
    )
    @bridge.put(
      v_scene,
      "background",
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Color"), [
        v_background,
      ]),
    )
    |> ignore
    let v_sun : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
      [@bridge.value(16773592), @bridge.value(2.25)],
    )
    @bridge.call(@bridge.get(v_sun, "position"), "set", [
      @bridge.value(-@bridge.number(@bridge.value(25))),
      @bridge.value(38),
      @bridge.value(20),
    ])
    |> ignore
    @bridge.call(v_scene, "add", [
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
        [@bridge.value(15661311), @bridge.value(10398609), @bridge.value(2)],
      ),
      v_sun,
    ])
    |> ignore
    return v_scene
  })
  let v_get : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [
      @bridge.add(@bridge.value("equipment-"), v_id),
    ])
  })
  let v_stage : @bridge.V = @bridge.invoke(v_get, [@bridge.value("stage")])
  let v_canvas : @bridge.V = @bridge.invoke(v_get, [@bridge.value("canvas")])
  let v_markers : @bridge.V = @bridge.invoke(v_get, [@bridge.value("markers")])
  let v_reduced_motion : @bridge.V = @bridge.get(
    @bridge.invoke(@bridge.global("matchMedia"), [
      @bridge.value("(prefers-reduced-motion: reduce)"),
    ]),
    "matches",
  )
  @bridge.invoke(@bridge.get(bindings, "initViewerUI"), []) |> ignore
  match
    @bridge.attempt(() => {
      let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_visit_room : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_campus_scene : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_campus : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workshop_scene : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workshop : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_equipment_record : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_room : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_world : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_view : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_time : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_playing : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_following : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_current_step : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workshop_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_applied_hash : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_camera_goal : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_frame_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_last_frame : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_inspection_pending : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_inspected_models : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_keys : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_angle : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_projected : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_point : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_controls : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_room_buttons : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_campus_markers : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workshop_markers : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_step_buttons : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_marker : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_select_room : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_set_orbit : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_set_wide : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_frame_step : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_begin_walk : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_set_view : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_load_workshop : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workshop_hash : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_bind_workshop : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_show_workshop : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_show_campus : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_set_playing : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_seek : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_update_production : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_equipment_record : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_update_equipment_record : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_coordinates : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_reference_link : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_replay : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_aim_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_aim_inspection_shell : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_update_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_play_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_set_inspection_shell : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_select_assembly : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_choose_operation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_open_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_close_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_move : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_walk : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_last_width : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_last_height : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_last_ratio : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_place_markers : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_visit_ready : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
      v_marker.val = @bridge.value((
        v_name : @bridge.V,
        v_position : @bridge.V,
        v_action : @bridge.V,
      ) => {
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "textContent", v_name) |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("click"),
          v_action,
        ])
        |> ignore
        return @bridge.object([("button", v_button), ("position", v_position)])
      })
      v_select_room.val = @bridge.value((
        v_entry : @bridge.V,
        v_focus : @bridge.V,
      ) => {
        ({
          v_room.val = v_entry
          v_room.val
        })
        |> ignore
        @bridge.call(v_campus_markers.val, "forEach", [
          @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
            @bridge.call(@bridge.get(v_item, "button"), "setAttribute", [
              @bridge.value("aria-pressed"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_campus.val, "rooms"),
                      @bridge.text(v_index),
                    ),
                    v_entry,
                  ),
                ),
              ]),
            ])
          }),
        ])
        |> ignore
        for item_3835 in @bridge.entries(v_room_buttons.val) {
          let group_3846 : @bridge.V = item_3835
          let v_id : @bridge.V = @bridge.get(group_3846, "0")
          let v_button : @bridge.V = @bridge.get(group_3846, "1")
          @bridge.call(v_button, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(@bridge.equal(v_id, @bridge.get(v_entry, "id"))),
            ]),
          ])
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("room-name")]),
          "textContent",
          @bridge.get(v_entry, "name"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("room-work")]),
          "textContent",
          @bridge.get(v_entry, "work"),
        )
        |> ignore
        if @bridge.truth(v_focus) {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk"))),
            ) {
            @bridge.invoke(v_begin_walk.val, [
              @bridge.get(v_entry, "position"),
              @bridge.value(true),
            ])
            |> ignore
          } else {
            let v_aim : @bridge.V = @bridge.call(
              @bridge.get(v_entry, "position"),
              "clone",
              [],
            )
            @bridge.put(v_aim, "y", @bridge.value(0.7)) |> ignore
            @bridge.invoke(v_set_orbit.val, [
              v_aim,
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [@bridge.value(8), @bridge.value(11), @bridge.value(13)],
              ),
              @bridge.value(true),
            ])
            |> ignore
          }
        }
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_set_orbit.val = @bridge.value((
        v_target : @bridge.V,
        v_offset : @bridge.V,
        v_smooth : @bridge.V,
      ) => {
        @bridge.put(v_controls.val, "enabled", @bridge.value(true)) |> ignore
        let v_destination : @bridge.V = @bridge.call(
          @bridge.call(v_target, "clone", []),
          "add",
          [v_offset],
        )
        if @bridge.truth(
            @bridge.and_then(v_smooth, () => {
              @bridge.value(!@bridge.truth(v_reduced_motion))
            }),
          ) {
          ({
            v_camera_goal.val = @bridge.object([
              ("target", v_target),
              ("destination", v_destination),
            ])
            v_camera_goal.val
          })
          |> ignore
        } else {
          ({
            v_camera_goal.val = @bridge.missing
            v_camera_goal.val
          })
          |> ignore
          @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
            v_destination,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [v_target])
          |> ignore
          @bridge.call(v_controls.val, "update", []) |> ignore
        }
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_set_wide.val = @bridge.value((v_smooth : @bridge.V) => {
        let v_offset : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
          ) {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(43), @bridge.value(57), @bridge.value(68)],
          )
        } else {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(18), @bridge.value(24), @bridge.value(38)],
          )
        }
        let v_aim : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
          ) {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.value(2.6),
              @bridge.value(-@bridge.number(@bridge.value(2.4))),
              @bridge.value(5.5),
            ],
          )
        } else {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [],
          )
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_camera.val, "aspect"),
                @bridge.value(1.2),
                "<",
              ),
            ),
          ) {
          @equipment_shapes.dispatch_normalize(v_offset, "multiplyScalar", [
            @bridge.value(
              @bridge.number(@bridge.value(1.2)) /
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.get(v_camera.val, "aspect"),
                  @bridge.value(0.55),
                ]),
              ),
            ),
          ])
          |> ignore
        }
        @bridge.invoke(v_set_orbit.val, [v_aim, v_offset, v_smooth]) |> ignore
        @bridge.missing
      })
      v_frame_step.val = @bridge.value((
        v_index : @bridge.V,
        v_smooth : @bridge.V,
      ) => {
        let v_aim : @bridge.V = @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_workshop.val, "stages"),
              @bridge.text(v_index),
            ),
            "position",
          ),
          "clone",
          [],
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk"))),
          ) {
          @bridge.invoke(v_begin_walk.val, [v_aim, @bridge.value(false)])
          |> ignore
        } else {
          let v_offset : Ref[@bridge.V] = Ref(@bridge.missing)
          v_offset.val = @bridge.or_else(
            @bridge.method_if(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_workshop.val, "stages"),
                  @bridge.text(v_index),
                ),
                "offset",
              ),
              "clone",
              [],
            ),
            () => {
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [@bridge.value(4.5), @bridge.value(2.8), @bridge.value(10.5)],
              )
            },
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_camera.val, "aspect"),
                  @bridge.value(1.05),
                  "<",
                ),
              ),
            ) {
            @equipment_shapes.dispatch_normalize(
              v_offset.val,
              "multiplyScalar",
              [
                @bridge.value(
                  @bridge.number(@bridge.value(1.05)) /
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.get(v_camera.val, "aspect"),
                      @bridge.value(0.55),
                    ]),
                  ),
                ),
              ],
            )
            |> ignore
          }
          @bridge.invoke(v_set_orbit.val, [v_aim, v_offset.val, v_smooth])
          |> ignore
        }
        @bridge.missing
      })
      v_begin_walk.val = @bridge.value((
        v_aim : @bridge.V,
        v_in_campus : @bridge.V,
      ) => {
        ({
          v_camera_goal.val = @bridge.missing
          v_camera_goal.val
        })
        |> ignore
        @bridge.put(v_controls.val, "enabled", @bridge.value(false)) |> ignore
        @bridge.call(@bridge.get(v_camera.val, "position"), "set", [
          @bridge.get(v_aim, "x"),
          @bridge.value(1.64),
          if @bridge.truth(v_in_campus) {
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(24),
              @bridge.add(@bridge.get(v_aim, "z"), @bridge.value(7)),
            ])
          } else {
            @bridge.value(6)
          },
        ])
        |> ignore
        @bridge.call(v_camera.val, "lookAt", [
          @bridge.get(v_aim, "x"),
          @bridge.get(v_aim, "y"),
          @bridge.get(v_aim, "z"),
        ])
        |> ignore
        @bridge.call(v_angle.val, "setFromQuaternion", [
          @bridge.get(v_camera.val, "quaternion"),
          @bridge.value("YXZ"),
        ])
        |> ignore
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_set_view.val = @bridge.value((v_next : @bridge.V) => {
        ({
          v_view.val = v_next
          v_view.val
        })
        |> ignore
        @bridge.call(v_keys.val, "clear", []) |> ignore
        ({
          v_following.val = @bridge.value(false)
          v_following.val
        })
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("overview")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(v_view.val, @bridge.value("overview")),
              ),
            ]),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("walk")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk"))),
            ]),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("move")]),
          "hidden",
          @bridge.value(!@bridge.equal(v_view.val, @bridge.value("walk"))),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("hint")]),
          "hidden",
          @bridge.value(!@bridge.equal(v_view.val, @bridge.value("walk"))),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk"))),
          ) {
          let v_anchor : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
            ) {
            @bridge.get(v_room.val, "position")
          } else {
            @bridge.get(
              @bridge.get(
                @bridge.get(v_workshop.val, "stages"),
                @bridge.text(v_current_step.val),
              ),
              "position",
            )
          }
          @bridge.invoke(v_begin_walk.val, [
            v_anchor,
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
          ])
          |> ignore
          @bridge.call(v_canvas, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
        } else {
          @bridge.invoke(v_set_wide.val, [@bridge.value(false)]) |> ignore
        }
        @bridge.missing
      })
      v_load_workshop.val = @bridge.value((v_entry : @bridge.V) => {
        @bridge.promise(() => {
          let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_workshop_id.val, @bridge.get(v_entry, "id")),
              ),
            ) {
            return @bridge.object([
              ("model", v_workshop.val),
              ("scene", v_workshop_scene.val),
            ])
          }
          let group_6449 : @bridge.V = @bridge.resolve(
            @bridge.invoke(
              if @bridge.equal(
                  @bridge.get(v_entry, "id"),
                  @bridge.value("ST-01"),
                ) {
                @bridge.get(
                  bindings, "load:./equipment-manufacturing-trolley.js",
                )
              } else {
                @bridge.get(bindings, "load:./equipment-workshop-core.js")
              },
              [],
            ),
          )
          let v_build_workshop : @bridge.V = @bridge.get(
            group_6449, "buildWorkshop",
          )
          let v_build_device_workshop : @bridge.V = @bridge.get(
            group_6449, "buildDeviceWorkshop",
          )
          let v_load_manufacturing_plan : @bridge.V = @bridge.get(
            group_6449, "loadManufacturingPlan",
          )
          v_scene.val = @bridge.checked_invoke(v_environment.val, [
            @bridge.value(14411234),
          ])
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "id"),
                  @bridge.value("ST-01"),
                ),
              ),
            ) {
            return @bridge.object([
              ("model", @bridge.checked_invoke(v_build_workshop, [v_scene.val])),
              ("scene", v_scene.val),
            ])
          }
          let group_6674 : @bridge.V = @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "all", [
              @bridge.list([
                @bridge.checked_call(
                  @bridge.invoke(
                    @bridge.get(bindings, "load:./equipment-cutaway.js"),
                    [],
                  ),
                  "then",
                  [
                    @bridge.value((v_module : @bridge.V) => {
                      @bridge.call(v_module, "loadCutaway", [
                        @bridge.get(v_entry, "id"),
                      ])
                    }),
                  ],
                ),
                @bridge.checked_invoke(v_load_manufacturing_plan, [
                  @bridge.get(v_entry, "id"),
                ]),
              ]),
            ]),
          )
          v_model.val = @bridge.get(group_6674, "0")
          let v_plan : @bridge.V = @bridge.get(group_6674, "1")
          return @bridge.object([
            (
              "model",
              @bridge.checked_invoke(v_build_device_workshop, [
                v_scene.val,
                v_entry,
                v_model.val,
                v_plan,
              ]),
            ),
            ("scene", v_scene.val),
          ])
        })
      })
      v_workshop_hash.val = @bridge.value((v_entry : @bridge.V) => {
        return @bridge.add(
          @bridge.value("#"),
          @bridge.call(@bridge.get(v_entry, "id"), "toLowerCase", []),
        )
      })
      v_bind_workshop.val = @bridge.value((v_entry : @bridge.V) => {
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("serial")]),
          "textContent",
          @bridge.get(v_workshop.val, "serial"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("record-title")]),
          "textContent",
          @bridge.value("设备履历"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("workshop-references")]),
          "open",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("workshop-advanced")]),
          "open",
          @bridge.value(false),
        )
        |> ignore
        @bridge.invoke(v_render_equipment_record.val, []) |> ignore
        let v_refs : @bridge.V = @bridge.or_else(
          @bridge.get(v_workshop.val, "references"),
          () => {
            @bridge.list([
              @bridge.list([
                @bridge.value("Daifuku · 洁净室试验线"),
                @bridge.value(
                  "https://www.daifuku.com/company/news/2026/0403_01/",
                ),
              ]),
            ])
          },
        )
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("workshop-links")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_refs, "map", [v_reference_link.val]),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          v_step_buttons.val,
          "length",
          @bridge.put(v_workshop_markers.val, "length", @bridge.value(0)),
        )
        |> ignore
        let v_groups : @bridge.V = @bridge.list([])
        let v_names : @bridge.V = @bridge.object([
          ("assembly", @bridge.value("装配")),
          ("calibration", @bridge.value("校准")),
          ("test", @bridge.value("测试")),
          ("transport", @bridge.value("运输")),
          ("release", @bridge.value("交付")),
        ])
        @bridge.call(@bridge.get(v_workshop.val, "stages"), "forEach", [
          @bridge.value((v_operation : @bridge.V, v_index : @bridge.V) => {
            let v_position : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_workshop.val, "stages"),
                          @bridge.text(
                            @bridge.value(
                              @bridge.number(v_index) -
                              @bridge.number(@bridge.value(1)),
                            ),
                          ),
                        ),
                        "kind",
                      ),
                      @bridge.get(v_operation, "kind"),
                    ),
                  ),
                  () => @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                ),
              ) {
              let v_group : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("div")],
              )
              @bridge.call(v_group, "setAttribute", [
                @bridge.value("role"),
                @bridge.value("group"),
              ])
              |> ignore
              @bridge.call(v_group, "setAttribute", [
                @bridge.value("aria-label"),
                @bridge.get(
                  v_names,
                  @bridge.text(@bridge.get(v_operation, "kind")),
                ),
              ])
              |> ignore
              @bridge.call(v_groups, "push", [v_group]) |> ignore
            }
            let v_button : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("button")],
            )
            @bridge.put(
              v_button,
              "textContent",
              @bridge.get(v_operation, "name"),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "dataset"),
              "kind",
              @bridge.get(v_operation, "kind"),
            )
            |> ignore
            @bridge.call(v_button, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => @bridge.invoke(v_seek.val, [v_index])),
            ])
            |> ignore
            @bridge.call(v_step_buttons.val, "push", [v_button]) |> ignore
            @bridge.call(
              @bridge.call(v_groups, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "append",
              [v_button],
            )
            |> ignore
            v_position.val = @bridge.call(
              @bridge.call(@bridge.get(v_operation, "position"), "clone", []),
              "add",
              [
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                  [
                    @bridge.or_else(@bridge.get(v_operation, "markerX"), () => {
                      @bridge.value(0)
                    }),
                    @bridge.value(2.45),
                    @bridge.value(-@bridge.number(@bridge.value(0.25))),
                  ],
                ),
              ],
            )
            @bridge.call(v_workshop_markers.val, "push", [
              @bridge.invoke(v_marker.val, [
                @bridge.get(v_operation, "name"),
                v_position.val,
                @bridge.value(() => @bridge.invoke(v_seek.val, [v_index])),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("steps")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_groups]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("title")]),
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "id"),
                  @bridge.value("ST-01"),
                ),
              ),
            ) {
            @bridge.value("天车制造车间")
          } else {
            @bridge.add(
              @bridge.get(v_entry, "name"),
              @bridge.value("制造车间"),
            )
          },
        )
        |> ignore
        @bridge.missing
      })
      v_show_workshop.val = @bridge.value((
        v_write_history : @bridge.V,
        arg_1 : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let v_entry : @bridge.V = @bridge.defaulted(arg_1, () => v_room.val)
          let v_request : @bridge.V = {
            v_navigation.val = @bridge.add(v_navigation.val, @bridge.value(1))
            v_navigation.val
          }
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("enter")]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
            "textContent",
            @bridge.value("正在载入车间…"),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
          {
            defer (if @bridge.truth(
                @bridge.value(@bridge.equal(v_request, v_navigation.val)),
              ) {
              @bridge.put(
                @bridge.checked_invoke(v_get, [@bridge.value("enter")]),
                "disabled",
                @bridge.value(false),
              )
              |> ignore
            })
            match
              @bridge.attempt_async(() => {
                let group_8726 : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(@bridge.global("Promise"), "all", [
                    @bridge.list([
                      @bridge.checked_invoke(v_load_workshop.val, [v_entry]),
                      @bridge.invoke(
                        @bridge.get(
                          bindings, "load:./equipment-workshop-record.js",
                        ),
                        [],
                      ),
                    ]),
                  ]),
                )
                let v_next : @bridge.V = @bridge.get(group_8726, "0")
                let group_8732 : @bridge.V = @bridge.get(group_8726, "1")
                let v_open_equipment_record : @bridge.V = @bridge.get(
                  group_8732, "openEquipmentRecord",
                )
                if @bridge.truth(
                    @bridge.value(!@bridge.equal(v_request, v_navigation.val)),
                  ) {
                  return Some(@bridge.missing)
                }
                if @bridge.truth(v_write_history) {
                  @bridge.checked_call(@bridge.global("history"), "pushState", [
                    @bridge.null_value,
                    @bridge.value(""),
                    @bridge.checked_invoke(v_workshop_hash.val, [v_entry]),
                  ])
                  |> ignore
                } else if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.global("location"), "hash"),
                        @bridge.checked_invoke(v_workshop_hash.val, [v_entry]),
                      ),
                    ),
                  ) {
                  @bridge.put(
                    @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
                    "hidden",
                    @bridge.value(true),
                  )
                  |> ignore
                  return Some(@bridge.missing)
                }
                ({
                  v_workshop_id.val = @bridge.get(v_entry, "id")
                  v_workshop_id.val
                })
                |> ignore
                ({
                  v_workshop.val = @bridge.get(v_next, "model")
                  v_workshop.val
                })
                |> ignore
                ({
                  v_workshop_scene.val = @bridge.get(v_next, "scene")
                  v_workshop_scene.val
                })
                |> ignore
                ({
                  v_equipment_record.val = @bridge.checked_invoke(
                    v_open_equipment_record,
                    [@bridge.get(v_workshop.val, "serial")],
                  )
                  v_equipment_record.val
                })
                |> ignore
                @bridge.checked_invoke(v_select_room.val, [
                  v_entry,
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.checked_invoke(v_bind_workshop.val, [v_entry]) |> ignore
                ({
                  v_applied_hash.val = @bridge.get(
                    @bridge.global("location"),
                    "hash",
                  )
                  v_applied_hash.val
                })
                |> ignore
                ({
                  v_world.val = @bridge.value("workshop")
                  v_world.val
                })
                |> ignore
                ({
                  v_view.val = @bridge.value("overview")
                  v_view.val
                })
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("overview")]),
                  "setAttribute",
                  [@bridge.value("aria-pressed"), @bridge.value("true")],
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("walk")]),
                  "setAttribute",
                  [@bridge.value("aria-pressed"), @bridge.value("false")],
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("hint")]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("move")]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("back")]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("play")]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("plan")]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("record")]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.checked_call(
                  v_markers,
                  "replaceChildren",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_workshop_markers.val, "map", [
                        @bridge.value((v_item : @bridge.V) => {
                          @bridge.get(v_item, "button")
                        }),
                      ]),
                    ]),
                  ]),
                )
                |> ignore
                ({
                  v_current_step.val = @bridge.value(
                    -@bridge.number(@bridge.value(1)),
                  )
                  v_current_step.val
                })
                |> ignore
                ({
                  v_time.val = @bridge.value(0)
                  v_time.val
                })
                |> ignore
                ({
                  v_following.val = @bridge.value(true)
                  v_following.val
                })
                |> ignore
                let v_held : @bridge.V = @bridge.checked_call(
                  @bridge.get(v_workshop.val, "stages"),
                  "findIndex",
                  [
                    @bridge.value((v_step : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_step, "name"),
                            @bridge.get(v_equipment_record.val, "pending"),
                          ),
                        ),
                        () => @bridge.get(v_step, "fault"),
                      )
                    }),
                  ],
                )
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(v_held, @bridge.value(0), ">="),
                      ),
                      () => {
                        @bridge.checked_call(v_workshop.val, "injectFault", [
                          v_held,
                        ])
                      },
                    ),
                  ) {
                  ({
                    v_time.val = @bridge.get(
                      @bridge.get(
                        @bridge.get(v_workshop.val, "stages"),
                        @bridge.text(v_held),
                      ),
                      "checkAt",
                    )
                    v_time.val
                  })
                  |> ignore
                } else if @bridge.truth(
                    @bridge.get(v_equipment_record.val, "pending"),
                  ) {
                  @bridge.checked_call(v_equipment_record.val, "clear", [])
                  |> ignore
                }
                @bridge.checked_invoke(v_set_playing.val, [
                  @bridge.and_then(
                    @bridge.value(!@bridge.truth(v_reduced_motion)),
                    () => {
                      @bridge.value(@bridge.equal(v_time.val, @bridge.value(0)))
                    },
                  ),
                ])
                |> ignore
                @bridge.checked_invoke(v_update_production.val, []) |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("overview")]),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                if @bridge.truth(
                    @bridge.value(!@bridge.equal(v_request, v_navigation.val)),
                  ) {
                  return @bridge.missing
                }
                @bridge.checked_call(@bridge.global("console"), "error", [
                  v_error,
                ])
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
                  "textContent",
                  @bridge.value("车间载入失败，请再试一次。"),
                )
                |> ignore
                return @bridge.missing
              }
            }
          }
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.missing
        })
      })
      v_show_campus.val = @bridge.value((v_write_history : @bridge.V) => {
        ({
          let prior = v_navigation.val
          ({
            v_navigation.val = @bridge.add(v_navigation.val, @bridge.value(1))
            v_navigation.val
          })
          |> ignore
          prior
        })
        |> ignore
        if @bridge.truth(v_write_history) {
          @bridge.call(@bridge.global("history"), "pushState", [
            @bridge.null_value,
            @bridge.value(""),
            @bridge.add(
              @bridge.get(@bridge.global("location"), "pathname"),
              @bridge.get(@bridge.global("location"), "search"),
            ),
          ])
          |> ignore
        }
        ({
          v_applied_hash.val = @bridge.value("")
          v_applied_hash.val
        })
        |> ignore
        ({
          v_world.val = @bridge.value("campus")
          v_world.val
        })
        |> ignore
        ({
          v_playing.val = @bridge.value(false)
          v_playing.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("title")]),
          "textContent",
          @bridge.value("设备制造园区"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("back")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("play")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("record")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("plan")]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("loading")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("enter")]),
          "disabled",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          v_markers,
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_campus_markers.val, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(v_item, "button")
                }),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.invoke(v_set_view.val, [@bridge.value("overview")]) |> ignore
        if @bridge.truth(v_write_history) {
          @bridge.call(
            @bridge.invoke(v_get, [@bridge.value("enter")]),
            "focus",
            [@bridge.object([("preventScroll", @bridge.value(true))])],
          )
          |> ignore
        }
        @bridge.missing
      })
      v_set_playing.val = @bridge.value((v_next : @bridge.V) => {
        ({
          v_playing.val = v_next
          v_playing.val
        })
        |> ignore
        let v_label : @bridge.V = if @bridge.truth(v_playing.val) {
          @bridge.value("暂停演示")
        } else {
          @bridge.value("播放演示")
        }
        let v_button : @bridge.V = @bridge.invoke(v_get, [@bridge.value("play")])
        @bridge.call(v_button, "setAttribute", [
          @bridge.value("aria-label"),
          v_label,
        ])
        |> ignore
        @bridge.put(v_button, "title", v_label) |> ignore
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
        ({
          v_last_frame.val = @bridge.value(0)
          v_last_frame.val
        })
        |> ignore
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_seek.val = @bridge.value((v_index : @bridge.V) => {
        let v_operation : @bridge.V = @bridge.get(
          @bridge.get(v_workshop.val, "stages"),
          @bridge.text(v_index),
        )
        ({
          v_time.val = @bridge.or_else(@bridge.get(v_operation, "previewAt"), () => {
            @bridge.get(v_operation, "start")
          })
          v_time.val
        })
        |> ignore
        @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
        ({
          v_following.val = @bridge.value(
            @bridge.equal(v_view.val, @bridge.value("overview")),
          )
          v_following.val
        })
        |> ignore
        @bridge.invoke(v_update_production.val, []) |> ignore
        @bridge.invoke(v_frame_step.val, [
          v_current_step.val,
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
      v_update_production.val = @bridge.value(() => {
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_pose : @bridge.V = @bridge.call(v_workshop.val, "animate", [
          v_time.val,
        ])
        let v_next : @bridge.V = @bridge.get(v_pose, "stage")
        let v_complete : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_pose, "completed"),
              @bridge.get(@bridge.get(v_workshop.val, "stages"), "length"),
            ),
          ),
          () => @bridge.get(v_pose, "loaded"),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_next, v_current_step.val)),
          ) {
          ({
            v_current_step.val = v_next
            v_current_step.val
          })
          |> ignore
          @bridge.call(v_step_buttons.val, "forEach", [
            @bridge.value((v_button : @bridge.V, v_index : @bridge.V) => {
              if @bridge.truth(@bridge.value(@bridge.equal(v_index, v_next))) {
                @bridge.call(v_button, "setAttribute", [
                  @bridge.value("aria-current"),
                  @bridge.value("step"),
                ])
                |> ignore
              } else {
                @bridge.call(v_button, "removeAttribute", [
                  @bridge.value("aria-current"),
                ])
                |> ignore
              }
              @bridge.call(v_button, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.value(@bridge.equal(v_index, v_next)),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_steps : @bridge.V = @bridge.invoke(v_get, [
            @bridge.value("steps"),
          ])
          let v_row_bounds : @bridge.V = @bridge.call(
            @bridge.get(v_step_buttons.val, @bridge.text(v_next)),
            "getBoundingClientRect",
            [],
          )
          let v_list_bounds : @bridge.V = @bridge.call(
            v_steps,
            "getBoundingClientRect",
            [],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_row_bounds, "bottom"),
                  @bridge.get(v_list_bounds, "bottom"),
                  ">",
                ),
              ),
            ) {
            @bridge.put(
              v_steps,
              "scrollTop",
              @bridge.add(
                @bridge.get(v_steps, "scrollTop"),
                @bridge.value(
                  @bridge.number(@bridge.get(v_row_bounds, "bottom")) -
                  @bridge.number(@bridge.get(v_list_bounds, "bottom")),
                ),
              ),
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_row_bounds, "top"),
                  @bridge.get(v_list_bounds, "top"),
                  "<",
                ),
              ),
            ) {
            @bridge.put(
              v_steps,
              "scrollTop",
              @bridge.value(
                @bridge.number(@bridge.get(v_steps, "scrollTop")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_list_bounds, "top")) -
                    @bridge.number(@bridge.get(v_row_bounds, "top")),
                  ),
                ),
              ),
            )
            |> ignore
          }
          if @bridge.truth(v_following.val) {
            @bridge.invoke(v_frame_step.val, [
              v_next,
              @bridge.value(@bridge.compare(v_time.val, @bridge.value(0), ">")),
            ])
            |> ignore
          }
        }
        if @bridge.truth(@bridge.get(v_pose, "blocked")) {
          ({
            v_time.val = @bridge.get(v_pose, "time")
            v_time.val
          })
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("progress")]),
          "value",
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_time.val) /
                  @bridge.number(@bridge.get(v_workshop.val, "duration")),
                ),
              ) *
              @bridge.number(@bridge.value(1000)),
            ),
          ]),
        )
        |> ignore
        v_status.val = @bridge.or_else(@bridge.get(v_pose, "status"), () => {
          if @bridge.truth(v_complete) {
            @bridge.value("接盒完成 · 已通过试验线验收")
          } else {
            @bridge.get(
              @bridge.get(
                @bridge.get(v_workshop.val, "stages"),
                @bridge.text(v_next),
              ),
              "detail",
            )
          }
        })
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.invoke(v_get, [@bridge.value("current")]),
                  "textContent",
                ),
                v_status.val,
              ),
            ),
          ) {
          @bridge.put(
            @bridge.invoke(v_get, [@bridge.value("current")]),
            "textContent",
            v_status.val,
          )
          |> ignore
        }
        let v_reading : @bridge.V = @bridge.invoke(v_get, [
          @bridge.value("reading"),
        ])
        @bridge.put(
          v_reading,
          "hidden",
          @bridge.value(!@bridge.truth(@bridge.get(v_pose, "reading"))),
        )
        |> ignore
        let v_acceptance : @bridge.V = if @bridge.truth(
            @bridge.get(v_pose, "reading"),
          ) {
          if @bridge.truth(
              @bridge.get(@bridge.get(v_pose, "reading"), "passed"),
            ) {
            @bridge.value("pass")
          } else {
            @bridge.value("fail")
          }
        } else {
          @bridge.value("pending")
        }
        if @bridge.truth(@bridge.get(v_pose, "reading")) {
          let group_13050 : @bridge.V = @bridge.get(v_pose, "reading")
          let v_label : @bridge.V = @bridge.get(group_13050, "label")
          let v_value : @bridge.V = @bridge.get(group_13050, "value")
          let v_limit : @bridge.V = @bridge.get(group_13050, "limit")
          let v_unit : @bridge.V = @bridge.get(group_13050, "unit")
          let v_passed : @bridge.V = @bridge.get(group_13050, "passed")
          let v_decimals : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_limit, @bridge.value(0))),
            ) {
            if @bridge.truth(
                @bridge.call(@bridge.global("Number"), "isInteger", [v_value]),
              ) {
              @bridge.value(0)
            } else {
              @bridge.value(3)
            }
          } else {
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(6),
                @bridge.add(
                  @bridge.call(@bridge.global("Math"), "ceil", [
                    @bridge.value(
                      -@bridge.number(
                        @bridge.call(@bridge.global("Math"), "log10", [v_limit]),
                      ),
                    ),
                  ]),
                  @bridge.value(1),
                ),
              ]),
            ])
          }
          let v_measured : @bridge.V = if @bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
            ) {
            @bridge.call(v_value, "toFixed", [v_decimals])
          } else {
            @bridge.value("超出量程")
          }
          let v_text : @bridge.V = @bridge.value(
            "" +
            @bridge.text(v_label) +
            " " +
            @bridge.text(v_measured) +
            "" +
            @bridge.text(
              if @bridge.truth(v_unit) {
                @bridge.add(@bridge.value(" "), v_unit)
              } else {
                @bridge.value("")
              },
            ) +
            " · ≤" +
            @bridge.text(v_limit) +
            " · " +
            @bridge.text(
              if @bridge.truth(v_passed) {
                @bridge.value("通过")
              } else {
                @bridge.value("未通过")
              },
            ) +
            "",
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_reading, "textContent"), v_text),
              ),
            ) {
            @bridge.put(v_reading, "textContent", v_text) |> ignore
          }
          @bridge.put(@bridge.get(v_reading, "dataset"), "result", v_acceptance)
          |> ignore
        }
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "stage",
          @bridge.invoke(@bridge.global("String"), [v_next]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "stageKind",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_workshop.val, "stages"),
              @bridge.text(v_next),
            ),
            "kind",
          ),
        )
        |> ignore
        @bridge.put(@bridge.get(v_stage, "dataset"), "acceptance", v_acceptance)
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "time",
          @bridge.call(v_time.val, "toFixed", [@bridge.value(2)]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "complete",
          @bridge.invoke(@bridge.global("String"), [v_complete]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "loaded",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_pose, "loaded"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "workshop",
          v_workshop_id.val,
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "pallet",
          if @bridge.truth(@bridge.get(v_workshop.val, "pallet")) {
            @bridge.invoke(v_coordinates.val, [
              @bridge.get(v_workshop.val, "pallet"),
            ])
          } else {
            @bridge.value("")
          },
        )
        |> ignore
        @bridge.invoke(v_update_equipment_record.val, [v_pose, v_complete])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(v_complete, () => {
                @bridge.get(v_pose, "blocked")
              }),
              () => v_playing.val,
            ),
          ) {
          @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
        }
        if @bridge.truth(@bridge.get(v_workshop.val, "trolley")) {
          @bridge.put(
            @bridge.get(v_stage, "dataset"),
            "trolley",
            @bridge.invoke(v_coordinates.val, [
              @bridge.get(v_workshop.val, "trolley"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_workshop.val, "foup")) {
          @bridge.put(
            @bridge.get(v_stage, "dataset"),
            "foup",
            @bridge.invoke(v_coordinates.val, [
              @bridge.get(v_workshop.val, "foup"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_workshop.val, "agents")) {
          @bridge.put(
            @bridge.get(v_stage, "dataset"),
            "agents",
            @bridge.call(
              @bridge.call(@bridge.get(v_workshop.val, "agents"), "map", [
                v_coordinates.val,
              ]),
              "join",
              [@bridge.value(";")],
            ),
          )
          |> ignore
        }
        return v_pose
      })
      v_render_equipment_record.val = @bridge.value(() => {
        let v_labels : @bridge.V = @bridge.object([
          ("failed", @bridge.value("未通过")),
          ("repair", @bridge.value("工装复位")),
          ("retest", @bridge.value("复测")),
          ("release", @bridge.value("交付")),
        ])
        let v_rows : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.get(v_equipment_record.val, "entries"),
            "toReversed",
            [],
          ),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              let v_row : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("li")],
              )
              @bridge.put(
                @bridge.get(v_row, "dataset"),
                "entry",
                @bridge.get(v_entry, "type"),
              )
              |> ignore
              @bridge.put(
                v_row,
                "textContent",
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(
                      v_labels,
                      @bridge.text(@bridge.get(v_entry, "type")),
                    ),
                  ) +
                  " · " +
                  @bridge.text(@bridge.get(v_entry, "stage")) +
                  "",
                ),
              )
              |> ignore
              if @bridge.truth(@bridge.get(v_entry, "reading")) {
                let group_14625 : @bridge.V = @bridge.get(v_entry, "reading")
                let v_value : @bridge.V = @bridge.get(group_14625, "value")
                let v_limit : @bridge.V = @bridge.get(group_14625, "limit")
                let v_unit : @bridge.V = @bridge.get(group_14625, "unit")
                let v_passed : @bridge.V = @bridge.get(group_14625, "passed")
                let v_output : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("small")],
                )
                @bridge.put(
                  v_output,
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(
                      if @bridge.truth(
                          @bridge.call(@bridge.global("Number"), "isFinite", [
                            v_value,
                          ]),
                        ) {
                        @bridge.invoke(@bridge.global("Number"), [
                          @bridge.call(v_value, "toPrecision", [
                            @bridge.value(4),
                          ]),
                        ])
                      } else {
                        @bridge.value("超出量程")
                      },
                    ) +
                    " " +
                    @bridge.text(
                      @bridge.or_else(v_unit, () => @bridge.value("")),
                    ) +
                    " / ≤" +
                    @bridge.text(v_limit) +
                    " · " +
                    @bridge.text(
                      if @bridge.truth(v_passed) {
                        @bridge.value("通过")
                      } else {
                        @bridge.value("未通过")
                      },
                    ) +
                    "",
                  ),
                )
                |> ignore
                @bridge.call(v_row, "append", [v_output]) |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(@bridge.get(v_entry, "at"))),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.put(
                  v_row,
                  "title",
                  @bridge.call(
                    @bridge.construct(@bridge.global("Date"), [
                      @bridge.get(v_entry, "at"),
                    ]),
                    "toLocaleString",
                    [],
                  ),
                )
                |> ignore
              }
              return v_row
            }),
          ],
        )
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("history")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_rows]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("history")]),
          "hidden",
          @bridge.value(
            @bridge.equal(@bridge.get(v_rows, "length"), @bridge.value(0)),
          ),
        )
        |> ignore
        @bridge.missing
      })
      v_update_equipment_record.val = @bridge.value((
        v_pose : @bridge.V,
        v_complete : @bridge.V,
      ) => {
        let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_step : @bridge.V = @bridge.get(
          @bridge.get(v_workshop.val, "stages"),
          @bridge.text(@bridge.get(v_pose, "stage")),
        )
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_pose, "blocked"), () => {
              @bridge.call(v_equipment_record.val, "add", [
                @bridge.value("failed"),
                @bridge.get(v_step, "name"),
                @bridge.get(v_pose, "reading"),
              ])
            }),
          ) {
          @bridge.invoke(v_render_equipment_record.val, []) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_complete, () => {
              @bridge.call(v_equipment_record.val, "add", [
                @bridge.value("release"),
                @bridge.get(v_step, "name"),
              ])
            }),
          ) {
          @bridge.invoke(v_render_equipment_record.val, []) |> ignore
        }
        v_pending.val = @bridge.get(v_equipment_record.val, "pending")
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "rework",
          if @bridge.truth(v_pending.val) {
            @bridge.value("held")
          } else if @bridge.truth(
              @bridge.call(
                @bridge.get(v_equipment_record.val, "entries"),
                "some",
                [
                  @bridge.value((v_entry : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "type"),
                        @bridge.value("retest"),
                      ),
                    )
                  }),
                ],
              ),
            ) {
            @bridge.value("retested")
          } else {
            @bridge.value("idle")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("retest")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_pending.val)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("inject-fault")]),
          "disabled",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.invoke(@bridge.global("Boolean"), [v_pending.val]),
              () => @bridge.value(!@bridge.truth(@bridge.get(v_step, "fault"))),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_pose, "reading"), "passed"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.missing
      })
      v_coordinates.val = @bridge.value((v_object : @bridge.V) => {
        @bridge.call(v_object, "getWorldPosition", [v_point.val]) |> ignore
        return @bridge.call(
          @bridge.call(@bridge.call(v_point.val, "toArray", []), "map", [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_value, "toFixed", [@bridge.value(3)])
            }),
          ]),
          "join",
          [@bridge.value(",")],
        )
      })
      v_reference_link.val = @bridge.value((arg_0 : @bridge.V) => {
        let group_15829 : @bridge.V = arg_0
        let v_label : @bridge.V = @bridge.get(group_15829, "0")
        let v_url : @bridge.V = @bridge.get(group_15829, "1")
        let v_link : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "textContent", v_label) |> ignore
        @bridge.put(v_link, "href", v_url) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noreferrer")) |> ignore
        return v_link
      })
      v_replay.val = @bridge.value(() => {
        @bridge.invoke(v_seek.val, [@bridge.value(0)]) |> ignore
        @bridge.invoke(v_set_playing.val, [@bridge.value(true)]) |> ignore
        @bridge.missing
      })
      v_aim_inspection.val = @bridge.value((
        v_target : @bridge.V,
        arg_1 : @bridge.V,
        v_view : @bridge.V,
      ) => {
        let v_wide : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let mut v_distance : @bridge.V = if @bridge.truth(v_wide) {
          @bridge.value(1)
        } else {
          @bridge.value(0.74)
        }
        ({
          v_distance = @bridge.value(
            @bridge.number(v_distance) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1.15)) /
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(1.15),
                    @bridge.get(v_camera.val, "aspect"),
                  ]),
                ),
              ),
            ),
          )
          v_distance
        })
        |> ignore
        let v_offset : @bridge.V = @bridge.or_else(
          @bridge.method_if(v_view, "clone", []),
          () => {
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [
                if @bridge.truth(v_wide) {
                  @bridge.value(5.4)
                } else {
                  @bridge.value(3.6)
                },
                if @bridge.truth(v_wide) {
                  @bridge.value(3.5)
                } else {
                  @bridge.value(2.15)
                },
                if @bridge.truth(v_wide) {
                  @bridge.value(9.8)
                } else {
                  @bridge.value(7.8)
                },
              ],
            )
          },
        )
        @bridge.invoke(v_set_orbit.val, [
          v_target,
          @equipment_shapes.dispatch_normalize(v_offset, "multiplyScalar", [
            v_distance,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
      v_aim_inspection_shell.val = @bridge.value(() => {
        let group_16444 : @bridge.V = @bridge.get(v_inspection.val, "model")
        let v_shell : @bridge.V = @bridge.get(group_16444, "shell")
        let v_bounds : @bridge.V = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
            [],
          ),
          "setFromObject",
          [v_shell],
        )
        let v_center : @bridge.V = @bridge.call(v_bounds, "getCenter", [
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [],
          ),
        ])
        let v_direction : @bridge.V = @equipment_shapes.dispatch_normalize(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.or_else(
                  @bridge.get(
                    @bridge.get(v_shell, "userData"),
                    "inspectionDirection",
                  ),
                  () => {
                    @bridge.list([
                      @bridge.value(-@bridge.number(@bridge.value(0.38))),
                      @bridge.value(0.22),
                      @bridge.value(1),
                    ])
                  },
                ),
              ]),
            ]),
          ),
          "normalize",
          [],
        )
        let v_right : @bridge.V = @equipment_shapes.dispatch_normalize(
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
            ),
            "cross",
            [v_direction],
          ),
          "normalize",
          [],
        )
        let v_up : @bridge.V = @bridge.call(
          @bridge.call(v_direction, "clone", []),
          "cross",
          [v_right],
        )
        let v_vertical : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "tan", [
              @bridge.call(
                @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                "degToRad",
                [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_camera.val, "fov")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ],
              ),
            ]),
          ) /
          @bridge.number(@bridge.value(1.14)),
        )
        let v_horizontal : @bridge.V = @bridge.value(
          @bridge.number(v_vertical) *
          @bridge.number(@bridge.get(v_camera.val, "aspect")),
        )
        let v_corner : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [],
        )
        let mut v_distance : @bridge.V = @bridge.get(
          v_controls.val,
          "minDistance",
        )
        for
          item_17024 in @bridge.entries(
            @bridge.list([
              @bridge.get(@bridge.get(v_bounds, "min"), "x"),
              @bridge.get(@bridge.get(v_bounds, "max"), "x"),
            ]),
          ) {
          let v_x : @bridge.V = item_17024
          for
            item_17077 in @bridge.entries(
              @bridge.list([
                @bridge.get(@bridge.get(v_bounds, "min"), "y"),
                @bridge.get(@bridge.get(v_bounds, "max"), "y"),
              ]),
            ) {
            let v_y : @bridge.V = item_17077
            for
              item_17132 in @bridge.entries(
                @bridge.list([
                  @bridge.get(@bridge.get(v_bounds, "min"), "z"),
                  @bridge.get(@bridge.get(v_bounds, "max"), "z"),
                ]),
              ) {
              let v_z : @bridge.V = item_17132
              @bridge.call(
                @bridge.call(v_corner, "set", [v_x, v_y, v_z]),
                "sub",
                [v_center],
              )
              |> ignore
              let v_extent : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "max",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.call(v_corner, "dot", [v_right]),
                      ]),
                    ) /
                    @bridge.number(v_horizontal),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.call(v_corner, "dot", [v_up]),
                      ]),
                    ) /
                    @bridge.number(v_vertical),
                  ),
                ],
              )
              ({
                v_distance = @bridge.call(@bridge.global("Math"), "max", [
                  v_distance,
                  @bridge.add(
                    @bridge.call(v_corner, "dot", [v_direction]),
                    v_extent,
                  ),
                ])
                v_distance
              })
              |> ignore
            }
          }
        }
        @bridge.invoke(v_set_orbit.val, [
          v_center,
          @equipment_shapes.dispatch_normalize(v_direction, "multiplyScalar", [
            v_distance,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
      v_update_inspection.val = @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        let group_17562 : @bridge.V = v_inspection.val
        let v_model : @bridge.V = @bridge.get(group_17562, "model")
        let v_index : @bridge.V = @bridge.get(group_17562, "index")
        let v_operation : @bridge.V = @bridge.get(group_17562, "operation")
        let v_phase : @bridge.V = @bridge.get(group_17562, "phase")
        if @bridge.truth(@bridge.get(@bridge.get(v_model, "shell"), "visible")) {
          @bridge.call(v_model, "animate", [
            v_index,
            @bridge.value("assemble"),
            @bridge.value(1),
          ])
          |> ignore
        } else {
          @bridge.call(v_model, "animate", [v_index, v_operation, v_phase])
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("phase")]),
          "value",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(v_phase) * @bridge.number(@bridge.value(100)),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_stage, "dataset"),
          "assembly",
          @bridge.invoke(@bridge.global("String"), [v_index]),
        )
        |> ignore
        @bridge.put(@bridge.get(v_stage, "dataset"), "operation", v_operation)
        |> ignore
        @bridge.missing
      })
      v_play_inspection.val = @bridge.value((v_active : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        @bridge.put(v_inspection.val, "playing", v_active) |> ignore
        let v_button : @bridge.V = @bridge.invoke(v_get, [
          @bridge.value("cycle"),
        ])
        let v_label : @bridge.V = if @bridge.truth(v_active) {
          @bridge.value("暂停动作")
        } else {
          @bridge.value("播放动作")
        }
        @bridge.call(v_button, "setAttribute", [
          @bridge.value("aria-label"),
          v_label,
        ])
        |> ignore
        @bridge.put(v_button, "title", v_label) |> ignore
        @bridge.call(v_button, "replaceChildren", [
          @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
            if @bridge.truth(v_active) {
              @bridge.value("pause")
            } else {
              @bridge.value("play")
            },
          ]),
        ])
        |> ignore
        ({
          v_last_frame.val = @bridge.value(0)
          v_last_frame.val
        })
        |> ignore
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_set_inspection_shell.val = @bridge.value((v_visible : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(v_inspection.val)),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_inspection.val, "model"),
                        "shell",
                      ),
                      "visible",
                    ),
                    v_visible,
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(v_visible) {
          @bridge.put(
            v_inspection.val,
            "partView",
            @bridge.object([
              (
                "target",
                @bridge.call(@bridge.get(v_controls.val, "target"), "clone", []),
              ),
              (
                "position",
                @bridge.call(@bridge.get(v_camera.val, "position"), "clone", []),
              ),
            ]),
          )
          |> ignore
          @bridge.invoke(v_play_inspection.val, [@bridge.value(false)])
          |> ignore
        }
        @bridge.put(
          @bridge.get(@bridge.get(v_inspection.val, "model"), "shell"),
          "visible",
          v_visible,
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("shell")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [v_visible]),
          ],
        )
        |> ignore
        @bridge.invoke(v_update_inspection.val, []) |> ignore
        if @bridge.truth(v_visible) {
          @bridge.invoke(v_aim_inspection_shell.val, []) |> ignore
        } else {
          let group_18692 : @bridge.V = @bridge.get(
            v_inspection.val,
            "partView",
          )
          let v_target : @bridge.V = @bridge.get(group_18692, "target")
          let v_position : @bridge.V = @bridge.get(group_18692, "position")
          @bridge.invoke(v_set_orbit.val, [
            v_target,
            @bridge.call(v_position, "sub", [v_target]),
            @bridge.value(false),
          ])
          |> ignore
        }
        @bridge.missing
      })
      v_select_assembly.val = @bridge.value((
        v_index : @bridge.V,
        v_focus_camera : @bridge.V,
      ) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        @bridge.invoke(v_set_inspection_shell.val, [@bridge.value(false)])
        |> ignore
        let group_18913 : @bridge.V = v_inspection.val
        let v_model : @bridge.V = @bridge.get(group_18913, "model")
        let v_buttons : @bridge.V = @bridge.get(group_18913, "buttons")
        @bridge.put(v_inspection.val, "index", v_index) |> ignore
        @bridge.put(v_inspection.val, "phase", @bridge.value(0)) |> ignore
        @bridge.invoke(v_play_inspection.val, [@bridge.value(false)]) |> ignore
        @bridge.call(v_buttons, "forEach", [
          @bridge.value((v_button : @bridge.V, v_i : @bridge.V) => {
            @bridge.call(v_button, "setAttribute", [
              @bridge.value("aria-pressed"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.value(@bridge.equal(v_i, v_index)),
              ]),
            ])
          }),
        ])
        |> ignore
        let group_19133 : @bridge.V = @bridge.get(
          @bridge.get(v_model, "assemblies"),
          @bridge.text(v_index),
        )
        let v_detail : @bridge.V = @bridge.get(group_19133, "detail")
        let v_target : @bridge.V = @bridge.get(group_19133, "target")
        let v_view : @bridge.V = @bridge.get(group_19133, "view")
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("part-detail")]),
          "textContent",
          v_detail,
        )
        |> ignore
        if @bridge.truth(v_focus_camera) {
          @bridge.invoke(v_aim_inspection.val, [
            v_target,
            @bridge.value(false),
            v_view,
          ])
          |> ignore
        }
        @bridge.invoke(v_update_inspection.val, []) |> ignore
        @bridge.missing
      })
      v_choose_operation.val = @bridge.value((v_operation : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        @bridge.invoke(v_set_inspection_shell.val, [@bridge.value(false)])
        |> ignore
        @bridge.put(v_inspection.val, "operation", v_operation) |> ignore
        @bridge.put(v_inspection.val, "phase", @bridge.value(0)) |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("assemble")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(v_operation, @bridge.value("assemble")),
              ),
            ]),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("run")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(@bridge.equal(v_operation, @bridge.value("run"))),
            ]),
          ],
        )
        |> ignore
        @bridge.invoke(v_play_inspection.val, [@bridge.value(false)]) |> ignore
        @bridge.invoke(v_update_inspection.val, []) |> ignore
        @bridge.missing
      })
      v_open_inspection.val = @bridge.value((
        v_id : @bridge.V,
        v_title : @bridge.V,
        v_opener : @bridge.V,
      ) => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(v_inspection.val, () => {
                v_inspection_pending.val
              }),
            ) {
            return @bridge.missing
          }
          ({
            v_inspection_pending.val = @bridge.value(true)
            v_inspection_pending.val
          })
          |> ignore
          @bridge.put(v_opener, "disabled", @bridge.value(true)) |> ignore
          let v_origin_world : @bridge.V = v_world.val
          let v_origin_navigation : @bridge.V = v_navigation.val
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
            "textContent",
            @bridge.value("正在载入机械剖视…"),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
          {
            defer {
              @bridge.put(v_opener, "disabled", @bridge.value(false)) |> ignore
              ({
                v_inspection_pending.val = @bridge.value(false)
                v_inspection_pending.val
              })
              |> ignore
            }
            match
              @bridge.attempt_async(() => {
                let mut v_entry : @bridge.V = @bridge.checked_call(
                  v_inspected_models.val,
                  "get",
                  [v_id],
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_entry))) {
                  let group_20094 : @bridge.V = @bridge.resolve(
                    @bridge.invoke(
                      @bridge.get(bindings, "load:./equipment-cutaway.js"),
                      [],
                    ),
                  )
                  let v_load_cutaway : @bridge.V = @bridge.get(
                    group_20094, "loadCutaway",
                  )
                  let v_model : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_load_cutaway, [v_id]),
                  )
                  let v_scene : @bridge.V = @bridge.checked_invoke(
                    v_environment.val,
                    [@bridge.value(14478049)],
                  )
                  @bridge.checked_call(v_scene, "add", [
                    @bridge.get(v_model, "root"),
                  ])
                  |> ignore
                  ({
                    v_entry = @bridge.object([
                      ("model", v_model),
                      ("scene", v_scene),
                    ])
                    v_entry
                  })
                  |> ignore
                  @bridge.checked_call(v_inspected_models.val, "set", [
                    v_id, v_entry,
                  ])
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_origin_navigation, v_navigation.val),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(v_origin_world, v_world.val),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(v_id, @bridge.get(v_room.val, "id")),
                        )
                      },
                    ),
                  ) {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_origin_navigation, v_navigation.val),
                      ),
                    ) {
                    @bridge.put(
                      @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
                      "hidden",
                      @bridge.value(true),
                    )
                    |> ignore
                  }
                  return Some(@bridge.missing)
                }
                let v_buttons : @bridge.V = @bridge.checked_call(
                  @bridge.get(@bridge.get(v_entry, "model"), "assemblies"),
                  "map",
                  [
                    @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
                      let group_20592 : @bridge.V = arg_0
                      let v_name : @bridge.V = @bridge.get(group_20592, "name")
                      let v_button : @bridge.V = @bridge.call(
                        @bridge.global("document"),
                        "createElement",
                        [@bridge.value("button")],
                      )
                      @bridge.put(v_button, "textContent", v_name) |> ignore
                      @bridge.call(v_button, "addEventListener", [
                        @bridge.value("click"),
                        @bridge.value(() => {
                          @bridge.invoke(v_select_assembly.val, [
                            v_index,
                            @bridge.value(true),
                          ])
                        }),
                      ])
                      |> ignore
                      return v_button
                    }),
                  ],
                )
                let v_saved : @bridge.V = @bridge.object([
                  (
                    "position",
                    @bridge.checked_call(
                      @bridge.get(v_camera.val, "position"),
                      "clone",
                      [],
                    ),
                  ),
                  (
                    "rotation",
                    @bridge.checked_call(
                      @bridge.get(v_camera.val, "quaternion"),
                      "clone",
                      [],
                    ),
                  ),
                  (
                    "target",
                    @bridge.checked_call(
                      @bridge.get(v_controls.val, "target"),
                      "clone",
                      [],
                    ),
                  ),
                  ("minDistance", @bridge.get(v_controls.val, "minDistance")),
                  (
                    "title",
                    @bridge.get(
                      @bridge.checked_invoke(v_get, [@bridge.value("title")]),
                      "textContent",
                    ),
                  ),
                  ("playing", v_playing.val),
                  ("following", v_following.val),
                  ("cameraGoal", v_camera_goal.val),
                  (
                    "hint",
                    @bridge.get(
                      @bridge.checked_invoke(v_get, [@bridge.value("hint")]),
                      "hidden",
                    ),
                  ),
                  (
                    "move",
                    @bridge.get(
                      @bridge.checked_invoke(v_get, [@bridge.value("move")]),
                      "hidden",
                    ),
                  ),
                ])
                ({
                  v_inspection.val = {
                    let object_21153 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_21153, v_entry,
                    ])
                    |> ignore
                    @bridge.put(object_21153, "id", v_id) |> ignore
                    @bridge.put(object_21153, "buttons", v_buttons) |> ignore
                    @bridge.put(object_21153, "saved", v_saved) |> ignore
                    @bridge.put(object_21153, "opener", v_opener) |> ignore
                    @bridge.put(object_21153, "playing", @bridge.value(false))
                    |> ignore
                    @bridge.put(
                      object_21153,
                      "operation",
                      @bridge.value("assemble"),
                    )
                    |> ignore
                    @bridge.put(object_21153, "index", @bridge.value(0))
                    |> ignore
                    @bridge.put(object_21153, "phase", @bridge.value(0))
                    |> ignore
                    object_21153
                  }
                  v_inspection.val
                })
                |> ignore
                @bridge.checked_invoke(v_set_playing.val, [@bridge.value(false)])
                |> ignore
                @bridge.checked_call(v_keys.val, "clear", []) |> ignore
                @bridge.put(v_controls.val, "minDistance", @bridge.value(1.4))
                |> ignore
                for
                  item_21335 in @bridge.entries(
                    @bridge.list([
                      @bridge.value("plan"),
                      @bridge.value("record"),
                      @bridge.value("back"),
                      @bridge.value("walk"),
                      @bridge.value("overview"),
                      @bridge.value("play"),
                      @bridge.value("hint"),
                      @bridge.value("move"),
                      @bridge.value("markers"),
                    ]),
                  ) {
                  let v_name : @bridge.V = item_21335
                  @bridge.put(
                    @bridge.checked_invoke(v_get, [v_name]),
                    "hidden",
                    @bridge.value(true),
                  )
                  |> ignore
                }
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("title")]),
                  "textContent",
                  v_title,
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("mechanics")]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("close-cutaway")]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                let v_return_label : @bridge.V = if @bridge.truth(
                    v_visit_room.val,
                  ) {
                  @bridge.value("返回设备")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_origin_world, @bridge.value("workshop")),
                    ),
                  ) {
                  @bridge.value("返回车间")
                } else {
                  @bridge.value("返回园区")
                }
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("close-cutaway")]),
                  "setAttribute",
                  [@bridge.value("aria-label"), v_return_label],
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("close-cutaway")]),
                  "title",
                  v_return_label,
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("cutaway-id")]),
                  "textContent",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_origin_world, @bridge.value("workshop")),
                      ),
                    ) {
                    @bridge.get(v_workshop.val, "serial")
                  } else {
                    @bridge.or_else(
                      @bridge.get(@bridge.get(v_entry, "model"), "serial"),
                      () => v_id,
                    )
                  },
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("assemblies")]),
                  "replaceChildren",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_buttons]),
                  ]),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_get, [
                    @bridge.value("mechanics-references"),
                  ]),
                  "open",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [
                    @bridge.value("reference-links"),
                  ]),
                  "replaceChildren",
                  [],
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("shell")]),
                  "setAttribute",
                  [@bridge.value("aria-pressed"), @bridge.value("false")],
                )
                |> ignore
                @bridge.put(
                  @bridge.get(@bridge.get(v_entry, "model"), "shell"),
                  "visible",
                  @bridge.value(false),
                )
                |> ignore
                let v_active : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_origin_world, @bridge.value("workshop")),
                    ),
                  ) {
                  @bridge.checked_method_if(v_workshop.val, "inspectionAt", [
                    v_time.val,
                    v_current_step.val,
                  ])
                } else {
                  @bridge.missing
                }
                @bridge.checked_invoke(v_choose_operation.val, [
                  @bridge.or_else(@bridge.get(v_active, "mode"), () => {
                    @bridge.value("assemble")
                  }),
                ])
                |> ignore
                @bridge.checked_invoke(v_select_assembly.val, [
                  @bridge.or_else(@bridge.get(v_active, "index"), () => {
                    @bridge.value(0)
                  }),
                  @bridge.value(true),
                ])
                |> ignore
                if @bridge.truth(v_active) {
                  @bridge.put(
                    v_inspection.val,
                    "phase",
                    @bridge.get(v_active, "phase"),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_update_inspection.val, []) |> ignore
                }
                @bridge.put(
                  @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v_get, [@bridge.value("close-cutaway")]),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_call(@bridge.global("console"), "error", [
                  v_error,
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_origin_navigation, v_navigation.val),
                    ),
                  ) {
                  @bridge.put(
                    @bridge.checked_invoke(v_get, [@bridge.value("loading")]),
                    "textContent",
                    @bridge.value(
                      "机械剖视载入失败，请再试一次。",
                    ),
                  )
                  |> ignore
                }
              }
            }
          }
          @bridge.missing
        })
      })
      v_close_inspection.val = @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
          return @bridge.missing
        }
        if @bridge.truth(v_visit_room.val) {
          @bridge.call(
            @bridge.get(@bridge.global("window"), "parent"),
            "postMessage",
            [
              @bridge.value("moontown:close-cutaway"),
              @bridge.get(@bridge.global("location"), "origin"),
            ],
          )
          |> ignore
          return @bridge.missing
        }
        let group_22956 : @bridge.V = v_inspection.val
        let v_saved : @bridge.V = @bridge.get(group_22956, "saved")
        let v_opener : @bridge.V = @bridge.get(group_22956, "opener")
        ({
          v_inspection.val = @bridge.null_value
          v_inspection.val
        })
        |> ignore
        @bridge.put(
          v_controls.val,
          "enabled",
          @bridge.value(!@bridge.equal(v_view.val, @bridge.value("walk"))),
        )
        |> ignore
        @bridge.put(
          v_controls.val,
          "minDistance",
          @bridge.get(v_saved, "minDistance"),
        )
        |> ignore
        @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [
          @bridge.get(v_saved, "target"),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
          @bridge.get(v_saved, "position"),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_camera.val, "quaternion"), "copy", [
          @bridge.get(v_saved, "rotation"),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_controls.val, "enabled")) {
          @bridge.call(v_controls.val, "update", []) |> ignore
        }
        ({
          v_camera_goal.val = @bridge.get(v_saved, "cameraGoal")
          v_camera_goal.val
        })
        |> ignore
        ({
          v_following.val = @bridge.get(v_saved, "following")
          v_following.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("title")]),
          "textContent",
          @bridge.get(v_saved, "title"),
        )
        |> ignore
        for
          item_23382 in @bridge.entries(
            @bridge.list([
              @bridge.value("mechanics"),
              @bridge.value("close-cutaway"),
            ]),
          ) {
          let v_name : @bridge.V = item_23382
          @bridge.put(
            @bridge.invoke(v_get, [v_name]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
        }
        for
          item_23461 in @bridge.entries(
            @bridge.list([
              @bridge.value("markers"),
              @bridge.value("walk"),
              @bridge.value("overview"),
            ]),
          ) {
          let v_name : @bridge.V = item_23461
          @bridge.put(
            @bridge.invoke(v_get, [v_name]),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("hint")]),
          "hidden",
          @bridge.get(v_saved, "hint"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("move")]),
          "hidden",
          @bridge.get(v_saved, "move"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("plan")]),
          "hidden",
          @bridge.value(!@bridge.equal(v_world.val, @bridge.value("campus"))),
        )
        |> ignore
        for
          item_23660 in @bridge.entries(
            @bridge.list([
              @bridge.value("record"),
              @bridge.value("back"),
              @bridge.value("play"),
            ]),
          ) {
          let v_name : @bridge.V = item_23660
          @bridge.put(
            @bridge.invoke(v_get, [v_name]),
            "hidden",
            @bridge.value(
              !@bridge.equal(v_world.val, @bridge.value("workshop")),
            ),
          )
          |> ignore
        }
        @bridge.invoke(v_set_playing.val, [@bridge.get(v_saved, "playing")])
        |> ignore
        @bridge.call(v_opener, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.missing
      })
      v_move.val = @bridge.value((v_dx : @bridge.V, v_dz : @bridge.V) => {
        let v_can_walk : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_limits : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
          ) {
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(30))),
            @bridge.value(30),
            @bridge.value(-@bridge.number(@bridge.value(21))),
            @bridge.value(24),
          ])
        } else {
          @bridge.or_else(@bridge.get(v_workshop.val, "walkBounds"), () => {
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(24))),
              @bridge.value(24),
              @bridge.value(2.4),
              @bridge.value(8.6),
            ])
          })
        }
        v_can_walk.val = if @bridge.truth(
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("workshop"))),
          ) {
          @bridge.get(v_workshop.val, "canWalk")
        } else {
          @bridge.missing
        }
        let v_steps : @bridge.V = if @bridge.truth(v_can_walk.val) {
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.call(@bridge.global("Math"), "ceil", [
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "hypot", [v_dx, v_dz]),
                ) /
                @bridge.number(@bridge.value(0.15)),
              ),
            ]),
          ])
        } else {
          @bridge.value(1)
        }
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_30432 = true
          while true {
            if first_30432 {
              first_30432 = false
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
            if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_steps, "<"))) {
              break
            }
            let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
            v_x.val = @bridge.call(
              @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
              "clamp",
              [
                @bridge.add(
                  @bridge.get(@bridge.get(v_camera.val, "position"), "x"),
                  @bridge.value(@bridge.number(v_dx) / @bridge.number(v_steps)),
                ),
                @bridge.get(v_limits, @bridge.text(@bridge.value(0))),
                @bridge.get(v_limits, @bridge.text(@bridge.value(1))),
              ],
            )
            v_z.val = @bridge.call(
              @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
              "clamp",
              [
                @bridge.add(
                  @bridge.get(@bridge.get(v_camera.val, "position"), "z"),
                  @bridge.value(@bridge.number(v_dz) / @bridge.number(v_steps)),
                ),
                @bridge.get(v_limits, @bridge.text(@bridge.value(2))),
                @bridge.get(v_limits, @bridge.text(@bridge.value(3))),
              ],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_can_walk.val)),
                  () => @bridge.invoke(v_can_walk.val, [v_x.val, v_z.val]),
                ),
              ) {
              @bridge.put(@bridge.get(v_camera.val, "position"), "x", v_x.val)
              |> ignore
              @bridge.put(@bridge.get(v_camera.val, "position"), "z", v_z.val)
              |> ignore
            } else {
              if @bridge.truth(
                  @bridge.invoke(v_can_walk.val, [
                    v_x.val,
                    @bridge.get(@bridge.get(v_camera.val, "position"), "z"),
                  ]),
                ) {
                @bridge.put(@bridge.get(v_camera.val, "position"), "x", v_x.val)
                |> ignore
              }
              if @bridge.truth(
                  @bridge.invoke(v_can_walk.val, [
                    @bridge.get(@bridge.get(v_camera.val, "position"), "x"),
                    v_z.val,
                  ]),
                ) {
                @bridge.put(@bridge.get(v_camera.val, "position"), "z", v_z.val)
                |> ignore
              }
            }
          }
        }
        @bridge.missing
      })
      v_walk.val = @bridge.value((v_dt : @bridge.V) => {
        let v_sin : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_cos : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_forward : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.alternative(
                @bridge.call(v_keys.val, "has", [@bridge.value("KeyW")]),
                () => {
                  @bridge.call(v_keys.val, "has", [@bridge.value("ArrowUp")])
                },
              ),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.alternative(
                @bridge.call(v_keys.val, "has", [@bridge.value("KeyS")]),
                () => {
                  @bridge.call(v_keys.val, "has", [@bridge.value("ArrowDown")])
                },
              ),
            ]),
          ),
        )
        let v_side : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.call(v_keys.val, "has", [@bridge.value("KeyD")]),
            ]),
          ) -
          @bridge.number(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.call(v_keys.val, "has", [@bridge.value("KeyA")]),
            ]),
          ),
        )
        @bridge.put(
          v_angle.val,
          "y",
          @bridge.add(
            @bridge.get(v_angle.val, "y"),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(@bridge.global("Number"), [
                          @bridge.call(v_keys.val, "has", [
                            @bridge.value("ArrowLeft"),
                          ]),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.invoke(@bridge.global("Number"), [
                          @bridge.call(v_keys.val, "has", [
                            @bridge.value("ArrowRight"),
                          ]),
                        ]),
                      ),
                    ),
                  ) *
                  @bridge.number(v_dt),
                ),
              ) *
              @bridge.number(@bridge.value(1.9)),
            ),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(v_camera.val, "quaternion"), "setFromEuler", [
          v_angle.val,
        ])
        |> ignore
        let v_distance : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_dt) * @bridge.number(@bridge.value(4.7)),
            ),
          ) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.call(@bridge.global("Math"), "hypot", [v_forward, v_side]),
            ]),
          ),
        )
        v_sin.val = @bridge.call(@bridge.global("Math"), "sin", [
          @bridge.get(v_angle.val, "y"),
        ])
        v_cos.val = @bridge.call(@bridge.global("Math"), "cos", [
          @bridge.get(v_angle.val, "y"),
        ])
        @bridge.invoke(v_move.val, [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_side) * @bridge.number(v_cos.val),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_forward) * @bridge.number(v_sin.val),
                  ),
                ),
              ),
            ) *
            @bridge.number(v_distance),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(-@bridge.number(v_side))) *
                    @bridge.number(v_sin.val),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_forward) * @bridge.number(v_cos.val),
                  ),
                ),
              ),
            ) *
            @bridge.number(v_distance),
          ),
        ])
        |> ignore
        @bridge.missing
      })
      v_resize.val = @bridge.value(() => {
        let v_width : @bridge.V = @bridge.get(v_stage, "clientWidth")
        let v_height : @bridge.V = @bridge.get(v_stage, "clientHeight")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_width, @bridge.value(2), "<")),
              () => {
                @bridge.value(@bridge.compare(v_height, @bridge.value(2), "<"))
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_ratio : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.global("devicePixelRatio"),
          @bridge.value(1.5),
          @bridge.call(@bridge.global("Math"), "sqrt", [
            @bridge.value(
              @bridge.number(@bridge.value(1600000)) /
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) * @bridge.number(v_height),
                ),
              ),
            ),
          ]),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_width, v_last_width.val)),
                () => @bridge.value(@bridge.equal(v_height, v_last_height.val)),
              ),
              () => @bridge.value(@bridge.equal(v_ratio, v_last_ratio.val)),
            ),
          ) {
          return @bridge.missing
        }
        ({
          v_last_width.val = v_width
          v_last_width.val
        })
        |> ignore
        ({
          v_last_height.val = v_height
          v_last_height.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_ratio, v_last_ratio.val)),
          ) {
          @bridge.call(v_renderer.val, "setPixelRatio", [v_ratio]) |> ignore
        }
        ({
          v_last_ratio.val = v_ratio
          v_last_ratio.val
        })
        |> ignore
        @bridge.call(v_renderer.val, "setSize", [
          v_width,
          v_height,
          @bridge.value(false),
        ])
        |> ignore
        @bridge.put(
          v_camera.val,
          "aspect",
          @bridge.value(@bridge.number(v_width) / @bridge.number(v_height)),
        )
        |> ignore
        @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
        if @bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.get(v_inspection.val, "model"), "shell"),
              "visible",
            ),
          ) {
          @bridge.invoke(v_aim_inspection_shell.val, []) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(!@bridge.truth(v_visit_room.val)),
                  () => @bridge.value(!@bridge.truth(v_inspection.val)),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(v_view.val, @bridge.value("overview")),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(v_world.val, @bridge.value("campus")),
                )
              },
            ),
          ) {
          @bridge.invoke(v_set_wide.val, [@bridge.value(false)]) |> ignore
        }
        @bridge.invoke(v_invalidate.val, []) |> ignore
        @bridge.missing
      })
      v_place_markers.val = @bridge.value(() => {
        let v_entries : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus"))),
          ) {
          v_campus_markers.val
        } else {
          v_workshop_markers.val
        }
        let v_width : @bridge.V = @bridge.get(v_stage, "clientWidth")
        let v_height : @bridge.V = @bridge.get(v_stage, "clientHeight")
        for
          item_32431 in @bridge.entries(@bridge.call(v_entries, "entries", [])) {
          let group_32442 : @bridge.V = item_32431
          let v_index : @bridge.V = @bridge.get(group_32442, "0")
          let group_32449 : @bridge.V = @bridge.get(group_32442, "1")
          let v_button : @bridge.V = @bridge.get(group_32449, "button")
          let v_position : @bridge.V = @bridge.get(group_32449, "position")
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(v_world.val, @bridge.value("workshop")),
                ),
                () => @bridge.value(!@bridge.equal(v_index, v_current_step.val)),
              ),
            ) {
            @bridge.put(v_button, "hidden", @bridge.value(true)) |> ignore
            continue
          }
          @bridge.call(
            @bridge.call(v_projected.val, "copy", [v_position]),
            "project",
            [v_camera.val],
          )
          |> ignore
          let v_visible : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_projected.val, "z"),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_projected.val, "z"),
                      @bridge.value(1),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.get(v_projected.val, "x"),
                    ]),
                    @bridge.value(0.94),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.get(v_projected.val, "y"),
                  ]),
                  @bridge.value(0.95),
                  "<",
                ),
              )
            },
          )
          @bridge.put(
            v_button,
            "hidden",
            @bridge.value(!@bridge.truth(v_visible)),
          )
          |> ignore
          if @bridge.truth(v_visible) {
            @bridge.put(
              @bridge.get(v_button, "style"),
              "left",
              @bridge.add(
                @bridge.call(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.get(v_projected.val, "x"),
                            @bridge.value(1),
                          ),
                        ) *
                        @bridge.number(v_width),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                  "toFixed",
                  [@bridge.value(1)],
                ),
                @bridge.value("px"),
              ),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "style"),
              "top",
              @bridge.add(
                @bridge.call(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(1)) -
                            @bridge.number(@bridge.get(v_projected.val, "y")),
                          ),
                        ) *
                        @bridge.number(v_height),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                  "toFixed",
                  [@bridge.value(1)],
                ),
                @bridge.value("px"),
              ),
            )
            |> ignore
          }
        }
        @bridge.missing
      })
      v_invalidate.val = @bridge.value(() => {
        ({
          v_dirty.val = @bridge.value(true)
          v_dirty.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_frame_id.val, @bridge.value(0))),
          ) {
          ({
            v_frame_id.val = @bridge.invoke(
              @bridge.global("requestAnimationFrame"),
              [v_draw.val],
            )
            v_frame_id.val
          })
          |> ignore
        }
        @bridge.missing
      })
      v_draw.val = @bridge.value((v_now : @bridge.V) => {
        ({
          v_frame_id.val = @bridge.value(0)
          v_frame_id.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.and_then(v_visit_room.val, () => {
              @bridge.value(!@bridge.truth(v_inspection.val))
            }),
          ) {
          return @bridge.missing
        }
        let v_moving : @bridge.V = @bridge.and_then(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_inspection.val)), () => {
            @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk")))
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_keys.val, "size"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        )
        let v_living : @bridge.V = @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_inspection.val)), () => {
              @bridge.value(@bridge.equal(v_world.val, @bridge.value("campus")))
            }),
            () => @bridge.value(!@bridge.truth(v_reduced_motion)),
          ),
          () => {
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.get(v_campus.val, "animate"),
            ])
          },
        )
        let v_dt : @bridge.V = if @bridge.truth(v_last_frame.val) {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_now) - @bridge.number(v_last_frame.val),
                ),
              ) /
              @bridge.number(@bridge.value(1000)),
            ),
            @bridge.value(0.055),
          ])
        } else {
          @bridge.value(0)
        }
        ({
          v_last_frame.val = v_now
          v_last_frame.val
        })
        |> ignore
        if @bridge.truth(@bridge.get(v_inspection.val, "playing")) {
          let v_next : @bridge.V = @bridge.add(
            @bridge.get(v_inspection.val, "phase"),
            @bridge.value(
              @bridge.number(v_dt) / @bridge.number(@bridge.value(3.6)),
            ),
          )
          @bridge.put(
            v_inspection.val,
            "phase",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_inspection.val, "operation"),
                    @bridge.value("run"),
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(v_next) % @bridge.number(@bridge.value(1)),
              )
            } else {
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(1),
                v_next,
              ])
            },
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_inspection.val, "phase"),
                  @bridge.value(1),
                ),
              ),
            ) {
            @bridge.invoke(v_play_inspection.val, [@bridge.value(false)])
            |> ignore
          }
          @bridge.invoke(v_update_inspection.val, []) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_playing.val, () => {
              @bridge.value(
                @bridge.equal(v_world.val, @bridge.value("workshop")),
              )
            }),
          ) {
          ({
            v_time.val = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(v_workshop.val, "duration"),
              @bridge.add(v_time.val, v_dt),
            ])
            v_time.val
          })
          |> ignore
          @bridge.invoke(v_update_production.val, []) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_time.val,
                    @bridge.get(v_workshop.val, "duration"),
                    ">=",
                  ),
                ),
                () => v_playing.val,
              ),
            ) {
            @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
          }
        }
        if @bridge.truth(v_moving) {
          @bridge.invoke(v_walk.val, [v_dt]) |> ignore
        }
        if @bridge.truth(v_camera_goal.val) {
          let v_fraction : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "exp", [
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_dt))) *
                  @bridge.number(@bridge.value(8)),
                ),
              ]),
            ),
          )
          @bridge.call(@bridge.get(v_camera.val, "position"), "lerp", [
            @bridge.get(v_camera_goal.val, "destination"),
            v_fraction,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_controls.val, "target"), "lerp", [
            @bridge.get(v_camera_goal.val, "target"),
            v_fraction,
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(
                      @bridge.get(v_camera.val, "position"),
                      "distanceToSquared",
                      [@bridge.get(v_camera_goal.val, "destination")],
                    ),
                    @bridge.value(0.0005),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(
                        @bridge.get(v_controls.val, "target"),
                        "distanceToSquared",
                        [@bridge.get(v_camera_goal.val, "target")],
                      ),
                      @bridge.value(0.0005),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [
              @bridge.get(v_camera_goal.val, "destination"),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [
              @bridge.get(v_camera_goal.val, "target"),
            ])
            |> ignore
            ({
              v_camera_goal.val = @bridge.missing
              v_camera_goal.val
            })
            |> ignore
          }
          @bridge.call(v_controls.val, "update", []) |> ignore
        }
        if @bridge.truth(v_living) {
          @bridge.call(v_campus.val, "animate", [
            @bridge.value(
              @bridge.number(v_now) / @bridge.number(@bridge.value(1000)),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(v_dirty.val, () => v_moving),
                    () => v_playing.val,
                  ),
                  () => v_living,
                ),
                () => v_camera_goal.val,
              ),
              () => @bridge.get(v_inspection.val, "playing"),
            ),
          ) {
          @bridge.call(v_renderer.val, "render", [
            @bridge.or_else(@bridge.get(v_inspection.val, "scene"), () => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_world.val, @bridge.value("campus")),
                  ),
                ) {
                v_campus_scene.val
              } else {
                v_workshop_scene.val
              }
            }),
            v_camera.val,
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(v_visit_room.val, () => {
                @bridge.value(!@bridge.truth(v_visit_ready.val))
              }),
            ) {
            ({
              v_visit_ready.val = @bridge.value(true)
              v_visit_ready.val
            })
            |> ignore
            @bridge.call(
              @bridge.get(@bridge.global("window"), "parent"),
              "postMessage",
              [
                @bridge.value("moontown:cutaway-ready"),
                @bridge.get(@bridge.global("location"), "origin"),
              ],
            )
            |> ignore
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_inspection.val))) {
            @bridge.invoke(v_place_markers.val, []) |> ignore
          }
          @bridge.put(@bridge.get(v_stage, "dataset"), "mode", v_world.val)
          |> ignore
          @bridge.put(
            @bridge.get(v_stage, "dataset"),
            "view",
            if @bridge.truth(v_inspection.val) {
              @bridge.value("cutaway")
            } else {
              v_view.val
            },
          )
          |> ignore
          if @bridge.truth(v_inspection.val) {
            @bridge.put(
              @bridge.get(v_stage, "dataset"),
              "cutaway",
              @bridge.get(v_inspection.val, "id"),
            )
            |> ignore
          } else {
            @bridge.remove(@bridge.get(v_stage, "dataset"), "cutaway") |> ignore
          }
          @bridge.put(
            @bridge.get(v_stage, "dataset"),
            "camera",
            @bridge.call(
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(
                      @bridge.get(v_camera.val, "position"),
                      "toArray",
                      [],
                    ),
                    @bridge.call(
                      @bridge.get(v_camera.val, "quaternion"),
                      "toArray",
                      [],
                    ),
                  ]),
                ),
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
          ({
            v_dirty.val = @bridge.value(false)
            v_dirty.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(v_moving, () => v_playing.val),
                  () => v_living,
                ),
                () => v_camera_goal.val,
              ),
              () => @bridge.get(v_inspection.val, "playing"),
            ),
          ) {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_frame_id.val, @bridge.value(0))),
            ) {
            ({
              v_frame_id.val = @bridge.invoke(
                @bridge.global("requestAnimationFrame"),
                [v_draw.val],
              )
              v_frame_id.val
            })
            |> ignore
          }
        } else {
          ({
            v_last_frame.val = @bridge.value(0)
            v_last_frame.val
          })
          |> ignore
        }
        @bridge.missing
      })
      v_renderer.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "WebGLRenderer"),
        [
          @bridge.object([
            ("canvas", v_canvas),
            ("antialias", @bridge.value(true)),
          ]),
        ],
      )
      @bridge.put(
        v_renderer.val,
        "outputColorSpace",
        @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
      )
      |> ignore
      let v_on_context_lost : @bridge.V = @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("loading")]),
          "textContent",
          @bridge.value("三维场景已暂停，请刷新后重试。"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("loading")]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.missing
      })
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("webglcontextlost"),
        v_on_context_lost,
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("webglcontextrestored"),
        @bridge.value(() => {
          @bridge.put(
            @bridge.invoke(v_get, [@bridge.value("loading")]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      v_visit_room.val = @bridge.and_then(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.global("window"), "parent"),
            @bridge.global("window"),
          ),
        ),
        () => {
          @bridge.invoke(@bridge.get(bindings, "inspectionRoom"), [
            @bridge.call(
              @bridge.construct(@bridge.global("URLSearchParams"), [
                @bridge.get(@bridge.global("location"), "search"),
              ]),
              "get",
              [@bridge.value("inspect")],
            ),
          ])
        },
      )
      v_campus_scene.val = if @bridge.truth(v_visit_room.val) {
        @bridge.null_value
      } else {
        @bridge.invoke(v_environment.val, [@bridge.value(14478049)])
      }
      v_campus.val = if @bridge.truth(v_visit_room.val) {
        @bridge.object([("rooms", @bridge.list([]))])
      } else {
        @bridge.invoke(@bridge.get(bindings, "buildCampus"), [
          v_campus_scene.val,
        ])
      }
      v_workshop_scene.val = @bridge.missing
      v_workshop.val = @bridge.missing
      v_equipment_record.val = @bridge.missing
      v_room.val = @bridge.alternative(v_visit_room.val, () => {
        @bridge.get(
          @bridge.get(v_campus.val, "rooms"),
          @bridge.text(@bridge.value(0)),
        )
      })
      v_world.val = @bridge.value("campus")
      v_view.val = @bridge.value("overview")
      v_time.val = @bridge.value(0)
      v_playing.val = @bridge.value(false)
      v_following.val = @bridge.value(false)
      v_current_step.val = @bridge.value(-@bridge.number(@bridge.value(1)))
      v_workshop_id.val = @bridge.missing
      v_navigation.val = @bridge.value(0)
      v_applied_hash.val = @bridge.null_value
      v_camera_goal.val = @bridge.missing
      v_dirty.val = @bridge.value(true)
      v_frame_id.val = @bridge.value(0)
      v_last_frame.val = @bridge.value(0)
      v_inspection.val = @bridge.null_value
      v_inspection_pending.val = @bridge.value(false)
      v_inspected_models.val = @bridge.construct(@bridge.global("Map"), [])
      v_keys.val = @bridge.construct(@bridge.global("Set"), [])
      v_angle.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Euler"),
        [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value("YXZ"),
        ],
      )
      v_projected.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
        [],
      )
      let _v_target_delta : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
        [],
      )
      let v_ground : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Plane"),
        [
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
          ),
          @bridge.value(0),
        ],
      )
      let v_pointer_ndc : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Vector2"),
        [],
      )
      v_point.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
        [],
      )
      let v_ray : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Raycaster"),
        [],
      )
      v_camera.val = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "PerspectiveCamera"),
        [
          @bridge.value(39),
          @bridge.value(1),
          @bridge.value(0.08),
          @bridge.value(250),
        ],
      )
      v_controls.val = @bridge.construct(
        @bridge.get(bindings, "OrbitControls"),
        [v_camera.val, v_canvas],
      )
      @bridge.put(v_controls.val, "minDistance", @bridge.value(5)) |> ignore
      @bridge.put(v_controls.val, "maxDistance", @bridge.value(185)) |> ignore
      @bridge.put(
        v_controls.val,
        "maxPolarAngle",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.12)),
        ),
      )
      |> ignore
      @bridge.put(v_controls.val, "zoomSpeed", @bridge.value(0.9)) |> ignore
      @bridge.call(v_controls.val, "addEventListener", [
        @bridge.value("change"),
        v_invalidate.val,
      ])
      |> ignore
      @bridge.call(v_controls.val, "addEventListener", [
        @bridge.value("start"),
        @bridge.value(() => {
          ({
            v_following.val = @bridge.value(false)
            v_following.val
          })
          |> ignore
          ({
            v_camera_goal.val = @bridge.missing
            v_camera_goal.val
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      v_room_buttons.val = @bridge.construct(@bridge.global("Map"), [])
      v_campus_markers.val = @bridge.list([])
      v_workshop_markers.val = @bridge.list([])
      v_step_buttons.val = @bridge.list([])
      for item_3034 in @bridge.entries(@bridge.get(v_campus.val, "rooms")) {
        let v_entry : @bridge.V = item_3034
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        let v_swatch : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("span")],
        )
        @bridge.put(v_swatch, "className", @bridge.value("room-dot")) |> ignore
        @bridge.put(
          @bridge.get(v_swatch, "style"),
          "backgroundColor",
          @equipment_shapes.dispatch_get_style(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Color"),
              [@bridge.get(v_entry, "color")],
            ),
            "getStyle",
            [],
          ),
        )
        |> ignore
        @bridge.call(v_swatch, "setAttribute", [
          @bridge.value("aria-hidden"),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.call(v_button, "append", [
          v_swatch,
          @bridge.get(v_entry, "name"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "room",
          @bridge.get(v_entry, "id"),
        )
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_select_room.val, [v_entry, @bridge.value(true)])
          }),
        ])
        |> ignore
        @bridge.call(
          @bridge.invoke(v_get, [@bridge.value("rooms")]),
          "append",
          [v_button],
        )
        |> ignore
        @bridge.call(v_room_buttons.val, "set", [
          @bridge.get(v_entry, "id"),
          v_button,
        ])
        |> ignore
        @bridge.call(v_campus_markers.val, "push", [
          @bridge.invoke(v_marker.val, [
            @bridge.get(v_entry, "name"),
            @bridge.get(v_entry, "position"),
            @bridge.value(() => {
              @bridge.invoke(v_select_room.val, [v_entry, @bridge.value(true)])
            }),
          ]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("back")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_show_campus.val, [@bridge.value(true)])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("overview")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_view.val, [@bridge.value("overview")])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("walk")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_view.val, [@bridge.value("walk")])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("reset")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.get(v_inspection.val, "model"), "shell"),
                  "visible",
                ),
              ) {
              @bridge.invoke(v_aim_inspection_shell.val, []) |> ignore
            } else if @bridge.truth(v_inspection.val) {
              @bridge.invoke(v_aim_inspection.val, [
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                  [@bridge.value(0), @bridge.value(1.55), @bridge.value(0)],
                ),
                @bridge.value(true),
              ])
              |> ignore
            } else {
              @bridge.invoke(v_set_view.val, [v_view.val]) |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("enter")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_show_workshop.val, [@bridge.value(true)])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("play")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_time.val,
                    @bridge.get(v_workshop.val, "duration"),
                    ">=",
                  ),
                ),
              ) {
              @bridge.invoke(v_replay.val, []) |> ignore
            } else {
              @bridge.invoke(v_set_playing.val, [
                @bridge.value(!@bridge.truth(v_playing.val)),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("replay")]),
        "addEventListener",
        [@bridge.value("click"), v_replay.val],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("inject-fault")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            let v_step : @bridge.V = @bridge.get(
              @bridge.get(v_workshop.val, "stages"),
              @bridge.text(v_current_step.val),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.get(v_equipment_record.val, "pending"),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_workshop.val, "injectFault", [
                          v_current_step.val,
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_equipment_record.val, "arm", [
              @bridge.get(v_step, "name"),
            ])
            |> ignore
            @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
            ({
              v_time.val = @bridge.get(v_step, "checkAt")
              v_time.val
            })
            |> ignore
            @bridge.invoke(v_update_production.val, []) |> ignore
            @bridge.put(
              @bridge.invoke(v_get, [@bridge.value("workshop-advanced")]),
              "open",
              @bridge.value(false),
            )
            |> ignore
            @bridge.call(
              @bridge.invoke(v_get, [@bridge.value("retest")]),
              "focus",
              [@bridge.object([("preventScroll", @bridge.value(true))])],
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("retest")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            let v_step : @bridge.V = @bridge.call(
              @bridge.get(v_workshop.val, "stages"),
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "name"),
                      @bridge.get(v_equipment_record.val, "pending"),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_step)), () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_workshop.val, "repairFault", []),
                    ),
                  )
                }),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_equipment_record.val, "add", [
              @bridge.value("repair"),
              @bridge.get(v_step, "name"),
            ])
            |> ignore
            @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
            ({
              v_time.val = @bridge.get(v_step, "checkAt")
              v_time.val
            })
            |> ignore
            let v_pose : @bridge.V = @bridge.invoke(v_update_production.val, [])
            @bridge.call(v_equipment_record.val, "add", [
              @bridge.value("retest"),
              @bridge.get(v_step, "name"),
              @bridge.get(v_pose, "reading"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.get(@bridge.get(v_pose, "reading"), "passed"),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_pose, "blocked")),
                    )
                  },
                ),
              ) {
              @bridge.call(v_equipment_record.val, "clear", []) |> ignore
              @bridge.invoke(v_update_equipment_record.val, [
                v_pose,
                @bridge.value(false),
              ])
              |> ignore
            }
            @bridge.invoke(v_render_equipment_record.val, []) |> ignore
            @bridge.call(
              @bridge.invoke(v_get, [@bridge.value("progress")]),
              "focus",
              [@bridge.object([("preventScroll", @bridge.value(true))])],
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("progress")]),
        "addEventListener",
        [
          @bridge.value("input"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(v_world.val, @bridge.value("workshop")),
                  ),
                  () => v_inspection.val,
                ),
              ) {
              return @bridge.missing
            }
            @bridge.invoke(v_set_playing.val, [@bridge.value(false)]) |> ignore
            ({
              v_following.val = @bridge.value(
                @bridge.equal(v_view.val, @bridge.value("overview")),
              )
              v_following.val
            })
            |> ignore
            ({
              v_time.val = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_event, "currentTarget"),
                        "valueAsNumber",
                      ),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                ) *
                @bridge.number(@bridge.get(v_workshop.val, "duration")),
              )
              v_time.val
            })
            |> ignore
            @bridge.invoke(v_update_production.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("inspect")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(v_open_inspection.val, [
              @bridge.get(v_room.val, "id"),
              @bridge.add(
                @bridge.get(v_room.val, "name"),
                @bridge.value(" · 机械剖视"),
              ),
              @bridge.get(v_event, "currentTarget"),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("inspect-trolley")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(v_open_inspection.val, [
              v_workshop_id.val,
              @bridge.add(
                @bridge.get(v_room.val, "name"),
                @bridge.value(" · 机械剖视"),
              ),
              @bridge.get(v_event, "currentTarget"),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("close-cutaway")]),
        "addEventListener",
        [@bridge.value("click"), v_close_inspection.val],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("mechanics-references")]),
        "addEventListener",
        [
          @bridge.value("toggle"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.promise(() => {
              let v_current : @bridge.V = v_inspection.val
              let v_links : @bridge.V = @bridge.checked_invoke(v_get, [
                @bridge.value("reference-links"),
              ])
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_current)),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(v_event, "currentTarget"),
                              "open",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_links, "childElementCount"),
                          @bridge.value(0),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.put(
                v_links,
                "textContent",
                @bridge.value("正在加载资料…"),
              )
              |> ignore
              match
                @bridge.attempt_async(() => {
                  let group_26305 : @bridge.V = @bridge.resolve(
                    @bridge.invoke(
                      @bridge.get(
                        bindings, "load:./equipment-cutaway-references.js",
                      ),
                      [],
                    ),
                  )
                  let v_machine_references : @bridge.V = @bridge.get(
                    group_26305, "machineReferences",
                  )
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_inspection.val, v_current)),
                    ) {
                    @bridge.checked_call(
                      v_links,
                      "replaceChildren",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.checked_call(
                            @bridge.get(
                              v_machine_references,
                              @bridge.text(@bridge.get(v_current, "id")),
                            ),
                            "map",
                            [v_reference_link.val],
                          ),
                        ]),
                      ]),
                    )
                    |> ignore
                  }
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) =>
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_inspection.val, v_current)),
                    ) {
                    @bridge.put(
                      v_links,
                      "textContent",
                      @bridge.value("资料加载失败"),
                    )
                    |> ignore
                  }
              }
              @bridge.missing
            })
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("assemble")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_choose_operation.val, [@bridge.value("assemble")])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("run")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_choose_operation.val, [@bridge.value("run")])
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("shell")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_inspection_shell.val, [
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_inspection.val, "model"), "shell"),
                    "visible",
                  ),
                ),
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("phase")]),
        "addEventListener",
        [
          @bridge.value("input"),
          @bridge.value((v_event : @bridge.V) => {
            let v_phase : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(@bridge.get(v_event, "currentTarget"), "value"),
                ]),
              ) /
              @bridge.number(@bridge.value(100)),
            )
            @bridge.invoke(v_set_inspection_shell.val, [@bridge.value(false)])
            |> ignore
            @bridge.put(v_inspection.val, "phase", v_phase) |> ignore
            @bridge.invoke(v_play_inspection.val, [@bridge.value(false)])
            |> ignore
            @bridge.invoke(v_update_inspection.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_get, [@bridge.value("cycle")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_inspection_shell.val, [@bridge.value(false)])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_inspection.val, "phase"),
                    @bridge.value(1),
                    ">=",
                  ),
                ),
              ) {
              @bridge.put(v_inspection.val, "phase", @bridge.value(0)) |> ignore
            }
            @bridge.invoke(v_play_inspection.val, [
              @bridge.value(
                !@bridge.truth(@bridge.get(v_inspection.val, "playing")),
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.call(@bridge.global("window"), "addEventListener", [
        @bridge.value("popstate"),
        @bridge.value(() => {
          if @bridge.truth(v_visit_room.val) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.global("location"), "hash"),
                  v_applied_hash.val,
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(v_inspection.val) {
            @bridge.invoke(v_close_inspection.val, []) |> ignore
          }
          let v_entry : @bridge.V = @bridge.call(
            @bridge.get(v_campus.val, "rooms"),
            "find",
            [
              @bridge.value((v_room : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.invoke(v_workshop_hash.val, [v_room]),
                    @bridge.get(@bridge.global("location"), "hash"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(v_entry) {
            @bridge.invoke(v_show_workshop.val, [@bridge.value(false), v_entry])
            |> ignore
          } else {
            @bridge.invoke(v_show_campus.val, [@bridge.value(false)]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      let v_walk_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.list([
          @bridge.value("KeyW"),
          @bridge.value("KeyA"),
          @bridge.value("KeyS"),
          @bridge.value("KeyD"),
          @bridge.value("ArrowUp"),
          @bridge.value("ArrowDown"),
          @bridge.value("ArrowLeft"),
          @bridge.value("ArrowRight"),
        ]),
      ])
      @bridge.call(@bridge.global("window"), "addEventListener", [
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
                () => v_inspection.val,
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_close_inspection.val, []) |> ignore
          }
          @bridge.missing
        }),
        @bridge.object([("capture", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(v_inspection.val, () => {
                @bridge.get(v_event, "defaultPrevented")
              }),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_view.val, @bridge.value("walk"))),
                () => {
                  @bridge.call(v_walk_keys, "has", [
                    @bridge.get(v_event, "code"),
                  ])
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_keys.val, "add", [@bridge.get(v_event, "code")])
            |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "code"),
                    @bridge.value("Escape"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(v_view.val, @bridge.value("walk")),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_set_view.val, [@bridge.value("overview")])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(@bridge.global("window"), "addEventListener", [
        @bridge.value("keyup"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_keys.val, "delete", [@bridge.get(v_event, "code")])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.global("window"), "addEventListener", [
        @bridge.value("blur"),
        @bridge.value(() => @bridge.call(v_keys.val, "clear", [])),
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("blur"),
        @bridge.value(() => @bridge.call(v_keys.val, "clear", [])),
      ])
      |> ignore
      for
        item_28360 in @bridge.entries(
          @bridge.call(
            @bridge.invoke(v_get, [@bridge.value("move")]),
            "querySelectorAll",
            [@bridge.value("button")],
          ),
        ) {
        let v_button : @bridge.V = item_28360
        let v_key : @bridge.V = @bridge.get(
          @bridge.get(v_button, "dataset"),
          "move",
        )
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("pointerdown"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_button, "setPointerCapture", [
              @bridge.get(v_event, "pointerId"),
            ])
            |> ignore
            @bridge.call(v_keys.val, "add", [v_key]) |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("lostpointercapture"),
          @bridge.value(() => @bridge.call(v_keys.val, "delete", [v_key])),
        ])
        |> ignore
      }
      let mut v_pointer : @bridge.V = @bridge.missing
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("pointerdown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(v_inspection.val, () => {
                  @bridge.value(
                    !@bridge.equal(v_view.val, @bridge.value("walk")),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_event, "button"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_canvas, "setPointerCapture", [
            @bridge.get(v_event, "pointerId"),
          ])
          |> ignore
          ({
            v_pointer = @bridge.object([
              ("id", @bridge.get(v_event, "pointerId")),
              ("x", @bridge.get(v_event, "clientX")),
              ("y", @bridge.get(v_event, "clientY")),
              ("distance", @bridge.value(0)),
            ])
            v_pointer
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("pointermove"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_pointer, "id"),
                  @bridge.get(v_event, "pointerId"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_dx : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_event, "clientX")) -
            @bridge.number(@bridge.get(v_pointer, "x")),
          )
          let v_dy : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_event, "clientY")) -
            @bridge.number(@bridge.get(v_pointer, "y")),
          )
          ({
            v_pointer = {
              let object_29198 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_29198, v_pointer,
              ])
              |> ignore
              @bridge.put(object_29198, "x", @bridge.get(v_event, "clientX"))
              |> ignore
              @bridge.put(object_29198, "y", @bridge.get(v_event, "clientY"))
              |> ignore
              @bridge.put(
                object_29198,
                "distance",
                @bridge.add(
                  @bridge.get(v_pointer, "distance"),
                  @bridge.call(@bridge.global("Math"), "hypot", [v_dx, v_dy]),
                ),
              )
              |> ignore
              object_29198
            }
            v_pointer
          })
          |> ignore
          @bridge.put(
            v_angle.val,
            "y",
            @bridge.value(
              @bridge.number(@bridge.get(v_angle.val, "y")) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_dx) * @bridge.number(@bridge.value(0.005)),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_angle.val,
            "x",
            @bridge.call(
              @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
              "clamp",
              [
                @bridge.value(
                  @bridge.number(@bridge.get(v_angle.val, "x")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_dy) *
                      @bridge.number(@bridge.value(0.005)),
                    ),
                  ),
                ),
                @bridge.value(-@bridge.number(@bridge.value(1.25))),
                @bridge.value(1.25),
              ],
            ),
          )
          |> ignore
          @bridge.call(
            @bridge.get(v_camera.val, "quaternion"),
            "setFromEuler",
            [v_angle.val],
          )
          |> ignore
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("lostpointercapture"),
        @bridge.value(() => {
          ({
            v_pointer = @bridge.missing
            v_pointer
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_canvas, "addEventListener", [
        @bridge.value("pointerup"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_pointer, "id"),
                    @bridge.get(v_event, "pointerId"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_pointer, "distance"),
                      @bridge.value(5),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          let v_rect : @bridge.V = @bridge.call(
            v_canvas,
            "getBoundingClientRect",
            [],
          )
          @bridge.call(v_pointer_ndc, "set", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_event, "clientX")) -
                          @bridge.number(@bridge.get(v_rect, "left")),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_rect, "width")),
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
                          @bridge.number(@bridge.get(v_event, "clientY")) -
                          @bridge.number(@bridge.get(v_rect, "top")),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_rect, "height")),
                ),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_ray, "setFromCamera", [v_pointer_ndc, v_camera.val])
          |> ignore
          if @bridge.truth(
              @bridge.call(@bridge.get(v_ray, "ray"), "intersectPlane", [
                v_ground,
                v_point.val,
              ]),
            ) {
            let v_dx : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_point.val, "x")) -
              @bridge.number(
                @bridge.get(@bridge.get(v_camera.val, "position"), "x"),
              ),
            )
            let v_dz : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_point.val, "z")) -
              @bridge.number(
                @bridge.get(@bridge.get(v_camera.val, "position"), "z"),
              ),
            )
            let v_amount : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "min",
              [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(@bridge.value(3)) /
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(0.1),
                      @bridge.call(@bridge.global("Math"), "hypot", [v_dx, v_dz]),
                    ]),
                  ),
                ),
              ],
            )
            @bridge.invoke(v_move.val, [
              @bridge.value(@bridge.number(v_dx) * @bridge.number(v_amount)),
              @bridge.value(@bridge.number(v_dz) * @bridge.number(v_amount)),
            ])
            |> ignore
          }
          @bridge.invoke(v_invalidate.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      v_last_width.val = @bridge.missing
      v_last_height.val = @bridge.missing
      v_last_ratio.val = @bridge.missing
      v_visit_ready.val = @bridge.value(false)
      let v_observer : @bridge.V = @bridge.construct(
        @bridge.global("ResizeObserver"),
        [v_resize.val],
      )
      @bridge.call(v_observer, "observe", [v_stage]) |> ignore
      @bridge.invoke(v_resize.val, []) |> ignore
      if @bridge.truth(v_visit_room.val) {
        for
          item_35541 in @bridge.entries(
            @bridge.list([
              @bridge.value("plan"),
              @bridge.value("walk"),
              @bridge.value("overview"),
              @bridge.value("markers"),
            ]),
          ) {
          let v_name : @bridge.V = item_35541
          @bridge.put(
            @bridge.invoke(v_get, [v_name]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_get, [@bridge.value("title")]),
          "textContent",
          @bridge.add(
            @bridge.get(v_room.val, "name"),
            @bridge.value(" · 机械剖视"),
          ),
        )
        |> ignore
        @bridge.invoke(v_open_inspection.val, [
          @bridge.get(v_room.val, "id"),
          @bridge.get(
            @bridge.invoke(v_get, [@bridge.value("title")]),
            "textContent",
          ),
          @bridge.invoke(v_get, [@bridge.value("inspect")]),
        ])
        |> ignore
      } else {
        @bridge.invoke(v_select_room.val, [v_room.val, @bridge.value(false)])
        |> ignore
        @bridge.invoke(v_show_campus.val, [@bridge.value(false)]) |> ignore
        let v_entry : @bridge.V = @bridge.call(
          @bridge.get(v_campus.val, "rooms"),
          "find",
          [
            @bridge.value((v_room : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.invoke(v_workshop_hash.val, [v_room]),
                  @bridge.get(@bridge.global("location"), "hash"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(v_entry) {
          @bridge.invoke(v_show_workshop.val, [@bridge.value(false), v_entry])
          |> ignore
        }
      }
      None
    }) {
    Ok(Some(result)) => return result
    Ok(None) => ()
    Err(failure) => {
      let v_error : @bridge.V = failure
      @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
      @bridge.put(
        @bridge.invoke(v_get, [@bridge.value("loading")]),
        "textContent",
        @bridge.value("三维场景载入失败。请启用 WebGL 后刷新。"),
      )
      |> ignore
    }
  }
  @bridge.object([])
}
