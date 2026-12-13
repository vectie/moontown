///|
/// src/ui/rabbita-town/scripts/public-street-journey.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_407 : @bridge.V = @bridge.checked_invoke(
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
    let v_chromium : @bridge.V = @bridge.get(group_407, "chromium")
    v_origin.val = @bridge.get(
      @bridge.checked_construct(@bridge.global("URL"), [
        @bridge.get(
          @bridge.get(@bridge.global("process"), "argv"),
          @bridge.text(@bridge.value(2)),
        ),
      ]),
      "origin",
    )
    let v_town : @bridge.V = @bridge.add(v_origin.val, @bridge.value("/town/"))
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
                  ("height", @bridge.value(800)),
                ]),
              ),
              ("reducedMotion", @bridge.value("reduce")),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [
          @bridge.value(180000),
        ])
        |> ignore
        let v_capture : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(v_output) {
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_call(
                        @bridge.get(bindings, "path"),
                        "join",
                        [v_output, @bridge.add(v_name, @bridge.value(".png"))],
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
            }
            @bridge.missing
          })
        })
        let v_failures : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_failures, "push", [@bridge.get(v_error, "message")])
          }),
        ])
        |> ignore
        @bridge.checked_call(v_page, "on", [
          @bridge.value("response"),
          @bridge.value((v_response : @bridge.V) => {
            let group_1138 : @bridge.V = @bridge.construct(
              @bridge.global("URL"),
              [@bridge.call(v_response, "url", [])],
            )
            let v_pathname : @bridge.V = @bridge.get(group_1138, "pathname")
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(v_response, "status", []),
                      @bridge.value(400),
                      ">=",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.list([@bridge.value(401), @bridge.value(403)]),
                          "includes",
                          [@bridge.call(v_response, "status", [])],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_failures, "push", [
                @bridge.list([
                  v_pathname,
                  @bridge.call(v_response, "status", []),
                ]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        let v_public_snapshot : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.promise(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "request"), "get", [
                @bridge.add(
                  @bridge.add(
                    @bridge.add(v_town, @bridge.value("api/")),
                    v_name,
                  ),
                  @bridge.value("/public"),
                ),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_response, "status", []),
              @bridge.value(200),
              v_name,
            ])
            |> ignore
            return @bridge.checked_call(v_response, "json", [])
          })
        })
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_public_snapshot, [
                  @bridge.value("neighborhood"),
                ]),
              ),
              "payload",
            ),
            "mine",
          ),
          @bridge.null_value,
        ])
        |> ignore
        let v_round : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_public_snapshot, [@bridge.value("creative")]),
        )
        let v_invitation : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "coffeeEntry"),
          [v_round],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(v_invitation, "id"),
          @bridge.value("A configured public round is required for this check"),
        ])
        |> ignore
        let v_street : @bridge.V = @bridge.add(
          v_town,
          @bridge.value("?view=living-room&community=0"),
        )
        let v_open : @bridge.V = @bridge.value((v_address : @bridge.V) => {
          @bridge.call(v_page, "goto", [
            v_address,
            @bridge.object([("waitUntil", @bridge.value("domcontentloaded"))]),
          ])
        })
        @bridge.resolve(@bridge.checked_invoke(v_open, [v_street])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#street-cafe"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#street-shop[open]"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
            @bridge.get(@bridge.get(v_round, "event"), "topic"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#street-shop-entry"),
              ]),
              "innerText",
              [],
            ),
          ),
          @bridge.get(v_invitation, "label"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_capture, [@bridge.value("cafe")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#street-shop-entry"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForURL", [
            @bridge.value((v_url : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_url, "pathname"),
                    @bridge.value("/town/coffee-contest.html"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                        @bridge.value("source"),
                      ]),
                      @bridge.value("street-cafe"),
                    ),
                  )
                },
              )
            }),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_open, [
            @bridge.add(
              v_street,
              @bridge.value("&layer=indoor&building=future-center-g3"),
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(".town-space-host canvas"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#g3-events"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#neighborhood-close"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForURL", [
            @bridge.value((v_url : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                    @bridge.value("street-content"),
                  ]),
                  @bridge.value("events"),
                ),
              )
            }),
          ]),
        )
        |> ignore
        let v_panel : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#neighborhood-panel"),
            ]),
            "boundingBox",
            [],
          ),
        )
        let v_view : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(".building-interior-grid"),
            ]),
            "boundingBox",
            [],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_panel, "x"),
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.get(v_view, "x"),
                    @bridge.get(v_view, "width"),
                  ),
                ) -
                @bridge.number(@bridge.value(1)),
              ),
              ">=",
            ),
          ),
          @bridge.value("The side sheet must leave the room visible"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_capture, [@bridge.value("seminar")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#neighborhood-close"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#g3-events:focus"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let v_returned : @bridge.V = @bridge.checked_construct(
          @bridge.global("URL"),
          [@bridge.checked_call(v_page, "url", [])],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_returned, "searchParams"), "get", [
            @bridge.value("building"),
          ]),
          @bridge.value("future-center-g3"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_returned, "searchParams"), "has", [
            @bridge.value("street-content"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "setViewportSize", [
            @bridge.object([
              ("width", @bridge.value(390)),
              ("height", @bridge.value(844)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_open, [v_street])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#street-events"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#neighborhood-close"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#street-events:focus"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_capture, [@bridge.value("mobile")]),
        )
        |> ignore
        for
          item_3489 in @bridge.entries(
            @bridge.list([
              @bridge.value(390),
              @bridge.value(320),
              @bridge.value(768),
              @bridge.value(1280),
            ]),
          ) {
          let v_width : @bridge.V = item_3489
          @bridge.resolve(
            @bridge.checked_call(v_page, "setViewportSize", [
              @bridge.object([
                ("width", v_width),
                (
                  "height",
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_width, @bridge.value(320))),
                    ) {
                    @bridge.value(568)
                  } else {
                    @bridge.value(844)
                  },
                ),
              ]),
            ]),
          )
          |> ignore
          let v_controls : @bridge.V = @bridge.checked_call(v_page, "locator", [
            @bridge.value(".street-header .town-topbar-chip"),
          ])
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_controls, "count", [])),
            @bridge.value(2),
          ])
          |> ignore
          for
            item_3729 in @bridge.entries(
              @bridge.resolve(@bridge.checked_call(v_controls, "all", [])),
            ) {
            let v_link : @bridge.V = item_3729
            @bridge.resolve(
              @bridge.checked_call(v_link, "click", [
                @bridge.object([("trial", @bridge.value(true))]),
              ]),
            )
            |> ignore
            let v_rect : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_link, "boundingBox", []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_rect, "width"),
                        @bridge.value(44),
                        ">=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_rect, "height"),
                          @bridge.value(44),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_rect, "x"),
                        @bridge.value(0),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.add(
                        @bridge.get(v_rect, "x"),
                        @bridge.get(v_rect, "width"),
                      ),
                      v_width,
                      "<=",
                    ),
                  )
                },
              ),
            ])
            |> ignore
          }
        }
        @bridge.resolve(
          @bridge.checked_call(v_page, "setViewportSize", [
            @bridge.object([
              ("width", @bridge.value(3840)),
              ("height", @bridge.value(2160)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_open, [
            @bridge.add(v_origin.val, @bridge.value("/disp/")),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(".display[data-phase]"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".display"),
              ]),
              "getAttribute",
              [@bridge.value("data-phase")],
            ),
          ),
          @bridge.get(v_invitation, "phase"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".join-direct"),
              ]),
              "innerText",
              [],
            ),
          ),
          @bridge.get(v_invitation, "label"),
        ])
        |> ignore
        let v_entry : @bridge.V = @bridge.checked_construct(
          @bridge.global("URL"),
          [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".entry a"),
                ]),
                "getAttribute",
                [@bridge.value("href")],
              ),
            ),
            @bridge.checked_call(v_page, "url", []),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.add(
            @bridge.get(v_entry, "origin"),
            @bridge.get(v_entry, "pathname"),
          ),
          @bridge.add(v_town, @bridge.value("coffee-contest.html")),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_entry, "searchParams"), "get", [
            @bridge.value("source"),
          ]),
          @bridge.value("display-qr"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_capture, [@bridge.value("display")]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_failures,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Public street, indoor return, mobile controls and display passed",
          ),
          @bridge.get(v_invitation, "phase"),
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
