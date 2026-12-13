///|
fn calibration_test_context() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.construct(@bridge.global("Proxy"), [
        @bridge.object([("matrix", @bridge.list([]))]),
        @bridge.object([
          (
            "get",
            @bridge.value((v_target : @bridge.V, v_key : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_key, @bridge.value("transform")),
                  ),
                ) {
                return @bridge.variadic(
                  @bridge.value((v_matrix : @bridge.V) => {
                    @bridge.put(v_target, "matrix", v_matrix) |> ignore
                    @bridge.missing
                  }),
                )
              }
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
    }),
    [],
  ).cast()
}

///|
fn calibration_test_matrix(
  context : @dom.CanvasRenderingContext2D,
  index : Int32,
) -> Double {
  @bridge.invoke(
    @bridge.value((v_context : @bridge.V, v_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(@bridge.get(v_context, "matrix"), @bridge.text(v_index)),
        () => @bridge.global("NaN"),
      )
    }),
    [@bridge.value(context), @bridge.value(index)],
  ).cast()
}

///|
fn calibration_test_zoom(zoom : Double) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_zoom : @bridge.V) => {
        @bridge.put(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          "z",
          v_zoom,
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(zoom)],
    ),
  )
}

///|
fn calibration_test_gentle_asset(install : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_install : @bridge.V) => {
        if @bridge.truth(v_install) {
          @bridge.put(
            @bridge.global("globalThis"),
            "__wenyuGentleGroundOverlay",
            @bridge.object([
              ("state", @bridge.value("ready")),
              ("image", @bridge.object([])),
              (
                "daylight",
                @bridge.invoke(@bridge.global("Boolean"), [
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownGoldenValleyCamera",
                    ),
                    "livingRoom",
                  ),
                ]),
              ),
            ]),
          )
          |> ignore
        } else {
          @bridge.remove(
            @bridge.global("globalThis"),
            "__wenyuGentleGroundOverlay",
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(install)],
    ),
  )
}

///|
test "gentle trial uses the terrain camera without a second calibration" {
  canvas_frame_test_install_harness(true)
  calibration_test_gentle_asset(true)
  for zoom in [0.1, 0.7, 1.8] {
    golden_focus_building_camera(113.0, 81.0)
    calibration_test_zoom(zoom)
    let context = calibration_test_context()
    wenyu_gentle_ground_overlay(
      context,
      golden_valley_camera_x(),
      golden_valley_camera_y(),
      zoom,
      1200,
      800,
    )
    for point in [(0.0, 0.0), (128.0, 72.0), (256.0, 144.0)] {
      let (x, y) = point
      let road_x = calibration_test_matrix(context, 0) * x +
        calibration_test_matrix(context, 2) * y +
        calibration_test_matrix(context, 4)
      let road_y = calibration_test_matrix(context, 1) * x +
        calibration_test_matrix(context, 3) * y +
        calibration_test_matrix(context, 5)
      assert_true((road_x - golden_screen_x(x, y, 1200)).abs() < 0.00000001)
      assert_true((road_y - golden_screen_y(x, y, 800)).abs() < 0.00000001)
    }
  }
  calibration_test_gentle_asset(false)
  canvas_frame_test_remove_harness()
}

///|
test "actual road surface transform matches terrain projection across camera zoom and pan" {
  canvas_frame_test_install_harness(true)
  canvas_frame_test_install_intersection_preview()
  for zoom in [0.1, 0.7, 1.8] {
    golden_focus_building_camera(133.0, 71.0)
    calibration_test_zoom(zoom)
    let context = calibration_test_context()
    golden_draw_intersection_road_preview_graph(
      context,
      golden_valley_camera_x(),
      golden_valley_camera_y(),
      zoom,
      1200,
      800,
      1.5,
      1.15,
      0.8,
      false,
    )
    for point in [(0.0, 0.0), (128.0, 72.0), (255.0, 143.0)] {
      let (x, y) = point
      let road_x = calibration_test_matrix(context, 0) * x +
        calibration_test_matrix(context, 2) * y +
        calibration_test_matrix(context, 4)
      let road_y = calibration_test_matrix(context, 1) * x +
        calibration_test_matrix(context, 3) * y +
        calibration_test_matrix(context, 5)
      assert_true((road_x - golden_screen_x(x, y, 1200)).abs() < 0.00000001)
      assert_true((road_y - golden_screen_y(x, y, 800)).abs() < 0.00000001)
    }
  }
  canvas_frame_test_remove_harness()
}
