///|
/// src/ui/rabbita-town/communication-hall.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let hall : HallState = {
    slot_by_id: @bridge.missing,
    slot_params: @bridge.missing,
    slot_local: @bridge.missing,
    slot_catalog: @bridge.missing,
    slot_reduced: @bridge.missing,
    slot_stage: @bridge.missing,
    slot_camera: @bridge.missing,
    slot_desk_layer: @bridge.missing,
    slot_actor_layer: @bridge.missing,
    slot_speech_layer: @bridge.missing,
    slot_picker: @bridge.missing,
    slot_seek: @bridge.missing,
    slot_desks: @bridge.missing,
    slot_room: @bridge.missing,
    slot_timer: @bridge.missing,
    slot_poll: @bridge.missing,
    slot_playing: @bridge.missing,
    slot_actors_on_floor: @bridge.missing,
    slot_table_ids: @bridge.missing,
    slot_bubbles: @bridge.missing,
    slot_camera_frame: @bridge.missing,
    slot_viewport: @bridge.missing,
    slot_pose: @bridge.missing,
    slot_node: @bridge.missing,
    slot_control: @bridge.missing,
    slot_notice: @bridge.missing,
    slot_read: @bridge.missing,
    slot_current: @bridge.missing,
    slot_name: @bridge.missing,
    slot_index: @bridge.missing,
    slot_filter: @bridge.missing,
    slot_apply_filter: @bridge.missing,
    slot_change_address: @bridge.missing,
    slot_live_desks: @bridge.missing,
    slot_chair: @bridge.missing,
    slot_lobby: @bridge.missing,
    slot_tween: @bridge.missing,
    slot_walk: @bridge.missing,
    slot_resident_for: @bridge.missing,
    slot_draw_scene: @bridge.missing,
    slot_movement: @bridge.missing,
    slot_draw_speech: @bridge.missing,
    slot_measure_speech: @bridge.missing,
    slot_place_bubbles: @bridge.missing,
    slot_camera_target: @bridge.missing,
    slot_animate_scene: @bridge.missing,
    slot_render: @bridge.missing,
    slot_set_playing: @bridge.missing,
    slot_schedule: @bridge.missing,
    slot_step: @bridge.missing,
    slot_toggle_play: @bridge.missing,
    slot_options: @bridge.missing,
    slot_draw_options: @bridge.missing,
    slot_draw_sources: @bridge.missing,
    slot_sync: @bridge.missing,
    slot_assign_metadata: @bridge.missing,
    slot_refresh: @bridge.missing,
    slot_open_session: @bridge.missing,
    slot_open_hall: @bridge.missing,
  }
  hall.slot_node = @bridge.value((
    v_tag : @bridge.V,
    v_text : @bridge.V,
    v_class_name : @bridge.V,
  ) => {
    let v_item : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(
        @bridge.value(!@bridge.loose_equal(v_text, @bridge.null_value)),
      ) {
      @bridge.put(v_item, "textContent", v_text) |> ignore
    }
    if @bridge.truth(v_class_name) {
      @bridge.put(v_item, "className", v_class_name) |> ignore
    }
    return v_item
  })
  hall.slot_control = @bridge.value((
    v_class_name : @bridge.V,
    v_title : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_item : @bridge.V = @bridge.invoke(hall.slot_node, [
      @bridge.value("button"),
      @bridge.null_value,
      v_class_name,
    ])
    @bridge.put(v_item, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_item, "title", v_title) |> ignore
    @bridge.call(v_item, "setAttribute", [@bridge.value("aria-label"), v_title])
    |> ignore
    @bridge.call(v_item, "addEventListener", [@bridge.value("click"), v_action])
    |> ignore
    return v_item
  })
  hall.slot_notice = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_text : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value(""))
    let v_can_retry : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("notice-text")]),
      "textContent",
      v_text,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("notice")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_text)),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("retry")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_can_retry)),
    )
    |> ignore
    @bridge.missing
  })
  hall.slot_read = @bridge.value((v_url : @bridge.V) => {
    return @bridge.call(
      @bridge.call(
        @bridge.call(@bridge.global("Promise"), "resolve", []),
        "then",
        [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("fetch"), [
              v_url,
              @bridge.object([
                (
                  "signal",
                  @bridge.call(@bridge.global("AbortSignal"), "timeout", [
                    @bridge.value(8000),
                  ]),
                ),
              ]),
            ])
          }),
        ],
      ),
      "then",
      [
        @bridge.value((v_response : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.add(
                  @bridge.value("Hall API "),
                  @bridge.get(v_response, "status"),
                ),
              ]),
            )
          }
          return @bridge.call(v_response, "json", [])
        }),
      ],
    )
  })
  hall.slot_index = @bridge.value((v_view : @bridge.V) => {
    @bridge.put(v_view, "byTable", @bridge.construct(@bridge.global("Map"), []))
    |> ignore
    for item_2216 in @bridge.entries(@bridge.get(v_view, "events")) {
      let v_event : @bridge.V = item_2216
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_view, "byTable"), "has", [
                @bridge.get(v_event, "table_id"),
              ]),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_view, "byTable"), "set", [
          @bridge.get(v_event, "table_id"),
          @bridge.list([]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(@bridge.get(v_view, "byTable"), "get", [
          @bridge.get(v_event, "table_id"),
        ]),
        "push",
        [v_event],
      )
      |> ignore
    }
    @bridge.put(
      v_view,
      "ranked",
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_view, "tables"), "values", []),
            ]),
          ]),
        ),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            let v_count : @bridge.V = @bridge.value((v_table : @bridge.V) => {
              @bridge.alternative(
                @bridge.get(
                  @bridge.method_if(
                    @bridge.call(@bridge.get(v_view, "byTable"), "get", [
                      @bridge.get(v_table, "id"),
                    ]),
                    "filter",
                    [
                      @bridge.value((v_event : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_event, "recipients"),
                          "length",
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
                () => @bridge.value(0),
              )
            })
            return @bridge.alternative(
              @bridge.value(
                @bridge.number(@bridge.invoke(v_count, [v_b])) -
                @bridge.number(@bridge.invoke(v_count, [v_a])),
              ),
              () => {
                @bridge.call(@bridge.get(v_a, "title"), "localeCompare", [
                  @bridge.get(v_b, "title"),
                  @bridge.value("zh-CN"),
                ])
              },
            )
          }),
        ],
      ),
    )
    |> ignore
    @bridge.missing
  })
  hall.slot_filter = @bridge.value((v_table : @bridge.V, v_actor : @bridge.V) => {
    let v_group : @bridge.V = if @bridge.truth(v_table) {
      @bridge.alternative(
        @bridge.call(@bridge.get(hall.slot_room, "byTable"), "get", [v_table]),
        () => @bridge.list([]),
      )
    } else {
      @bridge.get(hall.slot_room, "events")
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_table)), () => {
          @bridge.value(!@bridge.truth(v_actor))
        }),
      ) {
      return @bridge.get(hall.slot_room, "frames")
    }
    return @bridge.call(
      if @bridge.truth(v_actor) {
        @bridge.call(v_group, "filter", [
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "participants"), [v_event]),
              "includes",
              [v_actor],
            )
          }),
        ])
      } else {
        v_group
      },
      "map",
      [@bridge.value((v_event : @bridge.V) => @bridge.list([v_event]))],
    )
  })
  hall.slot_apply_filter = @bridge.value((
    v_table : @bridge.V,
    v_actor : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_seq : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.get(@bridge.invoke(hall.slot_current, []), "seq")
    })
    @bridge.put(hall.slot_room, "table", v_table) |> ignore
    @bridge.put(hall.slot_room, "actor", v_actor) |> ignore
    @bridge.put(
      hall.slot_room,
      "stream",
      @bridge.invoke(hall.slot_filter, [v_table, v_actor]),
    )
    |> ignore
    let v_match : @bridge.V = @bridge.call(
      @bridge.get(hall.slot_room, "stream"),
      "findIndex",
      [
        @bridge.value((v_frame : @bridge.V) => {
          @bridge.call(v_frame, "some", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_event, "seq"), v_seq))
            }),
          ])
        }),
      ],
    )
    @bridge.put(
      hall.slot_room,
      "step",
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_match, @bridge.value(0), ">=")),
        ) {
        v_match
      } else if @bridge.truth(@bridge.get(hall.slot_room, "follow")) {
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ])
      } else {
        @bridge.value(0)
      },
    )
    |> ignore
    @bridge.invoke(hall.slot_change_address, []) |> ignore
    @bridge.invoke(hall.slot_render, [@bridge.value(true)]) |> ignore
    if @bridge.truth(hall.slot_playing) {
      @bridge.invoke(@bridge.global("clearTimeout"), [hall.slot_timer])
      |> ignore
      @bridge.invoke(hall.slot_schedule, []) |> ignore
    }
    if @bridge.truth(@bridge.get(hall.slot_picker, "open")) {
      @bridge.invoke(hall.slot_draw_options, []) |> ignore
    }
    @bridge.missing
  })
  hall.slot_change_address = @bridge.value(() => {
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.get(@bridge.global("location"), "href"),
    ])
    for
      item_3405 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("session"),
            @bridge.get(hall.slot_room, "id"),
          ]),
          @bridge.list([
            @bridge.value("table"),
            @bridge.get(hall.slot_room, "table"),
          ]),
          @bridge.list([
            @bridge.value("actor"),
            @bridge.get(hall.slot_room, "actor"),
          ]),
        ]),
      ) {
      let group_3416 : @bridge.V = item_3405
      let v_key : @bridge.V = @bridge.get(group_3416, "0")
      let v_value : @bridge.V = @bridge.get(group_3416, "1")
      if @bridge.truth(v_value) {
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [v_key, v_value])
        |> ignore
      } else {
        @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [v_key])
        |> ignore
      }
    }
    @bridge.call(@bridge.global("history"), "replaceState", [
      @bridge.null_value,
      @bridge.value(""),
      v_url,
    ])
    |> ignore
    @bridge.missing
  })
  hall.slot_live_desks = @bridge.value((v_frame : @bridge.V) => {
    if @bridge.truth(@bridge.get(hall.slot_room, "table")) {
      return @bridge.list([
        @bridge.object([
          ("id", @bridge.get(hall.slot_room, "table")),
          ("point", @bridge.list([@bridge.value(724), @bridge.value(646)])),
        ]),
      ])
    }
    ({
      hall.slot_table_ids = @bridge.invoke(
        @bridge.get(bindings, "assignDesks"),
        [
          hall.slot_table_ids,
          @bridge.call(v_frame, "map", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.get(v_event, "table_id")
            }),
          ]),
          @bridge.call(@bridge.get(hall.slot_room, "ranked"), "map", [
            @bridge.value((v_table : @bridge.V) => @bridge.get(v_table, "id")),
          ]),
          @bridge.get(hall.slot_desks, "length"),
        ],
      )
      hall.slot_table_ids
    })
    |> ignore
    return @bridge.call(hall.slot_table_ids, "flatMap", [
      @bridge.value((v_id : @bridge.V, v_slot : @bridge.V) => {
        if @bridge.truth(v_id) {
          @bridge.list([
            @bridge.object([
              ("id", v_id),
              ("point", @bridge.get(hall.slot_desks, @bridge.text(v_slot))),
            ]),
          ])
        } else {
          @bridge.list([])
        }
      }),
    ])
  })
  hall.slot_chair = @bridge.value((
    arg_0 : @bridge.V,
    v_index : @bridge.V,
    v_count : @bridge.V,
    v_expanded : @bridge.V,
  ) => {
    let group_3953 : @bridge.V = arg_0
    let v_x : @bridge.V = @bridge.get(group_3953, "0")
    let v_y : @bridge.V = @bridge.get(group_3953, "1")
    let v_outer : @bridge.V = @bridge.value(
      @bridge.compare(v_index, @bridge.value(12), ">="),
    )
    let v_ring_count : @bridge.V = if @bridge.truth(v_expanded) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(12),
        @bridge.value(
          @bridge.number(v_count) -
          @bridge.number(
            if @bridge.truth(v_outer) {
              @bridge.value(12)
            } else {
              @bridge.value(0)
            },
          ),
        ),
      ])
    } else {
      v_count
    }
    let v_angle : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_index) % @bridge.number(@bridge.value(12)),
                  ),
                  if @bridge.truth(v_outer) {
                    @bridge.value(0.5)
                  } else {
                    @bridge.value(0.14)
                  },
                ),
              ) /
              @bridge.number(v_ring_count),
            ),
          ) *
          @bridge.number(@bridge.value(2)),
        ),
      ) *
      @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
    )
    return @bridge.object([
      (
        "x",
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
            ) *
            @bridge.number(
              if @bridge.truth(v_expanded) {
                if @bridge.truth(v_outer) {
                  @bridge.value(205)
                } else {
                  @bridge.value(132)
                }
              } else {
                @bridge.value(89)
              },
            ),
          ),
        ),
      ),
      (
        "y",
        @bridge.add(
          v_y,
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
            ) *
            @bridge.number(
              if @bridge.truth(v_expanded) {
                if @bridge.truth(v_outer) {
                  @bridge.value(104)
                } else {
                  @bridge.value(64)
                }
              } else {
                @bridge.value(42)
              },
            ),
          ),
        ),
      ),
    ])
  })
  hall.slot_walk = @bridge.value((
    v_resident : @bridge.V,
    v_next : @bridge.V,
    v_now : @bridge.V,
    v_animate : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_resident, "destination"), "x"),
                @bridge.get(v_next, "x"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_resident, "destination"), "y"),
                  @bridge.get(v_next, "y"),
                ),
              )
            },
          ),
          () => v_animate,
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_resident, "destination", v_next) |> ignore
    let v_from : @bridge.V = @bridge.object([
      ("x", @bridge.get(v_resident, "x")),
      ("y", @bridge.get(v_resident, "y")),
    ])
    let v_distance : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
      @bridge.value(
        @bridge.number(@bridge.get(v_next, "x")) -
        @bridge.number(@bridge.get(v_from, "x")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_next, "y")) -
        @bridge.number(@bridge.get(v_from, "y")),
      ),
    ])
    @bridge.put(
      v_resident,
      "move",
      if @bridge.truth(
          @bridge.and_then(v_animate, () => {
            @bridge.value(@bridge.compare(v_distance, @bridge.value(4), ">"))
          }),
        ) {
        @bridge.object([
          ("from", v_from),
          ("start", v_now),
          (
            "duration",
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(2300),
              @bridge.add(
                @bridge.value(450),
                @bridge.value(
                  @bridge.number(v_distance) * @bridge.number(@bridge.value(3)),
                ),
              ),
            ]),
          ),
          (
            "bend",
            @bridge.object([
              (
                "x",
                @bridge.invoke(hall.slot_tween, [
                  @bridge.get(v_from, "x"),
                  @bridge.get(v_next, "x"),
                  @bridge.value(0.49),
                ]),
              ),
              (
                "y",
                @bridge.add(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.get(v_from, "y"),
                    @bridge.get(v_next, "y"),
                  ]),
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.value(49),
                    @bridge.value(
                      @bridge.number(v_distance) *
                      @bridge.number(@bridge.value(0.1)),
                    ),
                  ]),
                ),
              ),
            ]),
          ),
        ])
      } else {
        @bridge.null_value
      },
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_resident, "move"))),
      ) {
      @bridge.put(v_resident, "x", @bridge.get(v_next, "x")) |> ignore
      @bridge.put(v_resident, "y", @bridge.get(v_next, "y")) |> ignore
    }
    @bridge.missing
  })
  hall.slot_resident_for = @bridge.value((v_id : @bridge.V, v_order : @bridge.V) => {
    let v_actor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_resident : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.call(hall.slot_actors_on_floor, "has", [v_id])) {
      return @bridge.call(hall.slot_actors_on_floor, "get", [v_id])
    }
    v_actor.val = @bridge.invoke(hall.slot_control, [
      @bridge.value("actor"),
      @bridge.invoke(hall.slot_name, [v_id]),
      @bridge.value(() => {
        let v_resident : @bridge.V = @bridge.call(
          hall.slot_actors_on_floor,
          "get",
          [v_id],
        )
        if @bridge.truth(@bridge.get(v_resident, "table")) {
          @bridge.invoke(hall.slot_apply_filter, [
            @bridge.get(v_resident, "table"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(@bridge.get(hall.slot_room, "actor"), v_id),
                ),
              ) {
              @bridge.value("")
            } else {
              v_id
            },
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    @bridge.put(@bridge.get(v_actor.val, "dataset"), "actor", v_id) |> ignore
    let v_sprite : @bridge.V = @bridge.invoke(hall.slot_node, [
      @bridge.value("span"),
      @bridge.null_value,
      @bridge.value("sprite"),
    ])
    let v_variant : @bridge.V = @bridge.call(
      @bridge.call(@bridge.global("Array"), "from", [v_id]),
      "reduce",
      [
        @bridge.value((v_hash : @bridge.V, v_char : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_hash) * @bridge.number(@bridge.value(31)),
                ),
                @bridge.call(v_char, "codePointAt", [@bridge.value(0)]),
              ),
            ) %
            @bridge.number(@bridge.value(12)),
          )
        }),
        @bridge.value(0),
      ],
    )
    @bridge.put(
      @bridge.get(v_sprite, "style"),
      "backgroundImage",
      @bridge.add(
        @bridge.add(
          @bridge.value("url(\""),
          @bridge.invoke(hall.slot_local, [
            @bridge.add(
              @bridge.add(
                @bridge.value("/tilemap/actors/roster/resident_"),
                v_variant,
              ),
              @bridge.value("_walk_strip.png"),
            ),
          ]),
        ),
        @bridge.value("\")"),
      ),
    )
    |> ignore
    @bridge.call(v_actor.val, "append", [v_sprite]) |> ignore
    @bridge.call(hall.slot_actor_layer, "append", [v_actor.val]) |> ignore
    let v_start : @bridge.V = @bridge.object([
      (
        "x",
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.get(hall.slot_lobby, "x")) -
            @bridge.number(@bridge.value(55)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_order) % @bridge.number(@bridge.value(9)),
              ),
            ) *
            @bridge.number(@bridge.value(14)),
          ),
        ),
      ),
      (
        "y",
        @bridge.value(
          @bridge.number(@bridge.get(hall.slot_lobby, "y")) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_order) % @bridge.number(@bridge.value(4)),
                ),
              ) *
              @bridge.number(@bridge.value(11)),
            ),
          ),
        ),
      ),
    ])
    v_resident.val = {
      let object_5723 = @bridge.object([])
      @bridge.put(object_5723, "actor", v_actor.val) |> ignore
      @bridge.call(@bridge.global("Object"), "assign", [object_5723, v_start])
      |> ignore
      @bridge.put(object_5723, "destination", v_start) |> ignore
      @bridge.put(object_5723, "table", @bridge.value("")) |> ignore
      @bridge.put(object_5723, "move", @bridge.null_value) |> ignore
      object_5723
    }
    @bridge.call(hall.slot_actors_on_floor, "set", [v_id, v_resident.val])
    |> ignore
    return v_resident.val
  })
  hall.slot_draw_scene = @bridge.value((
    v_frame : @bridge.V,
    v_now : @bridge.V,
    v_animate : @bridge.V,
    v_intro : @bridge.V,
  ) => {
    let v_layout : @bridge.V = @bridge.invoke(hall.slot_live_desks, [v_frame])
    let v_active : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_frame, "map", [
        @bridge.value((v_event : @bridge.V) => {
          @bridge.list([@bridge.get(v_event, "table_id"), v_event])
        }),
      ]),
    ])
    let v_taken : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(v_frame, "flatMap", [@bridge.get(bindings, "participants")]),
    ])
    let v_assigned : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_expanded : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.get(hall.slot_room, "table"),
    ])
    let v_layout_key : @bridge.V = @bridge.call(
      @bridge.call(v_layout, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_6155 : @bridge.V = arg_0
          let v_id : @bridge.V = @bridge.get(group_6155, "id")
          let v_point : @bridge.V = @bridge.get(group_6155, "point")
          @bridge.add(
            v_id,
            @bridge.get(v_point, @bridge.text(@bridge.value(0))),
          )
        }),
      ]),
      "join",
      [@bridge.value("/")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(hall.slot_desk_layer, "dataset"), "layout"),
            v_layout_key,
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(hall.slot_desk_layer, "dataset"),
        "layout",
        v_layout_key,
      )
      |> ignore
      @bridge.call(
        hall.slot_desk_layer,
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_layout, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_6334 : @bridge.V = arg_0
                let v_id : @bridge.V = @bridge.get(group_6334, "id")
                let group_6347 : @bridge.V = @bridge.get(group_6334, "point")
                let v_x : @bridge.V = @bridge.get(group_6347, "0")
                let v_y : @bridge.V = @bridge.get(group_6347, "1")
                let v_top : @bridge.V = @bridge.invoke(hall.slot_control, [
                  @bridge.value("tabletop"),
                  @bridge.get(
                    @bridge.call(@bridge.get(hall.slot_room, "tables"), "get", [
                      v_id,
                    ]),
                    "title",
                  ),
                  @bridge.value(() => {
                    @bridge.invoke(hall.slot_apply_filter, [
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(hall.slot_room, "table"),
                              v_id,
                            ),
                          ),
                        ) {
                        @bridge.value("")
                      } else {
                        v_id
                      },
                      @bridge.value(""),
                    ])
                  }),
                ])
                @bridge.put(
                  @bridge.get(v_top, "style"),
                  "left",
                  @bridge.add(v_x, @bridge.value("px")),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_top, "style"),
                  "top",
                  @bridge.add(v_y, @bridge.value("px")),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_top, "style"),
                  "zIndex",
                  @bridge.call(@bridge.global("Math"), "round", [v_y]),
                )
                |> ignore
                @bridge.call(v_top, "toggleAttribute", [
                  @bridge.value("data-expanded"),
                  v_expanded,
                ])
                |> ignore
                return v_top
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
    }
    for item_6672 in @bridge.entries(@bridge.call(v_layout, "entries", [])) {
      let group_6683 : @bridge.V = item_6672
      let v_slot : @bridge.V = @bridge.get(group_6683, "0")
      let group_6690 : @bridge.V = @bridge.get(group_6683, "1")
      let v_id : @bridge.V = @bridge.get(group_6690, "id")
      let v_point : @bridge.V = @bridge.get(group_6690, "point")
      let v_event : @bridge.V = @bridge.call(v_active, "get", [v_id])
      let v_reserved : @bridge.V = if @bridge.truth(v_event) {
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "participants"), [v_event]),
          "slice",
          [
            @bridge.value(0),
            if @bridge.truth(v_expanded) {
              @bridge.value(24)
            } else {
              @bridge.value(7)
            },
          ],
        )
      } else {
        @bridge.list([])
      }
      let v_seats : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [v_reserved]),
          ]),
        ]),
      )
      let v_members : @bridge.V = @bridge.get(
        @bridge.call(@bridge.get(hall.slot_room, "tables"), "get", [v_id]),
        "member_ids",
      )
      let v_available : @bridge.V = @bridge.call(v_members, "filter", [
        @bridge.value((v_actor : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_taken, "has", [v_actor])),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_assigned, "has", [v_actor])),
              )
            },
          )
        }),
      ])
      @bridge.call(v_available, "sort", [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.call(hall.slot_actors_on_floor, "get", [v_b]),
                      "table",
                    ),
                    v_id,
                  ),
                ),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.call(hall.slot_actors_on_floor, "get", [v_a]),
                      "table",
                    ),
                    v_id,
                  ),
                ),
              ]),
            ),
          )
        }),
      ])
      |> ignore
      @bridge.call(
        v_seats,
        "push",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_available, "slice", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(
                    if @bridge.truth(v_expanded) {
                      @bridge.value(24)
                    } else {
                      @bridge.value(6)
                    },
                  ) -
                  @bridge.number(@bridge.get(v_seats, "length")),
                ),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(v_seats, "sort", [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(@bridge.call(v_members, "indexOf", [v_a])) -
            @bridge.number(@bridge.call(v_members, "indexOf", [v_b])),
          )
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(
          @bridge.get(hall.slot_desk_layer, "children"),
          @bridge.text(v_slot),
        ),
        "setAttribute",
        [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.global("String"), [
            @bridge.invoke(@bridge.global("Boolean"), [v_event]),
          ]),
        ],
      )
      |> ignore
      @bridge.call(v_seats, "forEach", [
        @bridge.value((v_actor_id : @bridge.V, v_index : @bridge.V) => {
          @bridge.call(v_assigned, "add", [v_actor_id]) |> ignore
          let v_resident : @bridge.V = @bridge.invoke(hall.slot_resident_for, [
            v_actor_id,
            @bridge.get(v_assigned, "size"),
          ])
          @bridge.put(v_resident, "table", v_id) |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_resident, "actor"), "dataset"),
            "table",
            v_id,
          )
          |> ignore
          @bridge.call(@bridge.get(v_resident, "actor"), "toggleAttribute", [
            @bridge.value("data-speaking"),
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "sender"), v_actor_id),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_resident, "actor"), "toggleAttribute", [
            @bridge.value("data-listening"),
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.method_if(
                @bridge.get(v_event, "recipients"),
                "includes",
                [v_actor_id],
              ),
            ]),
          ])
          |> ignore
          let v_seat : @bridge.V = @bridge.invoke(hall.slot_chair, [
            v_point,
            v_index,
            @bridge.get(v_seats, "length"),
            v_expanded,
          ])
          let v_arriving : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_intro, () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_taken, "has", [v_actor_id])),
              )
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(0),
                ),
              )
            },
          )
          if @bridge.truth(v_arriving) {
            @bridge.put(
              v_resident,
              "x",
              @bridge.add(
                @bridge.get(v_seat, "x"),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_seat, "x"),
                        @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                        "<",
                      ),
                    ),
                  ) {
                  @bridge.value(-@bridge.number(@bridge.value(54)))
                } else {
                  @bridge.value(54)
                },
              ),
            )
            |> ignore
            @bridge.put(
              v_resident,
              "y",
              @bridge.add(@bridge.get(v_seat, "y"), @bridge.value(48)),
            )
            |> ignore
          }
          @bridge.invoke(hall.slot_walk, [
            v_resident,
            v_seat,
            v_now,
            @bridge.alternative(v_animate, () => v_arriving),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
    }
    for item_8097 in @bridge.entries(hall.slot_actors_on_floor) {
      let group_8108 : @bridge.V = item_8097
      let v_id : @bridge.V = @bridge.get(group_8108, "0")
      let v_resident : @bridge.V = @bridge.get(group_8108, "1")
      if @bridge.truth(@bridge.call(v_assigned, "has", [v_id])) {
        continue
      }
      @bridge.put(v_resident, "table", @bridge.value("")) |> ignore
      @bridge.call(@bridge.get(v_resident, "actor"), "removeAttribute", [
        @bridge.value("data-speaking"),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_resident, "actor"), "removeAttribute", [
        @bridge.value("data-listening"),
      ])
      |> ignore
      @bridge.invoke(hall.slot_walk, [
        v_resident,
        hall.slot_lobby,
        v_now,
        v_animate,
      ])
      |> ignore
    }
    @bridge.missing
  })
  hall.slot_movement = @bridge.value((v_resident : @bridge.V, v_now : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_resident, "move"))),
      ) {
      return @bridge.value(false)
    }
    let group_8438 : @bridge.V = @bridge.get(v_resident, "move")
    let v_from : @bridge.V = @bridge.get(group_8438, "from")
    let v_start : @bridge.V = @bridge.get(group_8438, "start")
    let v_duration : @bridge.V = @bridge.get(group_8438, "duration")
    let v_bend : @bridge.V = @bridge.get(group_8438, "bend")
    let v_t : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_now) - @bridge.number(v_start)),
          ) /
          @bridge.number(v_duration),
        ),
      ]),
    ])
    let v_point : @bridge.V = @bridge.get(v_resident, "destination")
    let v_t2 : @bridge.V = @bridge.value(
      @bridge.number(v_t) * @bridge.number(v_t),
    )
    let v_curve : @bridge.V = @bridge.value((v_axis : @bridge.V) => {
      @bridge.add(
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.get(v_from, @bridge.text(v_axis))) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "pow", [
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                ),
                @bridge.value(2),
              ]),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(@bridge.get(v_bend, @bridge.text(v_axis))),
                  ),
                ) *
                @bridge.number(v_t),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(v_point, @bridge.text(v_axis))) *
          @bridge.number(v_t2),
        ),
      )
    })
    @bridge.put(v_resident, "x", @bridge.invoke(v_curve, [@bridge.value("x")]))
    |> ignore
    @bridge.put(v_resident, "y", @bridge.invoke(v_curve, [@bridge.value("y")]))
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_t, @bridge.value(1)))) {
      @bridge.put(v_resident, "move", @bridge.null_value) |> ignore
    }
    return @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.get(v_resident, "move"),
    ])
  })
  hall.slot_draw_speech = @bridge.value((v_frame : @bridge.V) => {
    let v_fragment : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createDocumentFragment",
      [],
    )
    let v_group : @bridge.V = @bridge.value(
      @bridge.compare(@bridge.get(v_frame, "length"), @bridge.value(1), ">"),
    )
    ({
      hall.slot_bubbles = @bridge.call(v_frame, "map", [
        @bridge.value((v_event : @bridge.V) => {
          let v_element : @bridge.V = @bridge.invoke(hall.slot_node, [
            @bridge.value("article"),
            @bridge.null_value,
            @bridge.value("speech"),
          ])
          @bridge.call(@bridge.get(v_element, "classList"), "toggle", [
            @bridge.value("speech--crowd"),
            v_group,
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_element, "dataset"),
            "seq",
            @bridge.get(v_event, "seq"),
          )
          |> ignore
          let v_head : @bridge.V = @bridge.invoke(hall.slot_node, [
            @bridge.value("div"),
            @bridge.null_value,
            @bridge.value("speech-head"),
          ])
          @bridge.call(v_head, "append", [
            @bridge.invoke(hall.slot_node, [
              @bridge.value("strong"),
              @bridge.invoke(hall.slot_name, [@bridge.get(v_event, "sender")]),
              @bridge.value("speaker"),
            ]),
            @bridge.invoke(hall.slot_node, [
              @bridge.value("span"),
              @bridge.get(v_event, "label"),
              @bridge.value("speech-kind"),
            ]),
          ])
          |> ignore
          @bridge.call(v_element, "append", [
            v_head,
            @bridge.invoke(hall.slot_node, [
              @bridge.value("p"),
              @bridge.alternative(@bridge.get(v_event, "summary"), () => {
                @bridge.get(v_event, "label")
              }),
              @bridge.value("dialogue"),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_group)), () => {
                @bridge.get(@bridge.get(v_event, "facts"), "length")
              }),
            ) {
            @bridge.call(v_element, "append", [
              @bridge.invoke(hall.slot_node, [
                @bridge.value("small"),
                @bridge.call(
                  @bridge.call(@bridge.get(v_event, "facts"), "map", [
                    @bridge.value((v_fact : @bridge.V) => {
                      @bridge.add(
                        @bridge.add(
                          @bridge.get(v_fact, "label"),
                          @bridge.value(" "),
                        ),
                        @bridge.get(v_fact, "value"),
                      )
                    }),
                  ]),
                  "join",
                  [@bridge.value(" · ")],
                ),
                @bridge.value("terms"),
              ]),
            ])
            |> ignore
          }
          let v_stem : @bridge.V = @bridge.invoke(hall.slot_node, [
            @bridge.value("i"),
            @bridge.null_value,
            @bridge.value("speech-stem"),
          ])
          @bridge.call(v_fragment, "append", [v_stem, v_element]) |> ignore
          return @bridge.object([
            ("event", v_event),
            ("element", v_element),
            ("stem", v_stem),
          ])
        }),
      ])
      hall.slot_bubbles
    })
    |> ignore
    @bridge.call(hall.slot_speech_layer, "replaceChildren", [v_fragment])
    |> ignore
    @bridge.invoke(hall.slot_measure_speech, []) |> ignore
    @bridge.missing
  })
  hall.slot_measure_speech = @bridge.value(() => {
    for item_9747 in @bridge.entries(hall.slot_bubbles) {
      let v_bubble : @bridge.V = item_9747
      @bridge.put(
        v_bubble,
        "width",
        @bridge.get(@bridge.get(v_bubble, "element"), "offsetWidth"),
      )
      |> ignore
      @bridge.put(
        v_bubble,
        "height",
        @bridge.get(@bridge.get(v_bubble, "element"), "offsetHeight"),
      )
      |> ignore
    }
    @bridge.missing
  })
  hall.slot_place_bubbles = @bridge.value(() => {
    let v_occupied : @bridge.V = @bridge.list([])
    let v_clamp : @bridge.V = @bridge.value((
      v_value : @bridge.V,
      v_lower : @bridge.V,
      v_upper : @bridge.V,
    ) => {
      @bridge.call(@bridge.global("Math"), "max", [
        v_lower,
        @bridge.call(@bridge.global("Math"), "min", [v_value, v_upper]),
      ])
    })
    for item_10015 in @bridge.entries(hall.slot_bubbles) {
      let v_bubble : @bridge.V = item_10015
      let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
      let group_10057 : @bridge.V = v_bubble
      let v_event : @bridge.V = @bridge.get(group_10057, "event")
      let v_element : @bridge.V = @bridge.get(group_10057, "element")
      let v_stem : @bridge.V = @bridge.get(group_10057, "stem")
      let v_width : @bridge.V = @bridge.get(group_10057, "width")
      let v_height : @bridge.V = @bridge.get(group_10057, "height")
      let v_speaker : @bridge.V = @bridge.call(
        hall.slot_actors_on_floor,
        "get",
        [@bridge.get(v_event, "sender")],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_speaker))) {
        continue
      }
      @bridge.call(v_element, "toggleAttribute", [
        @bridge.value("data-arriving"),
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(v_speaker, "move"),
        ]),
      ])
      |> ignore
      @bridge.call(v_stem, "toggleAttribute", [
        @bridge.value("data-arriving"),
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(v_speaker, "move"),
        ]),
      ])
      |> ignore
      v_x.val = @bridge.add(
        @bridge.get(hall.slot_pose, "x"),
        @bridge.value(
          @bridge.number(@bridge.get(v_speaker, "x")) *
          @bridge.number(@bridge.get(hall.slot_pose, "scale")),
        ),
      )
      v_y.val = @bridge.add(
        @bridge.get(hall.slot_pose, "y"),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_speaker, "y")) -
              @bridge.number(@bridge.value(57)),
            ),
          ) *
          @bridge.number(@bridge.get(hall.slot_pose, "scale")),
        ),
      )
      let v_center : @bridge.V = @bridge.invoke(v_clamp, [
        @bridge.value(
          @bridge.number(v_x.val) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ),
        @bridge.value(8),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(hall.slot_viewport, "width")) -
              @bridge.number(v_width),
            ),
          ) -
          @bridge.number(@bridge.value(8)),
        ),
      ])
      let mut v_left : @bridge.V = v_center
      let mut v_top : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(8),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_y.val) - @bridge.number(v_height)),
          ) -
          @bridge.number(@bridge.value(10)),
        ),
      ])
      for item_10567 in @bridge.entries(v_occupied) {
        let v_other : @bridge.V = item_10567
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      v_left,
                      @bridge.add(
                        @bridge.get(v_other, "right"),
                        @bridge.value(7),
                      ),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.add(v_left, v_width),
                        @bridge.value(
                          @bridge.number(@bridge.get(v_other, "left")) -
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
                      v_top,
                      @bridge.add(
                        @bridge.get(v_other, "bottom"),
                        @bridge.value(7),
                      ),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(v_top, v_height),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_other, "top")) -
                      @bridge.number(@bridge.value(7)),
                    ),
                    ">",
                  ),
                )
              },
            ),
          ) {
          let v_over : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_other, "top")) -
                @bridge.number(v_height),
              ),
            ) -
            @bridge.number(@bridge.value(8)),
          )
          let v_beside : @bridge.V = @bridge.add(
            @bridge.get(v_other, "right"),
            @bridge.value(8),
          )
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_over, @bridge.value(8), ">=")),
            ) {
            ({
              v_top = v_over
              v_top
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(v_beside, v_width),
                  @bridge.value(
                    @bridge.number(@bridge.get(hall.slot_viewport, "width")) -
                    @bridge.number(@bridge.value(8)),
                  ),
                  "<",
                ),
              ),
            ) {
            ({
              v_left = v_beside
              v_left
            })
            |> ignore
          } else {
            ({
              v_left = @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(8),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_other, "left")) -
                      @bridge.number(v_width),
                    ),
                  ) -
                  @bridge.number(@bridge.value(8)),
                ),
              ])
              v_left
            })
            |> ignore
          }
        }
      }
      let v_tail : @bridge.V = @bridge.invoke(v_clamp, [
        @bridge.value(@bridge.number(v_x.val) - @bridge.number(v_left)),
        @bridge.value(12),
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(12)),
        ),
      ])
      @bridge.put(
        @bridge.get(v_element, "style"),
        "left",
        @bridge.add(
          @bridge.call(@bridge.global("Math"), "round", [v_left]),
          @bridge.value("px"),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_element, "style"),
        "top",
        @bridge.add(
          @bridge.call(@bridge.global("Math"), "round", [v_top]),
          @bridge.value("px"),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_element, "style"), "setProperty", [
        @bridge.value("--tail"),
        @bridge.add(v_tail, @bridge.value("px")),
      ])
      |> ignore
      let v_dx : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_x.val) - @bridge.number(v_left)),
        ) -
        @bridge.number(v_tail),
      )
      let v_dy : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_y.val) - @bridge.number(v_top)),
        ) -
        @bridge.number(v_height),
      )
      let v_length : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
        v_dx, v_dy,
      ])
      @bridge.put(
        v_stem,
        "hidden",
        @bridge.value(@bridge.compare(v_length, @bridge.value(17), "<")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stem, "style"),
        "width",
        @bridge.add(v_length, @bridge.value("px")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stem, "style"),
        "transform",
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("translate("),
                    @bridge.add(v_left, v_tail),
                  ),
                  @bridge.value("px,"),
                ),
                @bridge.value(
                  @bridge.number(@bridge.add(v_top, v_height)) -
                  @bridge.number(@bridge.value(3)),
                ),
              ),
              @bridge.value("px) rotate("),
            ),
            @bridge.call(@bridge.global("Math"), "atan2", [v_dy, v_dx]),
          ),
          @bridge.value("rad)"),
        ),
      )
      |> ignore
      @bridge.call(v_occupied, "push", [
        @bridge.object([
          ("left", v_left),
          ("top", v_top),
          ("right", @bridge.add(v_left, v_width)),
          ("bottom", @bridge.add(v_top, v_height)),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  hall.slot_camera_target = @bridge.value(() => {
    let group_11619 : @bridge.V = hall.slot_viewport
    let v_width : @bridge.V = @bridge.get(group_11619, "width")
    let v_height : @bridge.V = @bridge.get(group_11619, "height")
    let v_scale : @bridge.V = if @bridge.truth(
        @bridge.get(hall.slot_room, "table"),
      ) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(v_width) / @bridge.number(@bridge.value(465)),
        ),
        @bridge.value(
          @bridge.number(v_height) / @bridge.number(@bridge.value(480)),
        ),
        @bridge.value(1.45),
      ])
    } else {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(v_width) / @bridge.number(@bridge.value(1240)),
        ),
        @bridge.value(
          @bridge.number(v_height) / @bridge.number(@bridge.value(760)),
        ),
        @bridge.value(1.2),
      ])
    }
    return @bridge.object([
      (
        "x",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(724)) * @bridge.number(v_scale),
            ),
          ),
        ),
      ),
      (
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_height) * @bridge.number(@bridge.value(0.54)),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                if @bridge.truth(@bridge.get(hall.slot_room, "table")) {
                  @bridge.value(601)
                } else {
                  @bridge.value(569)
                },
              ) *
              @bridge.number(v_scale),
            ),
          ),
        ),
      ),
      ("scale", v_scale),
    ])
  })
  hall.slot_animate_scene = @bridge.value((v_animate : @bridge.V) => {
    let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.invoke(@bridge.global("cancelAnimationFrame"), [
      hall.slot_camera_frame,
    ])
    |> ignore
    ({
      hall.slot_viewport = @bridge.object([
        ("width", @bridge.get(hall.slot_stage, "clientWidth")),
        ("height", @bridge.get(hall.slot_stage, "clientHeight")),
      ])
      hall.slot_viewport
    })
    |> ignore
    @bridge.invoke(hall.slot_measure_speech, []) |> ignore
    let v_target : @bridge.V = @bridge.invoke(hall.slot_camera_target, [])
    let v_start : @bridge.V = hall.slot_pose
    let v_began : @bridge.V = @bridge.call(
      @bridge.global("performance"),
      "now",
      [],
    )
    v_tick.val = @bridge.value((v_now : @bridge.V) => {
      let v_t : @bridge.V = if @bridge.truth(v_animate) {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_now) - @bridge.number(v_began)),
              ) /
              @bridge.number(@bridge.value(480)),
            ),
          ]),
        ])
      } else {
        @bridge.value(1)
      }
      let v_eased : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "pow", [
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
            ),
            @bridge.value(3),
          ]),
        ),
      )
      ({
        hall.slot_pose = @bridge.object([
          (
            "x",
            @bridge.invoke(hall.slot_tween, [
              @bridge.get(v_start, "x"),
              @bridge.get(v_target, "x"),
              v_eased,
            ]),
          ),
          (
            "y",
            @bridge.invoke(hall.slot_tween, [
              @bridge.get(v_start, "y"),
              @bridge.get(v_target, "y"),
              v_eased,
            ]),
          ),
          (
            "scale",
            @bridge.invoke(hall.slot_tween, [
              @bridge.get(v_start, "scale"),
              @bridge.get(v_target, "scale"),
              v_eased,
            ]),
          ),
        ])
        hall.slot_pose
      })
      |> ignore
      @bridge.put(
        @bridge.get(hall.slot_camera, "style"),
        "transform",
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("translate("),
                    @bridge.get(hall.slot_pose, "x"),
                  ),
                  @bridge.value("px,"),
                ),
                @bridge.get(hall.slot_pose, "y"),
              ),
              @bridge.value("px) scale("),
            ),
            @bridge.get(hall.slot_pose, "scale"),
          ),
          @bridge.value(")"),
        ),
      )
      |> ignore
      let mut v_moving : @bridge.V = @bridge.value(false)
      for item_12523 in @bridge.entries(hall.slot_actors_on_floor) {
        let group_12534 : @bridge.V = item_12523
        let v_id : @bridge.V = @bridge.get(group_12534, "0")
        let v_resident : @bridge.V = @bridge.get(group_12534, "1")
        let v_walking : @bridge.V = @bridge.invoke(hall.slot_movement, [
          v_resident, v_now,
        ])
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_walking)), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_resident, "table")))
            }),
          ) {
          @bridge.call(@bridge.get(v_resident, "actor"), "remove", []) |> ignore
          @bridge.call(hall.slot_actors_on_floor, "delete", [v_id]) |> ignore
          continue
        }
        ({
          v_moving = @bridge.alternative(v_moving, () => v_walking)
          v_moving
        })
        |> ignore
        @bridge.call(@bridge.get(v_resident, "actor"), "toggleAttribute", [
          @bridge.value("data-walking"),
          v_walking,
        ])
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_resident, "actor"), "style"),
          "zIndex",
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.get(v_resident, "y"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(v_resident, "actor"), "style"),
          "transform",
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.value("translate3d("),
                  @bridge.get(v_resident, "x"),
                ),
                @bridge.value("px,"),
              ),
              @bridge.get(v_resident, "y"),
            ),
            @bridge.value("px,0) translate(-50%, -85%)"),
          ),
        )
        |> ignore
      }
      @bridge.invoke(hall.slot_place_bubbles, []) |> ignore
      if @bridge.truth(
          @bridge.alternative(v_moving, () => {
            @bridge.value(@bridge.compare(v_t, @bridge.value(1), "<"))
          }),
        ) {
        ({
          hall.slot_camera_frame = @bridge.invoke(
            @bridge.global("requestAnimationFrame"),
            [v_tick.val],
          )
          hall.slot_camera_frame
        })
        |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_tick.val, [v_began]) |> ignore
    @bridge.missing
  })
  hall.slot_render = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_animate : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(false)
    })
    let v_intro : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_frame : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.get(hall.slot_room, "stream"),
        @bridge.text(@bridge.get(hall.slot_room, "step")),
      ),
      () => @bridge.list([]),
    )
    let v_motion : @bridge.V = @bridge.and_then(
      @bridge.and_then(v_animate, () => {
        @bridge.value(!@bridge.truth(@bridge.get(hall.slot_reduced, "matches")))
      }),
      () => {
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
        )
      },
    )
    @bridge.invoke(hall.slot_draw_scene, [
      v_frame,
      @bridge.call(@bridge.global("performance"), "now", []),
      v_motion,
      @bridge.and_then(
        @bridge.and_then(v_intro, () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(hall.slot_reduced, "matches")),
          )
        }),
        () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
          )
        },
      ),
    ])
    |> ignore
    @bridge.invoke(hall.slot_draw_speech, [v_frame]) |> ignore
    @bridge.invoke(hall.slot_animate_scene, [v_motion]) |> ignore
    @bridge.put(
      hall.slot_seek,
      "max",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(hall.slot_seek, "value", @bridge.get(hall.slot_room, "step"))
    |> ignore
    @bridge.put(
      hall.slot_seek,
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
          @bridge.value(2),
          "<",
        ),
      ),
    )
    |> ignore
    @bridge.call(hall.slot_seek, "setAttribute", [
      @bridge.value("aria-valuetext"),
      @bridge.add(
        @bridge.add(
          if @bridge.truth(@bridge.get(v_frame, "length")) {
            @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1))
          } else {
            @bridge.value(0)
          },
          @bridge.value(" / "),
        ),
        @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
      ),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("previous")]),
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.get(hall.slot_room, "step"),
          @bridge.value(0),
          "<=",
        ),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("next")]),
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1)),
          @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
          ">=",
        ),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("play")]),
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
          @bridge.value(2),
          "<",
        ),
      ),
    )
    |> ignore
    if @bridge.truth(@bridge.get(hall.slot_picker, "open")) {
      @bridge.invoke(hall.slot_draw_sources, []) |> ignore
    }
    @bridge.missing
  })
  hall.slot_set_playing = @bridge.value((v_value : @bridge.V) => {
    @bridge.invoke(@bridge.global("clearTimeout"), [hall.slot_timer]) |> ignore
    ({
      hall.slot_playing = v_value
      hall.slot_playing
    })
    |> ignore
    @bridge.call(hall.slot_stage, "toggleAttribute", [
      @bridge.value("data-paused"),
      @bridge.and_then(@bridge.value(!@bridge.truth(v_value)), () => {
        @bridge.value(!@bridge.truth(@bridge.get(hall.slot_room, "follow")))
      }),
    ])
    |> ignore
    let v_label : @bridge.V = if @bridge.truth(v_value) {
      @bridge.value("暂停")
    } else {
      @bridge.value("播放")
    }
    let v_play : @bridge.V = @bridge.invoke(hall.slot_by_id, [
      @bridge.value("play"),
    ])
    @bridge.call(hall.slot_speech_layer, "setAttribute", [
      @bridge.value("aria-live"),
      if @bridge.truth(
          @bridge.alternative(v_value, () => {
            @bridge.get(hall.slot_room, "follow")
          }),
        ) {
        @bridge.value("off")
      } else {
        @bridge.value("polite")
      },
    ])
    |> ignore
    @bridge.call(v_play, "setAttribute", [@bridge.value("aria-label"), v_label])
    |> ignore
    @bridge.call(v_play, "setAttribute", [
      @bridge.value("aria-pressed"),
      @bridge.invoke(@bridge.global("String"), [v_value]),
    ])
    |> ignore
    @bridge.put(v_play, "title", v_label) |> ignore
    @bridge.call(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("play-icon")]),
      "setAttribute",
      [
        @bridge.value("d"),
        if @bridge.truth(v_value) {
          @bridge.value("M9 5v14m6-14v14")
        } else {
          @bridge.value("M9 5l11 7-11 7z")
        },
      ],
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(v_value, () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
          )
        }),
      ) {
      @bridge.invoke(hall.slot_schedule, []) |> ignore
    }
    @bridge.missing
  })
  hall.slot_schedule = @bridge.value(() => {
    let v_frame : @bridge.V = @bridge.get(
      @bridge.get(hall.slot_room, "stream"),
      @bridge.text(@bridge.get(hall.slot_room, "step")),
    )
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_frame, "length"))),
      ) {
      return @bridge.missing
    }
    let v_longest : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_frame, "map", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.get(
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_event, "summary"),
                ]),
                "length",
              )
            }),
          ]),
        ]),
      ]),
    )
    let v_delay : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(15000),
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(4600),
        @bridge.add(
          @bridge.value(2750),
          @bridge.value(
            @bridge.number(v_longest) * @bridge.number(@bridge.value(72)),
          ),
        ),
      ]),
    ])
    ({
      hall.slot_timer = @bridge.invoke(@bridge.global("setTimeout"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(hall.slot_playing)),
                () => @bridge.get(@bridge.global("document"), "hidden"),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(
                    @bridge.get(hall.slot_room, "step"),
                    @bridge.value(1),
                  ),
                  @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
                  ">=",
                ),
              ),
            ) {
            @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)])
            |> ignore
            return @bridge.missing
          }
          ({
            let prior = @bridge.get(hall.slot_room, "step")
            @bridge.put(
              hall.slot_room,
              "step",
              @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1)),
            )
            |> ignore
            prior
          })
          |> ignore
          @bridge.invoke(hall.slot_render, [@bridge.value(true)]) |> ignore
          @bridge.invoke(hall.slot_schedule, []) |> ignore
          @bridge.missing
        }),
        v_delay,
      ])
      hall.slot_timer
    })
    |> ignore
    @bridge.missing
  })
  hall.slot_step = @bridge.value((v_index : @bridge.V) => {
    @bridge.put(hall.slot_room, "follow", @bridge.value(false)) |> ignore
    @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)]) |> ignore
    @bridge.put(
      hall.slot_room,
      "step",
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.call(@bridge.global("Math"), "min", [
          v_index,
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.invoke(hall.slot_render, [@bridge.value(true)]) |> ignore
    @bridge.missing
  })
  hall.slot_toggle_play = @bridge.value(() => {
    @bridge.put(hall.slot_room, "follow", @bridge.value(false)) |> ignore
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(hall.slot_playing)), () => {
          @bridge.value(
            @bridge.compare(
              @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1)),
              @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
              ">=",
            ),
          )
        }),
      ) {
      @bridge.put(hall.slot_room, "step", @bridge.value(0)) |> ignore
      @bridge.invoke(hall.slot_render, [@bridge.value(true)]) |> ignore
    }
    @bridge.invoke(hall.slot_set_playing, [
      @bridge.value(!@bridge.truth(hall.slot_playing)),
    ])
    |> ignore
    @bridge.missing
  })
  hall.slot_options = @bridge.value((
    v_select : @bridge.V,
    v_choices : @bridge.V,
    v_value : @bridge.V,
  ) => {
    @bridge.call(
      v_select,
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_choices, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_15266 : @bridge.V = arg_0
              let v_id : @bridge.V = @bridge.get(group_15266, "0")
              let v_label : @bridge.V = @bridge.get(group_15266, "1")
              let v_option : @bridge.V = @bridge.invoke(hall.slot_node, [
                @bridge.value("option"),
                v_label,
              ])
              @bridge.put(v_option, "value", v_id) |> ignore
              return v_option
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(v_select, "value", v_value) |> ignore
    @bridge.missing
  })
  hall.slot_draw_options = @bridge.value(() => {
    let v_query : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.get(
          @bridge.invoke(hall.slot_by_id, [@bridge.value("find-table")]),
          "value",
        ),
        "trim",
        [],
      ),
      "toLowerCase",
      [],
    )
    @bridge.invoke(hall.slot_options, [
      @bridge.invoke(hall.slot_by_id, [@bridge.value("table")]),
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.list([@bridge.value(""), @bridge.value("大厅全景")]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(@bridge.get(hall.slot_room, "ranked"), "filter", [
                @bridge.value((v_table : @bridge.V) => {
                  @bridge.call(
                    @bridge.call(@bridge.get(v_table, "title"), "toLowerCase", []),
                    "includes",
                    [v_query],
                  )
                }),
              ]),
              "map",
              [
                @bridge.value((v_table : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_table, "id"),
                    @bridge.get(v_table, "title"),
                  ])
                }),
              ],
            ),
          ]),
        ]),
      ),
      @bridge.get(hall.slot_room, "table"),
    ])
    |> ignore
    let v_members : @bridge.V = if @bridge.truth(
        @bridge.get(hall.slot_room, "table"),
      ) {
      @bridge.get(
        @bridge.call(@bridge.get(hall.slot_room, "tables"), "get", [
          @bridge.get(hall.slot_room, "table"),
        ]),
        "member_ids",
      )
    } else {
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(hall.slot_room, "actors"), "keys", []),
          ]),
        ]),
      )
    }
    @bridge.invoke(hall.slot_options, [
      @bridge.invoke(hall.slot_by_id, [@bridge.value("actor")]),
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.list([@bridge.value(""), @bridge.value("全部参与者")]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_members, "map", [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.list([v_id, @bridge.invoke(hall.slot_name, [v_id])])
              }),
            ]),
          ]),
        ]),
      ),
      @bridge.get(hall.slot_room, "actor"),
    ])
    |> ignore
    @bridge.invoke(hall.slot_draw_sources, []) |> ignore
    @bridge.missing
  })
  hall.slot_draw_sources = @bridge.value(() => {
    let v_event : @bridge.V = @bridge.invoke(hall.slot_current, [])
    let v_links : @bridge.V = @bridge.call(
      @bridge.alternative(
        @bridge.get(
          @bridge.get(hall.slot_room, "stream"),
          @bridge.text(@bridge.get(hall.slot_room, "step")),
        ),
        () => @bridge.list([]),
      ),
      "flatMap",
      [
        @bridge.value((v_message : @bridge.V) => {
          if @bridge.truth(@bridge.get(v_message, "evidence")) {
            @bridge.list([
              @bridge.object([
                (
                  "label",
                  @bridge.add(
                    @bridge.invoke(hall.slot_name, [
                      @bridge.get(v_message, "sender"),
                    ]),
                    @bridge.value(" · 对话回执"),
                  ),
                ),
                ("href", @bridge.get(v_message, "evidence")),
              ]),
            ])
          } else if @bridge.truth(@bridge.get(v_message, "run_id")) {
            @bridge.list([
              @bridge.object([("label", @bridge.get(v_message, "run_id"))]),
            ])
          } else {
            @bridge.list([])
          }
        }),
      ],
    )
    @bridge.call(
      v_links,
      "push",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.get(hall.slot_room, "outputs"),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("sources")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_links, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_16220 : @bridge.V = arg_0
              let v_label : @bridge.V = @bridge.get(group_16220, "label")
              let v_href : @bridge.V = @bridge.get(group_16220, "href")
              let v_item : @bridge.V = @bridge.invoke(hall.slot_node, [
                if @bridge.truth(v_href) {
                  @bridge.value("a")
                } else {
                  @bridge.value("small")
                },
                v_label,
              ])
              if @bridge.truth(v_href) {
                @bridge.put(
                  v_item,
                  "href",
                  @bridge.invoke(hall.slot_local, [v_href]),
                )
                |> ignore
                @bridge.put(v_item, "target", @bridge.value("_blank")) |> ignore
                @bridge.put(v_item, "rel", @bridge.value("noopener")) |> ignore
              }
              return v_item
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("parent-message")]),
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.get(v_event, "reply_to"))),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(hall.slot_by_id, [@bridge.value("follow")]),
      "hidden",
      @bridge.value(
        !@bridge.equal(
          @bridge.get(hall.slot_room, "state"),
          @bridge.value("live"),
        ),
      ),
    )
    |> ignore
    @bridge.missing
  })
  hall.slot_sync = @bridge.value((v_view : @bridge.V) => {
    let v_before : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_step_page : Ref[@bridge.V] = Ref(@bridge.missing)
    v_step_page.val = @bridge.value(() => {
      return @bridge.call(
        @bridge.invoke(hall.slot_read, [
          @bridge.add(
            @bridge.add(@bridge.get(v_view, "url"), @bridge.value("/events/")),
            @bridge.get(@bridge.get(v_view, "events"), "length"),
          ),
        ]),
        "then",
        [
          @bridge.value((v_page : @bridge.V) => {
            let v_changed : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
            v_finish.val = @bridge.value(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_view, "stream")),
                      ),
                      () => v_changed.val,
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_view, "events"), "length"),
                          @bridge.get(v_view, "planned"),
                        ),
                      )
                    },
                  ),
                ) {
                let v_intro : @bridge.V = @bridge.and_then(
                  @bridge.value(!@bridge.truth(@bridge.get(v_view, "stream"))),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(hall.slot_params, "get", [
                          @bridge.value("autoplay"),
                        ]),
                        @bridge.value("0"),
                      ),
                    )
                  },
                )
                @bridge.call(
                  @bridge.get(v_view, "frames"),
                  "push",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.invoke(@bridge.get(bindings, "replayFrames"), [
                        @bridge.call(@bridge.get(v_view, "events"), "slice", [
                          @bridge.get(v_view, "planned"),
                        ]),
                      ]),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.put(
                  v_view,
                  "planned",
                  @bridge.get(@bridge.get(v_view, "events"), "length"),
                )
                |> ignore
                @bridge.invoke(hall.slot_index, [v_view]) |> ignore
                @bridge.put(
                  v_view,
                  "stream",
                  @bridge.invoke(hall.slot_filter, [
                    @bridge.get(v_view, "table"),
                    @bridge.get(v_view, "actor"),
                  ]),
                )
                |> ignore
                if @bridge.truth(@bridge.get(v_view, "follow")) {
                  @bridge.put(
                    v_view,
                    "step",
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(0),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.get(v_view, "stream"), "length"),
                        ) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ]),
                  )
                  |> ignore
                }
                @bridge.invoke(hall.slot_render, [
                  @bridge.and_then(@bridge.get(v_view, "follow"), () => {
                    @bridge.value(
                      @bridge.compare(v_before.val, @bridge.value(0), ">"),
                    )
                  }),
                  v_intro,
                ])
                |> ignore
                if @bridge.truth(@bridge.get(hall.slot_picker, "open")) {
                  @bridge.invoke(hall.slot_draw_options, []) |> ignore
                }
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_page, "state"),
                        @bridge.value("live"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_view, "events"), "length"),
                          @bridge.get(v_page, "event_count"),
                          "<",
                        ),
                      )
                    },
                  ),
                ) {
                ({
                  hall.slot_poll = @bridge.invoke(
                    @bridge.global("setTimeout"),
                    [
                      @bridge.value(() => {
                        @bridge.invoke(hall.slot_refresh, [v_view])
                      }),
                      if @bridge.truth(
                          @bridge.get(@bridge.global("document"), "hidden"),
                        ) {
                        @bridge.value(10000)
                      } else {
                        @bridge.value(2500)
                      },
                    ],
                  )
                  hall.slot_poll
                })
                |> ignore
              }
              @bridge.missing
            })
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_view, hall.slot_room)),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_page, "next"),
                        @bridge.add(
                          @bridge.get(@bridge.get(v_view, "events"), "length"),
                          @bridge.get(@bridge.get(v_page, "events"), "length"),
                        ),
                      ),
                    ),
                    () => {
                      @bridge.call(@bridge.get(v_page, "events"), "some", [
                        @bridge.value((v_event : @bridge.V, v_index : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_event, "seq"),
                              @bridge.add(
                                @bridge.add(
                                  @bridge.get(
                                    @bridge.get(v_view, "events"),
                                    "length",
                                  ),
                                  v_index,
                                ),
                                @bridge.value(1),
                              ),
                            ),
                          )
                        }),
                      ])
                    },
                  ),
                  () => {
                    @bridge.and_then(@bridge.get(v_page, "has_more"), () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(@bridge.get(v_page, "events"), "length"),
                        ),
                      )
                    })
                  },
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Non-contiguous session"),
                ]),
              )
            }
            @bridge.call(
              @bridge.get(v_view, "events"),
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_page, "events"),
                ]),
              ]),
            )
            |> ignore
            if @bridge.truth(@bridge.get(v_page, "has_more")) {
              return @bridge.invoke(v_step_page.val, [])
            }
            v_changed.val = @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_view, "state"),
                        @bridge.get(v_page, "state"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_view, "actors"), "size"),
                          @bridge.get(v_page, "actor_count"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_view, "tables"), "size"),
                        @bridge.get(v_page, "table_count"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_view, "outputs"), "length"),
                      @bridge.get(v_page, "output_count"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(
                              @bridge.get(v_view, "tables"),
                              "values",
                              [],
                            ),
                          ]),
                        ]),
                      ),
                      "reduce",
                      [
                        @bridge.value((v_count : @bridge.V, v_table : @bridge.V) => {
                          @bridge.add(
                            v_count,
                            @bridge.get(
                              @bridge.get(v_table, "member_ids"),
                              "length",
                            ),
                          )
                        }),
                        @bridge.value(0),
                      ],
                    ),
                    @bridge.get(v_page, "seat_count"),
                  ),
                )
              },
            )
            if @bridge.truth(v_changed.val) {
              return @bridge.call(
                @bridge.invoke(hall.slot_read, [@bridge.get(v_view, "url")]),
                "then",
                [
                  @bridge.value((v_metadata : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.value(!@bridge.equal(v_view, hall.slot_room)),
                      ) {
                      return @bridge.missing
                    }
                    @bridge.invoke(hall.slot_assign_metadata, [
                      v_view, v_metadata,
                    ])
                    |> ignore
                    @bridge.invoke(v_finish.val, []) |> ignore
                    @bridge.missing
                  }),
                ],
              )
            }
            @bridge.invoke(v_finish.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
    })
    v_before.val = @bridge.get(@bridge.get(v_view, "events"), "length")
    return @bridge.invoke(v_step_page.val, [])
  })
  hall.slot_assign_metadata = @bridge.value((
    v_view : @bridge.V,
    v_meta : @bridge.V,
  ) => {
    @bridge.put(v_view, "state", @bridge.get(v_meta, "state")) |> ignore
    @bridge.put(
      v_view,
      "actors",
      @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_meta, "actors"), "map", [
          @bridge.value((v_actor : @bridge.V) => {
            @bridge.list([@bridge.get(v_actor, "id"), v_actor])
          }),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      v_view,
      "tables",
      @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_meta, "tables"), "map", [
          @bridge.value((v_table : @bridge.V) => {
            @bridge.list([@bridge.get(v_table, "id"), v_table])
          }),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(v_view, "outputs", @bridge.get(v_meta, "outputs")) |> ignore
    @bridge.missing
  })
  hall.slot_refresh = @bridge.value((v_view : @bridge.V) => {
    return @bridge.call(
      @bridge.call(@bridge.invoke(hall.slot_sync, [v_view]), "then", [
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(@bridge.equal(v_view, hall.slot_room))) {
            @bridge.invoke(hall.slot_notice, []) |> ignore
          }
          @bridge.missing
        }),
      ]),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_view, hall.slot_room)),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(hall.slot_notice, [
            @bridge.value("连接中断。"),
            @bridge.value(true),
          ])
          |> ignore
          ({
            hall.slot_poll = @bridge.invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => @bridge.invoke(hall.slot_refresh, [v_view])),
              @bridge.value(7000),
            ])
            hall.slot_poll
          })
          |> ignore
          @bridge.missing
        }),
      ],
    )
  })
  hall.slot_open_session = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_initial : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)]) |> ignore
    @bridge.invoke(@bridge.global("clearTimeout"), [hall.slot_poll]) |> ignore
    @bridge.invoke(hall.slot_notice, [@bridge.value("正在进入大厅…")])
    |> ignore
    @bridge.invoke(@bridge.global("cancelAnimationFrame"), [
      hall.slot_camera_frame,
    ])
    |> ignore
    @bridge.call(hall.slot_actors_on_floor, "clear", []) |> ignore
    @bridge.call(hall.slot_actor_layer, "replaceChildren", []) |> ignore
    @bridge.call(hall.slot_speech_layer, "replaceChildren", []) |> ignore
    @bridge.call(hall.slot_desk_layer, "replaceChildren", []) |> ignore
    @bridge.remove(@bridge.get(hall.slot_desk_layer, "dataset"), "layout")
    |> ignore
    ({
      hall.slot_table_ids = @bridge.list([])
      hall.slot_table_ids
    })
    |> ignore
    let v_view : @bridge.V = @bridge.object([
      ("id", v_id),
      (
        "url",
        @bridge.add(@bridge.add(hall.slot_catalog, @bridge.value("/")), v_id),
      ),
      ("events", @bridge.list([])),
      ("frames", @bridge.list([])),
      ("planned", @bridge.value(0)),
      ("step", @bridge.value(0)),
      ("table", @bridge.value("")),
      ("actor", @bridge.value("")),
    ])
    ({
      hall.slot_room = v_view
      hall.slot_room
    })
    |> ignore
    return @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(hall.slot_read, [@bridge.get(v_view, "url")]),
          "then",
          [
            @bridge.value((v_meta : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(!@bridge.equal(hall.slot_room, v_view)),
                ) {
                return @bridge.missing
              }
              @bridge.invoke(hall.slot_assign_metadata, [v_view, v_meta])
              |> ignore
              @bridge.put(
                v_view,
                "follow",
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_view, "state"),
                    @bridge.value("live"),
                  ),
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(v_initial, () => {
                    @bridge.call(@bridge.get(v_view, "tables"), "has", [
                      @bridge.call(hall.slot_params, "get", [
                        @bridge.value("table"),
                      ]),
                    ])
                  }),
                ) {
                @bridge.put(
                  v_view,
                  "table",
                  @bridge.call(hall.slot_params, "get", [@bridge.value("table")]),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.and_then(v_initial, () => {
                    @bridge.call(@bridge.get(v_view, "actors"), "has", [
                      @bridge.call(hall.slot_params, "get", [
                        @bridge.value("actor"),
                      ]),
                    ])
                  }),
                ) {
                @bridge.put(
                  v_view,
                  "actor",
                  @bridge.call(hall.slot_params, "get", [@bridge.value("actor")]),
                )
                |> ignore
              }
              return @bridge.invoke(hall.slot_sync, [v_view])
            }),
          ],
        ),
        "then",
        [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(!@bridge.equal(hall.slot_room, v_view)),
              ) {
              return @bridge.missing
            }
            @bridge.invoke(hall.slot_change_address, []) |> ignore
            @bridge.put(
              @bridge.invoke(hall.slot_by_id, [@bridge.value("transport")]),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            @bridge.invoke(hall.slot_notice, []) |> ignore
            @bridge.invoke(hall.slot_set_playing, [
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(v_initial, () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_view, "follow")),
                      )
                    }),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(hall.slot_reduced, "matches"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(hall.slot_params, "get", [
                          @bridge.value("autoplay"),
                        ]),
                        @bridge.value("0"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_view, "stream"), "length"),
                      @bridge.value(1),
                      ">",
                    ),
                  )
                },
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(@bridge.equal(hall.slot_room, v_view))) {
            @bridge.invoke(hall.slot_notice, [
              @bridge.value("无法载入这场对话。"),
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
  })
  hall.slot_open_hall = @bridge.value(() => {
    return @bridge.call(
      @bridge.call(
        @bridge.invoke(hall.slot_read, [hall.slot_catalog]),
        "then",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_19747 : @bridge.V = arg_0
            let v_sessions : @bridge.V = @bridge.get(group_19747, "sessions")
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_sessions, "length"))),
              ) {
              @bridge.invoke(hall.slot_notice, [
                @bridge.value("这座大厅还没有场次。"),
                @bridge.value(true),
              ])
              |> ignore
              return @bridge.missing
            }
            let v_wanted : @bridge.V = @bridge.call(hall.slot_params, "get", [
              @bridge.value("session"),
            ])
            let v_selected : @bridge.V = @bridge.alternative(
              @bridge.alternative(
                @bridge.call(v_sessions, "find", [
                  @bridge.value((v_session : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_session, "id"), v_wanted),
                    )
                  }),
                ]),
                () => {
                  @bridge.call(v_sessions, "find", [
                    @bridge.value((v_session : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_session, "state"),
                          @bridge.value("live"),
                        ),
                      )
                    }),
                  ])
                },
              ),
              () => @bridge.get(v_sessions, @bridge.text(@bridge.value(0))),
            )
            @bridge.invoke(hall.slot_options, [
              @bridge.invoke(hall.slot_by_id, [@bridge.value("session")]),
              @bridge.call(v_sessions, "map", [
                @bridge.value((v_session : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_session, "id"),
                    @bridge.get(v_session, "title"),
                  ])
                }),
              ]),
              @bridge.get(v_selected, "id"),
            ])
            |> ignore
            return @bridge.invoke(hall.slot_open_session, [
              @bridge.get(v_selected, "id"),
              @bridge.value(true),
            ])
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.invoke(hall.slot_notice, [
            @bridge.value("大厅暂时无法连接。"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.missing
        }),
      ],
    )
  })
  hall.slot_by_id = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  hall.slot_params = @bridge.construct(@bridge.global("URLSearchParams"), [
    @bridge.get(@bridge.global("location"), "search"),
  ])
  let v_slug : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("^[a-z0-9]+(?:-[a-z0-9]+)*$"),
        @bridge.value(""),
      ]),
      "test",
      [@bridge.alternative(v_value, () => @bridge.value(""))],
    )
  })
  let v_building : @bridge.V = if @bridge.truth(
      @bridge.invoke(v_slug, [
        @bridge.call(hall.slot_params, "get", [@bridge.value("building")]),
      ]),
    ) {
    @bridge.call(hall.slot_params, "get", [@bridge.value("building")])
  } else {
    @bridge.value("valley-market")
  }
  hall.slot_local = @bridge.value((v_path : @bridge.V) => {
    @bridge.get(
      @bridge.construct(@bridge.global("URL"), [
        @bridge.call(v_path, "replace", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\/"),
            @bridge.value(""),
          ]),
          @bridge.value(""),
        ]),
        @bridge.get(@bridge.global("location"), "href"),
      ]),
      "href",
    )
  })
  hall.slot_catalog = @bridge.invoke(hall.slot_local, [
    @bridge.add(
      @bridge.add(@bridge.value("/api/communication-hall/"), v_building),
      @bridge.value("/sessions"),
    ),
  ])
  hall.slot_reduced = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(prefers-reduced-motion: reduce)"),
  ])
  hall.slot_stage = @bridge.invoke(hall.slot_by_id, [@bridge.value("stage")])
  hall.slot_camera = @bridge.invoke(hall.slot_by_id, [@bridge.value("camera")])
  hall.slot_desk_layer = @bridge.invoke(hall.slot_by_id, [
    @bridge.value("desk-layer"),
  ])
  hall.slot_actor_layer = @bridge.invoke(hall.slot_by_id, [
    @bridge.value("actor-layer"),
  ])
  hall.slot_speech_layer = @bridge.invoke(hall.slot_by_id, [
    @bridge.value("speech-layer"),
  ])
  hall.slot_picker = @bridge.invoke(hall.slot_by_id, [@bridge.value("options")])
  hall.slot_seek = @bridge.invoke(hall.slot_by_id, [@bridge.value("seek")])
  hall.slot_desks = @bridge.list([
    @bridge.list([@bridge.value(490), @bridge.value(519)]),
    @bridge.list([@bridge.value(755), @bridge.value(488)]),
    @bridge.list([@bridge.value(1032), @bridge.value(600)]),
    @bridge.list([@bridge.value(334), @bridge.value(642)]),
    @bridge.list([@bridge.value(604), @bridge.value(693)]),
    @bridge.list([@bridge.value(876), @bridge.value(749)]),
  ])
  hall.slot_room = @bridge.missing
  hall.slot_timer = @bridge.missing
  hall.slot_poll = @bridge.missing
  hall.slot_playing = @bridge.value(false)
  hall.slot_actors_on_floor = @bridge.construct(@bridge.global("Map"), [])
  hall.slot_table_ids = @bridge.list([])
  hall.slot_bubbles = @bridge.list([])
  hall.slot_camera_frame = @bridge.missing
  hall.slot_viewport = @bridge.object([
    ("width", @bridge.value(0)),
    ("height", @bridge.value(0)),
  ])
  hall.slot_pose = @bridge.object([
    ("x", @bridge.value(0)),
    ("y", @bridge.value(0)),
    ("scale", @bridge.value(1)),
  ])
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("town")]),
    "hidden",
    @bridge.value(
      @bridge.equal(
        @bridge.call(hall.slot_params, "get", [@bridge.value("embedded")]),
        @bridge.value("true"),
      ),
    ),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("fullscreen")]),
    "hidden",
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "requestFullscreen",
        ),
      ),
    ),
  )
  |> ignore
  hall.slot_current = @bridge.value(() => {
    @bridge.get(
      @bridge.get(
        @bridge.get(hall.slot_room, "stream"),
        @bridge.text(@bridge.get(hall.slot_room, "step")),
      ),
      @bridge.text(@bridge.value(0)),
    )
  })
  hall.slot_name = @bridge.value((v_id : @bridge.V) => {
    @bridge.alternative(
      @bridge.get(
        @bridge.call(@bridge.get(hall.slot_room, "actors"), "get", [v_id]),
        "name",
      ),
      () => v_id,
    )
  })
  hall.slot_lobby = @bridge.object([
    ("x", @bridge.value(740)),
    ("y", @bridge.value(877)),
  ])
  hall.slot_tween = @bridge.value((
    v_a : @bridge.V,
    v_b : @bridge.V,
    v_t : @bridge.V,
  ) => {
    @bridge.add(
      v_a,
      @bridge.value(
        @bridge.number(@bridge.value(@bridge.number(v_b) - @bridge.number(v_a))) *
        @bridge.number(v_t),
      ),
    )
  })
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("retry")]),
    "onclick",
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("clearTimeout"), [hall.slot_poll]) |> ignore
      if @bridge.truth(@bridge.get(hall.slot_room, "stream")) {
        @bridge.invoke(hall.slot_refresh, [hall.slot_room]) |> ignore
      } else {
        @bridge.invoke(hall.slot_open_hall, []) |> ignore
      }
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("play")]),
    "onclick",
    hall.slot_toggle_play,
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("previous")]),
    "onclick",
    @bridge.value(() => {
      @bridge.invoke(hall.slot_step, [
        @bridge.value(
          @bridge.number(@bridge.get(hall.slot_room, "step")) -
          @bridge.number(@bridge.value(1)),
        ),
      ])
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("next")]),
    "onclick",
    @bridge.value(() => {
      @bridge.invoke(hall.slot_step, [
        @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1)),
      ])
    }),
  )
  |> ignore
  @bridge.put(
    hall.slot_seek,
    "oninput",
    @bridge.value(() => {
      @bridge.invoke(hall.slot_step, [
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(hall.slot_seek, "value"),
        ]),
      ])
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("fullscreen")]),
    "onclick",
    @bridge.value(() => {
      return @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.global("Promise"), "resolve", []),
          "then",
          [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.get(@bridge.global("document"), "fullscreenElement"),
                ) {
                @bridge.call(@bridge.global("document"), "exitFullscreen", [])
              } else {
                @bridge.call(
                  @bridge.get(@bridge.global("document"), "documentElement"),
                  "requestFullscreen",
                  [],
                )
              }
            }),
          ],
        ),
        "catch",
        [
          @bridge.value(() => {
            @bridge.invoke(hall.slot_notice, [
              @bridge.value("当前窗口已用整页显示大厅。"),
            ])
            |> ignore
            @bridge.invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => @bridge.invoke(hall.slot_notice, [])),
              @bridge.value(3000),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
    }),
  )
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("fullscreenchange"),
    @bridge.value(() => {
      let v_label : @bridge.V = if @bridge.truth(
          @bridge.get(@bridge.global("document"), "fullscreenElement"),
        ) {
        @bridge.value("退出全屏")
      } else {
        @bridge.value("全屏")
      }
      @bridge.call(
        @bridge.invoke(hall.slot_by_id, [@bridge.value("fullscreen")]),
        "setAttribute",
        [@bridge.value("aria-label"), v_label],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(hall.slot_by_id, [@bridge.value("fullscreen")]),
        "title",
        v_label,
      )
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("open-options")]),
    "onclick",
    @bridge.value(() => {
      @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)]) |> ignore
      @bridge.invoke(hall.slot_draw_options, []) |> ignore
      @bridge.call(hall.slot_picker, "showModal", []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("find-table")]),
    "oninput",
    hall.slot_draw_options,
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("table")]),
    "onchange",
    @bridge.value((v_event : @bridge.V) => {
      @bridge.invoke(hall.slot_apply_filter, [
        @bridge.get(@bridge.get(v_event, "target"), "value"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(hall.slot_picker, "close", []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("actor")]),
    "onchange",
    @bridge.value((v_event : @bridge.V) => {
      @bridge.invoke(hall.slot_apply_filter, [
        @bridge.get(hall.slot_room, "table"),
        @bridge.get(@bridge.get(v_event, "target"), "value"),
      ])
      |> ignore
      @bridge.call(hall.slot_picker, "close", []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("session")]),
    "onchange",
    @bridge.value((v_event : @bridge.V) => {
      @bridge.call(hall.slot_picker, "close", []) |> ignore
      @bridge.invoke(hall.slot_open_session, [
        @bridge.get(@bridge.get(v_event, "target"), "value"),
      ])
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("parent-message")]),
    "onclick",
    @bridge.value(() => {
      let v_event : @bridge.V = @bridge.invoke(hall.slot_current, [])
      if @bridge.truth(@bridge.get(v_event, "reply_to")) {
        @bridge.put(hall.slot_room, "follow", @bridge.value(false)) |> ignore
        @bridge.invoke(hall.slot_apply_filter, [
          @bridge.get(v_event, "table_id"),
          @bridge.value(""),
          @bridge.get(v_event, "reply_to"),
        ])
        |> ignore
        @bridge.call(hall.slot_picker, "close", []) |> ignore
      }
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(hall.slot_by_id, [@bridge.value("follow")]),
    "onclick",
    @bridge.value(() => {
      @bridge.put(hall.slot_room, "follow", @bridge.value(true)) |> ignore
      @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)]) |> ignore
      @bridge.put(
        hall.slot_room,
        "step",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(hall.slot_room, "stream"), "length"),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      )
      |> ignore
      @bridge.invoke(hall.slot_render, [@bridge.value(true)]) |> ignore
      @bridge.call(hall.slot_picker, "close", []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("keydown"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(hall.slot_room, "stream")),
                    ),
                    () => @bridge.get(hall.slot_picker, "open"),
                  ),
                  () => @bridge.get(v_event, "altKey"),
                ),
                () => @bridge.get(v_event, "ctrlKey"),
              ),
              () => @bridge.get(v_event, "metaKey"),
            ),
            () => {
              @bridge.call(@bridge.get(v_event, "target"), "closest", [
                @bridge.value("button, input, select, a"),
              ])
            },
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_event, "key"), @bridge.value(" ")),
          ),
        ) {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(hall.slot_toggle_play, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_event, "key"),
              @bridge.value("ArrowLeft"),
            ),
          ),
        ) {
        @bridge.invoke(hall.slot_step, [
          @bridge.value(
            @bridge.number(@bridge.get(hall.slot_room, "step")) -
            @bridge.number(@bridge.value(1)),
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_event, "key"),
              @bridge.value("ArrowRight"),
            ),
          ),
        ) {
        @bridge.invoke(hall.slot_step, [
          @bridge.add(@bridge.get(hall.slot_room, "step"), @bridge.value(1)),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("window"), "addEventListener", [
    @bridge.value("resize"),
    @bridge.value(() => {
      if @bridge.truth(@bridge.get(hall.slot_room, "stream")) {
        @bridge.invoke(hall.slot_animate_scene, [@bridge.value(false)])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("visibilitychange"),
    @bridge.value(() => {
      @bridge.call(hall.slot_stage, "toggleAttribute", [
        @bridge.value("data-paused"),
        @bridge.alternative(@bridge.get(@bridge.global("document"), "hidden"), () => {
          @bridge.and_then(@bridge.value(!@bridge.truth(hall.slot_playing)), () => {
            @bridge.value(!@bridge.truth(@bridge.get(hall.slot_room, "follow")))
          })
        }),
      ])
      |> ignore
      @bridge.invoke(@bridge.global("clearTimeout"), [hall.slot_timer])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
            ),
            () => hall.slot_playing,
          ),
        ) {
        @bridge.invoke(hall.slot_schedule, []) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(hall.slot_reduced, "addEventListener", [
    @bridge.value("change"),
    @bridge.value(() => {
      if @bridge.truth(@bridge.get(hall.slot_reduced, "matches")) {
        @bridge.invoke(hall.slot_set_playing, [@bridge.value(false)]) |> ignore
        if @bridge.truth(@bridge.get(hall.slot_room, "stream")) {
          @bridge.invoke(hall.slot_render, []) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(hall.slot_open_hall, []) |> ignore
  @bridge.object([])
}

///|
priv struct HallState {
  mut slot_by_id : @bridge.V
  mut slot_params : @bridge.V
  mut slot_local : @bridge.V
  mut slot_catalog : @bridge.V
  mut slot_reduced : @bridge.V
  mut slot_stage : @bridge.V
  mut slot_camera : @bridge.V
  mut slot_desk_layer : @bridge.V
  mut slot_actor_layer : @bridge.V
  mut slot_speech_layer : @bridge.V
  mut slot_picker : @bridge.V
  mut slot_seek : @bridge.V
  mut slot_desks : @bridge.V
  mut slot_room : @bridge.V
  mut slot_timer : @bridge.V
  mut slot_poll : @bridge.V
  mut slot_playing : @bridge.V
  mut slot_actors_on_floor : @bridge.V
  mut slot_table_ids : @bridge.V
  mut slot_bubbles : @bridge.V
  mut slot_camera_frame : @bridge.V
  mut slot_viewport : @bridge.V
  mut slot_pose : @bridge.V
  mut slot_node : @bridge.V
  mut slot_control : @bridge.V
  mut slot_notice : @bridge.V
  mut slot_read : @bridge.V
  mut slot_current : @bridge.V
  mut slot_name : @bridge.V
  mut slot_index : @bridge.V
  mut slot_filter : @bridge.V
  mut slot_apply_filter : @bridge.V
  mut slot_change_address : @bridge.V
  mut slot_live_desks : @bridge.V
  mut slot_chair : @bridge.V
  mut slot_lobby : @bridge.V
  mut slot_tween : @bridge.V
  mut slot_walk : @bridge.V
  mut slot_resident_for : @bridge.V
  mut slot_draw_scene : @bridge.V
  mut slot_movement : @bridge.V
  mut slot_draw_speech : @bridge.V
  mut slot_measure_speech : @bridge.V
  mut slot_place_bubbles : @bridge.V
  mut slot_camera_target : @bridge.V
  mut slot_animate_scene : @bridge.V
  mut slot_render : @bridge.V
  mut slot_set_playing : @bridge.V
  mut slot_schedule : @bridge.V
  mut slot_step : @bridge.V
  mut slot_toggle_play : @bridge.V
  mut slot_options : @bridge.V
  mut slot_draw_options : @bridge.V
  mut slot_draw_sources : @bridge.V
  mut slot_sync : @bridge.V
  mut slot_assign_metadata : @bridge.V
  mut slot_refresh : @bridge.V
  mut slot_open_session : @bridge.V
  mut slot_open_hall : @bridge.V
}
