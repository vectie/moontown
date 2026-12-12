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
extern "js" fn canvas_frame_test_install_harness(with_canvas : Bool) -> Unit =
  #| withCanvas => {
  #|   const names = [
  #|     "document",
  #|     "HTMLCanvasElement",
  #|     "CanvasRenderingContext2D",
  #|     "requestAnimationFrame",
  #|     "cancelAnimationFrame",
  #|     "addEventListener",
  #|     "removeEventListener",
  #|     "matchMedia",
  #|     "__townReducedMotion",
  #|     "__moontownGoldenValleyCamera",
  #|     "__moontownGoldenValleyCameraArtVersion",
  #|     "__moontownGoldenValleyCanvasSchedule",
  #|     "__moontownGoldenValleyCanvasLifecycle",
  #|     "__moontownGoldenValleyRender",
  #|     "__moontownStopGoldenValleyCanvas",
  #|     "__moontownGoldenValleyKeys",
  #|     "__moontownGoldenValleyAnimation",
  #|     "__moontownPlayerWalkKeys",
  #|     "__wenyuReferenceIntersections",
  #|     "__wenyuReferenceIntersectionsValidated",
  #|     "__wenyuReferenceIntersectionPreviewGraphValidated",
  #|   ];
  #|   const descriptors = new Map(
  #|     names.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)]),
  #|   );
  #|   delete globalThis.__townReducedMotion;
  #|   const callbacks = new Map();
  #|   const globalListeners = new Map();
  #|   const bucket = (table, name) => {
  #|     if (!table.has(name)) table.set(name, new Set());
  #|     return table.get(name);
  #|   };
  #|   const gradient = { addColorStop() {} };
  #|   class TestContext {
  #|     createLinearGradient() { return gradient; }
  #|     createRadialGradient() { return gradient; }
  #|     measureText() { return { width: 24 }; }
  #|   }
  #|   const context = new Proxy(new TestContext(), {
  #|     get(target, key) {
  #|       if (key in target) return target[key];
  #|       return () => {};
  #|     },
  #|     set(target, key, value) { target[key] = value; return true; },
  #|   });
  #|   class TestCanvas {
  #|     constructor() {
  #|       this.clientWidth = 96;
  #|       this.clientHeight = 64;
  #|       this.width = 96;
  #|       this.height = 64;
  #|       this.dataset = {};
  #|       this.isConnected = true;
  #|       this.contextAvailable = true;
  #|       this.listeners = new Map();
  #|     }
  #|     getContext(kind) {
  #|       return kind === "2d" && this.contextAvailable ? context : null;
  #|     }
  #|     getBoundingClientRect() {
  #|       return { left: 0, top: 0, width: 96, height: 64 };
  #|     }
  #|     addEventListener(name, callback) {
  #|       bucket(this.listeners, name).add(callback);
  #|     }
  #|     removeEventListener(name, callback) {
  #|       bucket(this.listeners, name).delete(callback);
  #|     }
  #|     dispatchEvent() {}
  #|   }
  #|   const motion = {
  #|     matches: false,
  #|     listeners: new Set(),
  #|     addEventListener(name, callback) {
  #|       if (name === "change") this.listeners.add(callback);
  #|     },
  #|     removeEventListener(name, callback) {
  #|       if (name === "change") this.listeners.delete(callback);
  #|     },
  #|   };
  #|   const harness = {
  #|     descriptors,
  #|     callbacks,
  #|     globalListeners,
  #|     motion,
  #|     TestCanvas,
  #|     nextRaf: 0,
  #|     canvas: null,
  #|     lastCanvas: null,
  #|   };
  #|   if (withCanvas) {
  #|     harness.canvas = new TestCanvas();
  #|     harness.lastCanvas = harness.canvas;
  #|   }
  #|   Object.defineProperty(globalThis, "HTMLCanvasElement", {
  #|     configurable: true,
  #|     writable: true,
  #|     value: TestCanvas,
  #|   });
  #|   Object.defineProperty(globalThis, "CanvasRenderingContext2D", {
  #|     configurable: true,
  #|     writable: true,
  #|     value: TestContext,
  #|   });
  #|   Object.defineProperty(globalThis, "document", {
  #|     configurable: true,
  #|     writable: true,
  #|     value: {
  #|       hidden: false,
  #|       getElementById(id) {
  #|         return id === "energy-valley-canvas" ? harness.canvas : null;
  #|       },
  #|       querySelector() { return null; },
  #|       addEventListener() {},
  #|     },
  #|   });
  #|   Object.defineProperty(globalThis, "requestAnimationFrame", {
  #|     configurable: true,
  #|     writable: true,
  #|     value(callback) {
  #|       const id = ++harness.nextRaf;
  #|       callbacks.set(id, callback);
  #|       return id;
  #|     },
  #|   });
  #|   Object.defineProperty(globalThis, "cancelAnimationFrame", {
  #|     configurable: true,
  #|     writable: true,
  #|     value(id) { callbacks.delete(id); },
  #|   });
  #|   Object.defineProperty(globalThis, "addEventListener", {
  #|     configurable: true,
  #|     writable: true,
  #|     value(name, callback) { bucket(globalListeners, name).add(callback); },
  #|   });
  #|   Object.defineProperty(globalThis, "removeEventListener", {
  #|     configurable: true,
  #|     writable: true,
  #|     value(name, callback) { bucket(globalListeners, name).delete(callback); },
  #|   });
  #|   Object.defineProperty(globalThis, "matchMedia", {
  #|     configurable: true,
  #|     writable: true,
  #|     value() { return motion; },
  #|   });
  #|   Object.defineProperty(globalThis, "__moontownGoldenValleyCamera", {
  #|     configurable: true,
  #|     writable: true,
  #|     value: { x: 1792, y: 3200, z: 0.5 },
  #|   });
  #|   Object.defineProperty(
  #|     globalThis,
  #|     "__moontownGoldenValleyCameraArtVersion",
  #|     { configurable: true, writable: true, value: 3 },
  #|   );
  #|   delete globalThis.__moontownGoldenValleyCanvasSchedule;
  #|   delete globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|   delete globalThis.__moontownGoldenValleyRender;
  #|   delete globalThis.__moontownStopGoldenValleyCanvas;
  #|   delete globalThis.__moontownGoldenValleyKeys;
  #|   delete globalThis.__moontownGoldenValleyAnimation;
  #|   delete globalThis.__moontownPlayerWalkKeys;
  #|   globalThis.__moontownCanvasFrameTimingTest = harness;
  #| }

///|
extern "js" fn canvas_frame_test_flush_next_animation_frame() -> Bool =
  #| () => {
  #|   const callbacks = globalThis.__moontownCanvasFrameTimingTest?.callbacks;
  #|   const next = callbacks?.entries().next().value;
  #|   if (!next) return false;
  #|   callbacks.delete(next[0]);
  #|   next[1](0);
  #|   return true;
  #| }

///|
extern "js" fn canvas_frame_test_pending_animation_frames() -> Int32 =
  #| () => globalThis.__moontownCanvasFrameTimingTest?.callbacks.size ?? 0

///|
extern "js" fn canvas_frame_test_set_canvas_present(present : Bool) -> Unit =
  #| present => {
  #|   const harness = globalThis.__moontownCanvasFrameTimingTest;
  #|   if (!harness) return;
  #|   if (!present) {
  #|     if (harness.canvas) {
  #|       harness.canvas.isConnected = false;
  #|       harness.lastCanvas = harness.canvas;
  #|       harness.canvas = null;
  #|     }
  #|     return;
  #|   }
  #|   if (!harness.canvas) {
  #|     harness.canvas = new harness.TestCanvas();
  #|     harness.lastCanvas = harness.canvas;
  #|   }
  #| }

///|
extern "js" fn canvas_frame_test_set_context_available(
  available : Bool,
) -> Unit =
  #| available => {
  #|   const canvas = globalThis.__moontownCanvasFrameTimingTest?.canvas;
  #|   if (canvas) canvas.contextAvailable = available;
  #| }

///|
extern "js" fn canvas_frame_test_retains_render_closure() -> Bool =
  #| () => {
  #|   const lifecycle = globalThis.__moontownGoldenValleyCanvasLifecycle;
  #|   const schedule = globalThis.__moontownGoldenValleyCanvasSchedule;
  #|   return typeof globalThis.__moontownGoldenValleyRender === "function" ||
  #|     typeof lifecycle?.render === "function" ||
  #|     typeof schedule?.pending === "function";
  #| }

///|
extern "js" fn canvas_frame_test_has_canvas_lifecycle() -> Bool =
  #| () => Boolean(globalThis.__moontownGoldenValleyCanvasLifecycle)

///|
extern "js" fn canvas_frame_test_install_intersection_preview() -> Unit =
  #| () => {
  #|   globalThis.__wenyuReferenceIntersectionsValidated = false;
  #|   globalThis.__wenyuReferenceIntersectionPreviewGraphValidated = true;
  #|   globalThis.__wenyuReferenceIntersections = {
  #|     schema: "moontown.wenyu_reference_intersections.v2",
  #|     runtimeEligible: false,
  #|     previewGraph: {
  #|       method: "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
  #|       metrics: {
  #|         nodes: 145,
  #|         routingNodes: 38,
  #|         totalGraphNodes: 183,
  #|         edges: 216,
  #|         components: 1,
  #|         cycleRank: 34,
  #|         terminalsOmitted: 160,
  #|         unrepresentedVerifiedArms: 193,
  #|         bridges: 5,
  #|         bridgeEvidenceVertices: 66,
  #|         bridgeSpanVertices: 68,
  #|         sourceSegments: 14141,
  #|         enclosedBlocks: 34,
  #|         waterConflicts: 0,
  #|       },
  #|       routingNodes: Array.from({ length: 38 }, (_, index) => ({ index })),
  #|       edges: Array.from({ length: 216 }, (_, index) => ({
  #|         pathMillis: [[0, index], [100, index]],
  #|         confidence: "high",
  #|         bridgeSpans: [],
  #|       })),
  #|     },
  #|   };
  #| }

///|
extern "js" fn canvas_frame_test_input_is_camera_only() -> Bool =
  #| () => globalThis.__moontownGoldenValleyCanvasLifecycle?.cameraOnly === true

///|
extern "js" fn canvas_frame_test_player_walk_keys_installed() -> Bool =
  #| () => globalThis.__moontownPlayerWalkKeys === true

///|
extern "js" fn canvas_frame_test_released_backing_pixels() -> Int32 =
  #| () => {
  #|   const canvas = globalThis.__moontownCanvasFrameTimingTest?.lastCanvas;
  #|   return (canvas?.width ?? 0) * (canvas?.height ?? 0);
  #| }

///|
extern "js" fn canvas_frame_test_owned_canvas_listener_count() -> Int32 =
  #| () => {
  #|   const canvas = globalThis.__moontownCanvasFrameTimingTest?.lastCanvas;
  #|   if (!canvas) return 0;
  #|   let count = 0;
  #|   for (const listeners of canvas.listeners.values()) count += listeners.size;
  #|   return count;
  #| }

///|
extern "js" fn canvas_frame_test_motion_listener_count() -> Int32 =
  #| () => globalThis.__moontownCanvasFrameTimingTest?.motion.listeners.size ?? 0

///|
extern "js" fn canvas_frame_test_remove_harness() -> Unit =
  #| () => {
  #|   const harness = globalThis.__moontownCanvasFrameTimingTest;
  #|   if (!harness) return;
  #|   globalThis.__moontownStopGoldenValleyCanvas?.(true);
  #|   for (const [name, descriptor] of harness.descriptors) {
  #|     if (descriptor) {
  #|       Object.defineProperty(globalThis, name, descriptor);
  #|     } else {
  #|       delete globalThis[name];
  #|     }
  #|   }
  #|   delete globalThis.__moontownCanvasFrameTimingTest;
  #| }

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
