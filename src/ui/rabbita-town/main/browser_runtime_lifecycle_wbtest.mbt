///|
fn install_simulation_tick_lifecycle_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("setTimeout"),
          @bridge.value("clearTimeout"),
          @bridge.value("__moontownSimulationTickLifecycle"),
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
        let v_harness : @bridge.V = @bridge.object([
          ("descriptors", v_descriptors),
          ("active", @bridge.construct(@bridge.global("Map"), [])),
          ("cancelled", @bridge.list([])),
          ("nextId", @bridge.value(1)),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycleHarness",
          v_harness,
        )
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("setTimeout"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_callback : @bridge.V) => {
                let v_id : @bridge.V = {
                  let prior = @bridge.get(v_harness, "nextId")
                  @bridge.put(
                    v_harness,
                    "nextId",
                    @bridge.add(
                      @bridge.get(v_harness, "nextId"),
                      @bridge.value(1),
                    ),
                  )
                  |> ignore
                  prior
                }
                @bridge.call(@bridge.get(v_harness, "active"), "set", [
                  v_id, v_callback,
                ])
                |> ignore
                return v_id
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("clearTimeout"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              @bridge.value((v_id : @bridge.V) => {
                let v_callback : @bridge.V = @bridge.call(
                  @bridge.get(v_harness, "active"),
                  "get",
                  [v_id],
                )
                if @bridge.truth(v_callback) {
                  @bridge.call(@bridge.get(v_harness, "cancelled"), "push", [
                    v_callback,
                  ])
                  |> ignore
                }
                @bridge.call(@bridge.get(v_harness, "active"), "delete", [v_id])
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycle",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn simulation_tick_harness_active_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownSimulationTickLifecycleHarness",
            ),
            "active",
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
fn simulation_tick_harness_cancelled_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownSimulationTickLifecycleHarness",
            ),
            "cancelled",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn simulation_tick_harness_fire_active() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycleHarness",
        )
        v_next.val = @bridge.get(
          @bridge.method_if(
            @bridge.method_if(@bridge.get(v_harness, "active"), "entries", []),
            "next",
            [],
          ),
          "value",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_next.val))) {
          return @bridge.missing
        }
        @bridge.call(@bridge.get(v_harness, "active"), "delete", [
          @bridge.get(v_next.val, @bridge.text(@bridge.value(0))),
        ])
        |> ignore
        @bridge.call(v_next.val, @bridge.text(@bridge.value(1)), []) |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn simulation_tick_harness_fire_cancelled() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycleHarness",
        )
        @bridge.invoke_if(
          @bridge.method_if(@bridge.get(v_harness, "cancelled"), "shift", []),
          [],
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn restore_simulation_tick_lifecycle_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycleHarness",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for item_105 in @bridge.entries(@bridge.get(v_harness, "descriptors")) {
          let group_116 : @bridge.V = item_105
          let v_name : @bridge.V = @bridge.get(group_116, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_116, "1")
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
          "__moontownSimulationTickLifecycleHarness",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "simulation tick lifecycle coalesces and invalidates cancelled callbacks" {
  install_simulation_tick_lifecycle_harness()
  let delivered : Array[String] = []
  browser_schedule_simulation_tick(fn() { delivered.push("first") })
  browser_schedule_simulation_tick(fn() { delivered.push("latest") })
  assert_eq(simulation_tick_harness_active_count(), 1)
  simulation_tick_harness_fire_active()
  assert_eq(delivered, ["latest"])
  assert_eq(simulation_tick_harness_active_count(), 0)

  browser_schedule_simulation_tick(fn() { delivered.push("stale") })
  browser_cancel_simulation_tick()
  assert_eq(simulation_tick_harness_active_count(), 0)
  assert_eq(simulation_tick_harness_cancelled_count(), 1)
  browser_schedule_simulation_tick(fn() { delivered.push("resumed") })
  simulation_tick_harness_fire_cancelled()
  assert_eq(delivered, ["latest"])
  assert_eq(simulation_tick_harness_active_count(), 1)
  simulation_tick_harness_fire_active()
  assert_eq(delivered, ["latest", "resumed"])
  assert_eq(simulation_tick_harness_active_count(), 0)
  restore_simulation_tick_lifecycle_harness()
}

///|
fn lifecycle_test_dispatch() -> Dispatch[Msg] {
  Emit(fn(_message) { @rabbita.none })
}

///|
test "a queued Tick cannot advance a paused model" {
  let model = { ..init_model(), paused: true, tick: 41, }
  let (_, next) = tick_update(lifecycle_test_dispatch(), model)
  assert_eq(next.tick, 41)
  assert_true(next.paused)
}

///|
fn install_map_lab_canvas_lifecycle_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("requestAnimationFrame"),
          @bridge.value("cancelAnimationFrame"),
          @bridge.value("document"),
          @bridge.value("__moontownMapLabCanvasLifecycle"),
          @bridge.value("__moontownMapLabRender"),
          @bridge.value("__moontownMapLabObserver"),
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
        let v_canvas : @bridge.V = @bridge.object([
          ("width", @bridge.value(2048)),
          ("height", @bridge.value(1024)),
          ("clientWidth", @bridge.value(1024)),
          ("clientHeight", @bridge.value(512)),
        ])
        let v_harness : @bridge.V = @bridge.object([
          ("descriptors", v_descriptors),
          ("canvas", v_canvas),
          ("active", @bridge.construct(@bridge.global("Map"), [])),
          ("nextId", @bridge.value(1)),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycleHarness",
          v_harness,
        )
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
                let v_id : @bridge.V = {
                  let prior = @bridge.get(v_harness, "nextId")
                  @bridge.put(
                    v_harness,
                    "nextId",
                    @bridge.add(
                      @bridge.get(v_harness, "nextId"),
                      @bridge.value(1),
                    ),
                  )
                  |> ignore
                  prior
                }
                @bridge.call(@bridge.get(v_harness, "active"), "set", [
                  v_id, v_callback,
                ])
                |> ignore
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
                @bridge.call(@bridge.get(v_harness, "active"), "delete", [v_id])
              }),
            ),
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
                (
                  "getElementById",
                  @bridge.value((v_id : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_id, @bridge.value("map-lab-canvas")),
                        ),
                      ) {
                      v_canvas
                    } else {
                      @bridge.null_value
                    }
                  }),
                ),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycle",
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__moontownMapLabRender")
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__moontownMapLabObserver")
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn map_lab_canvas_harness_active_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownMapLabCanvasLifecycleHarness",
            ),
            "active",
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
fn map_lab_canvas_harness_fire_active() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycleHarness",
        )
        v_next.val = @bridge.get(
          @bridge.method_if(
            @bridge.method_if(@bridge.get(v_harness, "active"), "entries", []),
            "next",
            [],
          ),
          "value",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_next.val))) {
          return @bridge.missing
        }
        @bridge.call(@bridge.get(v_harness, "active"), "delete", [
          @bridge.get(v_next.val, @bridge.text(@bridge.value(0))),
        ])
        |> ignore
        @bridge.call(v_next.val, @bridge.text(@bridge.value(1)), [
          @bridge.value(16),
        ])
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn map_lab_canvas_harness_retains_callback() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.value(
            @bridge.kind(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownMapLabRender",
              ),
            ),
          ),
          @bridge.value("function"),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn map_lab_canvas_harness_has_lifecycle() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycle",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn map_lab_canvas_harness_backing_pixels() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
      v_canvas.val = @bridge.get(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycleHarness",
        ),
        "canvas",
      )
      return @bridge.value(
        @bridge.number(
          @bridge.or_else(@bridge.get(v_canvas.val, "width"), () => {
            @bridge.value(0)
          }),
        ) *
        @bridge.number(
          @bridge.or_else(@bridge.get(v_canvas.val, "height"), () => {
            @bridge.value(0)
          }),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn restore_map_lab_canvas_lifecycle_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMapLabCanvasLifecycleHarness",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for item_103 in @bridge.entries(@bridge.get(v_harness, "descriptors")) {
          let group_114 : @bridge.V = item_103
          let v_name : @bridge.V = @bridge.get(group_114, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_114, "1")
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
          "__moontownMapLabCanvasLifecycleHarness",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "Map Lab coalesces paint and releases RAF callbacks and backing pixels" {
  install_map_lab_canvas_lifecycle_harness()
  let paints : Array[String] = []
  schedule_map_lab_canvas(fn() { paints.push("old") })
  schedule_map_lab_canvas(fn() { paints.push("latest") })
  assert_eq(map_lab_canvas_harness_active_count(), 1)
  map_lab_canvas_harness_fire_active()
  assert_eq(paints, ["latest"])

  install_map_lab_canvas_renderer(fn() { paints.push("observer") })
  schedule_map_lab_canvas(fn() { paints.push("pending") })
  assert_eq(map_lab_canvas_harness_active_count(), 2)
  assert_true(map_lab_canvas_harness_retains_callback())
  assert_true(map_lab_canvas_harness_has_lifecycle())
  assert_true(map_lab_canvas_harness_backing_pixels() > 0)
  stop_map_lab_canvas_renderer()
  assert_eq(map_lab_canvas_harness_active_count(), 0)
  assert_false(map_lab_canvas_harness_retains_callback())
  assert_false(map_lab_canvas_harness_has_lifecycle())
  assert_eq(map_lab_canvas_harness_backing_pixels(), 0)
  assert_eq(paints, ["latest"])
  restore_map_lab_canvas_lifecycle_harness()
}
