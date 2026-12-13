///|
/// src/ui/landmark-studio/web/scene-resolution.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_compact_graphics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shadow_size : Ref[@bridge.V] = Ref(@bridge.missing)
  v_resize_scene.val = @bridge.value((
    v_renderer : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_max_ratio : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(1.75)
    })
    let v_ratio : @bridge.V = if @bridge.truth(v_compact_graphics.val) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.alternative(@bridge.global("devicePixelRatio"), () => {
          @bridge.value(1)
        }),
        @bridge.call(@bridge.global("Math"), "sqrt", [
          @bridge.value(
            @bridge.number(@bridge.value(400000)) /
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_width) * @bridge.number(v_height),
                ),
              ]),
            ),
          ),
        ]),
      ])
    } else {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.alternative(@bridge.global("devicePixelRatio"), () => {
          @bridge.value(1)
        }),
        v_max_ratio,
      ])
    }
    @bridge.call(v_renderer, "setDrawingBufferSize", [
      @bridge.call(@bridge.global("Math"), "max", [@bridge.value(1), v_width]),
      @bridge.call(@bridge.global("Math"), "max", [@bridge.value(1), v_height]),
      v_ratio,
    ])
    |> ignore
    @bridge.missing
  })
  v_shadow_size.val = @bridge.value((v_desktop_size : @bridge.V) => {
    return if @bridge.truth(v_compact_graphics.val) {
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1024),
        v_desktop_size,
      ])
    } else {
      v_desktop_size
    }
  })
  v_compact_graphics.val = @bridge.alternative(
    @bridge.and_then(
      @bridge.value(
        @bridge.compare(
          @bridge.get(@bridge.global("navigator"), "deviceMemory"),
          @bridge.value(0),
          ">",
        ),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.global("navigator"), "deviceMemory"),
            @bridge.value(4),
            "<=",
          ),
        )
      },
    ),
    () => {
      @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("RK3588|Rockchip"),
          @bridge.value("i"),
        ]),
        "test",
        [@bridge.get(@bridge.global("navigator"), "userAgent")],
      )
    },
  )
  @bridge.object([
    ("compactGraphics", v_compact_graphics.val),
    ("resizeScene", v_resize_scene.val),
    ("shadowSize", v_shadow_size.val),
  ])
}
