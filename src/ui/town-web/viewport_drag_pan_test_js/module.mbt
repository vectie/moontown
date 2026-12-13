///|
/// src/ui/rabbita-town/viewport_drag_pan.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_create_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_harness.val = @bridge.value(() => {
    let v_observers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v__mutation_observer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_rafs : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_timers : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    v_observers.val = @bridge.list([])
    let mut v_next_id : @bridge.V = @bridge.value(1)
    let v_listener_key : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_options : @bridge.V,
    ) => {
      @bridge.value(
        "" +
        @bridge.text(v_name) +
        ":" +
        @bridge.text(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_options, @bridge.value(true))),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_options, "capture"),
                  @bridge.value(true),
                ),
              )
            },
          ),
        ) +
        "",
      )
    })
    let v_frame : @bridge.V = @bridge.object([
      ("clientWidth", @bridge.value(800)),
      ("clientHeight", @bridge.value(600)),
      ("scrollWidth", @bridge.value(1280)),
      ("scrollHeight", @bridge.value(720)),
      ("scrollLeft", @bridge.value(0)),
      ("scrollTop", @bridge.value(0)),
      ("dataset", @bridge.object([])),
      (
        "style",
        @bridge.object([("setProperty", @bridge.value(() => @bridge.missing))]),
      ),
      (
        "classList",
        @bridge.object([
          ("add", @bridge.value(() => @bridge.missing)),
          ("remove", @bridge.value(() => @bridge.missing)),
        ]),
      ),
      (
        "querySelector",
        @bridge.value(() => {
          return @bridge.object([
            ("offsetWidth", @bridge.value(1280)),
            ("offsetHeight", @bridge.value(720)),
          ])
        }),
      ),
      ("releasePointerCapture", @bridge.value(() => @bridge.missing)),
    ])
    let v_document_ref : @bridge.V = @bridge.object([
      ("body", @bridge.object([])),
      (
        "addEventListener",
        @bridge.value((
          v_name : @bridge.V,
          v_callback : @bridge.V,
          v_options : @bridge.V,
        ) => {
          let v_key : @bridge.V = @bridge.invoke(v_listener_key, [
            v_name, v_options,
          ])
          let v_callbacks : @bridge.V = @bridge.alternative(
            @bridge.call(v_listeners, "get", [v_key]),
            () => @bridge.construct(@bridge.global("Set"), []),
          )
          @bridge.call(v_callbacks, "add", [v_callback]) |> ignore
          @bridge.call(v_listeners, "set", [v_key, v_callbacks]) |> ignore
          @bridge.missing
        }),
      ),
      (
        "removeEventListener",
        @bridge.value((
          v_name : @bridge.V,
          v_callback : @bridge.V,
          v_options : @bridge.V,
        ) => {
          let v_key : @bridge.V = @bridge.invoke(v_listener_key, [
            v_name, v_options,
          ])
          let v_callbacks : @bridge.V = @bridge.call(v_listeners, "get", [v_key])
          @bridge.method_if(v_callbacks, "delete", [v_callback]) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_callbacks, "size"),
                  @bridge.value(0),
                ),
              ),
            ) {
            @bridge.call(v_listeners, "delete", [v_key]) |> ignore
          }
          @bridge.missing
        }),
      ),
      (
        "querySelector",
        @bridge.value((v_selector : @bridge.V) => {
          return if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_selector, @bridge.value(".viewport-frame")),
              ),
            ) {
            v_frame
          } else {
            @bridge.null_value
          }
        }),
      ),
    ])
    v__mutation_observer.val = @bridge.factory(arguments => {
      let instance_1373 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_1373,
        "observe",
        @bridge.value(() => @bridge.missing),
      )
      |> ignore
      @bridge.put(
        instance_1373,
        "disconnect",
        @bridge.value(() => {
          @bridge.put(instance_1373, "disconnected", @bridge.value(true))
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value((v_callback : @bridge.V) => {
          @bridge.put(instance_1373, "callback", v_callback) |> ignore
          @bridge.put(instance_1373, "disconnected", @bridge.value(false))
          |> ignore
          @bridge.call(v_observers.val, "push", [instance_1373]) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_1373
    })
    let v_window_ref : @bridge.V = @bridge.object([
      (
        "location",
        @bridge.object([
          ("href", @bridge.value("http://local/index.html")),
          ("reload", @bridge.value(() => @bridge.missing)),
        ]),
      ),
      ("MutationObserver", v__mutation_observer.val),
      (
        "requestAnimationFrame",
        @bridge.value((v_callback : @bridge.V) => {
          let v_id : @bridge.V = {
            let prior = v_next_id
            ({
              v_next_id = @bridge.add(v_next_id, @bridge.value(1))
              v_next_id
            })
            |> ignore
            prior
          }
          @bridge.call(v_rafs, "set", [v_id, v_callback]) |> ignore
          return v_id
        }),
      ),
      (
        "cancelAnimationFrame",
        @bridge.value((v_id : @bridge.V) => {
          @bridge.call(v_rafs, "delete", [v_id]) |> ignore
          @bridge.missing
        }),
      ),
      (
        "setTimeout",
        @bridge.value((v_callback : @bridge.V) => {
          let v_id : @bridge.V = {
            let prior = v_next_id
            ({
              v_next_id = @bridge.add(v_next_id, @bridge.value(1))
              v_next_id
            })
            |> ignore
            prior
          }
          @bridge.call(v_timers, "set", [v_id, v_callback]) |> ignore
          return v_id
        }),
      ),
      (
        "clearTimeout",
        @bridge.value((v_id : @bridge.V) => {
          @bridge.call(v_timers, "delete", [v_id]) |> ignore
          @bridge.missing
        }),
      ),
    ])
    return @bridge.object([
      ("documentRef", v_document_ref),
      ("windowRef", v_window_ref),
      ("observers", v_observers.val),
      (
        "listenerCount",
        @bridge.value(() => {
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_listeners, "values", []),
                ]),
              ]),
            ),
            "reduce",
            [
              @bridge.value((v_total : @bridge.V, v_callbacks : @bridge.V) => {
                @bridge.add(v_total, @bridge.get(v_callbacks, "size"))
              }),
              @bridge.value(0),
            ],
          )
        }),
      ),
      ("rafCount", @bridge.value(() => @bridge.get(v_rafs, "size"))),
      ("timerCount", @bridge.value(() => @bridge.get(v_timers, "size"))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "viewport drag-pan install is idempotent and teardown releases resources",
    ),
    @bridge.value(() => {
      let v_harness : @bridge.V = @bridge.invoke(v_create_harness.val, [])
      let v_first : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "installViewportDragPan"),
        [
          @bridge.get(v_harness, "documentRef"),
          @bridge.get(v_harness, "windowRef"),
        ],
      )
      let v_second : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "installViewportDragPan"),
        [
          @bridge.get(v_harness, "documentRef"),
          @bridge.get(v_harness, "windowRef"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [v_second, v_first])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "listenerCount", []),
        @bridge.value(7),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_harness, "observers"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "rafCount", []),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "teardownViewportDragPan"), [
        @bridge.get(v_harness, "windowRef"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_first, "isInstalled", []),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "listenerCount", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "rafCount", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "timerCount", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_harness, "observers"),
            @bridge.text(@bridge.value(0)),
          ),
          "disconnected",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_harness, "windowRef"),
          "__moontownViewportDragPanController",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("operations route tears down an already-installed controller"),
    @bridge.value(() => {
      let v_harness : @bridge.V = @bridge.invoke(v_create_harness.val, [])
      let v_controller : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "installViewportDragPan"),
        [
          @bridge.get(v_harness, "documentRef"),
          @bridge.get(v_harness, "windowRef"),
        ],
      )
      @bridge.put(
        @bridge.get(@bridge.get(v_harness, "windowRef"), "location"),
        "href",
        @bridge.value("http://local/index.html?surface=operations"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "installViewportDragPan"), [
          @bridge.get(v_harness, "documentRef"),
          @bridge.get(v_harness, "windowRef"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_controller, "isInstalled", []),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "listenerCount", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_harness, "rafCount", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
