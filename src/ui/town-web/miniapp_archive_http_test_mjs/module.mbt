///|
/// scripts/miniapp-archive-http.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "loopback HTTP archive, inspect, restore and service restart preserve the exact record",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_state_path : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_transcript : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_servers : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_call : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_session : Ref[@bridge.V] = Ref(@bridge.missing)
        v_start.val = @bridge.value(() => {
          @bridge.promise(() => {
            let v_server : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "createServer"),
              [
                @bridge.checked_invoke(@bridge.get(bindings, "loadState"), [
                  v_state_path.val,
                ]),
                @bridge.value((v_state : @bridge.V) => {
                  @bridge.invoke(@bridge.get(bindings, "saveState"), [
                    v_state_path.val,
                    v_state,
                  ])
                }),
              ],
            )
            @bridge.checked_call(v_servers.val, "push", [v_server]) |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                  @bridge.call(v_server, "once", [
                    @bridge.value("error"),
                    v_reject,
                  ])
                  |> ignore
                  @bridge.call(v_server, "listen", [
                    @bridge.value(0),
                    @bridge.value("127.0.0.1"),
                    v_resolve,
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            return @bridge.object([
              ("server", v_server),
              (
                "base",
                @bridge.value(
                  "http://127.0.0.1:" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.checked_call(v_server, "address", []),
                      "port",
                    ),
                  ) +
                  "",
                ),
              ),
            ])
          })
        })
        v_call.val = @bridge.value((
          v_base : @bridge.V,
          v_method : @bridge.V,
          v_route : @bridge.V,
          arg_3 : @bridge.V,
          arg_4 : @bridge.V,
        ) => {
          @bridge.promise(() => {
            let v_body : @bridge.V = @bridge.defaulted(arg_3, () => {
              @bridge.object([])
            })
            let v_session_id : @bridge.V = @bridge.defaulted(arg_4, () => {
              @bridge.value("")
            })
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.add(v_base, v_route),
                {
                  let object_1394 = @bridge.object([])
                  @bridge.put(object_1394, "method", v_method) |> ignore
                  @bridge.put(
                    object_1394,
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                      ("x-miniapp-session", v_session_id),
                    ]),
                  )
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_1394,
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_method, @bridge.value("POST")),
                        ),
                      ) {
                      @bridge.object([
                        (
                          "body",
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [v_body],
                          ),
                        ),
                      ])
                    } else {
                      @bridge.object([])
                    },
                  ])
                  |> ignore
                  object_1394
                },
              ]),
            )
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            let v_evidence : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_route,
                    @bridge.value("/miniapp/auth/dev-login"),
                  ),
                ),
              ) {
              @bridge.object([("user", @bridge.get(v_result, "user"))])
            } else {
              v_result
            }
            @bridge.checked_call(
              @bridge.get(bindings, "fs"),
              "appendFileSync",
              [
                v_transcript.val,
                @bridge.add(
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("method", v_method),
                      ("route", v_route),
                      ("status", @bridge.get(v_response, "status")),
                      ("body", v_evidence),
                    ]),
                  ]),
                  @bridge.value("\n"),
                ),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_response, "status"),
              @bridge.value(200),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_result,
              ]),
            ])
            |> ignore
            return v_result
          })
        })
        let v_evidence_root : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "MOONTOWN_ARCHIVE_TEST_EVIDENCE",
          ),
          () => @bridge.checked_call(@bridge.get(bindings, "os"), "tmpdir", []),
        )
        @bridge.checked_call(@bridge.get(bindings, "fs"), "mkdirSync", [
          v_evidence_root,
          @bridge.object([("recursive", @bridge.value(true))]),
        ])
        |> ignore
        let v_directory : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "fs"),
          "mkdtempSync",
          [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_evidence_root,
              @bridge.value("moontown-archive-http-"),
            ]),
          ],
        )
        v_state_path.val = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_directory, @bridge.value("state.json")],
        )
        v_transcript.val = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_directory, @bridge.value("responses.jsonl")],
        )
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "retained-http-evidence=" + @bridge.text(v_directory) + "",
          ),
        ])
        |> ignore
        v_servers.val = @bridge.list([])
        @bridge.checked_call(v_t, "after", [
          @bridge.value(() => {
            @bridge.promise(() => {
              for item_787 in @bridge.entries(v_servers.val) {
                let v_server : @bridge.V = item_787
                if @bridge.truth(@bridge.get(v_server, "listening")) {
                  @bridge.resolve(
                    @bridge.checked_construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        @bridge.call(v_server, "close", [v_resolve])
                      }),
                    ]),
                  )
                  |> ignore
                }
              }
              @bridge.missing
            })
          }),
        ])
        |> ignore
        let v_first : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_start.val, []),
        )
        v_session.val = @bridge.get(
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_call.val, [
                @bridge.get(v_first, "base"),
                @bridge.value("POST"),
                @bridge.value("/miniapp/auth/dev-login"),
                @bridge.object([("userId", @bridge.value("user-a"))]),
              ]),
            ),
            "session",
          ),
          "id",
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_call.val, [
            @bridge.get(v_first, "base"),
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/query"),
            @bridge.object([
              ("buildingId", @bridge.value("private-lab")),
              ("body", @bridge.value("Recover this exact question")),
            ]),
            v_session.val,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_call.val, [
            @bridge.get(v_first, "base"),
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/archive"),
            @bridge.object([("buildingId", @bridge.value("private-lab"))]),
            v_session.val,
          ]),
        )
        |> ignore
        let v_selected : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_call.val, [
                @bridge.get(v_first, "base"),
                @bridge.value("GET"),
                @bridge.value("/miniapp/buildings/archived"),
                @bridge.object([]),
                v_session.val,
              ]),
            ),
            "results",
          ),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_selected, "retained"), "messages"),
          @bridge.value(1),
        ])
        |> ignore
        let v_restored : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_call.val, [
            @bridge.get(v_first, "base"),
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/restore"),
            @bridge.object([
              (
                "buildingId",
                @bridge.get(@bridge.get(v_selected, "building"), "id"),
              ),
              (
                "expectedVersion",
                @bridge.get(@bridge.get(v_selected, "building"), "version"),
              ),
            ]),
            v_session.val,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_restored, "building"), "visibility"),
          @bridge.value("private_draft"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.call(@bridge.get(v_first, "server"), "close", [v_resolve])
            }),
          ]),
        )
        |> ignore
        let v_second : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_start.val, []),
        )
        let v_new_session : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_call.val, [
                @bridge.get(v_second, "base"),
                @bridge.value("POST"),
                @bridge.value("/miniapp/auth/dev-login"),
                @bridge.object([("userId", @bridge.value("user-a"))]),
              ]),
            ),
            "session",
          ),
          "id",
        )
        let v_snapshot : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_call.val, [
            @bridge.get(v_second, "base"),
            @bridge.value("GET"),
            @bridge.value("/miniapp/town/snapshot"),
            @bridge.object([]),
            v_new_session,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(v_snapshot, "buildings"), "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ]),
          @bridge.get(v_restored, "building"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_snapshot, "messages"), "some", [
            @bridge.value((v_message : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_message, "body"),
                  @bridge.value("Recover this exact question"),
                ),
              )
            }),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_snapshot, "auditEvents"),
              "filter",
              [
                @bridge.value((v_event : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "action"),
                      @bridge.value("building.restored"),
                    ),
                  )
                }),
              ],
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_call.val, [
                  @bridge.get(v_second, "base"),
                  @bridge.value("GET"),
                  @bridge.value("/miniapp/buildings/archived"),
                  @bridge.object([]),
                  v_new_session,
                ]),
              ),
              "results",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
