///|
/// src/ui/rabbita-town/scripts/test-wlxk-local-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.method_if(
            @bridge.get(@bridge.global("window"), "__fcv"),
            "probe",
            [],
          ),
          "kids",
        ),
        @bridge.value(0),
        ">",
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    let mut v_point_sets : @bridge.V = @bridge.value(0)
    @bridge.call(@bridge.get(@bridge.global("__fcv"), "scene"), "traverse", [
      @bridge.value((v_o : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_o, "isPoints")) {
          ({
            let prior = v_point_sets
            ({
              v_point_sets = @bridge.add(v_point_sets, @bridge.value(1))
              v_point_sets
            })
            |> ignore
            prior
          })
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#app canvas")],
    )
    return @bridge.object([
      ("pointSets", v_point_sets),
      (
        "cars",
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "cars"), "length"),
      ),
      (
        "menu",
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "player"), "state"),
      ),
      (
        "gl",
        @bridge.call(
          @bridge.call(v_canvas, "getContext", [@bridge.value("webgl2")]),
          "getError",
          [],
        ),
      ),
    ])
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "player"), "state"),
        @bridge.value("heli"),
      ),
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "player"), "state"),
        @bridge.value("walk"),
      ),
    )
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("__fcv"), "probe", [])
  })
  let v_probe5 : @bridge.V = @bridge.value((v_pos : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.call(@bridge.global("Math"), "hypot", [
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.call(@bridge.global("__fcv"), "probe", []),
                "x",
              ),
            ) -
            @bridge.number(@bridge.get(v_pos, "x")),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.call(@bridge.global("__fcv"), "probe", []),
                "z",
              ),
            ) -
            @bridge.number(@bridge.get(v_pos, "z")),
          ),
        ]),
        @bridge.value(0.1),
        ">",
      ),
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let v_slider : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "getElementById",
        [@bridge.value("daySlider")],
      )
      @bridge.put(v_slider, "value", @bridge.value("720")) |> ignore
      @bridge.checked_call(v_slider, "dispatchEvent", [
        @bridge.checked_construct(@bridge.global("Event"), [
          @bridge.value("input"),
        ]),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value(() => {
                @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                  v_resolve,
                ])
              }),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value("#app canvas"),
        ]),
        "getContext",
        [@bridge.value("webgl2")],
      ),
      "getError",
      [],
    )
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let group_995 : @bridge.V = @bridge.resolve(
        @bridge.invoke(
          @bridge.get(
            bindings, "load:/town/landmark-studio/vendor/moonrend-v1.js",
          ),
          [],
        ),
      )
      let v__web_g_l_renderer : @bridge.V = @bridge.get(
        group_995, "WebGLRenderer",
      )
      let v__unreal_bloom_pass : @bridge.V = @bridge.get(
        group_995, "UnrealBloomPass",
      )
      let v__vector2 : @bridge.V = @bridge.get(group_995, "Vector2")
      let v_renderer : @bridge.V = @bridge.checked_construct(
        v__web_g_l_renderer,
        [],
      )
      let v_gl : @bridge.V = @bridge.checked_call(v_renderer, "getContext", [])
      let v_pass : @bridge.V = @bridge.checked_construct(v__unreal_bloom_pass, [
        @bridge.checked_construct(v__vector2, [
          @bridge.value(64),
          @bridge.value(64),
        ]),
        @bridge.value(0.8),
        @bridge.value(0.7),
        @bridge.value(0.86),
      ])
      let v_sample : @bridge.V = @bridge.value((
        v_x : @bridge.V,
        v_y : @bridge.V,
      ) => {
        let v_bytes : @bridge.V = @bridge.construct(
          @bridge.global("Uint8Array"),
          [@bridge.value(4)],
        )
        @bridge.call(v_gl, "readPixels", [
          v_x,
          v_y,
          @bridge.value(1),
          @bridge.value(1),
          @bridge.get(v_gl, "RGBA"),
          @bridge.get(v_gl, "UNSIGNED_BYTE"),
          v_bytes,
        ])
        |> ignore
        return @bridge.get(v_bytes, @bridge.text(@bridge.value(0)))
      })
      let v_values : @bridge.V = @bridge.list([])
      for
        item_1434 in @bridge.entries(
          @bridge.list([@bridge.value(64), @bridge.value(89)]),
        ) {
        let v_width : @bridge.V = item_1434
        @bridge.checked_call(v_renderer, "setSize", [v_width, @bridge.value(64)])
        |> ignore
        @bridge.checked_call(v_gl, "clearColor", [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_gl, "clear", [
          @bridge.get(v_gl, "COLOR_BUFFER_BIT"),
        ])
        |> ignore
        @bridge.checked_call(v_gl, "enable", [@bridge.get(v_gl, "SCISSOR_TEST")])
        |> ignore
        @bridge.checked_call(v_gl, "scissor", [
          @bridge.value(26),
          @bridge.value(26),
          @bridge.value(12),
          @bridge.value(12),
        ])
        |> ignore
        @bridge.checked_call(v_gl, "clearColor", [
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_gl, "clear", [
          @bridge.get(v_gl, "COLOR_BUFFER_BIT"),
        ])
        |> ignore
        @bridge.checked_call(v_gl, "disable", [
          @bridge.get(v_gl, "SCISSOR_TEST"),
        ])
        |> ignore
        @bridge.checked_call(v_pass, "render", [v_renderer]) |> ignore
        @bridge.checked_call(v_values, "push", [
          @bridge.list([
            @bridge.checked_invoke(v_sample, [
              @bridge.value(1),
              @bridge.value(1),
            ]),
            @bridge.checked_invoke(v_sample, [
              @bridge.value(24),
              @bridge.value(32),
            ]),
            @bridge.checked_invoke(v_sample, [
              @bridge.value(32),
              @bridge.value(32),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.checked_call(v_pass, "dispose", []) |> ignore
      let v_result : @bridge.V = @bridge.object([
        ("values", v_values),
        ("resources", @bridge.get(@bridge.get(v_renderer, "resources"), "size")),
        ("error", @bridge.checked_call(v_gl, "getError", [])),
      ])
      @bridge.checked_call(v_renderer, "dispose", []) |> ignore
      return v_result
    })
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
  ])
}
