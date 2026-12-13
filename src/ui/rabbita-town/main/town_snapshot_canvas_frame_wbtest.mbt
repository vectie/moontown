///|
test "accepted Canvas frame keeps building identity until a new frame is accepted" {
  let rendered = ecosystem_contract_town_snapshot(init_model(), 20260727)
  let projected = town_snapshot_canvas_buildings(rendered)
  assert_true(!projected.is_empty())
  let visible = town_snapshot_canvas_building_at_tile(
    rendered,
    projected[0].x,
    projected[0].y,
  ).unwrap()
  golden_valley_accept_canvas_frame(rendered)
  let accepted = golden_valley_canvas_frame_building_at_tile(
    visible.x,
    visible.y,
  ).unwrap()
  assert_eq(accepted.place_id, visible.place_id)
  golden_focus_building_camera(
    visible.x.to_double() + 0.5,
    visible.y.to_double() + 0.5,
  )
  let viewport_width = golden_valley_canvas_width("energy-valley-canvas")
  let viewport_height = golden_valley_canvas_height("energy-valley-canvas")
  let pointer_x = golden_screen_x(
      visible.x.to_double() + 0.5,
      visible.y.to_double() + 0.5,
      viewport_width,
    )
    .floor()
    .to_int()
  let pointer_y = golden_screen_y(
      visible.x.to_double() + 0.5,
      visible.y.to_double() + 0.5,
      viewport_height,
    )
    .floor()
    .to_int()
  let selected = energy_valley_canvas_click_model(
    init_model(),
    pointer_x,
    pointer_y,
  )
  let selected_place_id = match selected.energy_selected_building {
    Some(building) =>
      town_snapshot_place_for_visual_building(rendered, building).map(place => {
        place.id
      })
    None => None
  }
  assert_eq(selected_place_id, Some(visible.place_id))

  // A newer semantic value may already exist in application code, but it is
  // not pointer truth until Canvas accepts it as the displayed frame.
  let newer = {
    ..rendered,
    tick: rendered.tick + 1,
    world: { ..rendered.world, places: [], },
  }
  assert_true(
    town_snapshot_canvas_building_at_tile(newer, visible.x, visible.y) is None,
  )
  assert_eq(
    golden_valley_canvas_frame_building_at_tile(visible.x, visible.y).map(building => {
      building.place_id
    }),
    Some(visible.place_id),
  )

  golden_valley_accept_canvas_frame(newer)
  assert_true(
    golden_valley_canvas_frame_building_at_tile(visible.x, visible.y) is None,
  )
  // The Model still describes the original town. Inspect must nevertheless
  // observe the accepted empty frame, because that is what the pointer sees.
  assert_true(
    energy_valley_canvas_click_model(init_model(), pointer_x, pointer_y).energy_selected_building
    is None,
  )
  // Leave the cache useful for any later white-box probe in this process.
  golden_valley_accept_canvas_frame(rendered)
}

///|
test "accepted Canvas frame keeps actor records from the displayed snapshot" {
  let live_model = runtime_map_routing_live_model()
  let live = ecosystem_contract_town_snapshot(live_model, 20260727)
  let runtime_id = ecosystem_contract_scoped_id(
    "runtime-agent", "routing-agent",
  )
  assert_true(
    town_snapshot_canvas_actor_records(live, 0.0, true, None).any(record => {
      record.actor_id == runtime_id
    }),
  )
  let runtime_record = town_snapshot_canvas_actor_records(live, 0.0, true, None).filter(record => {
        record.actor_id == runtime_id
      },
    )[0]
  golden_focus_building_camera(runtime_record.agent.x, runtime_record.agent.y)
  let viewport_width = golden_valley_canvas_width("energy-valley-canvas")
  let viewport_height = golden_valley_canvas_height("energy-valley-canvas")
  let live_positions = golden_valley_runtime_agent_map_positions_from_snapshot(
    live,
    None,
    viewport_width,
    viewport_height,
  )
  let runtime_position = live_positions.filter(position => {
      position.agent_id == "routing-agent"
    })[0]
  let pointer_x = runtime_position.screen_x.floor().to_int()
  let pointer_y = runtime_position.screen_y.floor().to_int()
  golden_valley_accept_canvas_frame(live)
  let stale_model = {
    ..live_model,
    energy_valley_runtime: { ..live_model.energy_valley_runtime, phase: Stale, },
  }
  // Eligibility belongs to the frame that completed drawing. A newer stale
  // application Model must not disable a still-visible live Agent.
  assert_eq(
    golden_valley_runtime_agent_at_canvas_point(
      stale_model, pointer_x, pointer_y,
    ),
    Some("routing-agent"),
  )

  let newer = {
    ..live,
    tick: live.tick + 1,
    actor_profiles: [],
    actor_presences: [],
  }
  assert_true(
    town_snapshot_canvas_actor_records(newer, 0.0, true, None).is_empty(),
  )
  assert_eq(
    golden_valley_runtime_agent_hit_test_from_snapshot(
      newer,
      None,
      viewport_width,
      viewport_height,
      pointer_x,
      pointer_y,
      golden_valley_camera_zoom(),
    ),
    None,
  )
  let accepted = golden_valley_canvas_frame().unwrap()
  assert_eq(accepted.tick, live.tick)
  assert_true(
    town_snapshot_canvas_actor_records(accepted, 0.0, true, None).any(record => {
      record.actor_id == runtime_id
    }),
  )

  golden_valley_accept_canvas_frame(newer)
  // The live Model remains unchanged. Pointer truth follows the newly
  // accepted empty frame, so a now-invisible Agent cannot be selected.
  assert_eq(
    golden_valley_runtime_agent_at_canvas_point(
      runtime_map_routing_live_model(),
      pointer_x,
      pointer_y,
    ),
    None,
  )
  assert_true(
    town_snapshot_canvas_actor_records(
      golden_valley_canvas_frame().unwrap(),
      0.0,
      true,
      None,
    ).is_empty(),
  )
  golden_valley_accept_canvas_frame(live)
}

///|
fn canvas_frame_test_install_harness(with_canvas : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_with_canvas : @bridge.V) => {
        let v_bucket : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_gradient : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__test_context : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__test_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("document"),
          @bridge.value("HTMLCanvasElement"),
          @bridge.value("CanvasRenderingContext2D"),
          @bridge.value("requestAnimationFrame"),
          @bridge.value("cancelAnimationFrame"),
          @bridge.value("addEventListener"),
          @bridge.value("removeEventListener"),
          @bridge.value("matchMedia"),
          @bridge.value("__townReducedMotion"),
          @bridge.value("__moontownGoldenValleyCamera"),
          @bridge.value("__moontownGoldenValleyCameraArtVersion"),
          @bridge.value("__moontownGoldenValleyCanvasSchedule"),
          @bridge.value("__moontownGoldenValleyCanvasLifecycle"),
          @bridge.value("__moontownGoldenValleyRender"),
          @bridge.value("__moontownStopGoldenValleyCanvas"),
          @bridge.value("__moontownGoldenValleyKeys"),
          @bridge.value("__moontownGoldenValleyAnimation"),
          @bridge.value("__moontownPlayerWalkKeys"),
          @bridge.value("__wenyuReferenceIntersections"),
          @bridge.value("__wenyuReferenceIntersectionsValidated"),
          @bridge.value("__wenyuReferenceIntersectionPreviewGraphValidated"),
        ])
        let v_descriptors : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(v_names, "map", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.list([
                  v_name,
                  @bridge.call(
                    @bridge.global("Object"),
                    "getOwnPropertyDescriptor",
                    [@bridge.global("globalThis"), v_name],
                  ),
                ])
              }),
            ]),
          ],
        )
        @bridge.remove(@bridge.global("globalThis"), "__townReducedMotion")
        |> ignore
        let v_callbacks : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_global_listeners : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [],
        )
        v_bucket.val = @bridge.value((v_table : @bridge.V, v_name : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_table, "has", [v_name])),
              ),
            ) {
            @bridge.call(v_table, "set", [
              v_name,
              @bridge.construct(@bridge.global("Set"), []),
            ])
            |> ignore
          }
          return @bridge.call(v_table, "get", [v_name])
        })
        v_gradient.val = @bridge.object([
          ("addColorStop", @bridge.value(() => @bridge.missing)),
        ])
        v__test_context.val = @bridge.factory(_ => {
          let instance_1151 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_1151,
            "createLinearGradient",
            @bridge.value(() => { return v_gradient.val }),
          )
          |> ignore
          @bridge.put(
            instance_1151,
            "createRadialGradient",
            @bridge.value(() => { return v_gradient.val }),
          )
          |> ignore
          @bridge.put(
            instance_1151,
            "measureText",
            @bridge.value(() => {
              return @bridge.object([("width", @bridge.value(24))])
            }),
          )
          |> ignore
          instance_1151
        })
        v_context.val = @bridge.construct(@bridge.global("Proxy"), [
          @bridge.construct(v__test_context.val, []),
          @bridge.object([
            (
              "get",
              @bridge.value((v_target : @bridge.V, v_key : @bridge.V) => {
                if @bridge.truth(
                    @bridge.call(@bridge.global("Reflect"), "has", [
                      v_target, v_key,
                    ]),
                  ) {
                  return @bridge.get(v_target, @bridge.text(v_key))
                }
                return @bridge.value(() => @bridge.missing)
              }),
            ),
            (
              "set",
              @bridge.value((
                v_target : @bridge.V,
                v_key : @bridge.V,
                v_value : @bridge.V,
              ) => {
                @bridge.put(v_target, @bridge.text(v_key), v_value) |> ignore
                return @bridge.value(true)
              }),
            ),
          ]),
        ])
        v__test_canvas.val = @bridge.factory(arguments => {
          let instance_1537 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_1537,
            "getContext",
            @bridge.value((v_kind : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value("2d"))),
                    () => @bridge.get(instance_1537, "contextAvailable"),
                  ),
                ) {
                v_context.val
              } else {
                @bridge.null_value
              }
            }),
          )
          |> ignore
          @bridge.put(
            instance_1537,
            "getBoundingClientRect",
            @bridge.value(() => {
              return @bridge.object([
                ("left", @bridge.value(0)),
                ("top", @bridge.value(0)),
                ("width", @bridge.value(96)),
                ("height", @bridge.value(64)),
              ])
            }),
          )
          |> ignore
          @bridge.put(
            instance_1537,
            "addEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              @bridge.call(
                @bridge.invoke(v_bucket.val, [
                  @bridge.get(instance_1537, "listeners"),
                  v_name,
                ]),
                "add",
                [v_callback],
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1537,
            "removeEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              @bridge.call(
                @bridge.invoke(v_bucket.val, [
                  @bridge.get(instance_1537, "listeners"),
                  v_name,
                ]),
                "delete",
                [v_callback],
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1537,
            "dispatchEvent",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.put(instance_1537, "clientWidth", @bridge.value(96))
              |> ignore
              @bridge.put(instance_1537, "clientHeight", @bridge.value(64))
              |> ignore
              @bridge.put(instance_1537, "width", @bridge.value(96)) |> ignore
              @bridge.put(instance_1537, "height", @bridge.value(64)) |> ignore
              @bridge.put(instance_1537, "dataset", @bridge.object([]))
              |> ignore
              @bridge.put(instance_1537, "isConnected", @bridge.value(true))
              |> ignore
              @bridge.put(
                instance_1537,
                "contextAvailable",
                @bridge.value(true),
              )
              |> ignore
              @bridge.put(
                instance_1537,
                "listeners",
                @bridge.construct(@bridge.global("Map"), []),
              )
              |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_1537
        })
        let v_motion : @bridge.V = {
          let object_2246 = @bridge.object([])
          @bridge.put(object_2246, "matches", @bridge.value(false)) |> ignore
          @bridge.put(
            object_2246,
            "listeners",
            @bridge.construct(@bridge.global("Set"), []),
          )
          |> ignore
          @bridge.put(
            object_2246,
            "addEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("change"))),
                ) {
                @bridge.call(@bridge.get(object_2246, "listeners"), "add", [
                  v_callback,
                ])
                |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_2246,
            "removeEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("change"))),
                ) {
                @bridge.call(@bridge.get(object_2246, "listeners"), "delete", [
                  v_callback,
                ])
                |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          object_2246
        }
        let v_harness : @bridge.V = @bridge.object([
          ("descriptors", v_descriptors),
          ("callbacks", v_callbacks),
          ("globalListeners", v_global_listeners),
          ("motion", v_motion),
          ("TestCanvas", v__test_canvas.val),
          ("nextRaf", @bridge.value(0)),
          ("canvas", @bridge.null_value),
          ("lastCanvas", @bridge.null_value),
        ])
        if @bridge.truth(v_with_canvas) {
          @bridge.put(
            v_harness,
            "canvas",
            @bridge.construct(v__test_canvas.val, []),
          )
          |> ignore
          @bridge.put(v_harness, "lastCanvas", @bridge.get(v_harness, "canvas"))
          |> ignore
        }
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("HTMLCanvasElement"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            ("value", v__test_canvas.val),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("CanvasRenderingContext2D"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            ("value", v__test_context.val),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("document"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.object([
                ("hidden", @bridge.value(false)),
                (
                  "getElementById",
                  @bridge.value((v_id : @bridge.V) => {
                    return if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            v_id,
                            @bridge.value("energy-valley-canvas"),
                          ),
                        ),
                      ) {
                      @bridge.get(v_harness, "canvas")
                    } else {
                      @bridge.null_value
                    }
                  }),
                ),
                (
                  "querySelector",
                  @bridge.value(() => { return @bridge.null_value }),
                ),
                ("addEventListener", @bridge.value(() => @bridge.missing)),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("requestAnimationFrame"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_callback : @bridge.V) => {
                let v_id : @bridge.V = @bridge.put(
                  v_harness,
                  "nextRaf",
                  @bridge.add(
                    @bridge.get(v_harness, "nextRaf"),
                    @bridge.value(1),
                  ),
                )
                @bridge.call(v_callbacks, "set", [v_id, v_callback]) |> ignore
                return v_id
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("cancelAnimationFrame"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_id : @bridge.V) => {
                @bridge.call(v_callbacks, "delete", [v_id]) |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("addEventListener"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_bucket.val, [v_global_listeners, v_name]),
                  "add",
                  [v_callback],
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("removeEventListener"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_bucket.val, [v_global_listeners, v_name]),
                  "delete",
                  [v_callback],
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("matchMedia"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            ("value", @bridge.value(() => { return v_motion })),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("__moontownGoldenValleyCamera"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.object([
                ("x", @bridge.value(1792)),
                ("y", @bridge.value(3200)),
                ("z", @bridge.value(0.5)),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("__moontownGoldenValleyCameraArtVersion"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            ("value", @bridge.value(3)),
          ]),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasSchedule",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownStopGoldenValleyCanvas",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyKeys",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyAnimation",
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__moontownPlayerWalkKeys")
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
          v_harness,
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(with_canvas)],
    ),
  )
}

///|
fn canvas_frame_test_flush_next_animation_frame() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_callbacks : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
      v_callbacks.val = @bridge.get(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        ),
        "callbacks",
      )
      v_next.val = @bridge.get(
        @bridge.method_if(
          @bridge.method_if(v_callbacks.val, "entries", []),
          "next",
          [],
        ),
        "value",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_next.val))) {
        return @bridge.value(false)
      }
      @bridge.call(v_callbacks.val, "delete", [
        @bridge.get(v_next.val, @bridge.text(@bridge.value(0))),
      ])
      |> ignore
      @bridge.call(v_next.val, @bridge.text(@bridge.value(1)), [
        @bridge.value(0),
      ])
      |> ignore
      return @bridge.value(true)
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_pending_animation_frames() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownCanvasFrameTimingTest",
            ),
            "callbacks",
          ),
          "size",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_set_canvas_present(present : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_present : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_present))) {
          if @bridge.truth(@bridge.get(v_harness, "canvas")) {
            @bridge.put(
              @bridge.get(v_harness, "canvas"),
              "isConnected",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              v_harness,
              "lastCanvas",
              @bridge.get(v_harness, "canvas"),
            )
            |> ignore
            @bridge.put(v_harness, "canvas", @bridge.null_value) |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_harness, "canvas"))),
          ) {
          @bridge.put(
            v_harness,
            "canvas",
            @bridge.construct(@bridge.get(v_harness, "TestCanvas"), []),
          )
          |> ignore
          @bridge.put(v_harness, "lastCanvas", @bridge.get(v_harness, "canvas"))
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(present)],
    ),
  )
}

///|
fn canvas_frame_test_set_context_available(available : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_available : @bridge.V) => {
        let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
        v_canvas.val = @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownCanvasFrameTimingTest",
          ),
          "canvas",
        )
        if @bridge.truth(v_canvas.val) {
          @bridge.put(v_canvas.val, "contextAvailable", v_available) |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(available)],
    ),
  )
}

///|
fn canvas_frame_test_retains_render_closure() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_lifecycle : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyCanvasLifecycle",
      )
      let v_schedule : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyCanvasSchedule",
      )
      return @bridge.alternative(
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.kind(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyRender",
                  ),
                ),
              ),
              @bridge.value("function"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_lifecycle, "render"))),
                @bridge.value("function"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_schedule, "pending"))),
              @bridge.value("function"),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_has_canvas_lifecycle() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_install_intersection_preview() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionsValidated",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionPreviewGraphValidated",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
          @bridge.object([
            (
              "schema",
              @bridge.value("moontown.wenyu_reference_intersections.v2"),
            ),
            ("runtimeEligible", @bridge.value(false)),
            (
              "previewGraph",
              @bridge.object([
                (
                  "method",
                  @bridge.value(
                    "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
                  ),
                ),
                (
                  "metrics",
                  @bridge.object([
                    ("nodes", @bridge.value(145)),
                    ("routingNodes", @bridge.value(38)),
                    ("totalGraphNodes", @bridge.value(183)),
                    ("edges", @bridge.value(216)),
                    ("components", @bridge.value(1)),
                    ("cycleRank", @bridge.value(34)),
                    ("terminalsOmitted", @bridge.value(160)),
                    ("unrepresentedVerifiedArms", @bridge.value(193)),
                    ("bridges", @bridge.value(5)),
                    ("bridgeEvidenceVertices", @bridge.value(66)),
                    ("bridgeSpanVertices", @bridge.value(68)),
                    ("sourceSegments", @bridge.value(14141)),
                    ("enclosedBlocks", @bridge.value(34)),
                    ("waterConflicts", @bridge.value(0)),
                  ]),
                ),
                (
                  "routingNodes",
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(38))]),
                    @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
                      @bridge.object([("index", v_index)])
                    }),
                  ]),
                ),
                (
                  "edges",
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(216))]),
                    @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
                      @bridge.object([
                        (
                          "pathMillis",
                          @bridge.list([
                            @bridge.list([@bridge.value(0), v_index]),
                            @bridge.list([@bridge.value(100), v_index]),
                          ]),
                        ),
                        ("confidence", @bridge.value("high")),
                        ("bridgeSpans", @bridge.list([])),
                      ])
                    }),
                  ]),
                ),
              ]),
            ),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn canvas_frame_test_input_is_camera_only() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCanvasLifecycle",
            ),
            "cameraOnly",
          ),
          @bridge.value(true),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_player_walk_keys_installed() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.global("globalThis"), "__moontownPlayerWalkKeys"),
          @bridge.value(true),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_released_backing_pixels() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      let v_canvas : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        ),
        "lastCanvas",
      )
      return @bridge.value(
        @bridge.number(
          @bridge.or_else(@bridge.get(v_canvas, "width"), () => @bridge.value(0)),
        ) *
        @bridge.number(
          @bridge.or_else(@bridge.get(v_canvas, "height"), () => {
            @bridge.value(0)
          }),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_owned_canvas_listener_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      let v_canvas : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        ),
        "lastCanvas",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_canvas))) {
        return @bridge.value(0)
      }
      let mut v_count : @bridge.V = @bridge.value(0)
      for
        item_125 in @bridge.entries(
          @bridge.call(@bridge.get(v_canvas, "listeners"), "values", []),
        ) {
        let v_listeners : @bridge.V = item_125
        ({
          v_count = @bridge.add(v_count, @bridge.get(v_listeners, "size"))
          v_count
        })
        |> ignore
      }
      return v_count
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_motion_listener_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownCanvasFrameTimingTest",
              ),
              "motion",
            ),
            "listeners",
          ),
          "size",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn canvas_frame_test_remove_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        @bridge.method_if(
          @bridge.global("globalThis"),
          "__moontownStopGoldenValleyCanvas",
          [@bridge.value(true)],
        )
        |> ignore
        for item_151 in @bridge.entries(@bridge.get(v_harness, "descriptors")) {
          let group_162 : @bridge.V = item_151
          let v_name : @bridge.V = @bridge.get(group_162, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_162, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownCanvasFrameTimingTest",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn canvas_frame_test_snapshot(
  tick : Int32,
) -> @energy_valley_contract.TownSnapshot {
  let world = @energy_valley_contract.compiled_town_world(
    "moontown.test.canvas-frame.v1",
    ecosystem_contract_scoped_id("blueprint", "canvas-frame-test"),
    "canvas-frame-test",
    1,
    @energy_valley_contract.world_bounds(
      @energy_valley_contract.world_point(0.0, 0.0),
      @energy_valley_contract.world_point(1.0, 1.0),
    ),
    [],
    @energy_valley_contract.road_network([], [], []),
    [],
    [],
    [],
    [],
  )
  @energy_valley_contract.town_snapshot(world, tick, [], [])
}

///|
fn canvas_frame_test_view(tick : Int32) -> TownCanvasViewState {
  {
    tick,
    weather: Sunny,
    hour: 12.0,
    metro_visible: false,
    selected_place_id: None,
    selected_actor_id: None,
    runtime_agent_interaction_enabled: false,
    intersection_preview: false,
    authoring_overlay: false,
    follow_enabled: false,
    player_sprite: 0,
    player_idle_position: None,
    player_motion: None,
  }
}

///|
test "Canvas accepts a semantic frame only after its scheduled draw succeeds" {
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  let visible = canvas_frame_test_snapshot(1)
  let pending = canvas_frame_test_snapshot(2)
  golden_valley_accept_canvas_frame(visible)

  canvas_frame_test_install_harness(false)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      pending,
      canvas_frame_test_view(pending.tick),
    ),
  )
  assert_eq(golden_valley_canvas_frame().unwrap().tick, visible.tick)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_true(golden_valley_canvas_frame() is None)
  canvas_frame_test_remove_harness()

  golden_valley_accept_canvas_frame(visible)
  canvas_frame_test_install_harness(true)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      pending,
      canvas_frame_test_view(pending.tick),
    ),
  )
  // Merely scheduling requestAnimationFrame does not change pointer truth.
  assert_eq(golden_valley_canvas_frame().unwrap().tick, visible.tick)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(golden_valley_canvas_frame().unwrap().tick, pending.tick)
  canvas_frame_test_remove_harness()
  golden_valley_accept_canvas_frame(visible)
}

///|
test "intersection road presentation accepts pointer truth and construction input" {
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  let visible = canvas_frame_test_snapshot(1)
  golden_valley_accept_canvas_frame(visible)
  canvas_frame_test_install_harness(true)
  canvas_frame_test_install_intersection_preview()
  let preview = { ..canvas_frame_test_view(2), intersection_preview: true, }
  ignore(render_golden_valley_canvas(dispatch, visible, preview))
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(golden_valley_canvas_frame().unwrap().tick, visible.tick)
  assert_false(canvas_frame_test_input_is_camera_only())
  assert_false(canvas_frame_test_player_walk_keys_installed())
  canvas_frame_test_remove_harness()
}

///|
test "Canvas without a 2D context cannot retain or animate a snapshot" {
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  let visible = canvas_frame_test_snapshot(3)
  let failed = canvas_frame_test_snapshot(4)
  golden_valley_accept_canvas_frame(visible)
  canvas_frame_test_install_harness(true)
  canvas_frame_test_set_context_available(false)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      failed,
      canvas_frame_test_view(failed.tick),
    ),
  )
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  assert_eq(golden_valley_canvas_frame().unwrap().tick, visible.tick)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(canvas_frame_test_pending_animation_frames(), 0)
  assert_true(golden_valley_canvas_frame() is None)
  assert_false(canvas_frame_test_has_canvas_lifecycle())
  assert_false(canvas_frame_test_retains_render_closure())
  assert_eq(canvas_frame_test_released_backing_pixels(), 0)
  canvas_frame_test_remove_harness()
}

///|
test "Canvas scheduling retains only the latest semantic frame before paint" {
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  let visible = canvas_frame_test_snapshot(10)
  let superseded = canvas_frame_test_snapshot(11)
  let latest = canvas_frame_test_snapshot(12)
  golden_valley_accept_canvas_frame(visible)
  canvas_frame_test_install_harness(true)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      superseded,
      canvas_frame_test_view(superseded.tick),
    ),
  )
  ignore(
    render_golden_valley_canvas(
      dispatch,
      latest,
      canvas_frame_test_view(latest.tick),
    ),
  )
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  assert_eq(golden_valley_canvas_frame().unwrap().tick, visible.tick)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(golden_valley_canvas_frame().unwrap().tick, latest.tick)
  canvas_frame_test_remove_harness()
  golden_valley_accept_canvas_frame(visible)
}

///|
test "primary Canvas self-stops on unmount and restarts once on reopen" {
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  let mounted = canvas_frame_test_snapshot(20)
  let reopened = canvas_frame_test_snapshot(21)
  canvas_frame_test_install_harness(true)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      mounted,
      canvas_frame_test_view(mounted.tick),
    ),
  )
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(golden_valley_canvas_frame().unwrap().tick, mounted.tick)
  assert_true(canvas_frame_test_has_canvas_lifecycle())
  assert_true(canvas_frame_test_retains_render_closure())
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  assert_true(canvas_frame_test_owned_canvas_listener_count() > 0)
  assert_eq(canvas_frame_test_motion_listener_count(), 1)

  canvas_frame_test_set_canvas_present(false)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(canvas_frame_test_pending_animation_frames(), 0)
  assert_false(canvas_frame_test_has_canvas_lifecycle())
  assert_false(canvas_frame_test_retains_render_closure())
  assert_eq(canvas_frame_test_released_backing_pixels(), 0)
  assert_eq(canvas_frame_test_owned_canvas_listener_count(), 0)
  assert_eq(canvas_frame_test_motion_listener_count(), 0)
  assert_true(golden_valley_canvas_frame() is None)
  stop_golden_valley_canvas()
  stop_golden_valley_canvas()
  assert_eq(canvas_frame_test_pending_animation_frames(), 0)
  assert_false(canvas_frame_test_retains_render_closure())

  canvas_frame_test_set_canvas_present(true)
  ignore(
    render_golden_valley_canvas(
      dispatch,
      reopened,
      canvas_frame_test_view(reopened.tick),
    ),
  )
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  assert_true(golden_valley_canvas_frame() is None)
  assert_true(canvas_frame_test_flush_next_animation_frame())
  assert_eq(golden_valley_canvas_frame().unwrap().tick, reopened.tick)
  assert_true(canvas_frame_test_has_canvas_lifecycle())
  assert_true(canvas_frame_test_retains_render_closure())
  assert_eq(canvas_frame_test_pending_animation_frames(), 1)
  canvas_frame_test_remove_harness()
  assert_true(golden_valley_canvas_frame() is None)
}

///|
fn canvas_frame_page_test_player() -> PlayerAvatar {
  {
    name: "同页快照测试居民",
    persona: "researcher",
    color: 0,
    sprite_index: 0,
    title: "测试居民",
  }
}

///|
test "one page render threads the exact same TownSnapshot through its surfaces" {
  let base = {
    ..init_model(),
    street_living_room: false,
    tick: 18,
    player: Some(canvas_frame_page_test_player()),
    quest_done: town_quest_chain().map(quest => quest.id),
    energy_status_open: true,
  }
  let compiled = ecosystem_contract_town_snapshot(base, 20260727)
  assert_true(!compiled.active_signals().is_empty())
  assert_true(!compiled.active_presences().is_empty())
  let bridge = ecosystem_cached_world_snapshot(base, 20260727)
  let occupied = golden_valley_buildings(20260727).filter(building => {
    match ecosystem_canvas_place_for_building(bridge, building) {
      Some(place) =>
        !compiled.presences_at(ecosystem_contract_id(place.id)).is_empty()
      None => false
    }
  })
  assert_true(!occupied.is_empty())
  let model = { ..base, energy_selected_building: Some(occupied[0]), }
  let supplied = @energy_valley_contract.town_snapshot(
    compiled.world,
    compiled.tick,
    [],
    [],
  )
  let dispatch : Dispatch[Msg] = Emit(fn(_message) { @rabbita.none })
  canvas_frame_test_install_harness(false)
  let html = render_test_dom(
    component_of_html(
      render_energy_valley_page_with_snapshot(dispatch, model, supplied),
    ),
  )
  canvas_frame_test_remove_harness()
  assert_true(
    html.contains(
      "统一语义快照 · 0 个有效信号 · 0 个在途/在场主体 · 0 条场所交换",
    ),
  )
  assert_true(
    html.contains(
      "此刻无人入内；到达与在场仅以语义快照为准。",
    ),
  )
}
