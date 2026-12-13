///|
/// src/ui/landmark-studio/web/datacenter.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_street_clock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_viewport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reduced : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_renderer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sun : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_highlight : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_family : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active_flow : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_playing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_raf : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flow_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_aspect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rack_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slot_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_label_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rack_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slot_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rack_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slot_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_location : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigate_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_place_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_layers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_family : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_toggle_stats : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
  v_apply_location.val = @bridge.value(() => {
    let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_1098 : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(@bridge.global("location"), "hash"), "slice", [
        @bridge.value(1),
      ]),
      "split",
      [@bridge.value("/")],
    )
    let v_level : @bridge.V = @bridge.get(group_1098, "0")
    let v_rack : @bridge.V = @bridge.get(group_1098, "1")
    let v_slot : @bridge.V = @bridge.get(group_1098, "2")
    v_id.val = if @bridge.truth(
        @bridge.call(v_views.val, "some", [
          @bridge.value((v_view : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_view, "study"), "id"),
                v_level,
              ),
            )
          }),
        ]),
      ) {
      v_level
    } else {
      @bridge.value("site")
    }
    let v_next_rack : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.call(v_rack_views.val, "includes", [v_id.val]),
          () => @bridge.call(v_rack_ids.val, "includes", [v_rack]),
        ),
      ) {
      v_rack
    } else {
      @bridge.get(v_rack_ids.val, @bridge.text(@bridge.value(0)))
    }
    let v_next_slot : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.call(v_slot_views.val, "includes", [v_id.val]),
          () => @bridge.call(v_slot_ids.val, "includes", [v_slot]),
        ),
      ) {
      v_slot
    } else {
      @bridge.get(v_slot_ids.val, @bridge.text(@bridge.value(0)))
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_current.val, "study"), "id"),
                v_id.val,
              ),
            ),
            () => @bridge.value(@bridge.equal(v_rack_id.val, v_next_rack)),
          ),
          () => @bridge.value(@bridge.equal(v_slot_id.val, v_next_slot)),
        ),
      ) {
      return @bridge.missing
    }
    ({
      v_rack_id.val = v_next_rack
      v_rack_id.val
    })
    |> ignore
    ({
      v_slot_id.val = v_next_slot
      v_slot_id.val
    })
    |> ignore
    @bridge.invoke(v_show_view.val, [v_id.val]) |> ignore
    @bridge.missing
  })
  v_navigate_view.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let group_1531 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_rack : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1531, "rack"),
      () => v_rack_id.val,
    )
    let v_slot : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1531, "slot"),
      () => v_slot_id.val,
    )
    let v_parts : @bridge.V = @bridge.list([v_id])
    if @bridge.truth(@bridge.call(v_rack_views.val, "includes", [v_id])) {
      @bridge.call(v_parts, "push", [
        if @bridge.truth(@bridge.call(v_rack_ids.val, "includes", [v_rack])) {
          v_rack
        } else {
          @bridge.get(v_rack_ids.val, @bridge.text(@bridge.value(0)))
        },
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.call(v_slot_views.val, "includes", [v_id])) {
      @bridge.call(v_parts, "push", [
        if @bridge.truth(@bridge.call(v_slot_ids.val, "includes", [v_slot])) {
          v_slot
        } else {
          @bridge.get(v_slot_ids.val, @bridge.text(@bridge.value(0)))
        },
      ])
      |> ignore
    }
    let v_hash : @bridge.V = @bridge.add(
      @bridge.value("#"),
      @bridge.call(v_parts, "join", [@bridge.value("/")]),
    )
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
          @bridge.null_value,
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
    @bridge.invoke(v_apply_location.val, []) |> ignore
    @bridge.missing
  })
  v_invalidate.val = @bridge.value(() => {
    ({
      v_dirty.val = @bridge.value(5)
      v_dirty.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_raf.val)), () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
          )
        }),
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
  v_render.val = @bridge.value((v_now : @bridge.V) => {
    ({
      v_raf.val = @bridge.value(0)
      v_raf.val
    })
    |> ignore
    if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
      ({
        v_last_time.val = @bridge.value(0)
        v_last_time.val
      })
      |> ignore
      return @bridge.missing
    }
    let v_dt : @bridge.V = if @bridge.truth(v_last_time.val) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_now) - @bridge.number(v_last_time.val),
            ),
          ) /
          @bridge.number(@bridge.value(1000)),
        ),
        @bridge.value(0.05),
      ])
    } else {
      @bridge.value(0)
    }
    ({
      v_last_time.val = v_now
      v_last_time.val
    })
    |> ignore
    @bridge.call(v_controls.val, "update", []) |> ignore
    if @bridge.truth(
        @bridge.and_then(v_playing.val, () => {
          @bridge.value(!@bridge.equal(v_family.val, @bridge.value("none")))
        }),
      ) {
      ({
        v_flow_time.val = @bridge.add(v_flow_time.val, v_dt)
        v_flow_time.val
      })
      |> ignore
      @bridge.call(v_flows.val, "tick", [v_flow_time.val]) |> ignore
    }
    @bridge.call(v_renderer.val, "render", [v_scene.val, v_camera.val])
    |> ignore
    @bridge.invoke(v_place_labels.val, []) |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "view",
      @bridge.get(@bridge.get(v_current.val, "study"), "id"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "camera",
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.get(v_camera.val, "position"), "toArray", []),
          "map",
          [
            @bridge.value((v_v : @bridge.V) => {
              @bridge.call(v_v, "toFixed", [@bridge.value(4)])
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
    @bridge.put(@bridge.get(v_viewport.val, "dataset"), "family", v_family.val)
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "playing",
      @bridge.invoke(@bridge.global("String"), [v_playing.val]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "parts",
      @bridge.get(
        @bridge.get(@bridge.get(v_current.val, "study"), "parts"),
        "length",
      ),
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
            () => {
              @bridge.and_then(v_playing.val, () => {
                @bridge.value(
                  !@bridge.equal(v_family.val, @bridge.value("none")),
                )
              })
            },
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
  v_place_labels.val = @bridge.value(() => {
    let v_entities : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_boxes : @bridge.V = @bridge.list([])
    v_entities.val = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(v_current.val, "entities"),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_b, "id"),
                      @bridge.get(v_selected.val, "id"),
                    ),
                  ),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(0)
              },
            ) -
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_a, "id"),
                      @bridge.get(v_selected.val, "id"),
                    ),
                  ),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(0)
              },
            ),
          )
        }),
      ],
    )
    for item_2838 in @bridge.entries(v_entities.val) {
      let v_entity : @bridge.V = item_2838
      let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_point : @bridge.V = @bridge.call(
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [],
        ),
        "fromArray",
        [@bridge.get(v_entity, "position")],
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_entity, "id"),
              @bridge.value("heatsink"),
            ),
          ),
        ) {
        @bridge.put(
          v_point,
          "y",
          @bridge.add(
            @bridge.get(v_point, "y"),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(
                        @bridge.invoke(v__dollar.val, [@bridge.value("explode")]),
                        "value",
                      ),
                    ]),
                  ) /
                  @bridge.number(@bridge.value(100)),
                ),
              ) *
              @bridge.number(@bridge.value(0.12)),
            ),
          ),
        )
        |> ignore
      }
      @bridge.call(v_point, "project", [v_camera.val]) |> ignore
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
        @bridge.number(@bridge.get(v_viewport.val, "clientWidth")),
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
        @bridge.number(@bridge.get(v_viewport.val, "clientHeight")),
      )
      let v_label : @bridge.V = @bridge.call(v_label_nodes.val, "get", [
        @bridge.get(v_entity, "id"),
      ])
      let v_width : @bridge.V = @bridge.alternative(
        @bridge.get(v_label, "offsetWidth"),
        () => @bridge.value(100),
      )
      let v_height : @bridge.V = @bridge.value(30)
      let v_b : @bridge.V = @bridge.object([
        (
          "left",
          @bridge.value(
            @bridge.number(v_x.val) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ),
        (
          "right",
          @bridge.add(
            v_x.val,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ),
        (
          "top",
          @bridge.value(@bridge.number(v_y.val) - @bridge.number(v_height)),
        ),
        ("bottom", @bridge.add(v_y.val, @bridge.value(6))),
      ])
      let v_overlaps : @bridge.V = @bridge.call(v_boxes, "some", [
        @bridge.value((v_a : @bridge.V) => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_a, "left"),
                    @bridge.add(@bridge.get(v_b, "right"), @bridge.value(7)),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_a, "right"),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_b, "left")) -
                        @bridge.number(@bridge.value(7)),
                      ),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_a, "top"),
                    @bridge.add(@bridge.get(v_b, "bottom"), @bridge.value(5)),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_a, "bottom"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_b, "top")) -
                    @bridge.number(@bridge.value(5)),
                  ),
                  ">",
                ),
              )
            },
          )
        }),
      ])
      v_bottom.val = if @bridge.truth(
          @bridge.value(@bridge.equal(v_family.val, @bridge.value("none"))),
        ) {
        @bridge.value(115)
      } else {
        @bridge.value(235)
      }
      @bridge.put(
        v_label,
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
                              @bridge.value("show-labels"),
                            ]),
                            "checked",
                          ),
                        ),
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
                      @bridge.compare(
                        v_x.val,
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_width) /
                            @bridge.number(@bridge.value(2)),
                          ),
                          @bridge.value(8),
                        ),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_x.val,
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(v_viewport.val, "clientWidth"),
                            ) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_width) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ),
                          ),
                        ) -
                        @bridge.number(@bridge.value(8)),
                      ),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_y.val, @bridge.value(140), "<"))
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_y.val,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_viewport.val, "clientHeight")) -
                    @bridge.number(v_bottom.val),
                  ),
                  ">",
                ),
              )
            },
          ),
          () => v_overlaps,
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_label, "hidden"))),
        ) {
        @bridge.call(v_boxes, "push", [v_b]) |> ignore
      }
      @bridge.put(
        @bridge.get(v_label, "style"),
        "left",
        @bridge.add(v_x.val, @bridge.value("px")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_label, "style"),
        "top",
        @bridge.add(v_y.val, @bridge.value("px")),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_resize.val = @bridge.value(() => {
    let v_w : @bridge.V = @bridge.get(v_viewport.val, "clientWidth")
    let v_h : @bridge.V = @bridge.get(v_viewport.val, "clientHeight")
    let v_next : @bridge.V = @bridge.value(
      @bridge.number(v_w) / @bridge.number(v_h),
    )
    @bridge.invoke(@bridge.get(bindings, "resizeScene"), [
      v_renderer.val,
      v_w,
      v_h,
    ])
    |> ignore
    @bridge.put(v_camera.val, "aspect", v_next) |> ignore
    if @bridge.truth(v_aspect.val) {
      let v_fit : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.35)) / @bridge.number(v_next),
            ),
          ]),
        ) /
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.35)) / @bridge.number(v_aspect.val),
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
          [v_fit],
        ),
        "add",
        [@bridge.get(v_controls.val, "target")],
      )
      |> ignore
    }
    ({
      v_aspect.val = v_next
      v_aspect.val
    })
    |> ignore
    @bridge.call(v_camera.val, "setViewOffset", [
      v_w,
      v_h,
      @bridge.value(0),
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_family.val, @bridge.value("none"))),
        ) {
        @bridge.value(10)
      } else {
        @bridge.value(60)
      },
      v_w,
      v_h,
    ])
    |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_reset_camera.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_mode : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("overview")
    })
    let v_study : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_damping : @bridge.V = @bridge.get(v_controls.val, "enableDamping")
    @bridge.put(v_controls.val, "enableDamping", @bridge.value(false)) |> ignore
    @bridge.call(v_controls.val, "update", []) |> ignore
    ({
      v_camera_mode.val = v_mode
      v_camera_mode.val
    })
    |> ignore
    v_study.val = @bridge.get(v_current.val, "study")
    let v_target : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), []),
      "fromArray",
      [@bridge.get(v_study.val, "focus")],
    )
    let v_offset : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), []),
      "fromArray",
      [@bridge.get(v_study.val, "detail_offset")],
    )
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode, @bridge.value("reverse"))),
      ) {
      @bridge.put(
        v_offset,
        "x",
        @bridge.value(
          @bridge.number(@bridge.get(v_offset, "x")) *
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1)))),
        ),
      )
      |> ignore
      @bridge.put(
        v_offset,
        "z",
        @bridge.value(
          @bridge.number(@bridge.get(v_offset, "z")) *
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1)))),
        ),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_mode, @bridge.value("top")))) {
      @bridge.call(v_offset, "set", [
        @bridge.value(0),
        @bridge.call(v_offset, "length", []),
        @bridge.value(0.0001),
      ])
      |> ignore
    }
    let v_framing : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_study.val, "id"), @bridge.value("site")),
        ),
      ) {
      @bridge.value(1.22)
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_study.val, "id"), @bridge.value("rack")),
        ),
      ) {
      @bridge.value(1.2)
    } else {
      @bridge.value(1)
    }
    @bridge.call(v_offset, "multiplyScalar", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_framing) *
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_family.val, @bridge.value("none")),
                  ),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(1.16)
              },
            ),
          ),
        ) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.35)) /
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_viewport.val, "clientWidth")) /
                  @bridge.number(@bridge.get(v_viewport.val, "clientHeight")),
                ),
              ),
            ),
          ]),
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
    @bridge.put(
      v_camera.val,
      "near",
      @bridge.value(
        @bridge.number(@bridge.get(v_study.val, "span")) /
        @bridge.number(@bridge.value(5000)),
      ),
    )
    |> ignore
    @bridge.put(
      v_camera.val,
      "far",
      @bridge.value(
        @bridge.number(@bridge.get(v_study.val, "span")) *
        @bridge.number(@bridge.value(60)),
      ),
    )
    |> ignore
    @bridge.call(v_camera.val, "updateProjectionMatrix", []) |> ignore
    @bridge.put(
      v_controls.val,
      "minDistance",
      @bridge.value(
        @bridge.number(@bridge.get(v_study.val, "span")) *
        @bridge.number(@bridge.value(0.045)),
      ),
    )
    |> ignore
    @bridge.put(
      v_controls.val,
      "maxDistance",
      @bridge.value(
        @bridge.number(@bridge.get(v_study.val, "span")) *
        @bridge.number(@bridge.value(8)),
      ),
    )
    |> ignore
    @bridge.call(v_controls.val, "update", []) |> ignore
    @bridge.put(v_controls.val, "enableDamping", v_damping) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_select.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_focus : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_entity : @bridge.V = @bridge.call(
      @bridge.get(v_current.val, "entities"),
      "find",
      [
        @bridge.value((v_e : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_e, "id"), v_id))
        }),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_entity))) {
      return @bridge.missing
    }
    ({
      v_selected.val = v_entity
      v_selected.val
    })
    |> ignore
    @bridge.put(@bridge.get(v_viewport.val, "dataset"), "selected", v_id)
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("device-selection")]),
      "hidden",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-kind")]),
      "textContent",
      @bridge.get(v_entity, "kind"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-name")]),
      "textContent",
      @bridge.get(v_entity, "name"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-detail")]),
      "textContent",
      @bridge.get(v_entity, "detail"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("focus")]),
      "disabled",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "disabled",
      @bridge.value(!@bridge.truth(@bridge.get(v_entity, "visit"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.get(v_entity, "visit"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "textContent",
      if @bridge.truth(@bridge.get(v_entity, "visit")) {
        @bridge.value(
          "进入" +
          @bridge.text(
            @bridge.get(
              v_names.val,
              @bridge.text(@bridge.get(v_entity, "visit")),
            ),
          ) +
          "",
        )
      } else {
        @bridge.value("进入")
      },
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-entity]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "entity"),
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
      @bridge.value((v_n : @bridge.V, v_key : @bridge.V) => {
        @bridge.call(@bridge.get(v_n, "classList"), "toggle", [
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
      ({
        v_highlight.val = @bridge.null_value
        v_highlight.val
      })
      |> ignore
    }
    let v_group : @bridge.V = @bridge.call(
      @bridge.get(v_model.val, "layers"),
      "get",
      [v_id],
    )
    if @bridge.truth(v_group) {
      let v_bounds : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Box3"), []),
        "setFromObject",
        [v_group],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_bounds, "isEmpty", []))),
        ) {
        ({
          v_highlight.val = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Box3Helper"),
            [v_bounds, @bridge.value(8100451)],
          )
          v_highlight.val
        })
        |> ignore
        @bridge.put(
          @bridge.get(v_highlight.val, "material"),
          "depthTest",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_highlight.val, "material"),
          "transparent",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_highlight.val, "material"),
          "opacity",
          @bridge.value(0.75),
        )
        |> ignore
        @bridge.put(v_highlight.val, "renderOrder", @bridge.value(10)) |> ignore
        @bridge.call(v_scene.val, "add", [v_highlight.val]) |> ignore
      }
    }
    if @bridge.truth(v_focus) {
      let v_span : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_target : @bridge.V = @bridge.call(
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [],
        ),
        "fromArray",
        [@bridge.get(v_entity, "position")],
      )
      v_span.val = @bridge.get(@bridge.get(v_current.val, "study"), "span")
      let mut v_distance : @bridge.V = @bridge.value(
        @bridge.number(v_span.val) *
        @bridge.number(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_current.val, "study"), "id"),
                  @bridge.value("site"),
                ),
              ),
            ) {
            @bridge.value(0.28)
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_current.val, "study"), "id"),
                  @bridge.value("hall"),
                ),
              ),
            ) {
            @bridge.value(0.21)
          } else {
            @bridge.value(0.22)
          },
        ),
      )
      if @bridge.truth(v_group) {
        let v_size : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
              [],
            ),
            "setFromObject",
            [v_group],
          ),
          "getSize",
          [
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [],
            ),
          ],
        )
        ({
          v_distance = @bridge.call(@bridge.global("Math"), "max", [
            v_distance,
            @bridge.value(
              @bridge.number(@bridge.call(v_size, "length", [])) *
              @bridge.number(@bridge.value(0.95)),
            ),
          ])
          v_distance
        })
        |> ignore
      }
      let v_direction : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.get(v_camera.val, "position"), "clone", []),
          "sub",
          [@bridge.get(v_controls.val, "target")],
        ),
        "normalize",
        [],
      )
      @bridge.call(@bridge.get(v_controls.val, "target"), "copy", [v_target])
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.get(v_camera.val, "position"), "copy", [v_target]),
        "addScaledVector",
        [
          v_direction,
          @bridge.value(
            @bridge.number(v_distance) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(@bridge.value(1.2)) /
                  @bridge.number(@bridge.get(v_camera.val, "aspect")),
                ),
              ]),
            ),
          ),
        ],
      )
      |> ignore
      @bridge.call(v_controls.val, "update", []) |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_enter.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_selected.val, "visit"))),
      ) {
      return @bridge.missing
    }
    let v_rack : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_selected.val, "visit"),
            @bridge.value("rack"),
          ),
        ),
      ) {
      @bridge.get(v_selected.val, "id")
    } else {
      v_rack_id.val
    }
    let v_slot : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_selected.val, "visit"),
            @bridge.value("server"),
          ),
        ),
      ) {
      @bridge.get(v_selected.val, "id")
    } else {
      v_slot_id.val
    }
    @bridge.invoke(v_navigate_view.val, [
      @bridge.get(v_selected.val, "visit"),
      @bridge.object([("rack", v_rack), ("slot", v_slot)]),
    ])
    |> ignore
    @bridge.missing
  })
  v_layers.val = @bridge.value(() => {
    if @bridge.truth(v_renderer.val) {
      @bridge.put(
        @bridge.get(v_renderer.val, "shadowMap"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
    }
    let v_cut : @bridge.V = @bridge.get(
      @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
      "checked",
    )
    if @bridge.truth(
        @bridge.call(@bridge.get(v_model.val, "layers"), "has", [
          @bridge.value("shell"),
        ]),
      ) {
      @bridge.put(
        @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
          @bridge.value("shell"),
        ]),
        "visible",
        @bridge.value(!@bridge.truth(v_cut)),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_model.val, "layers"), "has", [
          @bridge.value("walls"),
        ]),
      ) {
      @bridge.put(
        @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
          @bridge.value("walls"),
        ]),
        "visible",
        @bridge.value(!@bridge.truth(v_cut)),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_model.val, "layers"), "has", [
          @bridge.value("lid"),
        ]),
      ) {
      @bridge.put(
        @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
          @bridge.value("lid"),
        ]),
        "visible",
        @bridge.value(!@bridge.truth(v_cut)),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_model.val, "layers"), "has", [
          @bridge.value("containment"),
        ]),
      ) {
      @bridge.put(
        @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
          @bridge.value("containment"),
        ]),
        "visible",
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("containment")]),
          "checked",
        ),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_model.val, "layers"), "has", [
          @bridge.value("heatsink"),
        ]),
      ) {
      @bridge.put(
        @bridge.get(
          @bridge.call(@bridge.get(v_model.val, "layers"), "get", [
            @bridge.value("heatsink"),
          ]),
          "position",
        ),
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(
                    @bridge.invoke(v__dollar.val, [@bridge.value("explode")]),
                    "value",
                  ),
                ]),
              ) /
              @bridge.number(@bridge.value(100)),
            ),
          ) *
          @bridge.number(@bridge.value(0.12)),
        ),
      )
      |> ignore
    }
    if @bridge.truth(v_selected.val) {
      @bridge.invoke(v_select.val, [@bridge.get(v_selected.val, "id")])
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "cutaway",
      @bridge.invoke(@bridge.global("String"), [v_cut]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_viewport.val, "dataset"),
      "explode",
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("explode")]),
        "value",
      ),
    )
    |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_set_family.val = @bridge.value((v_next : @bridge.V) => {
    let v_factor : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_family.val, @bridge.value("none"))),
          () => @bridge.value(!@bridge.equal(v_next, @bridge.value("none"))),
        ),
      ) {
      @bridge.value(1.16)
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_family.val, @bridge.value("none"))),
          () => @bridge.value(@bridge.equal(v_next, @bridge.value("none"))),
        ),
      ) {
      @bridge.value(
        @bridge.number(@bridge.value(1)) / @bridge.number(@bridge.value(1.16)),
      )
    } else {
      @bridge.value(1)
    }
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
    ({
      v_family.val = v_next
      v_family.val
    })
    |> ignore
    let v_list : @bridge.V = @bridge.call(
      @bridge.get(v_current.val, "flows"),
      "filter",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(@bridge.get(v_f, "family"), v_family.val),
            ),
            () => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(v_family.val, @bridge.value("cooling")),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_f, "family"),
                      @bridge.value("heat"),
                    ),
                  )
                },
              )
            },
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_list, "some", [
              @bridge.value((v_f : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_f, "id"), v_active_flow.val),
                )
              }),
            ]),
          ),
        ),
      ) {
      ({
        v_active_flow.val = @bridge.alternative(
          @bridge.get(@bridge.get(v_list, @bridge.text(@bridge.value(0))), "id"),
          () => @bridge.value(""),
        )
        v_active_flow.val
      })
      |> ignore
    }
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-family]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "family"),
                  v_next,
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("flow-story")]),
      "hidden",
      @bridge.value(@bridge.equal(v_next, @bridge.value("none"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
      "disabled",
      @bridge.value(@bridge.equal(v_next, @bridge.value("none"))),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("flow-steps")]),
      "replaceChildren",
      [],
    )
    |> ignore
    for item_8065 in @bridge.entries(@bridge.call(v_list, "entries", [])) {
      let group_8075 : @bridge.V = item_8065
      let v_index : @bridge.V = @bridge.get(group_8075, "0")
      let v_flow : @bridge.V = @bridge.get(group_8075, "1")
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(
        v_button,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
          " · " +
          @bridge.text(@bridge.get(v_flow, "title")) +
          "",
        ),
      )
      |> ignore
      @bridge.call(v_button, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [
          @bridge.value(
            @bridge.equal(@bridge.get(v_flow, "id"), v_active_flow.val),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          ({
            v_active_flow.val = @bridge.get(v_flow, "id")
            v_active_flow.val
          })
          |> ignore
          @bridge.invoke(v_set_family.val, [v_family.val]) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("flow-steps")]),
        "append",
        [v_button],
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("flow-detail")]),
      "textContent",
      @bridge.alternative(
        @bridge.get(
          @bridge.call(v_list, "find", [
            @bridge.value((v_f : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_f, "id"), v_active_flow.val),
              )
            }),
          ]),
          "detail",
        ),
        () => @bridge.value(""),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("flow-legend")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_next, @bridge.value("cooling"))),
        ) {
        @bridge.value("蓝 = 冷却介质 · 铜红 = 热量 / 热回流")
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.call(v_flows.val, "set", [v_next, v_active_flow.val]) |> ignore
    @bridge.invoke(v_resize.val, []) |> ignore
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_show_view.val = @bridge.value((v_id : @bridge.V) => {
    let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_data : @bridge.V = @bridge.alternative(
      @bridge.call(v_views.val, "find", [
        @bridge.value((v_v : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(@bridge.get(v_v, "study"), "id"), v_id),
          )
        }),
      ]),
      () => @bridge.get(v_views.val, @bridge.text(@bridge.value(0))),
    )
    @bridge.method_if(v_street_clock.val, "dispose", []) |> ignore
    ({
      v_street_clock.val = @bridge.null_value
      v_street_clock.val
    })
    |> ignore
    if @bridge.truth(v_model.val) {
      @bridge.call(v_scene.val, "remove", [@bridge.get(v_model.val, "root")])
      |> ignore
      @bridge.call(v_model.val, "dispose", []) |> ignore
      @bridge.call(v_scene.val, "remove", [@bridge.get(v_flows.val, "root")])
      |> ignore
      @bridge.call(v_flows.val, "dispose", []) |> ignore
    }
    if @bridge.truth(v_highlight.val) {
      @bridge.call(v_scene.val, "remove", [v_highlight.val]) |> ignore
      @bridge.call(@bridge.get(v_highlight.val, "geometry"), "dispose", [])
      |> ignore
      @bridge.call(@bridge.get(v_highlight.val, "material"), "dispose", [])
      |> ignore
      ({
        v_highlight.val = @bridge.null_value
        v_highlight.val
      })
      |> ignore
    }
    ({
      v_current.val = v_data
      v_current.val
    })
    |> ignore
    ({
      v_selected.val = @bridge.null_value
      v_selected.val
    })
    |> ignore
    @bridge.remove(@bridge.get(v_viewport.val, "dataset"), "selected") |> ignore
    ({
      v_model.val = @bridge.invoke(@bridge.get(bindings, "buildStudy"), [
        @bridge.get(v_data, "study"),
        v_materials.val,
      ])
      v_model.val
    })
    |> ignore
    ({
      v_flows.val = @bridge.invoke(@bridge.get(bindings, "buildFlows"), [
        @bridge.get(v_data, "flows"),
        @bridge.get(@bridge.get(v_data, "study"), "span"),
      ])
      v_flows.val
    })
    |> ignore
    @bridge.call(v_scene.val, "add", [
      @bridge.get(v_model.val, "root"),
      @bridge.get(v_flows.val, "root"),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "fixtureLights"), [
      @bridge.get(v_data, "study"),
      v_model.val,
    ])
    |> ignore
    let v_roads : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "modelRoads"),
      [@bridge.get(v_data, "study")],
    )
    if @bridge.truth(@bridge.get(v_roads, "length")) {
      let v_life : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "streetLife"),
        [v_roads],
      )
      @bridge.call(@bridge.get(v_model.val, "context"), "add", [
        @bridge.get(v_life, "root"),
      ])
      |> ignore
      ({
        v_street_clock.val = @bridge.invoke(
          @bridge.get(bindings, "runStreet"),
          [
            v_life,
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
          ],
        )
        v_street_clock.val
      })
      |> ignore
      @bridge.put(
        @bridge.get(v_viewport.val, "dataset"),
        "traffic",
        @bridge.invoke(@bridge.global("String"), [@bridge.get(v_life, "count")]),
      )
      |> ignore
    } else {
      @bridge.remove(@bridge.get(v_viewport.val, "dataset"), "traffic")
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("device-selection")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("title")]),
      "textContent",
      @bridge.get(@bridge.get(v_data, "study"), "title"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("chapter")]),
      "textContent",
      @bridge.get(@bridge.get(v_data, "study"), "subtitle"),
    )
    |> ignore
    v_context.val = if @bridge.truth(
        @bridge.value(@bridge.equal(v_id, @bridge.value("site"))),
      ) {
      @bridge.get(v_names.val, "site")
    } else {
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_names.val, "hall")) +
        "" +
        @bridge.text(
          if @bridge.truth(@bridge.call(v_rack_views.val, "includes", [v_id])) {
            @bridge.add(@bridge.value(" / "), v_rack_id.val)
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(
          if @bridge.truth(@bridge.call(v_slot_views.val, "includes", [v_id])) {
            @bridge.add(
              @bridge.add(
                @bridge.add(@bridge.value(" / "), v_slot_id.val),
                @bridge.value("–"),
              ),
              @bridge.add(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.call(v_slot_id.val, "slice", [@bridge.value(1)]),
                ]),
                @bridge.value(1),
              ),
            )
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("board"))),
            ) {
            @bridge.value(" / PCB")
          } else {
            @bridge.value("")
          },
        ) +
        "",
      )
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("location")]),
      "textContent",
      v_context.val,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("model-note")]),
      "textContent",
      @bridge.value("设计模型，非竣工模型。"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-count")]),
      "textContent",
      @bridge.add(
        @bridge.get(@bridge.get(v_data, "entities"), "length"),
        @bridge.value(" 项"),
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("entities")]),
      "replaceChildren",
      [],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("labels")]),
      "replaceChildren",
      [],
    )
    |> ignore
    @bridge.call(v_label_nodes.val, "clear", []) |> ignore
    for
      item_9952 in @bridge.entries(
        @bridge.call(@bridge.get(v_data, "entities"), "entries", []),
      ) {
      let group_9962 : @bridge.V = item_9952
      let v_index : @bridge.V = @bridge.get(group_9962, "0")
      let v_entity : @bridge.V = @bridge.get(group_9962, "1")
      let v_b : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      let v_n : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      let v_copy : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      let v_small : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("small")],
      )
      @bridge.put(
        @bridge.get(v_b, "dataset"),
        "entity",
        @bridge.get(v_entity, "id"),
      )
      |> ignore
      @bridge.call(v_b, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.value("false"),
      ])
      |> ignore
      @bridge.put(v_n, "className", @bridge.value("entity-index")) |> ignore
      @bridge.put(
        v_n,
        "textContent",
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.add(v_index, @bridge.value(1)),
          ]),
          "padStart",
          [@bridge.value(2), @bridge.value("0")],
        ),
      )
      |> ignore
      @bridge.put(v_copy, "textContent", @bridge.get(v_entity, "name"))
      |> ignore
      @bridge.put(v_small, "textContent", @bridge.get(v_entity, "kind"))
      |> ignore
      @bridge.call(v_copy, "append", [v_small]) |> ignore
      @bridge.call(v_b, "append", [v_n, v_copy]) |> ignore
      @bridge.call(v_b, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_select.val, [@bridge.get(v_entity, "id")])
        }),
      ])
      |> ignore
      @bridge.call(v_b, "addEventListener", [
        @bridge.value("dblclick"),
        @bridge.value(() => {
          @bridge.invoke(v_select.val, [@bridge.get(v_entity, "id")]) |> ignore
          @bridge.invoke(v_enter.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("entities")]),
        "append",
        [v_b],
      )
      |> ignore
      let v_label : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_label, "className", @bridge.value("model-label")) |> ignore
      @bridge.put(v_label, "textContent", @bridge.get(v_entity, "name"))
      |> ignore
      @bridge.call(v_label, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_select.val, [@bridge.get(v_entity, "id")])
        }),
      ])
      |> ignore
      @bridge.call(v_label, "addEventListener", [
        @bridge.value("dblclick"),
        @bridge.value(() => {
          @bridge.invoke(v_select.val, [@bridge.get(v_entity, "id")]) |> ignore
          @bridge.invoke(v_enter.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("labels")]),
        "append",
        [v_label],
      )
      |> ignore
      @bridge.call(v_label_nodes.val, "set", [
        @bridge.get(v_entity, "id"),
        v_label,
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-kind")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-name")]),
      "textContent",
      @bridge.value("设备"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entity-detail")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("focus")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("enter")]),
      "textContent",
      @bridge.value("进入"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
      "checked",
      @bridge.call(
        @bridge.list([
          @bridge.value("hall"),
          @bridge.value("server"),
          @bridge.value("board"),
        ]),
        "includes",
        [v_id],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("cutaway")]),
      "disabled",
      @bridge.call(
        @bridge.list([@bridge.value("rack"), @bridge.value("board")]),
        "includes",
        [v_id],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("containment-option")]),
      "hidden",
      @bridge.value(!@bridge.equal(v_id, @bridge.value("hall"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("explode-option")]),
      "hidden",
      @bridge.value(
        !@bridge.truth(
          @bridge.call(
            @bridge.list([@bridge.value("server"), @bridge.value("board")]),
            "includes",
            [v_id],
          ),
        ),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("explode")]),
      "value",
      @bridge.value(0),
    )
    |> ignore
    let v_s : @bridge.V = @bridge.get(@bridge.get(v_data, "study"), "span")
    @bridge.call(@bridge.get(v_sun.val, "position"), "set", [
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_s))) *
        @bridge.number(@bridge.value(0.45)),
      ),
      @bridge.value(@bridge.number(v_s) * @bridge.number(@bridge.value(0.85))),
      @bridge.value(@bridge.number(v_s) * @bridge.number(@bridge.value(0.6))),
    ])
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_sun.val, "target"), "position"),
      "fromArray",
      [@bridge.get(@bridge.get(v_data, "study"), "focus")],
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(@bridge.get(v_sun.val, "shadow"), "camera"),
      @bridge.object([
        (
          "left",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_s))) *
            @bridge.number(@bridge.value(0.65)),
          ),
        ),
        (
          "right",
          @bridge.value(
            @bridge.number(v_s) * @bridge.number(@bridge.value(0.65)),
          ),
        ),
        (
          "top",
          @bridge.value(
            @bridge.number(v_s) * @bridge.number(@bridge.value(0.65)),
          ),
        ),
        (
          "bottom",
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_s))) *
            @bridge.number(@bridge.value(0.65)),
          ),
        ),
        (
          "near",
          @bridge.value(
            @bridge.number(v_s) * @bridge.number(@bridge.value(0.005)),
          ),
        ),
        (
          "far",
          @bridge.value(@bridge.number(v_s) * @bridge.number(@bridge.value(3))),
        ),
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
      @bridge.value(@bridge.number(v_s) * @bridge.number(@bridge.value(0.0002))),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_sun.val, "shadow"),
      "bias",
      @bridge.value(-@bridge.number(@bridge.value(0.00006))),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("levels")]),
        "querySelectorAll",
        [@bridge.value("[data-view]")],
      ),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                  v_id,
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_layers.val, []) |> ignore
    @bridge.invoke(v_reset_camera.val, []) |> ignore
    @bridge.invoke(v_set_family.val, [v_family.val]) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("status")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value(".inspector"),
      ]),
      "scrollTop",
      @bridge.value(0),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("entities")]),
      "scrollTop",
      @bridge.value(0),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("main"),
      ]),
      "scrollTop",
      @bridge.value(0),
    )
    |> ignore
    @bridge.missing
  })
  v_toggle_stats.val = @bridge.value((v_open : @bridge.V) => {
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("stats")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_open)),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("open-stats")]),
      "setAttribute",
      [
        @bridge.value("aria-expanded"),
        @bridge.invoke(@bridge.global("String"), [v_open]),
      ],
    )
    |> ignore
    if @bridge.truth(v_open) {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("close-stats")]),
        "focus",
        [],
      )
      |> ignore
    } else {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("open-stats")]),
        "focus",
        [],
      )
      |> ignore
    }
    @bridge.invoke(v_invalidate.val, []) |> ignore
    @bridge.missing
  })
  v_start.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./models.js"), []),
      )
      |> ignore
      ({
        v_views.val = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "moonDataCenter"),
          "views",
        )
        v_views.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_views.val, "length"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("请先构建 MoonBit 模型"),
          ]),
        )
      }
      ({
        v_rack_ids.val = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_call(v_views.val, "find", [
                @bridge.value((v_view : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_view, "study"), "id"),
                      @bridge.value("hall"),
                    ),
                  )
                }),
              ]),
              "entities",
            ),
            "filter",
            [
              @bridge.value((v_entity : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_entity, "visit"),
                    @bridge.value("rack"),
                  ),
                )
              }),
            ],
          ),
          "map",
          [@bridge.value((v_entity : @bridge.V) => @bridge.get(v_entity, "id"))],
        )
        v_rack_ids.val
      })
      |> ignore
      ({
        v_slot_ids.val = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_call(v_views.val, "find", [
                @bridge.value((v_view : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_view, "study"), "id"),
                      @bridge.value("rack"),
                    ),
                  )
                }),
              ]),
              "entities",
            ),
            "filter",
            [
              @bridge.value((v_entity : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_entity, "visit"),
                    @bridge.value("server"),
                  ),
                )
              }),
            ],
          ),
          "map",
          [@bridge.value((v_entity : @bridge.V) => @bridge.get(v_entity, "id"))],
        )
        v_slot_ids.val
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
        "toneMapping",
        @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
      )
      |> ignore
      @bridge.put(v_renderer.val, "toneMappingExposure", @bridge.value(1.02))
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
        "background",
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Color"),
          [@bridge.value("#e2e8dd")],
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
      @bridge.checked_call(
        @bridge.get(@bridge.get(v_materials.val, "screen"), "emissive"),
        "set",
        [@bridge.value("#458f9e")],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_materials.val, "screen"),
        "emissiveIntensity",
        @bridge.value(0.25),
      )
      |> ignore
      @bridge.put(v_scene.val, "studioLighting", @bridge.value(true)) |> ignore
      @bridge.put(v_scene.val, "environmentIntensity", @bridge.value(0.38))
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [
        @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
          [@bridge.value("#e7f2fc"), @bridge.value("#adac8e"), @bridge.value(2)],
        ),
      ])
      |> ignore
      ({
        v_sun.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
          [@bridge.value("#fff0d5"), @bridge.value(3)],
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
            @bridge.value(2048),
          ]),
          @bridge.checked_invoke(@bridge.get(bindings, "shadowSize"), [
            @bridge.value(2048),
          ]),
        ],
      )
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [
        v_sun.val,
        @bridge.get(v_sun.val, "target"),
      ])
      |> ignore
      let v_fill : @bridge.V = @bridge.checked_construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
        [@bridge.value("#d9eaf4"), @bridge.value(1.1)],
      )
      @bridge.checked_call(@bridge.get(v_fill, "position"), "set", [
        @bridge.value(1),
        @bridge.value(1),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ])
      |> ignore
      @bridge.checked_call(v_scene.val, "add", [v_fill]) |> ignore
      ({
        v_camera.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PerspectiveCamera"),
          [
            @bridge.value(38),
            @bridge.value(1),
            @bridge.value(0.001),
            @bridge.value(2000),
          ],
        )
        v_camera.val
      })
      |> ignore
      ({
        v_controls.val = @bridge.checked_construct(
          @bridge.get(bindings, "OrbitControls"),
          [
            v_camera.val,
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
          ],
        )
        v_controls.val
      })
      |> ignore
      @bridge.put(
        v_controls.val,
        "enableDamping",
        @bridge.value(!@bridge.truth(@bridge.get(v_reduced.val, "matches"))),
      )
      |> ignore
      @bridge.put(v_controls.val, "dampingFactor", @bridge.value(0.15))
      |> ignore
      @bridge.put(v_controls.val, "minPolarAngle", @bridge.value(0.015))
      |> ignore
      @bridge.put(
        v_controls.val,
        "maxPolarAngle",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
          @bridge.number(@bridge.value(0.015)),
        ),
      )
      |> ignore
      @bridge.checked_call(v_controls.val, "addEventListener", [
        @bridge.value("change"),
        v_invalidate.val,
      ])
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("levels")]),
          "querySelectorAll",
          [@bridge.value("[data-view]")],
        ),
        "forEach",
        [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(v_b, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                @bridge.invoke(v_navigate_view.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "view"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-family]"),
        ]),
        "forEach",
        [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(v_b, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                @bridge.invoke(v_set_family.val, [
                  @bridge.get(@bridge.get(v_b, "dataset"), "family"),
                ])
              }),
            ])
          }),
        ],
      )
      |> ignore
      let v_update_play : @bridge.V = @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
          "replaceChildren",
          [
            @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
              if @bridge.truth(v_playing.val) {
                @bridge.value("pause")
              } else {
                @bridge.value("play")
              },
            ]),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
          "title",
          if @bridge.truth(v_playing.val) {
            @bridge.value("暂停流动")
          } else {
            @bridge.value("播放流动")
          },
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
          "setAttribute",
          [
            @bridge.value("aria-label"),
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
              "title",
            ),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("play")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [v_playing.val]),
          ],
        )
        |> ignore
        @bridge.missing
      })
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("play")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            ({
              v_playing.val = @bridge.value(!@bridge.truth(v_playing.val))
              v_playing.val
            })
            |> ignore
            @bridge.invoke(v_update_play, []) |> ignore
            ({
              v_last_time.val = @bridge.value(0)
              v_last_time.val
            })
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
          @bridge.value(() => @bridge.invoke(v_reset_camera.val, [])),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("reverse")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_reset_camera.val, [@bridge.value("reverse")])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("top")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_reset_camera.val, [@bridge.value("top")])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("focus")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.and_then(v_selected.val, () => {
              @bridge.invoke(v_select.val, [
                @bridge.get(v_selected.val, "id"),
                @bridge.value(true),
              ])
            })
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("enter")]),
        "addEventListener",
        [@bridge.value("click"), v_enter.val],
      )
      |> ignore
      for
        item_14520 in @bridge.entries(
          @bridge.list([
            @bridge.value("cutaway"),
            @bridge.value("show-labels"),
            @bridge.value("containment"),
          ]),
        ) {
        let v_id : @bridge.V = item_14520
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [v_id]),
          "addEventListener",
          [@bridge.value("change"), v_layers.val],
        )
        |> ignore
      }
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("explode")]),
        "addEventListener",
        [@bridge.value("input"), v_layers.val],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("open-stats")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_toggle_stats.val, [
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("stats")]),
                "hidden",
              ),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("close-stats")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_toggle_stats.val, [@bridge.value(false)])
          }),
        ],
      )
      |> ignore
      @bridge.checked_invoke(@bridge.get(bindings, "initReports"), [
        @bridge.object([
          (
            "onRack",
            @bridge.value((v_id : @bridge.V) => {
              @bridge.invoke(v_navigate_view.val, [
                @bridge.value("rack"),
                @bridge.object([("rack", v_id)]),
              ])
              |> ignore
              @bridge.invoke(v_toggle_stats.val, [@bridge.value(false)])
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "context",
            @bridge.value(() => {
              @bridge.object([
                ("view", @bridge.get(@bridge.get(v_current.val, "study"), "id")),
                ("design_rack", v_rack_id.val),
                ("design_slot", v_slot_id.val),
                (
                  "entity",
                  @bridge.alternative(@bridge.get(v_selected.val, "id"), () => {
                    @bridge.null_value
                  }),
                ),
                ("flow_family", v_family.val),
                ("flow", v_active_flow.val),
                ("camera", v_camera_mode.val),
              ])
            }),
          ),
        ]),
      ])
      |> ignore
      let mut v_pointer_start : @bridge.V = @bridge.missing
      let mut v_last_picked : @bridge.V = @bridge.null_value
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("scene")]),
        "addEventListener",
        [
          @bridge.value("pointerdown"),
          @bridge.value((v_e : @bridge.V) => {
            ({
              v_pointer_start = @bridge.list([
                @bridge.get(v_e, "clientX"),
                @bridge.get(v_e, "clientY"),
              ])
              v_pointer_start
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
            ({
              v_last_picked = @bridge.null_value
              v_last_picked
            })
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_pointer_start)),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_e, "button"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(@bridge.get(v_e, "clientX")) -
                            @bridge.number(
                              @bridge.get(
                                v_pointer_start,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(@bridge.get(v_e, "clientY")) -
                            @bridge.number(
                              @bridge.get(
                                v_pointer_start,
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
            let v_hits : @bridge.V = @bridge.call(v_ray, "intersectObject", [
              @bridge.get(v_model.val, "root"),
              @bridge.value(true),
            ])
            for item_15584 in @bridge.entries(v_hits) {
              let v_hit : @bridge.V = item_15584
              let v_group : @bridge.V = @bridge.get(v_hit, "object")
              let mut v_visible : @bridge.V = @bridge.value(true)
              let mut v_id : @bridge.V = @bridge.value("")
              {
                let mut v_o : @bridge.V = v_group
                let mut first_15647 = true
                while true {
                  if first_15647 {
                    first_15647 = false
                  } else {
                    ({
                      v_o = @bridge.get(v_o, "parent")
                      v_o
                    })
                    |> ignore
                  }
                  if !@bridge.truth(v_o) {
                    break
                  }
                  if @bridge.truth(
                      @bridge.value(!@bridge.truth(@bridge.get(v_o, "visible"))),
                    ) {
                    ({
                      v_visible = @bridge.value(false)
                      v_visible
                    })
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.call(
                        @bridge.get(v_current.val, "entities"),
                        "some",
                        [
                          @bridge.value((v_e : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_e, "id"),
                                @bridge.get(v_o, "name"),
                              ),
                            )
                          }),
                        ],
                      ),
                    ) {
                    ({
                      v_id = @bridge.get(v_o, "name")
                      v_id
                    })
                    |> ignore
                  }
                }
              }
              if @bridge.truth(@bridge.and_then(v_id, () => v_visible)) {
                ({
                  v_last_picked = v_id
                  v_last_picked
                })
                |> ignore
                @bridge.invoke(v_select.val, [v_id]) |> ignore
                break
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
          @bridge.value("dblclick"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_last_picked,
                    @bridge.get(v_selected.val, "id"),
                  ),
                ),
              ) {
              @bridge.invoke(v_enter.val, []) |> ignore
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
              @bridge.invoke(v_reset_camera.val, []) |> ignore
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Enter")),
                ),
              ) {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.invoke(v_enter.val, []) |> ignore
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
              @bridge.call(
                @bridge.call(
                  @bridge.call(@bridge.get(v_camera.val, "position"), "sub", [
                    @bridge.get(v_controls.val, "target"),
                  ]),
                  "multiplyScalar",
                  [
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_e, "key"),
                            @bridge.value("-"),
                          ),
                        ),
                      ) {
                      @bridge.value(1.15)
                    } else {
                      @bridge.value(0.87)
                    },
                  ],
                ),
                "add",
                [@bridge.get(v_controls.val, "target")],
              )
              |> ignore
            }
            @bridge.call(v_controls.val, "update", []) |> ignore
            @bridge.invoke(v_invalidate.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(@bridge.global("document"), "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_e : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("Escape"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("export-dialog"),
                          ]),
                          "open",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.invoke(v__dollar.val, [@bridge.value("stats")]),
                        "hidden",
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_toggle_stats.val, [@bridge.value(false)]) |> ignore
          }
          @bridge.missing
        }),
      ])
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
          ({
            v_last_time.val = @bridge.value(0)
            v_last_time.val
          })
          |> ignore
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
          if @bridge.truth(@bridge.get(v_reduced.val, "matches")) {
            ({
              v_playing.val = @bridge.value(false)
              v_playing.val
            })
            |> ignore
            @bridge.invoke(v_update_play, []) |> ignore
          }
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
            ({
              v_playing.val = @bridge.value(false)
              v_playing.val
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
              @bridge.value("图形上下文丢失，请刷新恢复模型。"),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_invoke(@bridge.global("addEventListener"), [
        @bridge.value("popstate"),
        v_apply_location.val,
      ])
      |> ignore
      @bridge.checked_invoke(@bridge.global("addEventListener"), [
        @bridge.value("hashchange"),
        v_apply_location.val,
      ])
      |> ignore
      @bridge.checked_invoke(v_apply_location.val, []) |> ignore
      @bridge.checked_invoke(v_resize.val, []) |> ignore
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
  v_street_clock.val = @bridge.missing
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
  v_sun.val = @bridge.missing
  v_views.val = @bridge.missing
  v_current.val = @bridge.missing
  v_model.val = @bridge.missing
  v_flows.val = @bridge.missing
  v_materials.val = @bridge.missing
  v_highlight.val = @bridge.missing
  v_selected.val = @bridge.missing
  v_family.val = @bridge.value("none")
  v_active_flow.val = @bridge.value("")
  v_playing.val = @bridge.value(false)
  v_raf.val = @bridge.value(0)
  v_dirty.val = @bridge.value(0)
  v_last_time.val = @bridge.value(0)
  v_flow_time.val = @bridge.value(0)
  v_aspect.val = @bridge.value(0)
  v_rack_id.val = @bridge.missing
  v_slot_id.val = @bridge.missing
  v_camera_mode.val = @bridge.value("overview")
  v_label_nodes.val = @bridge.construct(@bridge.global("Map"), [])
  v_names.val = @bridge.object([
    ("site", @bridge.value("园区概览")),
    ("hall", @bridge.value("01 号机房")),
    ("rack", @bridge.value("机柜")),
    ("server", @bridge.value("服务器")),
    ("board", @bridge.value("系统主板")),
  ])
  v_rack_views.val = @bridge.list([
    @bridge.value("rack"),
    @bridge.value("server"),
    @bridge.value("board"),
  ])
  v_slot_views.val = @bridge.list([
    @bridge.value("server"),
    @bridge.value("board"),
  ])
  v_rack_ids.val = @bridge.missing
  v_slot_ids.val = @bridge.missing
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
          @bridge.value("无法加载数据中心："),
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
