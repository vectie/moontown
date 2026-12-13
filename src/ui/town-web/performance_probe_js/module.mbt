///|
/// src/ui/rabbita-town/performance-probe.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.call(
            @bridge.construct(@bridge.global("URLSearchParams"), [
              @bridge.get(@bridge.global("location"), "search"),
            ]),
            "get",
            [@bridge.value("perf")],
          ),
          @bridge.value("1"),
        ),
      ),
    ) {
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_round : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_percentile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_result : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tasks : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_phase : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_last_count : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ready_at : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_finished : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_publish : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_begin : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_end : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_camera_start : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
    v_begin.val = @bridge.value((v_name : @bridge.V) => {
      let v_m : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyRenderBenchmark",
      )
      ({
        v_phase.val = @bridge.object([
          ("name", v_name),
          ("start", @bridge.call(@bridge.global("performance"), "now", [])),
          ("gaps", @bridge.list([])),
          ("paints", @bridge.list([])),
          (
            "count",
            @bridge.alternative(@bridge.get(v_m, "invokedFullPaints"), () => {
              @bridge.value(0)
            }),
          ),
          (
            "total",
            @bridge.alternative(@bridge.get(v_m, "invokedFullPaintTotalMs"), () => {
              @bridge.value(0)
            }),
          ),
        ])
        v_phase.val
      })
      |> ignore
      ({
        v_previous_frame.val = @bridge.missing
        v_previous_frame.val
      })
      |> ignore
      ({
        v_last_count.val = @bridge.alternative(
          @bridge.get(v_m, "invokedFullPaints"),
          () => @bridge.value(0),
        )
        v_last_count.val
      })
      |> ignore
      @bridge.put(v_result.val, "status", v_name) |> ignore
      @bridge.invoke(v_publish.val, []) |> ignore
      @bridge.missing
    })
    v_end.val = @bridge.value(() => {
      let v_m : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyRenderBenchmark",
      )
      let v_duration : @bridge.V = @bridge.value(
        @bridge.number(@bridge.call(@bridge.global("performance"), "now", [])) -
        @bridge.number(@bridge.get(v_phase.val, "start")),
      )
      let v_paints : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.alternative(@bridge.get(v_m, "invokedFullPaints"), () => {
            @bridge.value(0)
          }),
        ) -
        @bridge.number(@bridge.get(v_phase.val, "count")),
      )
      @bridge.call(@bridge.get(v_result.val, "phases"), "push", [
        @bridge.object([
          ("name", @bridge.get(v_phase.val, "name")),
          ("durationMs", @bridge.invoke(v_round.val, [v_duration])),
          ("paints", v_paints),
          (
            "paintFps",
            @bridge.invoke(v_round.val, [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_paints) *
                    @bridge.number(@bridge.value(1000)),
                  ),
                ) /
                @bridge.number(v_duration),
              ),
            ]),
          ),
          (
            "paintMeanMs",
            @bridge.invoke(v_round.val, [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.alternative(
                        @bridge.get(v_m, "invokedFullPaintTotalMs"),
                        () => @bridge.value(0),
                      ),
                    ) -
                    @bridge.number(@bridge.get(v_phase.val, "total")),
                  ),
                ) /
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(1),
                    v_paints,
                  ]),
                ),
              ),
            ]),
          ),
          (
            "paintP95Ms",
            @bridge.invoke(v_round.val, [
              @bridge.invoke(v_percentile.val, [
                @bridge.get(v_phase.val, "paints"),
                @bridge.value(0.95),
              ]),
            ]),
          ),
          (
            "rafP95Ms",
            @bridge.invoke(v_round.val, [
              @bridge.invoke(v_percentile.val, [
                @bridge.get(v_phase.val, "gaps"),
                @bridge.value(0.95),
              ]),
            ]),
          ),
          (
            "gapsOver50ms",
            @bridge.get(
              @bridge.call(@bridge.get(v_phase.val, "gaps"), "filter", [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.value(@bridge.compare(v_v, @bridge.value(50), ">"))
                }),
              ]),
              "length",
            ),
          ),
          (
            "longTasks",
            @bridge.get(
              @bridge.call(v_tasks.val, "filter", [
                @bridge.value((v_t : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_t, "start"),
                      @bridge.get(v_phase.val, "start"),
                      ">=",
                    ),
                  )
                }),
              ]),
              "length",
            ),
          ),
        ]),
      ])
      |> ignore
      ({
        v_phase.val = @bridge.null_value
        v_phase.val
      })
      |> ignore
      @bridge.put(v_result.val, "status", @bridge.value("complete")) |> ignore
      @bridge.invoke(v_publish.val, []) |> ignore
      @bridge.missing
    })
    v_tick.val = @bridge.value((v_now : @bridge.V) => {
      let v_canvas : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "getElementById",
        [@bridge.value("energy-valley-canvas")],
      )
      let v_m : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyRenderBenchmark",
      )
      if @bridge.truth(
          @bridge.and_then(v_canvas, () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_result.val, "canvasMs")))
          }),
        ) {
        @bridge.put(
          v_result.val,
          "canvasMs",
          @bridge.invoke(v_round.val, [v_now]),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_ready_at.val)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_root.val, "dataset"),
                    "landmarkModels",
                  ),
                  @bridge.value("ready"),
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_root.val, "dataset"),
                    "wenyuGentleGroundTrial",
                  ),
                  @bridge.value("ready"),
                ),
              )
            },
          ),
        ) {
        ({
          v_ready_at.val = v_now
          v_ready_at.val
        })
        |> ignore
        @bridge.put(
          v_result.val,
          "readyMs",
          @bridge.invoke(v_round.val, [v_now]),
        )
        |> ignore
        @bridge.put(
          v_result.val,
          "resources",
          @bridge.call(
            @bridge.call(@bridge.global("performance"), "getEntriesByType", [
              @bridge.value("resource"),
            ]),
            "map",
            [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.object([
                  (
                    "path",
                    @bridge.get(
                      @bridge.construct(@bridge.global("URL"), [
                        @bridge.get(v_e, "name"),
                      ]),
                      "pathname",
                    ),
                  ),
                  ("bytes", @bridge.get(v_e, "encodedBodySize")),
                  ("transfer", @bridge.get(v_e, "transferSize")),
                  (
                    "ms",
                    @bridge.invoke(v_round.val, [@bridge.get(v_e, "duration")]),
                  ),
                ])
              }),
            ],
          ),
        )
        |> ignore
        @bridge.put(
          v_result.val,
          "startupLongTasks",
          @bridge.get(v_tasks.val, "length"),
        )
        |> ignore
        @bridge.put(
          v_result.val,
          "startupBlockingMs",
          @bridge.invoke(v_round.val, [
            @bridge.call(v_tasks.val, "reduce", [
              @bridge.value((v_s : @bridge.V, v_t : @bridge.V) => {
                @bridge.add(
                  v_s,
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_t, "duration")) -
                      @bridge.number(@bridge.value(50)),
                    ),
                  ]),
                )
              }),
              @bridge.value(0),
            ]),
          ]),
        )
        |> ignore
        @bridge.invoke(v_publish.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_ready_at.val, () => {
              @bridge.value(!@bridge.truth(v_finished.val))
            }),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_now) - @bridge.number(v_ready_at.val),
                  ),
                  @bridge.value(1000),
                  ">",
                ),
              )
            },
          ),
        ) {
        ({
          v_finished.val = @bridge.value(true)
          v_finished.val
        })
        |> ignore
        @bridge.invoke(v_begin.val, [@bridge.value("idle")]) |> ignore
        @bridge.put(v_button.val, "disabled", @bridge.value(true)) |> ignore
      }
      if @bridge.truth(v_phase.val) {
        if @bridge.truth(v_previous_frame.val) {
          @bridge.call(@bridge.get(v_phase.val, "gaps"), "push", [
            @bridge.value(
              @bridge.number(v_now) - @bridge.number(v_previous_frame.val),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_m, "invokedFullPaints"),
                v_last_count.val,
              ),
            ),
          ) {
          @bridge.call(@bridge.get(v_phase.val, "paints"), "push", [
            @bridge.alternative(@bridge.get(v_m, "invokedFullPaintLastMs"), () => {
              @bridge.value(0)
            }),
          ])
          |> ignore
          ({
            v_last_count.val = @bridge.get(v_m, "invokedFullPaints")
            v_last_count.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_phase.val, "name"),
                @bridge.value("pan"),
              ),
            ),
          ) {
          let v_c : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          )
          ({
            v_camera_start.val = @bridge.alternative(v_camera_start.val, () => {
              @bridge.object([
                ("x", @bridge.get(v_c, "x")),
                ("y", @bridge.get(v_c, "y")),
              ])
            })
            v_camera_start.val
          })
          |> ignore
          @bridge.put(
            v_c,
            "x",
            @bridge.add(
              @bridge.get(v_camera_start.val, "x"),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_now) -
                          @bridge.number(@bridge.get(v_phase.val, "start")),
                        ),
                      ) /
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.value(180)),
              ),
            ),
          )
          |> ignore
          @bridge.method_if(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyRender",
            [@bridge.value("performance-pan")],
          )
          |> ignore
        }
        ({
          v_previous_frame.val = v_now
          v_previous_frame.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(v_now) -
                  @bridge.number(@bridge.get(v_phase.val, "start")),
                ),
                @bridge.value(10000),
                ">=",
              ),
            ),
          ) {
          if @bridge.truth(v_camera_start.val) {
            let v_c : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            )
            @bridge.put(v_c, "x", @bridge.get(v_camera_start.val, "x"))
            |> ignore
            @bridge.put(v_c, "y", @bridge.get(v_camera_start.val, "y"))
            |> ignore
            ({
              v_camera_start.val = @bridge.null_value
              v_camera_start.val
            })
            |> ignore
          }
          @bridge.invoke(v_end.val, []) |> ignore
          @bridge.put(v_button.val, "disabled", @bridge.value(false)) |> ignore
        }
      }
      @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_tick.val])
      |> ignore
      @bridge.missing
    })
    v_root.val = @bridge.get(@bridge.global("document"), "documentElement")
    v_round.val = @bridge.value((v_n : @bridge.V) => {
      @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(v_n) * @bridge.number(@bridge.value(100)),
            ),
          ]),
        ) /
        @bridge.number(@bridge.value(100)),
      )
    })
    v_percentile.val = @bridge.value((v_values : @bridge.V, v_p : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_values]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
              }),
            ],
          ),
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_values, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ) *
                @bridge.number(v_p),
              ),
            ]),
          ),
        ),
        () => @bridge.value(0),
      )
    })
    v_result.val = @bridge.object([
      ("schema", @bridge.value("moontown.ui-performance.v1")),
      (
        "viewport",
        @bridge.list([
          @bridge.global("innerWidth"),
          @bridge.global("innerHeight"),
          @bridge.global("devicePixelRatio"),
        ]),
      ),
      ("phases", @bridge.list([])),
    ])
    v_tasks.val = @bridge.list([])
    match
      @bridge.attempt(() => {
        @bridge.call(
          @bridge.construct(@bridge.global("PerformanceObserver"), [
            @bridge.value((v_list : @bridge.V) => {
              @bridge.call(
                v_tasks.val,
                "push",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.call(v_list, "getEntries", []),
                      "map",
                      [
                        @bridge.value((v_e : @bridge.V) => {
                          @bridge.object([
                            ("start", @bridge.get(v_e, "startTime")),
                            ("duration", @bridge.get(v_e, "duration")),
                          ])
                        }),
                      ],
                    ),
                  ]),
                ]),
              )
            }),
          ]),
          "observe",
          [
            @bridge.object([
              ("type", @bridge.value("longtask")),
              ("buffered", @bridge.value(true)),
            ]),
          ],
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyRenderBenchmark",
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRenderBenchmark",
        ),
        () => @bridge.object([]),
      ),
    )
    |> ignore
    v_phase.val = @bridge.missing
    v_previous_frame.val = @bridge.missing
    v_last_count.val = @bridge.value(0)
    v_ready_at.val = @bridge.missing
    v_finished.val = @bridge.value(false)
    v_publish.val = @bridge.value(() => {
      @bridge.put(
        @bridge.get(v_root.val, "dataset"),
        "performanceReport",
        @bridge.call(@bridge.global("JSON"), "stringify", [v_result.val]),
      )
      |> ignore
      @bridge.missing
    })
    v_button.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("button"),
    ])
    @bridge.put(
      v_button.val,
      "textContent",
      @bridge.value("性能复测 · 10 秒平移"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_button.val, "style"),
      "cssText",
      @bridge.value(
        "position:fixed;bottom:12px;left:12px;z-index:9999;padding:10px;background:#213a32;color:white;border:1px solid #d6d6bc;border-radius:8px",
      ),
    )
    |> ignore
    @bridge.put(
      v_button.val,
      "onclick",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_phase.val)), () => {
              v_ready_at.val
            }),
          ) {
          @bridge.invoke(v_begin.val, [@bridge.value("pan")]) |> ignore
          @bridge.put(v_button.val, "disabled", @bridge.value(true)) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("DOMContentLoaded"),
      @bridge.value(() => {
        @bridge.call(
          @bridge.get(@bridge.global("document"), "body"),
          "append",
          [v_button.val],
        )
      }),
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    v_camera_start.val = @bridge.missing
    @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_tick.val])
    |> ignore
  }
  @bridge.object([])
}
