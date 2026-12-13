///|
// Exercise the actual product FFI with local promises; never contact a server.
fn request_bridge_deferred_regression(
  endpoint : String,
  submit : () -> @js.Promise[@js.Value],
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_endpoint : @bridge.V, v_submit : @bridge.V) => {
      @bridge.promise(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("fetch"),
          @bridge.value("__moontownRefreshRuntimeSnapshots"),
        ])
        let v_originals : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [
            @bridge.checked_call(v_names, "map", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.list([
                  v_name,
                  @bridge.call(
                    @bridge.global("Object"),
                    "getOwnPropertyDescriptor",
                    [@bridge.global("globalThis"), v_name],
                  ),
                ])
              }),
            ]),
          ],
        )
        let v_install : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
              ("value", v_value),
            ]),
          ])
        })
        let v_check : @bridge.V = @bridge.value((
          v_value : @bridge.V,
          v_message : @bridge.V,
        ) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [v_message]),
            )
          }
          @bridge.missing
        })
        let mut v_timer : @bridge.V = @bridge.missing
        {
          let outcome = @bridge.attempt_async(() => {
            let mut v_resolve_http : @bridge.V = @bridge.missing
            let mut v_requests : @bridge.V = @bridge.value(0)
            let mut v_refreshes : @bridge.V = @bridge.value(0)
            let v_accepted : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "stringify",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("request_id", @bridge.value("request-deferred")),
                  ("standing_goal_id", @bridge.value("goal-deferred")),
                ]),
              ],
            )
            @bridge.checked_invoke(v_install, [
              @bridge.value("fetch"),
              @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
                ({
                  v_requests = @bridge.add(v_requests, @bridge.value(1))
                  v_requests
                })
                |> ignore
                @bridge.invoke(v_check, [
                  @bridge.value(@bridge.equal(v_url, v_endpoint)),
                  @bridge.value("endpoint changed"),
                ])
                |> ignore
                @bridge.invoke(v_check, [
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_options, "method"),
                      @bridge.value("POST"),
                    ),
                  ),
                  @bridge.value("expected one POST"),
                ])
                |> ignore
                v_body.val = @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.get(v_options, "body"),
                ])
                @bridge.invoke(v_check, [
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_body.val, "title"),
                        @bridge.value("Original"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_body.val, "cadence_ticks"),
                          @bridge.value("60"),
                        ),
                      )
                    },
                  ),
                  @bridge.value("submitted draft changed"),
                ])
                |> ignore
                return @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    ({
                      v_resolve_http = v_resolve
                      v_resolve_http
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ])
            |> ignore
            @bridge.checked_invoke(v_install, [
              @bridge.value("__moontownRefreshRuntimeSnapshots"),
              @bridge.value(() => {
                ({
                  v_refreshes = @bridge.add(v_refreshes, @bridge.value(1))
                  v_refreshes
                })
                |> ignore
                return @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value(() => @bridge.missing),
                ])
              }),
            ])
            |> ignore
            let mut v_settled : @bridge.V = @bridge.value(false)
            let v_response : @bridge.V = @bridge.checked_invoke(v_submit, [])
            @bridge.checked_call(v_response, "then", [
              @bridge.value(() => {
                ({
                  v_settled = @bridge.value(true)
                  v_settled
                })
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
            )
            |> ignore
            @bridge.checked_invoke(v_check, [
              @bridge.value(!@bridge.truth(v_settled)),
              @bridge.value("save settled before HTTP response"),
            ])
            |> ignore
            @bridge.checked_invoke(v_check, [
              @bridge.value(@bridge.equal(v_requests, @bridge.value(1))),
              @bridge.value("unexpected duplicate POST"),
            ])
            |> ignore
            @bridge.checked_invoke(v_resolve_http, [
              @bridge.object([
                ("ok", @bridge.value(true)),
                (
                  "text",
                  @bridge.value(() => {
                    @bridge.promise(() => { return v_accepted })
                  }),
                ),
              ]),
            ])
            |> ignore
            let v_timeout : @bridge.V = @bridge.checked_construct(
              @bridge.global("Promise"),
              [
                @bridge.value((_v__ : @bridge.V, v_reject : @bridge.V) => {
                  ({
                    v_timer = @bridge.invoke(@bridge.global("setTimeout"), [
                      @bridge.value(() => {
                        @bridge.invoke(v_reject, [
                          @bridge.construct(@bridge.global("Error"), [
                            @bridge.value(
                              "received save response remained blocked on snapshot refresh",
                            ),
                          ]),
                        ])
                      }),
                      @bridge.value(1000),
                    ])
                    v_timer
                  })
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.checked_invoke(v_check, [
              @bridge.value(
                @bridge.equal(
                  @bridge.resolve(
                    @bridge.checked_call(@bridge.global("Promise"), "race", [
                      @bridge.list([v_response, v_timeout]),
                    ]),
                  ),
                  v_accepted,
                ),
              ),
              @bridge.value("accepted response lost"),
            ])
            |> ignore
            @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
            |> ignore
            @bridge.checked_invoke(v_check, [
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_refreshes, @bridge.value(1))),
                () => @bridge.value(@bridge.equal(v_requests, @bridge.value(1))),
              ),
              @bridge.value("refresh caused a duplicate save"),
            ])
            |> ignore
            @bridge.checked_invoke(v_install, [
              @bridge.value("fetch"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "text",
                      @bridge.value(() => {
                        @bridge.promise(() => { return v_accepted })
                      }),
                    ),
                  ])
                })
              }),
            ])
            |> ignore
            @bridge.checked_invoke(v_install, [
              @bridge.value("__moontownRefreshRuntimeSnapshots"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  return @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("refresh unavailable"),
                    ]),
                  )
                })
              }),
            ])
            |> ignore
            @bridge.checked_invoke(v_check, [
              @bridge.value(
                @bridge.equal(
                  @bridge.resolve(@bridge.checked_invoke(v_submit, [])),
                  v_accepted,
                ),
              ),
              @bridge.value("refresh rejection hid acceptance"),
            ])
            |> ignore
            @bridge.checked_invoke(v_install, [
              @bridge.value("fetch"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  return @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("response lost"),
                    ]),
                  )
                })
              }),
            ])
            |> ignore
            let v_uncertain : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [@bridge.resolve(@bridge.checked_invoke(v_submit, []))],
            )
            @bridge.checked_invoke(v_check, [
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_uncertain, "ok"),
                    @bridge.value(false),
                  ),
                ),
                () => {
                  @bridge.checked_call(
                    @bridge.get(v_uncertain, "error"),
                    "includes",
                    [@bridge.value("response lost")],
                  )
                },
              ),
              @bridge.value("transport uncertainty was hidden"),
            ])
            |> ignore
            return Some(@bridge.value("passed"))
          })
          @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
          |> ignore
          for item_2436 in @bridge.entries(v_originals) {
            let group_2447 : @bridge.V = item_2436
            let v_name : @bridge.V = @bridge.get(group_2447, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_2447, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_name,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
              |> ignore
            }
          }
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(endpoint), @bridge.value(submit)],
  ).cast()
}

///|
async test "watch bridge waits for HTTP but never waits for secondary snapshot refresh" {
  town_test_async(async fn() {
    let result : String = serial_watch_bridge_fixture(() => {
        request_bridge_deferred_regression("./api/operator-requests", () => {
          submit_operator_request_json("Original", "Prompt", "book", "60", "85")
        })
      })
      .wait()
      .cast()
    assert_eq(result, "passed")
  })
}

///|
async test "book request confirms its real response independently of snapshot refresh" {
  town_test_async(async fn() {
    let result : String = serial_watch_bridge_fixture(() => {
        request_bridge_deferred_regression("./api/book-template-requests", () => {
          submit_book_template_request_json(
            "Original", "book", "Purpose", "https://example.org", "60", "",
          )
        })
      })
      .wait()
      .cast()
    assert_eq(result, "passed")
  })
}
