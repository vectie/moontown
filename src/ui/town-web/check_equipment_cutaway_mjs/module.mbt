///|
/// scripts/check-equipment-cutaway.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mkdir : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_join : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_output : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_station_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_screenshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visible_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shell_and_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exercise_trolley : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exercise_rooms : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_model_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mobile : Ref[@bridge.V] = Ref(@bridge.missing)
  v_open.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_errors : @bridge.V = @bridge.list([])
      let v_requests : @bridge.V = @bridge.list([])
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
          let v_pathname : Ref[@bridge.V] = Ref(@bridge.missing)
          v_pathname.val = @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.call(v_request, "url", []),
            ]),
            "pathname",
          )
          @bridge.call(v_requests, "push", [
            @bridge.call(v_pathname.val, "slice", [
              @bridge.add(
                @bridge.call(v_pathname.val, "lastIndexOf", [@bridge.value("/")]),
                @bridge.value(1),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.checked_method_if(
          @bridge.resolve(@bridge.checked_call(v_page, "goto", [v_url.val])),
          "ok",
          [],
        ),
        @bridge.value("Equipment viewer must load"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-mode=\"campus\"][data-camera]"),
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
        @bridge.checked_call(v_requests, "filter", [
          @bridge.value((v_name : @bridge.V) => {
            @bridge.call(v_name, "startsWith", [
              @bridge.value("equipment-cutaway"),
            ])
          }),
        ]),
        @bridge.list([]),
        @bridge.value("Campus startup must defer cutaways"),
      ])
      |> ignore
      return @bridge.object([
        ("requests", v_requests),
        (
          "finish",
          @bridge.value(() => {
            @bridge.call(v_assert.val, "deepEqual", [
              v_errors,
              @bridge.list([]),
              @bridge.value("Unexpected browser error"),
            ])
            |> ignore
            @bridge.call(v_assert.val, "deepEqual", [
              @bridge.call(v_requests, "filter", [
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("fab.html")),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_name, @bridge.value("fab.js")),
                        )
                      },
                    ),
                    () => {
                      @bridge.call(v_name, "startsWith", [@bridge.value("fab-")])
                    },
                  )
                }),
              ]),
              @bridge.list([]),
              @bridge.value(
                "Equipment inspection must stay inside the equipment campus",
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ),
      ])
    })
  })
  v_screenshot.val = @bridge.value((v_page : @bridge.V, v_name : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_output.val))) {
        return @bridge.missing
      }
      @bridge.resolve(
        @bridge.checked_invoke(v_mkdir.val, [
          v_output.val,
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "screenshot", [
          @bridge.object([
            (
              "path",
              @bridge.checked_invoke(v_join.val, [
                v_output.val,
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
  v_visible_cutaway.val = @bridge.value((v_page : @bridge.V, v_id : @bridge.V) => {
    @bridge.promise(() => {
      let v_scene : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.add(
          @bridge.add(
            @bridge.value(
              "#equipment-stage[data-view=\"cutaway\"][data-cutaway=\"",
            ),
            v_id,
          ),
          @bridge.value("\"]"),
        ),
      ])
      @bridge.resolve(@bridge.checked_call(v_scene, "waitFor", [])) |> ignore
      let v_panel : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-mechanics"),
      ])
      @bridge.resolve(@bridge.checked_call(v_panel, "waitFor", [])) |> ignore
      let v_assemblies : @bridge.V = @bridge.checked_call(v_panel, "locator", [
        @bridge.value("#equipment-assemblies button"),
      ])
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.resolve(@bridge.checked_call(v_assemblies, "count", [])),
            @bridge.value(4),
            ">=",
          ),
        ),
        @bridge.add(
          v_id,
          @bridge.value(" needs at least four inspectable assemblies"),
        ),
      ])
      |> ignore
      return @bridge.object([("scene", v_scene), ("assemblies", v_assemblies)])
    })
  })
  v_shell_and_motion.val = @bridge.value((
    v_page : @bridge.V,
    v_assemblies : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_shell : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-shell"),
      ])
      let v_initial : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_shell, "getAttribute", [
          @bridge.value("aria-pressed"),
        ]),
      )
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_initial, @bridge.value("true"))),
          () => @bridge.value(@bridge.equal(v_initial, @bridge.value("false"))),
        ),
      ])
      |> ignore
      let v_canvas : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-canvas"),
      ])
      let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-stage"),
      ])
      let v_before_shell : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_canvas, "screenshot", []),
      )
      let v_before_camera : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-camera"),
        ]),
      )
      let v_before_phase : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-phase"),
          ]),
          "inputValue",
          [],
        ),
      )
      @bridge.resolve(@bridge.checked_call(v_shell, "click", [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_shell, "getAttribute", [
            @bridge.value("aria-pressed"),
          ]),
        ),
        @bridge.checked_invoke(@bridge.global("String"), [
          @bridge.value(!@bridge.equal(v_initial, @bridge.value("true"))),
        ]),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.checked_call(v_before_shell, "equals", [
              @bridge.resolve(@bridge.checked_call(v_canvas, "screenshot", [])),
            ]),
          ),
        ),
        @bridge.value("The shell switch must change the rendered model"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_initial, @bridge.value("false"))),
        ) {
        @bridge.checked_call(v_assert.val, "notEqual", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-camera"),
            ]),
          ),
          v_before_camera,
          @bridge.value("The closed enclosure must be framed independently"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.value("facade-ST-01"),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_shell, "click", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
            v_before_camera,
          ]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-phase"),
              ]),
              "inputValue",
              [],
            ),
          ),
          v_before_phase,
          @bridge.value("Cover inspection must preserve the component pose"),
        ])
        |> ignore
      }
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_shell, "getAttribute", [
            @bridge.value("aria-pressed"),
          ]),
        ),
        @bridge.value("false"),
      ])
      |> ignore
      let v_phase : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-phase"),
      ])
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "first", []),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-assemble"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-assemble[aria-pressed=true]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_phase, "press", [@bridge.value("End")]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_phase, "inputValue", [])),
        @bridge.value("100"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_phase, "press", [@bridge.value("Home")]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_phase, "inputValue", [])),
        @bridge.value("0"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cutaway-ST-01-wheel-assembly"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cutaway-ST-01-drive"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-run"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_phase, "fill", [@bridge.value("54")]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cutaway-ST-01-tape-payout"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "last", []),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-run"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-run[aria-pressed=true]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_phase, "press", [@bridge.value("Home")]),
      )
      |> ignore
      let v_phase_bounds : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_phase, "boundingBox", []),
      )
      if @bridge.truth(v_phase_bounds) {
        @bridge.resolve(
          @bridge.checked_call(v_phase, "fill", [@bridge.value("55")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.value("cutaway-ST-01-gripper-operation"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_phase, "press", [@bridge.value("Home")]),
        )
        |> ignore
      }
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-cycle"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
          @bridge.null_value,
          @bridge.object([("timeout", @bridge.value(8000))]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_exercise_trolley.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
        @bridge.value("#equipment-stage"),
      ])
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
            @bridge.value("#equipment-stage[data-mode=\"workshop\"]"),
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
              @bridge.value("#equipment-steps button"),
            ]),
            "nth",
            [@bridge.value(3)],
          ),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-stage[data-stage=\"3\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      let v_parked : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-time"),
        ]),
      )
      let v_pose : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-trolley"),
        ]),
      )
      let v_serial : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-serial"),
          ]),
          "textContent",
          [],
        ),
      )
      @bridge.checked_call(v_assert.val, "equal", [
        v_serial,
        @bridge.value("OHT-ST01-0027"),
      ])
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
      let group_5238 : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_visible_cutaway.val, [
          v_page,
          @bridge.value("ST-01"),
        ]),
      )
      let v_assemblies : @bridge.V = @bridge.get(group_5238, "assemblies")
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_assemblies, "count", [])),
        @bridge.value(6),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "match", [
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_call(v_assemblies, "allTextContents", []),
          ),
          "join",
          [@bridge.value("｜")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "轮组.*电机.*吊带.*抓具.*感应供电.*装载口与真空开门",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cutaway-ST-01"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_shell_and_motion.val, [v_page, v_assemblies]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "last", []),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-run"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-phase"),
          ]),
          "fill",
          [@bridge.value("63")],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cutaway-ST-01-fims-open"),
        ]),
      )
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
            @bridge.value(
              "#equipment-stage[data-mode=\"workshop\"]:not([data-view=\"cutaway\"])[data-stage=\"3\"]",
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
            @bridge.value("data-time"),
          ]),
        ),
        v_parked,
        @bridge.value("Inspection must preserve the workshop clock"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-trolley"),
          ]),
        ),
        v_pose,
        @bridge.value("Inspection must preserve the parked trolley pose"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-serial"),
            ]),
            "textContent",
            [],
          ),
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
      @bridge.missing
    })
  })
  v_exercise_rooms.val = @bridge.value((
    v_page : @bridge.V,
    v_requests : @bridge.V,
  ) => {
    @bridge.promise(() => {
      for
        item_6360 in @bridge.entries(
          @bridge.checked_call(v_station_ids.val, "slice", [@bridge.value(1)]),
        ) {
        let v_id : @bridge.V = item_6360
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
        let v_before_inspection : @bridge.V = @bridge.get(v_requests, "length")
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-inspect"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let group_6587 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_visible_cutaway.val, [v_page, v_id]),
        )
        let v_assemblies : @bridge.V = @bridge.get(group_6587, "assemblies")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
              () => @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
            ),
          ) {
          let v_loaded : @bridge.V = @bridge.checked_call(v_requests, "slice", [
            v_before_inspection,
          ])
          let v_model : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
            ) {
            @bridge.value("package")
          } else {
            @bridge.value("test-cell")
          }
          let v_other : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
            ) {
            @bridge.value("test-cell")
          } else {
            @bridge.value("package")
          }
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.checked_call(v_loaded, "includes", [
              @bridge.add(
                @bridge.add(@bridge.value("equipment-cutaway-"), v_model),
                @bridge.value(".js"),
              ),
            ]),
            @bridge.add(v_id, @bridge.value(" must load its own model")),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_loaded, "includes", [
                  @bridge.add(
                    @bridge.add(@bridge.value("equipment-cutaway-"), v_other),
                    @bridge.value(".js"),
                  ),
                ]),
              ),
            ),
            @bridge.add(
              v_id,
              @bridge.value(" must not pull the other packaging model"),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("DP-02"))),
          ) {
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_requests, "includes", [
                  @bridge.value("equipment-cutaway-references.js"),
                ]),
              ),
            ),
            @bridge.value("Reference data must wait for its own foldout"),
          ])
          |> ignore
        }
        let v_references : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("#equipment-mechanics-references"),
        ])
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_references, "locator", [
              @bridge.value("summary"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_references, "getByRole", [
                @bridge.value("link"),
              ]),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.checked_call(v_requests, "includes", [
            @bridge.value("equipment-cutaway-references.js"),
          ]),
          @bridge.add(
            v_id,
            @bridge.value(" must show the source beside its model"),
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("LI-03"),
                @bridge.value("CT-08"),
                @bridge.value("PK-11"),
              ]),
              "includes",
              [v_id],
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.add(@bridge.value("cutaway-"), v_id),
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_references, "locator", [
              @bridge.value("summary"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-shell"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-shell"),
              ]),
              "getAttribute",
              [@bridge.value("aria-pressed")],
            ),
          ),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(@bridge.value("facade-"), v_id),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-shell"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_phase : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("#equipment-phase"),
        ])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("DP-02"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "first", []),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("62")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-transfer"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("17")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-indexer-exploded"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("54")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-indexing"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("52")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-gas-plenums"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("20")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-heater-exploded"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("41")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-heater-lift"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(4)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("46")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-pumpdown"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("75")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-vacuum-pickup"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "last", []),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("88")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-DP-02-deposition-cycle"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "first", []),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("14")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-chuck-assembly"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("51")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-chuck-index"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("17")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-blade-setup"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("72")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-spindle-cut"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("33")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-spindle-assembly"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("23")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-die-release"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("55")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-PK-11-die-transfer"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("15")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("precision-PK-11-anvil"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("ET-04"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("36")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-rf-assembly"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("56")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-rf-tuning"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-assemble"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("16")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-chuck-stack"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("51")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-chuck-cooling"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "last", []),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("8")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-ring-open"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("50")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-ring-closed"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("50")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-turbo-open"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "last", []),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("66")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("cutaway-ET-04-process-exhaust"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_id, @bridge.value("WC-07"))),
              () => @bridge.value(@bridge.equal(v_id, @bridge.value("IM-09"))),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_id, @bridge.value("WC-07"))),
                ) {
                @bridge.checked_call(v_assemblies, "first", [])
              } else {
                @bridge.checked_call(v_assemblies, "last", [])
              },
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_id, @bridge.value("WC-07"))),
                ) {
                @bridge.value("55")
              } else {
                @bridge.value("12")
              },
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.add(
                @bridge.add(@bridge.value("cutaway-"), v_id),
                @bridge.value("-operation"),
              ),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("WC-07"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("33")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-atomizer-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("43")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-atomizer-sweep"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("72")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-back-rinse"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("55")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-diaphragm-open"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("90")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-diaphragm-closed"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("18")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-recovery-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("46")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-gas-liquid"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("88")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-dry-exhaust"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "filter", [
                  @bridge.object([
                    ("hasText", @bridge.value("分类回收与排液")),
                  ]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("69")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-WC-07-classified-reclaim"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("IM-09"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("7")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-wafer-scan"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "first", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("26")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-source-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("57")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-source-extraction"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("42")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-mass-selection"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("12")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-parallel-scan"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "last", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("19")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IM-09-energy-filter"),
              ]),
            )
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("CP-10"),
                @bridge.value("IN-05"),
                @bridge.value("FT-12"),
              ]),
              "includes",
              [v_id],
            ),
          ) {
          let group_14597 : @bridge.V = @bridge.get(
            @bridge.object([
              ("CP-10", @bridge.list([@bridge.value(1), @bridge.value("39")])),
              ("IN-05", @bridge.list([@bridge.value(2), @bridge.value("28")])),
              ("FT-12", @bridge.list([@bridge.value(2), @bridge.value("53")])),
            ]),
            @bridge.text(v_id),
          )
          let v_index : @bridge.V = @bridge.get(group_14597, "0")
          let v_value : @bridge.V = @bridge.get(group_14597, "1")
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [v_index]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_phase, "fill", [v_value]))
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.add(
                @bridge.add(@bridge.value("cutaway-"), v_id),
                @bridge.value("-contact"),
              ),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("IN-05"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("23")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-focus-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("24")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-focus-error"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("75")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-focus-confirmed"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "first", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("20")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-raster-stage"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("30")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-dark-field"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "first", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("43")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-stage-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(4)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("43")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-edge-scan"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("96")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-IN-05-notch-aligned"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("CP-10"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("56")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-double-brush"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("20")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-diamond-face"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("45")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-pad-conditioning"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("93")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-conditioner-rinse"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(4)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("32")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-slurry-manifold"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("77")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-manifold-rinse"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(5)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("14")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-ring-underside"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("56")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-ring-slurry"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "filter", [
                  @bridge.object([
                    ("hasText", @bridge.value("抛光窗与在位量测")),
                  ]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("64")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CP-10-in-situ-window"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("12")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-instrument-assembly"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("46")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-instrument-cooling"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("66")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-instrument-test"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("38")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-thermal-contact"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("35")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-thermal-exploded"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("99")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-sorted"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "first", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("72")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-tray-separated"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("99")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-FT-12-tray-infeed"),
              ]),
            )
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("LI-03"),
                @bridge.value("TE-06"),
                @bridge.value("CT-08"),
              ]),
              "includes",
              [v_id],
            ),
          ) {
          let group_18968 : @bridge.V = @bridge.get(
            @bridge.object([
              ("LI-03", @bridge.list([@bridge.value(0), @bridge.value("60")])),
              ("TE-06", @bridge.list([@bridge.value(1), @bridge.value("64")])),
              ("CT-08", @bridge.list([@bridge.value(2), @bridge.value("28")])),
            ]),
            @bridge.text(v_id),
          )
          let v_index : @bridge.V = @bridge.get(group_18968, "0")
          let v_value : @bridge.V = @bridge.get(group_18968, "1")
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "nth", [v_index]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_phase, "fill", [v_value]))
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.add(
                @bridge.add(@bridge.value("cutaway-"), v_id),
                @bridge.value("-mechanism"),
              ),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("TE-06"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("33")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-TE-06-head-docking"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("63")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-TE-06-head-contact"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-assemble"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("46")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-TE-06-head-exploded"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("47")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-TE-06-foup-latch"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("89")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-TE-06-wafer-extraction"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("99")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("precision-TE-06-silicon-on-chuck"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("LI-03"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("33")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-LI-03-prepulse"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("25")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("precision-LI-03-six-inch-mask"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("48")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-LI-03-projection"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(2)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("23")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-LI-03-wafer-stages"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("54")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-LI-03-wafer-handoff"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("CT-08"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("57")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CT-08-bake"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(1)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("63")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CT-08-coat-recovery"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "nth", [@bridge.value(3)]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#equipment-run"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("69")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CT-08-slit-rinse"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "first", []),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("56")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CT-08-exposure-handoff"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_assemblies, "filter", [
                  @bridge.object([
                    ("hasText", @bridge.value("显影杯双喷嘴背洗")),
                  ]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_phase, "fill", [@bridge.value("47")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("cutaway-CT-08-dual-back-rinse"),
              ]),
            )
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "filter", [
                @bridge.object([
                  ("hasText", @bridge.value("DFD6363 标称轴行程")),
                ]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "filter", [
                @bridge.object([
                  ("hasText", @bridge.value("AT93000 测试头对接")),
                ]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
        } else {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "last", []),
              "click",
              [],
            ),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-run"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
              () => @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
                ) {
                @bridge.value("89")
              } else {
                @bridge.value("44")
              },
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.add(@bridge.value("precision-"), v_id),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("FT-12"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "filter", [
                @bridge.object([
                  ("hasText", @bridge.value("M4871 基础八工位压接")),
                ]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("44")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("precision-FT-12-parallel-load"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("68")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("precision-FT-12-parallel-contact"),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("PK-11"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "filter", [
                @bridge.object([
                  ("hasText", @bridge.value("DFD6363 自动换刀")),
                ]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("45")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("precision-PK-11-abc"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_assemblies, "filter", [
                @bridge.object([
                  ("hasText", @bridge.value("AD830 Plus 维修舱")),
                ]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#equipment-run"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_phase, "fill", [@bridge.value("55")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("precision-PK-11-service"),
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-phase"),
            ]),
            "press",
            [@bridge.value("Home")],
          ),
        )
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
              @bridge.value(
                "#equipment-stage[data-mode=\"campus\"]:not([data-view=\"cutaway\"])",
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
                @bridge.add(
                  @bridge.add(
                    @bridge.value("#equipment-rooms [data-room=\""),
                    v_id,
                  ),
                  @bridge.value("\"]"),
                ),
              ]),
              "getAttribute",
              [@bridge.value("aria-pressed")],
            ),
          ),
          @bridge.value("true"),
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_inspect_model_motion.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_models : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_page, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
          v_station_ids.val,
        ]),
      )
      let v_failures : @bridge.V = @bridge.list([])
      for item_23286 in @bridge.entries(v_models) {
        let group_23297 : @bridge.V = item_23286
        let v_id : @bridge.V = @bridge.get(group_23297, "id")
        let v_meshes : @bridge.V = @bridge.get(group_23297, "meshes")
        let v_shell_meshes : @bridge.V = @bridge.get(group_23297, "shellMeshes")
        let v_motion : @bridge.V = @bridge.get(group_23297, "motion")
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_meshes, v_shell_meshes, ">")),
            () => {
              @bridge.value(
                @bridge.compare(v_shell_meshes, @bridge.value(0), ">"),
              )
            },
          ),
          @bridge.add(
            v_id,
            @bridge.value(" needs a shell and mechanical geometry"),
          ),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_motion, "length"),
              @bridge.value(4),
              ">=",
            ),
          ),
          @bridge.add(v_id, @bridge.value(" needs four assemblies")),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.checked_construct(@bridge.global("Set"), [
              @bridge.checked_call(v_motion, "map", [
                @bridge.value((v_assembly : @bridge.V) => {
                  @bridge.get(v_assembly, "name")
                }),
              ]),
            ]),
            "size",
          ),
          @bridge.get(v_motion, "length"),
          @bridge.add(v_id, @bridge.value(" repeats an assembly name")),
        ])
        |> ignore
        for item_23637 in @bridge.entries(v_motion) {
          let group_23648 : @bridge.V = item_23637
          let v_name : @bridge.V = @bridge.get(group_23648, "name")
          let v_modes : @bridge.V = @bridge.get(group_23648, "modes")
          for item_23681 in @bridge.entries(v_modes) {
            let group_23692 : @bridge.V = item_23681
            let v_mode : @bridge.V = @bridge.get(group_23692, "mode")
            let v_moving : @bridge.V = @bridge.get(group_23692, "moving")
            let v_repeatable : @bridge.V = @bridge.get(
              group_23692, "repeatable",
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_moving))) {
              @bridge.checked_call(v_failures, "push", [
                @bridge.add(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(@bridge.add(v_id, @bridge.value(" ")), v_name),
                      @bridge.value(" "),
                    ),
                    v_mode,
                  ),
                  @bridge.value(" did not change actual local transforms"),
                ),
              ])
              |> ignore
            }
            if @bridge.truth(@bridge.value(!@bridge.truth(v_repeatable))) {
              @bridge.checked_call(v_failures, "push", [
                @bridge.add(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(@bridge.add(v_id, @bridge.value(" ")), v_name),
                      @bridge.value(" "),
                    ),
                    v_mode,
                  ),
                  @bridge.value(" did not restore its initial pose"),
                ),
              ])
              |> ignore
            }
          }
        }
      }
      @bridge.checked_call(v_assert.val, "deepEqual", [
        v_failures,
        @bridge.list([]),
      ])
      |> ignore
      let v_count : @bridge.V = @bridge.checked_call(v_models, "reduce", [
        @bridge.value((v_sum : @bridge.V, v_model : @bridge.V) => {
          @bridge.add(
            v_sum,
            @bridge.get(@bridge.get(v_model, "motion"), "length"),
          )
        }),
        @bridge.value(0),
      ])
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.add(
          @bridge.add(
            @bridge.value("Actual object transforms verified for "),
            v_count,
          ),
          @bridge.value(" assemblies in 12 shops (assembly and operation)."),
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_mobile.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      let v_network : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_open.val, [v_page]),
      )
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-inspect"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      let group_24324 : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_visible_cutaway.val, [
          v_page,
          @bridge.value("ST-01"),
        ]),
      )
      let v_assemblies : @bridge.V = @bridge.get(group_24324, "assemblies")
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-shell"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-shell"),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_assemblies, "last", []),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-shell"),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("false"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#equipment-run"),
          ]),
          "tap",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#equipment-run"),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_page, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
          ]),
        ),
        @bridge.value(true),
      ])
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
            @bridge.value(
              "#equipment-stage[data-mode=\"campus\"]:not([data-view=\"cutaway\"])",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_network, "finish", []) |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "Mobile: entry, assembly selection, operation, and return verified.",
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
  let group_217 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  v_mkdir.val = @bridge.get(group_217, "mkdir")
  let group_264 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:path"),
  ])
  v_join.val = @bridge.get(group_264, "join")
  let group_303 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_303, "chromium")
  v_url.val = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "EQUIPMENT_URL"),
    () => @bridge.value("http://127.0.0.1:17883/landmark-studio/equipment.html"),
  )
  v_output.val = @bridge.get(
    @bridge.get(@bridge.global("process"), "env"),
    "EQUIPMENT_SCREENSHOT_DIR",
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
              let v_desktop : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1440)),
                        ("height", @bridge.value(900)),
                      ]),
                    ),
                    ("reducedMotion", @bridge.value("reduce")),
                  ]),
                ]),
              )
              let v_network : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_open.val, [v_desktop]),
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(@bridge.global("process"), "env"),
                        "EQUIPMENT_MODELS_ONLY",
                      ),
                      @bridge.value("1"),
                    ),
                  ),
                ) {
                @bridge.resolve(
                  @bridge.checked_invoke(v_inspect_model_motion.val, [v_desktop]),
                )
                |> ignore
                @bridge.checked_call(v_network, "finish", []) |> ignore
                return Some(@bridge.missing)
              }
              @bridge.resolve(
                @bridge.checked_invoke(v_exercise_trolley.val, [v_desktop]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.get(v_network, "requests"),
                    "filter",
                    [
                      @bridge.value((v_name : @bridge.V) => {
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value(
                              "^equipment-cutaway-(vacuum|optics|wet|package)",
                            ),
                            @bridge.value(""),
                          ]),
                          "test",
                          [v_name],
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
                @bridge.value(0),
                @bridge.value(
                  "An ST-01 inspection must not load other model families",
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_exercise_rooms.val, [
                  v_desktop,
                  @bridge.get(v_network, "requests"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_inspect_model_motion.val, [v_desktop]),
              )
              |> ignore
              @bridge.checked_call(v_network, "finish", []) |> ignore
              @bridge.resolve(@bridge.checked_call(v_desktop, "close", []))
              |> ignore
              let v_phone : @bridge.V = @bridge.resolve(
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
              @bridge.resolve(@bridge.checked_invoke(v_mobile.val, [v_phone]))
              |> ignore
              None
            })
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => return @bridge.invalid(failure)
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
