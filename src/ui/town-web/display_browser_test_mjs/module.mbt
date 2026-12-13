///|
/// src/ui/coffee-display/display-browser.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "createRequire"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let group_414 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_414, "chromium")
  let v_webkit : @bridge.V = @bridge.get(group_414, "webkit")
  let v_root : @bridge.V = @bridge.invoke(@bridge.get(bindings, "resolve"), [
    @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
    ]),
  ])
  let v_output : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "fileURLToPath"),
    [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("../../../output/coffee-week05-20261207/display-qa/"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
    ],
  )
  let v_mime : @bridge.V = @bridge.object([
    (".html", @bridge.value("text/html; charset=utf-8")),
    (".css", @bridge.value("text/css")),
    (".js", @bridge.value("text/javascript")),
    (".webp", @bridge.value("image/webp")),
    (".png", @bridge.value("image/png")),
    (".svg", @bridge.value("image/svg+xml")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("display playback across Chromium and WebKit"),
    @bridge.object([("timeout", @bridge.value(180000))]),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            @bridge.value((v_request : @bridge.V, v_response : @bridge.V) => {
              @bridge.promise(() => {
                match
                  @bridge.attempt_async(() => {
                    let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_request, "url"),
                            @bridge.value("/town/coffee-entry.js"),
                          ),
                        ),
                      ) {
                      @bridge.checked_call(v_response, "writeHead", [
                        @bridge.value(200),
                        @bridge.object([
                          (
                            "Content-Type",
                            @bridge.get(
                              v_mime,
                              @bridge.text(@bridge.value(".js")),
                            ),
                          ),
                        ]),
                      ])
                      |> ignore
                      return Some(
                        @bridge.checked_call(v_response, "end", [
                          @bridge.resolve(
                            @bridge.checked_invoke(
                              @bridge.get(bindings, "readFile"),
                              [
                                @bridge.checked_invoke(
                                  @bridge.get(bindings, "resolve"),
                                  [
                                    v_root,
                                    @bridge.value(
                                      "../rabbita-town/coffee-entry.js",
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ]),
                      )
                    }
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_request, "url"),
                            @bridge.value("/town/api/creative/public"),
                          ),
                        ),
                      ) {
                      @bridge.checked_call(v_response, "writeHead", [
                        @bridge.value(200),
                        @bridge.object([
                          ("Content-Type", @bridge.value("application/json")),
                        ]),
                      ])
                      |> ignore
                      return Some(
                        @bridge.checked_call(v_response, "end", [
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [
                              @bridge.object([
                                ("server_ms", @bridge.value(500)),
                                (
                                  "event",
                                  @bridge.object([
                                    ("id", @bridge.value("fixture")),
                                    ("name", @bridge.value("创意活动")),
                                    (
                                      "topic",
                                      @bridge.value("就让这大雪落下"),
                                    ),
                                    ("opens_ms", @bridge.value(100)),
                                    ("deadline_ms", @bridge.value(200)),
                                    ("voting_opens_ms", @bridge.value(300)),
                                    ("voting_closes_ms", @bridge.value(400)),
                                  ]),
                                ),
                                ("gallery", @bridge.list([])),
                              ]),
                            ],
                          ),
                        ]),
                      )
                    }
                    let v_path : @bridge.V = @bridge.checked_invoke(
                      @bridge.get(bindings, "resolve"),
                      [
                        v_root,
                        @bridge.add(
                          @bridge.value("."),
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.checked_construct(@bridge.global("URL"), [
                                @bridge.get(v_request, "url"),
                                @bridge.value("http://localhost"),
                              ]),
                              "pathname",
                            ),
                            "replace",
                            [
                              @bridge.construct(@bridge.global("RegExp"), [
                                @bridge.value("^\\/disp\\/"),
                                @bridge.value(""),
                              ]),
                              @bridge.value("/"),
                            ],
                          ),
                        ),
                      ],
                    )
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(v_path, "startsWith", [
                                @bridge.add(
                                  v_root,
                                  @bridge.get(bindings, "sep"),
                                ),
                              ]),
                            ),
                          ),
                          () => @bridge.value(!@bridge.equal(v_path, v_root)),
                        ),
                      ) {
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value("path"),
                          ]),
                        ),
                      )
                    }
                    v_name.val = if @bridge.truth(
                        @bridge.alternative(
                          @bridge.value(@bridge.equal(v_path, v_root)),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(
                                  @bridge.checked_call(
                                    @bridge.get(v_request, "url"),
                                    "split",
                                    [@bridge.value("?")],
                                  ),
                                  @bridge.text(@bridge.value(0)),
                                ),
                                @bridge.value("/disp/"),
                              ),
                            )
                          },
                        ),
                      ) {
                      @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                        v_root,
                        @bridge.value("index.html"),
                      ])
                    } else {
                      v_path
                    }
                    @bridge.checked_call(v_response, "writeHead", [
                      @bridge.value(200),
                      @bridge.object([
                        (
                          "Content-Type",
                          @bridge.alternative(
                            @bridge.get(
                              v_mime,
                              @bridge.text(
                                @bridge.checked_invoke(
                                  @bridge.get(bindings, "extname"),
                                  [v_name.val],
                                ),
                              ),
                            ),
                            () => @bridge.value("application/octet-stream"),
                          ),
                        ),
                      ]),
                    ])
                    |> ignore
                    @bridge.checked_call(v_response, "end", [
                      @bridge.resolve(
                        @bridge.checked_invoke(
                          @bridge.get(bindings, "readFile"),
                          [v_name.val],
                        ),
                      ),
                    ])
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => {
                    @bridge.checked_call(v_response, "writeHead", [
                      @bridge.value(404),
                    ])
                    |> ignore
                    @bridge.checked_call(v_response, "end", []) |> ignore
                  }
                }
                @bridge.missing
              })
            }),
          ],
        )
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_done : @bridge.V) => {
              @bridge.call(v_server, "listen", [
                @bridge.value(0),
                @bridge.value("127.0.0.1"),
                v_done,
              ])
            }),
          ]),
        )
        |> ignore
        let v_base : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "COFFEE_DISPLAY_URL",
          ),
          () => {
            @bridge.value(
              "http://127.0.0.1:" +
              @bridge.text(
                @bridge.get(
                  @bridge.checked_call(v_server, "address", []),
                  "port",
                ),
              ) +
              "/disp/",
            )
          },
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            v_output,
            @bridge.object([("recursive", @bridge.value(true))]),
          ]),
        )
        |> ignore
        let v_evidence : @bridge.V = @bridge.list([])
        {
          let outcome = @bridge.attempt_async(() => {
            for
              item_2285 in @bridge.entries(
                @bridge.list([
                  @bridge.list([@bridge.value("chromium"), v_chromium]),
                  @bridge.list([@bridge.value("webkit"), v_webkit]),
                ]),
              ) {
              let group_2296 : @bridge.V = item_2285
              let v_name : @bridge.V = @bridge.get(group_2296, "0")
              let v_engine : @bridge.V = @bridge.get(group_2296, "1")
              @bridge.resolve(
                @bridge.checked_call(v_t, "test", [
                  v_name,
                  @bridge.object([("timeout", @bridge.value(85000))]),
                  @bridge.value((v_t : @bridge.V) => {
                    @bridge.promise(() => {
                      let v_browser : @bridge.V = @bridge.resolve(
                        @bridge.checked_call(v_engine, "launch", [
                          @bridge.object([("headless", @bridge.value(true))]),
                        ]),
                      )
                      let v_errors : @bridge.V = @bridge.list([])
                      let v_page : @bridge.V = @bridge.resolve(
                        @bridge.checked_call(v_browser, "newPage", [
                          @bridge.object([
                            (
                              "viewport",
                              @bridge.object([
                                ("width", @bridge.value(3840)),
                                ("height", @bridge.value(2160)),
                              ]),
                            ),
                            ("deviceScaleFactor", @bridge.value(1)),
                          ]),
                        ]),
                      )
                      @bridge.checked_call(v_page, "on", [
                        @bridge.value("pageerror"),
                        @bridge.value((v_error : @bridge.V) => {
                          @bridge.call(v_errors, "push", [
                            @bridge.get(v_error, "message"),
                          ])
                        }),
                      ])
                      |> ignore
                      let v_state : @bridge.V = @bridge.value(() => {
                        @bridge.call(v_page, "evaluate", [
                          @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                        ])
                      })
                      let v_open : @bridge.V = @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "goto", [
                              v_base,
                              @bridge.object([
                                ("waitUntil", @bridge.value("networkidle")),
                              ]),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "waitForFunction", [
                              @bridge.get(
                                @bridge.get(bindings, "probes"),
                                "probe1",
                              ),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "waitForTimeout", [
                              @bridge.value(2300),
                            ]),
                          )
                          |> ignore
                          @bridge.missing
                        })
                      })
                      let v_moved : @bridge.V = @bridge.value(() => {
                        @bridge.promise(() => {
                          let v_before : @bridge.V = @bridge.resolve(
                            @bridge.checked_invoke(v_state, []),
                          )
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "waitForTimeout", [
                              @bridge.value(650),
                            ]),
                          )
                          |> ignore
                          let v_after : @bridge.V = @bridge.resolve(
                            @bridge.checked_invoke(v_state, []),
                          )
                          @bridge.checked_call(v_evidence, "push", [
                            @bridge.object([
                              ("engine", v_name),
                              ("before", v_before),
                              ("after", v_after),
                            ]),
                          ])
                          |> ignore
                          @bridge.checked_call(
                            @bridge.get(bindings, "assert"),
                            "ok",
                            [
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(v_after, "x"),
                                  @bridge.value(
                                    @bridge.number(@bridge.get(v_before, "x")) -
                                    @bridge.number(@bridge.value(10)),
                                  ),
                                  "<",
                                ),
                              ),
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [
                                  @bridge.object([
                                    ("before", v_before),
                                    ("after", v_after),
                                  ]),
                                ],
                              ),
                            ],
                          )
                          |> ignore
                          @bridge.missing
                        })
                      })
                      let v_still : @bridge.V = @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "waitForTimeout", [
                              @bridge.value(100),
                            ]),
                          )
                          |> ignore
                          let v_before : @bridge.V = @bridge.resolve(
                            @bridge.checked_invoke(v_state, []),
                          )
                          @bridge.resolve(
                            @bridge.checked_call(v_page, "waitForTimeout", [
                              @bridge.value(350),
                            ]),
                          )
                          |> ignore
                          let v_after : @bridge.V = @bridge.resolve(
                            @bridge.checked_invoke(v_state, []),
                          )
                          @bridge.checked_call(
                            @bridge.get(bindings, "assert"),
                            "ok",
                            [
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.checked_call(
                                    @bridge.global("Math"),
                                    "abs",
                                    [
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.get(v_after, "x"),
                                        ) -
                                        @bridge.number(
                                          @bridge.get(v_before, "x"),
                                        ),
                                      ),
                                    ],
                                  ),
                                  @bridge.value(1),
                                  "<",
                                ),
                              ),
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [
                                  @bridge.object([
                                    ("before", v_before),
                                    ("after", v_after),
                                  ]),
                                ],
                              ),
                            ],
                          )
                          |> ignore
                          @bridge.missing
                        })
                      })
                      {
                        let outcome = @bridge.attempt_async(() => {
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "4K screen moves with pointer parked over the ticker",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_open, []),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_call(
                                          @bridge.checked_call(
                                            v_page,
                                            "locator",
                                            [
                                              @bridge.value(
                                                ".carousel-cycle:not([data-clone]) .slide",
                                              ),
                                            ],
                                          ),
                                          "count",
                                          [],
                                        ),
                                      ),
                                      @bridge.value(24),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value(".carousel-viewport"),
                                      ]),
                                      "hover",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "explicit pause, play and mouse-opened artwork resume correctly",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_still, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  let v_card : @bridge.V = @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value(".slide"),
                                      ]),
                                      "evaluateAll",
                                      [
                                        @bridge.get(
                                          @bridge.get(bindings, "probes"),
                                          "probe2",
                                        ),
                                      ],
                                    ),
                                  )
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "ok",
                                    [v_card],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "click",
                                      [
                                        @bridge.add(
                                          @bridge.get(v_card, "x"),
                                          @bridge.value(
                                            @bridge.number(
                                              @bridge.get(v_card, "width"),
                                            ) /
                                            @bridge.number(@bridge.value(2)),
                                          ),
                                        ),
                                        @bridge.add(
                                          @bridge.get(v_card, "y"),
                                          @bridge.value(
                                            @bridge.number(
                                              @bridge.get(v_card, "height"),
                                            ) /
                                            @bridge.number(@bridge.value(2)),
                                          ),
                                        ),
                                      ],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("dialog[open]"),
                                      ]),
                                      "waitFor",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_still, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#close-detail"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "waitForTimeout",
                                      [@bridge.value(100)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "keyboard focus pauses the artwork being read",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "focus",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "keyboard"),
                                      "press",
                                      [@bridge.value("Tab")],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(
                                        @bridge.checked_call(
                                          v_page,
                                          "locator",
                                          [@bridge.value(".slide")],
                                        ),
                                        "first",
                                        [],
                                      ),
                                      "focus",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_still, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "ordinary browser respects reduced motion and allows explicit play",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "emulateMedia",
                                      [
                                        @bridge.object([
                                          (
                                            "reducedMotion",
                                            @bridge.value("reduce"),
                                          ),
                                        ]),
                                      ],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_open, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_still, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "unattended native exhibition autoplays even with desktop reduced motion",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "addInitScript",
                                      [
                                        @bridge.get(
                                          @bridge.get(bindings, "probes"),
                                          "probe3",
                                        ),
                                      ],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_open, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "native exhibition hides idle cursor over moving cards and restores it for deliberate movement",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  let v_cursor : @bridge.V = @bridge.value(() => {
                                    @bridge.call(
                                      @bridge.call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "evaluate",
                                      [
                                        @bridge.get(
                                          @bridge.get(bindings, "probes"),
                                          "probe4",
                                        ),
                                      ],
                                    )
                                  })
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(500), @bridge.value(2050)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(540), @bridge.value(2050)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "notEqual",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_invoke(v_cursor, []),
                                      ),
                                      @bridge.value("none"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "waitForTimeout",
                                      [@bridge.value(2000)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_invoke(v_cursor, []),
                                      ),
                                      @bridge.value("none"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(541), @bridge.value(2051)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "waitForTimeout",
                                      [@bridge.value(100)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_invoke(v_cursor, []),
                                      ),
                                      @bridge.value("none"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(580), @bridge.value(2050)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "notEqual",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_invoke(v_cursor, []),
                                      ),
                                      @bridge.value("none"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_call(
                                          @bridge.checked_call(
                                            v_page,
                                            "locator",
                                            [@bridge.value(".display")],
                                          ),
                                          "getAttribute",
                                          [@bridge.value("data-paused")],
                                        ),
                                      ),
                                      @bridge.value("true"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value("#motion"),
                                      ]),
                                      "click",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "keyboard"),
                                      "press",
                                      [@bridge.value("Tab")],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_invoke(v_cursor, []),
                                      ),
                                      @bridge.value("none"),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(620), @bridge.value(2000)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.resolve(
                            @bridge.checked_call(v_t, "test", [
                              @bridge.value(
                                "4K layout keeps the native title sharp and mobile uses its smaller source",
                              ),
                              @bridge.value(() => {
                                @bridge.promise(() => {
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "deepEqual",
                                    [
                                      @bridge.get(
                                        @bridge.resolve(
                                          @bridge.checked_invoke(v_state, []),
                                        ),
                                        "hero",
                                      ),
                                      @bridge.list([
                                        @bridge.value(1672),
                                        @bridge.value(941),
                                      ]),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_call(
                                          @bridge.checked_call(
                                            v_page,
                                            "locator",
                                            [@bridge.value(".copy h1")],
                                          ),
                                          "textContent",
                                          [],
                                        ),
                                      ),
                                      @bridge.value("就让这大雪落下"),
                                    ],
                                  )
                                  |> ignore
                                  if @bridge.truth(
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.get(
                                            @bridge.get(
                                              @bridge.global("process"),
                                              "env",
                                            ),
                                            "COFFEE_DISPLAY_URL",
                                          ),
                                        ),
                                      ),
                                    ) {
                                    @bridge.checked_call(
                                      @bridge.get(bindings, "assert"),
                                      "equal",
                                      [
                                        @bridge.resolve(
                                          @bridge.checked_call(
                                            @bridge.checked_call(
                                              v_page,
                                              "locator",
                                              [@bridge.value(".join-direct")],
                                            ),
                                            "textContent",
                                            [],
                                          ),
                                        ),
                                        @bridge.value("看选展"),
                                      ],
                                    )
                                    |> ignore
                                    @bridge.checked_call(
                                      @bridge.get(bindings, "assert"),
                                      "equal",
                                      [
                                        @bridge.resolve(
                                          @bridge.checked_call(
                                            @bridge.checked_call(
                                              v_page,
                                              "locator",
                                              [
                                                @bridge.value(
                                                  ".carousel-cycle:not([data-clone]) .group-prize",
                                                ),
                                              ],
                                            ),
                                            "count",
                                            [],
                                          ),
                                        ),
                                        @bridge.value(4),
                                      ],
                                    )
                                    |> ignore
                                  }
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.get(v_page, "mouse"),
                                      "move",
                                      [@bridge.value(0), @bridge.value(0)],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(v_page, "screenshot", [
                                      @bridge.object([
                                        (
                                          "path",
                                          @bridge.checked_invoke(
                                            @bridge.get(bindings, "resolve"),
                                            [
                                              v_output,
                                              @bridge.value(
                                                "" +
                                                @bridge.text(v_name) +
                                                "-4k.png",
                                              ),
                                            ],
                                          ),
                                        ),
                                        ("fullPage", @bridge.value(true)),
                                      ]),
                                    ]),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_page,
                                      "setViewportSize",
                                      [
                                        @bridge.object([
                                          ("width", @bridge.value(390)),
                                          ("height", @bridge.value(844)),
                                        ]),
                                      ],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_open, []),
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "match",
                                    [
                                      @bridge.get(
                                        @bridge.resolve(
                                          @bridge.checked_invoke(v_state, []),
                                        ),
                                        "source",
                                      ),
                                      @bridge.construct(
                                        @bridge.global("RegExp"),
                                        [
                                          @bridge.value(
                                            "snowfall-cover-mobile-v2.webp",
                                          ),
                                          @bridge.value(""),
                                        ],
                                      ),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.checked_call(
                                    @bridge.get(bindings, "assert"),
                                    "equal",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_call(
                                          v_page,
                                          "evaluate",
                                          [
                                            @bridge.get(
                                              @bridge.get(bindings, "probes"),
                                              "probe5",
                                            ),
                                          ],
                                        ),
                                      ),
                                      @bridge.value(true),
                                    ],
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      @bridge.checked_call(v_page, "locator", [
                                        @bridge.value(".carousel-viewport"),
                                      ]),
                                      "scrollIntoViewIfNeeded",
                                      [],
                                    ),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_moved, []),
                                  )
                                  |> ignore
                                  @bridge.resolve(
                                    @bridge.checked_call(v_page, "screenshot", [
                                      @bridge.object([
                                        (
                                          "path",
                                          @bridge.checked_invoke(
                                            @bridge.get(bindings, "resolve"),
                                            [
                                              v_output,
                                              @bridge.value(
                                                "" +
                                                @bridge.text(v_name) +
                                                "-phone.png",
                                              ),
                                            ],
                                          ),
                                        ),
                                        ("fullPage", @bridge.value(true)),
                                      ]),
                                    ]),
                                  )
                                  |> ignore
                                  @bridge.missing
                                })
                              }),
                            ]),
                          )
                          |> ignore
                          @bridge.checked_call(
                            @bridge.get(bindings, "assert"),
                            "deepEqual",
                            [v_errors, @bridge.list([])],
                          )
                          |> ignore
                          None
                        })
                        @bridge.resolve(
                          @bridge.checked_call(v_browser, "close", []),
                        )
                        |> ignore
                        match outcome {
                          Ok(_) => ()
                          Err(cause) => @bridge.throw_error(cause) |> ignore
                        }
                      }
                      @bridge.missing
                    })
                  }),
                ]),
              )
              |> ignore
            }
            None
          })
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                v_output,
                @bridge.value("playback-evidence.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_evidence,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_construct(@bridge.global("Promise"), [
              @bridge.value((v_done : @bridge.V) => {
                @bridge.call(v_server, "close", [v_done])
              }),
            ]),
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
