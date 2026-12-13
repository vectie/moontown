///|
/// src/ui/rabbita-town/scripts/everyday-street-journey.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_program : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_venue : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_events : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_failed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_writes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_kept : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_link : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_first : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_later : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_buyer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prior_queries : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cutaways : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_errors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_timeout : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_shot : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_visit : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_street : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_visible : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_click : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mobile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_desktop : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_json : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_profile_street : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_journey : Ref[@bridge.V] = Ref(@bridge.missing)
    // out of production and measure the first rendered model, not the HTML shell.
    v_profile_street.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_metrics : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "emulateMedia", [
            @bridge.object([("reducedMotion", @bridge.value("no-preference"))]),
          ]),
        )
        |> ignore
        let v_cdp : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "context", []),
            "newCDPSession",
            [v_page.val],
          ),
        )
        @bridge.resolve(
          @bridge.checked_call(v_cdp, "send", [
            @bridge.value("Performance.enable"),
          ]),
        )
        |> ignore
        v_metrics.val = @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_call(@bridge.global("Object"), "fromEntries", [
              @bridge.checked_call(
                @bridge.get(
                  @bridge.resolve(
                    @bridge.checked_call(v_cdp, "send", [
                      @bridge.value("Performance.getMetrics"),
                    ]),
                  ),
                  "metrics",
                ),
                "map",
                [
                  @bridge.value((v_m : @bridge.V) => {
                    @bridge.list([
                      @bridge.get(v_m, "name"),
                      @bridge.get(v_m, "value"),
                    ])
                  }),
                ],
              ),
            ])
          })
        })
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "addInitScript", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "TOWN_COMPACT",
                ),
                @bridge.value("1"),
              ),
            ),
          ]),
        )
        |> ignore
        let v_activity : @bridge.V = @bridge.list([
          @bridge.object([
            ("id", @bridge.value("g3")),
            ("state", @bridge.value("published")),
            ("title", @bridge.value("画友会")),
            ("location", @bridge.value("未来中心 G 座三层")),
            ("place_id", @bridge.value("future-center-g3")),
            ("starts_ms", @bridge.add(v_now.val, @bridge.value(100000))),
            ("ends_ms", @bridge.add(v_now.val, @bridge.value(600000))),
            ("capacity", @bridge.value(10)),
            ("equipment", @bridge.value("ST-01")),
          ]),
        ])
        let v_sizes : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.global("process"), "env"),
                "TOWN_WIDTHS",
              ),
              () => @bridge.value("390,1280,3840"),
            ),
            "split",
            [@bridge.value(",")],
          ),
          "map",
          [@bridge.global("Number")],
        )
        for item_8106 in @bridge.entries(v_sizes) {
          let v_width : @bridge.V = item_8106
          let v_height : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_width, @bridge.value(390))),
            ) {
            @bridge.value(844)
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_width, @bridge.value(3840))),
            ) {
            @bridge.value(2160)
          } else {
            @bridge.value(800)
          }
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "setViewportSize", [
              @bridge.object([("width", v_width), ("height", v_height)]),
            ]),
          )
          |> ignore
          ({
            v_events.val = @bridge.list([])
            v_events.val
          })
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_street.val]))
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_visible.val, [
              @bridge.value(".street-art-preview"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForLoadState", [
              @bridge.value("networkidle"),
            ]),
          )
          |> ignore
          let v_start : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_metrics.val, []),
          )
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_page.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
            ]),
          )
          let v_end : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_metrics.val, []),
          )
          @bridge.checked_call(@bridge.global("console"), "log", [
            @bridge.value("wheel"),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              {
                let object_8560 = @bridge.object([])
                @bridge.put(object_8560, "width", v_width) |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_8560, v_result,
                ])
                |> ignore
                @bridge.put(
                  object_8560,
                  "taskMs",
                  @bridge.checked_call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(@bridge.value(1000)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_end, "TaskDuration")) -
                          @bridge.number(@bridge.get(v_start, "TaskDuration")),
                        ),
                      ),
                    ),
                  ]),
                )
                |> ignore
                @bridge.put(
                  object_8560,
                  "layouts",
                  @bridge.value(
                    @bridge.number(@bridge.get(v_end, "LayoutCount")) -
                    @bridge.number(@bridge.get(v_start, "LayoutCount")),
                  ),
                )
                |> ignore
                @bridge.put(
                  object_8560,
                  "heapMB",
                  @bridge.checked_call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_end, "JSHeapUsedSize")) /
                      @bridge.number(@bridge.value(1048576)),
                    ),
                  ]),
                )
                |> ignore
                object_8560
              },
            ]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_width, @bridge.value(3840))),
            ) {
            let v_traffic : @bridge.V = @bridge.value(() => {
              @bridge.call(v_page.val, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
              ])
            })
            let v_a : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_traffic, []),
            )
            @bridge.resolve(
              @bridge.checked_call(v_page.val, "waitForTimeout", [
                @bridge.value(400),
              ]),
            )
            |> ignore
            let v_b : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_traffic, []),
            )
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.value("traffic after zoom"),
              @bridge.get(v_b, "visible"),
              @bridge.value("visible"),
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_a, "seconds"),
                  @bridge.get(v_b, "seconds"),
                ),
              ),
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_a, "position"),
                  ]),
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_b, "position"),
                  ]),
                ),
              ),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(@bridge.get(v_a, "visible"), () => {
                  @bridge.get(v_b, "visible")
                }),
              ) {
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "notDeepEqual",
                [@bridge.get(v_a, "position"), @bridge.get(v_b, "position")],
              )
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_width, @bridge.value(390))),
            ) {
            continue
          }
          ({
            v_events.val = v_activity
            v_events.val
          })
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_visit.val, [
              @bridge.value(
                "/town/?view=living-room&community=1&street-content=events/g3",
              ),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_visible.val, [
              @bridge.value("#nh-view-equipment"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForLoadState", [
              @bridge.value("networkidle"),
            ]),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_cutaways.val,
            @bridge.value(0),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
            ]),
          )
          |> ignore
          let v_t0 : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_metrics.val, []),
          )
          @bridge.resolve(
            @bridge.checked_invoke(v_click.val, [
              @bridge.value("#nh-view-equipment"),
            ]),
          )
          |> ignore
          let v_frame : @bridge.V = @bridge.checked_call(
            v_page.val,
            "frameLocator",
            [@bridge.value(".nh-equipment iframe")],
          )
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-stage[data-cutaway=\"ST-01\"]"),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          let v_t1 : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_metrics.val, []),
          )
          let v_sample : @bridge.V = @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-stage"),
              ]),
              "evaluate",
              [@bridge.get(@bridge.get(bindings, "probes"), "probe7")],
            ),
          )
          let v_paints : @bridge.V = @bridge.value(() => {
            @bridge.call(v_page.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
            ])
          })
          let v_start_paints : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_paints, []),
          )
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForTimeout", [
              @bridge.value(1000),
            ]),
          )
          |> ignore
          let v_hidden_paints : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.resolve(@bridge.checked_invoke(v_paints, [])),
            ) -
            @bridge.number(v_start_paints),
          )
          @bridge.resolve(
            @bridge.checked_invoke(v_shot.val, [@bridge.value("cutaway")]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-close-cutaway"),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_visible.val, [
              @bridge.value("#nh-view-equipment:focus"),
            ]),
          )
          |> ignore
          @bridge.checked_call(@bridge.global("console"), "log", [
            @bridge.value("cutaway"),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              {
                let object_10188 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_10188, v_sample,
                ])
                |> ignore
                @bridge.put(object_10188, "hiddenPaints", v_hidden_paints)
                |> ignore
                @bridge.put(
                  object_10188,
                  "taskMs",
                  @bridge.checked_call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(@bridge.value(1000)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_t1, "TaskDuration")) -
                          @bridge.number(@bridge.get(v_t0, "TaskDuration")),
                        ),
                      ),
                    ),
                  ]),
                )
                |> ignore
                @bridge.put(
                  object_10188,
                  "heapMB",
                  @bridge.checked_call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_t1, "JSHeapUsedSize")) /
                      @bridge.number(@bridge.value(1048576)),
                    ),
                  ]),
                )
                |> ignore
                object_10188
              },
            ]),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_errors.val,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    })
    v_journey.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_street.val]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-art-preview"),
          ]),
        )
        |> ignore
        let v_thumb : @bridge.V = @bridge.checked_call(v_page.val, "locator", [
          @bridge.value(".street-art-preview"),
        ])
        let v_name : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_thumb, "innerText", []),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [v_name])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("01-street")]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
            ]),
          ),
          @bridge.value(true),
          @bridge.value(
            "published world must load under the public gateway scope",
          ),
        ])
        |> ignore
        for
          item_10696 in @bridge.entries(
            @bridge.list([
              @bridge.value("#street-location"),
              @bridge.value("#street-me"),
              @bridge.value(".street-art-preview"),
            ]),
          ) {
          let v_selector : @bridge.V = item_10696
          let v_box : @bridge.V = @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [v_selector]),
              "boundingBox",
              [],
            ),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_box, "width"),
                  @bridge.value(44),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_box, "height"),
                    @bridge.value(44),
                    ">=",
                  ),
                )
              },
            ),
          ])
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value("#street-location"),
            ]),
            "focus",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Enter"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-overview"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [@bridge.value("#street-fab")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Escape"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-location:focus"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".street-menu[open]"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-me")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [@bridge.value("#street-mine")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#street-character"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-character-dialog[open]"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("01-character")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Escape"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value("#street-character-dialog"),
            ]),
            "waitFor",
            [@bridge.object([("state", @bridge.value("detached"))])],
          ),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_thumb, "click", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-gallery[open]"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".street-gallery h2"),
              ]),
              "innerText",
              [],
            ),
          ),
          v_name,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", @bridge.value("下一幅"))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_next : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value(".street-gallery h2"),
            ]),
            "innerText",
            [],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          v_next, v_name,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", @bridge.value("留在橱窗"))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("02-gallery")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Escape"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-art-preview:focus"),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_mobile.val, [])) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_street.val]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-art-preview"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_thumb, "innerText", [])),
          v_next,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("03-mobile")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe11"),
            ]),
          ),
          @bridge.value(
            "mobile entry uses the phone camera after history restoration",
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#street-location"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-places a[href*=\"layer=compute\"]"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-me")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-character"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".street-menu[open]"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Escape"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-events")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#neighborhood-panel"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "getByRole", [
                @bridge.value("link"),
                @bridge.object([("name", @bridge.value("看往期选展"))]),
              ]),
              "getAttribute",
              [@bridge.value("href")],
            ),
          ),
          @bridge.value("/disp/#track"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#neighborhood-close"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-events:focus"),
          ]),
        )
        |> ignore
        ({
          v_failed.val = @bridge.value(true)
          v_failed.val
        })
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_street.val]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#street-events[title=\"暂未连接\"]"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_thumb, "count", [])),
          @bridge.value(0),
        ])
        |> ignore
        ({
          v_failed.val = @bridge.value(false)
          v_failed.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-events")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-art-preview"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Empty day, pin, focus, offline and mobile return passed",
          ),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_desktop.val, [])) |> ignore
        ({
          v_events.val = @bridge.checked_call(
            @bridge.list([@bridge.value("other"), @bridge.value("g3")]),
            "map",
            [
              @bridge.value((v_id : @bridge.V, v_i : @bridge.V) => {
                @bridge.object([
                  ("id", v_id),
                  ("state", @bridge.value("published")),
                  (
                    "title",
                    @bridge.get(
                      @bridge.list([
                        @bridge.value("露台晨读"),
                        @bridge.value("一层发起的画友会"),
                      ]),
                      @bridge.text(v_i),
                    ),
                  ),
                  ("location", @bridge.value("未来中心 G 座三层")),
                  (
                    "place_id",
                    if @bridge.truth(v_i) {
                      @bridge.value("future-center-g3")
                    } else {
                      @bridge.value("")
                    },
                  ),
                  ("starts_ms", @bridge.add(v_now.val, @bridge.value(100000))),
                  ("ends_ms", @bridge.add(v_now.val, @bridge.value(600000))),
                  ("capacity", @bridge.value(10)),
                ])
              }),
            ],
          )
          v_events.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.add(
              v_street.val,
              @bridge.value("&layer=indoor&building=future-center-g3"),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".town-space-host canvas"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#g3-events")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "getByText", [
                @bridge.value("一层发起的画友会"),
              ]),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page.val, "getByText", [
                  @bridge.value("露台晨读"),
                ]),
                "first",
                [],
              ),
              "isVisible",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("04-room")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".space-toolbar"),
              ]),
              "getByRole",
              [
                @bridge.value("button"),
                @bridge.object([("name", @bridge.value("全层"))]),
              ],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".space-toolbar"),
              ]),
              "getByRole",
              [
                @bridge.value("button"),
                @bridge.object([("name", @bridge.value("复位"))]),
              ],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_mobile.val, [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("04-room-mobile")]),
        )
        |> ignore
        let v_meeting : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_page.val, "locator", [
            @bridge.value("#neighborhood-panel .nh-card"),
          ]),
          "filter",
          [
            @bridge.object([
              ("hasText", @bridge.value("一层发起的画友会")),
            ]),
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(v_meeting, "click", [
            @bridge.object([
              (
                "position",
                @bridge.object([
                  ("x", @bridge.value(50)),
                  ("y", @bridge.value(60)),
                ]),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#neighborhood-back:focus"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page.val, "keyboard"), "press", [
            @bridge.value("Enter"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#neighborhood-panel .nh-card-open:focus"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(
                  ".pack-bridge-launch:visible,.street-floor .space-objects:visible",
                ),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".street-floor"),
              ]),
              "evaluate",
              [@bridge.get(@bridge.get(bindings, "probes"), "probe12")],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_desktop.val, [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#neighborhood-close"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#g3-events:focus"),
          ]),
        )
        |> ignore
        ({
          v_scene.val = @bridge.value("mine")
          v_scene.val
        })
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_street.val]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-events")]),
        )
        |> ignore
        let v_panel : @bridge.V = @bridge.checked_call(v_page.val, "locator", [
          @bridge.value("#neighborhood-panel"),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#neighborhood-back"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-open-events-g3:focus"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_panel, "getByText", [
                @bridge.value("我的"),
                @bridge.object([("exact", @bridge.value(true))]),
              ]),
              "first",
              [],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_panel, "getByText", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("从南门进"),
                @bridge.value(""),
              ]),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(
                @bridge.resolve(@bridge.checked_call(v_panel, "innerText", [])),
                "includes",
                [@bridge.value("never-show")],
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("05-return")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_panel, "getByText", [
              @bridge.value("会后笔记"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_panel, "getByText", [
              @bridge.value("会后的记录"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", @bridge.value("返回我的街区"))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-open-stories-note:focus"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_panel, "getByText", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("从南门进"),
                @bridge.value(""),
              ]),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value("Room, private answer, public note and back passed"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.value("/town/activity-program.html"),
          ]),
        )
        |> ignore
        let v_channels : @bridge.V = @bridge.value((v_id : @bridge.V) => {
          @bridge.call(v_page.val, "locator", [
            @bridge.add(@bridge.value("#channels-"), v_id),
          ])
        })
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "locator",
              [@bridge.value("summary")],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "locator",
              [@bridge.value("input")],
            ),
            "fill",
            [@bridge.value("一层咖啡亭")],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "getByText",
              [@bridge.value("生成店码")],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".venue-qr canvas"),
          ]),
        )
        |> ignore
        let v_shop : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "getByText",
              [@bridge.value("常驻入口")],
            ),
            "getAttribute",
            [@bridge.value("href")],
          ),
        )
        let v_kiosk : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "getByText",
              [@bridge.value("现场大屏")],
            ),
            "getAttribute",
            [@bridge.value("href")],
          ),
        )
        let v_place : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("a")]),
              "getByText",
              [
                @bridge.value("咖啡亭"),
                @bridge.object([("exact", @bridge.value(true))]),
              ],
            ),
            "getAttribute",
            [@bridge.value("href")],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_shop, "includes", [
            @bridge.add(@bridge.value("venue="), v_venue.val),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("06-venue")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("b")]),
              "locator",
              [@bridge.value("summary")],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("b")]),
              "locator",
              [@bridge.value("select")],
            ),
            "selectOption",
            [v_venue.val],
          ),
        )
        |> ignore
        @bridge.checked_call(v_page.val, "once", [
          @bridge.value("dialog"),
          @bridge.value((v_d : @bridge.V) => @bridge.call(v_d, "dismiss", [])),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("b")]),
              "getByText",
              [@bridge.value("确认切换企划")],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes.val,
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_page.val, "once", [
          @bridge.value("dialog"),
          @bridge.value((v_d : @bridge.V) => @bridge.call(v_d, "accept", [])),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_channels, [@bridge.value("b")]),
              "getByText",
              [@bridge.value("确认切换企划")],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#channels-b .venue-qr canvas"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes.val,
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_invoke(v_channels, [@bridge.value("b")]),
                "getByText",
                [@bridge.value("常驻入口")],
              ),
              "getAttribute",
              [@bridge.value("href")],
            ),
          ),
          v_shop,
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_kiosk]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".qr-frame canvas"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".copy h1"),
              ]),
              "innerText",
              [],
            ),
          ),
          @bridge.value("小满来信"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.add(
              @bridge.get(
                @bridge.checked_construct(@bridge.global("URL"), [
                  v_place,
                  @bridge.add(v_origin.val, @bridge.value("/town/")),
                ]),
                "pathname",
              ),
              @bridge.get(
                @bridge.checked_construct(@bridge.global("URL"), [
                  v_place,
                  @bridge.add(v_origin.val, @bridge.value("/town/")),
                ]),
                "search",
              ),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#street-cafe")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#street-shop-topic"),
              ]),
              "filter",
              [@bridge.object([("hasText", @bridge.value("小满来信"))])],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let v_target : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value("#street-shop-entry"),
            ]),
            "getAttribute",
            [@bridge.value("href")],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                v_target,
                v_origin.val,
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("activity")],
          ),
          @bridge.value("round-b"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#street-shop-entry"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForURL", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("coffee-contest\\.html"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe13"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.value("/town/coffee-contest.html?series=a"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForURL", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("activity=round-a"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        ({
          v_scene.val = @bridge.value("host")
          v_scene.val
        })
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_program.val, "activities"),
            @bridge.text(@bridge.value(1)),
          ),
          "lesson",
          @bridge.value("只改海报的位置"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.value(
              "/town/coffee-contest.html?activity=round-b#moderation",
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#recap summary")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByText", [
              @bridge.value("本期尝试 · 只改海报的位置"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#renew-round")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByText", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("上期 · 完成 8 件"),
                @bridge.value(""),
              ]),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#launch-name"),
              ]),
              "inputValue",
              [],
            ),
          ),
          @bridge.value("小满来信"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#launch-cash"),
              ]),
              "inputValue",
              [],
            ),
          ),
          @bridge.value("0"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#launch-topic"),
              ]),
              "inputValue",
              [],
            ),
          ),
          @bridge.value("给未来中心的一封信"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#launch-scope"),
              ]),
              "inputValue",
              [],
            ),
          ),
          @bridge.value("一张街区插画"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes.val,
          @bridge.value(2),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("07-renew")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.value("/town/coffee-contest.html?venue=missing"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "getByText", [
              @bridge.value("暂无公开活动"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#create-form"),
              ]),
              "isVisible",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.put(
          v_program.val,
          "activities",
          @bridge.checked_call(
            @bridge.get(v_program.val, "activities"),
            "filter",
            [
              @bridge.value((v_a : @bridge.V) => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_a, "application_id"),
                    @bridge.value("b"),
                  ),
                )
              }),
            ],
          ),
        )
        |> ignore
        let v_template : @bridge.V = {
          let object_17859 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_17859,
            @bridge.get(
              @bridge.get(v_program.val, "activities"),
              @bridge.text(@bridge.value(0)),
            ),
          ])
          |> ignore
          @bridge.put(object_17859, "application_id", @bridge.value("b"))
          |> ignore
          object_17859
        }
        @bridge.checked_call(@bridge.get(v_program.val, "activities"), "push", [
          {
            let object_17931 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_17931, v_template,
            ])
            |> ignore
            @bridge.put(object_17931, "id", v_first.val) |> ignore
            @bridge.put(object_17931, "title", @bridge.value("之前的一期"))
            |> ignore
            @bridge.put(
              object_17931,
              "opens_ms",
              @bridge.value(
                @bridge.number(v_now.val) -
                @bridge.number(@bridge.value(720000)),
              ),
            )
            |> ignore
            @bridge.put(
              object_17931,
              "awards_ms",
              @bridge.value(
                @bridge.number(v_now.val) - @bridge.number(@bridge.value(1000)),
              ),
            )
            |> ignore
            object_17931
          },
          {
            let object_18012 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_18012, v_template,
            ])
            |> ignore
            @bridge.put(object_18012, "id", v_later.val) |> ignore
            @bridge.put(object_18012, "title", @bridge.value("下期征集"))
            |> ignore
            @bridge.put(
              object_18012,
              "opens_ms",
              @bridge.add(v_now.val, @bridge.value(5000)),
            )
            |> ignore
            object_18012
          },
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_call(v_events.val, "find", [
            @bridge.value((v_e : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_e, "id"), @bridge.value("g3")),
              )
            }),
          ]),
          "equipment",
          @bridge.value("ST-01"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.value("/town/activity-program.html"),
          ]),
        )
        |> ignore
        let v_picker : @bridge.V = @bridge.checked_call(v_page.val, "locator", [
          @bridge.add(@bridge.value("#exhibit-"), v_first.val),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value(".earlier > summary"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_picker, "locator", [@bridge.value("summary")]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_picker, "getByLabel", [
              @bridge.value("关联分享"),
            ]),
            "selectOption",
            [@bridge.value("g3")],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_picker, "getByRole", [
                  @bridge.value("combobox"),
                  @bridge.object([("name", @bridge.value("作品"))]),
                ]),
                "locator",
                [@bridge.value("option")],
              ),
              "count",
              [],
            ),
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_picker, "getByText", [
              @bridge.value("留在本店"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_picker, "locator", [
                @bridge.value("summary"),
              ]),
              "filter",
              [@bridge.object([("hasText", @bridge.value("本店留展"))])],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".exhibit-preview"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#activity-list > :first-child"),
              ]),
              "getAttribute",
              [@bridge.value("id")],
            ),
          ),
          @bridge.add(@bridge.value("activity-"), v_first.val),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe14"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("08-exhibit")]),
        )
        |> ignore
        ({
          v_scene.val = @bridge.value("guest")
          v_scene.val
        })
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_kiosk]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#current-art .visit-original"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".entry a[aria-label=\"去听讲解\"] canvas"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".qr-frame"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(".copy h1"),
              ]),
              "innerText",
              [],
            ),
          ),
          @bridge.get(v_work.val, "title"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page.val, "locator", [
                      @bridge.value(".entry a"),
                    ]),
                    "getAttribute",
                    [@bridge.value("href")],
                  ),
                ),
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("street-content")],
          ),
          @bridge.value("events/g3"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page.val, "locator", [
                      @bridge.value("#current-art .visit-original"),
                    ]),
                    "getAttribute",
                    [@bridge.value("href")],
                  ),
                ),
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("entry")],
          ),
          @bridge.get(v_work.val, "id"),
        ])
        |> ignore
        for
          item_19282 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value(1280), @bridge.value(800)]),
              @bridge.list([@bridge.value(3840), @bridge.value(2160)]),
              @bridge.list([@bridge.value(390), @bridge.value(844)]),
            ]),
          ) {
          let group_19292 : @bridge.V = item_19282
          let v_width : @bridge.V = @bridge.get(group_19292, "0")
          let v_height : @bridge.V = @bridge.get(group_19292, "1")
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "setViewportSize", [
              @bridge.object([("width", v_width), ("height", v_height)]),
            ]),
          )
          |> ignore
          let v_action : @bridge.V = @bridge.checked_call(
            v_page.val,
            "locator",
            [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_width, @bridge.value(700), "<"),
                  ),
                ) {
                @bridge.value(".join-direct")
              } else {
                @bridge.value(".entry a")
              },
            ],
          )
          @bridge.resolve(
            @bridge.checked_call(v_action, "click", [
              @bridge.object([
                ("trial", @bridge.value(true)),
                ("timeout", @bridge.value(4000)),
              ]),
            ]),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.get(
                @bridge.checked_construct(@bridge.global("URL"), [
                  @bridge.resolve(
                    @bridge.checked_call(v_action, "getAttribute", [
                      @bridge.value("href"),
                    ]),
                  ),
                ]),
                "searchParams",
              ),
              "get",
              [@bridge.value("street-content")],
            ),
            @bridge.value("events/g3"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page.val, "locator", [
                  @bridge.value("#current-art"),
                ]),
                "evaluate",
                [@bridge.get(@bridge.get(bindings, "probes"), "probe15")],
              ),
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page.val, "locator", [
                  @bridge.value(".entry figcaption"),
                ]),
                "evaluateAll",
                [@bridge.get(@bridge.get(bindings, "probes"), "probe16")],
              ),
            ),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_width, @bridge.value(1280))),
            ) {
            @bridge.resolve(
              @bridge.checked_invoke(v_shot.val, [@bridge.value("09-display")]),
            )
            |> ignore
          }
        }
        @bridge.resolve(@bridge.checked_invoke(v_mobile.val, [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.add(
              @bridge.value("/town/coffee-contest.html?venue="),
              v_venue.val,
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForURL", [
            @bridge.checked_construct(@bridge.global("RegExp"), [
              @bridge.add(@bridge.value("activity="), v_later.val),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#shop-window .visit-next"),
          ]),
        )
        |> ignore
        let v_visible_ms : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "round",
          [
            @bridge.resolve(
              @bridge.checked_call(v_page.val, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe17"),
              ]),
            ),
          ],
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("10-visit")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#choose-upload.primary"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#generate"),
              ]),
              "isVisible",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#draft-toggle")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value("#prompt"),
            ]),
            "fill",
            [@bridge.value("保留灵感")],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#draft-toggle")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [@bridge.value("#draft-toggle")]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#prompt"),
              ]),
              "inputValue",
              [],
            ),
          ),
          @bridge.value("保留灵感"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#shop-window .visit-original"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.add(
              @bridge.add(
                @bridge.value("#gallery-grid [data-entry-id=\""),
                @bridge.get(v_work.val, "id"),
              ),
              @bridge.value("\"]:focus"),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.checked_call(v_page.val, "url", []),
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("activity")],
          ),
          v_first.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#shop-window img"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "goBack", [
            @bridge.object([("waitUntil", @bridge.value("domcontentloaded"))]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#shop-window .visit-next"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.checked_call(v_page.val, "url", []),
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("activity")],
          ),
          v_later.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_cutaways.val,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#shop-window .visit-next"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-view-equipment"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_cutaways.val,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("11-meeting")]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#neighborhood-panel .nh-tabs"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value(
                  "#neighborhood-panel [aria-label=\"刷新登录\"]",
                ),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#neighborhood-back"),
          ]),
        )
        |> ignore
        let v_opened_at : @bridge.V = @bridge.checked_call(
          @bridge.global("Date"),
          "now",
          [],
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#nh-view-equipment"),
          ]),
        )
        |> ignore
        let v_frame : @bridge.V = @bridge.checked_call(
          v_page.val,
          "frameLocator",
          [@bridge.value(".nh-equipment iframe")],
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-close-cutaway"),
            ]),
            "waitFor",
            [
              @bridge.object([
                (
                  "timeout",
                  @bridge.checked_call(@bridge.global("Math"), "max", [
                    @bridge.value(60000),
                    v_timeout.val,
                  ]),
                ),
              ]),
            ],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value(".nh-equipment iframe"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value(".nh-equipment > button[hidden]"),
            ]),
            "waitFor",
            [@bridge.object([("state", @bridge.value("attached"))])],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_cutaways.val,
          @bridge.value(1),
        ])
        |> ignore
        let v_model_ms : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.global("Date"), "now", []),
          ) -
          @bridge.number(v_opened_at),
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("12-machine")]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-rooms button"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-cycle"),
              ]),
              "evaluate",
              [@bridge.get(@bridge.get(bindings, "probes"), "probe18")],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_frame, "locator", [
                @bridge.value("#equipment-assemblies button"),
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
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-run"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-cycle"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-stage[data-operation=\"run\"]"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe19"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-cycle"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_closed_at : @bridge.V = @bridge.checked_call(
          @bridge.global("Date"),
          "now",
          [],
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-close-cutaway"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page.val, "locator", [
              @bridge.value(".nh-equipment"),
            ]),
            "waitFor",
            [@bridge.object([("state", @bridge.value("detached"))])],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-view-equipment:focus"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Local Chromium, ms (final page to invitation, click to controls, close to focus)",
          ),
          v_visible_ms,
          v_model_ms,
          @bridge.value(
            @bridge.number(
              @bridge.checked_call(@bridge.global("Date"), "now", []),
            ) -
            @bridge.number(v_closed_at),
          ),
        ])
        |> ignore
        ({
          v_scene.val = @bridge.value("mine")
          v_scene.val
        })
        |> ignore
        ({
          v_link.val = @bridge.object([
            ("section", @bridge.value("stories")),
            ("id", @bridge.value("note")),
            ("title", @bridge.value("窗边的画")),
          ])
          v_link.val
        })
        |> ignore
        @bridge.put(
          @bridge.checked_call(v_events.val, "find", [
            @bridge.value((v_e : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_e, "id"), @bridge.value("g3")),
              )
            }),
          ]),
          "state",
          @bridge.value("ended"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.add(
              @bridge.add(v_street.val, @bridge.value("&venue=")),
              v_venue.val,
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".street-art-preview"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value(".street-art-preview"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#street-shop-art .visit-next"),
              ]),
              "filter",
              [@bridge.object([("hasText", @bridge.value("看讲解"))])],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "waitForLoadState", [
            @bridge.value("networkidle"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("13-cafe")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#street-shop-art .visit-next"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_panel, "getByText", [
              @bridge.value("会后的记录"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-view-equipment"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_shot.val, [@bridge.value("14-note")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#nh-view-equipment"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-close-cutaway"),
            ]),
            "waitFor",
            [
              @bridge.object([
                (
                  "timeout",
                  @bridge.checked_call(@bridge.global("Math"), "max", [
                    @bridge.value(60000),
                    v_timeout.val,
                  ]),
                ),
              ]),
            ],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_frame, "locator", [
              @bridge.value("#equipment-close-cutaway"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#nh-view-equipment:focus"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_cutaways.val,
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_prior_queries.val,
          @bridge.value(0),
        ])
        |> ignore
        ({
          v_buyer.val = @bridge.value("reader")
          v_buyer.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visit.val, [
            @bridge.add(
              @bridge.add(
                @bridge.value("/town/coffee-contest.html?venue="),
                v_venue.val,
              ),
              @bridge.value("&wall=mine#gallery"),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_click.val, [
            @bridge.value("#older-works button"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value("#older-works a"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page.val, "locator", [
                      @bridge.value("#older-works a"),
                    ]),
                    "getAttribute",
                    [@bridge.value("href")],
                  ),
                ),
              ]),
              "searchParams",
            ),
            "get",
            [@bridge.value("activity")],
          ),
          v_first.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_prior_queries.val,
          @bridge.value(2),
        ])
        |> ignore
        ({
          v_kept.val = @bridge.null_value
          v_kept.val
        })
        |> ignore
        ({
          v_buyer.val = @bridge.value("other")
          v_buyer.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "all", [
            @bridge.list([
              @bridge.checked_call(v_page.val, "waitForResponse", [
                @bridge.value((v_res : @bridge.V) => {
                  @bridge.call(@bridge.call(v_res, "url", []), "includes", [
                    @bridge.value("/returns/"),
                  ])
                }),
              ]),
              @bridge.checked_invoke(v_visit.val, [
                @bridge.add(
                  @bridge.add(
                    @bridge.value("/town/coffee-contest.html?venue="),
                    v_venue.val,
                  ),
                  @bridge.value("&wall=mine#gallery"),
                ),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#older-works a"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#shop-window img"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_visit.val, [v_kiosk]))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [@bridge.value(".join-direct")]),
        )
        |> ignore
        let v_after_withdrawal : @bridge.V = @bridge.checked_construct(
          @bridge.global("URL"),
          [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page.val, "locator", [
                  @bridge.value(".join-direct"),
                ]),
                "getAttribute",
                [@bridge.value("href")],
              ),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_after_withdrawal, "searchParams"),
            "get",
            [@bridge.value("venue")],
          ),
          v_venue.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_after_withdrawal, "searchParams"),
            "has",
            [@bridge.value("street-content")],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page.val, "locator", [
                @bridge.value("#current-art img"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_desktop.val, [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_visible.val, [
            @bridge.value(".qr-frame canvas"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page.val, "locator", [
                      @bridge.value(".qr-frame"),
                    ]),
                    "getAttribute",
                    [@bridge.value("href")],
                  ),
                ),
              ]),
              "searchParams",
            ),
            "has",
            [@bridge.value("street-content")],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Kept work, invitation, ST-01 cutaway, note, private history, switch and withdrawal passed",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_errors.val,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "One printed QR, cancel and confirm renewal, display, cafe, old series and withdrawn venue passed",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    })
    let group_490 : @bridge.V = @bridge.checked_invoke(
      @bridge.checked_invoke(@bridge.get(bindings, "createRequire"), [
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "PLAYWRIGHT_MODULE",
          ),
          () => @bridge.value("playwright"),
        ),
      ],
    )
    let v_chromium : @bridge.V = @bridge.get(group_490, "chromium")
    let v_town : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "resolve"),
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "argv"),
            @bridge.text(@bridge.value(2)),
          ),
          () => {
            @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value("../dist"),
                @bridge.get(@bridge.get(bindings, "meta"), "url"),
              ]),
            ])
          },
        ),
      ],
    )
    // Serve the same generated scope bootstrap as the gateway. Only the
    // account fixture differs from a signed-in browser.
    let fixture_path = @bridge.checked_construct(@bridge.global("URL"), [
      @bridge.value("../../../account_gateway/src/main/public-scope.js"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ])
    let scope_source = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        fixture_path,
        @bridge.value("utf8"),
      ]),
    )
    let public_scope = @bridge.text(scope_source).replace(
      old="\"__MOONTOWN_SCOPE_JSON__\"",
      new=Json("public").stringify(),
    )
    let v_display : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "fileURLToPath"),
      [
        @bridge.checked_construct(@bridge.global("URL"), [
          @bridge.value("../../coffee-display/"),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      ],
    )
    let v_output : @bridge.V = @bridge.get(
      @bridge.get(@bridge.global("process"), "argv"),
      @bridge.text(@bridge.value(3)),
    )
    if @bridge.truth(v_output) {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
          v_output,
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
    }
    v_origin.val = @bridge.value("https://town.test")
    v_now.val = @bridge.checked_call(@bridge.global("Date"), "now", [])
    let v_grant : @bridge.V = @bridge.object([
      ("status", @bridge.value("active")),
      (
        "starts_ms",
        @bridge.value(
          @bridge.number(v_now.val) - @bridge.number(@bridge.value(1000)),
        ),
      ),
      (
        "ends_ms",
        @bridge.add(
          v_now.val,
          @bridge.value(
            @bridge.number(@bridge.value(20)) *
            @bridge.number(@bridge.value(86400000)),
          ),
        ),
      ),
      ("remaining_instances", @bridge.value(3)),
      ("remaining_generation_quota", @bridge.value(40)),
      ("per_event_quota", @bridge.value(8)),
      ("participant_quota", @bridge.value(2)),
      ("remaining_cash_budget_cny", @bridge.value(0)),
    ])
    v_program.val = @bridge.object([
      ("server_ms", v_now.val),
      ("revision", @bridge.value(1)),
      ("viewer", @bridge.object([("account_id", @bridge.value("host"))])),
      ("template", @bridge.object([])),
      ("venues", @bridge.list([])),
      (
        "applications",
        @bridge.checked_call(
          @bridge.list([@bridge.value("a"), @bridge.value("b")]),
          "map",
          [
            @bridge.value((v_id : @bridge.V, v_i : @bridge.V) => {
              @bridge.object([
                ("id", v_id),
                (
                  "title",
                  @bridge.get(
                    @bridge.list([
                      @bridge.value("春季画展"),
                      @bridge.value("夏季画展"),
                    ]),
                    @bridge.text(v_i),
                  ),
                ),
                ("actor", @bridge.value("host")),
                ("grant", v_grant),
                ("status", @bridge.value("approved")),
              ])
            }),
          ],
        ),
      ),
      (
        "activities",
        @bridge.checked_call(
          @bridge.list([@bridge.value("a"), @bridge.value("b")]),
          "map",
          [
            @bridge.value((v_id : @bridge.V, v_i : @bridge.V) => {
              @bridge.object([
                ("id", @bridge.add(@bridge.value("round-"), v_id)),
                ("application_id", v_id),
                ("status", @bridge.value("published")),
                (
                  "title",
                  @bridge.get(
                    @bridge.list([
                      @bridge.value("窗前的春天"),
                      @bridge.value("小满来信"),
                    ]),
                    @bridge.text(v_i),
                  ),
                ),
                ("topic", @bridge.value("给未来中心的一封信")),
                ("scope", @bridge.value("一张街区插画")),
                (
                  "first_person_solution",
                  @bridge.value("画下从窗边看到的街区。"),
                ),
                ("prize_plan", @bridge.value("主办选展")),
                (
                  "opens_ms",
                  @bridge.value(
                    @bridge.number(v_now.val) -
                    @bridge.number(@bridge.value(1000)),
                  ),
                ),
                ("awards_ms", @bridge.add(v_now.val, @bridge.value(720000))),
                ("may_manage", @bridge.value(true)),
                ("event_quota", @bridge.value(8)),
                ("participant_quota", @bridge.value(2)),
              ])
            }),
          ],
        ),
      ),
    ])
    v_venue.val = @bridge.checked_call(@bridge.value("e"), "repeat", [
      @bridge.value(64),
    ])
    v_events.val = @bridge.list([])
    v_failed.val = @bridge.value(false)
    v_scene.val = @bridge.value("empty")
    v_writes.val = @bridge.value(0)
    v_kept.val = @bridge.null_value
    v_link.val = @bridge.null_value
    v_first.val = @bridge.checked_call(@bridge.value("d"), "repeat", [
      @bridge.value(64),
    ])
    v_later.val = @bridge.checked_call(@bridge.value("f"), "repeat", [
      @bridge.value(64),
    ])
    v_work.val = @bridge.object([
      (
        "id",
        @bridge.checked_call(@bridge.value("c"), "repeat", [@bridge.value(64)]),
      ),
      (
        "generation_id",
        @bridge.checked_call(@bridge.value("b"), "repeat", [@bridge.value(64)]),
      ),
      ("showcase", @bridge.value(true)),
      ("retain", @bridge.value(true)),
      ("title", @bridge.value("墨色未来")),
      ("display_name", @bridge.value("画友")),
    ])
    v_buyer.val = @bridge.value("")
    v_prior_queries.val = @bridge.value(0)
    v_cutaways.val = @bridge.value(0)
    let v_original_route : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.add(@bridge.value("/town/api/activities/"), v_first.val),
        @bridge.value("/images/"),
      ),
      @bridge.get(v_work.val, "generation_id"),
    )
    v_errors.val = @bridge.list([])
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([
          ("args", @bridge.list([@bridge.value("--enable-unsafe-swiftshader")])),
        ]),
      ]),
    )
    v_page.val = @bridge.resolve(
      @bridge.checked_call(v_browser, "newPage", [
        @bridge.object([
          (
            "viewport",
            @bridge.object([
              ("width", @bridge.value(1280)),
              ("height", @bridge.value(800)),
            ]),
          ),
          ("reducedMotion", @bridge.value("reduce")),
        ]),
      ]),
    )
    v_timeout.val = @bridge.checked_invoke(@bridge.global("Number"), [
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "TOWN_UI_TEST_TIMEOUT",
        ),
        () => @bridge.value(40000),
      ),
    ])
    @bridge.checked_call(v_page.val, "setDefaultTimeout", [v_timeout.val])
    |> ignore
    @bridge.checked_call(v_page.val, "on", [
      @bridge.value("pageerror"),
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(v_errors.val, "push", [
          @bridge.alternative(@bridge.get(v_e, "stack"), () => {
            @bridge.get(v_e, "message")
          }),
        ])
      }),
    ])
    |> ignore
    v_shot.val = @bridge.value((v_name : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_output))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("01-street"),
                @bridge.value("03-mobile"),
                @bridge.value("05-return"),
                @bridge.value("11-meeting"),
                @bridge.value("14-note"),
              ]),
              "includes",
              [v_name],
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page.val, "waitForLoadState", [
              @bridge.value("networkidle"),
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(v_page.val, "screenshot", [
            @bridge.object([
              (
                "path",
                @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                  v_output,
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
    v_visit.val = @bridge.value((v_path : @bridge.V) => {
      @bridge.call(v_page.val, "goto", [
        @bridge.add(v_origin.val, v_path),
        @bridge.object([("waitUntil", @bridge.value("domcontentloaded"))]),
      ])
    })
    v_street.val = @bridge.value("/town/?view=living-room&community=0")
    v_visible.val = @bridge.value((v_selector : @bridge.V) => {
      @bridge.call(
        @bridge.call(v_page.val, "locator", [v_selector]),
        "waitFor",
        [],
      )
    })
    v_click.val = @bridge.value((v_selector : @bridge.V) => {
      @bridge.call(@bridge.call(v_page.val, "locator", [v_selector]), "click", [])
    })
    v_mobile.val = @bridge.value(() => {
      @bridge.call(v_page.val, "setViewportSize", [
        @bridge.object([
          ("width", @bridge.value(390)),
          ("height", @bridge.value(844)),
        ]),
      ])
    })
    v_desktop.val = @bridge.value(() => {
      @bridge.call(v_page.val, "setViewportSize", [
        @bridge.object([
          ("width", @bridge.value(1280)),
          ("height", @bridge.value(800)),
        ]),
      ])
    })
    v_json.val = @bridge.value((
      v_route : @bridge.V,
      v_value : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_status : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(200)
      })
      @bridge.call(v_route, "fulfill", [
        @bridge.object([("status", v_status), ("json", v_value)]),
      ])
    })
    @bridge.resolve(
      @bridge.checked_call(v_page.val, "route", [
        @bridge.value("**/*"),
        @bridge.value((v_route : @bridge.V) => {
          @bridge.promise(() => {
            let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
            v_request.val = @bridge.checked_call(v_route, "request", [])
            v_url.val = @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.checked_call(v_request.val, "url", []),
            ])
            let v_p : @bridge.V = @bridge.get(v_url.val, "pathname")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_url.val, "origin"), v_origin.val),
                ),
              ) {
              return @bridge.checked_call(v_route, "abort", [])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_p,
                    @bridge.value("/town/landmark-studio/equipment.html"),
                  ),
                ),
              ) {
              ({
                let prior = v_cutaways.val
                ({
                  v_cutaways.val = @bridge.add(v_cutaways.val, @bridge.value(1))
                  v_cutaways.val
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [v_original_route]),
              ) {
              return @bridge.checked_call(v_route, "fulfill", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                      v_display,
                      @bridge.value("assets/award-second-ink-thumb.webp"),
                    ]),
                  ),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/town/api/program/window/"),
                ]),
              ) {
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([
                  (
                    "exhibit",
                    if @bridge.truth(v_kept.val) {
                      @bridge.object([
                        ("activity_id", v_first.val),
                        ("work", v_work.val),
                        ("link", v_link.val),
                      ])
                    } else {
                      @bridge.null_value
                    },
                  ),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/town/api/program/returns/"),
                ]),
              ) {
              ({
                let prior = v_prior_queries.val
                ({
                  v_prior_queries.val = @bridge.add(
                    v_prior_queries.val,
                    @bridge.value(1),
                  )
                  v_prior_queries.val
                })
                |> ignore
                prior
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_prior_queries.val, @bridge.value(1)),
                  ),
                ) {
                return @bridge.checked_invoke(v_json.val, [
                  v_route,
                  @bridge.object([]),
                  @bridge.value(503),
                ])
              }
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([
                  ("account_id", v_buyer.val),
                  (
                    "activities",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_buyer.val, @bridge.value("reader")),
                        ),
                      ) {
                      @bridge.list([
                        @bridge.object([
                          ("id", v_first.val),
                          ("title", @bridge.value("之前的一期")),
                          (
                            "opens_ms",
                            @bridge.value(
                              @bridge.number(v_now.val) -
                              @bridge.number(@bridge.value(400000)),
                            ),
                          ),
                        ]),
                      ])
                    } else {
                      @bridge.list([])
                    },
                  ),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_p, @bridge.value("/town/platform-scope.js")),
                ),
              ) {
              return @bridge.checked_call(v_route, "fulfill", [
                @bridge.object([
                  ("contentType", @bridge.value("text/javascript")),
                  ("body", @bridge.value(public_scope)),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_p,
                    @bridge.value("/town/secret-compute-room.json"),
                  ),
                ),
              ) {
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.get(bindings, "RUNTIME_TEXT_SNAPSHOTS"),
                      "find",
                      [
                        @bridge.value((v_s : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_s, "url"),
                              @bridge.value("./secret-compute-room.json"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "fallback",
                  ),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_p, @bridge.value("/town/account/self.json")),
                ),
              ) {
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([]),
                @bridge.value(401),
              ])
            }
            if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/town/api/neighborhood/"),
                ]),
              ) {
              if @bridge.truth(v_failed.val) {
                return @bridge.checked_invoke(v_json.val, [
                  v_route,
                  @bridge.object([]),
                  @bridge.value(503),
                ])
              }
              let v_mine : @bridge.V = @bridge.checked_call(v_p, "endsWith", [
                @bridge.value("mine"),
              ])
              if @bridge.truth(
                  @bridge.and_then(v_mine, () => {
                    @bridge.value(
                      !@bridge.equal(v_scene.val, @bridge.value("mine")),
                    )
                  }),
                ) {
                return @bridge.checked_invoke(v_json.val, [
                  v_route,
                  @bridge.object([]),
                  @bridge.value(401),
                ])
              }
              let v_personal : @bridge.V = @bridge.object([
                ("actor_id", @bridge.value("visitor")),
                ("can_host", @bridge.value(false)),
                ("events", @bridge.list([])),
                ("stories", @bridge.list([])),
                (
                  "registrations",
                  @bridge.list([
                    @bridge.object([
                      ("event_id", @bridge.value("g3")),
                      ("state", @bridge.value("confirmed")),
                      ("question", @bridge.value("从哪边进？")),
                      (
                        "answer",
                        @bridge.value("从南门进，乘电梯到三层。"),
                      ),
                      ("contact", @bridge.value("never-show")),
                    ]),
                  ]),
                ),
                ("followups", @bridge.list([])),
              ])
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "payload",
                    @bridge.object([
                      ("schema", @bridge.value("moontown.neighborhood.v1")),
                      ("revision", @bridge.value(3)),
                      ("events", v_events.val),
                      (
                        "stories",
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_scene.val, @bridge.value("mine")),
                            ),
                          ) {
                          @bridge.list([
                            @bridge.object([
                              ("id", @bridge.value("note")),
                              ("title", @bridge.value("窗边的画")),
                              ("state", @bridge.value("published")),
                              ("event_id", @bridge.value("g3")),
                              ("body", @bridge.value("会后的记录")),
                            ]),
                          ])
                        } else {
                          @bridge.list([])
                        },
                      ),
                      (
                        "mine",
                        if @bridge.truth(v_mine) {
                          v_personal
                        } else {
                          @bridge.null_value
                        },
                      ),
                    ]),
                  ),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_p, @bridge.value("/town/api/program/actions")),
                ),
              ) {
              let group_4759 : @bridge.V = @bridge.checked_call(
                v_request.val,
                "postDataJSON",
                [],
              )
              let v_action : @bridge.V = @bridge.get(group_4759, "action")
              let v_payload : @bridge.V = @bridge.get(group_4759, "payload")
              let v_expected_actor_id : @bridge.V = @bridge.get(
                group_4759, "expected_actor_id",
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_action, @bridge.value("set-exhibit")),
                  ),
                ) {
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  v_expected_actor_id,
                  @bridge.value("host"),
                ])
                |> ignore
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    v_payload,
                    @bridge.object([
                      ("venue_id", v_venue.val),
                      ("application_id", @bridge.value("b")),
                      ("expected_revision", @bridge.value(2)),
                      ("activity_id", v_first.val),
                      ("entry_id", @bridge.get(v_work.val, "id")),
                      ("event_id", @bridge.value("g3")),
                    ]),
                  ],
                )
                |> ignore
                ({
                  v_kept.val = @bridge.object([
                    ("activity_id", v_first.val),
                    ("entry_id", @bridge.get(v_work.val, "id")),
                    ("event_id", @bridge.value("g3")),
                  ])
                  v_kept.val
                })
                |> ignore
                ({
                  v_link.val = @bridge.object([
                    ("section", @bridge.value("events")),
                    ("id", @bridge.value("g3")),
                    ("title", @bridge.value("一层发起的画友会")),
                  ])
                  v_link.val
                })
                |> ignore
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_program.val, "venues"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "exhibit",
                  v_kept.val,
                )
                |> ignore
                ({
                  let prior = @bridge.get(
                    @bridge.get(
                      @bridge.get(v_program.val, "venues"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "revision",
                  )
                  @bridge.put(
                    @bridge.get(
                      @bridge.get(v_program.val, "venues"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "revision",
                    @bridge.add(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_program.val, "venues"),
                          @bridge.text(@bridge.value(0)),
                        ),
                        "revision",
                      ),
                      @bridge.value(1),
                    ),
                  )
                  |> ignore
                  prior
                })
                |> ignore
                ({
                  let prior = @bridge.get(v_program.val, "revision")
                  @bridge.put(
                    v_program.val,
                    "revision",
                    @bridge.add(
                      @bridge.get(v_program.val, "revision"),
                      @bridge.value(1),
                    ),
                  )
                  |> ignore
                  prior
                })
                |> ignore
                return @bridge.checked_invoke(v_json.val, [
                  v_route,
                  v_program.val,
                ])
              }
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_action,
                @bridge.value("bind-venue"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_expected_actor_id,
                @bridge.value("host"),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_writes.val, @bridge.value(0))),
                ) {
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    v_payload,
                    @bridge.object([
                      ("name", @bridge.value("一层咖啡亭")),
                      ("application_id", @bridge.value("a")),
                    ]),
                  ],
                )
                |> ignore
              } else {
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    v_payload,
                    @bridge.object([
                      ("venue_id", v_venue.val),
                      ("expected_revision", @bridge.value(1)),
                      ("application_id", @bridge.value("b")),
                    ]),
                  ],
                )
                |> ignore
              }
              @bridge.put(
                v_program.val,
                "venues",
                @bridge.list([
                  @bridge.object([
                    ("name", @bridge.value("一层咖啡亭")),
                    ("id", v_venue.val),
                    ("application_id", @bridge.get(v_payload, "application_id")),
                    (
                      "revision",
                      {
                        v_writes.val = @bridge.add(
                          v_writes.val,
                          @bridge.value(1),
                        )
                        v_writes.val
                      },
                    ),
                  ]),
                ]),
              )
              |> ignore
              ({
                let prior = @bridge.get(v_program.val, "revision")
                @bridge.put(
                  v_program.val,
                  "revision",
                  @bridge.add(
                    @bridge.get(v_program.val, "revision"),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                prior
              })
              |> ignore
              return @bridge.checked_invoke(v_json.val, [v_route, v_program.val])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_p, @bridge.value("/town/api/program/mine")),
                ),
              ) {
              return @bridge.checked_invoke(v_json.val, [v_route, v_program.val])
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_p, @bridge.value("/town/api/program/public")),
                ),
              ) {
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                {
                  let object_5798 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_5798,
                    v_program.val,
                  ])
                  |> ignore
                  @bridge.put(object_5798, "viewer", @bridge.object([]))
                  |> ignore
                  @bridge.put(object_5798, "applications", @bridge.list([]))
                  |> ignore
                  @bridge.put(
                    object_5798,
                    "activities",
                    @bridge.checked_call(
                      @bridge.get(v_program.val, "activities"),
                      "map",
                      [
                        @bridge.value((arg_0 : @bridge.V) => {
                          let group_5871 : @bridge.V = arg_0
                          let _v_lesson : @bridge.V = @bridge.get(
                            group_5871, "lesson",
                          )
                          let v_a : @bridge.V = @bridge.omit(group_5871, [
                            "lesson",
                          ])
                          return v_a
                        }),
                      ],
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    object_5798,
                    "venues",
                    @bridge.checked_call(
                      @bridge.get(v_program.val, "venues"),
                      "map",
                      [
                        @bridge.value((arg_0 : @bridge.V) => {
                          let group_5917 : @bridge.V = arg_0
                          let _v_revision : @bridge.V = @bridge.get(
                            group_5917, "revision",
                          )
                          let _v_exhibit : @bridge.V = @bridge.get(
                            group_5917, "exhibit",
                          )
                          let v_v : @bridge.V = @bridge.omit(group_5917, [
                            "revision", "exhibit",
                          ])
                          return v_v
                        }),
                      ],
                    ),
                  )
                  |> ignore
                  object_5798
                },
              ])
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.checked_call(v_p, "startsWith", [
                    @bridge.value("/town/api/activities/"),
                  ]),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_p, "includes", [
                          @bridge.value("/images/"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              let v_id : @bridge.V = @bridge.get(
                @bridge.checked_call(v_p, "split", [@bridge.value("/")]),
                @bridge.text(@bridge.value(4)),
              )
              let v_act : @bridge.V = @bridge.checked_call(
                @bridge.get(v_program.val, "activities"),
                "find",
                [
                  @bridge.value((v_a : @bridge.V) => {
                    @bridge.value(@bridge.equal(@bridge.get(v_a, "id"), v_id))
                  }),
                ],
              )
              let v_own : @bridge.V = @bridge.and_then(
                @bridge.value(@bridge.equal(v_scene.val, @bridge.value("host"))),
                () => {
                  @bridge.checked_call(v_p, "endsWith", [@bridge.value("mine")])
                },
              )
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([
                  (
                    "server_ms",
                    if @bridge.truth(v_own) {
                      @bridge.add(v_now.val, @bridge.value(730000))
                    } else {
                      v_now.val
                    },
                  ),
                  ("revision", @bridge.value(2)),
                  (
                    "activity",
                    @bridge.object([
                      ("id", v_id),
                      ("status", @bridge.get(v_act, "status")),
                      ("generation_allowed", @bridge.value(true)),
                      ("management_allowed", v_own),
                    ]),
                  ),
                  ("event_remaining", @bridge.value(7)),
                  (
                    "viewer",
                    @bridge.object([
                      (
                        "account_id",
                        if @bridge.truth(v_own) {
                          @bridge.value("host")
                        } else if @bridge.truth(
                            @bridge.checked_call(v_p, "endsWith", [
                              @bridge.value("mine"),
                            ]),
                          ) {
                          v_buyer.val
                        } else {
                          @bridge.value("")
                        },
                      ),
                      ("operator", v_own),
                    ]),
                  ),
                  (
                    "recap",
                    if @bridge.truth(v_own) {
                      @bridge.object([
                        ("event_id", v_id),
                        ("revision", @bridge.value(2)),
                        ("works", @bridge.value(8)),
                        ("submitted", @bridge.value(0)),
                        ("approved", @bridge.value(0)),
                        ("creators", @bridge.value(4)),
                        ("exhibits", @bridge.value(0)),
                        ("pending", @bridge.value(0)),
                        ("failed", @bridge.value(0)),
                        ("channels", @bridge.list([])),
                      ])
                    } else {
                      @bridge.null_value
                    },
                  ),
                  (
                    "event",
                    @bridge.object([
                      ("id", v_id),
                      ("name", @bridge.get(v_act, "title")),
                      ("topic", @bridge.get(v_act, "title")),
                      (
                        "opens_ms",
                        @bridge.value(
                          @bridge.number(v_now.val) -
                          @bridge.number(@bridge.value(1000)),
                        ),
                      ),
                      (
                        "deadline_ms",
                        @bridge.add(v_now.val, @bridge.value(20000)),
                      ),
                      (
                        "voting_opens_ms",
                        @bridge.add(v_now.val, @bridge.value(30000)),
                      ),
                      (
                        "voting_closes_ms",
                        @bridge.add(v_now.val, @bridge.value(60000)),
                      ),
                      (
                        "awards_ms",
                        @bridge.add(v_now.val, @bridge.value(720000)),
                      ),
                      ("participant_quota", @bridge.value(2)),
                      ("provider_ready", @bridge.value(true)),
                      ("upload_max_bytes", @bridge.value(8388608)),
                    ]),
                  ),
                  ("entries", @bridge.list([])),
                  ("generations", @bridge.list([])),
                  (
                    "gallery",
                    if @bridge.truth(
                        @bridge.value(@bridge.equal(v_id, v_first.val)),
                      ) {
                      @bridge.list([
                        v_work.val,
                        {
                          let object_6800 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_6800,
                            v_work.val,
                          ])
                          |> ignore
                          @bridge.put(
                            object_6800,
                            "id",
                            @bridge.checked_call(@bridge.value("8"), "repeat", [
                              @bridge.value(64),
                            ]),
                          )
                          |> ignore
                          @bridge.put(
                            object_6800,
                            "retain",
                            @bridge.value(false),
                          )
                          |> ignore
                          @bridge.put(
                            object_6800,
                            "title",
                            @bridge.value("仅限当期"),
                          )
                          |> ignore
                          object_6800
                        },
                      ])
                    } else {
                      @bridge.list([])
                    },
                  ),
                  ("awards", @bridge.list([])),
                  ("review_queue", @bridge.list([])),
                  ("remaining", @bridge.value(2)),
                ]),
              ])
            }
            if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/town/api/creative/"),
                ]),
              ) {
              @bridge.checked_call(v_errors.val, "push", [
                @bridge.value("unexpected fallback to default coffee"),
              ])
              |> ignore
              return @bridge.checked_invoke(v_json.val, [
                v_route,
                @bridge.object([]),
                @bridge.value(404),
              ])
            }
            let v_root : @bridge.V = if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/town/"),
                ]),
              ) {
              v_town
            } else if @bridge.truth(
                @bridge.checked_call(v_p, "startsWith", [
                  @bridge.value("/disp/"),
                ]),
              ) {
              @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                v_display,
              ])
            } else {
              @bridge.value("")
            }
            v_path.val = @bridge.checked_invoke(
              @bridge.get(bindings, "resolve"),
              [
                v_root,
                @bridge.alternative(
                  @bridge.checked_call(v_p, "slice", [@bridge.value(6)]),
                  () => @bridge.value("index.html"),
                ),
              ],
            )
            if @bridge.truth(
                @bridge.and_then(v_root, () => {
                  @bridge.checked_call(v_path.val, "startsWith", [
                    @bridge.add(v_root, @bridge.get(bindings, "sep")),
                  ])
                }),
              ) {
              match
                @bridge.attempt_async(() => {
                  return Some(
                    @bridge.resolve(
                      @bridge.checked_call(v_route, "fulfill", [
                        @bridge.object([("path", v_path.val)]),
                      ]),
                    ),
                  )
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => ()
              }
            }
            @bridge.checked_call(v_errors.val, "push", [v_p]) |> ignore
            return @bridge.checked_invoke(v_json.val, [
              v_route,
              @bridge.object([]),
              @bridge.value(404),
            ])
          })
        }),
      ]),
    )
    |> ignore
    {
      let completed = @bridge.attempt_async(() => {
        if @bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "TOWN_PROFILE",
            ),
          ) {
          @bridge.resolve(@bridge.checked_invoke(v_profile_street.val, []))
          |> ignore
        } else {
          @bridge.resolve(@bridge.checked_invoke(v_journey.val, [])) |> ignore
        }
        None
      })
      match completed {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_call(@bridge.global("console"), "error", [
            @bridge.checked_call(v_page.val, "url", []),
            @bridge.checked_call(v_errors.val, "slice", [
              @bridge.value(0),
              @bridge.value(6),
            ]),
            @bridge.get(v_error, "message"),
          ])
          |> ignore
          if @bridge.truth(v_output) {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page.val, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                        v_output,
                        @bridge.value("failure.png"),
                      ]),
                    ),
                    ("timeout", @bridge.value(5000)),
                  ]),
                ]),
                "catch",
                [@bridge.value(() => @bridge.missing)],
              ),
            )
            |> ignore
          }
          @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
          |> ignore
          return @bridge.invalid(v_error)
        }
      }
    }
    @bridge.resolve(@bridge.checked_call(v_browser, "close", [])) |> ignore
    @bridge.object([])
  })
}
