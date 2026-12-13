///|
/// src/ui/landmark-studio/tests/fab-cutaway-journey.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let group_156 : @bridge.V = @bridge.checked_invoke(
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
    let v_chromium : @bridge.V = @bridge.get(group_156, "chromium")
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([
          ("args", @bridge.list([@bridge.value("--enable-unsafe-swiftshader")])),
        ]),
      ]),
    )
    {
      let outcome = @bridge.attempt_async(() => {
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(1280)),
                  ("height", @bridge.value(760)),
                ]),
              ),
              ("reducedMotion", @bridge.value("reduce")),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(24000)])
        |> ignore
        let v_errors : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.get(v_e, "message"),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "goto", [
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value("landmark-studio/fab.html"),
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "argv"),
                  @bridge.text(@bridge.value(2)),
                ),
              ]),
              "href",
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#fab-stage[data-ready=true]"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let v_choices : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("#fab-stations button"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_choices, "count", [])),
          @bridge.value(12),
        ])
        |> ignore
        let v_seen : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [],
        )
        {
          let mut v_n : @bridge.V = @bridge.value(0)
          let mut first_802 = true
          while true {
            if first_802 {
              first_802 = false
            } else {
              ({
                let prior = v_n
                ({
                  v_n = @bridge.add(v_n, @bridge.value(1))
                  v_n
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_n, @bridge.value(12), "<")),
              ) {
              break
            }
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_choices, "nth", [v_n]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#fab-open-tool"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            let v_stage : @bridge.V = @bridge.checked_call(v_page, "locator", [
              @bridge.value("#fab-stage[data-machine]"),
            ])
            @bridge.resolve(@bridge.checked_call(v_stage, "waitFor", []))
            |> ignore
            let v_id : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-machine"),
              ]),
            )
            @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
              @bridge.value(
                !@bridge.truth(@bridge.checked_call(v_seen, "has", [v_id])),
              ),
            ])
            |> ignore
            @bridge.checked_call(v_seen, "add", [v_id]) |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#fab-cutaway"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            let v_before : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-camera"),
              ]),
            )
            let v_frame : @bridge.V = @bridge.checked_call(
              v_page,
              "frameLocator",
              [@bridge.value("#fab-visit iframe")],
            )
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_frame, "locator", [
                  @bridge.add(
                    @bridge.add(
                      @bridge.value("#equipment-stage[data-cutaway=\""),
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame, "locator", [
                    @bridge.value("#equipment-close-cutaway"),
                  ]),
                  "getAttribute",
                  [@bridge.value("aria-label")],
                ),
              ),
              @bridge.value("返回设备"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.get(
                    @bridge.get(@bridge.global("process"), "env"),
                    "CUTAWAY_SCREENSHOTS",
                  ),
                  () => {
                    @bridge.alternative(
                      @bridge.value(@bridge.equal(v_n, @bridge.value(0))),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_id, @bridge.value("LI-03")),
                        )
                      },
                    )
                  },
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.get(
                              @bridge.get(@bridge.global("process"), "env"),
                              "CUTAWAY_SCREENSHOTS",
                            ),
                            @bridge.value("/mt-inspect-"),
                          ),
                          v_id,
                        ),
                        @bridge.value(".png"),
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_n) % @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0),
                  ),
                ),
              ) {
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
            } else {
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame, "locator", [
                    @bridge.value("#equipment-close-cutaway"),
                  ]),
                  "press",
                  [@bridge.value("Escape")],
                ),
              )
              |> ignore
            }
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#fab-visit iframe"),
                ]),
                "waitFor",
                [@bridge.object([("state", @bridge.value("detached"))])],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_stage, "getAttribute", [
                  @bridge.value("data-machine"),
                ]),
              ),
              v_id,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_stage, "getAttribute", [
                  @bridge.value("data-camera"),
                ]),
              ),
              v_before,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#fab-cutaway:focus"),
                  ]),
                  "count",
                  [],
                ),
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "log", [
              v_id,
              @bridge.value("cutaway / return OK"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#fab-close-tool"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_errors,
          @bridge.list([]),
        ])
        |> ignore
        None
      })
      @bridge.resolve(@bridge.checked_call(v_browser, "close", [])) |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.invalid(failure)
      }
    }
    @bridge.object([])
  })
}
