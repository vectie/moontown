///|
/// src/ui/rabbita-town/scripts/test-moonrend.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let group_363 : @bridge.V = @bridge.checked_invoke(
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
    let v_chromium : @bridge.V = @bridge.get(group_363, "chromium")
    let v_packaged : @bridge.V = @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONTOWN_PACKAGED",
        ),
        @bridge.value("1"),
      ),
    )
    let v_base : @bridge.V = @bridge.checked_construct(@bridge.global("URL"), [
      if @bridge.truth(v_packaged) {
        @bridge.value("../dist/landmark-studio/")
      } else {
        @bridge.value("../../landmark-studio/web/")
      },
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ])
    let v_origin : @bridge.V = @bridge.value("https://town.invalid")
    let v_types : @bridge.V = @bridge.object([
      ("js", @bridge.value("text/javascript")),
      ("css", @bridge.value("text/css")),
      ("html", @bridge.value("text/html")),
      ("json", @bridge.value("application/json")),
    ])
    let v_db : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("district-studies.json"),
              v_base,
            ]),
          ]),
        ),
      ],
    )
    let v_district : @bridge.V = @bridge.get(
      @bridge.checked_call(@bridge.get(v_db, "blocks"), "find", [
        @bridge.value((v_block : @bridge.V) => {
          @bridge.get(@bridge.get(v_block, "units"), "length")
        }),
      ]),
      "key",
    )
    let v_names : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([
          ("channel", @bridge.value("chrome")),
          ("args", @bridge.list([@bridge.value("--enable-unsafe-swiftshader")])),
        ]),
      ]),
    )
    {
      let outcome = @bridge.attempt_async(() => {
        for
          item_1048 in @bridge.entries(
            if @bridge.truth(@bridge.get(v_names, "length")) {
              v_names
            } else {
              @bridge.list([
                @bridge.value("index"),
                @bridge.value("interior"),
                @bridge.value("datacenter"),
                @bridge.value("districts"),
                @bridge.value("fab"),
                @bridge.value("spaces"),
                @bridge.value("projections"),
              ])
            },
          ) {
          let v_name : @bridge.V = item_1048
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "test"), [
              v_name,
              @bridge.value((v_t : @bridge.V) => {
                @bridge.promise(() => {
                  let v_page : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_browser, "newPage", [
                      @bridge.object([
                        (
                          "viewport",
                          @bridge.object([
                            ("width", @bridge.value(850)),
                            ("height", @bridge.value(580)),
                          ]),
                        ),
                        ("reducedMotion", @bridge.value("reduce")),
                        ("serviceWorkers", @bridge.value("block")),
                      ]),
                    ]),
                  )
                  @bridge.checked_call(v_t, "after", [
                    @bridge.value(() => @bridge.call(v_page, "close", [])),
                  ])
                  |> ignore
                  let v_errors : @bridge.V = @bridge.list([])
                  let v_failure : @bridge.V = @bridge.value((v_text : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_errors, "includes", [v_text]),
                          ),
                        ),
                      ) {
                      @bridge.call(v_errors, "push", [v_text]) |> ignore
                      @bridge.call(@bridge.global("console"), "error", [
                        v_name, v_text,
                      ])
                      |> ignore
                    }
                    @bridge.missing
                  })
                  @bridge.checked_call(v_page, "on", [
                    @bridge.value("pageerror"),
                    @bridge.value((v_e : @bridge.V) => {
                      @bridge.invoke(v_failure, [@bridge.get(v_e, "stack")])
                    }),
                  ])
                  |> ignore
                  @bridge.checked_call(v_page, "on", [
                    @bridge.value("console"),
                    @bridge.value((v_msg : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.call(v_msg, "type", []),
                                @bridge.value("error"),
                              ),
                            ),
                            () => {
                              @bridge.call(
                                @bridge.construct(@bridge.global("RegExp"), [
                                  @bridge.value(
                                    "GL_INVALID|WebGL: INVALID|shader:|GL_OUT_OF_MEMORY",
                                  ),
                                  @bridge.value(""),
                                ]),
                                "test",
                                [@bridge.call(v_msg, "text", [])],
                              )
                            },
                          ),
                        ) {
                        @bridge.invoke(v_failure, [
                          @bridge.call(v_msg, "text", []),
                        ])
                        |> ignore
                      }
                      @bridge.missing
                    }),
                  ])
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(v_page, "route", [
                      @bridge.value("**/*"),
                      @bridge.value((v_route : @bridge.V) => {
                        @bridge.promise(() => {
                          let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
                          v_url.val = @bridge.checked_construct(
                            @bridge.global("URL"),
                            [
                              @bridge.checked_call(
                                @bridge.checked_call(v_route, "request", []),
                                "url",
                                [],
                              ),
                            ],
                          )
                          if @bridge.truth(
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_url.val, "origin"),
                                  v_origin,
                                ),
                              ),
                            ) {
                            return @bridge.checked_call(v_route, "abort", [])
                          }
                          if @bridge.truth(
                              @bridge.alternative(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_url.val, "pathname"),
                                    @bridge.value("/spaces.html"),
                                  ),
                                ),
                                () => {
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_url.val, "pathname"),
                                      @bridge.value("/projections.html"),
                                    ),
                                  )
                                },
                              ),
                            ) {
                            return @bridge.checked_call(v_route, "fulfill", [
                              @bridge.object([
                                (
                                  "body",
                                  @bridge.value(
                                    "<!doctype html><link rel=\"stylesheet\" href=\"./town-space.css\"><main id=\"app\"></main>",
                                  ),
                                ),
                                ("contentType", @bridge.value("text/html")),
                              ]),
                            ])
                          }
                          let v_file : @bridge.V = @bridge.checked_construct(
                            @bridge.global("URL"),
                            [
                              @bridge.add(
                                @bridge.value("."),
                                @bridge.get(v_url.val, "pathname"),
                              ),
                              v_base,
                            ],
                          )
                          if @bridge.truth(
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.checked_call(
                                    @bridge.get(v_file, "href"),
                                    "startsWith",
                                    [@bridge.get(v_base, "href")],
                                  ),
                                ),
                              ),
                            ) {
                            return @bridge.checked_call(v_route, "abort", [])
                          }
                          match
                            @bridge.attempt_async(() => {
                              let v_body : @bridge.V = @bridge.resolve(
                                @bridge.checked_invoke(
                                  @bridge.get(bindings, "readFile"),
                                  [v_file],
                                ),
                              )
                              return Some(
                                @bridge.checked_call(v_route, "fulfill", [
                                  @bridge.object([
                                    ("body", v_body),
                                    (
                                      "contentType",
                                      @bridge.get(
                                        v_types,
                                        @bridge.text(
                                          @bridge.checked_call(
                                            @bridge.checked_call(
                                              @bridge.get(v_file, "pathname"),
                                              "split",
                                              [@bridge.value(".")],
                                            ),
                                            "pop",
                                            [],
                                          ),
                                        ),
                                      ),
                                    ),
                                  ]),
                                ]),
                              )
                            }) {
                            Ok(Some(result)) => return result
                            Ok(None) => ()
                            Err(_) =>
                              return @bridge.checked_call(v_route, "fulfill", [
                                @bridge.object([("status", @bridge.value(404))]),
                              ])
                          }
                          @bridge.missing
                        })
                      }),
                    ]),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(v_page, "goto", [
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.add(v_origin, @bridge.value("/")),
                            v_name,
                          ),
                          @bridge.value(".html"),
                        ),
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_name, @bridge.value("districts")),
                            ),
                          ) {
                          @bridge.add(
                            @bridge.value("#"),
                            @bridge.checked_invoke(
                              @bridge.global("encodeURIComponent"),
                              [v_district],
                            ),
                          )
                        } else {
                          @bridge.value("")
                        },
                      ),
                    ]),
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "deepEqual",
                    [v_errors, @bridge.list([])],
                  )
                  |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("projections")),
                      ),
                    ) {
                    let v_hash : @bridge.V = @bridge.checked_invoke(
                      @bridge.get(bindings, "createHash"),
                      [@bridge.value("sha256")],
                    )
                    for
                      item_2879 in @bridge.entries(
                        @bridge.list([
                          @bridge.value("models.js"),
                          @bridge.value("scene-adapter.js"),
                          @bridge.value("town-bake.js"),
                          @bridge.value("vendor/moonrend-v1.js"),
                        ]),
                      ) {
                      let v_path : @bridge.V = item_2879
                      @bridge.checked_call(v_hash, "update", [
                        @bridge.resolve(
                          @bridge.checked_invoke(
                            @bridge.get(bindings, "readFile"),
                            [
                              @bridge.checked_construct(@bridge.global("URL"), [
                                v_path, v_base,
                              ]),
                            ],
                          ),
                        ),
                      ])
                      |> ignore
                    }
                    let group_3047 : @bridge.V = @bridge.checked_call(
                      @bridge.global("JSON"),
                      "parse",
                      [
                        @bridge.resolve(
                          @bridge.checked_invoke(
                            @bridge.get(bindings, "readFile"),
                            [
                              @bridge.checked_construct(@bridge.global("URL"), [
                                @bridge.value("town-projections/manifest.json"),
                                v_base,
                              ]),
                            ],
                          ),
                        ),
                      ],
                    )
                    let v_schema : @bridge.V = @bridge.get(group_3047, "schema")
                    let v_registration : @bridge.V = @bridge.get(
                      group_3047, "registration",
                    )
                    let v_places : @bridge.V = @bridge.checked_call(
                      @bridge.checked_call(@bridge.global("JSON"), "parse", [
                        v_registration,
                      ]),
                      "map",
                      [
                        @bridge.value((v_p : @bridge.V) => {
                          let object_3231 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_3231, v_p,
                          ])
                          |> ignore
                          @bridge.put(
                            object_3231,
                            "component",
                            if @bridge.truth(
                                @bridge.call(
                                  @bridge.get(v_p, "id"),
                                  "startsWith",
                                  [@bridge.value("center-")],
                                ),
                              ) {
                              @bridge.invoke(@bridge.global("Number"), [
                                @bridge.call(@bridge.get(v_p, "id"), "slice", [
                                  @bridge.value(7),
                                ]),
                              ])
                            } else {
                              @bridge.value(0)
                            },
                          )
                          |> ignore
                          object_3231
                        }),
                      ],
                    )
                    let v_tiles : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                        v_places,
                      ]),
                    )
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [@bridge.get(v_tiles, "length"), @bridge.value(10)],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_call(v_tiles, "filter", [
                            @bridge.value((v_t : @bridge.V) => {
                              @bridge.get(v_t, "front")
                            }),
                          ]),
                          "length",
                        ),
                        @bridge.value(2),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "deepEqual",
                      [v_errors, @bridge.list([])],
                    )
                    |> ignore
                    let v_pack : @bridge.V = @bridge.object([
                      ("schema", v_schema),
                      ("registration", v_registration),
                      (
                        "version",
                        @bridge.checked_call(v_hash, "digest", [
                          @bridge.value("hex"),
                        ]),
                      ),
                      ("tiles", v_tiles),
                    ])
                    @bridge.checked_call(@bridge.global("console"), "log", [
                      @bridge.value("Rendered 12 projection layers"),
                      @bridge.get(v_pack, "version"),
                    ])
                    |> ignore
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.get(
                            @bridge.get(@bridge.global("process"), "env"),
                            "MOONREND_IMAGES",
                          ),
                          () => @bridge.value(!@bridge.truth(v_packaged)),
                        ),
                      ) {
                      @bridge.resolve(
                        @bridge.checked_invoke(
                          @bridge.get(bindings, "writeFile"),
                          [
                            @bridge.add(
                              @bridge.get(
                                @bridge.get(@bridge.global("process"), "env"),
                                "MOONREND_IMAGES",
                              ),
                              @bridge.value("/projections.json"),
                            ),
                            @bridge.checked_call(
                              @bridge.global("JSON"),
                              "stringify",
                              [v_pack],
                            ),
                          ],
                        ),
                      )
                      |> ignore
                    }
                    return @bridge.missing
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("spaces")),
                      ),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                      ]),
                    )
                    |> ignore
                  }
                  @bridge.resolve(
                    @bridge.checked_call(v_page, "waitForFunction", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                      @bridge.null_value,
                      @bridge.object([("timeout", @bridge.value(30000))]),
                    ]),
                  )
                  |> ignore
                  let v_advance : @bridge.V = @bridge.value(() => {
                    @bridge.call(v_page, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                    ])
                  })
                  @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                  |> ignore
                  let v_state : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_page, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                    ]),
                  )
                  @bridge.checked_call(@bridge.global("console"), "log", [
                    v_name,
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_state,
                    ]),
                  ])
                  |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(v_name, @bridge.value("districts")),
                      ),
                    ) {
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "ok",
                      [
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_state, "drawCalls"),
                            @bridge.value(0),
                            ">",
                          ),
                        ),
                      ],
                    )
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.get(
                        @bridge.get(@bridge.global("process"), "env"),
                        "MOONREND_IMAGES",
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
                                    @bridge.get(
                                      @bridge.global("process"),
                                      "env",
                                    ),
                                    "MOONREND_IMAGES",
                                  ),
                                  @bridge.value("/"),
                                ),
                                v_name,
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
                        @bridge.equal(v_name, @bridge.value("index")),
                      ),
                    ) {
                    let v_view : @bridge.V = @bridge.value(() => {
                      @bridge.call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                      ])
                    })
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_page, "locator", [
                          @bridge.value("#scene"),
                        ]),
                        "press",
                        [@bridge.value("ArrowLeft")],
                      ),
                    )
                    |> ignore
                    @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "notDeepEqual",
                      [
                        @bridge.get(
                          @bridge.resolve(@bridge.checked_invoke(v_view, [])),
                          "camera",
                        ),
                        @bridge.get(v_state, "camera"),
                      ],
                    )
                    |> ignore
                    for
                      item_4713 in @bridge.entries(
                        @bridge.list([
                          @bridge.value("vision"),
                          @bridge.value("east-bridge"),
                          @bridge.value("arch-bridge"),
                        ]),
                      ) {
                      let v_study : @bridge.V = item_4713
                      @bridge.resolve(
                        @bridge.checked_call(
                          @bridge.checked_call(v_page, "locator", [
                            @bridge.add(
                              @bridge.add(
                                @bridge.value("[data-study=\""),
                                v_study,
                              ),
                              @bridge.value("\"]"),
                            ),
                          ]),
                          "click",
                          [],
                        ),
                      )
                      |> ignore
                      @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                      |> ignore
                      let v_current : @bridge.V = @bridge.resolve(
                        @bridge.checked_invoke(v_view, []),
                      )
                      @bridge.checked_call(
                        @bridge.get(bindings, "assert"),
                        "equal",
                        [@bridge.get(v_current, "study"), v_study],
                      )
                      |> ignore
                      @bridge.checked_call(
                        @bridge.get(bindings, "assert"),
                        "ok",
                        [
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_current, "triangles"),
                              @bridge.value(0),
                              ">",
                            ),
                          ),
                        ],
                      )
                      |> ignore
                      @bridge.checked_call(@bridge.global("console"), "log", [
                        v_study,
                        @bridge.get(v_current, "triangles"),
                      ])
                      |> ignore
                    }
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                      ]),
                    )
                    |> ignore
                    @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.resolve(@bridge.checked_invoke(v_view, [])),
                          "projection",
                        ),
                        @bridge.value("orthographic"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.resolve(@bridge.checked_invoke(v_view, [])),
                          "lightMode",
                        ),
                        @bridge.value("blue"),
                      ],
                    )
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
                    @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("districts")),
                      ),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_page, "locator", [
                          @bridge.value("#plan"),
                        ]),
                        "evaluate",
                        [@bridge.get(@bridge.get(bindings, "probes"), "probe7")],
                      ),
                    )
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("interior")),
                      ),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_page, "locator", [
                          @bridge.value("#cutaway"),
                        ]),
                        "evaluate",
                        [@bridge.get(@bridge.get(bindings, "probes"), "probe7")],
                      ),
                    )
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("spaces")),
                      ),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_call(v_page, "locator", [
                            @bridge.value("[data-entity]"),
                          ]),
                          "first",
                          [],
                        ),
                        "evaluate",
                        [@bridge.get(@bridge.get(bindings, "probes"), "probe7")],
                      ),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_call(v_page, "locator", [
                            @bridge.value("canvas"),
                          ]),
                          "first",
                          [],
                        ),
                        "press",
                        [@bridge.value("ArrowRight")],
                      ),
                    )
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_name, @bridge.value("datacenter")),
                      ),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_call(v_page, "locator", [
                            @bridge.value("#levels [data-view]"),
                          ]),
                          "last",
                          [],
                        ),
                        "evaluate",
                        [@bridge.get(@bridge.get(bindings, "probes"), "probe7")],
                      ),
                    )
                    |> ignore
                  }
                  @bridge.resolve(@bridge.checked_invoke(v_advance, []))
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [
                      @bridge.resolve(
                        @bridge.checked_call(v_page, "evaluate", [
                          @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                        ]),
                      ),
                      @bridge.value(0),
                    ],
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "deepEqual",
                    [v_errors, @bridge.list([])],
                  )
                  |> ignore
                  @bridge.missing
                })
              }),
            ]),
          )
          |> ignore
        }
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
