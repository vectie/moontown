///|
priv struct GoldenValleyCanvasAgent {
  x : Double
  y : Double
  sprite_path : String
  facing_left : Bool
  bob : Double
  work_color : String
  activity_glyph : String
  activity_label : String
  preview : Bool
  selected : Bool
}

///|
/// Renderer-only state paired with one immutable semantic snapshot. No world
/// generation, persistence ledger, or application Model crosses the Canvas
/// boundary.
priv struct TownCanvasViewState {
  tick : Int32
  weather : EnergyWeather
  hour : Double
  metro_visible : Bool
  selected_place_id : @energy_valley_contract.StableId?
  selected_actor_id : @energy_valley_contract.StableId?
  runtime_agent_interaction_enabled : Bool
  intersection_preview : Bool
  authoring_overlay : Bool
  follow_enabled : Bool
  player_sprite : Int32
  player_idle_position : (Double, Double)?
  player_motion : PlayerMotion?
}

///|
fn schedule_golden_valley_canvas(callback : () -> Unit) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_callback : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.kind(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "requestAnimationFrame",
                    ),
                  ),
                ),
                @bridge.value("function"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let mut v_schedule : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasSchedule",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_schedule))) {
          ({
            v_schedule = @bridge.object([
              ("raf", @bridge.value(0)),
              ("pending", @bridge.null_value),
            ])
            v_schedule
          })
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCanvasSchedule",
            v_schedule,
          )
          |> ignore
        }
        @bridge.put(v_schedule, "pending", v_callback) |> ignore
        if @bridge.truth(@bridge.get(v_schedule, "raf")) {
          return @bridge.missing
        }
        @bridge.put(
          v_schedule,
          "raf",
          @bridge.call(@bridge.global("globalThis"), "requestAnimationFrame", [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownGoldenValleyCanvasSchedule",
                      ),
                      v_schedule,
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.put(v_schedule, "raf", @bridge.value(0)) |> ignore
              let v_render : @bridge.V = @bridge.get(v_schedule, "pending")
              @bridge.put(v_schedule, "pending", @bridge.null_value) |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_render)),
                      @bridge.value("function"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_render, []) |> ignore
              }
              @bridge.missing
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(callback)],
    ),
  )
}

///|
fn browser_stop_golden_valley_canvas() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_static_cache : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownIntersectionStaticCanvas",
        )
        if @bridge.truth(@bridge.get(v_static_cache, "canvas")) {
          @bridge.put(
            @bridge.get(v_static_cache, "canvas"),
            "width",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_static_cache, "canvas"),
            "height",
            @bridge.value(0),
          )
          |> ignore
          @bridge.put(v_static_cache, "canvas", @bridge.null_value) |> ignore
          @bridge.put(v_static_cache, "context", @bridge.null_value) |> ignore
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownIntersectionStaticCanvas",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownIntersectionFrameBenchmark",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownIntersectionWalkerEdges",
        )
        |> ignore
        let v_lifecycle : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_lifecycle, "stop"))),
                @bridge.value("function"),
              ),
            ),
          ) {
          @bridge.call(v_lifecycle, "stop", [@bridge.value(true)]) |> ignore
          return @bridge.missing
        }
        let v_schedule : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasSchedule",
        )
        if @bridge.truth(@bridge.get(v_schedule, "raf")) {
          @bridge.method_if(
            @bridge.global("globalThis"),
            "cancelAnimationFrame",
            [@bridge.get(v_schedule, "raf")],
          )
          |> ignore
        }
        if @bridge.truth(v_schedule) {
          @bridge.put(v_schedule, "raf", @bridge.value(0)) |> ignore
          @bridge.put(v_schedule, "pending", @bridge.null_value) |> ignore
        }
        v_canvas.val = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [@bridge.value("energy-valley-canvas")],
        )
        if @bridge.truth(v_canvas.val) {
          @bridge.remove(@bridge.get(v_canvas.val, "dataset"), "goldenInput")
          |> ignore
          @bridge.put(v_canvas.val, "width", @bridge.value(0)) |> ignore
          @bridge.put(v_canvas.val, "height", @bridge.value(0)) |> ignore
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasSchedule",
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
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn stop_golden_valley_canvas() -> Unit {
  browser_stop_golden_valley_canvas()
  golden_release_spring_civic_building_assets()
  golden_valley_clear_canvas_frame()
}

///|
fn install_golden_valley_canvas_input(
  render_callback : () -> Unit,
  release_frame_callback : () -> Unit,
  camera_only : Bool,
  tool_input : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_render_callback : @bridge.V,
        v_release_frame_callback : @bridge.V,
        v_camera_only : @bridge.V,
        v_tool_input : @bridge.V,
      ) => {
        let v_lifecycle : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_invoke : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_stop_lifecycle : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_camera_dragging : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_canvas : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [@bridge.value("energy-valley-canvas")],
        )
        let v_release_drag_cache : @bridge.V = @bridge.value((
          v_owner : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_destroy : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value(false)
          })
          let v_cache : @bridge.V = @bridge.get(v_owner, "dragCache")
          let v_pool : @bridge.V = @bridge.get(v_owner, "dragTilePool")
          if @bridge.truth(@bridge.get(v_cache, "tiles")) {
            for item_306 in @bridge.entries(@bridge.get(v_cache, "tiles")) {
              let v_entry : @bridge.V = item_306
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_entry, "tile"))),
                ) {
                continue
              }
              if @bridge.truth(v_destroy) {
                @bridge.put(
                  @bridge.get(v_entry, "tile"),
                  "width",
                  @bridge.value(0),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_entry, "tile"),
                  "height",
                  @bridge.value(0),
                )
                |> ignore
              } else {
                @bridge.method_if(v_pool, "push", [@bridge.get(v_entry, "tile")])
                |> ignore
              }
              @bridge.put(v_entry, "tile", @bridge.null_value) |> ignore
            }
            @bridge.put(
              @bridge.get(v_cache, "tiles"),
              "length",
              @bridge.value(0),
            )
            |> ignore
          }
          if @bridge.truth(@bridge.and_then(v_destroy, () => v_pool)) {
            for item_630 in @bridge.entries(v_pool) {
              let v_tile : @bridge.V = item_630
              @bridge.put(v_tile, "width", @bridge.value(0)) |> ignore
              @bridge.put(v_tile, "height", @bridge.value(0)) |> ignore
            }
            @bridge.put(v_pool, "length", @bridge.value(0)) |> ignore
          }
          if @bridge.truth(v_owner) {
            @bridge.put(v_owner, "dragCache", @bridge.null_value) |> ignore
          }
          @bridge.missing
        })
        if @bridge.truth(@bridge.value(!@bridge.truth(v_canvas))) {
          let v_lifecycle : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCanvasLifecycle",
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_lifecycle, "stop"))),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.call(v_lifecycle, "stop", [@bridge.value(true)]) |> ignore
          } else {
            let v_schedule : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCanvasSchedule",
            )
            if @bridge.truth(@bridge.get(v_schedule, "raf")) {
              @bridge.method_if(
                @bridge.global("globalThis"),
                "cancelAnimationFrame",
                [@bridge.get(v_schedule, "raf")],
              )
              |> ignore
            }
            if @bridge.truth(v_schedule) {
              @bridge.put(v_schedule, "raf", @bridge.value(0)) |> ignore
              @bridge.put(v_schedule, "pending", @bridge.null_value) |> ignore
            }
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCanvasSchedule",
            )
            |> ignore
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyRender",
            )
            |> ignore
            @bridge.invoke(v_release_frame_callback, []) |> ignore
          }
          return @bridge.missing
        }
        v_lifecycle.val = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        if @bridge.truth(
            @bridge.and_then(v_lifecycle.val, () => {
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_lifecycle.val, "running")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_lifecycle.val, "canvas"),
                      v_canvas,
                    ),
                  )
                },
              )
            }),
          ) {
          @bridge.call(v_lifecycle.val, "stop", [@bridge.value(false)])
          |> ignore
          ({
            v_lifecycle.val = @bridge.null_value
            v_lifecycle.val
          })
          |> ignore
        }
        @bridge.put(@bridge.get(v_canvas, "dataset"), "townTool", v_tool_input)
        |> ignore
        if @bridge.truth(v_lifecycle.val) {
          @bridge.put(v_lifecycle.val, "render", v_render_callback) |> ignore
          @bridge.put(v_lifecycle.val, "releaseFrame", v_release_frame_callback)
          |> ignore
          @bridge.put(
            v_lifecycle.val,
            "cameraOnly",
            @bridge.invoke(@bridge.global("Boolean"), [v_camera_only]),
          )
          |> ignore
          @bridge.invoke(v_release_drag_cache, [v_lifecycle.val]) |> ignore
          return @bridge.missing
        }
        ({
          v_lifecycle.val = @bridge.object([
            ("canvas", v_canvas),
            ("render", v_render_callback),
            ("releaseFrame", v_release_frame_callback),
            (
              "cameraOnly",
              @bridge.invoke(@bridge.global("Boolean"), [v_camera_only]),
            ),
            ("running", @bridge.value(true)),
            ("animationRaf", @bridge.value(0)),
            ("transientRafs", @bridge.construct(@bridge.global("Set"), [])),
            ("cleanups", @bridge.list([])),
            ("lastPaint", @bridge.value(0)),
            ("interactionRaf", @bridge.value(0)),
            ("pendingCoordinate", @bridge.null_value),
            ("needsFullPaint", @bridge.value(false)),
            ("cameraDragging", @bridge.value(false)),
            ("dragCache", @bridge.null_value),
            ("dragTilePool", @bridge.list([])),
            ("stop", @bridge.null_value),
            ("invoke", @bridge.null_value),
          ])
          v_lifecycle.val
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
          v_lifecycle.val,
        )
        |> ignore
        v_invoke.val = @bridge.value((arg_0 : @bridge.V) => {
          let v_reason : @bridge.V = @bridge.defaulted(arg_0, () => {
            @bridge.value("external")
          })
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownGoldenValleyCanvasLifecycle",
                    ),
                    v_lifecycle.val,
                  ),
                ),
                () => @bridge.get(v_lifecycle.val, "running"),
              ),
            ) {
            if @bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownStudioOpen",
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_reason, @bridge.value("external")),
                  ),
                  () => @bridge.get(v_lifecycle.val, "wheelMotion"),
                ),
              ) {
              return @bridge.missing
            }
            let v_started : @bridge.V = @bridge.or_else(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "performance"),
                "now",
                [],
              ),
              () => @bridge.call(@bridge.global("Date"), "now", []),
            )
            @bridge.put(v_lifecycle.val, "paintReason", v_reason) |> ignore
            @bridge.put(
              v_lifecycle.val,
              "zoomPreview",
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__townDisplay",
                          ),
                          "compact",
                        ),
                      ),
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_started,
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__moontownGoldenValleyCamera",
                          ),
                          "zoomUntil",
                        ),
                        () => @bridge.value(0),
                      ),
                      "<",
                    ),
                  )
                },
              ),
            )
            |> ignore
            let v_cam : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            )
            let v_saved : @bridge.V = @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "__townWheel"),
              "enter",
              [v_lifecycle.val, v_cam, v_started, v_reason],
            )
            {
              let outcome = @bridge.attempt(() => {
                @bridge.method_if(v_lifecycle.val, "render", []) |> ignore
                None
              })
              if @bridge.truth(v_saved) {
                @bridge.call(@bridge.global("Object"), "assign", [
                  v_cam, v_saved,
                ])
                |> ignore
              }
              @bridge.put(v_lifecycle.val, "wheelFrame", @bridge.value(false))
              |> ignore
              @bridge.put(v_lifecycle.val, "paintReason", @bridge.null_value)
              |> ignore
              @bridge.put(v_lifecycle.val, "zoomPreview", @bridge.value(false))
              |> ignore
              match outcome {
                Ok(_) => ()
                Err(cause) => @bridge.throw_error(cause) |> ignore
              }
            }
            let v_finished : @bridge.V = @bridge.or_else(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "performance"),
                "now",
                [],
              ),
              () => @bridge.call(@bridge.global("Date"), "now", []),
            )
            @bridge.put(v_lifecycle.val, "lastPaint", v_started) |> ignore
            let v_metrics : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyRenderBenchmark",
            )
            if @bridge.truth(v_metrics) {
              @bridge.put(
                v_metrics,
                "invokedFullPaints",
                @bridge.add(
                  @bridge.or_else(@bridge.get(v_metrics, "invokedFullPaints"), () => {
                    @bridge.value(0)
                  }),
                  @bridge.value(1),
                ),
              )
              |> ignore
              @bridge.put(
                v_metrics,
                "invokedFullPaintTotalMs",
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.or_else(
                        @bridge.get(v_metrics, "invokedFullPaintTotalMs"),
                        () => @bridge.value(0),
                      ),
                      v_finished,
                    ),
                  ) -
                  @bridge.number(v_started),
                ),
              )
              |> ignore
              @bridge.put(
                v_metrics,
                "invokedFullPaintLastMs",
                @bridge.value(
                  @bridge.number(v_finished) - @bridge.number(v_started),
                ),
              )
              |> ignore
              @bridge.put(
                v_metrics,
                "invokedFullPaintAverageMs",
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_metrics, "invokedFullPaintTotalMs"),
                  ) /
                  @bridge.number(@bridge.get(v_metrics, "invokedFullPaints")),
                ),
              )
              |> ignore
              let v_reason_count : @bridge.V = @bridge.value(
                "" + @bridge.text(v_reason) + "FullPaints",
              )
              let v_reason_total : @bridge.V = @bridge.value(
                "" + @bridge.text(v_reason) + "FullPaintTotalMs",
              )
              let v_reason_average : @bridge.V = @bridge.value(
                "" + @bridge.text(v_reason) + "FullPaintAverageMs",
              )
              @bridge.put(
                v_metrics,
                @bridge.text(v_reason_count),
                @bridge.add(
                  @bridge.or_else(
                    @bridge.get(v_metrics, @bridge.text(v_reason_count)),
                    () => @bridge.value(0),
                  ),
                  @bridge.value(1),
                ),
              )
              |> ignore
              @bridge.put(
                v_metrics,
                @bridge.text(v_reason_total),
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.or_else(
                        @bridge.get(v_metrics, @bridge.text(v_reason_total)),
                        () => @bridge.value(0),
                      ),
                      v_finished,
                    ),
                  ) -
                  @bridge.number(v_started),
                ),
              )
              |> ignore
              @bridge.put(
                v_metrics,
                @bridge.text(v_reason_average),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_metrics, @bridge.text(v_reason_total)),
                  ) /
                  @bridge.number(
                    @bridge.get(v_metrics, @bridge.text(v_reason_count)),
                  ),
                ),
              )
              |> ignore
              if @bridge.truth(@bridge.get(v_lifecycle.val, "canvas")) {
                @bridge.put(
                  @bridge.get(@bridge.get(v_lifecycle.val, "canvas"), "dataset"),
                  "renderBenchmark",
                  @bridge.call(@bridge.global("JSON"), "stringify", [v_metrics]),
                )
                |> ignore
              }
            }
          }
          @bridge.missing
        })
        @bridge.put(v_lifecycle.val, "invoke", v_invoke.val) |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
          v_invoke.val,
        )
        |> ignore
        v_stop_lifecycle.val = @bridge.value((
          arg_0 : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_clear_accepted_frame : @bridge.V = @bridge.defaulted(arg_0, () => {
            @bridge.value(true)
          })
          let v_preserve_pending_paint : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value(false)
          })
          let v_release_frame : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_lifecycle.val, "running")),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_lifecycle.val, "running", @bridge.value(false))
          |> ignore
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "__townWheel"),
            "release",
            [v_lifecycle.val],
          )
          |> ignore
          @bridge.method_if(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
              "trafficLayers",
            ),
            "release",
            [v_lifecycle.val],
          )
          |> ignore
          let v_schedule : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCanvasSchedule",
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(v_preserve_pending_paint)),
            ) {
            if @bridge.truth(@bridge.get(v_schedule, "raf")) {
              @bridge.method_if(
                @bridge.global("globalThis"),
                "cancelAnimationFrame",
                [@bridge.get(v_schedule, "raf")],
              )
              |> ignore
            }
            if @bridge.truth(v_schedule) {
              @bridge.put(v_schedule, "raf", @bridge.value(0)) |> ignore
              @bridge.put(v_schedule, "pending", @bridge.null_value) |> ignore
            }
          }
          if @bridge.truth(@bridge.get(v_lifecycle.val, "animationRaf")) {
            @bridge.method_if(
              @bridge.global("globalThis"),
              "cancelAnimationFrame",
              [@bridge.get(v_lifecycle.val, "animationRaf")],
            )
            |> ignore
            @bridge.put(v_lifecycle.val, "animationRaf", @bridge.value(0))
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_lifecycle.val, "interactionRaf")) {
            @bridge.method_if(
              @bridge.global("globalThis"),
              "cancelAnimationFrame",
              [@bridge.get(v_lifecycle.val, "interactionRaf")],
            )
            |> ignore
            @bridge.put(v_lifecycle.val, "interactionRaf", @bridge.value(0))
            |> ignore
          }
          @bridge.invoke(v_release_drag_cache, [
            v_lifecycle.val,
            @bridge.value(true),
          ])
          |> ignore
          for
            item_5735 in @bridge.entries(
              @bridge.get(v_lifecycle.val, "transientRafs"),
            ) {
            let v_raf : @bridge.V = item_5735
            @bridge.method_if(
              @bridge.global("globalThis"),
              "cancelAnimationFrame",
              [v_raf],
            )
            |> ignore
          }
          @bridge.call(@bridge.get(v_lifecycle.val, "transientRafs"), "clear", [])
          |> ignore
          for
            item_5873 in @bridge.entries(
              @bridge.call(
                @bridge.call(
                  @bridge.get(v_lifecycle.val, "cleanups"),
                  "splice",
                  [@bridge.value(0)],
                ),
                "reverse",
                [],
              ),
            ) {
            let v_cleanup : @bridge.V = item_5873
            match
              @bridge.attempt(() => {
                @bridge.invoke(v_cleanup, []) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => ()
            }
          }
          let v_owned_canvas : @bridge.V = @bridge.get(
            v_lifecycle.val,
            "canvas",
          )
          if @bridge.truth(v_owned_canvas) {
            @bridge.remove(
              @bridge.get(v_owned_canvas, "dataset"),
              "goldenInput",
            )
            |> ignore
            @bridge.put(v_owned_canvas, "width", @bridge.value(0)) |> ignore
            @bridge.put(v_owned_canvas, "height", @bridge.value(0)) |> ignore
          }
          v_release_frame.val = @bridge.get(v_lifecycle.val, "releaseFrame")
          @bridge.put(v_lifecycle.val, "canvas", @bridge.null_value) |> ignore
          @bridge.put(v_lifecycle.val, "render", @bridge.null_value) |> ignore
          @bridge.put(v_lifecycle.val, "releaseFrame", @bridge.null_value)
          |> ignore
          @bridge.put(v_lifecycle.val, "invoke", @bridge.null_value) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyCanvasLifecycle",
                  ),
                  v_lifecycle.val,
                ),
              ),
            ) {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCanvasLifecycle",
            )
            |> ignore
            if @bridge.truth(
                @bridge.value(!@bridge.truth(v_preserve_pending_paint)),
              ) {
              @bridge.remove(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyCanvasSchedule",
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownGoldenValleyRender",
                    ),
                    v_invoke.val,
                  ),
                ),
              ) {
              @bridge.remove(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyRender",
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownStopGoldenValleyCanvas",
                    ),
                    v_stop_lifecycle.val,
                  ),
                ),
              ) {
              @bridge.remove(
                @bridge.global("globalThis"),
                "__moontownStopGoldenValleyCanvas",
              )
              |> ignore
            }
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
          }
          if @bridge.truth(v_clear_accepted_frame) {
            @bridge.invoke_if(v_release_frame.val, []) |> ignore
          }
          @bridge.missing
        })
        @bridge.put(v_lifecycle.val, "stop", v_stop_lifecycle.val) |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownStopGoldenValleyCanvas",
          v_stop_lifecycle.val,
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_canvas, "dataset"),
          "goldenInput",
          @bridge.value("1"),
        )
        |> ignore
        let v_viewport_width : @bridge.V = @bridge.alternative(
          @bridge.alternative(@bridge.get(v_canvas, "clientWidth"), () => {
            @bridge.get(@bridge.global("globalThis"), "innerWidth")
          }),
          () => @bridge.value(1280),
        )
        let v_viewport_height : @bridge.V = @bridge.alternative(
          @bridge.alternative(@bridge.get(v_canvas, "clientHeight"), () => {
            @bridge.get(@bridge.global("globalThis"), "innerHeight")
          }),
          () => @bridge.value(720),
        )
        let v_civic_zoom : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_viewport_width, @bridge.value(640), "<"),
            ),
          ) {
          @bridge.value(0.34)
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(v_viewport_width, @bridge.value(1100), "<"),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_viewport_height, @bridge.value(800), "<"),
                )
              },
            ),
          ) {
          @bridge.value(0.42)
        } else {
          @bridge.value(0.5)
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            ),
            () => {
              @bridge.object([
                ("x", @bridge.value(1792)),
                ("y", @bridge.value(3200)),
                ("z", v_civic_zoom),
              ])
            },
          ),
        )
        |> ignore
        let v_camera : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        let v_drag_mega_tile_min_px : @bridge.V = @bridge.value(256)
        let v_drag_mega_tile_budget : @bridge.V = @bridge.value(64)
        let v_drag_semantic_refresh_px : @bridge.V = @bridge.value(96)
        let v_animation_frame_interval_ms : @bridge.V = if @bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
              "compact",
            ),
          ) {
          @bridge.value(15)
        } else {
          @bridge.value(33)
        }
        let v_art_version : @bridge.V = @bridge.or_else(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCameraArtVersion",
          ),
          () => @bridge.value(0),
        )
        let v_legacy_overview : @bridge.V = @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_camera, "z"),
              @bridge.value(0.101),
              "<=",
            ),
          ),
          () => {
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_art_version, @bridge.value(2))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_camera, "z")) -
                        @bridge.number(@bridge.value(0.25)),
                      ),
                    ]),
                    @bridge.value(0.001),
                    "<",
                  ),
                )
              },
            )
          },
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_camera, "livingRoom")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_art_version, @bridge.value(3), "<"),
                      )
                    },
                  ),
                  () => v_legacy_overview,
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(@bridge.get(v_camera, "x")) -
                          @bridge.number(@bridge.value(1792)),
                        ),
                      ]),
                      @bridge.value(0.01),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_camera, "y")) -
                        @bridge.number(@bridge.value(3200)),
                      ),
                    ]),
                    @bridge.value(0.01),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.put(v_camera, "z", v_civic_zoom) |> ignore
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCameraArtVersion",
          @bridge.value(3),
        )
        |> ignore
        v_camera_dragging.val = @bridge.value(false)
        let mut v_painting : @bridge.V = @bridge.value(false)
        let mut v_moved : @bridge.V = @bridge.value(false)
        let mut v_active_pointer_id : @bridge.V = @bridge.null_value
        let mut v_last_x : @bridge.V = @bridge.value(0)
        let mut v_last_y : @bridge.V = @bridge.value(0)
        let v_benchmark : @bridge.V = @bridge.value(() => {
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyRenderBenchmark",
            @bridge.alternative(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyRenderBenchmark",
              ),
              () => {
                @bridge.object([
                  ("fullPaints", @bridge.value(0)),
                  ("fullPaintTotalMs", @bridge.value(0)),
                  ("fullPaintMaxMs", @bridge.value(0)),
                  ("dragCompositeFrames", @bridge.value(0)),
                  ("dragCompositeTotalMs", @bridge.value(0)),
                  ("dragCacheCaptures", @bridge.value(0)),
                  ("dragCacheRefreshes", @bridge.value(0)),
                  ("pointerMoves", @bridge.value(0)),
                  ("coordinateUpdates", @bridge.value(0)),
                ])
              },
            ),
          )
        })
        let v_publish_benchmark : @bridge.V = @bridge.value(() => {
          let v_metrics : @bridge.V = @bridge.invoke(v_benchmark, [])
          @bridge.put(
            v_metrics,
            "fullPaintAverageMs",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_metrics, "fullPaints"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(@bridge.get(v_metrics, "fullPaintTotalMs")) /
                @bridge.number(@bridge.get(v_metrics, "fullPaints")),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.put(
            v_metrics,
            "dragCompositeAverageMs",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_metrics, "dragCompositeFrames"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(@bridge.get(v_metrics, "dragCompositeTotalMs")) /
                @bridge.number(@bridge.get(v_metrics, "dragCompositeFrames")),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.put(
            v_metrics,
            "invokedFullPaintAverageMs",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_metrics, "invokedFullPaints"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_metrics, "invokedFullPaintTotalMs"),
                ) /
                @bridge.number(@bridge.get(v_metrics, "invokedFullPaints")),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_canvas, "dataset"),
            "renderBenchmark",
            @bridge.call(@bridge.global("JSON"), "stringify", [v_metrics]),
          )
          |> ignore
          @bridge.missing
        })
        let v_listen : @bridge.V = @bridge.value((
          v_target : @bridge.V,
          v_name : @bridge.V,
          v_handler : @bridge.V,
          v_options : @bridge.V,
        ) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.get(v_target, "addEventListener")),
                  ),
                  @bridge.value("function"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_target, "addEventListener", [
            v_name, v_handler, v_options,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_lifecycle.val, "cleanups"), "push", [
            @bridge.value(() => {
              @bridge.method_if(v_target, "removeEventListener", [
                v_name, v_handler, v_options,
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.missing
        })
        let v_remember_action : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          let v_rect : @bridge.V = @bridge.call(
            v_canvas,
            "getBoundingClientRect",
            [],
          )
          let v_x : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(@bridge.get(v_event, "clientX")) -
              @bridge.number(@bridge.get(v_rect, "left")),
            ),
          ])
          let v_y : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.or_else(
              @bridge.method_if(
                @bridge.get(v_canvas, "townProjection"),
                "localY",
                [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_event, "clientX")) -
                    @bridge.number(@bridge.get(v_rect, "left")),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_event, "clientY")) -
                    @bridge.number(@bridge.get(v_rect, "top")),
                  ),
                ],
              ),
              () => {
                @bridge.value(
                  @bridge.number(@bridge.get(v_event, "clientY")) -
                  @bridge.number(@bridge.get(v_rect, "top")),
                )
              },
            ),
          ])
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyActionX",
            v_x,
          )
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyActionY",
            v_y,
          )
          |> ignore
          @bridge.missing
        })
        let v_update_coordinate_readout : @bridge.V = @bridge.value((
          v_event : @bridge.V,
        ) => {
          let v_local_y : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_rect : @bridge.V = @bridge.call(
            v_canvas,
            "getBoundingClientRect",
            [],
          )
          let v_local_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_event, "clientX")) -
            @bridge.number(@bridge.get(v_rect, "left")),
          )
          v_local_y.val = @bridge.or_else(
            @bridge.method_if(
              @bridge.get(v_canvas, "townProjection"),
              "localY",
              [
                v_local_x,
                @bridge.value(
                  @bridge.number(@bridge.get(v_event, "clientY")) -
                  @bridge.number(@bridge.get(v_rect, "top")),
                ),
              ],
            ),
            () => {
              @bridge.value(
                @bridge.number(@bridge.get(v_event, "clientY")) -
                @bridge.number(@bridge.get(v_rect, "top")),
              )
            },
          )
          let v_projected_difference : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_local_x) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_rect, "width")) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.get(v_camera, "z")),
            ),
            @bridge.get(v_camera, "x"),
          )
          let v_projected_sum : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_local_y.val) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.or_else(
                          @bridge.get(
                            @bridge.get(v_canvas, "townProjection"),
                            "h",
                          ),
                          () => @bridge.get(v_rect, "height"),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.get(v_camera, "z")),
            ),
            @bridge.get(v_camera, "y"),
          )
          let v_world_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_projected_difference) /
                  @bridge.number(@bridge.value(32)),
                ),
                @bridge.value(
                  @bridge.number(v_projected_sum) /
                  @bridge.number(@bridge.value(16)),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
          let v_world_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_projected_sum) /
                    @bridge.number(@bridge.value(16)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_projected_difference) /
                    @bridge.number(@bridge.value(32)),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
          let v_inside : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_world_x, @bridge.value(0), ">="),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_world_x, @bridge.value(256), "<="),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_world_y, @bridge.value(0), ">="),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(v_world_y, @bridge.value(144), "<="),
              )
            },
          )
          let v_x_text : @bridge.V = if @bridge.truth(v_inside) {
            @bridge.call(v_world_x, "toFixed", [@bridge.value(1)])
          } else {
            @bridge.value("—")
          }
          let v_y_text : @bridge.V = if @bridge.truth(v_inside) {
            @bridge.call(v_world_y, "toFixed", [@bridge.value(1)])
          } else {
            @bridge.value("—")
          }
          @bridge.put(@bridge.get(v_canvas, "dataset"), "worldX", v_x_text)
          |> ignore
          @bridge.put(@bridge.get(v_canvas, "dataset"), "worldY", v_y_text)
          |> ignore
          let v_root : @bridge.V = @bridge.method_if(v_canvas, "closest", [
            @bridge.value(".energy-valley-golden"),
          ])
          if @bridge.truth(v_root) {
            @bridge.put(
              @bridge.get(v_root, "dataset"),
              "energyValleyCoordinateX",
              v_x_text,
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_root, "dataset"),
              "energyValleyCoordinateY",
              v_y_text,
            )
            |> ignore
          }
          let v_readout : @bridge.V = @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "getElementById",
            [@bridge.value("energy-valley-coordinate-readout")],
          )
          if @bridge.truth(v_readout) {
            @bridge.put(
              v_readout,
              "textContent",
              @bridge.value(
                "X " +
                @bridge.text(v_x_text) +
                " · Y " +
                @bridge.text(v_y_text) +
                "",
              ),
            )
            |> ignore
          }
          @bridge.put(
            @bridge.invoke(v_benchmark, []),
            "coordinateUpdates",
            @bridge.add(
              @bridge.get(@bridge.invoke(v_benchmark, []), "coordinateUpdates"),
              @bridge.value(1),
            ),
          )
          |> ignore
          @bridge.missing
        })
        let v_capture_drag_cache : @bridge.V = @bridge.value(() => {
          @bridge.invoke(v_release_drag_cache, [v_lifecycle.val]) |> ignore
          if @bridge.truth(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "__townWheel"),
                "startPan",
                [v_lifecycle.val, v_camera],
              ),
            ) {
            return @bridge.missing
          }
          let v_width : @bridge.V = @bridge.alternative(
            @bridge.get(v_canvas, "clientWidth"),
            () => @bridge.value(1),
          )
          let v_height : @bridge.V = @bridge.alternative(
            @bridge.get(v_canvas, "clientHeight"),
            () => @bridge.value(1),
          )
          let v_scale_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_canvas, "width")) /
            @bridge.number(v_width),
          )
          let v_scale_y : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_canvas, "height")) /
            @bridge.number(v_height),
          )
          let v_tile_size : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              v_drag_mega_tile_min_px,
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "ceil", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "sqrt", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_width) *
                                @bridge.number(v_height),
                              ),
                            ) /
                            @bridge.number(v_drag_mega_tile_budget),
                          ),
                        ]),
                      ) /
                      @bridge.number(@bridge.value(64)),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.value(64)),
              ),
            ],
          )
          let v_tiles : @bridge.V = @bridge.list([])
          {
            let mut v_y : @bridge.V = @bridge.value(0)
            let mut first_11878 = true
            while true {
              if first_11878 {
                first_11878 = false
              } else {
                ({
                  v_y = @bridge.add(v_y, v_tile_size)
                  v_y
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_y, v_height, "<")),
                ) {
                break
              }
              let mut v_x : @bridge.V = @bridge.value(0)
              let mut first_11929 = true
              while true {
                if first_11929 {
                  first_11929 = false
                } else {
                  ({
                    v_x = @bridge.add(v_x, v_tile_size)
                    v_x
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(@bridge.compare(v_x, v_width, "<")),
                  ) {
                  break
                }
                let v_css_width : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "min",
                  [
                    v_tile_size,
                    @bridge.value(@bridge.number(v_width) - @bridge.number(v_x)),
                  ],
                )
                let v_css_height : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "min",
                  [
                    v_tile_size,
                    @bridge.value(
                      @bridge.number(v_height) - @bridge.number(v_y),
                    ),
                  ],
                )
                let v_source_x : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(v_x) * @bridge.number(v_scale_x),
                    ),
                  ],
                )
                let v_source_y : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(v_y) * @bridge.number(v_scale_y),
                    ),
                  ],
                )
                let v_source_width : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(v_css_width) * @bridge.number(v_scale_x),
                    ),
                  ],
                )
                let v_source_height : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(v_css_height) * @bridge.number(v_scale_y),
                    ),
                  ],
                )
                let v_tile : @bridge.V = @bridge.or_else(
                  @bridge.call(
                    @bridge.get(v_lifecycle.val, "dragTilePool"),
                    "pop",
                    [],
                  ),
                  () => {
                    @bridge.call(
                      @bridge.get(@bridge.global("globalThis"), "document"),
                      "createElement",
                      [@bridge.value("canvas")],
                    )
                  },
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_tile, "width"),
                        v_source_width,
                      ),
                    ),
                  ) {
                  @bridge.put(v_tile, "width", v_source_width) |> ignore
                }
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_tile, "height"),
                        v_source_height,
                      ),
                    ),
                  ) {
                  @bridge.put(v_tile, "height", v_source_height) |> ignore
                }
                @bridge.method_if(
                  @bridge.call(v_tile, "getContext", [@bridge.value("2d")]),
                  "drawImage",
                  [
                    v_canvas,
                    v_source_x,
                    v_source_y,
                    v_source_width,
                    v_source_height,
                    @bridge.value(0),
                    @bridge.value(0),
                    v_source_width,
                    v_source_height,
                  ],
                )
                |> ignore
                @bridge.call(v_tiles, "push", [
                  @bridge.object([
                    ("tile", v_tile),
                    ("x", v_x),
                    ("y", v_y),
                    ("cssWidth", v_css_width),
                    ("cssHeight", v_css_height),
                  ]),
                ])
                |> ignore
              }
            }
          }
          @bridge.put(
            v_lifecycle.val,
            "dragCache",
            @bridge.object([
              ("tiles", v_tiles),
              ("cameraX", @bridge.get(v_camera, "x")),
              ("cameraY", @bridge.get(v_camera, "y")),
              ("zoom", @bridge.get(v_camera, "z")),
              ("width", v_width),
              ("height", v_height),
            ]),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_benchmark, []),
            "dragCacheCaptures",
            @bridge.add(
              @bridge.get(@bridge.invoke(v_benchmark, []), "dragCacheCaptures"),
              @bridge.value(1),
            ),
          )
          |> ignore
          @bridge.invoke(v_publish_benchmark, []) |> ignore
          @bridge.missing
        })
        let v_composite_drag_cache : @bridge.V = @bridge.value(() => {
          if @bridge.truth(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "__townWheel"),
                "pan",
                [v_lifecycle.val, v_camera],
              ),
            ) {
            return @bridge.value(true)
          }
          let v_cache : @bridge.V = @bridge.get(v_lifecycle.val, "dragCache")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_cache)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_cache, "zoom"),
                        @bridge.get(v_camera, "z"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_cache, "width"),
                        @bridge.get(v_canvas, "clientWidth"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_cache, "height"),
                      @bridge.get(v_canvas, "clientHeight"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          let v_shift_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cache, "cameraX")) -
                @bridge.number(@bridge.get(v_camera, "x")),
              ),
            ) *
            @bridge.number(@bridge.get(v_camera, "z")),
          )
          let v_shift_y : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_cache, "cameraY")) -
                  @bridge.number(@bridge.get(v_camera, "y")),
                ),
              ) *
              @bridge.number(@bridge.get(v_camera, "z")),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_canvas, "townProjection"), "shear"),
                  () => @bridge.value(0),
                ),
              ) *
              @bridge.number(v_shift_x),
            ),
          )
          if @bridge.truth(@bridge.get(v_camera, "livingRoom")) {
            let v_signs : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value(".street-destinations")],
            )
            if @bridge.truth(
                @bridge.and_then(v_signs, () => {
                  @bridge.call(v_signs, "querySelector", [
                    @bridge.value("[data-anchored=\"true\"]"),
                  ])
                }),
              ) {
              @bridge.put(
                @bridge.get(v_signs, "style"),
                "transform",
                @bridge.value(
                  "translate(" +
                  @bridge.text(v_shift_x) +
                  "px," +
                  @bridge.text(v_shift_y) +
                  "px)",
                ),
              )
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [v_shift_x]),
                    v_drag_semantic_refresh_px,
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [v_shift_y]),
                      v_drag_semantic_refresh_px,
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          let v_started : @bridge.V = @bridge.or_else(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "performance"),
              "now",
              [],
            ),
            () => @bridge.call(@bridge.global("Date"), "now", []),
          )
          let v_context : @bridge.V = @bridge.call(v_canvas, "getContext", [
            @bridge.value("2d"),
          ])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_context))) {
            return @bridge.value(false)
          }
          let v_dpr : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_canvas, "width")) /
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.get(v_canvas, "clientWidth"),
              ]),
            ),
          )
          @bridge.call(v_context, "setTransform", [
            v_dpr,
            @bridge.value(0),
            @bridge.value(0),
            v_dpr,
            @bridge.value(0),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(v_context, "clearRect", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_cache, "width"),
            @bridge.get(v_cache, "height"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#d8e6d5"))
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_cache, "width"),
            @bridge.get(v_cache, "height"),
          ])
          |> ignore
          for item_14417 in @bridge.entries(@bridge.get(v_cache, "tiles")) {
            let v_entry : @bridge.V = item_14417
            @bridge.call(v_context, "drawImage", [
              @bridge.get(v_entry, "tile"),
              @bridge.value(0),
              @bridge.value(0),
              @bridge.get(@bridge.get(v_entry, "tile"), "width"),
              @bridge.get(@bridge.get(v_entry, "tile"), "height"),
              @bridge.add(@bridge.get(v_entry, "x"), v_shift_x),
              @bridge.add(@bridge.get(v_entry, "y"), v_shift_y),
              @bridge.get(v_entry, "cssWidth"),
              @bridge.get(v_entry, "cssHeight"),
            ])
            |> ignore
          }
          let v_duration : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.or_else(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "performance"),
                  "now",
                  [],
                ),
                () => @bridge.call(@bridge.global("Date"), "now", []),
              ),
            ) -
            @bridge.number(v_started),
          )
          let v_metrics : @bridge.V = @bridge.invoke(v_benchmark, [])
          @bridge.put(
            v_metrics,
            "dragCompositeFrames",
            @bridge.add(
              @bridge.get(v_metrics, "dragCompositeFrames"),
              @bridge.value(1),
            ),
          )
          |> ignore
          @bridge.put(
            v_metrics,
            "dragCompositeTotalMs",
            @bridge.add(
              @bridge.get(v_metrics, "dragCompositeTotalMs"),
              v_duration,
            ),
          )
          |> ignore
          @bridge.put(v_metrics, "dragCompositeLastMs", v_duration) |> ignore
          @bridge.invoke(v_publish_benchmark, []) |> ignore
          return @bridge.value(true)
        })
        let v_flush_interaction_frame : @bridge.V = @bridge.value(() => {
          @bridge.put(v_lifecycle.val, "interactionRaf", @bridge.value(0))
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_lifecycle.val, "running")),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(@bridge.get(v_lifecycle.val, "pendingCoordinate")) {
            @bridge.invoke(v_update_coordinate_readout, [
              @bridge.get(v_lifecycle.val, "pendingCoordinate"),
            ])
            |> ignore
            @bridge.put(
              v_lifecycle.val,
              "pendingCoordinate",
              @bridge.null_value,
            )
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_lifecycle.val, "cameraDragging")) {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_composite_drag_cache, [])),
                ),
              ) {
              @bridge.invoke(v_invoke.val, [@bridge.value("interaction")])
              |> ignore
              @bridge.invoke(v_capture_drag_cache, []) |> ignore
              @bridge.put(
                @bridge.invoke(v_benchmark, []),
                "dragCacheRefreshes",
                @bridge.add(
                  @bridge.get(
                    @bridge.invoke(v_benchmark, []),
                    "dragCacheRefreshes",
                  ),
                  @bridge.value(1),
                ),
              )
              |> ignore
              @bridge.invoke(v_publish_benchmark, []) |> ignore
            }
          } else if @bridge.truth(
              @bridge.get(v_lifecycle.val, "needsFullPaint"),
            ) {
            @bridge.put(v_lifecycle.val, "needsFullPaint", @bridge.value(false))
            |> ignore
            @bridge.invoke(v_invoke.val, [@bridge.value("interaction")])
            |> ignore
          }
          @bridge.missing
        })
        let v_schedule_interaction_frame : @bridge.V = @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.get(v_lifecycle.val, "interactionRaf"),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_lifecycle.val, "running")),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_lifecycle.val,
            "interactionRaf",
            @bridge.call(
              @bridge.global("globalThis"),
              "requestAnimationFrame",
              [v_flush_interaction_frame],
            ),
          )
          |> ignore
          @bridge.missing
        })
        let v_queue_coordinate_readout : @bridge.V = @bridge.value((
          v_event : @bridge.V,
        ) => {
          @bridge.put(
            v_lifecycle.val,
            "pendingCoordinate",
            @bridge.object([
              ("clientX", @bridge.get(v_event, "clientX")),
              ("clientY", @bridge.get(v_event, "clientY")),
            ]),
          )
          |> ignore
          @bridge.invoke(v_schedule_interaction_frame, []) |> ignore
          @bridge.missing
        })
        let v_fingers : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let mut v_pinch : @bridge.V = @bridge.null_value
        let mut v_origin_x : @bridge.V = @bridge.value(0)
        let mut v_origin_y : @bridge.V = @bridge.value(0)
        let v_point : @bridge.V = @bridge.value((v_e : @bridge.V) => {
          @bridge.object([
            ("x", @bridge.get(v_e, "clientX")),
            ("y", @bridge.get(v_e, "clientY")),
          ])
        })
        let v_pair : @bridge.V = @bridge.value(() => {
          let group_16128 : @bridge.V = @bridge.call(v_fingers, "values", [])
          let v_a : @bridge.V = @bridge.get(group_16128, "0")
          let v_b : @bridge.V = @bridge.get(group_16128, "1")
          return @bridge.object([
            (
              "x",
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_a, "x"), @bridge.get(v_b, "x")),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            (
              "y",
              @bridge.value(
                @bridge.number(
                  @bridge.add(@bridge.get(v_a, "y"), @bridge.get(v_b, "y")),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            (
              "d",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_a, "x")) -
                    @bridge.number(@bridge.get(v_b, "x")),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_a, "y")) -
                    @bridge.number(@bridge.get(v_b, "y")),
                  ),
                ]),
              ]),
            ),
          ])
        })
        let v_limit_zoom : @bridge.V = @bridge.value((v_z : @bridge.V) => {
          @bridge.call(@bridge.global("Math"), "min", [
            if @bridge.truth(@bridge.get(v_camera, "livingRoom")) {
              @bridge.value(12)
            } else {
              @bridge.value(3.6)
            },
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.alternative(@bridge.get(v_camera, "frontierMinZoom"), () => {
                @bridge.value(0.025)
              }),
              v_z,
            ]),
          ])
        })
        let v_detach : @bridge.V = @bridge.value(() => {
          @bridge.put(v_camera, "streetFollow", @bridge.value(false)) |> ignore
          @bridge.remove(v_camera, "streetTransition") |> ignore
          @bridge.missing
        })
        let mut v_zoom_settle : @bridge.V = @bridge.missing
        @bridge.call(@bridge.get(v_lifecycle.val, "cleanups"), "push", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("clearTimeout"), [v_zoom_settle])
          }),
        ])
        |> ignore
        let v_zoom_at : @bridge.V = @bridge.value((
          v_from : @bridge.V,
          v_to : @bridge.V,
          v_z : @bridge.V,
          arg_3 : @bridge.V,
        ) => {
          let v_wheel : @bridge.V = @bridge.defaulted(arg_3, () => {
            @bridge.value(false)
          })
          let v_shear : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_r : @bridge.V = @bridge.call(
            v_canvas,
            "getBoundingClientRect",
            [],
          )
          let v_x : @bridge.V = @bridge.add(
            @bridge.get(v_r, "left"),
            @bridge.value(
              @bridge.number(@bridge.get(v_r, "width")) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          let v_y : @bridge.V = @bridge.add(
            @bridge.get(v_r, "top"),
            @bridge.value(
              @bridge.number(@bridge.get(v_r, "height")) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          let v_next_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.get(v_camera, "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_from, "x")) -
                      @bridge.number(v_x),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_camera, "z")),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_to, "x")) - @bridge.number(v_x),
                  ),
                ) /
                @bridge.number(v_z),
              ),
            ),
          )
          v_shear.val = @bridge.alternative(
            @bridge.get(@bridge.get(v_canvas, "townProjection"), "shear"),
            () => @bridge.value(0),
          )
          let v_next_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.get(v_camera, "y"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_from, "y")) -
                          @bridge.number(v_y),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_shear.val) *
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_from, "x")) -
                              @bridge.number(v_x),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_camera, "z")),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_to, "y")) -
                        @bridge.number(v_y),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_shear.val) *
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_to, "x")) -
                            @bridge.number(v_x),
                          ),
                        ),
                      ),
                    ),
                  ),
                ) /
                @bridge.number(v_z),
              ),
            ),
          )
          if @bridge.truth(v_wheel) {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "__townWheel"),
              "begin",
              [
                v_lifecycle.val,
                v_camera,
                @bridge.object([("x", v_next_x), ("y", v_next_y), ("z", v_z)]),
              ],
            )
            |> ignore
          } else {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "__townWheel"),
              "cancel",
              [v_lifecycle.val],
            )
            |> ignore
          }
          @bridge.put(v_camera, "x", v_next_x) |> ignore
          @bridge.put(v_camera, "y", v_next_y) |> ignore
          @bridge.put(
            v_camera,
            "zoomUntil",
            @bridge.add(
              @bridge.alternative(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "performance"),
                  "now",
                  [],
                ),
                () => @bridge.value(0),
              ),
              @bridge.value(360),
            ),
          )
          |> ignore
          @bridge.put(v_camera, "z", v_z) |> ignore
          @bridge.invoke(@bridge.global("clearTimeout"), [v_zoom_settle])
          |> ignore
          ({
            v_zoom_settle = @bridge.invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(@bridge.get(v_lifecycle.val, "running"), () => {
                      @bridge.get(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "__townReducedMotion",
                        ),
                        "matches",
                      )
                    }),
                  ) {
                  @bridge.invoke(v_invoke.val, [@bridge.value("motion")])
                  |> ignore
                }
                @bridge.missing
              }),
              @bridge.value(390),
            ])
            v_zoom_settle
          })
          |> ignore
          @bridge.invoke(v_release_drag_cache, [v_lifecycle.val]) |> ignore
          @bridge.put(v_lifecycle.val, "needsFullPaint", @bridge.value(true))
          |> ignore
          @bridge.invoke(v_schedule_interaction_frame, []) |> ignore
          @bridge.missing
        })
        let v_suppress_pick : @bridge.V = @bridge.value(() => {
          ({
            v_moved = @bridge.value(true)
            v_moved
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_canvas, "dataset"),
            "townGesture",
            @bridge.value("drag"),
          )
          |> ignore
          @bridge.missing
        })
        let v_on_pointer_down : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(@bridge.get(v_lifecycle.val, "wheelMotion")) {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "__townWheel"),
              "cancel",
              [v_lifecycle.val],
            )
            |> ignore
            @bridge.put(v_camera, "zoomUntil", @bridge.value(0)) |> ignore
            @bridge.invoke(v_invoke.val, [@bridge.value("pick")]) |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "pointerType"),
                  @bridge.value("touch"),
                ),
              ),
            ) {
            @bridge.call(v_fingers, "set", [
              @bridge.get(v_event, "pointerId"),
              @bridge.invoke(v_point, [v_event]),
            ])
            |> ignore
            @bridge.method_if(v_canvas, "setPointerCapture", [
              @bridge.get(v_event, "pointerId"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_fingers, "size"),
                    @bridge.value(2),
                    ">=",
                  ),
                ),
              ) {
              if @bridge.truth(@bridge.value(!@bridge.truth(v_pinch))) {
                ({
                  v_pinch = @bridge.invoke(v_pair, [])
                  v_pinch
                })
                |> ignore
              }
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "__townWheel"),
                "endPan",
                [v_lifecycle.val],
              )
              |> ignore
              @bridge.invoke(v_detach, []) |> ignore
              @bridge.invoke(v_suppress_pick, []) |> ignore
              ({
                v_camera_dragging.val = @bridge.put(
                  v_lifecycle.val,
                  "cameraDragging",
                  {
                    v_painting = @bridge.value(false)
                    v_painting
                  },
                )
                v_camera_dragging.val
              })
              |> ignore
              @bridge.invoke(v_release_drag_cache, [v_lifecycle.val]) |> ignore
              return @bridge.missing
            }
          }
          ({
            v_moved = @bridge.value(false)
            v_moved
          })
          |> ignore
          @bridge.remove(@bridge.get(v_canvas, "dataset"), "townGesture")
          |> ignore
          if @bridge.truth(@bridge.get(v_camera, "livingRoom")) {
            @bridge.call(v_canvas, "focus", [
              @bridge.object([("preventScroll", @bridge.value(true))]),
            ])
            |> ignore
          }
          @bridge.invoke(v_update_coordinate_readout, [v_event]) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "button"),
                    @bridge.value(0),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_lifecycle.val, "cameraOnly")),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_remember_action, [v_event]) |> ignore
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "button"),
                      @bridge.value(1),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "button"),
                        @bridge.value(2),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "button"),
                        @bridge.value(0),
                      ),
                    ),
                    () => {
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.get(v_lifecycle.val, "cameraOnly"),
                          () => @bridge.get(v_camera, "livingRoom"),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_canvas, "dataset"),
                                "townTool",
                              ),
                              @bridge.value("inspect"),
                            ),
                          )
                        },
                      )
                    },
                  )
                },
              ),
            ) {
            ({
              v_camera_dragging.val = @bridge.put(
                v_lifecycle.val,
                "cameraDragging",
                @bridge.value(true),
              )
              v_camera_dragging.val
            })
            |> ignore
            ({
              v_active_pointer_id = @bridge.get(v_event, "pointerId")
              v_active_pointer_id
            })
            |> ignore
            ({
              v_origin_x = {
                v_last_x = @bridge.get(v_event, "clientX")
                v_last_x
              }
              v_origin_x
            })
            |> ignore
            ({
              v_origin_y = {
                v_last_y = @bridge.get(v_event, "clientY")
                v_last_y
              }
              v_origin_y
            })
            |> ignore
            @bridge.method_if(v_canvas, "setPointerCapture", [
              @bridge.get(v_event, "pointerId"),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "button"),
                    @bridge.value(0),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_canvas, "dataset"), "townTool"),
                      @bridge.value("paint"),
                    ),
                  )
                },
              ),
            ) {
            ({
              v_painting = @bridge.value(true)
              v_painting
            })
            |> ignore
            ({
              v_active_pointer_id = @bridge.get(v_event, "pointerId")
              v_active_pointer_id
            })
            |> ignore
            @bridge.method_if(v_canvas, "setPointerCapture", [
              @bridge.get(v_event, "pointerId"),
            ])
            |> ignore
          }
          @bridge.missing
        })
        let v_on_pointer_move : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(v_fingers, "has", [@bridge.get(v_event, "pointerId")]),
            ) {
            @bridge.call(v_fingers, "set", [
              @bridge.get(v_event, "pointerId"),
              @bridge.invoke(v_point, [v_event]),
            ])
            |> ignore
          }
          if @bridge.truth(v_pinch) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_fingers, "size"),
                    @bridge.value(2),
                    ">=",
                  ),
                ),
              ) {
              let v_next : @bridge.V = @bridge.invoke(v_pair, [])
              @bridge.invoke(v_zoom_at, [
                v_pinch,
                v_next,
                @bridge.invoke(v_limit_zoom, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_camera, "z")) *
                        @bridge.number(@bridge.get(v_next, "d")),
                      ),
                    ) /
                    @bridge.number(@bridge.get(v_pinch, "d")),
                  ),
                ]),
              ])
              |> ignore
              ({
                v_pinch = v_next
                v_pinch
              })
              |> ignore
            }
            return @bridge.missing
          }
          @bridge.put(
            @bridge.invoke(v_benchmark, []),
            "pointerMoves",
            @bridge.add(
              @bridge.get(@bridge.invoke(v_benchmark, []), "pointerMoves"),
              @bridge.value(1),
            ),
          )
          |> ignore
          @bridge.invoke(v_queue_coordinate_readout, [v_event]) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "pointerId"),
                  v_active_pointer_id,
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(v_camera_dragging.val) {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_moved))) {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "hypot", [
                        @bridge.value(
                          @bridge.number(@bridge.get(v_event, "clientX")) -
                          @bridge.number(v_origin_x),
                        ),
                        @bridge.value(
                          @bridge.number(@bridge.get(v_event, "clientY")) -
                          @bridge.number(v_origin_y),
                        ),
                      ]),
                      @bridge.value(4),
                      "<",
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.invoke(v_detach, []) |> ignore
              @bridge.invoke(v_suppress_pick, []) |> ignore
              @bridge.invoke(v_capture_drag_cache, []) |> ignore
            }
            @bridge.put(
              v_camera,
              "x",
              @bridge.value(
                @bridge.number(@bridge.get(v_camera, "x")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_event, "clientX")) -
                        @bridge.number(v_last_x),
                      ),
                    ) /
                    @bridge.number(@bridge.get(v_camera, "z")),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_camera,
              "y",
              @bridge.value(
                @bridge.number(@bridge.get(v_camera, "y")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_event, "clientY")) -
                            @bridge.number(v_last_y),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.alternative(
                                @bridge.get(
                                  @bridge.get(v_canvas, "townProjection"),
                                  "shear",
                                ),
                                () => @bridge.value(0),
                              ),
                            ) *
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.get(v_event, "clientX")) -
                                @bridge.number(v_last_x),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(@bridge.get(v_camera, "z")),
                  ),
                ),
              ),
            )
            |> ignore
            ({
              v_last_x = @bridge.get(v_event, "clientX")
              v_last_x
            })
            |> ignore
            ({
              v_last_y = @bridge.get(v_event, "clientY")
              v_last_y
            })
            |> ignore
            @bridge.invoke(v_schedule_interaction_frame, []) |> ignore
          } else if @bridge.truth(v_painting) {
            @bridge.invoke(v_remember_action, [v_event]) |> ignore
            @bridge.call(v_canvas, "dispatchEvent", [
              @bridge.construct(@bridge.global("MouseEvent"), [
                @bridge.value("click"),
                @bridge.object([
                  ("bubbles", @bridge.value(true)),
                  ("button", @bridge.value(0)),
                  ("clientX", @bridge.get(v_event, "clientX")),
                  ("clientY", @bridge.get(v_event, "clientY")),
                ]),
              ]),
            ])
            |> ignore
          }
          @bridge.missing
        })
        let v_stop_pointer : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_fingers, "delete", [@bridge.get(v_event, "pointerId")])
          |> ignore
          if @bridge.truth(
              @bridge.method_if(v_canvas, "hasPointerCapture", [
                @bridge.get(v_event, "pointerId"),
              ]),
            ) {
            @bridge.call(v_canvas, "releasePointerCapture", [
              @bridge.get(v_event, "pointerId"),
            ])
            |> ignore
          }
          if @bridge.truth(v_pinch) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_fingers, "size"),
                    @bridge.value(2),
                    ">=",
                  ),
                ),
              ) {
              ({
                v_pinch = @bridge.invoke(v_pair, [])
                v_pinch
              })
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_fingers, "size"),
                    @bridge.value(1),
                  ),
                ),
              ) {
              ({
                v_pinch = @bridge.null_value
                v_pinch
              })
              |> ignore
              let group_19836 : @bridge.V = @bridge.get(
                @bridge.call(@bridge.call(v_fingers, "entries", []), "next", []),
                "value",
              )
              let v_id : @bridge.V = @bridge.get(group_19836, "0")
              let v_p : @bridge.V = @bridge.get(group_19836, "1")
              ({
                v_active_pointer_id = v_id
                v_active_pointer_id
              })
              |> ignore
              ({
                v_last_x = @bridge.get(v_p, "x")
                v_last_x
              })
              |> ignore
              ({
                v_last_y = @bridge.get(v_p, "y")
                v_last_y
              })
              |> ignore
              ({
                v_camera_dragging.val = @bridge.put(
                  v_lifecycle.val,
                  "cameraDragging",
                  @bridge.value(true),
                )
                v_camera_dragging.val
              })
              |> ignore
              @bridge.invoke(v_capture_drag_cache, []) |> ignore
            } else {
              ({
                v_pinch = @bridge.null_value
                v_pinch
              })
              |> ignore
              ({
                v_active_pointer_id = @bridge.null_value
                v_active_pointer_id
              })
              |> ignore
            }
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "pointerId"),
                  v_active_pointer_id,
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "__townWheel"),
            "endPan",
            [v_lifecycle.val],
          )
          |> ignore
          let v_was_dragging : @bridge.V = v_camera_dragging.val
          ({
            v_camera_dragging.val = @bridge.put(
              v_lifecycle.val,
              "cameraDragging",
              {
                v_painting = @bridge.value(false)
                v_painting
              },
            )
            v_camera_dragging.val
          })
          |> ignore
          ({
            v_active_pointer_id = @bridge.null_value
            v_active_pointer_id
          })
          |> ignore
          @bridge.invoke(v_release_drag_cache, [v_lifecycle.val]) |> ignore
          if @bridge.truth(@bridge.and_then(v_was_dragging, () => v_moved)) {
            @bridge.put(v_lifecycle.val, "needsFullPaint", @bridge.value(true))
            |> ignore
            @bridge.invoke(v_schedule_interaction_frame, []) |> ignore
          }
          @bridge.missing
        })
        let v_on_pointer_up : @bridge.V = v_stop_pointer
        let v_on_click : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_lifecycle.val, "cameraOnly"), () =>
                v_moved),
            ) {
            @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
          }
          @bridge.missing
        })
        let v_on_context_menu : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", [])
        })
        let v_on_wheel : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_detach, []) |> ignore
          let v_unit : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "deltaMode"),
                  @bridge.value(1),
                ),
              ),
            ) {
            @bridge.value(16)
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "deltaMode"),
                  @bridge.value(2),
                ),
              ),
            ) {
            @bridge.get(v_canvas, "clientHeight")
          } else {
            @bridge.value(1)
          }
          let v_from : @bridge.V = @bridge.invoke(v_point, [v_event])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(!@bridge.truth(@bridge.get(v_event, "ctrlKey"))),
                () => {
                  @bridge.alternative(@bridge.get(v_event, "shiftKey"), () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.get(v_event, "deltaX"),
                        ]),
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.get(v_event, "deltaY"),
                        ]),
                        ">",
                      ),
                    )
                  })
                },
              ),
            ) {
            let v_dx : @bridge.V = if @bridge.truth(
                @bridge.and_then(@bridge.get(v_event, "shiftKey"), () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_event, "deltaX")))
                }),
              ) {
              @bridge.get(v_event, "deltaY")
            } else {
              @bridge.get(v_event, "deltaX")
            }
            @bridge.invoke(v_zoom_at, [
              v_from,
              @bridge.object([
                (
                  "x",
                  @bridge.value(
                    @bridge.number(@bridge.get(v_from, "x")) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_dx) * @bridge.number(v_unit),
                      ),
                    ),
                  ),
                ),
                (
                  "y",
                  @bridge.value(
                    @bridge.number(@bridge.get(v_from, "y")) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                            @bridge.value(0)
                          } else {
                            @bridge.get(v_event, "deltaY")
                          },
                        ) *
                        @bridge.number(v_unit),
                      ),
                    ),
                  ),
                ),
              ]),
              @bridge.get(v_camera, "z"),
            ])
            |> ignore
          } else {
            let v_step : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(-@bridge.number(@bridge.value(0.38))),
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(0.38),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_event, "deltaY")) *
                        @bridge.number(v_unit),
                      ),
                    ) *
                    @bridge.number(
                      if @bridge.truth(@bridge.get(v_event, "ctrlKey")) {
                        @bridge.value(0.009)
                      } else {
                        @bridge.value(0.0017)
                      },
                    ),
                  ),
                ]),
              ],
            )
            @bridge.invoke(v_zoom_at, [
              v_from,
              v_from,
              @bridge.invoke(v_limit_zoom, [
                @bridge.value(
                  @bridge.number(@bridge.get(v_camera, "z")) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "exp", [
                      @bridge.value(-@bridge.number(v_step)),
                    ]),
                  ),
                ),
              ]),
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.invoke(v_queue_coordinate_readout, [v_event]) |> ignore
          @bridge.missing
        })
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("pointerdown"),
          v_on_pointer_down,
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("pointermove"),
          v_on_pointer_move,
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("pointerup"),
          v_on_pointer_up,
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("pointercancel"),
          v_stop_pointer,
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("click"),
          v_on_click,
          @bridge.value(true),
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("contextmenu"),
          v_on_context_menu,
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          v_canvas,
          @bridge.value("wheel"),
          v_on_wheel,
          @bridge.object([("passive", @bridge.value(false))]),
        ])
        |> ignore
        @bridge.invoke(v_listen, [
          @bridge.get(@bridge.global("globalThis"), "document"),
          @bridge.value("wheel"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.method_if(
                      @bridge.get(v_event, "target"),
                      "closest",
                      [
                        @bridge.value(
                          ".street-world-entry, .street-art-preview, .town-landmark-pins button",
                        ),
                      ],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            let v_r : @bridge.V = @bridge.call(
              v_canvas,
              "getBoundingClientRect",
              [],
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_event, "clientX"),
                          @bridge.get(v_r, "left"),
                          ">=",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_event, "clientX"),
                            @bridge.get(v_r, "right"),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_event, "clientY"),
                          @bridge.get(v_r, "top"),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_event, "clientY"),
                        @bridge.get(v_r, "bottom"),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_on_wheel, [v_event]) |> ignore
            }
            @bridge.missing
          }),
          @bridge.object([("passive", @bridge.value(false))]),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_lifecycle.val, "cleanups"), "push", [
          @bridge.value(() => {
            ({
              v_camera_dragging.val = @bridge.value(false)
              v_camera_dragging.val
            })
            |> ignore
            @bridge.put(v_lifecycle.val, "cameraDragging", @bridge.value(false))
            |> ignore
            ({
              v_painting = @bridge.value(false)
              v_painting
            })
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(v_active_pointer_id, @bridge.null_value),
                ),
              ) {
              if @bridge.truth(
                  @bridge.method_if(v_canvas, "hasPointerCapture", [
                    v_active_pointer_id,
                  ]),
                ) {
                @bridge.call(v_canvas, "releasePointerCapture", [
                  v_active_pointer_id,
                ])
                |> ignore
              }
              ({
                v_active_pointer_id = @bridge.null_value
                v_active_pointer_id
              })
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyKeys",
          @bridge.value(true),
        )
        |> ignore
        let v_on_key_down : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_modal : @bridge.V = @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "querySelector",
            [
              @bridge.value(
                "[role=\"dialog\"][aria-modal=\"true\"],[role=\"alertdialog\"][aria-modal=\"true\"]",
              ),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Tab"),
                  ),
                ),
                () => v_modal,
              ),
            ) {
            let v_focusable : @bridge.V = @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_modal, "querySelectorAll", [
                      @bridge.value(
                        "button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex=\"-1\"])",
                      ),
                    ]),
                  ]),
                ]),
              ),
              "filter",
              [
                @bridge.value((v_element : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_element, "hidden")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(v_element, "getAttribute", [
                            @bridge.value("aria-hidden"),
                          ]),
                          @bridge.value("true"),
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_focusable, "length"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
              ) {
              let v_first : @bridge.V = @bridge.get(
                v_focusable,
                @bridge.text(@bridge.value(0)),
              )
              let v_last : @bridge.V = @bridge.get(
                v_focusable,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_focusable, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
              let v_active : @bridge.V = @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "document"),
                "activeElement",
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_modal, "contains", [v_active]),
                    ),
                  ),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.call(
                  if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                    v_last
                  } else {
                    v_first
                  },
                  "focus",
                  [],
                )
                |> ignore
              } else if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_event, "shiftKey"), () => {
                    @bridge.value(@bridge.equal(v_active, v_first))
                  }),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.call(v_last, "focus", []) |> ignore
              } else if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_event, "shiftKey")),
                    ),
                    () => @bridge.value(@bridge.equal(v_active, v_last)),
                  ),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.call(v_first, "focus", []) |> ignore
              }
            }
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(v_modal, () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Escape"),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
            ) {
            let v_restore_label : @bridge.V = if @bridge.truth(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "document"),
                  "querySelector",
                  [@bridge.value("#town-chronicle-panel")],
                ),
              ) {
              @bridge.value("小镇今日")
            } else if @bridge.truth(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "document"),
                  "querySelector",
                  [
                    @bridge.value(
                      "#resident-explorer-panel,#resident-profile-panel",
                    ),
                  ],
                ),
              ) {
              @bridge.value("居民名册")
            } else {
              @bridge.null_value
            }
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "document"),
                "querySelector",
                [@bridge.value("button[aria-label^=\"视察\"]")],
              ),
              "click",
              [],
            )
            |> ignore
            for
              item_24146 in @bridge.entries(
                @bridge.list([
                  @bridge.value("关闭指南"),
                  @bridge.value("关闭能源谷运行看板"),
                  @bridge.value("关闭建筑详情"),
                  @bridge.value("关闭真实工作请求"),
                  @bridge.value("关闭居民列表"),
                  @bridge.value("关闭居民资料"),
                  @bridge.value("关闭小镇今日"),
                ]),
              ) {
              let v_label : @bridge.V = item_24146
              @bridge.method_if(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "document"),
                  "querySelector",
                  [
                    @bridge.value(
                      "button[aria-label=\"" + @bridge.text(v_label) + "\"]",
                    ),
                  ],
                ),
                "click",
                [],
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(v_restore_label, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "requestAnimationFrame",
                          ),
                        ),
                      ),
                      @bridge.value("function"),
                    ),
                  )
                }),
              ) {
              let mut v_focus_raf : @bridge.V = @bridge.value(0)
              ({
                v_focus_raf = @bridge.call(
                  @bridge.global("globalThis"),
                  "requestAnimationFrame",
                  [
                    @bridge.value(() => {
                      @bridge.call(
                        @bridge.get(v_lifecycle.val, "transientRafs"),
                        "delete",
                        [v_focus_raf],
                      )
                      |> ignore
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(v_lifecycle.val, "running"),
                            ),
                          ),
                        ) {
                        return @bridge.missing
                      }
                      @bridge.method_if(
                        @bridge.method_if(
                          @bridge.get(@bridge.global("globalThis"), "document"),
                          "querySelector",
                          [
                            @bridge.value(
                              "button[aria-label=\"" +
                              @bridge.text(v_restore_label) +
                              "\"]",
                            ),
                          ],
                        ),
                        "focus",
                        [],
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  ],
                )
                v_focus_raf
              })
              |> ignore
              @bridge.call(
                @bridge.get(v_lifecycle.val, "transientRafs"),
                "add",
                [v_focus_raf],
              )
              |> ignore
            }
            return @bridge.missing
          }
          if @bridge.truth(@bridge.get(v_camera, "livingRoom")) {
            return @bridge.missing
          }
          v_target.val = @bridge.get(v_event, "target")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.method_if(v_target.val, "matches", [
                  @bridge.value("input, textarea, select"),
                ]),
                () => @bridge.get(v_target.val, "isContentEditable"),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_event, "key"),
                    @bridge.value("1"),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_event, "key"),
                      @bridge.value("8"),
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "document"),
                "querySelector",
                [
                  @bridge.value(
                    "button[aria-label$=\"快捷键 " +
                    @bridge.text(@bridge.get(v_event, "key")) +
                    "\"]",
                  ),
                ],
              ),
              "click",
              [],
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_event, "key"), @bridge.value(" ")),
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "document"),
                "querySelector",
                [
                  @bridge.value(
                    "button[aria-label=\"暂停模拟\"],button[aria-label=\"继续模拟\"]",
                  ),
                ],
              ),
              "click",
              [],
            )
            |> ignore
          }
          @bridge.missing
        })
        @bridge.invoke(v_listen, [
          @bridge.global("globalThis"),
          @bridge.value("keydown"),
          v_on_key_down,
        ])
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyAnimation",
          @bridge.value(true),
        )
        |> ignore
        let v_motion : @bridge.V = @bridge.method_if(
          @bridge.global("globalThis"),
          "matchMedia",
          [@bridge.value("(prefers-reduced-motion: reduce)")],
        )
        let v_on_motion_change : @bridge.V = @bridge.value(() => {
          @bridge.invoke(v_invoke.val, [@bridge.value("motion")])
        })
        @bridge.invoke(v_listen, [
          v_motion,
          @bridge.value("change"),
          v_on_motion_change,
        ])
        |> ignore
        v_frame.val = @bridge.value((v_timestamp : @bridge.V) => {
          @bridge.put(v_lifecycle.val, "animationRaf", @bridge.value(0))
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_lifecycle.val, "running")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownGoldenValleyCanvasLifecycle",
                      ),
                      v_lifecycle.val,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          let v_mounted : @bridge.V = @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "getElementById",
            [@bridge.value("energy-valley-canvas")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    v_mounted,
                    @bridge.get(v_lifecycle.val, "canvas"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_lifecycle.val, "canvas"),
                        "isConnected",
                      ),
                      @bridge.value(false),
                    ),
                  )
                },
              ),
            ) {
            let v_replacement_mounted : @bridge.V = @bridge.invoke(
              @bridge.global("Boolean"),
              [
                @bridge.and_then(
                  @bridge.and_then(v_mounted, () => {
                    @bridge.value(
                      !@bridge.equal(
                        v_mounted,
                        @bridge.get(v_lifecycle.val, "canvas"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_mounted, "isConnected"),
                        @bridge.value(false),
                      ),
                    )
                  },
                ),
              ],
            )
            @bridge.call(v_lifecycle.val, "stop", [
              @bridge.value(true),
              v_replacement_mounted,
            ])
            |> ignore
            return @bridge.missing
          }
          let v_sprites_ready : @bridge.V = @bridge.and_then(
            @bridge.get(v_lifecycle.val, "spritesDirty"),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_lifecycle.val, "wheelMotion")),
              )
            },
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.alternative(v_sprites_ready, () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_motion, "matches")),
                          )
                        }),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.global("globalThis"),
                                  "document",
                                ),
                                "hidden",
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.global("globalThis"),
                              "__moontownStudioOpen",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(v_lifecycle.val, "cameraDragging"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(v_lifecycle.val, "interactionRaf"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(v_timestamp) -
                        @bridge.number(
                          @bridge.get(v_lifecycle.val, "lastPaint"),
                        ),
                      ),
                      if @bridge.truth(
                          @bridge.get(v_lifecycle.val, "wheelMotion"),
                        ) {
                        @bridge.value(0)
                      } else {
                        v_animation_frame_interval_ms
                      },
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            if @bridge.truth(v_sprites_ready) {
              @bridge.put(v_lifecycle.val, "spritesDirty", @bridge.value(false))
              |> ignore
            }
            @bridge.invoke(v_invoke.val, [
              if @bridge.truth(v_sprites_ready) {
                @bridge.value("sprites-ready")
              } else {
                @bridge.value("animation")
              },
            ])
            |> ignore
            @bridge.put(v_lifecycle.val, "lastPaint", v_timestamp) |> ignore
          }
          if @bridge.truth(@bridge.get(v_lifecycle.val, "running")) {
            @bridge.put(
              v_lifecycle.val,
              "animationRaf",
              @bridge.call(
                @bridge.global("globalThis"),
                "requestAnimationFrame",
                [v_frame.val],
              ),
            )
            |> ignore
          }
          @bridge.missing
        })
        @bridge.put(
          v_lifecycle.val,
          "animationRaf",
          @bridge.call(@bridge.global("globalThis"), "requestAnimationFrame", [
            v_frame.val,
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(render_callback),
        @bridge.value(release_frame_callback),
        @bridge.value(camera_only),
        @bridge.value(tool_input),
      ],
    ),
  )
}

///|
fn golden_valley_action_x() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyActionX",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn golden_valley_action_y() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyActionY",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn golden_valley_camera_x() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          "x",
        ),
        () => @bridge.value(1792),
      )
    }),
    [],
  ).cast()
}

///|
fn golden_valley_camera_y() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          "y",
        ),
        () => @bridge.value(3200),
      )
    }),
    [],
  ).cast()
}

///|
fn golden_valley_camera_zoom() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          "z",
        ),
        () => {
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                  @bridge.value(640),
                  "<",
                ),
              ),
            ) {
            @bridge.value(0.34)
          } else if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                    @bridge.value(1100),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.global("globalThis"), "innerHeight"),
                      @bridge.value(800),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            @bridge.value(0.42)
          } else {
            @bridge.value(0.5)
          }
        },
      )
    }),
    [],
  ).cast()
}

///|
fn golden_focus_building_camera(world_x : Double, world_y : Double) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_world_x : @bridge.V, v_world_y : @bridge.V) => {
        let v_civic_zoom : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                @bridge.value(640),
                "<",
              ),
            ),
          ) {
          @bridge.value(0.34)
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                  @bridge.value(1100),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.global("globalThis"), "innerHeight"),
                    @bridge.value(800),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.value(0.42)
        } else {
          @bridge.value(0.5)
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            ),
            () => {
              @bridge.object([
                ("x", @bridge.value(1792)),
                ("y", @bridge.value(3200)),
                ("z", v_civic_zoom),
              ])
            },
          ),
        )
        |> ignore
        let v_camera : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        @bridge.put(
          v_camera,
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_world_x) - @bridge.number(v_world_y),
              ),
            ) *
            @bridge.number(@bridge.value(32)),
          ),
        )
        |> ignore
        @bridge.put(
          v_camera,
          "y",
          @bridge.value(
            @bridge.number(@bridge.add(v_world_x, v_world_y)) *
            @bridge.number(@bridge.value(16)),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_camera, "z"),
                @bridge.value(0.55),
                "<",
              ),
            ),
          ) {
          @bridge.put(v_camera, "z", @bridge.value(0.55)) |> ignore
        }
        @bridge.method_if(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
          [],
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(world_x), @bridge.value(world_y)],
    ),
  )
}

///|
fn prepare_golden_valley_canvas(id : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_id : @bridge.V) => {
        let v_compact : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_canvas : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [v_id],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_canvas))) {
          return @bridge.missing
        }
        let v_width : @bridge.V = @bridge.alternative(
          @bridge.alternative(@bridge.get(v_canvas, "clientWidth"), () => {
            @bridge.get(@bridge.global("globalThis"), "innerWidth")
          }),
          () => @bridge.value(1280),
        )
        let v_height : @bridge.V = @bridge.alternative(
          @bridge.alternative(@bridge.get(v_canvas, "clientHeight"), () => {
            @bridge.get(@bridge.global("globalThis"), "innerHeight")
          }),
          () => @bridge.value(720),
        )
        let v_map_canvas : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("map-lab-canvas"))),
          ) {
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "getElementById",
            [@bridge.value("energy-valley-canvas")],
          )
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_id, @bridge.value("energy-valley-canvas")),
            ),
          ) {
          v_canvas
        } else {
          @bridge.null_value
        }
        let v_projection : @bridge.V = @bridge.and_then(v_map_canvas, () => {
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
            "forCanvas",
            [v_map_canvas],
          )
        })
        v_compact.val = @bridge.and_then(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
            "compact",
          ),
          () => v_projection,
        )
        let v_dpr : @bridge.V = if @bridge.truth(v_compact.val) {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.alternative(
              @bridge.get(@bridge.global("globalThis"), "devicePixelRatio"),
              () => @bridge.value(1),
            ),
            @bridge.call(@bridge.global("Math"), "sqrt", [
              @bridge.value(
                @bridge.number(@bridge.value(921600)) /
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) * @bridge.number(v_height),
                  ),
                ),
              ),
            ]),
          ])
        } else {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(2),
            @bridge.alternative(
              @bridge.get(@bridge.global("globalThis"), "devicePixelRatio"),
              () => @bridge.value(1),
            ),
          ])
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_canvas, "width"),
                  @bridge.call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(v_width) * @bridge.number(v_dpr),
                    ),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_canvas, "height"),
                    @bridge.call(@bridge.global("Math"), "round", [
                      @bridge.value(
                        @bridge.number(v_height) * @bridge.number(v_dpr),
                      ),
                    ]),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(
            v_canvas,
            "width",
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(@bridge.number(v_width) * @bridge.number(v_dpr)),
            ]),
          )
          |> ignore
          @bridge.put(
            v_canvas,
            "height",
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(@bridge.number(v_height) * @bridge.number(v_dpr)),
            ]),
          )
          |> ignore
        }
        let v_owner : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_owner, "canvas"), v_canvas),
            ),
          ) {
          @bridge.put(v_owner, "pixelRatio", v_dpr) |> ignore
        }
        let v_context : @bridge.V = @bridge.call(v_canvas, "getContext", [
          @bridge.value("2d"),
        ])
        @bridge.method_if(v_context, "setTransform", [
          v_dpr,
          @bridge.value(
            @bridge.number(
              @bridge.alternative(@bridge.get(v_projection, "shear"), () => {
                @bridge.value(0)
              }),
            ) *
            @bridge.number(v_dpr),
          ),
          @bridge.value(0),
          v_dpr,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.alternative(@bridge.get(v_projection, "offset"), () => {
                @bridge.value(0)
              }),
            ) *
            @bridge.number(v_dpr),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(id)],
    ),
  )
}

///|
fn golden_canvas_benchmark_now() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "performance"),
          "now",
          [],
        ),
        () => @bridge.call(@bridge.global("Date"), "now", []),
      )
    }),
    [],
  ).cast()
}

///|
fn golden_canvas_record_full_paint(
  duration_ms : Double,
  chunk_count : Int32,
  visible_tile_visits : Int32,
  legacy_tile_visits : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_duration_ms : @bridge.V,
        v_chunk_count : @bridge.V,
        v_visible_tile_visits : @bridge.V,
        v_legacy_tile_visits : @bridge.V,
      ) => {
        let v_metrics : @bridge.V = @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRenderBenchmark",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyRenderBenchmark",
            ),
            () => {
              @bridge.object([
                ("fullPaints", @bridge.value(0)),
                ("fullPaintTotalMs", @bridge.value(0)),
                ("fullPaintMaxMs", @bridge.value(0)),
                ("dragCompositeFrames", @bridge.value(0)),
                ("dragCompositeTotalMs", @bridge.value(0)),
                ("dragCacheCaptures", @bridge.value(0)),
                ("dragCacheRefreshes", @bridge.value(0)),
                ("pointerMoves", @bridge.value(0)),
                ("coordinateUpdates", @bridge.value(0)),
              ])
            },
          ),
        )
        @bridge.put(
          v_metrics,
          "fullPaints",
          @bridge.add(@bridge.get(v_metrics, "fullPaints"), @bridge.value(1)),
        )
        |> ignore
        @bridge.put(
          v_metrics,
          "fullPaintTotalMs",
          @bridge.add(@bridge.get(v_metrics, "fullPaintTotalMs"), v_duration_ms),
        )
        |> ignore
        @bridge.put(v_metrics, "fullPaintLastMs", v_duration_ms) |> ignore
        @bridge.put(
          v_metrics,
          "fullPaintMaxMs",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.get(v_metrics, "fullPaintMaxMs"),
            v_duration_ms,
          ]),
        )
        |> ignore
        @bridge.put(v_metrics, "chunkCount", v_chunk_count) |> ignore
        @bridge.put(v_metrics, "visibleTileVisits", v_visible_tile_visits)
        |> ignore
        @bridge.put(v_metrics, "legacyTileVisits", v_legacy_tile_visits)
        |> ignore
        @bridge.put(
          v_metrics,
          "tileVisitReduction",
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(v_legacy_tile_visits, @bridge.value(0), ">"),
              ),
            ) {
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_visible_tile_visits) /
                  @bridge.number(v_legacy_tile_visits),
                ),
              ),
            )
          } else {
            @bridge.value(0)
          },
        )
        |> ignore
        let v_canvas : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [@bridge.value("energy-valley-canvas")],
        )
        if @bridge.truth(v_canvas) {
          @bridge.put(
            @bridge.get(v_canvas, "dataset"),
            "renderBenchmark",
            @bridge.call(@bridge.global("JSON"), "stringify", [v_metrics]),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(duration_ms),
        @bridge.value(chunk_count),
        @bridge.value(visible_tile_visits),
        @bridge.value(legacy_tile_visits),
      ],
    ),
  )
}

///|
fn golden_valley_canvas_width(id : String) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_id : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "getElementById",
            [v_id],
          ),
          "clientWidth",
        ),
        () => @bridge.value(1280),
      )
    }),
    [@bridge.value(id)],
  ).cast()
}

///|
fn golden_valley_canvas_height(id : String) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_id : @bridge.V) => {
      let v_c : @bridge.V = @bridge.method_if(
        @bridge.get(@bridge.global("globalThis"), "document"),
        "getElementById",
        [v_id],
      )
      return @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_c, "townProjection"), "h"),
          () => @bridge.get(v_c, "clientHeight"),
        ),
        () => @bridge.value(720),
      )
    }),
    [@bridge.value(id)],
  ).cast()
}

///|
fn golden_ctx_fill_style(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "fillStyle", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_stroke_style(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "strokeStyle", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_line_width(
  context : @dom.CanvasRenderingContext2D,
  value : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "lineWidth", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_global_alpha(
  context : @dom.CanvasRenderingContext2D,
  value : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "globalAlpha", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_font(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "font", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_text_align(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "textAlign", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_text_baseline(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(v_context, "textBaseline", v_value) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(value)],
    ),
  )
}

///|
fn golden_ctx_measure_text(
  context : @dom.CanvasRenderingContext2D,
  value : String,
) -> Double {
  @bridge.invoke(
    @bridge.value((v_context : @bridge.V, v_value : @bridge.V) => {
      @bridge.get(@bridge.call(v_context, "measureText", [v_value]), "width")
    }),
    [@bridge.value(context), @bridge.value(value)],
  ).cast()
}

///|
fn golden_draw_water_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  phase : Double,
  time : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_phase : @bridge.V,
        v_time : @bridge.V,
      ) => {
        @bridge.put(
          v_context,
          "fillStyle",
          if @bridge.truth(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownGoldenValleyCamera",
                ),
                "livingRoom",
              ),
            ) {
            @bridge.value("#319fc8")
          } else {
            @bridge.value("#72b9bd")
          },
        )
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyCamera",
                  ),
                  "livingRoom",
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_zoom, @bridge.value(0.55), "<"),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.value(
                        @bridge.number(v_phase) *
                        @bridge.number(@bridge.value(17)),
                      ),
                    ]),
                    @bridge.value(0.7),
                    "<",
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "clip", []) |> ignore
        let v_progress : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_time) * @bridge.number(@bridge.value(0.16)),
              ),
              @bridge.value(
                @bridge.number(v_phase) * @bridge.number(@bridge.value(0.11)),
              ),
            ),
          ) %
          @bridge.number(@bridge.value(1)),
        )
        let v_offset : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_progress) -
                  @bridge.number(@bridge.value(0.5)),
                ),
              ) *
              @bridge.number(@bridge.value(42)),
            ),
          ) *
          @bridge.number(v_zoom),
        )
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(235,252,244,0.22)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.8),
            @bridge.value(
              @bridge.number(@bridge.value(1.25)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.add(
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(17)) * @bridge.number(v_zoom),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_offset) * @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(v_offset) * @bridge.number(@bridge.value(0.32)),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "quadraticCurveTo", [
          v_sx,
          @bridge.add(
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(v_offset) * @bridge.number(@bridge.value(0.32)),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(1.5)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(@bridge.value(17)) * @bridge.number(v_zoom),
              ),
            ),
            @bridge.value(
              @bridge.number(v_offset) * @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(v_offset) * @bridge.number(@bridge.value(0.32)),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(phase),
        @bridge.value(time),
      ],
    ),
  )
}

///|
fn golden_draw_road_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  mask : Int32,
  major : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_mask : @bridge.V,
        v_major : @bridge.V,
      ) => {
        let v_north : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_east : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
            ),
          ),
        ])
        let v_south : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
            ),
          ),
        ])
        let v_west : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_north_far : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_east_far : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ),
        ])
        let v_south_far : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
              ),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ),
        ])
        let v_west_far : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_connections : @bridge.V = @bridge.list([
          @bridge.list([@bridge.value(1), v_north, v_north_far]),
          @bridge.list([@bridge.value(2), v_east, v_east_far]),
          @bridge.list([@bridge.value(4), v_south, v_south_far]),
          @bridge.list([@bridge.value(8), v_west, v_west_far]),
        ])
        let v_active : @bridge.V = @bridge.call(v_connections, "filter", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_612 : @bridge.V = arg_0
            let v_bit : @bridge.V = @bridge.get(group_612, "0")
            @bridge.bit_and(v_mask, v_bit)
          }),
        ])
        let v_trace_road : @bridge.V = @bridge.value(() => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_active, "length"), @bridge.value(2)),
              ),
            ) {
            let v_turning : @bridge.V = @bridge.and_then(
              @bridge.value(!@bridge.equal(v_mask, @bridge.value(5))),
              () => @bridge.value(!@bridge.equal(v_mask, @bridge.value(10))),
            )
            let v_from : @bridge.V = @bridge.get(
              @bridge.get(v_active, @bridge.text(@bridge.value(0))),
              @bridge.text(
                if @bridge.truth(v_turning) {
                  @bridge.value(2)
                } else {
                  @bridge.value(1)
                },
              ),
            )
            let v_to : @bridge.V = @bridge.get(
              @bridge.get(v_active, @bridge.text(@bridge.value(1))),
              @bridge.text(
                if @bridge.truth(v_turning) {
                  @bridge.value(2)
                } else {
                  @bridge.value(1)
                },
              ),
            )
            @bridge.call(v_context, "moveTo", [
              @bridge.get(v_from, @bridge.text(@bridge.value(0))),
              @bridge.get(v_from, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
            @bridge.call(v_context, "quadraticCurveTo", [
              v_sx,
              v_sy,
              @bridge.get(v_to, @bridge.text(@bridge.value(0))),
              @bridge.get(v_to, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
            return @bridge.missing
          }
          for item_978 in @bridge.entries(v_active) {
            let group_989 : @bridge.V = item_978
            let v_point : @bridge.V = @bridge.get(group_989, "1")
            @bridge.call(v_context, "moveTo", [v_sx, v_sy]) |> ignore
            @bridge.call(v_context, "lineTo", [
              @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              @bridge.get(v_point, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
          }
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          if @bridge.truth(v_major) {
            @bridge.value("#f5f2e9")
          } else {
            @bridge.value("#e7e5dd")
          },
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            if @bridge.truth(v_major) {
              @bridge.value(4.8)
            } else {
              @bridge.value(2.8)
            },
            @bridge.value(
              @bridge.number(
                if @bridge.truth(v_major) {
                  @bridge.value(21)
                } else {
                  @bridge.value(11.5)
                },
              ) *
              @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.invoke(v_trace_road, []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          if @bridge.truth(v_major) {
            @bridge.value("#62717d")
          } else {
            @bridge.value("#7a858d")
          },
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            if @bridge.truth(v_major) {
              @bridge.value(3.6)
            } else {
              @bridge.value(2)
            },
            @bridge.value(
              @bridge.number(
                if @bridge.truth(v_major) {
                  @bridge.value(16.5)
                } else {
                  @bridge.value(8.2)
                },
              ) *
              @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace_road, []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.65), ">=")),
          ) {
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(245,242,233,0.9)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              @bridge.value(
                @bridge.number(
                  if @bridge.truth(v_major) {
                    @bridge.value(1.35)
                  } else {
                    @bridge.value(0.9)
                  },
                ) *
                @bridge.number(v_zoom),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "setLineDash", [
            @bridge.list([
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(3),
                @bridge.value(
                  @bridge.number(@bridge.value(6)) * @bridge.number(v_zoom),
                ),
              ]),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(2.5),
                @bridge.value(
                  @bridge.number(@bridge.value(5)) * @bridge.number(v_zoom),
                ),
              ]),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_trace_road, []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(mask),
        @bridge.value(major),
      ],
    ),
  )
}

///|
fn golden_draw_bridge_detail(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  mask : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_mask : @bridge.V,
      ) => {
        let v_north_south : @bridge.V = @bridge.add(
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.bit_and(v_mask, @bridge.value(1)),
            ]),
          ]),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.bit_and(v_mask, @bridge.value(4)),
            ]),
          ]),
        )
        let v_east_west : @bridge.V = @bridge.add(
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.bit_and(v_mask, @bridge.value(2)),
            ]),
          ]),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.bit_and(v_mask, @bridge.value(8)),
            ]),
          ]),
        )
        let v_along_north_south : @bridge.V = @bridge.value(
          @bridge.compare(v_north_south, v_east_west, ">="),
        )
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(
            if @bridge.truth(v_along_north_south) {
              @bridge.value(-@bridge.number(@bridge.value(16)))
            } else {
              @bridge.value(16)
            },
          ) *
          @bridge.number(v_zoom),
        )
        let v_from : @bridge.V = @bridge.list([
          @bridge.value(@bridge.number(v_sx) - @bridge.number(v_dx)),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_sy) - @bridge.number(v_dy)),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_to : @bridge.V = @bridge.list([
          @bridge.add(v_sx, v_dx),
          @bridge.value(
            @bridge.number(@bridge.add(v_sy, v_dy)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_length : @bridge.V = @bridge.alternative(
          @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.value(
              @bridge.number(@bridge.get(v_to, @bridge.text(@bridge.value(0)))) -
              @bridge.number(
                @bridge.get(v_from, @bridge.text(@bridge.value(0))),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_to, @bridge.text(@bridge.value(1)))) -
              @bridge.number(
                @bridge.get(v_from, @bridge.text(@bridge.value(1))),
              ),
            ),
          ]),
          () => @bridge.value(1),
        )
        let v_nx : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_to, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(
                    @bridge.get(v_from, @bridge.text(@bridge.value(1))),
                  ),
                ),
              ),
            ),
          ) /
          @bridge.number(v_length),
        )
        let v_ny : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_to, @bridge.text(@bridge.value(0)))) -
              @bridge.number(
                @bridge.get(v_from, @bridge.text(@bridge.value(0))),
              ),
            ),
          ) /
          @bridge.number(v_length),
        )
        let v_trace : @bridge.V = @bridge.value((v_offset : @bridge.V) => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.add(
              @bridge.get(v_from, @bridge.text(@bridge.value(0))),
              @bridge.value(@bridge.number(v_nx) * @bridge.number(v_offset)),
            ),
            @bridge.add(
              @bridge.get(v_from, @bridge.text(@bridge.value(1))),
              @bridge.value(@bridge.number(v_ny) * @bridge.number(v_offset)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.add(
              @bridge.get(v_to, @bridge.text(@bridge.value(0))),
              @bridge.value(@bridge.number(v_nx) * @bridge.number(v_offset)),
            ),
            @bridge.add(
              @bridge.get(v_to, @bridge.text(@bridge.value(1))),
              @bridge.value(@bridge.number(v_ny) * @bridge.number(v_offset)),
            ),
          ])
          |> ignore
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("butt")) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#405866"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(4.8),
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace, [@bridge.value(0)]) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#d4d3cc"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(3.8),
            @bridge.value(
              @bridge.number(@bridge.value(18)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace, [@bridge.value(0)]) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.65), ">=")),
          ) {
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(245,242,233,0.8)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              v_zoom,
            ]),
          )
          |> ignore
          @bridge.call(v_context, "setLineDash", [
            @bridge.list([
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(3),
                @bridge.value(
                  @bridge.number(@bridge.value(6)) * @bridge.number(v_zoom),
                ),
              ]),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(2.5),
                @bridge.value(
                  @bridge.number(@bridge.value(5)) * @bridge.number(v_zoom),
                ),
              ]),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_trace, [@bridge.value(0)]) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#20a9d0"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.9),
            @bridge.value(
              @bridge.number(@bridge.value(1.65)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace, [
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(3.2),
            @bridge.value(
              @bridge.number(@bridge.value(9)) * @bridge.number(v_zoom),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.invoke(v_trace, [
          @bridge.value(
            -@bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(3.2),
                @bridge.value(
                  @bridge.number(@bridge.value(9)) * @bridge.number(v_zoom),
                ),
              ]),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(mask),
      ],
    ),
  )
}

///|
fn golden_draw_ground_detail(
  context : @dom.CanvasRenderingContext2D,
  terrain : String,
  sx : Double,
  sy : Double,
  zoom : Double,
  variation : Double,
  phase : Int32,
  civic_urban : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_terrain : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_variation : @bridge.V,
        v_phase : @bridge.V,
        v_civic_urban : @bridge.V,
      ) => {
        let v_shade : @bridge.V = @bridge.value((
          v_hex : @bridge.V,
          v_factor : @bridge.V,
        ) => {
          let v_n : @bridge.V = @bridge.call(
            @bridge.global("Number"),
            "parseInt",
            [
              @bridge.call(v_hex, "slice", [@bridge.value(1)]),
              @bridge.value(16),
            ],
          )
          let v_r : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(
                  @bridge.bit_and(
                    @bridge.shift(v_n, @bridge.value(16)),
                    @bridge.value(255),
                  ),
                ) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          let v_g : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(
                  @bridge.bit_and(
                    @bridge.shift(v_n, @bridge.value(8)),
                    @bridge.value(255),
                  ),
                ) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          let v_b : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(@bridge.bit_and(v_n, @bridge.value(255))) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          return @bridge.value(
            "rgb(" +
            @bridge.text(v_r) +
            "," +
            @bridge.text(v_g) +
            "," +
            @bridge.text(v_b) +
            ")",
          )
        })
        let v_diamond : @bridge.V = @bridge.value(() => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            v_sx,
            @bridge.value(
              @bridge.number(v_sy) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
                ),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
              ),
            ),
            v_sy,
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            v_sx,
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
                ),
              ),
            ),
            v_sy,
          ])
          |> ignore
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.missing
        })
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("grass"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.value("#acc68e"),
              @bridge.add(
                @bridge.value(0.98),
                @bridge.value(
                  @bridge.number(v_variation) *
                  @bridge.number(@bridge.value(0.025)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("meadow"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.value("#b2ca95"),
              @bridge.add(
                @bridge.value(0.98),
                @bridge.value(
                  @bridge.number(v_variation) *
                  @bridge.number(@bridge.value(0.025)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_zoom, @bridge.value(0.55), ">="),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.number(v_phase) %
                        @bridge.number(@bridge.value(7)),
                      ),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_context,
              "fillStyle",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_variation, @bridge.value(0.55), ">"),
                  ),
                ) {
                @bridge.value("#e5b840")
              } else {
                @bridge.value("#efb6bf")
              },
            )
            |> ignore
            let mut v_index : @bridge.V = @bridge.value(0)
            let mut first_1069 = true
            while true {
              if first_1069 {
                first_1069 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_index, @bridge.value(3), "<")),
                ) {
                break
              }
              let v_px : @bridge.V = @bridge.add(
                v_sx,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_index) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(3.2)),
                    ),
                  ) *
                  @bridge.number(v_zoom),
                ),
              )
              let v_py : @bridge.V = @bridge.add(
                v_sy,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(v_index) %
                                  @bridge.number(@bridge.value(2)),
                                ),
                              ) *
                              @bridge.number(@bridge.value(2)),
                            ),
                          ) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(1.5)),
                    ),
                  ) *
                  @bridge.number(v_zoom),
                ),
              )
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "arc", [
                v_px,
                v_py,
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0.65),
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) * @bridge.number(v_zoom),
                  ),
                ]),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "fill", []) |> ignore
            }
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("field"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.value("#b5ca68"),
              @bridge.add(
                @bridge.value(0.95),
                @bridge.value(
                  @bridge.number(v_variation) *
                  @bridge.number(@bridge.value(0.05)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.45), ">=")),
            ) {
            @bridge.call(v_context, "save", []) |> ignore
            @bridge.invoke(v_diamond, []) |> ignore
            @bridge.call(v_context, "clip", []) |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(71,118,75,0.34)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                @bridge.value(
                  @bridge.number(@bridge.value(1.1)) * @bridge.number(v_zoom),
                ),
              ]),
            )
            |> ignore
            {
              let mut v_row : @bridge.V = @bridge.value(
                -@bridge.number(@bridge.value(1)),
              )
              let mut first_1688 = true
              while true {
                if first_1688 {
                  first_1688 = false
                } else {
                  ({
                    v_row = @bridge.add(v_row, @bridge.value(1))
                    v_row
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_row, @bridge.value(1), "<="),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_context, "beginPath", []) |> ignore
                @bridge.call(v_context, "moveTo", [
                  @bridge.value(
                    @bridge.number(v_sx) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(32)) *
                        @bridge.number(v_zoom),
                      ),
                    ),
                  ),
                  @bridge.add(
                    v_sy,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_row) *
                          @bridge.number(@bridge.value(6)),
                        ),
                      ) *
                      @bridge.number(v_zoom),
                    ),
                  ),
                ])
                |> ignore
                @bridge.call(v_context, "lineTo", [
                  @bridge.add(
                    v_sx,
                    @bridge.value(
                      @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
                    ),
                  ),
                  @bridge.add(
                    v_sy,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_row) *
                          @bridge.number(@bridge.value(6)),
                        ),
                      ) *
                      @bridge.number(v_zoom),
                    ),
                  ),
                ])
                |> ignore
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
            @bridge.call(v_context, "restore", []) |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("wetland"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.value("#79b768"),
              @bridge.add(
                @bridge.value(0.95),
                @bridge.value(
                  @bridge.number(v_variation) *
                  @bridge.number(@bridge.value(0.05)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.call(v_context, "save", []) |> ignore
          @bridge.invoke(v_diamond, []) |> ignore
          @bridge.call(v_context, "clip", []) |> ignore
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.value("rgba(39,152,194,0.48)"),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_variation) -
                        @bridge.number(@bridge.value(0.5)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(16)),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_variation) -
                        @bridge.number(@bridge.value(0.5)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(5)),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(12)) * @bridge.number(v_zoom),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(3.2)) * @bridge.number(v_zoom),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.55), ">=")),
            ) {
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(71,118,75,0.72)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                v_zoom,
              ]),
            )
            |> ignore
            let mut v_reed : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(1)),
            )
            let mut first_2516 = true
            while true {
              if first_2516 {
                first_2516 = false
              } else {
                ({
                  v_reed = @bridge.add(v_reed, @bridge.value(1))
                  v_reed
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_reed, @bridge.value(1), "<=")),
                ) {
                break
              }
              let v_rx : @bridge.V = @bridge.add(
                v_sx,
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_reed) *
                        @bridge.number(@bridge.value(6)),
                      ),
                      @bridge.value(
                        @bridge.number(v_variation) *
                        @bridge.number(@bridge.value(3)),
                      ),
                    ),
                  ) *
                  @bridge.number(v_zoom),
                ),
              )
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "moveTo", [
                v_rx,
                @bridge.add(
                  v_sy,
                  @bridge.value(
                    @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "lineTo", [
                @bridge.add(
                  v_rx,
                  @bridge.value(
                    @bridge.number(@bridge.value(1.2)) * @bridge.number(v_zoom),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_sy) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2.5)) *
                      @bridge.number(v_zoom),
                    ),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
          @bridge.call(v_context, "restore", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("forest"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.value("#a4bf86"),
              @bridge.add(
                @bridge.value(0.98),
                @bridge.value(
                  @bridge.number(v_variation) *
                  @bridge.number(@bridge.value(0.025)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("urban"))),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            if @bridge.truth(v_civic_urban) {
              @bridge.value("#e1ded4")
            } else {
              @bridge.value("#d4d3cc")
            },
          )
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_terrain, @bridge.value("plaza"))),
          ) {
          @bridge.put(v_context, "fillStyle", @bridge.value("#ede5d4"))
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.62), ">=")),
            ) {
            @bridge.call(v_context, "save", []) |> ignore
            @bridge.invoke(v_diamond, []) |> ignore
            @bridge.call(v_context, "clip", []) |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(91,111,120,0.16)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.6),
                v_zoom,
              ]),
            )
            |> ignore
            {
              let mut v_offset : @bridge.V = @bridge.value(
                -@bridge.number(@bridge.value(16)),
              )
              let mut first_3580 = true
              while true {
                if first_3580 {
                  first_3580 = false
                } else {
                  ({
                    v_offset = @bridge.add(v_offset, @bridge.value(16))
                    v_offset
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_offset, @bridge.value(16), "<="),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_context, "beginPath", []) |> ignore
                @bridge.call(v_context, "moveTo", [
                  @bridge.value(
                    @bridge.number(v_sx) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(34)) *
                        @bridge.number(v_zoom),
                      ),
                    ),
                  ),
                  @bridge.add(
                    v_sy,
                    @bridge.value(
                      @bridge.number(v_offset) * @bridge.number(v_zoom),
                    ),
                  ),
                ])
                |> ignore
                @bridge.call(v_context, "lineTo", [
                  @bridge.add(
                    v_sx,
                    @bridge.value(
                      @bridge.number(@bridge.value(34)) * @bridge.number(v_zoom),
                    ),
                  ),
                  @bridge.add(
                    v_sy,
                    @bridge.value(
                      @bridge.number(v_offset) * @bridge.number(v_zoom),
                    ),
                  ),
                ])
                |> ignore
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
            @bridge.call(v_context, "restore", []) |> ignore
          }
        }
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(terrain),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(variation),
        @bridge.value(phase),
        @bridge.value(civic_urban),
      ],
    ),
  )
}

///|
fn golden_draw_background(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  hour : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_width : @bridge.V,
        v_height : @bridge.V,
        v_hour : @bridge.V,
      ) => {
        let v_progress : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_hour) - @bridge.number(@bridge.value(6)),
            ),
          ) /
          @bridge.number(@bridge.value(13)),
        )
        let v_daylight : @bridge.V = if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_progress, @bridge.value(0), "<=")),
              () => {
                @bridge.value(
                  @bridge.compare(v_progress, @bridge.value(1), ">="),
                )
              },
            ),
          ) {
          @bridge.value(0)
        } else {
          @bridge.call(@bridge.global("Math"), "sin", [
            @bridge.value(
              @bridge.number(v_progress) *
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ])
        }
        let v_gradient : @bridge.V = @bridge.call(
          v_context,
          "createLinearGradient",
          [@bridge.value(0), @bridge.value(0), @bridge.value(0), v_height],
        )
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_daylight, @bridge.value(0.5), ">")),
          ) {
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(0),
            @bridge.value("#8fd4eb"),
          ])
          |> ignore
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(1),
            @bridge.value("#d9eef0"),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.compare(v_daylight, @bridge.value(0.15), ">")),
          ) {
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(0),
            @bridge.value("#91b9d2"),
          ])
          |> ignore
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(1),
            @bridge.value("#d9d9cf"),
          ])
          |> ignore
        } else {
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(0),
            @bridge.value("#0b1026"),
          ])
          |> ignore
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(1),
            @bridge.value("#182238"),
          ])
          |> ignore
        }
        @bridge.put(v_context, "fillStyle", v_gradient) |> ignore
        @bridge.call(v_context, "fillRect", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          v_height,
        ])
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(width),
        @bridge.value(height),
        @bridge.value(hour),
      ],
    ),
  )
}

///|
fn golden_draw_day_night(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
  hour : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_width : @bridge.V,
        v_height : @bridge.V,
        v_hour : @bridge.V,
      ) => {
        let v_progress : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_hour) - @bridge.number(@bridge.value(6)),
            ),
          ) /
          @bridge.number(@bridge.value(13)),
        )
        let v_daylight : @bridge.V = if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_progress, @bridge.value(0), "<=")),
              () => {
                @bridge.value(
                  @bridge.compare(v_progress, @bridge.value(1), ">="),
                )
              },
            ),
          ) {
          @bridge.value(0)
        } else {
          @bridge.call(@bridge.global("Math"), "sin", [
            @bridge.value(
              @bridge.number(v_progress) *
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ])
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_daylight, @bridge.value(0), ">")),
              () => {
                @bridge.value(
                  @bridge.compare(v_daylight, @bridge.value(0.45), "<"),
                )
              },
            ),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.value(
              "rgba(229,184,64," +
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.value(0.08)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_daylight) /
                          @bridge.number(@bridge.value(0.45)),
                        ),
                      ),
                    ),
                  ),
                ),
              ) +
              ")",
            ),
          )
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(0),
            @bridge.value(0),
            v_width,
            v_height,
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_daylight, @bridge.value(0.5), "<")),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.value(
              "rgba(13,31,46," +
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.value(0.3)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_daylight) /
                          @bridge.number(@bridge.value(0.5)),
                        ),
                      ),
                    ),
                  ),
                ),
              ) +
              ")",
            ),
          )
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(0),
            @bridge.value(0),
            v_width,
            v_height,
          ])
          |> ignore
        }
        let v_radius : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "min", [v_width, v_height]),
          ) *
          @bridge.number(@bridge.value(0.42)),
        )
        let v_edge : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [v_width, v_height]),
          ) *
          @bridge.number(@bridge.value(0.75)),
        )
        let v_vignette : @bridge.V = @bridge.call(
          v_context,
          "createRadialGradient",
          [
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
            ),
            v_radius,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
            ),
            v_edge,
          ],
        )
        @bridge.call(v_vignette, "addColorStop", [
          @bridge.value(0),
          @bridge.value("rgba(0,0,0,0)"),
        ])
        |> ignore
        @bridge.call(v_vignette, "addColorStop", [
          @bridge.value(1),
          @bridge.value("rgba(24,48,59,0.12)"),
        ])
        |> ignore
        @bridge.put(v_context, "fillStyle", v_vignette) |> ignore
        @bridge.call(v_context, "fillRect", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          v_height,
        ])
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(width),
        @bridge.value(height),
        @bridge.value(hour),
      ],
    ),
  )
}

///|
fn golden_draw_iso_windows(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  height : Double,
  zoom : Double,
  columns : Int32,
  rows : Int32,
  lit_fraction : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_height : @bridge.V,
        v_zoom : @bridge.V,
        v_columns : @bridge.V,
        v_rows : @bridge.V,
        v_lit_fraction : @bridge.V,
      ) => {
        let v_scaled_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height) * @bridge.number(v_zoom)),
          ) /
          @bridge.number(@bridge.value(0.95)),
        )
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.34), "<")),
          ) {
          return @bridge.missing
        }
        let v_half_width : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
        )
        let v_half_height : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
        )
        let v_top_y : @bridge.V = @bridge.value(
          @bridge.number(v_sy) - @bridge.number(v_scaled_height),
        )
        let v_east_top : @bridge.V = @bridge.object([
          (
            "x",
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_width),
              ),
            ),
          ),
          (
            "y",
            @bridge.add(
              v_top_y,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_height),
              ),
            ),
          ),
        ])
        let v_south_top : @bridge.V = @bridge.object([
          (
            "x",
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_width),
              ),
            ),
          ),
          (
            "y",
            @bridge.add(
              v_top_y,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_height),
              ),
            ),
          ),
        ])
        let v_west_top : @bridge.V = @bridge.object([
          (
            "x",
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(v_half_width),
                ),
              ),
            ),
          ),
          (
            "y",
            @bridge.add(
              v_top_y,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) - @bridge.number(v_width),
                  ),
                ) *
                @bridge.number(v_half_height),
              ),
            ),
          ),
        ])
        let v_east : @bridge.V = @bridge.object([
          ("x", @bridge.get(v_east_top, "x")),
          ("y", @bridge.add(@bridge.get(v_east_top, "y"), v_scaled_height)),
        ])
        let v_south : @bridge.V = @bridge.object([
          ("x", @bridge.get(v_south_top, "x")),
          ("y", @bridge.add(@bridge.get(v_south_top, "y"), v_scaled_height)),
        ])
        let v_west : @bridge.V = @bridge.object([
          ("x", @bridge.get(v_west_top, "x")),
          ("y", @bridge.add(@bridge.get(v_west_top, "y"), v_scaled_height)),
        ])
        let v_lerp : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_value : @bridge.V,
        ) => {
          @bridge.object([
            (
              "x",
              @bridge.add(
                @bridge.get(v_a, "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "x")) -
                      @bridge.number(@bridge.get(v_a, "x")),
                    ),
                  ) *
                  @bridge.number(v_value),
                ),
              ),
            ),
            (
              "y",
              @bridge.add(
                @bridge.get(v_a, "y"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "y")) -
                      @bridge.number(@bridge.get(v_a, "y")),
                    ),
                  ) *
                  @bridge.number(v_value),
                ),
              ),
            ),
          ])
        })
        let v_hash : @bridge.V = @bridge.value((v_value : @bridge.V) => {
          let mut v_result : @bridge.V = @bridge.value(2166136261.0)
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            let mut first_942 = true
            while true {
              if first_942 {
                first_942 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_value, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              ({
                v_result = @bridge.bit_xor(
                  v_result,
                  @bridge.call(v_value, "charCodeAt", [v_index]),
                )
                v_result
              })
              |> ignore
              ({
                v_result = @bridge.call(@bridge.global("Math"), "imul", [
                  v_result,
                  @bridge.value(16777619),
                ])
                v_result
              })
              |> ignore
            }
          }
          return @bridge.value(
            @bridge.number(@bridge.unsigned_shift(v_result, @bridge.value(0))) /
            @bridge.number(@bridge.value(4294967296.0)),
          )
        })
        let v_draw_face : @bridge.V = @bridge.value((
          v_top_left : @bridge.V,
          v_top_right : @bridge.V,
          v_bottom_right : @bridge.V,
          v_bottom_left : @bridge.V,
          v_salt : @bridge.V,
        ) => {
          {
            let mut v_row : @bridge.V = @bridge.value(0)
            let mut first_1213 = true
            while true {
              if first_1213 {
                first_1213 = false
              } else {
                ({
                  v_row = @bridge.add(v_row, @bridge.value(1))
                  v_row
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_row, v_rows, "<")),
                ) {
                break
              }
              let mut v_column : @bridge.V = @bridge.value(0)
              let mut first_1261 = true
              while true {
                if first_1261 {
                  first_1261 = false
                } else {
                  ({
                    v_column = @bridge.add(v_column, @bridge.value(1))
                    v_column
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(@bridge.compare(v_column, v_columns, "<")),
                  ) {
                  break
                }
                let v_f0 : @bridge.V = @bridge.add(
                  @bridge.value(
                    @bridge.number(v_column) / @bridge.number(v_columns),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.12)) /
                    @bridge.number(v_columns),
                  ),
                )
                let v_f1 : @bridge.V = @bridge.value(
                  @bridge.number(@bridge.add(v_column, @bridge.value(0.62))) /
                  @bridge.number(v_columns),
                )
                let v_g0 : @bridge.V = @bridge.add(
                  @bridge.value(@bridge.number(v_row) / @bridge.number(v_rows)),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.18)) / @bridge.number(v_rows),
                  ),
                )
                let v_g1 : @bridge.V = @bridge.value(
                  @bridge.number(@bridge.add(v_row, @bridge.value(0.62))) /
                  @bridge.number(v_rows),
                )
                let v_at : @bridge.V = @bridge.value((
                  v_f : @bridge.V,
                  v_g : @bridge.V,
                ) => {
                  @bridge.invoke(v_lerp, [
                    @bridge.invoke(v_lerp, [v_top_left, v_top_right, v_f]),
                    @bridge.invoke(v_lerp, [v_bottom_left, v_bottom_right, v_f]),
                    v_g,
                  ])
                })
                let v_points : @bridge.V = @bridge.list([
                  @bridge.invoke(v_at, [v_f0, v_g0]),
                  @bridge.invoke(v_at, [v_f1, v_g0]),
                  @bridge.invoke(v_at, [v_f1, v_g1]),
                  @bridge.invoke(v_at, [v_f0, v_g1]),
                ])
                let v_value : @bridge.V = @bridge.invoke(v_hash, [
                  @bridge.value(
                    "" +
                    @bridge.text(v_salt) +
                    "-" +
                    @bridge.text(v_row) +
                    "-" +
                    @bridge.text(v_column) +
                    "",
                  ),
                ])
                let v_lit : @bridge.V = @bridge.value(
                  @bridge.compare(v_value, v_lit_fraction, "<"),
                )
                @bridge.put(
                  v_context,
                  "fillStyle",
                  if @bridge.truth(v_lit) {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.compare(
                            v_value,
                            @bridge.value(
                              @bridge.number(v_lit_fraction) *
                              @bridge.number(@bridge.value(0.7)),
                            ),
                            "<",
                          ),
                        ),
                      ) {
                      @bridge.value("#e5b840")
                    } else {
                      @bridge.value("#f2d88a")
                    }
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_value, @bridge.value(0.84), ">"),
                      ),
                    ) {
                    @bridge.value("#6aa6ba")
                  } else {
                    @bridge.value("#83bed0")
                  },
                )
                |> ignore
                @bridge.call(v_context, "beginPath", []) |> ignore
                @bridge.call(v_context, "moveTo", [
                  @bridge.get(
                    @bridge.get(v_points, @bridge.text(@bridge.value(0))),
                    "x",
                  ),
                  @bridge.get(
                    @bridge.get(v_points, @bridge.text(@bridge.value(0))),
                    "y",
                  ),
                ])
                |> ignore
                {
                  let mut v_index : @bridge.V = @bridge.value(1)
                  let mut first_2182 = true
                  while true {
                    if first_2182 {
                      first_2182 = false
                    } else {
                      ({
                        v_index = @bridge.add(v_index, @bridge.value(1))
                        v_index
                      })
                      |> ignore
                    }
                    if !@bridge.truth(
                        @bridge.value(
                          @bridge.compare(
                            v_index,
                            @bridge.get(v_points, "length"),
                            "<",
                          ),
                        ),
                      ) {
                      break
                    }
                    @bridge.call(v_context, "lineTo", [
                      @bridge.get(
                        @bridge.get(v_points, @bridge.text(v_index)),
                        "x",
                      ),
                      @bridge.get(
                        @bridge.get(v_points, @bridge.text(v_index)),
                        "y",
                      ),
                    ])
                    |> ignore
                  }
                }
                @bridge.call(v_context, "closePath", []) |> ignore
                @bridge.call(v_context, "fill", []) |> ignore
                @bridge.put(
                  v_context,
                  "strokeStyle",
                  @bridge.value("rgba(50,78,91,0.46)"),
                )
                |> ignore
                @bridge.put(
                  v_context,
                  "lineWidth",
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0.55),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.7)) *
                      @bridge.number(v_zoom),
                    ),
                  ]),
                )
                |> ignore
                @bridge.call(v_context, "stroke", []) |> ignore
                if @bridge.truth(@bridge.value(!@bridge.truth(v_lit))) {
                  @bridge.put(
                    v_context,
                    "strokeStyle",
                    @bridge.value("rgba(230,248,250,0.58)"),
                  )
                  |> ignore
                  @bridge.put(
                    v_context,
                    "lineWidth",
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(0.45),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.55)) *
                        @bridge.number(v_zoom),
                      ),
                    ]),
                  )
                  |> ignore
                  @bridge.call(v_context, "beginPath", []) |> ignore
                  @bridge.call(v_context, "moveTo", [
                    @bridge.get(
                      @bridge.get(v_points, @bridge.text(@bridge.value(0))),
                      "x",
                    ),
                    @bridge.get(
                      @bridge.get(v_points, @bridge.text(@bridge.value(0))),
                      "y",
                    ),
                  ])
                  |> ignore
                  @bridge.call(v_context, "lineTo", [
                    @bridge.get(
                      @bridge.get(v_points, @bridge.text(@bridge.value(1))),
                      "x",
                    ),
                    @bridge.get(
                      @bridge.get(v_points, @bridge.text(@bridge.value(1))),
                      "y",
                    ),
                  ])
                  |> ignore
                  @bridge.call(v_context, "stroke", []) |> ignore
                }
              }
            }
          }
          @bridge.missing
        })
        @bridge.invoke(v_draw_face, [
          v_west_top,
          v_south_top,
          v_south,
          v_west,
          @bridge.value(1),
        ])
        |> ignore
        @bridge.invoke(v_draw_face, [
          v_east_top,
          v_south_top,
          v_south,
          v_east,
          @bridge.value(7),
        ])
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(height),
        @bridge.value(zoom),
        @bridge.value(columns),
        @bridge.value(rows),
        @bridge.value(lit_fraction),
      ],
    ),
  )
}

///|
fn golden_math_sin(value : Double) -> Double {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      @bridge.call(@bridge.global("Math"), "sin", [v_value])
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
fn golden_animation_seconds() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.get(
            @bridge.put(
              @bridge.global("globalThis"),
              "__townReducedMotion",
              @bridge.or_else(
                @bridge.get(@bridge.global("globalThis"), "__townReducedMotion"),
                () => {
                  @bridge.method_if(
                    @bridge.global("globalThis"),
                    "matchMedia",
                    [@bridge.value("(prefers-reduced-motion: reduce)")],
                  )
                },
              ),
            ),
            "matches",
          ),
        ) {
        @bridge.value(0)
      } else {
        @bridge.value(
          @bridge.number(
            @bridge.call(
              @bridge.get(@bridge.global("globalThis"), "performance"),
              "now",
              [],
            ),
          ) /
          @bridge.number(@bridge.value(1000)),
        )
      }
    }),
    [],
  ).cast()
}

///|
fn golden_prefers_reduced_motion() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.get(
          @bridge.put(
            @bridge.global("globalThis"),
            "__townReducedMotion",
            @bridge.or_else(
              @bridge.get(@bridge.global("globalThis"), "__townReducedMotion"),
              () => {
                @bridge.method_if(@bridge.global("globalThis"), "matchMedia", [
                  @bridge.value("(prefers-reduced-motion: reduce)"),
                ])
              },
            ),
          ),
          "matches",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn golden_draw_reference_building_shadow(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_zoom : @bridge.V,
      ) => {
        let v_rx : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) * @bridge.number(@bridge.value(32)),
                ),
              ) *
              @bridge.number(v_zoom),
            ),
          ) *
          @bridge.number(@bridge.value(0.82)),
        )
        let v_ry : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_depth) * @bridge.number(@bridge.value(16)),
                ),
              ) *
              @bridge.number(v_zoom),
            ),
          ) *
          @bridge.number(@bridge.value(0.82)),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(45,70,78,0.14)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "filter",
          @bridge.value(
            "blur(" +
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1.5),
                @bridge.value(
                  @bridge.number(@bridge.value(3.5)) * @bridge.number(v_zoom),
                ),
              ]),
            ) +
            "px)",
          ),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(10)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(7)) * @bridge.number(v_zoom),
            ),
          ),
          v_rx,
          v_ry,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(39,61,70,0.18)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.value(
            @bridge.number(v_rx) * @bridge.number(@bridge.value(0.92)),
          ),
          @bridge.value(
            @bridge.number(v_ry) * @bridge.number(@bridge.value(0.92)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(zoom),
      ],
    ),
  )
}

///|
fn golden_draw_reference_building_details(
  context : @dom.CanvasRenderingContext2D,
  style : String,
  name : String,
  world_x : Double,
  world_y : Double,
  width : Double,
  depth : Double,
  height : Double,
  viewport_width : Int32,
  viewport_height : Int32,
  time : Double,
  selected : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_style : @bridge.V,
        v_name : @bridge.V,
        v_tx : @bridge.V,
        v_ty : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_height0 : @bridge.V,
        v_vw : @bridge.V,
        v_vh : @bridge.V,
        v_time : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_center : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_civic_zoom : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                @bridge.value(640),
                "<",
              ),
            ),
          ) {
          @bridge.value(0.34)
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                  @bridge.value(1100),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.global("globalThis"), "innerHeight"),
                    @bridge.value(800),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.value(0.42)
        } else {
          @bridge.value(0.5)
        }
        let v_camera : @bridge.V = @bridge.or_else(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          () => {
            @bridge.object([
              ("x", @bridge.value(1792)),
              ("y", @bridge.value(3200)),
              ("z", v_civic_zoom),
            ])
          },
        )
        v_z.val = @bridge.get(v_camera, "z")
        let _v_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height0) * @bridge.number(v_z.val)),
          ) /
          @bridge.number(@bridge.value(0.95)),
        )
        let v_to_screen : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
        ) => {
          @bridge.object([
            (
              "x",
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_x) - @bridge.number(v_y),
                            ),
                          ) *
                          @bridge.number(@bridge.value(32)),
                        ),
                      ) -
                      @bridge.number(@bridge.get(v_camera, "x")),
                    ),
                  ) *
                  @bridge.number(v_z.val),
                ),
                @bridge.value(
                  @bridge.number(v_vw) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            (
              "y",
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_x, v_y)) *
                          @bridge.number(@bridge.value(16)),
                        ),
                      ) -
                      @bridge.number(@bridge.get(v_camera, "y")),
                    ),
                  ) *
                  @bridge.number(v_z.val),
                ),
                @bridge.value(
                  @bridge.number(v_vh) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          ])
        })
        let v_lerp : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_f : @bridge.V,
        ) => {
          @bridge.object([
            (
              "x",
              @bridge.add(
                @bridge.get(v_a, "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "x")) -
                      @bridge.number(@bridge.get(v_a, "x")),
                    ),
                  ) *
                  @bridge.number(v_f),
                ),
              ),
            ),
            (
              "y",
              @bridge.add(
                @bridge.get(v_a, "y"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "y")) -
                      @bridge.number(@bridge.get(v_a, "y")),
                    ),
                  ) *
                  @bridge.number(v_f),
                ),
              ),
            ),
          ])
        })
        let v_top : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_w : @bridge.V,
          v_d : @bridge.V,
          v_h : @bridge.V,
        ) => {
          let v_lift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_h) * @bridge.number(v_z.val)),
            ) /
            @bridge.number(@bridge.value(0.95)),
          )
          let v_up : @bridge.V = @bridge.value((v_point : @bridge.V) => {
            @bridge.object([
              ("x", @bridge.get(v_point, "x")),
              (
                "y",
                @bridge.value(
                  @bridge.number(@bridge.get(v_point, "y")) -
                  @bridge.number(v_lift),
                ),
              ),
            ])
          })
          let v__n : @bridge.V = @bridge.invoke(v_up, [
            @bridge.invoke(v_to_screen, [v_x, v_y]),
          ])
          let v__e : @bridge.V = @bridge.invoke(v_up, [
            @bridge.invoke(v_to_screen, [@bridge.add(v_x, v_w), v_y]),
          ])
          let v__s : @bridge.V = @bridge.invoke(v_up, [
            @bridge.invoke(v_to_screen, [
              @bridge.add(v_x, v_w),
              @bridge.add(v_y, v_d),
            ]),
          ])
          let v__w : @bridge.V = @bridge.invoke(v_up, [
            @bridge.invoke(v_to_screen, [v_x, @bridge.add(v_y, v_d)]),
          ])
          return @bridge.object([
            ("N", v__n),
            ("E", v__e),
            ("S", v__s),
            ("W", v__w),
            (
              "center",
              @bridge.object([
                (
                  "x",
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.get(v__n, "x"),
                            @bridge.get(v__e, "x"),
                          ),
                          @bridge.get(v__s, "x"),
                        ),
                        @bridge.get(v__w, "x"),
                      ),
                    ) /
                    @bridge.number(@bridge.value(4)),
                  ),
                ),
                (
                  "y",
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.get(v__n, "y"),
                            @bridge.get(v__e, "y"),
                          ),
                          @bridge.get(v__s, "y"),
                        ),
                        @bridge.get(v__w, "y"),
                      ),
                    ) /
                    @bridge.number(@bridge.value(4)),
                  ),
                ),
              ]),
            ),
          ])
        })
        let v_polygon : @bridge.V = @bridge.value((
          v_points : @bridge.V,
          v_fill : @bridge.V,
        ) => {
          @bridge.put(v_context, "fillStyle", v_fill) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              "x",
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              "y",
            ),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_1200 = true
            while true {
              if first_1200 {
                first_1200 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(@bridge.get(v_points, @bridge.text(v_i)), "x"),
                @bridge.get(@bridge.get(v_points, @bridge.text(v_i)), "y"),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.missing
        })
        let v_outline : @bridge.V = @bridge.value((
          v_points : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_color : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value("#405866")
          })
          @bridge.put(v_context, "strokeStyle", v_color) |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              @bridge.value(
                @bridge.number(@bridge.value(1.15)) * @bridge.number(v_z.val),
              ),
            ]),
          )
          |> ignore
          @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              "x",
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              "y",
            ),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_1589 = true
            while true {
              if first_1589 {
                first_1589 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(@bridge.get(v_points, @bridge.text(v_i)), "x"),
                @bridge.get(@bridge.get(v_points, @bridge.text(v_i)), "y"),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.missing
        })
        v_center.val = @bridge.invoke(v_to_screen, [
          @bridge.add(
            v_tx,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
          @bridge.add(
            v_ty,
            @bridge.value(
              @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_style, @bridge.value("market"))),
          ) {
          let v_colors : @bridge.V = @bridge.list([
            @bridge.value("#f5f2e9"),
            @bridge.value("#91c467"),
            @bridge.value("#ede5d4"),
            @bridge.value("#b8895b"),
          ])
          let mut v_index : @bridge.V = @bridge.value(0)
          let mut v_column : @bridge.V = @bridge.value(0)
          let mut first_1915 = true
          while true {
            if first_1915 {
              first_1915 = false
            } else {
              ({
                v_column = @bridge.add(v_column, @bridge.value(1))
                v_column
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_column, @bridge.value(2), "<")),
              ) {
              break
            }
            let mut v_row : @bridge.V = @bridge.value(0)
            let mut first_1969 = true
            while true {
              if first_1969 {
                first_1969 = false
              } else {
                ({
                  v_row = @bridge.add(v_row, @bridge.value(1))
                  v_row
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_row, @bridge.value(2), "<")),
                ) {
                break
              }
              let v_stall_width : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.15)),
              )
              let v_stall_depth : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(0.15)),
              )
              let v_roof : @bridge.V = @bridge.invoke(v_top, [
                @bridge.add(
                  @bridge.add(
                    v_tx,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_column) * @bridge.number(v_width),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.value(0.08),
                ),
                @bridge.add(
                  @bridge.add(
                    v_ty,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_row) * @bridge.number(v_depth),
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.value(0.08),
                ),
                v_stall_width,
                v_stall_depth,
                @bridge.value(6.65),
              ])
              @bridge.invoke(v_polygon, [
                @bridge.list([
                  @bridge.get(v_roof, "N"),
                  @bridge.get(v_roof, "E"),
                  @bridge.get(v_roof, "S"),
                  @bridge.get(v_roof, "W"),
                ]),
                @bridge.get(v_colors, @bridge.text(v_index)),
              ])
              |> ignore
              @bridge.invoke(v_outline, [
                @bridge.list([
                  @bridge.get(v_roof, "N"),
                  @bridge.get(v_roof, "E"),
                  @bridge.get(v_roof, "S"),
                  @bridge.get(v_roof, "W"),
                ]),
              ])
              |> ignore
              let v_start : @bridge.V = @bridge.invoke(v_lerp, [
                @bridge.get(v_roof, "N"),
                @bridge.get(v_roof, "W"),
                @bridge.value(0.5),
              ])
              let v_end : @bridge.V = @bridge.invoke(v_lerp, [
                @bridge.get(v_roof, "E"),
                @bridge.get(v_roof, "S"),
                @bridge.value(0.5),
              ])
              @bridge.put(
                v_context,
                "strokeStyle",
                @bridge.value("rgba(64,88,102,0.46)"),
              )
              |> ignore
              @bridge.put(
                v_context,
                "lineWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0.6),
                  v_z.val,
                ]),
              )
              |> ignore
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "moveTo", [
                @bridge.get(v_start, "x"),
                @bridge.get(v_start, "y"),
              ])
              |> ignore
              @bridge.call(v_context, "lineTo", [
                @bridge.get(v_end, "x"),
                @bridge.get(v_end, "y"),
              ])
              |> ignore
              @bridge.call(v_context, "stroke", []) |> ignore
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
          }
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_style, @bridge.value("hall"))),
              () => {
                @bridge.value(
                  @bridge.equal(v_style, @bridge.value("custom-hall")),
                )
              },
            ),
          ) {
          let v_landmark : @bridge.V = @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_name, "includes", [@bridge.value("市政")]),
              () => @bridge.call(v_name, "includes", [@bridge.value("知识")]),
            ),
            () => {
              @bridge.call(
                @bridge.call(v_name, "toLowerCase", []),
                "includes",
                [@bridge.value("moonbook")],
              )
            },
          )
          let v_roof : @bridge.V = @bridge.invoke(v_top, [
            v_tx,
            v_ty,
            v_width,
            v_depth,
            @bridge.add(
              v_height0,
              if @bridge.truth(v_landmark) {
                @bridge.value(3.2)
              } else {
                @bridge.value(1)
              },
            ),
          ])
          if @bridge.truth(v_landmark) {
            let v_spine_n : @bridge.V = @bridge.object([
              ("x", @bridge.get(@bridge.get(v_roof, "N"), "x")),
              (
                "y",
                @bridge.add(
                  @bridge.get(@bridge.get(v_roof, "N"), "y"),
                  @bridge.value(
                    @bridge.number(@bridge.value(2.2)) * @bridge.number(v_z.val),
                  ),
                ),
              ),
            ])
            let v_spine_s : @bridge.V = @bridge.object([
              ("x", @bridge.get(@bridge.get(v_roof, "S"), "x")),
              (
                "y",
                @bridge.add(
                  @bridge.get(@bridge.get(v_roof, "S"), "y"),
                  @bridge.value(
                    @bridge.number(@bridge.value(2.2)) * @bridge.number(v_z.val),
                  ),
                ),
              ),
            ])
            let v_outer_w : @bridge.V = @bridge.object([
              ("x", @bridge.get(@bridge.get(v_roof, "W"), "x")),
              (
                "y",
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.get(v_roof, "W"), "y")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(4.2)) *
                      @bridge.number(v_z.val),
                    ),
                  ),
                ),
              ),
            ])
            let v_outer_e : @bridge.V = @bridge.object([
              ("x", @bridge.get(@bridge.get(v_roof, "E"), "x")),
              (
                "y",
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.get(v_roof, "E"), "y")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(4.2)) *
                      @bridge.number(v_z.val),
                    ),
                  ),
                ),
              ),
            ])
            let v_left_page : @bridge.V = @bridge.list([
              v_spine_n, v_outer_w, v_spine_s,
            ])
            let v_right_page : @bridge.V = @bridge.list([
              v_spine_n, v_outer_e, v_spine_s,
            ])
            @bridge.invoke(v_polygon, [v_left_page, @bridge.value("#f5f2e9")])
            |> ignore
            @bridge.invoke(v_polygon, [v_right_page, @bridge.value("#ede5d4")])
            |> ignore
            @bridge.invoke(v_outline, [v_left_page]) |> ignore
            @bridge.invoke(v_outline, [v_right_page]) |> ignore
            @bridge.put(v_context, "strokeStyle", @bridge.value("#20a9d0"))
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                @bridge.value(
                  @bridge.number(@bridge.value(1.7)) * @bridge.number(v_z.val),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "moveTo", [
              @bridge.get(v_spine_n, "x"),
              @bridge.get(v_spine_n, "y"),
            ])
            |> ignore
            @bridge.call(v_context, "lineTo", [
              @bridge.get(v_spine_s, "x"),
              @bridge.get(v_spine_s, "y"),
            ])
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
          } else {
            let v_inset : @bridge.V = @bridge.call(
              @bridge.list([
                @bridge.get(v_roof, "N"),
                @bridge.get(v_roof, "E"),
                @bridge.get(v_roof, "S"),
                @bridge.get(v_roof, "W"),
              ]),
              "map",
              [
                @bridge.value((v_point : @bridge.V) => {
                  @bridge.invoke(v_lerp, [
                    v_point,
                    @bridge.get(v_roof, "center"),
                    @bridge.value(0.28),
                  ])
                }),
              ],
            )
            let v_maker : @bridge.V = @bridge.alternative(
              @bridge.alternative(
                @bridge.call(v_name, "includes", [@bridge.value("众创")]),
                () => {
                  @bridge.call(v_name, "includes", [@bridge.value("工坊")])
                },
              ),
              () => {
                @bridge.call(
                  @bridge.call(v_name, "toLowerCase", []),
                  "includes",
                  [@bridge.value("maker")],
                )
              },
            )
            let v_accent : @bridge.V = if @bridge.truth(v_maker) {
              @bridge.value("#b8895b")
            } else if @bridge.truth(
                @bridge.call(v_name, "includes", [@bridge.value("政策")]),
              ) {
              @bridge.value("#b96f52")
            } else {
              @bridge.value("#83bed0")
            }
            @bridge.invoke(v_polygon, [v_inset, v_accent]) |> ignore
            @bridge.invoke(v_outline, [v_inset]) |> ignore
          }
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_style, @bridge.value("home"))),
              () => {
                @bridge.value(
                  @bridge.equal(v_style, @bridge.value("custom-home")),
                )
              },
            ),
          ) {
          let v_first : @bridge.V = @bridge.invoke(v_top, [
            v_tx,
            v_ty,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
            v_depth,
            @bridge.value(
              @bridge.number(v_height0) * @bridge.number(@bridge.value(0.85)),
            ),
          ])
          let v_second : @bridge.V = @bridge.invoke(v_top, [
            @bridge.add(
              v_tx,
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.add(v_ty, @bridge.value(0.3)),
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_depth) - @bridge.number(@bridge.value(0.3)),
            ),
            v_height0,
          ])
          for item_4453 in @bridge.entries(@bridge.list([v_first, v_second])) {
            let v_roof : @bridge.V = item_4453
            let v_terrace : @bridge.V = @bridge.call(
              @bridge.list([
                @bridge.get(v_roof, "N"),
                @bridge.get(v_roof, "E"),
                @bridge.get(v_roof, "S"),
                @bridge.get(v_roof, "W"),
              ]),
              "map",
              [
                @bridge.value((v_point : @bridge.V) => {
                  @bridge.invoke(v_lerp, [
                    v_point,
                    @bridge.get(v_roof, "center"),
                    @bridge.value(0.3),
                  ])
                }),
              ],
            )
            @bridge.invoke(v_polygon, [v_terrace, @bridge.value("#6fa653")])
            |> ignore
            @bridge.invoke(v_outline, [v_terrace, @bridge.value("#47764b")])
            |> ignore
            @bridge.put(v_context, "strokeStyle", @bridge.value("#b8895b"))
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                @bridge.value(
                  @bridge.number(@bridge.value(1.5)) * @bridge.number(v_z.val),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "moveTo", [
              @bridge.get(@bridge.get(v_roof, "W"), "x"),
              @bridge.get(@bridge.get(v_roof, "W"), "y"),
            ])
            |> ignore
            @bridge.call(v_context, "lineTo", [
              @bridge.get(@bridge.get(v_roof, "S"), "x"),
              @bridge.get(@bridge.get(v_roof, "S"), "y"),
            ])
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_style, @bridge.value("garden"))),
          ) {
          let v_canopy : @bridge.V = @bridge.invoke(v_top, [
            @bridge.add(v_tx, @bridge.value(0.35)),
            @bridge.add(v_ty, @bridge.value(0.35)),
            @bridge.value(
              @bridge.number(v_width) - @bridge.number(@bridge.value(0.7)),
            ),
            @bridge.value(
              @bridge.number(v_depth) - @bridge.number(@bridge.value(0.7)),
            ),
            @bridge.value(13),
          ])
          let v_canopy_points : @bridge.V = @bridge.list([
            @bridge.get(v_canopy, "N"),
            @bridge.get(v_canopy, "E"),
            @bridge.get(v_canopy, "S"),
            @bridge.get(v_canopy, "W"),
          ])
          @bridge.put(v_context, "globalAlpha", @bridge.value(0.82)) |> ignore
          @bridge.invoke(v_polygon, [v_canopy_points, @bridge.value("#b9e2e5")])
          |> ignore
          @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          @bridge.invoke(v_outline, [v_canopy_points]) |> ignore
          let v_planter : @bridge.V = @bridge.call(v_canopy_points, "map", [
            @bridge.value((v_point : @bridge.V) => {
              @bridge.invoke(v_lerp, [
                v_point,
                @bridge.get(v_canopy, "center"),
                @bridge.value(0.38),
              ])
            }),
          ])
          @bridge.invoke(v_polygon, [v_planter, @bridge.value("#6fa653")])
          |> ignore
          @bridge.invoke(v_outline, [v_planter, @bridge.value("#47764b")])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_z.val, @bridge.value(0.5), ">=")),
            ) {
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(64,88,102,0.58)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.55),
                @bridge.value(
                  @bridge.number(@bridge.value(0.8)) * @bridge.number(v_z.val),
                ),
              ]),
            )
            |> ignore
            for
              item_5485 in @bridge.entries(
                @bridge.list([@bridge.value(0.33), @bridge.value(0.66)]),
              ) {
              let v_fraction : @bridge.V = item_5485
              let v_a : @bridge.V = @bridge.invoke(v_lerp, [
                @bridge.get(v_canopy, "N"),
                @bridge.get(v_canopy, "W"),
                v_fraction,
              ])
              let v_b : @bridge.V = @bridge.invoke(v_lerp, [
                @bridge.get(v_canopy, "E"),
                @bridge.get(v_canopy, "S"),
                v_fraction,
              ])
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "moveTo", [
                @bridge.get(v_a, "x"),
                @bridge.get(v_a, "y"),
              ])
              |> ignore
              @bridge.call(v_context, "lineTo", [
                @bridge.get(v_b, "x"),
                @bridge.get(v_b, "y"),
              ])
              |> ignore
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_style, @bridge.value("plaza"))),
          ) {
          let v_fx : @bridge.V = @bridge.get(v_center.val, "x")
          let v_fy : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_center.val, "y")) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(4)) * @bridge.number(v_z.val),
              ),
            ),
          )
          @bridge.put(v_context, "fillStyle", @bridge.value("#d4d3cc"))
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            v_fx,
            v_fy,
            @bridge.value(
              @bridge.number(@bridge.value(11)) * @bridge.number(v_z.val),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5.5)) * @bridge.number(v_z.val),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#405866"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              v_z.val,
            ]),
          )
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#2798c2"))
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            v_fx,
            @bridge.value(@bridge.number(v_fy) - @bridge.number(v_z.val)),
            @bridge.value(
              @bridge.number(@bridge.value(8.5)) * @bridge.number(v_z.val),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(4)) * @bridge.number(v_z.val),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_z.val, @bridge.value(0.42), ">=")),
            ) {
            let v_jet : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(5)) * @bridge.number(v_z.val),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(v_time) * @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ) *
                @bridge.number(v_z.val),
              ),
            )
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(226,248,252,0.9)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.7),
                @bridge.value(
                  @bridge.number(@bridge.value(1.2)) * @bridge.number(v_z.val),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "moveTo", [
              v_fx,
              @bridge.value(@bridge.number(v_fy) - @bridge.number(v_z.val)),
            ])
            |> ignore
            @bridge.call(v_context, "quadraticCurveTo", [
              @bridge.add(
                v_fx,
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_z.val),
                ),
              ),
              @bridge.value(@bridge.number(v_fy) - @bridge.number(v_jet)),
              @bridge.add(
                v_fx,
                @bridge.value(
                  @bridge.number(@bridge.value(5)) * @bridge.number(v_z.val),
                ),
              ),
              @bridge.value(@bridge.number(v_fy) - @bridge.number(v_z.val)),
            ])
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_style, @bridge.value("radar"))),
          ) {
          let v_roof : @bridge.V = @bridge.invoke(v_top, [
            v_tx,
            v_ty,
            v_width,
            v_depth,
            @bridge.value(
              @bridge.number(v_height0) * @bridge.number(@bridge.value(0.6)),
            ),
          ])
          let v_canopy : @bridge.V = @bridge.call(
            @bridge.list([
              @bridge.get(v_roof, "N"),
              @bridge.get(v_roof, "E"),
              @bridge.get(v_roof, "S"),
              @bridge.get(v_roof, "W"),
            ]),
            "map",
            [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.invoke(v_lerp, [
                  v_point,
                  @bridge.get(v_roof, "center"),
                  @bridge.value(0.22),
                ])
              }),
            ],
          )
          @bridge.invoke(v_polygon, [v_canopy, @bridge.value("#83bed0")])
          |> ignore
          @bridge.invoke(v_outline, [v_canopy]) |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#20a9d0"))
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            @bridge.get(@bridge.get(v_roof, "center"), "x"),
            @bridge.get(@bridge.get(v_roof, "center"), "y"),
            @bridge.value(
              @bridge.number(@bridge.value(4.2)) * @bridge.number(v_z.val),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#f5f2e9"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              v_z.val,
            ]),
          )
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_style, @bridge.value("tower"))),
              () => {
                @bridge.value(
                  @bridge.equal(v_style, @bridge.value("custom-tower")),
                )
              },
            ),
          ) {
          let v_roof : @bridge.V = @bridge.invoke(v_top, [
            @bridge.add(v_tx, @bridge.value(0.3)),
            v_ty,
            @bridge.value(
              @bridge.number(v_width) - @bridge.number(@bridge.value(0.3)),
            ),
            @bridge.value(0.6),
            @bridge.add(v_height0, @bridge.value(7.6)),
          ])
          let v_roof_points : @bridge.V = @bridge.list([
            @bridge.get(v_roof, "N"),
            @bridge.get(v_roof, "E"),
            @bridge.get(v_roof, "S"),
            @bridge.get(v_roof, "W"),
          ])
          @bridge.invoke(v_polygon, [v_roof_points, @bridge.value("#6fa653")])
          |> ignore
          @bridge.invoke(v_outline, [v_roof_points, @bridge.value("#47764b")])
          |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#20a9d0"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.8),
              @bridge.value(
                @bridge.number(@bridge.value(1.6)) * @bridge.number(v_z.val),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(@bridge.get(v_roof, "W"), "x"),
            @bridge.get(@bridge.get(v_roof, "W"), "y"),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(@bridge.get(v_roof, "N"), "x"),
            @bridge.get(@bridge.get(v_roof, "N"), "y"),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(@bridge.get(v_roof, "E"), "x"),
            @bridge.get(@bridge.get(v_roof, "E"), "y"),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        if @bridge.truth(v_selected) {
          let v_pulse : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_time) * @bridge.number(@bridge.value(4)),
                  ),
                ]),
                @bridge.value(1),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
          let v__n : @bridge.V = @bridge.invoke(v_to_screen, [v_tx, v_ty])
          let v__e : @bridge.V = @bridge.invoke(v_to_screen, [
            @bridge.add(v_tx, v_width),
            v_ty,
          ])
          let v__s : @bridge.V = @bridge.invoke(v_to_screen, [
            @bridge.add(v_tx, v_width),
            @bridge.add(v_ty, v_depth),
          ])
          let v__w : @bridge.V = @bridge.invoke(v_to_screen, [
            v_tx,
            @bridge.add(v_ty, v_depth),
          ])
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value(
              "rgba(229,184,64," +
              @bridge.text(
                @bridge.add(
                  @bridge.value(0.72),
                  @bridge.value(
                    @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.2)),
                  ),
                ),
              ) +
              ")",
            ),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(2.5)) * @bridge.number(v_z.val),
            ),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v__n, "x"),
            @bridge.get(v__n, "y"),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v__e, "x"),
            @bridge.get(v__e, "y"),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v__s, "x"),
            @bridge.get(v__s, "y"),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v__w, "x"),
            @bridge.get(v__w, "y"),
          ])
          |> ignore
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#20a9d0"))
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            @bridge.get(v_center.val, "x"),
            @bridge.value(
              @bridge.number(@bridge.get(v_center.val, "y")) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(9)) * @bridge.number(v_z.val),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(3.2)) * @bridge.number(v_z.val),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(style),
        @bridge.value(name),
        @bridge.value(world_x),
        @bridge.value(world_y),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(height),
        @bridge.value(viewport_width),
        @bridge.value(viewport_height),
        @bridge.value(time),
        @bridge.value(selected),
      ],
    ),
  )
}

///|
fn golden_reference_hash(value : String) -> Double {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      let mut v_hash : @bridge.V = @bridge.value(2166136261.0)
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_40 = true
        while true {
          if first_40 {
            first_40 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_value, "length"), "<"),
              ),
            ) {
            break
          }
          ({
            v_hash = @bridge.bit_xor(
              v_hash,
              @bridge.call(v_value, "charCodeAt", [v_index]),
            )
            v_hash
          })
          |> ignore
          ({
            v_hash = @bridge.call(@bridge.global("Math"), "imul", [
              v_hash,
              @bridge.value(16777619),
            ])
            v_hash
          })
          |> ignore
        }
      }
      return @bridge.value(
        @bridge.number(@bridge.unsigned_shift(v_hash, @bridge.value(0))) /
        @bridge.number(@bridge.value(4294967296.0)),
      )
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
fn golden_draw_reference_tree(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  seed : Double,
  time : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_seed : @bridge.V,
        v_time : @bridge.V,
      ) => {
        let mut v_zoom = v_zoom
        let v_shade : @bridge.V = @bridge.value((
          v_hex : @bridge.V,
          v_factor : @bridge.V,
        ) => {
          let v_n : @bridge.V = @bridge.call(
            @bridge.global("Number"),
            "parseInt",
            [
              @bridge.call(v_hex, "slice", [@bridge.value(1)]),
              @bridge.value(16),
            ],
          )
          let v_r : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @bridge.bit_and(
                    @bridge.shift(v_n, @bridge.value(16)),
                    @bridge.value(255),
                  ),
                ) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          let v_g : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @bridge.bit_and(
                    @bridge.shift(v_n, @bridge.value(8)),
                    @bridge.value(255),
                  ),
                ) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          let v_b : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(255),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.bit_and(v_n, @bridge.value(255))) *
                @bridge.number(v_factor),
              ),
            ]),
          ])
          return @bridge.value(
            "rgb(" +
            @bridge.text(@bridge.bit_or(v_r, @bridge.value(0))) +
            "," +
            @bridge.text(@bridge.bit_or(v_g, @bridge.value(0))) +
            "," +
            @bridge.text(@bridge.bit_or(v_b, @bridge.value(0))) +
            ")",
          )
        })
        let v_sway : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_time) *
                      @bridge.number(@bridge.value(0.7)),
                    ),
                    @bridge.value(
                      @bridge.number(v_seed) * @bridge.number(@bridge.value(20)),
                    ),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(0.35)),
            ),
          ) *
          @bridge.number(v_zoom),
        )
        ({
          v_zoom = @bridge.value(
            @bridge.number(v_zoom) * @bridge.number(@bridge.value(2.5)),
          )
          v_zoom
        })
        |> ignore
        let v_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(18),
              @bridge.value(
                @bridge.number(v_seed) * @bridge.number(@bridge.value(7)),
              ),
            ),
          ) *
          @bridge.number(v_zoom),
        )
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(45,70,78,0.14)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(v_sy, v_zoom),
          @bridge.value(
            @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(3.5)) * @bridge.number(v_zoom),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#8a6848"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.9),
            @bridge.value(
              @bridge.number(@bridge.value(2.2)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_sx, v_sy]) |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(v_sway) * @bridge.number(@bridge.value(0.3)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(0.45)),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        let v_lobes : @bridge.V = @bridge.list([
          @bridge.object([
            ("x", @bridge.value(-@bridge.number(@bridge.value(5.5)))),
            ("y", @bridge.value(-@bridge.number(@bridge.value(0.6)))),
            ("rx", @bridge.value(7.2)),
            ("ry", @bridge.value(5.8)),
            ("color", @bridge.value("#47764b")),
          ]),
          @bridge.object([
            ("x", @bridge.value(5.2)),
            ("y", @bridge.value(-@bridge.number(@bridge.value(1.4)))),
            ("rx", @bridge.value(7.5)),
            ("ry", @bridge.value(6)),
            ("color", @bridge.value("#6fa653")),
          ]),
          @bridge.object([
            ("x", @bridge.value(0)),
            ("y", @bridge.value(-@bridge.number(@bridge.value(6.8)))),
            ("rx", @bridge.value(8.2)),
            ("ry", @bridge.value(6.4)),
            ("color", @bridge.value("#91c467")),
          ]),
        ])
        for item_1240 in @bridge.entries(v_lobes) {
          let v_lobe : @bridge.V = item_1240
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.invoke(v_shade, [
              @bridge.get(v_lobe, "color"),
              @bridge.add(
                @bridge.value(0.96),
                @bridge.value(
                  @bridge.number(v_seed) * @bridge.number(@bridge.value(0.07)),
                ),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            @bridge.add(
              @bridge.add(v_sx, v_sway),
              @bridge.value(
                @bridge.number(@bridge.get(v_lobe, "x")) *
                @bridge.number(v_zoom),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_sy) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_height) *
                    @bridge.number(@bridge.value(0.58)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_lobe, "y")) *
                @bridge.number(v_zoom),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_lobe, "rx")) * @bridge.number(v_zoom),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_lobe, "ry")) * @bridge.number(v_zoom),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(47,83,53,0.7)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.55),
              @bridge.value(
                @bridge.number(@bridge.value(0.8)) * @bridge.number(v_zoom),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(seed),
        @bridge.value(time),
      ],
    ),
  )
}

///|
fn golden_valley_agent_sprite_path(role : String, index : Int32) -> String {
  match role.to_lower() {
    "mayor" => "/tilemap/actors/mayor_walk_strip.png"
    "keeper" => "/tilemap/actors/keeper_walk_strip.png"
    "worker" => "/tilemap/actors/worker_walk_strip.png"
    "researcher" => "/tilemap/actors/researcher_walk_strip.png"
    _ => "/tilemap/actors/roster/resident_\{index.abs() % 64}_walk_strip.png"
  }
}

///|
fn golden_draw_sprite_agent(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  sprite_path : String,
  facing_left : Bool,
  bob : Double,
  work_color : String,
  activity_glyph : String,
  activity_label : String,
  preview : Bool,
  selected : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_sprite_path : @bridge.V,
        v_facing_left : @bridge.V,
        v_bob : @bridge.V,
        v_work_color : @bridge.V,
        v_activity_glyph : @bridge.V,
        v_activity_label : @bridge.V,
        v_preview : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenAgentSprites",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenAgentSprites",
            ),
            () => @bridge.construct(@bridge.global("Map"), []),
          ),
        )
        |> ignore
        let v_cache : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenAgentSprites",
        )
        let mut v_sprite : @bridge.V = @bridge.call(v_cache, "get", [
          v_sprite_path,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_sprite))) {
          let v_image : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
          ({
            v_sprite = @bridge.object([
              ("image", v_image),
              ("ready", @bridge.value(false)),
              ("failed", @bridge.value(false)),
            ])
            v_sprite
          })
          |> ignore
          @bridge.call(v_cache, "set", [v_sprite_path, v_sprite]) |> ignore
          @bridge.put(v_image, "decoding", @bridge.value("async")) |> ignore
          @bridge.put(
            v_image,
            "onload",
            @bridge.value(() => {
              @bridge.put(v_sprite, "ready", @bridge.value(true)) |> ignore
              let v_owner : @bridge.V = @bridge.get(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyCanvasLifecycle",
              )
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_owner, "running"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "__moontownGoldenAgentSprites",
                        ),
                        v_cache,
                      ),
                    )
                  }),
                ) {
                @bridge.put(v_owner, "spritesDirty", @bridge.value(true))
                |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_image,
            "onerror",
            @bridge.value(() => {
              @bridge.put(v_sprite, "failed", @bridge.value(true)) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(v_image, "src", v_sprite_path) |> ignore
        }
        let v_height : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(82),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(20),
            @bridge.value(
              @bridge.number(@bridge.value(64)) * @bridge.number(v_zoom),
            ),
          ]),
        ])
        let v_shadow_width : @bridge.V = @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.27)),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(15,23,42,0.24)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          v_sx,
          @bridge.add(
            v_sy,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_zoom) * @bridge.number(@bridge.value(2)),
              ),
            ]),
          ),
          v_shadow_width,
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(2),
            @bridge.value(
              @bridge.number(v_height) * @bridge.number(@bridge.value(0.08)),
            ),
          ]),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        if @bridge.truth(v_selected) {
          @bridge.put(
            v_context,
            "fillStyle",
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyCamera",
                  ),
                  "livingRoom",
                ),
              ) {
              @bridge.value("rgba(255,249,226,.12)")
            } else {
              @bridge.value("rgba(251,191,36,0.14)")
            },
          )
          |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyCamera",
                  ),
                  "livingRoom",
                ),
              ) {
              @bridge.value("rgba(255,249,226,.9)")
            } else {
              @bridge.value("rgba(253,230,138,0.96)")
            },
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(2),
              @bridge.value(
                @bridge.number(v_zoom) * @bridge.number(@bridge.value(2.2)),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            v_sx,
            @bridge.add(
              v_sy,
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_zoom) * @bridge.number(@bridge.value(2)),
                ),
              ]),
            ),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(18),
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(0.38)),
              ),
            ]),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(7),
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(0.13)),
              ),
            ]),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        if @bridge.truth(v_preview) {
          let v_marker_radius : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(7),
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(0.22)),
              ),
            ],
          )
          let v_marker_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_sy) - @bridge.number(v_height)),
            ) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(4),
                @bridge.value(
                  @bridge.number(v_height) * @bridge.number(@bridge.value(0.08)),
                ),
              ]),
            ),
          )
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(221,214,254,0.96)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.25),
              @bridge.value(
                @bridge.number(v_zoom) * @bridge.number(@bridge.value(1.35)),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "setLineDash", [
            @bridge.list([@bridge.value(3), @bridge.value(2)]),
          ])
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            v_sx,
            @bridge.value(
              @bridge.number(v_marker_y) - @bridge.number(v_marker_radius),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.add(v_sx, v_marker_radius),
            v_marker_y,
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            v_sx,
            @bridge.add(v_marker_y, v_marker_radius),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.value(
              @bridge.number(v_sx) - @bridge.number(v_marker_radius),
            ),
            v_marker_y,
          ])
          |> ignore
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_activity_glyph, () => {
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.38), ">="))
            }),
          ) {
          let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_text : @bridge.V = if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.9), ">=")),
                () => v_activity_label,
              ),
            ) {
            v_activity_label
          } else {
            v_activity_glyph
          }
          let v_font_size : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.9), ">=")),
            ) {
            @bridge.value(10)
          } else {
            @bridge.value(12)
          }
          @bridge.put(
            v_context,
            "font",
            @bridge.add(
              @bridge.add(@bridge.value("700 "), v_font_size),
              @bridge.value(
                "px \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
              ),
            ),
          )
          |> ignore
          @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
          @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
          |> ignore
          v_width.val = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(18),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(92),
              @bridge.add(
                @bridge.get(
                  @bridge.call(v_context, "measureText", [v_text]),
                  "width",
                ),
                @bridge.value(12),
              ),
            ]),
          ])
          let v_bubble_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_sy) - @bridge.number(v_height)),
            ) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(9),
                @bridge.value(
                  @bridge.number(v_zoom) * @bridge.number(@bridge.value(12)),
                ),
              ]),
            ),
          )
          @bridge.put(
            v_context,
            "fillStyle",
            if @bridge.truth(v_preview) {
              @bridge.value("rgba(30,41,59,0.88)")
            } else {
              @bridge.value("rgba(2,6,23,0.92)")
            },
          )
          |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.alternative(v_work_color, () => {
              if @bridge.truth(v_preview) {
                @bridge.value("rgba(196,181,253,0.9)")
              } else {
                @bridge.value("rgba(125,211,252,0.9)")
              }
            }),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              v_zoom,
            ]),
          )
          |> ignore
          @bridge.call(v_context, "setLineDash", [
            if @bridge.truth(v_preview) {
              @bridge.list([@bridge.value(3), @bridge.value(2)])
            } else {
              @bridge.list([])
            },
          ])
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "roundRect", [
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width.val) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_bubble_y) - @bridge.number(@bridge.value(9)),
            ),
            v_width.val,
            @bridge.value(18),
            @bridge.value(8),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
          @bridge.put(
            v_context,
            "fillStyle",
            if @bridge.truth(v_preview) {
              @bridge.value("#ddd6fe")
            } else {
              @bridge.value("#e0f2fe")
            },
          )
          |> ignore
          @bridge.call(v_context, "fillText", [
            v_text,
            v_sx,
            @bridge.add(v_bubble_y, @bridge.value(0.5)),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_sprite, "ready"), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_sprite, "image"), "naturalWidth"),
                  @bridge.value(0),
                  ">",
                ),
              )
            }),
          ) {
          let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
          v_image.val = @bridge.get(v_sprite, "image")
          let v_frame_count : @bridge.V = @bridge.value(4)
          let v_frame_width : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_image.val, "naturalWidth")) /
            @bridge.number(v_frame_count),
          )
          let v_frame : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_bob) *
                        @bridge.number(@bridge.value(0.72)),
                      ),
                    ]),
                  ) %
                  @bridge.number(v_frame_count),
                ),
                v_frame_count,
              ),
            ) %
            @bridge.number(v_frame_count),
          )
          let v_width : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(v_frame_width),
              ),
            ) /
            @bridge.number(@bridge.get(v_image.val, "naturalHeight")),
          )
          let v_bob_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_bob) * @bridge.number(@bridge.value(0.5)),
                  ),
                ]),
              ]),
            ) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.5),
                v_zoom,
              ]),
            ),
          )
          @bridge.call(v_context, "translate", [
            v_sx,
            @bridge.value(@bridge.number(v_sy) - @bridge.number(v_bob_y)),
          ])
          |> ignore
          if @bridge.truth(v_facing_left) {
            @bridge.call(v_context, "scale", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ])
            |> ignore
          }
          @bridge.put(v_context, "imageSmoothingEnabled", @bridge.value(false))
          |> ignore
          @bridge.call(v_context, "drawImage", [
            v_image.val,
            @bridge.value(
              @bridge.number(v_frame) * @bridge.number(v_frame_width),
            ),
            @bridge.value(0),
            v_frame_width,
            @bridge.get(v_image.val, "naturalHeight"),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_width))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(-@bridge.number(v_height)),
            v_width,
            v_height,
          ])
          |> ignore
          if @bridge.truth(v_work_color) {
            @bridge.put(v_context, "fillStyle", v_work_color) |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "arc", [
              @bridge.value(
                @bridge.number(v_width) * @bridge.number(@bridge.value(0.42)),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_height))) *
                @bridge.number(@bridge.value(0.9)),
              ),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(2),
                @bridge.value(
                  @bridge.number(v_height) * @bridge.number(@bridge.value(0.08)),
                ),
              ]),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                @bridge.number(@bridge.value(2)),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "fill", []) |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(2,6,23,0.82)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_zoom) * @bridge.number(@bridge.value(1.4)),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(sprite_path),
        @bridge.value(facing_left),
        @bridge.value(bob),
        @bridge.value(work_color),
        @bridge.value(activity_glyph),
        @bridge.value(activity_label),
        @bridge.value(preview),
        @bridge.value(selected),
      ],
    ),
  )
}

///|
fn golden_screen_x(
  world_x : Double,
  world_y : Double,
  viewport_width : Int32,
) -> Double {
  ((world_x - world_y) * 32.0 - golden_valley_camera_x()) *
  golden_valley_camera_zoom() +
  viewport_width.to_double() / 2.0
}

///|
fn golden_screen_y(
  world_x : Double,
  world_y : Double,
  viewport_height : Int32,
) -> Double {
  ((world_x + world_y) * 16.0 - golden_valley_camera_y()) *
  golden_valley_camera_zoom() +
  viewport_height.to_double() / 2.0
}

///|
fn golden_diamond(
  context : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
) -> Unit {
  let half_width = 32.0 * golden_valley_camera_zoom()
  let half_height = 16.0 * golden_valley_camera_zoom()
  context.begin_path()
  context.move_to(x, y - half_height)
  context.line_to(x + half_width, y)
  context.line_to(x, y + half_height)
  context.line_to(x - half_width, y)
  context.close_path()
}

///|
/// The rank grid is presentation-only: an unavailable or invalid grid falls
/// back to the complete semantic graph, while UserDelta roads always remain
/// visible at every zoom. The complete native mesh stays semantic-only when a
/// curated grid is valid; revealing it at close zoom recreates the serpentine
/// extraction artifacts that the schematic is meant to replace.
fn golden_native_road_rank_visible(
  rank_code : String,
  custom : Bool,
  presentation_ready : Bool,
  zoom : Double,
) -> Bool {
  if custom || !presentation_ready {
    return true
  }
  match rank_code {
    "P" => true
    "S" => zoom >= 0.34
    "A" => zoom >= 0.58
    _ => false
  }
}

///|
fn golden_native_road_visible(
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
  zoom : Double,
) -> Bool {
  golden_native_road_rank_visible(
    reference_road_presentation_code_at(road.x, road.y),
    road.custom,
    presentation_ready,
    zoom,
  )
}

///|
/// Filter the semantic connection mask through the same LOD predicate as the
/// neighboring cells. This prevents visible corridors from sprouting stubs
/// toward local streets that are intentionally hidden at overview zoom.
fn golden_native_road_visible_mask(
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
  zoom : Double,
) -> Int32 {
  let directions = [(0, -1), (1, 0), (0, 1), (-1, 0)]
  let mut visible_mask = 0
  for index in 0..<directions.length() {
    let bit = 1 << index
    if (road.mask & bit) == 0 {
      continue
    }
    let (delta_x, delta_y) = directions[index]
    match roads.get(town_canvas_road_key(road.x + delta_x, road.y + delta_y)) {
      Some(neighbor) if golden_native_road_visible(
          neighbor, presentation_ready, zoom,
        ) => visible_mask = visible_mask | bit
      _ => ()
    }
  }
  visible_mask
}

///|
fn golden_native_road_major(
  road : TownCanvasRoadCell,
  presentation_ready : Bool,
) -> Bool {
  if !presentation_ready || road.custom {
    return road.road_class is @energy_valley_contract.Arterial
  }
  reference_road_presentation_code_at(road.x, road.y) == "P"
}

///|
/// The old-map base chooses terrain before any road detail, bridge deck,
/// building, label, or semantic hit area is overlaid. Preview mode shares this
/// exact decision so hiding those overlays cannot rewrite grass or parcels.
fn golden_canonical_old_map_road_visible(
  road : TownCanvasRoadCell?,
  authoritative_transport : Bool,
  presentation_ready : Bool,
) -> Bool {
  match road {
    Some(value) =>
      if authoritative_transport {
        value.custom
      } else {
        golden_native_road_visible(
          value,
          presentation_ready,
          golden_valley_camera_zoom(),
        )
      }
    None => true
  }
}

///|
fn golden_canonical_old_map_terrain(
  snapshot : @energy_valley_contract.TownSnapshot,
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell?,
  road_visible : Bool,
  authoritative_transport : Bool,
  x : Int32,
  y : Int32,
) -> String {
  if authoritative_transport || !road_visible {
    town_snapshot_canvas_transport_terrain(snapshot, roads, road, x, y)
  } else {
    town_snapshot_canvas_terrain(snapshot, road, x, y)
  }
}

///|
/// Paint only the canonical old-map terrain/pattern. Road detail and bridge
/// decks remain separate passes, allowing the authoring preview to omit them.
fn golden_draw_canonical_old_map_terrain(
  context : @dom.CanvasRenderingContext2D,
  terrain : String,
  sx : Double,
  sy : Double,
  variation : Double,
  x : Int32,
  y : Int32,
) -> Unit {
  golden_diamond(context, sx, sy)
  if town_paint_daylight_ground(
      context,
      terrain,
      sx,
      sy,
      golden_valley_camera_zoom(),
      x,
      y,
    ) {
    return
  }
  if terrain == "water" || terrain == "bridge" {
    golden_draw_water_detail(
      context,
      sx,
      sy,
      golden_valley_camera_zoom(),
      x.to_double() * 0.31 + y.to_double() * 0.57,
      golden_animation_seconds(),
    )
  } else if terrain == "road" {
    golden_draw_ground_detail(
      context,
      "urban",
      sx,
      sy,
      golden_valley_camera_zoom(),
      variation,
      x + y,
      false,
    )
  } else {
    golden_draw_ground_detail(
      context,
      terrain,
      sx,
      sy,
      golden_valley_camera_zoom(),
      variation,
      x + y,
      false,
    )
  }
}

///|
fn golden_draw_tile(
  context : @dom.CanvasRenderingContext2D,
  snapshot : @energy_valley_contract.TownSnapshot,
  roads : Map[String, TownCanvasRoadCell],
  authoritative_transport : Bool,
  presentation_ready : Bool,
  bridge_graphics_visible : Bool,
  terrain_override : String?,
  x : Int32,
  y : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let sx = golden_screen_x(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_width,
  )
  let sy = golden_screen_y(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_height,
  )
  if sx < -80.0 ||
    sx > viewport_width.to_double() + 80.0 ||
    sy < -80.0 ||
    sy > viewport_height.to_double() + 80.0 {
    return
  }
  let road = roads.get(town_canvas_road_key(x, y))
  let road_visible = golden_canonical_old_map_road_visible(
    road, authoritative_transport, presentation_ready,
  )
  // Hidden native roads retain their semantic identity for pathfinding and
  // placement, but recover neutral underlying terrain at this presentation LOD.
  let terrain = terrain_override.unwrap_or(
    golden_canonical_old_map_terrain(
      snapshot, roads, road, road_visible, authoritative_transport, x, y,
    ),
  )
  let variation = town_scene_ground_variation(x, y)
  golden_draw_canonical_old_map_terrain(
    context, terrain, sx, sy, variation, x, y,
  )
  match road {
    Some(value) if bridge_graphics_visible &&
      terrain == "bridge" &&
      road_visible =>
      golden_draw_bridge_detail(
        context,
        sx,
        sy,
        golden_valley_camera_zoom(),
        golden_native_road_visible_mask(
          roads,
          value,
          presentation_ready,
          golden_valley_camera_zoom(),
        ),
      )
    _ => ()
  }
}

///|
fn golden_draw_road_overlay_tile(
  context : @dom.CanvasRenderingContext2D,
  roads : Map[String, TownCanvasRoadCell],
  road : TownCanvasRoadCell?,
  presentation_ready : Bool,
  x : Int32,
  y : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let semantic_road = match road {
    Some(value) if !value.bridge &&
      golden_native_road_visible(
        value,
        presentation_ready,
        golden_valley_camera_zoom(),
      ) => value
    _ => return
  }
  let sx = golden_screen_x(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_width,
  )
  let sy = golden_screen_y(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_height,
  )
  if sx < -120.0 ||
    sx > viewport_width.to_double() + 120.0 ||
    sy < -120.0 ||
    sy > viewport_height.to_double() + 120.0 {
    return
  }
  golden_draw_road_detail(
    context,
    sx,
    sy,
    golden_valley_camera_zoom(),
    golden_native_road_visible_mask(
      roads,
      semantic_road,
      presentation_ready,
      golden_valley_camera_zoom(),
    ),
    golden_native_road_major(semantic_road, presentation_ready),
  )
}

///|
fn golden_draw_iso_box(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  height : Double,
  roof : String,
  left : String,
  right : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_height : @bridge.V,
        v_roof : @bridge.V,
        v_left : @bridge.V,
        v_right : @bridge.V,
      ) => {
        let v_civic_zoom : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                @bridge.value(640),
                "<",
              ),
            ),
          ) {
          @bridge.value(0.34)
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.global("globalThis"), "innerWidth"),
                  @bridge.value(1100),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.global("globalThis"), "innerHeight"),
                    @bridge.value(800),
                    "<",
                  ),
                )
              },
            ),
          ) {
          @bridge.value(0.42)
        } else {
          @bridge.value(0.5)
        }
        let v_camera : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          () => @bridge.object([("z", v_civic_zoom)]),
        )
        let v_zoom : @bridge.V = @bridge.get(v_camera, "z")
        let v_scaled_height : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height) * @bridge.number(v_zoom)),
          ) /
          @bridge.number(@bridge.value(0.95)),
        )
        let v_half_width : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
        )
        let v_half_height : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
        )
        let v_top_y : @bridge.V = @bridge.value(
          @bridge.number(v_sy) - @bridge.number(v_scaled_height),
        )
        let v_north : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_depth) - @bridge.number(v_width)),
              ) *
              @bridge.number(v_half_width),
            ),
          ),
          @bridge.value(
            @bridge.number(v_top_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_height),
              ),
            ),
          ),
        ])
        let v_east : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.add(v_width, v_depth)) *
              @bridge.number(v_half_width),
            ),
          ),
          @bridge.add(
            v_top_y,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_width) - @bridge.number(v_depth)),
              ) *
              @bridge.number(v_half_height),
            ),
          ),
        ])
        let v_south : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_width) - @bridge.number(v_depth)),
              ) *
              @bridge.number(v_half_width),
            ),
          ),
          @bridge.add(
            v_top_y,
            @bridge.value(
              @bridge.number(@bridge.add(v_width, v_depth)) *
              @bridge.number(v_half_height),
            ),
          ),
        ])
        let v_west : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_width),
              ),
            ),
          ),
          @bridge.add(
            v_top_y,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_depth) - @bridge.number(v_width)),
              ) *
              @bridge.number(v_half_height),
            ),
          ),
        ])
        let v_parse : @bridge.V = @bridge.value((v_hex : @bridge.V) => {
          let v_value : @bridge.V = @bridge.call(v_hex, "replace", [
            @bridge.value("#"),
            @bridge.value(""),
          ])
          let v_full : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_value, "length"), @bridge.value(3)),
              ),
            ) {
            @bridge.call(
              @bridge.call(
                @bridge.call(v_value, "split", [@bridge.value("")]),
                "map",
                [@bridge.value((v_ch : @bridge.V) => @bridge.add(v_ch, v_ch))],
              ),
              "join",
              [@bridge.value("")],
            )
          } else {
            v_value
          }
          return @bridge.list([
            @bridge.invoke(@bridge.global("parseInt"), [
              @bridge.call(v_full, "slice", [@bridge.value(0), @bridge.value(2)]),
              @bridge.value(16),
            ]),
            @bridge.invoke(@bridge.global("parseInt"), [
              @bridge.call(v_full, "slice", [@bridge.value(2), @bridge.value(4)]),
              @bridge.value(16),
            ]),
            @bridge.invoke(@bridge.global("parseInt"), [
              @bridge.call(v_full, "slice", [@bridge.value(4), @bridge.value(6)]),
              @bridge.value(16),
            ]),
          ])
        })
        let v_clamp : @bridge.V = @bridge.value((v_value : @bridge.V) => {
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(255),
              @bridge.call(@bridge.global("Math"), "round", [v_value]),
            ]),
          ])
        })
        let v_shade : @bridge.V = @bridge.value((
          v_hex : @bridge.V,
          v_amount : @bridge.V,
        ) => {
          let group_1290 : @bridge.V = @bridge.invoke(v_parse, [v_hex])
          let v_r : @bridge.V = @bridge.get(group_1290, "0")
          let v_g : @bridge.V = @bridge.get(group_1290, "1")
          let v_b : @bridge.V = @bridge.get(group_1290, "2")
          let v_lift : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_amount, @bridge.value(0), ">=")),
            ) {
            @bridge.value((v_channel : @bridge.V) => {
              @bridge.add(
                v_channel,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(255)) -
                      @bridge.number(v_channel),
                    ),
                  ) *
                  @bridge.number(v_amount),
                ),
              )
            })
          } else {
            @bridge.value((v_channel : @bridge.V) => {
              @bridge.value(
                @bridge.number(v_channel) *
                @bridge.number(@bridge.add(@bridge.value(1), v_amount)),
              )
            })
          }
          return @bridge.value(
            "rgb(" +
            @bridge.text(
              @bridge.invoke(v_clamp, [@bridge.invoke(v_lift, [v_r])]),
            ) +
            "," +
            @bridge.text(
              @bridge.invoke(v_clamp, [@bridge.invoke(v_lift, [v_g])]),
            ) +
            "," +
            @bridge.text(
              @bridge.invoke(v_clamp, [@bridge.invoke(v_lift, [v_b])]),
            ) +
            ")",
          )
        })
        let v_fill_poly : @bridge.V = @bridge.value((v_points : @bridge.V) => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_1626 = true
            while true {
              if first_1626 {
                first_1626 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_points, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(1)),
                ),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.missing
        })
        let v_left_face : @bridge.V = @bridge.list([
          v_west,
          v_south,
          @bridge.list([
            @bridge.get(v_south, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_south, @bridge.text(@bridge.value(1))),
              v_scaled_height,
            ),
          ]),
          @bridge.list([
            @bridge.get(v_west, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_west, @bridge.text(@bridge.value(1))),
              v_scaled_height,
            ),
          ]),
        ])
        @bridge.invoke(v_fill_poly, [v_left_face]) |> ignore
        @bridge.put(v_context, "fillStyle", v_left) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        let v_right_face : @bridge.V = @bridge.list([
          v_south,
          v_east,
          @bridge.list([
            @bridge.get(v_east, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_east, @bridge.text(@bridge.value(1))),
              v_scaled_height,
            ),
          ]),
          @bridge.list([
            @bridge.get(v_south, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_south, @bridge.text(@bridge.value(1))),
              v_scaled_height,
            ),
          ]),
        ])
        @bridge.invoke(v_fill_poly, [v_right_face]) |> ignore
        @bridge.put(v_context, "fillStyle", v_right) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        let v_roof_face : @bridge.V = @bridge.list([
          v_north, v_east, v_south, v_west,
        ])
        @bridge.invoke(v_fill_poly, [v_roof_face]) |> ignore
        @bridge.put(v_context, "fillStyle", v_roof) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.75),
            @bridge.value(
              @bridge.number(v_zoom) * @bridge.number(@bridge.value(1.25)),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(53,76,88,0.72)"),
        )
        |> ignore
        for
          item_2546 in @bridge.entries(
            @bridge.list([v_left_face, v_right_face, v_roof_face]),
          ) {
          let v_face : @bridge.V = item_2546
          @bridge.invoke(v_fill_poly, [v_face]) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.get(v_west, @bridge.text(@bridge.value(0))),
          @bridge.get(v_west, @bridge.text(@bridge.value(1))),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.get(v_north, @bridge.text(@bridge.value(0))),
          @bridge.get(v_north, @bridge.text(@bridge.value(1))),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.get(v_east, @bridge.text(@bridge.value(0))),
          @bridge.get(v_east, @bridge.text(@bridge.value(1))),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.invoke(v_shade, [v_roof, @bridge.value(0.24)]),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.65),
            v_zoom,
          ]),
        )
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(height),
        @bridge.value(roof),
        @bridge.value(left),
        @bridge.value(right),
      ],
    ),
  )
}

///|
fn golden_building_colors(style : String) -> (String, String, String) {
  match style {
    "tower" => ("#f5f2e9", "#83bed0", "#5f98ad")
    "custom-tower" => ("#e9f0ef", "#87b5bd", "#668f9b")
    "lab" => ("#f5f2e9", "#d4d3cc", "#83bed0")
    "custom-lab" => ("#ede5d4", "#c7b79f", "#75aabb")
    "hall" | "custom-hall" => ("#f5f2e9", "#d4d3cc", "#b9c7c7")
    "garden" => ("#91c467", "#6fa653", "#47764b")
    "home" => ("#f5f2e9", "#d7c9b4", "#b8895b")
    "custom-home" => ("#f1f0ea", "#bdced0", "#8caab0")
    "radar" => ("#f5f2e9", "#d4d3cc", "#83bed0")
    "market" => ("#ede5d4", "#b8895b", "#956a47")
    "plaza" => ("#f5f2e9", "#d4d3cc", "#b8b9b3")
    _ => ("#f5f2e9", "#d4d3cc", "#b7b8b2")
  }
}

///|
fn town_snapshot_place_work_status(
  snapshot : @energy_valley_contract.TownSnapshot,
  place_id : @energy_valley_contract.StableId,
) -> String {
  let mut rank = 0
  let mut status = ""
  for presence in snapshot.presences_at(place_id) {
    match snapshot.find_actor_profile(presence.actor_id) {
      Some(profile) if profile.source_kind
        is @energy_valley_contract.RuntimeEvidence => {
        let (candidate_rank, candidate_status) = match profile.state {
          @energy_valley_contract.ActorStateFailed => (7, "failed")
          @energy_valley_contract.ActorStateBlocked => (6, "blocked")
          @energy_valley_contract.ActorStateWaitingReview =>
            (5, "waiting_review")
          @energy_valley_contract.ActorStateActive => (4, "running")
          @energy_valley_contract.ActorStateAssigned => (3, "assigned")
          @energy_valley_contract.ActorStateCompleted => (2, "completed")
          @energy_valley_contract.ActorStateIdle => (1, "idle")
        }
        if candidate_rank > rank {
          rank = candidate_rank
          status = candidate_status
        }
      }
      _ => ()
    }
  }
  status
}

///|
fn golden_civic_hero_label(module_key : String?) -> Bool {
  match module_key {
    Some(value) =>
      match value {
        "town-shell"
        | "contest-express"
        | "resident-twins"
        | "ai-garden"
        | "social-square"
        | "research-ai-agents"
        | "physical-bridge" => true
        other if other.contains("transit") || other.contains("mobility") => true
        _ => false
      }
    None => false
  }
}

///|
fn golden_draw_building(
  context : @dom.CanvasRenderingContext2D,
  building : TownCanvasBuilding,
  selected : Bool,
  work_status : String,
  viewport_width : Int32,
  viewport_height : Int32,
  hour : Double,
) -> Unit {
  let center_x = building.x.to_double() + building.width.to_double() / 2.0
  let center_y = building.y.to_double() + building.depth.to_double() / 2.0
  let sx = golden_screen_x(center_x, center_y, viewport_width)
  let sy = golden_screen_y(center_x, center_y, viewport_height)
  let height = building.floors.to_double() * 24.7
  let (roof, left, right) = golden_building_colors(building.style)
  let zoom = golden_valley_camera_zoom()
  golden_draw_reference_building_shadow(
    context,
    sx,
    sy,
    building.width.to_double(),
    building.depth.to_double(),
    golden_valley_camera_zoom(),
  )
  // Landmark ownership wins even while its image is loading or unavailable;
  // an ambient skin must never flash underneath a canonical module. Only a
  // building with no landmark candidate may enter the bounded ambient pack.
  let authored_asset_path = if golden_spring_building_asset_visible(
      sx,
      sy,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
      viewport_width,
      viewport_height,
    ) {
    golden_spring_building_asset_path(building, zoom)
  } else {
    None
  }
  let authored_skin_drawn = match authored_asset_path {
    Some(asset_path) =>
      golden_draw_spring_civic_building_asset(
        context,
        asset_path,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        zoom,
        selected,
      )
    None => false
  }
  if !authored_skin_drawn {
    if building.style == "market" {
      for column in 0..<2 {
        for row in 0..<2 {
          let stall_x = building.x.to_double() +
            column.to_double() * building.width.to_double() / 2.0 +
            0.08
          let stall_y = building.y.to_double() +
            row.to_double() * building.depth.to_double() / 2.0 +
            0.08
          let stall_width = building.width.to_double() / 2.0 - 0.15
          let stall_depth = building.depth.to_double() / 2.0 - 0.15
          let stall_center_x = stall_x + stall_width / 2.0
          let stall_center_y = stall_y + stall_depth / 2.0
          golden_draw_iso_box(
            context,
            golden_screen_x(stall_center_x, stall_center_y, viewport_width),
            golden_screen_y(stall_center_x, stall_center_y, viewport_height),
            stall_width,
            stall_depth,
            6.65,
            "#f0ead8",
            "#c8bfa8",
            "#aaa28c",
          )
        }
      }
    } else if building.style == "home" || building.style == "custom-home" {
      let half_width = building.width.to_double() / 2.0
      let first_center_x = building.x.to_double() + half_width / 2.0
      let first_center_y = building.y.to_double() +
        building.depth.to_double() / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(first_center_x, first_center_y, viewport_width),
        golden_screen_y(first_center_x, first_center_y, viewport_height),
        half_width,
        building.depth.to_double(),
        height * 0.85,
        roof,
        left,
        right,
      )
      let second_depth = building.depth.to_double() - 0.3
      let second_center_x = building.x.to_double() +
        half_width +
        half_width / 2.0
      let second_center_y = building.y.to_double() + 0.3 + second_depth / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(second_center_x, second_center_y, viewport_width),
        golden_screen_y(second_center_x, second_center_y, viewport_height),
        half_width,
        second_depth,
        height,
        if building.style == "custom-home" {
          roof
        } else {
          "#f5f2e9"
        },
        if building.style == "custom-home" {
          left
        } else {
          "#d7c9b4"
        },
        if building.style == "custom-home" {
          right
        } else {
          "#b8895b"
        },
      )
    } else if building.style == "tower" || building.style == "custom-tower" {
      let rear_depth = building.depth.to_double() - 0.6
      let rear_center_x = building.x.to_double() +
        building.width.to_double() / 2.0
      let rear_center_y = building.y.to_double() + 0.6 + rear_depth / 2.0
      golden_draw_iso_box(
        context,
        golden_screen_x(rear_center_x, rear_center_y, viewport_width),
        golden_screen_y(rear_center_x, rear_center_y, viewport_height),
        building.width.to_double(),
        rear_depth,
        height,
        roof,
        left,
        right,
      )
      let front_width = building.width.to_double() - 0.3
      let front_center_x = building.x.to_double() + 0.3 + front_width / 2.0
      let front_center_y = building.y.to_double() + 0.3
      golden_draw_iso_box(
        context,
        golden_screen_x(front_center_x, front_center_y, viewport_width),
        golden_screen_y(front_center_x, front_center_y, viewport_height),
        front_width,
        0.6,
        height + 7.6,
        roof,
        left,
        right,
      )
    } else {
      let body_height = if building.style == "garden" {
        4.75
      } else if building.style == "plaza" {
        3.8
      } else if building.style == "radar" {
        height * 0.6
      } else {
        height
      }
      golden_draw_iso_box(
        context,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        body_height,
        roof,
        left,
        right,
      )
    }
    if building.style != "garden" &&
      building.style != "plaza" &&
      building.style != "market" {
      let columns = if building.width <= 3 {
        2
      } else if building.width <= 6 {
        3
      } else {
        4
      }
      let rows = if building.floors > 3 { 3 } else { building.floors }
      let lit_fraction = if hour < 6.0 || hour >= 19.0 { 0.62 } else { 0.0 }
      golden_draw_iso_windows(
        context,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        if building.style == "radar" {
          height * 0.6
        } else {
          height
        },
        golden_valley_camera_zoom(),
        columns,
        rows,
        lit_fraction,
      )
    }
    if building.style == "lab" || building.style == "custom-lab" {
      let first_center_x = building.x.to_double() +
        building.width.to_double() / 2.0
      let first_center_y = building.y.to_double() + 0.6
      golden_draw_iso_box(
        context,
        golden_screen_x(first_center_x, first_center_y, viewport_width),
        golden_screen_y(first_center_x, first_center_y, viewport_height),
        1.4,
        0.55,
        height + 2.2,
        "#83bed0",
        "#6897a6",
        "#507887",
      )
    }
    golden_draw_reference_building_details(
      context,
      building.style,
      building.name,
      building.x.to_double(),
      building.y.to_double(),
      building.width.to_double(),
      building.depth.to_double(),
      height,
      viewport_width,
      viewport_height,
      golden_animation_seconds(),
      selected,
    )
    if building.style == "garden" {
      let tree_x = building.x.to_double() + 0.5
      let tree_y = building.y.to_double() + building.depth.to_double() - 0.5
      golden_draw_reference_tree(
        context,
        golden_screen_x(tree_x, tree_y, viewport_width),
        golden_screen_y(tree_x, tree_y, viewport_height),
        golden_valley_camera_zoom() * 0.8,
        golden_reference_hash("civic-ai-garden-\{building.x}-\{building.y}"),
        golden_animation_seconds(),
      )
    }
  }
  let label_x = if authored_skin_drawn {
    sx
  } else if building.style == "tower" || building.style == "custom-tower" {
    let front_width = building.width.to_double() - 0.3
    golden_screen_x(
      building.x.to_double() + 0.3 + front_width / 2.0,
      building.y.to_double() + 0.3,
      viewport_width,
    )
  } else if building.style == "home" || building.style == "custom-home" {
    let half_width = building.width.to_double() / 2.0
    let second_depth = building.depth.to_double() - 0.3
    golden_screen_x(
      building.x.to_double() + half_width + half_width / 2.0,
      building.y.to_double() + 0.3 + second_depth / 2.0,
      viewport_width,
    )
  } else {
    sx
  }
  let top_center_y = if authored_skin_drawn {
    golden_spring_civic_building_top_y(
      sy,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
    )
  } else if building.style == "garden" {
    sy - 18.0 * zoom
  } else if building.style == "plaza" {
    sy - 14.0 * zoom
  } else if building.style == "market" {
    sy
  } else if building.style == "radar" {
    sy - height * 0.6 * zoom / 0.95
  } else if building.style == "tower" || building.style == "custom-tower" {
    sy - (height + 7.6) * zoom / 0.95
  } else {
    sy - height * zoom / 0.95
  }
  let font_size = if 11.0 * zoom < 10.0 { 10.0 } else { 11.0 * zoom }
  golden_ctx_font(
    context,
    "\{font_size}px \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
  )
  golden_ctx_text_align(context, "center")
  golden_ctx_text_baseline(context, "middle")
  let label_y = top_center_y - 14.0 * zoom
  let show_label = selected ||
    !work_status.is_empty() ||
    zoom >= 0.72 ||
    (zoom >= 0.42 && golden_civic_hero_label(building.module_key))
  if show_label {
    let label_width = golden_ctx_measure_text(context, building.name)
    golden_ctx_fill_style(context, "rgba(245,242,233,.94)")
    context.begin_path()
    context.round_rect(
      label_x - label_width / 2.0 - 6.0,
      label_y - 9.0,
      label_width + 12.0,
      16.0,
      8.0,
    )
    context.fill()
    golden_ctx_stroke_style(context, "rgba(64,88,102,.42)")
    golden_ctx_line_width(context, 0.8)
    context.stroke()
    golden_ctx_fill_style(context, "#334b57")
    context.fill_text(building.name, label_x, label_y)
  }
  if golden_policy_hall_publication_highlight(building.module_key) {
    golden_draw_policy_hall_publication_highlight(
      context,
      sx,
      sy,
      top_center_y,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
      golden_policy_hall_publication_badge(),
      selected,
      golden_prefers_reduced_motion(),
      golden_animation_seconds(),
    )
  }
  if !work_status.is_empty() {
    let color = golden_valley_work_status_color(work_status)
    let pulse = (golden_math_sin(golden_animation_seconds() * 4.5) + 1.0) / 2.0
    let beacon_y = top_center_y - 25.0 * zoom
    golden_ctx_fill_style(context, color)
    context.begin_path()
    context.arc(label_x, beacon_y, 3.2 * zoom, 0.0, 6.29)
    context.fill()
    if work_status == "running" ||
      work_status == "waiting_review" ||
      work_status == "blocked" {
      golden_ctx_stroke_style(context, color)
      golden_ctx_global_alpha(context, 0.25 + pulse * 0.4)
      golden_ctx_line_width(context, 1.3 * zoom)
      context.begin_path()
      context.arc(label_x, beacon_y, (6.0 + pulse * 5.0) * zoom, 0.0, 6.29)
      context.stroke()
      golden_ctx_global_alpha(context, 1.0)
    }
  }
}

///|
fn golden_draw_agents_at_depth(
  context : @dom.CanvasRenderingContext2D,
  agents : Array[GoldenValleyCanvasAgent],
  depth : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  for agent in agents {
    if (agent.x + agent.y + 0.45).floor().to_int() != depth {
      continue
    }
    let sx = golden_screen_x(agent.x, agent.y, viewport_width)
    let sy = golden_screen_y(agent.x, agent.y, viewport_height)
    if sx < -30.0 ||
      sx > viewport_width.to_double() + 30.0 ||
      sy < -30.0 ||
      sy > viewport_height.to_double() + 30.0 {
      continue
    }
    golden_draw_sprite_agent(
      context,
      sx,
      sy,
      if golden_valley_camera_zoom() < 0.32 {
        0.32
      } else {
        golden_valley_camera_zoom()
      },
      agent.sprite_path,
      agent.facing_left,
      agent.bob,
      agent.work_color,
      agent.activity_glyph,
      agent.activity_label,
      agent.preview,
      agent.selected,
    )
  }
}

///|
fn golden_draw_weather(
  context : @dom.CanvasRenderingContext2D,
  weather : EnergyWeather,
  tick : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  match weather {
    Sunny => ()
    Cloudy => {
      golden_ctx_fill_style(context, "rgba(91,107,125,.08)")
      context.fill_rect(
        0.0,
        0.0,
        viewport_width.to_double(),
        viewport_height.to_double(),
      )
    }
    Rain => {
      golden_ctx_stroke_style(context, "rgba(196,229,240,.38)")
      golden_ctx_line_width(context, 0.9)
      for index in 0..<80 {
        let x = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          281,
          viewport_width,
        )
        let y = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          283,
          viewport_height,
        )
        context.begin_path()
        context.move_to(x.to_double(), y.to_double())
        context.line_to(x.to_double() - 4.0, y.to_double() + 11.0)
        context.stroke()
      }
    }
    Snow => {
      golden_ctx_fill_style(context, "rgba(240,248,255,.58)")
      for index in 0..<58 {
        let x = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick / 2,
          293,
          viewport_width,
        )
        let y = energy_valley_variation(
          active_energy_valley_seed(),
          index,
          tick,
          307,
          viewport_height,
        )
        let size = 0.8 +
          energy_valley_variation(
            active_energy_valley_seed(),
            index,
            1,
            311,
            18,
          ).to_double() /
          10.0
        context.begin_path()
        context.arc(x.to_double(), y.to_double(), size, 0.0, 6.29)
        context.fill()
      }
    }
  }
}

///|
fn town_canvas_follow_position(view : TownCanvasViewState) -> (Double, Double)? {
  if !view.follow_enabled {
    return None
  }
  match view.player_motion {
    Some(motion) => {
      let elapsed = golden_animation_seconds() - motion.started_seconds
      if elapsed < 0.0 {
        return Some((motion.from_x, motion.from_y))
      }
      let walked = elapsed * player_walk_speed
      let total = player_path_length(motion.path)
      if walked >= total {
        Some(player_point_along(motion.path, total))
      } else {
        Some(player_point_along(motion.path, walked))
      }
    }
    None => view.player_idle_position
  }
}

///|
fn draw_golden_valley_canvas(
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
  street~ : Bool = false,
) -> Bool {
  let canvas_id = "energy-valley-canvas"
  match town_canvas_follow_position(view) {
    Some((x, y)) => golden_follow_camera(x, y)
    None => ()
  }
  prepare_golden_valley_canvas(canvas_id)
  let width = golden_valley_canvas_width(canvas_id)
  let height = golden_valley_canvas_height(canvas_id)
  match @canvas.get_context2d(canvas_id) {
    None => false
    Some(context) => {
      if wenyu_scene_default_requested() ||
        wenyu_gentle_ground_trial_requested() {
        draw_wenyu_gentle_ground_trial(
          context,
          snapshot,
          view,
          width,
          height,
          street~,
        )
        if street {
          street_project_entries(width, height)
        }
        return true
      }
      if view.intersection_preview &&
        reference_intersection_preview_graph_ready() {
        return draw_intersection_road_preview_frame(
          context, snapshot, view, width, height,
        )
      }
      let benchmark_started = golden_canvas_benchmark_now()
      context.clear_rect(0.0, 0.0, width.to_double(), height.to_double())
      let hour = view.hour
      golden_draw_background(context, width, height, hour)
      // Every spatial fact below is projected from the immutable snapshot
      // prepared by page orchestration. Canvas never runs world compilation.
      let ecosystem_town_snapshot = snapshot
      let canvas_roads = town_snapshot_canvas_roads(ecosystem_town_snapshot)
      let canvas_road_lookup = town_snapshot_canvas_road_lookup(canvas_roads)
      let canvas_cols = town_snapshot_canvas_cols(ecosystem_town_snapshot)
      let canvas_rows = town_snapshot_canvas_rows(ecosystem_town_snapshot)
      let canvas_installations = town_snapshot_installations_by_depth(
        ecosystem_town_snapshot,
      )
      let canvas_buildings = town_snapshot_canvas_buildings(
        ecosystem_town_snapshot,
      )
      let authoritative_transport = authoritative_energy_valley_transport_ready()
      let presentation_ready = !authoritative_transport &&
        reference_road_presentation_snapshot_ready()
      // Chunk traversal is presentation-only: each nested iteration still
      // resolves and draws one semantic tile. Culling whole off-screen chunks
      // avoids paying for the invisible majority of the 256 × 144 world.
      let visible_chunks = golden_canvas_visible_tile_chunks(
        canvas_cols,
        canvas_rows,
        width,
        height,
        golden_valley_camera_x(),
        golden_valley_camera_y(),
        golden_valley_camera_zoom(),
      )
      for chunk in visible_chunks {
        for y in chunk.min_y..<chunk.max_y {
          for x in chunk.min_x..<chunk.max_x {
            golden_draw_tile(
              context,
              ecosystem_town_snapshot,
              canvas_road_lookup,
              authoritative_transport,
              presentation_ready,
              true,
              None,
              x,
              y,
              width,
              height,
            )
          }
        }
      }
      if authoritative_transport {
        golden_draw_authoritative_energy_valley_transport_overlay(
          context, canvas_buildings, width, height,
        )
        // The OSM layer replaces only the immutable base presentation. Local
        // RoadTool deltas remain visible on top of it and keep their semantic
        // masks, paving, and pathfinding identity.
        for chunk in visible_chunks {
          for y in chunk.min_y..<chunk.max_y {
            for x in chunk.min_x..<chunk.max_x {
              let road = canvas_road_lookup.get(town_canvas_road_key(x, y))
              match road {
                Some(value) if town_canvas_road_overlay_visible_with_transport(
                    value, true,
                  ) =>
                  golden_draw_road_overlay_tile(
                    context, canvas_road_lookup, road, presentation_ready, x, y,
                    width, height,
                  )
                _ => ()
              }
            }
          }
        }
      } else {
        for chunk in visible_chunks {
          for y in chunk.min_y..<chunk.max_y {
            for x in chunk.min_x..<chunk.max_x {
              golden_draw_road_overlay_tile(
                context,
                canvas_road_lookup,
                canvas_road_lookup.get(town_canvas_road_key(x, y)),
                presentation_ready,
                x,
                y,
                width,
                height,
              )
            }
          }
        }
      }
      golden_draw_town_snapshot_metro_underlay(
        context,
        ecosystem_town_snapshot,
        view.metro_visible,
        width,
        height,
      )
      // Runtime and public-life overlays consume the same semantic frame.
      golden_draw_ecosystem_pedestrian_spurs(
        context, ecosystem_town_snapshot, width, height,
      )
      let canvas_building_work_statuses : Array[String] = []
      let canvas_building_status_tie_breaks : Array[String] = []
      for semantic_building in canvas_buildings {
        canvas_building_work_statuses.push(
          town_snapshot_place_work_status(
            ecosystem_town_snapshot,
            semantic_building.place_id,
          ),
        )
        canvas_building_status_tie_breaks.push(
          golden_status_pin_tie_break(
            semantic_building.module_key,
            semantic_building.place_id,
          ),
        )
      }
      let canvas_status_pin_indices = golden_status_pin_indices(
        canvas_building_work_statuses, canvas_building_status_tie_breaks,
      )
      golden_draw_selected_town_snapshot_relations(
        context,
        ecosystem_town_snapshot,
        view.selected_place_id,
        width,
        height,
      )
      golden_draw_active_ecosystem_exchanges(
        context, ecosystem_town_snapshot, width, height,
      )
      let agents = town_snapshot_canvas_agents(
        ecosystem_town_snapshot,
        golden_animation_seconds(),
        golden_prefers_reduced_motion(),
        view.selected_actor_id,
      )
      golden_begin_spring_civic_building_asset_frame()
      for depth in 0..<(canvas_cols + canvas_rows + 32) {
        match canvas_installations.get(depth) {
          Some(installations) =>
            golden_draw_town_snapshot_installations(
              context, installations, authoritative_transport, width, height, hour,
            )
          None => ()
        }
        golden_draw_agents_at_depth(context, agents, depth, width, height)
        for building_index, semantic_building in canvas_buildings {
          if semantic_building.x +
            semantic_building.y +
            semantic_building.width +
            semantic_building.depth ==
            depth {
            let selected = view.selected_place_id ==
              Some(semantic_building.place_id)
            let work_status = if canvas_status_pin_indices.contains(
                building_index,
              ) {
              canvas_building_work_statuses[building_index]
            } else {
              ""
            }
            golden_draw_building(
              context, semantic_building, selected, work_status, width, height, hour,
            )
            golden_draw_ecosystem_place_layer(
              context, ecosystem_town_snapshot, semantic_building, selected, width,
              height,
            )
          }
        }
      }
      golden_end_spring_civic_building_asset_frame()
      golden_draw_town_snapshot_metro_landmarks(
        context,
        ecosystem_town_snapshot,
        view.metro_visible,
        width,
        height,
      )
      golden_draw_weather(context, view.weather, view.tick, width, height)
      golden_draw_day_night(context, width, height, hour)
      golden_ctx_global_alpha(context, 1.0)
      // Intersection calibration is an authoring overlay on the accepted
      // MoonTown frame. It never replaces or mutates the map beneath it.
      if view.authoring_overlay &&
        energy_valley_intersection_reference_requested() {
        intersection_reference_draw_points(context, width, height)
      }
      let visible_tile_visits = golden_canvas_chunk_tile_count(visible_chunks) *
        2
      golden_canvas_record_full_paint(
        golden_canvas_benchmark_now() - benchmark_started,
        visible_chunks.length(),
        visible_tile_visits,
        canvas_cols * canvas_rows * 2,
      )
      // Publish pointer truth only after this exact semantic frame completed a
      // real draw. A queued-but-not-painted Model must never replace the frame
      // that remains visible to the user.
      golden_valley_accept_canvas_frame_with_runtime_eligibility(
        snapshot,
        view.runtime_agent_interaction_enabled,
      )
      true
    }
  }
}

///|
fn defer_unchanged_street_canvas(
  world : @energy_valley_contract.CompiledTownWorld,
  night : Bool,
) -> Bool {
  @bridge.invoke(
    @bridge.value((v_world : @bridge.V, v_night : @bridge.V) => {
      @bridge.value(
        @bridge.equal(
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "__townWheel"),
            "defer",
            [v_world, v_night],
          ),
          @bridge.value(true),
        ),
      )
    }),
    [@bridge.value(world), @bridge.value(night)],
  ).cast()
}

///|
fn render_golden_valley_canvas(
  dispatch : Dispatch[Msg],
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
  tool~ : EnergyTool = InspectTool,
  living_room~ : Bool = false,
  street_overview~ : Bool = false,
) -> @rabbita.Html {
  schedule_golden_valley_canvas(() => {
    prepare_street_living_room_camera(living_room, overview=street_overview)
    // Drawing first preserves the accepted-frame contract: input and the
    // continuous animator only adopt this snapshot after a successful paint.
    if (
        living_room &&
        defer_unchanged_street_canvas(
          snapshot.world,
          golden_public_realm_is_night(view.hour),
        )
      ) ||
      draw_golden_valley_canvas(snapshot, view, street=living_room) {
      install_golden_valley_canvas_input(
        () => {
          prepare_street_living_room_camera(
            living_room,
            overview=street_overview,
          )
          if !draw_golden_valley_canvas(snapshot, view, street=living_room) {
            stop_golden_valley_canvas()
          }
        },
        () => {
          golden_release_spring_civic_building_assets()
          golden_valley_clear_canvas_frame()
        },
        !living_room && wenyu_gentle_ground_trial_requested(),
        match tool {
          InspectTool => "inspect"
          RoadTool | ParkTool => "paint"
          _ => "place"
        },
      )
      if !view.intersection_preview {
        install_player_walk_keys()
      } else if living_room {
        install_player_walk_keys()
      }
    } else {
      stop_golden_valley_canvas()
    }
  })
  let canvas_attrs = @html.Attrs::build()
    .aria_label(
      if view.intersection_preview {
        if living_room {
          "街区漫游，点击道路行走，拖动环顾"
        } else {
          "能源谷可交互路网地图"
        }
      } else if living_room {
        "街区漫游，点击道路行走，拖动环顾"
      } else {
        "能源谷可交互等距地图"
      },
    )
    .tabindex(0)
    .on_click(_ => {
      dispatch(
        EnergyCanvasClick(golden_valley_action_x(), golden_valley_action_y()),
      )
    })
  canvas(
    id="energy-valley-canvas",
    class="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing",
    attrs=canvas_attrs,
    no_children(),
  )
}
