///|
/// scripts/miniapp-conversation-search.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_search : Ref[@bridge.V] = Ref(@bridge.missing)
  v_request.val = @bridge.value((
    v_state : @bridge.V,
    v_route : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_user_id : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("user-a")
    })
    let v_body : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.object([]))
    let v_method : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value("GET")
    })
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      v_route,
      @bridge.value("http://localhost"),
    ])
    @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
      @bridge.value("userId"),
      v_user_id,
    ])
    |> ignore
    return @bridge.invoke(@bridge.get(bindings, "routeRequest"), [
      v_state,
      v_method,
      v_url,
      v_body,
      @bridge.object([]),
    ])
  })
  v_prepare.val = @bridge.value(() => {
    let v_state : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "initialState"),
      [],
    )
    for
      item_697 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("private-lab"),
            @bridge.value("Budget [draft].* 月 ready"),
            @bridge.value("private-msg"),
            @bridge.value("user-a"),
          ]),
          @bridge.list([
            @bridge.value("team-studio"),
            @bridge.value("Budget shared discussion"),
            @bridge.value("team-msg"),
            @bridge.value("user-a"),
          ]),
          @bridge.list([
            @bridge.value("other-private-lab"),
            @bridge.value("Budget secret discussion"),
            @bridge.value("other-msg"),
            @bridge.value("user-b"),
          ]),
        ]),
      ) {
      let group_708 : @bridge.V = item_697
      let v_building_id : @bridge.V = @bridge.get(group_708, "0")
      let v_text : @bridge.V = @bridge.get(group_708, "1")
      let v_id : @bridge.V = @bridge.get(group_708, "2")
      let v_user : @bridge.V = @bridge.get(group_708, "3")
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/buildings/query"),
        v_user,
        @bridge.object([
          ("buildingId", v_building_id),
          ("messageId", v_id),
          ("body", v_text),
        ]),
        @bridge.value("POST"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.get(v_state, "messages"), "forEach", [
      @bridge.value((v_message : @bridge.V, v_index : @bridge.V) => {
        @bridge.put(
          v_message,
          "createdAtMs",
          @bridge.add(@bridge.value(1000), v_index),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    return v_state
  })
  v_search.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("query=Budget")
    })
    let v_user : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("user-a")
    })
    return @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value(
        "/miniapp/conversations/search?" + @bridge.text(v_options) + "",
      ),
      v_user,
    ])
  })
  let v_hash : @bridge.V = @bridge.value((v_text : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [v_text],
      ),
      "digest",
      [@bridge.value("hex")],
    )
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "discover, search scoped records, inspect exact message and linked recorded run",
    ),
    @bridge.value(() => {
      let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_discovery : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("/miniapp/town/snapshot"),
          ]),
          "body",
        ),
        "conversationSearch",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_discovery, "path"),
        @bridge.value("/miniapp/conversations/search"),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.get(
        @bridge.invoke(v_search.val, [v_state]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "totalMatches"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "results"), "map", [
          @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "messageId")),
        ]),
        @bridge.list([@bridge.value("team-msg"), @bridge.value("private-msg")]),
      ])
      |> ignore
      v_row.val = @bridge.get(
        @bridge.get(v_result, "results"),
        @bridge.text(@bridge.value(1)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "buildingId"),
        @bridge.value("private-lab"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_row.val, "runs"),
            @bridge.text(@bridge.value(0)),
          ),
          "status",
        ),
        @bridge.value("waiting_review"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_row.val, "runs"),
            @bridge.text(@bridge.value(0)),
          ),
          "threadId",
        ),
        @bridge.get(v_row.val, "threadId"),
      ])
      |> ignore
      let v_snapshot : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_row.val, "inspectPath"),
        ]),
        "body",
      )
      let v_message : @bridge.V = @bridge.call(
        @bridge.get(v_snapshot, "messages"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_row.val, "messageId"),
              ),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "textDigest"),
        @bridge.invoke(v_hash, [@bridge.get(v_message, "body")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "excerpt"),
        @bridge.get(v_message, "body"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "matchStart"),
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
      "literal punctuation, Unicode, case option, exact building and actor filters",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.add(
                @bridge.value("query="),
                @bridge.invoke(@bridge.global("encodeURIComponent"), [
                  @bridge.value("[draft].* 月"),
                ]),
              ),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.value("query=budget"),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.value("query=budget&case=insensitive"),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.value(
                "query=Budget&buildingId=private-lab&actorId=user-a",
              ),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.value("query=Budget&actorId=user-b"),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_search.val, [
            v_state,
            @bridge.value("query=Budget&buildingId=other-private-lab"),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_search.val, [
                v_state,
                @bridge.value("query=Budget"),
                @bridge.value("user-b"),
              ]),
              "body",
            ),
            "results",
          ),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "messageId")),
          ],
        ),
        @bridge.list([@bridge.value("other-msg"), @bridge.value("team-msg")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "archive hides conversations and restore makes same message discoverable",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/buildings/archive"),
        @bridge.value("user-a"),
        @bridge.object([("buildingId", @bridge.value("private-lab"))]),
        @bridge.value("POST"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_search.val, [v_state]), "body"),
          "totalMatches",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_search.val, [
            v_state,
            @bridge.value("query=Budget&buildingId=private-lab"),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/buildings/restore"),
        @bridge.value("user-a"),
        @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          (
            "expectedVersion",
            @bridge.get(
              @bridge.call(@bridge.get(v_state, "buildings"), "find", [
                @bridge.value((v_b : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_b, "id"),
                      @bridge.value("private-lab"),
                    ),
                  )
                }),
              ]),
              "version",
            ),
          ),
        ]),
        @bridge.value("POST"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_search.val, [v_state]), "body"),
          "totalMatches",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "digest-bound pagination detects changed messages and preserves total coverage",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_first : @bridge.V = @bridge.get(
        @bridge.invoke(v_search.val, [
          v_state,
          @bridge.value("query=Budget&limit=1"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_first, "totalMatches"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.get(v_first, "nextPath"),
      ])
      |> ignore
      let v_second : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_first, "nextPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_second, "results"),
            @bridge.text(@bridge.value(0)),
          ),
          "messageId",
        ),
        @bridge.value("private-msg"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_second, "nextPath"),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_second, "sourceDigest"),
        @bridge.get(v_first, "sourceDigest"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_search.val, [
            v_state,
            @bridge.value("query=Budget&offset=1"),
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "messages"), "find", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_row, "id"),
                @bridge.value("private-msg"),
              ),
            )
          }),
        ]),
        "body",
        @bridge.add(
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "messages"), "find", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, "id"),
                    @bridge.value("private-msg"),
                  ),
                )
              }),
            ]),
            "body",
          ),
          @bridge.value(" edited"),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_first, "nextPath"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reopen persisted state returns identical search and saves readable evidence",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_root : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "mkdtempSync",
        [
          @bridge.call(@bridge.get(bindings, "path"), "join", [
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.global("process"), "env"),
                "MOONTOWN_SEARCH_EVIDENCE",
              ),
              () => @bridge.call(@bridge.get(bindings, "os"), "tmpdir", []),
            ),
            @bridge.value("moontown-search-"),
          ]),
        ],
      )
      let v_file : @bridge.V = @bridge.call(
        @bridge.get(bindings, "path"),
        "join",
        [v_root, @bridge.value("state.json")],
      )
      @bridge.invoke(@bridge.get(bindings, "saveState"), [v_file, v_state])
      |> ignore
      let v_before : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "readFileSync",
        [v_file],
      )
      let v_result : @bridge.V = @bridge.get(
        @bridge.invoke(v_search.val, [
          @bridge.invoke(@bridge.get(bindings, "loadState"), [v_file]),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("search.json"),
        ]),
        @bridge.call(@bridge.global("JSON"), "stringify", [
          v_result,
          @bridge.null_value,
          @bridge.value(2),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_result,
        @bridge.get(@bridge.invoke(v_search.val, [v_state]), "body"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [v_file]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.global("console"), "log", [
        @bridge.add(@bridge.value("Retained search evidence: "), v_root),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "long text returns bounded plain-text excerpt with exact UTF-16 offsets",
    ),
    @bridge.value(() => {
      let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_body : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(300)]),
          @bridge.value("<script>Budget</script>"),
        ),
        @bridge.call(@bridge.value("y"), "repeat", [@bridge.value(400)]),
      )
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "messages"), "find", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_row, "id"),
                @bridge.value("private-msg"),
              ),
            )
          }),
        ]),
        "body",
        v_body,
      )
      |> ignore
      v_row.val = @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_search.val, [
              v_state,
              @bridge.value("query=Budget&buildingId=private-lab"),
            ]),
            "body",
          ),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "matchStart"),
        @bridge.value(308),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "matchLength"),
        @bridge.value(6),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "excerptStart"),
        @bridge.value(228),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "excerpt"),
        @bridge.call(v_body, "slice", [@bridge.value(228), @bridge.value(474)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "excerptTruncated"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row.val, "textDigest"),
        @bridge.invoke(v_hash, [v_body]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("empty results and invalid queries are explicit"),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_empty : @bridge.V = @bridge.get(
        @bridge.invoke(v_search.val, [v_state, @bridge.value("query=absent")]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_empty, "totalMatches"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_empty, "results"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_empty, "nextPath"),
        @bridge.null_value,
      ])
      |> ignore
      for
        item_5884 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value("query=%20"),
            @bridge.value("query=x&limit=0"),
            @bridge.value("query=x&offset=-1"),
            @bridge.value("query=x&case=unknown"),
          ]),
        ) {
        let v_options : @bridge.V = item_5884
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_search.val, [v_state, v_options]),
            "status",
          ),
          @bridge.value(400),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "crossed source links refuse and source caps never silently truncate",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "runs"), "find", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_row, "buildingId"),
                @bridge.value("private-lab"),
              ),
            )
          }),
        ]),
        "buildingId",
        @bridge.value("other-private-lab"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_search.val, [v_state]), "status"),
        @bridge.value(409),
      ])
      |> ignore
      let v_big : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_big, "messages"),
          @bridge.text(@bridge.value(1)),
        ),
        "body",
        @bridge.call(@bridge.value("x"), "repeat", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(4)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ) *
            @bridge.number(@bridge.value(1024)),
          ),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_search.val, [v_big]), "status"),
        @bridge.value(413),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "actual service listener serializes search without persisting or listening on a socket",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_state : @bridge.V = @bridge.checked_invoke(v_prepare.val, [])
        let mut v_persists : @bridge.V = @bridge.value(0)
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            v_state,
            @bridge.value(() => {
              ({
                let prior = v_persists
                ({
                  v_persists = @bridge.add(v_persists, @bridge.value(1))
                  v_persists
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
              let v_req : @bridge.V = @bridge.call(
                @bridge.get(bindings, "Readable"),
                "from",
                [@bridge.list([])],
              )
              @bridge.call(@bridge.global("Object"), "assign", [
                v_req,
                @bridge.object([
                  ("method", @bridge.value("GET")),
                  (
                    "url",
                    @bridge.value("/miniapp/conversations/search?query=Budget"),
                  ),
                  ("headers", @bridge.object([])),
                ]),
              ])
              |> ignore
              @bridge.call(v_req, "on", [@bridge.value("error"), v_reject])
              |> ignore
              let v_res : @bridge.V = {
                let object_6879 = @bridge.object([])
                @bridge.put(object_6879, "headers", @bridge.object([]))
                |> ignore
                @bridge.put(
                  object_6879,
                  "setHeader",
                  @bridge.value((v_k : @bridge.V, v_v : @bridge.V) => {
                    @bridge.put(
                      @bridge.get(object_6879, "headers"),
                      @bridge.text(v_k),
                      v_v,
                    )
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                @bridge.put(
                  object_6879,
                  "writeHead",
                  @bridge.value((v_status : @bridge.V, v_headers : @bridge.V) => {
                    @bridge.put(object_6879, "status", v_status) |> ignore
                    @bridge.call(@bridge.global("Object"), "assign", [
                      @bridge.get(object_6879, "headers"),
                      v_headers,
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                @bridge.put(
                  object_6879,
                  "end",
                  @bridge.value((v_text : @bridge.V) => {
                    @bridge.invoke(v_resolve, [
                      @bridge.object([
                        ("status", @bridge.get(object_6879, "status")),
                        ("text", v_text),
                      ]),
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                object_6879
              }
              @bridge.call(v_server, "emit", [
                @bridge.value("request"),
                v_req,
                v_res,
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_response, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.get(v_response, "text"),
            ]),
            "totalMatches",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_persists,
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
