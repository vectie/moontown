///|
// Local fetch stub around the real update -> command -> mode bridge, not a
// reconstruction of its payload. No server is contacted.
fn capture_material_watch_command(
  start : ((String) -> Unit) -> () -> Unit,
  local_material : Bool,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_start : @bridge.V, v_local_material : @bridge.V) => {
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
          v_ok : @bridge.V,
          v_message : @bridge.V,
        ) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_ok))) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [v_message]),
            )
          }
          @bridge.missing
        })
        let mut v_timer : @bridge.V = @bridge.missing
        let mut v_close : @bridge.V = @bridge.value(() => @bridge.missing)
        {
          let outcome = @bridge.attempt_async(() => {
            let mut v_body_text : @bridge.V = @bridge.value("")
            let mut v_count : @bridge.V = @bridge.value(0)
            @bridge.checked_invoke(v_install, [
              @bridge.value("fetch"),
              @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                @bridge.promise(() => {
                  let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
                  ({
                    let prior = v_count
                    ({
                      v_count = @bridge.add(v_count, @bridge.value(1))
                      v_count
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  @bridge.checked_invoke(v_check, [
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          v_url,
                          @bridge.value("./api/operator-requests"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_options, "method"),
                            @bridge.value("POST"),
                          ),
                        )
                      },
                    ),
                    @bridge.value("existing operator endpoint required"),
                  ])
                  |> ignore
                  @bridge.checked_invoke(v_check, [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_options, "headers"),
                          @bridge.text(@bridge.value("Content-Type")),
                        ),
                        @bridge.value("application/json"),
                      ),
                    ),
                    @bridge.value("content type missing"),
                  ])
                  |> ignore
                  ({
                    v_body_text = @bridge.get(v_options, "body")
                    v_body_text
                  })
                  |> ignore
                  v_body.val = @bridge.checked_call(
                    @bridge.global("JSON"),
                    "parse",
                    [v_body_text],
                  )
                  @bridge.checked_invoke(v_check, [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_body.val, "title"),
                        @bridge.value("Customer assumption"),
                      ),
                    ),
                    @bridge.value("form title lost"),
                  ])
                  |> ignore
                  @bridge.checked_invoke(v_check, [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_body.val, "prompt"),
                        @bridge.value(
                          "Keep the customer launch assumption current",
                        ),
                      ),
                    ),
                    @bridge.value("form intent lost"),
                  ])
                  |> ignore
                  @bridge.checked_invoke(v_check, [
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_body.val, "target_book_id"),
                            @bridge.value("research-material"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_body.val, "cadence_ticks"),
                              @bridge.value("10"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_body.val, "quality_threshold"),
                            @bridge.value("85"),
                          ),
                        )
                      },
                    ),
                    @bridge.value("form fields lost"),
                  ])
                  |> ignore
                  if @bridge.truth(v_local_material) {
                    @bridge.checked_invoke(v_check, [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_body.val, "watch_mode"),
                          @bridge.value("local-material"),
                        ),
                      ),
                      @bridge.value("local opt-in lost"),
                    ])
                    |> ignore
                    @bridge.checked_invoke(v_check, [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_body.val, "material_sources"),
                          @bridge.value(
                            "sources/customer.txt\nsources/market.txt",
                          ),
                        ),
                      ),
                      @bridge.value("explicit source paths lost"),
                    ])
                    |> ignore
                    @bridge.checked_invoke(v_check, [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_body.val, "material_acceptance"),
                          @bridge.value(
                            "Show exact changed source and retain review pending",
                          ),
                        ),
                      ),
                      @bridge.value("acceptance lost"),
                    ])
                    |> ignore
                    @bridge.checked_invoke(v_check, [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_body.val, "material_next_action"),
                          @bridge.value(
                            "Founder: review whether the launch date should change",
                          ),
                        ),
                      ),
                      @bridge.value("next action lost"),
                    ])
                    |> ignore
                  } else {
                    @bridge.checked_invoke(v_check, [
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(@bridge.global("Reflect"), "has", [
                                  v_body.val,
                                  @bridge.value("watch_mode"),
                                ]),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(
                                    @bridge.global("Reflect"),
                                    "has",
                                    [
                                      v_body.val,
                                      @bridge.value("material_sources"),
                                    ],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(@bridge.global("Reflect"), "has", [
                                  v_body.val,
                                  @bridge.value("material_acceptance"),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(@bridge.global("Reflect"), "has", [
                                v_body.val,
                                @bridge.value("material_next_action"),
                              ]),
                            ),
                          )
                        },
                      ),
                      @bridge.value(
                        "legacy request gained local material fields",
                      ),
                    ])
                    |> ignore
                  }
                  return @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "text",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [
                              @bridge.object([
                                ("ok", @bridge.value(true)),
                                (
                                  "request_id",
                                  @bridge.value("request-material"),
                                ),
                                (
                                  "standing_goal_id",
                                  @bridge.value("goal-material"),
                                ),
                              ]),
                            ],
                          )
                        })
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
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value(() => @bridge.missing),
                ])
              }),
            ])
            |> ignore
            let v_response : @bridge.V = @bridge.checked_construct(
              @bridge.global("Promise"),
              [
                @bridge.value((v_resolve : @bridge.V) => {
                  ({
                    v_close = @bridge.invoke(v_start, [v_resolve])
                    v_close
                  })
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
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
                              "command did not dispatch its received result",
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
            let v_result : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.resolve(
                  @bridge.checked_call(@bridge.global("Promise"), "race", [
                    @bridge.list([v_response, v_timeout]),
                  ]),
                ),
              ],
            )
            @bridge.checked_invoke(v_check, [
              @bridge.and_then(@bridge.get(v_result, "ok"), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_result, "request_id"),
                    @bridge.value("request-material"),
                  ),
                )
              }),
              @bridge.value("command result lost"),
            ])
            |> ignore
            @bridge.checked_invoke(v_check, [
              @bridge.value(@bridge.equal(v_count, @bridge.value(1))),
              @bridge.value("repeat submit issued duplicate POST"),
            ])
            |> ignore
            return Some(v_body_text)
          })
          @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
          |> ignore
          @bridge.checked_invoke(v_close, []) |> ignore
          for item_2563 in @bridge.entries(v_originals) {
            let group_2574 : @bridge.V = item_2563
            let v_name : @bridge.V = @bridge.get(group_2574, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_2574, "1")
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
    [@bridge.value(start), @bridge.value(local_material)],
  ).cast()
}

///|
fn run_material_watch_test_command(
  model : Model,
  done : (String) -> Unit,
) -> () -> Unit {
  let dispatch : Dispatch[Msg] = Emit(msg => {
    match msg {
      OperatorRequestSubmitted(_id, raw) => done(raw)
      _ => ()
    }
    @rabbita.none
  })
  let (scheduler, close) = fixture_command_host()
  let (command, pending) = submit_operator_request_update(dispatch, model)
  let (repeated, _) = submit_operator_request_update(dispatch, pending)
  fixture_run_command(scheduler, command)
  fixture_run_command(scheduler, repeated)
  close
}

///|
async test "material watch actual filled form command emits integration fixture body" {
  town_test_async(async fn() {
    let captured : String = serial_watch_bridge_fixture(() => {
        capture_material_watch_command(
          done => {
            run_material_watch_test_command(material_watch_form_fixture(), done)
          },
          true,
        )
      })
      .wait()
      .cast()
    println("MATERIAL_WATCH_FORM_BODY:" + captured)
  })
}

///|
async test "material watch toggled back to cadence command retains legacy FFI body" {
  town_test_async(async fn() {
    let model = update_operator_request_form(
      material_watch_form_fixture(),
      OperatorRequestWatchMode(CadenceWatch),
    )
    let captured : String = serial_watch_bridge_fixture(() => {
        capture_material_watch_command(
          done => run_material_watch_test_command(model, done),
          false,
        )
      })
      .wait()
      .cast()
    assert_false(captured.contains("material_sources"))
  })
}
