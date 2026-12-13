///|
/// scripts/miniapp-archive-recovery.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_archive : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_archived : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_related : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_service_request : Ref[@bridge.V] = Ref(@bridge.missing)
  v_request.val = @bridge.value((
    v_state : @bridge.V,
    v_method : @bridge.V,
    v_pathname : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_body : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.object([]))
    let v_user_id : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value("user-a")
    })
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      v_pathname,
      @bridge.value("http://localhost"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_url, "searchParams"), "has", [
              @bridge.value("userId"),
            ]),
          ),
        ),
      ) {
      @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
        @bridge.value("userId"),
        v_user_id,
      ])
      |> ignore
    }
    return @bridge.invoke(@bridge.get(bindings, "routeRequest"), [
      v_state,
      v_method,
      v_url,
      v_body,
      @bridge.object([]),
    ])
  })
  v_archive.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("private-lab")
    })
    let v_user_id : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("user-a")
    })
    let v_response : @bridge.V = @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value("POST"),
      @bridge.value("/miniapp/buildings/archive"),
      @bridge.object([("buildingId", v_id)]),
      v_user_id,
    ])
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_response, "status"),
      @bridge.value(200),
    ])
    |> ignore
    return @bridge.get(
      @bridge.get(@bridge.get(v_response, "body"), "building"),
      "version",
    )
  })
  v_restore.val = @bridge.value((
    v_state : @bridge.V,
    v_id : @bridge.V,
    v_expected_version : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_user_id : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("user-a")
    })
    let v_extra : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.object([]))
    return @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value("POST"),
      @bridge.value("/miniapp/buildings/restore"),
      {
        let object_952 = @bridge.object([])
        @bridge.put(object_952, "buildingId", v_id) |> ignore
        @bridge.put(object_952, "expectedVersion", v_expected_version) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [object_952, v_extra])
        |> ignore
        object_952
      },
      v_user_id,
    ])
  })
  v_archived.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_user_id : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("user-a")
    })
    let v_query : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    return @bridge.get(
      @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.value(
            "/miniapp/buildings/archived?query=" +
            @bridge.text(
              @bridge.invoke(@bridge.global("encodeURIComponent"), [v_query]),
            ) +
            "",
          ),
          @bridge.object([]),
          v_user_id,
        ]),
        "body",
      ),
      "results",
    )
  })
  v_snapshot.val = @bridge.value((v_state : @bridge.V, arg_1 : @bridge.V) => {
    let v_user_id : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("user-a")
    })
    return @bridge.get(
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.value("/miniapp/town/snapshot"),
        @bridge.object([]),
        v_user_id,
      ]),
      "body",
    )
  })
  v_related.val = @bridge.value((v_state : @bridge.V) => {
    return @bridge.invoke(@bridge.global("structuredClone"), [
      @bridge.call(@bridge.global("Object"), "fromEntries", [
        @bridge.call(
          @bridge.list([
            @bridge.value("placements"),
            @bridge.value("agents"),
            @bridge.value("threads"),
            @bridge.value("messages"),
            @bridge.value("runs"),
          ]),
          "map",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.list([v_key, @bridge.get(v_state, @bridge.text(v_key))])
            }),
          ],
        ),
      ]),
    ])
  })
  // loopback transport is a separate smoke, not implied by these portable tests.
  v_service_request.val = @bridge.value((
    v_server : @bridge.V,
    v_method : @bridge.V,
    v_pathname : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_body : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.object([]))
    let v_headers : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.object([])
    })
    return @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
        let v_req : @bridge.V = @bridge.call(
          @bridge.get(bindings, "Readable"),
          "from",
          [
            @bridge.list([
              @bridge.call(@bridge.global("Buffer"), "from", [
                @bridge.call(@bridge.global("JSON"), "stringify", [v_body]),
              ]),
            ]),
          ],
        )
        @bridge.call(@bridge.global("Object"), "assign", [
          v_req,
          @bridge.object([
            ("method", v_method),
            ("url", v_pathname),
            ("headers", v_headers),
          ]),
        ])
        |> ignore
        @bridge.call(v_req, "on", [@bridge.value("error"), v_reject]) |> ignore
        let v_res : @bridge.V = {
          let object_2011 = @bridge.object([])
          @bridge.put(object_2011, "headers", @bridge.object([])) |> ignore
          @bridge.put(
            object_2011,
            "setHeader",
            @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(object_2011, "headers"),
                @bridge.text(v_name),
                v_value,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_2011,
            "writeHead",
            @bridge.value((v_status : @bridge.V, v_values : @bridge.V) => {
              @bridge.put(object_2011, "status", v_status) |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                @bridge.get(object_2011, "headers"),
                v_values,
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_2011,
            "end",
            @bridge.value((v_text : @bridge.V) => {
              @bridge.invoke(v_resolve, [
                @bridge.object([
                  ("status", @bridge.get(object_2011, "status")),
                  ("headers", @bridge.get(object_2011, "headers")),
                  (
                    "body",
                    @bridge.call(@bridge.global("JSON"), "parse", [v_text]),
                  ),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          object_2011
        }
        @bridge.call(v_server, "emit", [@bridge.value("request"), v_req, v_res])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "archive list starts empty, is searchable and does not change state",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_archived.val, [v_state]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.invoke(v_archive.val, [v_state]) |> ignore
      @bridge.invoke(v_archive.val, [v_state, @bridge.value("team-studio")])
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_archived.val, [v_state]), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(v_archived.val, [
            v_state,
            @bridge.value("user-a"),
            @bridge.value(" PRIVATE "),
          ]),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.get(@bridge.get(v_entry, "building"), "id")
            }),
          ],
        ),
        @bridge.list([@bridge.value("private-lab")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_archived.val, [
            v_state,
            @bridge.value("user-a"),
            @bridge.value("unmatched"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_before,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "recover an archived building with retained placements, agents, conversation and run",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/agents"),
        @bridge.object([
          ("id", @bridge.value("private-agent")),
          ("buildingId", @bridge.value("private-lab")),
          ("displayName", @bridge.value("Lab guide")),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/query"),
        @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          ("threadId", @bridge.value("private-thread")),
          ("runId", @bridge.value("private-run")),
          ("messageId", @bridge.value("private-message")),
          ("body", @bridge.value("Keep this question")),
        ]),
      ])
      |> ignore
      let v_preserved : @bridge.V = @bridge.invoke(v_related.val, [v_state])
      let v_version : @bridge.V = @bridge.invoke(v_archive.val, [v_state])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(@bridge.invoke(v_snapshot.val, [v_state]), "buildings"),
          "some",
          [
            @bridge.value((v_building : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_building, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(false),
      ])
      |> ignore
      let v_selected : @bridge.V = @bridge.get(
        @bridge.invoke(v_archived.val, [v_state]),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_selected, "building"), "version"),
        v_version,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_selected, "restoreVisibility"),
        @bridge.value("private_draft"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_selected, "retained"),
        @bridge.object([
          ("placements", @bridge.value(1)),
          ("agents", @bridge.value(1)),
          ("threads", @bridge.value(1)),
          ("messages", @bridge.value(1)),
          ("runs", @bridge.value(1)),
        ]),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.invoke(v_restore.val, [
        v_state,
        @bridge.get(@bridge.get(v_selected, "building"), "id"),
        v_version,
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "status"),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_result, "body"), "building"),
          "visibility",
        ),
        @bridge.value("private_draft"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_result, "body"), "building"),
          "primaryBookId",
        ),
        @bridge.value("book-private-lab"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_result, "body"), "building"),
          "version",
        ),
        @bridge.add(v_version, @bridge.value(1)),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_related.val, [v_state]),
        v_preserved,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_archived.val, [v_state]), "length"),
        @bridge.value(0),
      ])
      |> ignore
      let v_reopened : @bridge.V = @bridge.invoke(v_snapshot.val, [v_state])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_reopened, "messages"), "find", [
            @bridge.value((v_message : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_message, "id"),
                  @bridge.value("private-message"),
                ),
              )
            }),
          ]),
          "body",
        ),
        @bridge.value("Keep this question"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_reopened, "runs"), "find", [
            @bridge.value((v_run : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_run, "id"),
                  @bridge.value("private-run"),
                ),
              )
            }),
          ]),
          "status",
        ),
        @bridge.value("waiting_review"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_state, "auditEvents"), "filter", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "action"),
                  @bridge.value("building.restored"),
                ),
              )
            }),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a formerly published personal building is recovered privately, never republished",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/publish"),
        @bridge.object([("buildingId", @bridge.value("private-lab"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(v_snapshot.val, [v_state, @bridge.value("user-b")]),
            "buildings",
          ),
          "some",
          [
            @bridge.value((v_building : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_building, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(true),
      ])
      |> ignore
      let v_version : @bridge.V = @bridge.invoke(v_archive.val, [v_state])
      let v_result : @bridge.V = @bridge.invoke(v_restore.val, [
        v_state,
        @bridge.value("private-lab"),
        v_version,
        @bridge.value("user-a"),
        @bridge.object([("visibility", @bridge.value("published"))]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_result, "body"), "building"),
          "visibility",
        ),
        @bridge.value("private_draft"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(v_snapshot.val, [v_state, @bridge.value("user-b")]),
            "buildings",
          ),
          "some",
          [
            @bridge.value((v_building : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_building, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_request.val, [
                v_state,
                @bridge.value("GET"),
                @bridge.value("/miniapp/buildings/search?query=private"),
              ]),
              "body",
            ),
            "results",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_state, "auditEvents"), "filter", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "action"),
                  @bridge.value("building.published"),
                ),
              )
            }),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fixture organization recovery retains team visibility and never uses a public state",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/publish"),
        @bridge.object([("buildingId", @bridge.value("team-studio"))]),
      ])
      |> ignore
      let v_version : @bridge.V = @bridge.invoke(v_archive.val, [
        v_state,
        @bridge.value("team-studio"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_archived.val, [v_state, @bridge.value("user-b")]),
            @bridge.text(@bridge.value(0)),
          ),
          "restoreVisibility",
        ),
        @bridge.value("shared_private"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_restore.val, [
                v_state,
                @bridge.value("team-studio"),
                v_version,
                @bridge.value("user-b"),
              ]),
              "body",
            ),
            "building",
          ),
          "visibility",
        ),
        @bridge.value("shared_private"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(v_snapshot.val, [v_state, @bridge.value("user-a")]),
            "buildings",
          ),
          "some",
          [
            @bridge.value((v_building : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_building, "id"),
                  @bridge.value("team-studio"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_request.val, [
                v_state,
                @bridge.value("GET"),
                @bridge.value("/miniapp/buildings/search?query=Team"),
              ]),
              "body",
            ),
            "results",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "session principal controls discovery and recovery despite a caller-selected user field",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_version : @bridge.V = @bridge.invoke(v_archive.val, [v_state])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_archived.val, [v_state, @bridge.value("user-b")]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_restore.val, [
            v_state,
            @bridge.value("private-lab"),
            v_version,
            @bridge.value("user-b"),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      let v_session_id : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("POST"),
              @bridge.value("/miniapp/auth/dev-login"),
              @bridge.object([("userId", @bridge.value("user-b"))]),
            ]),
            "body",
          ),
          "session",
        ),
        "id",
      )
      let v_before : @bridge.V = @bridge.invoke(v_related.val, [v_state])
      let v_list : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "routeRequest"),
        [
          v_state,
          @bridge.value("GET"),
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value(
              "http://localhost/miniapp/buildings/archived?userId=user-a",
            ),
          ]),
          @bridge.object([]),
          @bridge.object([("x-miniapp-session", v_session_id)]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_list, "body"), "userId"),
        @bridge.value("user-b"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_list, "body"), "results"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_restore.val, [
            v_state,
            @bridge.value("private-lab"),
            v_version,
            @bridge.value("user-a"),
            @bridge.object([("sessionId", v_session_id)]),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_related.val, [v_state]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_state, "buildings"), "find", [
            @bridge.value((v_building : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_building, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ]),
          "visibility",
        ),
        @bridge.value("archived"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "stale selections, missing inspected versions and repeat restores do not mutate state",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_version : @bridge.V = @bridge.invoke(v_archive.val, [v_state])
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_stale : @bridge.V = @bridge.invoke(v_restore.val, [
        v_state,
        @bridge.value("private-lab"),
        @bridge.value(
          @bridge.number(v_version) - @bridge.number(@bridge.value(1)),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_stale, "status"),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_stale, "body"), "reason"),
        @bridge.value("building-version-changed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_stale, "body"), "currentVersion"),
        v_version,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_restore.val, [
            v_state,
            @bridge.value("private-lab"),
            @bridge.missing,
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_restore.val, [
            v_state,
            @bridge.value("private-lab"),
            v_version,
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      let v_restored : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_restore.val, [
              v_state,
              @bridge.value("private-lab"),
              v_version,
            ]),
            "body",
          ),
          "reason",
        ),
        @bridge.value("building-not-archived"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_restored,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "legacy archived version-1 state needs no new metadata or schema migration",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_building : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("private-lab"),
              ),
            )
          }),
        ],
      )
      @bridge.put(v_building, "visibility", @bridge.value("archived")) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_archived.val, [v_state]),
              @bridge.text(@bridge.value(0)),
            ),
            "building",
          ),
          "version",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_restore.val, [
            v_state,
            @bridge.get(v_building, "id"),
            @bridge.value(1),
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_building, "visibility"),
        @bridge.value("private_draft"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "request adapter persists archive and restore, reloads history, and requires a new dev session",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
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
              @bridge.value("moontown-archive-test-"),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "retained-state-evidence=" + @bridge.text(v_directory) + "",
          ),
        ])
        |> ignore
        let v_state_path : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_directory, @bridge.value("state.json")],
        )
        let mut v_state : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "initialState"),
          [],
        )
        let mut v_writes : @bridge.V = @bridge.value(0)
        let mut v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            v_state,
            @bridge.value((v_next : @bridge.V) => {
              @bridge.invoke(@bridge.get(bindings, "saveState"), [
                v_state_path, v_next,
              ])
              |> ignore
              ({
                v_writes = @bridge.add(v_writes, @bridge.value(1))
                v_writes
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        let v_login : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.value("/miniapp/auth/dev-login"),
            @bridge.object([("userId", @bridge.value("user-a"))]),
          ]),
        )
        let v_headers : @bridge.V = @bridge.object([
          (
            "x-miniapp-session",
            @bridge.get(
              @bridge.get(@bridge.get(v_login, "body"), "session"),
              "id",
            ),
          ),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/query"),
            @bridge.object([
              ("buildingId", @bridge.value("private-lab")),
              ("body", @bridge.value("Recover after restart")),
            ]),
            v_headers,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/archive"),
            @bridge.object([("buildingId", @bridge.value("private-lab"))]),
            v_headers,
          ]),
        )
        |> ignore
        let v_old_bytes : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "fs"),
          "readFileSync",
          [v_state_path, @bridge.value("utf8")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes,
          @bridge.value(2),
        ])
        |> ignore
        let v_first_list : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("GET"),
            @bridge.value("/miniapp/buildings/archived"),
            @bridge.object([]),
            v_headers,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes,
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_first_list, "headers"),
            @bridge.text(@bridge.value("content-type")),
          ),
          @bridge.value("application/json; charset=utf-8"),
        ])
        |> ignore
        ({
          v_state = @bridge.checked_invoke(@bridge.get(bindings, "loadState"), [
            v_state_path,
          ])
          v_state
        })
        |> ignore
        ({
          v_server = @bridge.checked_invoke(
            @bridge.get(bindings, "createServer"),
            [
              v_state,
              @bridge.value((v_next : @bridge.V) => {
                @bridge.invoke(@bridge.get(bindings, "saveState"), [
                  v_state_path, v_next,
                ])
                |> ignore
                ({
                  v_writes = @bridge.add(v_writes, @bridge.value(1))
                  v_writes
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          v_server
        })
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_service_request.val, [
                v_server,
                @bridge.value("GET"),
                @bridge.value("/miniapp/buildings/archived"),
                @bridge.object([]),
                v_headers,
              ]),
            ),
            "status",
          ),
          @bridge.value(401),
        ])
        |> ignore
        let v_new_login : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.value("/miniapp/auth/dev-login"),
            @bridge.object([("userId", @bridge.value("user-a"))]),
          ]),
        )
        let v_new_headers : @bridge.V = @bridge.object([
          (
            "x-miniapp-session",
            @bridge.get(
              @bridge.get(@bridge.get(v_new_login, "body"), "session"),
              "id",
            ),
          ),
        ])
        let v_selected : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_service_request.val, [
                  v_server,
                  @bridge.value("GET"),
                  @bridge.value("/miniapp/buildings/archived"),
                  @bridge.object([]),
                  v_new_headers,
                ]),
              ),
              "body",
            ),
            "results",
          ),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_selected,
          @bridge.get(
            @bridge.get(@bridge.get(v_first_list, "body"), "results"),
            @bridge.text(@bridge.value(0)),
          ),
        ])
        |> ignore
        let v_stale : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.value("/miniapp/buildings/restore"),
            @bridge.object([
              (
                "buildingId",
                @bridge.get(@bridge.get(v_selected, "building"), "id"),
              ),
              (
                "expectedVersion",
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_selected, "building"), "version"),
                  ) -
                  @bridge.number(@bridge.value(1)),
                ),
              ),
            ]),
            v_new_headers,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_stale, "status"),
          @bridge.value(409),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
            v_state_path,
            @bridge.value("utf8"),
          ]),
          v_old_bytes,
        ])
        |> ignore
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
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
            v_new_headers,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes,
          @bridge.value(3),
        ])
        |> ignore
        let v_reloaded : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "loadState"),
          [v_state_path],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_archived.val, [v_reloaded]),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_invoke(v_snapshot.val, [v_reloaded]),
              "messages",
            ),
            "some",
            [
              @bridge.value((v_message : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_message, "body"),
                    @bridge.value("Recover after restart"),
                  ),
                )
              }),
            ],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_reloaded, "auditEvents"),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_related.val, [v_reloaded]),
          @bridge.checked_invoke(v_related.val, [v_state]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
