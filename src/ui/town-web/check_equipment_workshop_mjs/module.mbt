///|
/// scripts/check-equipment-workshop.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_access : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mkdir : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_join : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_relative : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sep : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_path_to_file_u_r_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_out : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_station_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rendered : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_screenshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_changed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_verify_workflows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exercise_device_rooms : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_desktop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exercise_rework : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mobile : Ref[@bridge.V] = Ref(@bridge.missing)
  v_open.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_errors : @bridge.V = @bridge.list([])
      let v_fab_requests : @bridge.V = @bridge.list([])
      let v_workshop_requests : @bridge.V = @bridge.list([])
      @bridge.checked_call(v_page, "on", [
        @bridge.value("pageerror"),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.call(v_errors, "push", [@bridge.get(v_error, "message")])
        }),
      ])
      |> ignore
      @bridge.checked_call(v_page, "on", [
        @bridge.value("request"),
        @bridge.value((v_request : @bridge.V) => {
          let v_route : @bridge.V = @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.call(v_request, "url", []),
            ]),
            "pathname",
          )
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("\\/fab(?:[.-]|\\/)"),
                  @bridge.value(""),
                ]),
                "test",
                [v_route],
              ),
            ) {
            @bridge.call(v_fab_requests, "push", [
              @bridge.call(v_request, "url", []),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "\\/equipment-(?:workshop|cutaway|manufacturing)",
                  ),
                  @bridge.value(""),
                ]),
                "test",
                [v_route],
              ),
            ) {
            @bridge.call(v_workshop_requests, "push", [v_route]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_page, "goto", [v_url.val]),
      )
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.checked_method_if(v_response, "ok", []),
        @bridge.value("Independent equipment viewer must load"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-mode=\"campus\"][data-view=\"overview\"][data-camera]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-loading"),
          ]),
          "waitFor",
          [@bridge.object([("state", @bridge.value("hidden"))])],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "deepEqual", [
        v_workshop_requests,
        @bridge.list([]),
        @bridge.value(
          "The park must defer manufacturing scenes and mechanical models",
        ),
      ])
      |> ignore
      let v_stations : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-rooms button"),
      ])
      @bridge.checked_call(v_assert.val, "deepEqual", [
        @bridge.resolve(
          @bridge.checked_call(v_stations, "evaluateAll", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        ),
        v_station_ids.val,
      ])
      |> ignore
      return @bridge.value(() => {
        @bridge.call(v_assert.val, "deepEqual", [
          v_errors,
          @bridge.list([]),
          @bridge.value("Unexpected browser errors"),
        ])
        |> ignore
        @bridge.call(v_assert.val, "deepEqual", [
          v_fab_requests,
          @bridge.list([]),
          @bridge.value("Independent campus must not load wafer production"),
        ])
        |> ignore
        @bridge.missing
      })
    })
  })
  v_rendered.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(v_page, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_screenshot.val = @bridge.value((v_page : @bridge.V, v_name : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_out.val))) {
        return @bridge.missing
      }
      @bridge.resolve(
        @bridge.checked_invoke(v_mkdir.val, [
          v_out.val,
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_rendered.val, [v_page]))
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "screenshot", [
          @bridge.object([
            (
              "path",
              @bridge.checked_invoke(v_join.val, [
                v_out.val,
                @bridge.add(v_name, @bridge.value(".png")),
              ]),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_write_comparison.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_before : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_names : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_index : Ref[@bridge.V] = Ref(@bridge.missing)
      v_row.val = @bridge.value((v_id : @bridge.V, v_index : @bridge.V) => {
        @bridge.promise(() => {
          let v_stem : @bridge.V = @bridge.add(@bridge.value("workshop-"), v_id)
          let v_file : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ) {
            @bridge.value("equipment-handoff.png")
          } else {
            @bridge.add(v_stem, @bridge.value("-test.png"))
          }
          let v_name : @bridge.V = @bridge.get(
            v_names.val,
            @bridge.text(v_index),
          )
          let v_steps : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value("装配"),
              @bridge.add(v_stem, @bridge.value("-assembly.png")),
            ]),
            @bridge.list([
              @bridge.value("校准"),
              @bridge.add(v_stem, @bridge.value("-calibration.png")),
            ]),
          ])
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
            ) {
            @bridge.checked_call(v_steps, "push", [
              @bridge.list([
                @bridge.value("故障保持"),
                @bridge.add(v_stem, @bridge.value("-held.png")),
              ]),
              @bridge.list([
                @bridge.value("复测通过"),
                @bridge.add(v_stem, @bridge.value("-retested.png")),
              ]),
            ])
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "all", [
              @bridge.list(
                @bridge.spread([
                  @bridge.list([
                    @bridge.checked_invoke(v_access.val, [
                      @bridge.checked_invoke(v_join.val, [
                        v_baseline.val,
                        v_file,
                      ]),
                    ]),
                  ]),
                  @bridge.list([
                    @bridge.checked_invoke(v_access.val, [
                      @bridge.checked_invoke(v_join.val, [v_out.val, v_file]),
                    ]),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.checked_call(v_steps, "map", [
                      @bridge.value((arg_0 : @bridge.V) => {
                        let group_2868 : @bridge.V = arg_0
                        let v_path : @bridge.V = @bridge.get(group_2868, "1")
                        @bridge.invoke(v_access.val, [
                          @bridge.invoke(v_join.val, [v_out.val, v_path]),
                        ])
                      }),
                    ]),
                  ]),
                ]),
              ),
            ]),
          )
          |> ignore
          let v_panel : @bridge.V = @bridge.value((
            v_path : @bridge.V,
            v_label : @bridge.V,
          ) => {
            @bridge.value(
              "<figure><figcaption>" +
              @bridge.text(v_label) +
              "</figcaption><a href=\"" +
              @bridge.text(v_path) +
              "\"><img src=\"" +
              @bridge.text(v_path) +
              "\" width=\"1440\" height=\"900\" loading=\"lazy\" alt=\"" +
              @bridge.text(v_name) +
              "车间" +
              @bridge.text(v_label) +
              "截图\"></a></figure>",
            )
          })
          return @bridge.value(
            "<section id=\"" +
            @bridge.text(v_id) +
            "\"><h2>" +
            @bridge.text(v_id) +
            " · " +
            @bridge.text(v_name) +
            "</h2><div class=\"pair\">" +
            @bridge.text(
              @bridge.checked_invoke(v_panel, [
                @bridge.add(
                  @bridge.add(v_before.val, @bridge.value("/")),
                  v_file,
                ),
                @bridge.value("升级前"),
              ]),
            ) +
            "" +
            @bridge.text(
              @bridge.checked_invoke(v_panel, [
                v_file,
                @bridge.value("升级后"),
              ]),
            ) +
            "</div><div class=\"details\">" +
            @bridge.text(
              @bridge.checked_call(
                @bridge.checked_call(v_steps, "map", [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_3266 : @bridge.V = arg_0
                    let v_label : @bridge.V = @bridge.get(group_3266, "0")
                    let v_path : @bridge.V = @bridge.get(group_3266, "1")
                    @bridge.value(
                      "<a href=\"" +
                      @bridge.text(v_path) +
                      "\">" +
                      @bridge.text(v_label) +
                      "</a>",
                    )
                  }),
                ]),
                "join",
                [@bridge.value("")],
              ),
            ) +
            "</div></section>",
          )
        })
      })
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_out.val)), () => {
            @bridge.value(!@bridge.truth(v_baseline.val))
          }),
        ) {
        return @bridge.missing
      }
      v_before.val = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_invoke(v_relative.val, [v_out.val, v_baseline.val]),
            "split",
            [v_sep.val],
          ),
          "map",
          [@bridge.global("encodeURIComponent")],
        ),
        "join",
        [@bridge.value("/")],
      )
      v_names.val = @bridge.list([
        @bridge.value("天车"),
        @bridge.value("薄膜沉积"),
        @bridge.value("EUV 光刻"),
        @bridge.value("等离子刻蚀"),
        @bridge.value("光学量测"),
        @bridge.value("晶圆探针"),
        @bridge.value("单片清洗"),
        @bridge.value("涂胶显影"),
        @bridge.value("离子注入"),
        @bridge.value("CMP 抛光"),
        @bridge.value("划片贴装"),
        @bridge.value("封装终测"),
      ])
      let v_rows : @bridge.V = @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.checked_call(v_station_ids.val, "map", [v_row.val]),
        ]),
      )
      v_index.val = @bridge.checked_call(
        @bridge.checked_call(v_station_ids.val, "map", [
          @bridge.value((v_id : @bridge.V, v_i : @bridge.V) => {
            @bridge.value(
              "<a href=\"#" +
              @bridge.text(v_id) +
              "\">" +
              @bridge.text(@bridge.get(v_names.val, @bridge.text(v_i))) +
              "</a>",
            )
          }),
        ]),
        "join",
        [@bridge.value("")],
      )
      @bridge.resolve(
        @bridge.checked_invoke(v_write_file.val, [
          @bridge.checked_invoke(v_join.val, [
            v_out.val,
            @bridge.value("index.html"),
          ]),
          @bridge.value(
            "<!doctype html>\n<html lang=\"zh-CN\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>设备制造对照 · MoonTown</title>\n<style>\n:root{font:16px/1.5 system-ui,sans-serif;color:#253b2d;background:#edf2e9}*{box-sizing:border-box}body{margin:0}main{max-width:1500px;margin:auto;padding:clamp(16px,3vw,44px)}h1{font-size:clamp(1.65rem,4vw,2.5rem);margin:0 0 16px}h2{font-size:1.15rem;margin:0 0 12px}nav,.details{display:flex;flex-wrap:wrap;gap:8px}a{color:#234a36}nav a,.details a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid #b9c8b8;border-radius:8px;background:#f9fbf7;text-decoration:none}a:focus-visible{outline:3px solid #234a36;outline-offset:3px}section{padding-block:24px;border-bottom:1px solid #b9c8b8}.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}figure{margin:0}figcaption{font-weight:650;margin-bottom:6px}img{display:block;width:100%;height:auto;border:1px solid #b9c8b8;border-radius:8px}.details{margin-top:12px}@media(max-width:700px){.pair{grid-template-columns:1fr}}\n</style><main><h1>设备制造前后对照</h1><nav aria-label=\"设备\">" +
            @bridge.text(v_index.val) +
            "</nav>" +
            @bridge.text(
              @bridge.checked_call(v_rows, "join", [@bridge.value("")]),
            ) +
            "</main></html>",
          ),
        ]),
      )
      |> ignore
      return @bridge.get(
        @bridge.checked_invoke(v_path_to_file_u_r_l.val, [
          @bridge.checked_invoke(v_join.val, [
            v_out.val,
            @bridge.value("index.html"),
          ]),
        ]),
        "href",
      )
    })
  })
  v_changed.val = @bridge.value((
    v_stage : @bridge.V,
    v_field : @bridge.V,
    v_value : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(v_stage, "page", []),
            "waitForFunction",
            [
              @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
              @bridge.object([("field", v_field), ("value", v_value)]),
              @bridge.object([("timeout", @bridge.value(8000))]),
            ],
          ),
          "catch",
          [
            @bridge.value((v_error : @bridge.V) => {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  v_message,
                  @bridge.object([("cause", v_error)]),
                ]),
              )
            }),
          ],
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_verify_workflows.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_checks : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_page, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
          @bridge.checked_call(v_station_ids.val, "slice", [@bridge.value(1)]),
        ]),
      )
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(v_checks, "length"),
        @bridge.get(v_station_ids.val, "length"),
      ])
      |> ignore
      if @bridge.truth(v_out.val) {
        @bridge.resolve(
          @bridge.checked_invoke(v_write_file.val, [
            @bridge.checked_invoke(v_join.val, [
              v_out.val,
              @bridge.value("workshop-stages.json"),
            ]),
            @bridge.add(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_checks,
                @bridge.null_value,
                @bridge.value(2),
              ]),
              @bridge.value("\n"),
            ),
          ]),
        )
        |> ignore
      }
      let v_count : @bridge.V = @bridge.checked_call(v_checks, "reduce", [
        @bridge.value((v_total : @bridge.V, v_workshop : @bridge.V) => {
          @bridge.add(
            v_total,
            @bridge.get(@bridge.get(v_workshop, "checks"), "length"),
          )
        }),
        @bridge.value(0),
      ])
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "" +
          @bridge.text(v_count) +
          " calibration and test gates reproduce readings, hold injected faults, and release after rework.",
        ),
      ])
      |> ignore
      let v_operations : @bridge.V = @bridge.checked_call(v_checks, "reduce", [
        @bridge.value((v_total : @bridge.V, v_workshop : @bridge.V) => {
          @bridge.add(
            v_total,
            @bridge.or_else(@bridge.get(v_workshop, "operatedFixtures"), () => {
              @bridge.value(0)
            }),
          )
        }),
        @bridge.value(0),
      ])
      let v_legs : @bridge.V = @bridge.checked_call(v_checks, "reduce", [
        @bridge.value((v_total : @bridge.V, v_workshop : @bridge.V) => {
          @bridge.add(
            v_total,
            @bridge.or_else(
              @bridge.get(@bridge.get(v_workshop, "transport"), "travelLegs"),
              () => @bridge.value(0),
            ),
          )
        }),
        @bridge.value(0),
      ])
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "" +
          @bridge.text(v_operations) +
          " physical gauge operations and " +
          @bridge.text(v_legs) +
          " different dock transfer legs passed.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_exercise_device_rooms.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_finish : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_open.val, [v_page]),
      )
      let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-stage"),
      ])
      let v_steps : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-steps button"),
      ])
      let v_home : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-back"),
      ])
      let v_trial_names : @bridge.V = @bridge.checked_construct(
        @bridge.global("Set"),
        [],
      )
      let v_family_by_id : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.checked_call(
            @bridge.list([
              @bridge.list([
                @bridge.value("vacuum"),
                @bridge.list([
                  @bridge.value("DP-02"),
                  @bridge.value("ET-04"),
                  @bridge.value("IM-09"),
                ]),
              ]),
              @bridge.list([
                @bridge.value("optics"),
                @bridge.list([
                  @bridge.value("LI-03"),
                  @bridge.value("IN-05"),
                  @bridge.value("TE-06"),
                ]),
              ]),
              @bridge.list([
                @bridge.value("wet"),
                @bridge.list([
                  @bridge.value("WC-07"),
                  @bridge.value("CT-08"),
                  @bridge.value("CP-10"),
                ]),
              ]),
              @bridge.list([
                @bridge.value("package"),
                @bridge.list([@bridge.value("PK-11"), @bridge.value("FT-12")]),
              ]),
            ]),
            "flatMap",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_6195 : @bridge.V = arg_0
                let v_family : @bridge.V = @bridge.get(group_6195, "0")
                let v_ids : @bridge.V = @bridge.get(group_6195, "1")
                @bridge.call(v_ids, "map", [
                  @bridge.value((v_id : @bridge.V) => {
                    @bridge.list([
                      v_id,
                      @bridge.add(
                        @bridge.add(
                          @bridge.value("equipment-manufacturing-"),
                          v_family,
                        ),
                        @bridge.value(".js"),
                      ),
                    ])
                  }),
                ])
              }),
            ],
          ),
        ],
      )
      let v_opened_families : @bridge.V = @bridge.checked_construct(
        @bridge.global("Set"),
        [],
      )
      let v_plan_requests : @bridge.V = @bridge.list([])
      @bridge.checked_call(v_page, "on", [
        @bridge.value("request"),
        @bridge.value((v_request : @bridge.V) => {
          let v_name : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.get(
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.call(v_request, "url", []),
                ]),
                "pathname",
              ),
              "split",
              [@bridge.value("/")],
            ),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^equipment-manufacturing-"),
                  @bridge.value(""),
                ]),
                "test",
                [v_name],
              ),
            ) {
            @bridge.call(v_plan_requests, "push", [v_name]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      for
        item_6514 in @bridge.entries(
          @bridge.checked_call(v_station_ids.val, "slice", [@bridge.value(1)]),
        ) {
        let v_id : @bridge.V = item_6514
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.add(
                @bridge.add(
                  @bridge.value("#equipment-rooms [data-room=\""),
                  v_id,
                ),
                @bridge.value("\"]"),
              ),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-enter"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.add(
                @bridge.add(
                  @bridge.value(
                    "#equipment-stage[data-mode=\"workshop\"][data-workshop=\"",
                  ),
                  v_id,
                ),
                @bridge.value("\"]"),
              ),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_opened_families, "add", [
          @bridge.checked_call(v_family_by_id, "get", [v_id]),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "deepEqual", [
          @bridge.checked_construct(@bridge.global("Set"), [v_plan_requests]),
          v_opened_families,
          @bridge.add(
            v_id,
            @bridge.value(" should load only the plan modules needed so far"),
          ),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.checked_call(v_page, "url", []),
            ]),
            "hash",
          ),
          @bridge.add(
            @bridge.value("#"),
            @bridge.checked_call(v_id, "toLowerCase", []),
          ),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.checked_call(
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-serial"),
                ]),
                "textContent",
                [],
              ),
            ),
            "trim",
            [],
          ),
          @bridge.add(
            @bridge.add(@bridge.value("MT-"), v_id),
            @bridge.value("-001"),
          ),
        ])
        |> ignore
        let v_references : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("#equipment-workshop-links a"),
        ])
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.resolve(@bridge.checked_call(v_references, "count", [])),
              @bridge.value(3),
              ">=",
            ),
          ),
          @bridge.add(
            v_id,
            @bridge.value(
              " should expose manufacturer references with the workshop",
            ),
          ),
        ])
        |> ignore
        let v_assembly_steps : @bridge.V = @bridge.checked_call(
          v_page,
          "locator",
          [@bridge.value("#equipment-steps button[data-kind=\"assembly\"]")],
        )
        let v_assembly : @bridge.V = @bridge.checked_call(
          v_assembly_steps,
          "last",
          [],
        )
        let v_calibration : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-steps button[data-kind=\"calibration\"]"),
          ]),
          "first",
          [],
        )
        let v_test : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-steps button[data-kind=\"test\"]"),
          ]),
          "last",
          [],
        )
        @bridge.checked_call(v_trial_names, "add", [
          @bridge.resolve(@bridge.checked_call(v_test, "textContent", [])),
        ])
        |> ignore
        let v_timeline : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("#equipment-progress"),
        ])
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_assembly_steps, "nth", [
              @bridge.value(-@bridge.number(@bridge.value(2))),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_previous_time : @bridge.V = @bridge.checked_invoke(
          @bridge.global("Number"),
          [@bridge.resolve(@bridge.checked_call(v_timeline, "inputValue", []))],
        )
        @bridge.resolve(@bridge.checked_call(v_assembly, "click", [])) |> ignore
        let v_next_time : @bridge.V = @bridge.checked_invoke(
          @bridge.global("Number"),
          [@bridge.resolve(@bridge.checked_call(v_timeline, "inputValue", []))],
        )
        @bridge.resolve(
          @bridge.checked_call(v_timeline, "fill", [
            @bridge.checked_invoke(@bridge.global("String"), [
              @bridge.checked_call(@bridge.global("Math"), "round", [
                @bridge.value(
                  @bridge.number(@bridge.add(v_previous_time, v_next_time)) /
                  @bridge.number(@bridge.value(2)),
                ),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-stage-kind"),
            ]),
          ),
          @bridge.value("assembly"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(
              @bridge.add(@bridge.value("workshop-"), v_id),
              @bridge.value("-assembly"),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_calibration, "click", []))
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-stage-kind"),
            ]),
          ),
          @bridge.value("calibration"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-reading"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(
              @bridge.add(@bridge.value("workshop-"), v_id),
              @bridge.value("-calibration"),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_test, "click", [])) |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-stage-kind"),
            ]),
          ),
          @bridge.value("test"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-reading"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-acceptance"),
            ]),
          ),
          @bridge.value("pass"),
          @bridge.add(
            @bridge.add(v_id, @bridge.value(" ")),
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-reading"),
                ]),
                "textContent",
                [],
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(
              @bridge.add(@bridge.value("workshop-"), v_id),
              @bridge.value("-test"),
            ),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("DP-02"))),
          ) {
          @bridge.resolve(@bridge.checked_invoke(v_rendered.val, [v_page]))
          |> ignore
          let v_active_time : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-time"),
            ]),
          )
          let v_active_camera : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-camera"),
            ]),
          )
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-inspect-trolley"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(
                  "#equipment-stage[data-view=\"cutaway\"][data-cutaway=\"DP-02\"]",
                ),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-cutaway-id"),
                ]),
                "textContent",
                [],
              ),
            ),
            @bridge.value("MT-DP-02-001"),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-operation"),
              ]),
            ),
            @bridge.value("run"),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.checked_invoke(@bridge.global("Number"), [
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_page, "locator", [
                        @bridge.value("#equipment-phase"),
                      ]),
                      "inputValue",
                      [],
                    ),
                  ),
                ]),
                @bridge.value(0),
                ">",
              ),
            ),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-close-cutaway"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-stage[data-view=\"overview\"]"),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-time"),
              ]),
            ),
            v_active_time,
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-camera"),
              ]),
            ),
            v_active_camera,
          ])
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_steps, "last", []),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "match", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-current"),
              ]),
              "textContent",
              [],
            ),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("通过模拟验收"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_timeline, "press", [@bridge.value("End")]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-complete"),
            ]),
          ),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_timeline, "press", [@bridge.value("Home")]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-complete"),
            ]),
          ),
          @bridge.value("false"),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-acceptance"),
            ]),
          ),
          @bridge.value("pending"),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_home, "click", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-stage[data-mode=\"campus\"]"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
      }
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(v_trial_names, "size"),
        @bridge.value(11),
        @bridge.value("Each shop needs its own functional test name"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "goto", [
          @bridge.add(v_url.val, @bridge.value("#cp-10")),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-mode=\"workshop\"][data-workshop=\"CP-10\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_verify_workflows.val, [v_page]))
      |> ignore
      @bridge.checked_invoke(v_finish, []) |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "All 11 additional rooms verified: deep link, assembly, acceptance, blocked release and return.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_desktop.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_check_requests : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_open.val, [v_page]),
      )
      let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-stage"),
      ])
      let v_camera : @bridge.V = @bridge.value(() => {
        @bridge.call(v_stage, "getAttribute", [@bridge.value("data-camera")])
      })
      let v_enter : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-enter"),
      ])
      let v_plan : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-plan"),
      ])
      let v_serial_label : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-serial"),
      ])
      let v_steps : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-steps button"),
      ])
      let v_play : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-play"),
      ])
      let v_canvas : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-canvas"),
      ])
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("equipment-campus"),
        ]),
      )
      |> ignore
      for
        item_10923 in @bridge.entries(
          @bridge.checked_call(v_station_ids.val, "slice", [@bridge.value(1)]),
        ) {
        let v_id : @bridge.V = item_10923
        let v_prior : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_camera, []),
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_plan, "locator", [
              @bridge.add(
                @bridge.add(@bridge.value("[data-room=\""), v_id),
                @bridge.value("\"]"),
              ),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_changed.val, [
            v_stage,
            @bridge.value("camera"),
            v_prior,
            @bridge.add(
              @bridge.add(@bridge.value("Selecting "), v_id),
              @bridge.value(" must move the camera"),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.checked_call(
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-room-work"),
                ]),
                "textContent",
                [],
              ),
            ),
            "trim",
            [],
          ),
          @bridge.add(v_id, @bridge.value(" has no manufacturing description")),
        ])
        |> ignore
      }
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_plan, "locator", [
            @bridge.value("[data-room=\"ST-01\"]"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_enter, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-mode=\"workshop\"][data-stage=\"0\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      let v_serial : @bridge.V = @bridge.checked_call(
        @bridge.resolve(@bridge.checked_call(v_serial_label, "textContent", [])),
        "trim",
        [],
      )
      @bridge.checked_call(v_assert.val, "ok", [
        v_serial,
        @bridge.value("The workshop must identify its trolley"),
      ])
      |> ignore
      let v_names : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_steps, "allTextContents", []),
      )
      let v_required : @bridge.V = @bridge.list([
        @bridge.value("轮组与编码器"),
        @bridge.value("卷筒与抓具"),
        @bridge.value("短轨停车标定"),
        @bridge.value("空载轮轨往返"),
        @bridge.value("防震运输"),
        @bridge.value("升轨安装"),
        @bridge.value("装载口示教"),
        @bridge.value("首次接盒"),
      ])
      let v_ordered : @bridge.V = @bridge.checked_call(v_names, "filter", [
        @bridge.value((v_name : @bridge.V) => {
          @bridge.call(v_required, "includes", [v_name])
        }),
      ])
      @bridge.checked_call(v_assert.val, "deepEqual", [v_ordered, v_required])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("equipment-workshop"),
        ]),
      )
      |> ignore
      let mut v_loading_height : @bridge.V = @bridge.missing
      for
        item_11866 in @bridge.entries(
          @bridge.checked_call(v_names, "entries", []),
        ) {
        let group_11877 : @bridge.V = item_11866
        let v_index : @bridge.V = @bridge.get(group_11877, "0")
        let v_name : @bridge.V = @bridge.get(group_11877, "1")
        let v_step : @bridge.V = @bridge.checked_call(v_steps, "nth", [v_index])
        let v_kind : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_step, "getAttribute", [
            @bridge.value("data-kind"),
          ]),
        )
        @bridge.resolve(@bridge.checked_call(v_step, "click", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.add(
                @bridge.add(
                  @bridge.value("#equipment-stage[data-stage=\""),
                  v_index,
                ),
                @bridge.value("\"]"),
              ),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.checked_call(
            @bridge.resolve(
              @bridge.checked_call(v_serial_label, "textContent", []),
            ),
            "trim",
            [],
          ),
          v_serial,
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_name, @bridge.value("卷筒与抓具")),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("workshop-ST-01-assembly"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("calibration"))),
              () => @bridge.value(@bridge.equal(v_kind, @bridge.value("test"))),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-reading"),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-acceptance"),
              ]),
            ),
            @bridge.value("pass"),
            @bridge.add(
              @bridge.add(v_name, @bridge.value(" ")),
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#equipment-reading"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_name, @bridge.value("装载口示教")),
            ),
          ) {
          ({
            v_loading_height = @bridge.checked_invoke(
              @bridge.global("Number"),
              [
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_call(v_stage, "getAttribute", [
                        @bridge.value("data-foup"),
                      ]),
                    ),
                    "split",
                    [@bridge.value(",")],
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
              ],
            )
            v_loading_height
          })
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("workshop-ST-01-calibration"),
            ]),
          )
          |> ignore
        }
      }
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_steps, "filter", [
            @bridge.object([
              (
                "hasText",
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^首次接盒$"),
                  @bridge.value(""),
                ]),
              ),
            ]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_handoff_pose : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-trolley"),
        ]),
      )
      let v_agent_pose : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-agents"),
        ]),
      )
      let v_foup_pose : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-foup"),
        ]),
      )
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.and_then(@bridge.and_then(v_handoff_pose, () => v_agent_pose), () =>
          v_foup_pose),
        @bridge.value("Trolley, FOUP and agent transforms must be observable"),
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_play, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.list([
            @bridge.checked_invoke(v_changed.val, [
              v_stage,
              @bridge.value("trolley"),
              v_handoff_pose,
              @bridge.value("The trolley or FOUP must move during handoff"),
            ]),
            @bridge.checked_invoke(v_changed.val, [
              v_stage,
              @bridge.value("agents"),
              v_agent_pose,
              @bridge.value("Agents must move while the equipment is working"),
            ]),
            @bridge.checked_invoke(v_changed.val, [
              v_stage,
              @bridge.value("foup"),
              v_foup_pose,
              @bridge.value("The first FOUP must leave the loading bay"),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-complete=\"true\"]"),
          ]),
          "waitFor",
          [@bridge.object([("timeout", @bridge.value(45000))])],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_call(v_serial_label, "textContent", []),
          ),
          "trim",
          [],
        ),
        v_serial,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-progress"),
            ]),
            "evaluate",
            [@bridge.get(@bridge.get(bindings, "probes"), "probe4")],
          ),
        ),
        @bridge.value(1000),
      ])
      |> ignore
      let group_13591 : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-trolley"),
            ]),
          ),
          "split",
          [@bridge.value(",")],
        ),
        "map",
        [@bridge.global("Number")],
      )
      let v_trolley_x : @bridge.V = @bridge.get(group_13591, "0")
      let v_trolley_y : @bridge.V = @bridge.get(group_13591, "1")
      let group_13689 : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-foup"),
            ]),
          ),
          "split",
          [@bridge.value(",")],
        ),
        "map",
        [@bridge.global("Number")],
      )
      let v_foup_x : @bridge.V = @bridge.get(group_13689, "0")
      let v_foup_y : @bridge.V = @bridge.get(group_13689, "1")
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(v_trolley_x) - @bridge.number(v_foup_x),
                  ),
                ]),
                @bridge.value(0.01),
                "<",
              ),
            ),
            () => @bridge.value(@bridge.compare(v_foup_y, v_trolley_y, "<")),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_foup_y,
                @bridge.add(v_loading_height, @bridge.value(0.4)),
                ">",
              ),
            )
          },
        ),
        @bridge.value(
          "The first FOUP should leave the loading bay suspended from the same trolley",
        ),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("equipment-handoff"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-walk"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-view=\"walk\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_canvas, "focus", [])) |> ignore
      let v_before_walk : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.resolve(@bridge.checked_invoke(v_camera, [])),
            "split",
            [@bridge.value(",")],
          ),
          "slice",
          [@bridge.value(0), @bridge.value(3)],
        ),
        "map",
        [@bridge.global("Number")],
      )
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "keyboard"), "down", [
          @bridge.value("w"),
        ]),
      )
      |> ignore
      {
        let outcome = @bridge.attempt_async(() => {
          @bridge.resolve(
            @bridge.checked_call(v_page, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
              v_before_walk,
              @bridge.object([("timeout", @bridge.value(8000))]),
            ]),
          )
          |> ignore
          None
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page, "keyboard"), "up", [
            @bridge.value("w"),
          ]),
        )
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      let v_before_look : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_camera, []),
      )
      let v_box : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_canvas, "boundingBox", []),
      )
      @bridge.checked_call(v_assert.val, "ok", [
        v_box,
        @bridge.value("The walk canvas should stay visible"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "mouse"), "move", [
          @bridge.add(
            @bridge.get(v_box, "x"),
            @bridge.value(
              @bridge.number(@bridge.get(v_box, "width")) *
              @bridge.number(@bridge.value(0.5)),
            ),
          ),
          @bridge.add(
            @bridge.get(v_box, "y"),
            @bridge.value(
              @bridge.number(@bridge.get(v_box, "height")) *
              @bridge.number(@bridge.value(0.6)),
            ),
          ),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "mouse"), "down", []),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "mouse"), "move", [
          @bridge.add(
            @bridge.get(v_box, "x"),
            @bridge.value(
              @bridge.number(@bridge.get(v_box, "width")) *
              @bridge.number(@bridge.value(0.6)),
            ),
          ),
          @bridge.add(
            @bridge.get(v_box, "y"),
            @bridge.value(
              @bridge.number(@bridge.get(v_box, "height")) *
              @bridge.number(@bridge.value(0.66)),
            ),
          ),
          @bridge.object([("steps", @bridge.value(8))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "mouse"), "up", []),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_changed.val, [
          v_stage,
          @bridge.value("camera"),
          v_before_look,
          @bridge.value("Dragging should turn the walk camera"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-replay"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-stage=\"0\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_call(v_serial_label, "textContent", []),
          ),
          "trim",
          [],
        ),
        v_serial,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-back"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-mode=\"campus\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.checked_call(v_page, "url", []),
        v_url.val,
      ])
      |> ignore
      @bridge.checked_invoke(v_check_requests, []) |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "Desktop: 12 workshop cameras, " +
          @bridge.text(@bridge.get(v_names, "length")) +
          " trolley stages, serial " +
          @bridge.text(v_serial) +
          ", visible motion, walk, and return.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_exercise_rework.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_errors : @bridge.V = @bridge.list([])
      @bridge.checked_call(v_page, "on", [
        @bridge.value("pageerror"),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.call(v_errors, "push", [@bridge.get(v_error, "message")])
        }),
      ])
      |> ignore
      let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-stage"),
      ])
      let v_serial : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-serial"),
      ])
      let v_history : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-history"),
      ])
      let v_seek_end : @bridge.V = @bridge.value(() => {
        @bridge.call(
          @bridge.call(v_page, "locator", [@bridge.value("#equipment-progress")]),
          "press",
          [@bridge.value("End")],
        )
      })
      let v_held : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value(
          "#equipment-stage[data-rework=\"held\"][data-acceptance=\"fail\"]",
        ),
      ])
      let v_hold : @bridge.V = @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.resolve(@bridge.checked_call(v_held, "waitFor", [])) |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-complete"),
              ]),
            ),
            @bridge.value("false"),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-loaded"),
              ]),
            ),
            @bridge.value("false"),
          ])
          |> ignore
          @bridge.missing
        })
      })
      @bridge.resolve(
        @bridge.checked_call(v_page, "goto", [
          @bridge.add(v_url.val, @bridge.value("#ft-12")),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-workshop=\"FT-12\"][data-view=\"overview\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      let v_unit : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_serial, "textContent", []),
      )
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-steps button[data-kind=\"test\"]"),
            ]),
            "last",
            [],
          ),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-workshop-advanced summary"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-inject-fault"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_hold, [])) |> ignore
      let v_failed_time : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-time"),
        ]),
      )
      let v_failed_stage : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-stage"),
        ]),
      )
      @bridge.resolve(@bridge.checked_invoke(v_seek_end, [])) |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_hold, [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-time"),
          ]),
        ),
        v_failed_time,
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_page, "reload", [])) |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_hold, [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_serial, "textContent", [])),
        v_unit,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-stage"),
          ]),
        ),
        v_failed_stage,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-time"),
          ]),
        ),
        v_failed_time,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("workshop-FT-12-held"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-inspect-trolley"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-view=\"cutaway\"][data-cutaway=\"FT-12\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-cutaway-id"),
            ]),
            "textContent",
            [],
          ),
        ),
        v_unit,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-close-cutaway"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-view=\"overview\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_hold, [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-retest"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-rework=\"retested\"][data-acceptance=\"pass\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-stage"),
          ]),
        ),
        v_failed_stage,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_serial, "textContent", [])),
        v_unit,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("workshop-FT-12-retested"),
        ]),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_seek_end, [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-complete=\"true\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      let v_entries : @bridge.V = @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_history, "locator", [
                @bridge.value("li[data-entry]"),
              ]),
              "evaluateAll",
              [@bridge.get(@bridge.get(bindings, "probes"), "probe6")],
            ),
          )
        })
      })
      let v_before_reload : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_entries, []),
      )
      for
        item_17768 in @bridge.entries(
          @bridge.list([
            @bridge.value("failed"),
            @bridge.value("repair"),
            @bridge.value("retest"),
            @bridge.value("release"),
          ]),
        ) {
        let v_kind : @bridge.V = item_17768
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.checked_call(v_before_reload, "filter", [
              @bridge.value((v_entry : @bridge.V) => {
                @bridge.value(@bridge.equal(v_entry, v_kind))
              }),
            ]),
            "length",
          ),
          @bridge.value(1),
          @bridge.add(
            @bridge.add(
              @bridge.add(@bridge.value("Expected exactly one "), v_kind),
              @bridge.value(" record on "),
            ),
            v_unit,
          ),
        ])
        |> ignore
      }
      @bridge.resolve(@bridge.checked_call(v_page, "reload", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-workshop=\"FT-12\"][data-view=\"overview\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_serial, "textContent", [])),
        v_unit,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "deepEqual", [
        @bridge.resolve(@bridge.checked_invoke(v_entries, [])),
        v_before_reload,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "goto", [
          @bridge.add(v_url.val, @bridge.value("#ct-08")),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-workshop=\"CT-08\"][data-view=\"overview\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "notEqual", [
        @bridge.resolve(@bridge.checked_call(v_serial, "textContent", [])),
        v_unit,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "deepEqual", [
        @bridge.resolve(@bridge.checked_invoke(v_entries, [])),
        @bridge.list([]),
        @bridge.value("Rework history must stay on the individual device"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "deepEqual", [
        v_errors,
        @bridge.list([]),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "FT-12 browser rework, held refresh, fresh retest, recorded release and serial isolation verified.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_mobile.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_check_requests : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_open.val, [v_page]),
      )
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_page, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
          ]),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-enter"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-mode=\"workshop\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-walk"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-view=\"walk\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("向前")),
              ("exact", @bridge.value(true)),
            ]),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      let v_final_step : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(v_page, "locator", [
          @bridge.value("#equipment-steps button"),
        ]),
        "last",
        [],
      )
      @bridge.resolve(@bridge.checked_call(v_final_step, "tap", [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_final_step, "getAttribute", [
            @bridge.value("aria-current"),
          ]),
        ),
        @bridge.value("step"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-back"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-mode=\"campus\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-rooms [data-room=\"WC-07\"]"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-enter"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#equipment-stage[data-mode=\"workshop\"][data-workshop=\"WC-07\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(
                "#equipment-steps button[data-kind=\"calibration\"]",
              ),
            ]),
            "first",
            [],
          ),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-stage"),
            ]),
            "getAttribute",
            [@bridge.value("data-stage-kind")],
          ),
        ),
        @bridge.value("calibration"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-reading"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-inspect-trolley"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-cutaway=\"WC-07\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-close-cutaway"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-back"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-mode=\"campus\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_invoke(v_check_requests, []) |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "Mobile: room entry, walk controls, handoff selection, and return.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  v_assert.val = @bridge.invoke(v_require, [@bridge.value("node:assert/strict")])
  let group_218 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  v_access.val = @bridge.get(group_218, "access")
  v_mkdir.val = @bridge.get(group_218, "mkdir")
  v_write_file.val = @bridge.get(group_218, "writeFile")
  let group_284 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:path"),
  ])
  v_join.val = @bridge.get(group_284, "join")
  v_relative.val = @bridge.get(group_284, "relative")
  v_sep.val = @bridge.get(group_284, "sep")
  let group_338 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:url"),
  ])
  v_path_to_file_u_r_l.val = @bridge.get(group_338, "pathToFileURL")
  let group_385 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_385, "chromium")
  v_url.val = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "EQUIPMENT_URL"),
    () => @bridge.value("http://127.0.0.1:17883/landmark-studio/equipment.html"),
  )
  v_out.val = @bridge.get(
    @bridge.get(@bridge.global("process"), "env"),
    "EQUIPMENT_SCREENSHOT_DIR",
  )
  v_baseline.val = @bridge.get(
    @bridge.get(@bridge.global("process"), "env"),
    "EQUIPMENT_BASELINE_DIR",
  )
  v_station_ids.val = @bridge.list([
    @bridge.value("ST-01"),
    @bridge.value("DP-02"),
    @bridge.value("LI-03"),
    @bridge.value("ET-04"),
    @bridge.value("IN-05"),
    @bridge.value("TE-06"),
    @bridge.value("WC-07"),
    @bridge.value("CT-08"),
    @bridge.value("IM-09"),
    @bridge.value("CP-10"),
    @bridge.value("PK-11"),
    @bridge.value("FT-12"),
  ])
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([
                (
                  "channel",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "env"),
                      "BROWSER_CHANNEL",
                    ),
                    () => @bridge.value("chrome"),
                  ),
                ),
                (
                  "args",
                  @bridge.list([@bridge.value("--enable-unsafe-swiftshader")]),
                ),
              ]),
            ]),
          )
          {
            let outcome = @bridge.attempt_async(() => {
              let v_rework_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1440)),
                        ("height", @bridge.value(900)),
                      ]),
                    ),
                  ]),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_exercise_rework.val, [v_rework_page]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_rework_page, "close", []))
              |> ignore
              let v_desktop_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1440)),
                        ("height", @bridge.value(900)),
                      ]),
                    ),
                  ]),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_exercise_device_rooms.val, [
                  v_desktop_page,
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_desktop.val, [v_desktop_page]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_desktop_page, "close", []))
              |> ignore
              let v_mobile_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(390)),
                        ("height", @bridge.value(844)),
                      ]),
                    ),
                    ("isMobile", @bridge.value(true)),
                    ("hasTouch", @bridge.value(true)),
                    ("reducedMotion", @bridge.value("reduce")),
                  ]),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_mobile.val, [v_mobile_page]),
              )
              |> ignore
              let v_comparison : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_write_comparison.val, []),
              )
              if @bridge.truth(v_comparison) {
                @bridge.resolve(
                  @bridge.checked_call(v_mobile_page, "goto", [v_comparison]),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_mobile_page, "locator", [
                        @bridge.value("section"),
                      ]),
                      "count",
                      [],
                    ),
                  ),
                  @bridge.get(v_station_ids.val, "length"),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_mobile_page, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                    ]),
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                let v_image_sizes : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_mobile_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                  ]),
                )
                @bridge.checked_call(v_assert.val, "deepEqual", [
                  v_image_sizes,
                  @bridge.checked_call(@bridge.global("Array"), "from", [
                    @bridge.object([
                      (
                        "length",
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(v_station_ids.val, "length"),
                          ) *
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ]),
                    @bridge.value(() => {
                      @bridge.list([@bridge.value(1440), @bridge.value(900)])
                    }),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value(
                    "Comparison gallery verified: all 24 browser images and mobile layout.",
                  ),
                ])
                |> ignore
              }
              None
            })
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.missing
        })
      }),
      [],
    ),
    "catch",
    [
      @bridge.value((v_error : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
