///|
/// scripts/miniapp-run-inbox.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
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
      item_890 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("run-private-old"),
            @bridge.value("private-lab"),
            @bridge.value("waiting_review"),
            @bridge.value(1000),
            @bridge.value("user-a"),
          ]),
          @bridge.list([
            @bridge.value("run-team-failed"),
            @bridge.value("team-studio"),
            @bridge.value("failed"),
            @bridge.value(2000),
            @bridge.value("user-b"),
          ]),
          @bridge.list([
            @bridge.value("run-private-done"),
            @bridge.value("private-lab"),
            @bridge.value("done"),
            @bridge.value(3000),
            @bridge.value("user-a"),
          ]),
          @bridge.list([
            @bridge.value("run-hidden"),
            @bridge.value("other-private-lab"),
            @bridge.value("waiting_review"),
            @bridge.value(0),
            @bridge.value("user-b"),
          ]),
        ]),
      ) {
      let group_901 : @bridge.V = item_890
      let v_id : @bridge.V = @bridge.get(group_901, "0")
      let v_building_id : @bridge.V = @bridge.get(group_901, "1")
      let v_status : @bridge.V = @bridge.get(group_901, "2")
      let v_updated_at_ms : @bridge.V = @bridge.get(group_901, "3")
      let v_user : @bridge.V = @bridge.get(group_901, "4")
      let v_created : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/buildings/query"),
        v_user,
        @bridge.object([
          ("buildingId", v_building_id),
          ("runId", v_id),
          ("messageId", @bridge.value("message-" + @bridge.text(v_id) + "")),
          (
            "body",
            @bridge.value("Question for " + @bridge.text(v_id) + " <tag> 月"),
          ),
          ("answerSummary", @bridge.value("Summary " + @bridge.text(v_id) + "")),
        ]),
        @bridge.value("POST"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_created, "status"),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "assign", [
        @bridge.get(@bridge.get(v_created, "body"), "run"),
        @bridge.object([
          ("status", v_status),
          ("updatedAtMs", v_updated_at_ms),
          ("createdAtMs", @bridge.value(0)),
        ]),
      ])
      |> ignore
    }
    return v_state
  })
  let v_hash : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [@bridge.call(@bridge.global("JSON"), "stringify", [v_value])],
      ),
      "digest",
      [@bridge.value("hex")],
    )
  })
  let v_inbox : @bridge.V = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_user : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("user-a")
    })
    @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value(
        "/miniapp/runs/inbox?asOfMs=10000&" + @bridge.text(v_options) + "",
      ),
      v_user,
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "town snapshot embeds actionable backlog, counts and exact run inspection links",
    ),
    @bridge.value(() => {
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
        "runInbox",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_discovery, "path"),
        @bridge.value("/miniapp/runs/inbox"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_discovery, "preview"), "totalMatches"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_discovery, "preview"), "results"),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.get(@bridge.get(v_item, "run"), "id")
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("run-private-old"),
          @bridge.value("run-team-failed"),
          @bridge.value("run-policy-hall-1"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.get(@bridge.get(v_discovery, "preview"), "filters"),
              "asOfMs",
            ),
            @bridge.value(10000),
            ">",
          ),
        ),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [v_state]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_result, "statusCounts"),
        @bridge.list([
          @bridge.object([
            ("status", @bridge.value("done")),
            ("count", @bridge.value(1)),
          ]),
          @bridge.object([
            ("status", @bridge.value("failed")),
            ("count", @bridge.value(1)),
          ]),
          @bridge.object([
            ("status", @bridge.value("waiting_review")),
            ("count", @bridge.value(2)),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_result, "groups"),
            @bridge.text(@bridge.value(0)),
          ),
          "oldestAgeMs",
        ),
        @bridge.value(9000),
      ])
      |> ignore
      let v_row : @bridge.V = @bridge.get(
        @bridge.get(v_result, "results"),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row, "runDigest"),
        @bridge.invoke(v_hash, [
          @bridge.object([
            ("building", @bridge.get(v_row, "building")),
            ("run", @bridge.get(v_row, "run")),
            ("thread", @bridge.get(v_row, "thread")),
          ]),
        ]),
      ])
      |> ignore
      let v_detail : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_row, "inspectPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(@bridge.get(v_detail, "source"), "run"), "id"),
        @bridge.get(@bridge.get(v_row, "run"), "id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_detail, "source"), "messages"),
          "length",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_detail, "source"), "auditEvents"),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_detail, "source"), "auditEvents"),
            @bridge.text(@bridge.value(0)),
          ),
          "objectId",
        ),
        @bridge.get(@bridge.get(v_row, "run"), "id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_detail, "sourceDigest"),
        @bridge.invoke(v_hash, [@bridge.get(v_detail, "source")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_detail, "contextMeaning"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not a run-specific transcript"),
          @bridge.value(""),
        ]),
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
      "status, owner, building and inclusive minimum recorded age combine",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_inbox, [
                v_state,
                @bridge.value("owner=mine&minAgeMs=9000"),
              ]),
              "body",
            ),
            "results",
          ),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.get(@bridge.get(v_item, "run"), "id")
            }),
          ],
        ),
        @bridge.list([@bridge.value("run-private-old")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [
              v_state,
              @bridge.value("status=all&buildingId=private-lab"),
            ]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_inbox, [v_state, @bridge.value("status=done")]),
              "body",
            ),
            "results",
          ),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.get(@bridge.get(v_item, "run"), "id")
            }),
          ],
        ),
        @bridge.list([@bridge.value("run-private-done")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [v_state, @bridge.value("minAgeMs=9001")]),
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
            @bridge.invoke(v_inbox, [v_state, @bridge.value("status=running")]),
            "body",
          ),
          "nextPath",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inbox, [
            v_state,
            @bridge.value("buildingId=other-private-lab"),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      let v_other : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [
              v_state,
              @bridge.value(""),
              @bridge.value("user-b"),
            ]),
            "body",
          ),
          "results",
        ),
        "map",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.get(@bridge.get(v_item, "run"), "id")
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_other, "includes", [@bridge.value("run-hidden")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_other, "includes", [@bridge.value("run-private-old")]),
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing, invalid and future update times remain distinct from numeric age",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.remove(
        @bridge.call(@bridge.get(v_state, "runs"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("run-private-old"),
              ),
            )
          }),
        ]),
        "updatedAtMs",
      )
      |> ignore
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "runs"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("run-team-failed"),
              ),
            )
          }),
        ]),
        "updatedAtMs",
        @bridge.value(12000),
      )
      |> ignore
      let v_result : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [v_state]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "results"), "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.list([
              @bridge.get(@bridge.get(v_item, "run"), "id"),
              @bridge.get(v_item, "timestampState"),
              @bridge.get(v_item, "ageMs"),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("run-policy-hall-1"),
            @bridge.value("known"),
            @bridge.value(7500),
          ]),
          @bridge.list([
            @bridge.value("run-private-old"),
            @bridge.value("unknown"),
            @bridge.null_value,
          ]),
          @bridge.list([
            @bridge.value("run-team-failed"),
            @bridge.value("after-as-of"),
            @bridge.null_value,
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_result, "groups"), "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "buildingId"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ]),
          "unknownTimestampCount",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_result, "groups"), "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "buildingId"),
                  @bridge.value("team-studio"),
                ),
              )
            }),
          ]),
          "afterAsOfCount",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [v_state, @bridge.value("minAgeMs=0")]),
            "body",
          ),
          "totalMatches",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state, "runs"),
          @bridge.text(@bridge.value(0)),
        ),
        "updatedAtMs",
        @bridge.value("2500"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [v_state, @bridge.value("minAgeMs=0")]),
            "body",
          ),
          "totalMatches",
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
      "stable age/id ordering and digest-bound pages cover the full backlog",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "runs"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("run-team-failed"),
              ),
            )
          }),
        ]),
        "updatedAtMs",
        @bridge.value(1000),
      )
      |> ignore
      let v_first : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [v_state, @bridge.value("limit=1")]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_first, "nextPath"), "includes", [
          @bridge.value("asOfMs=10000"),
        ]),
      ])
      |> ignore
      let v_second : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_first, "nextPath"),
        ]),
        "body",
      )
      let v_third : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_second, "nextPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.list([v_first, v_second, v_third]), "map", [
          @bridge.value((v_page : @bridge.V) => {
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_page, "results"),
                  @bridge.text(@bridge.value(0)),
                ),
                "run",
              ),
              "id",
            )
          }),
        ]),
        @bridge.list([
          @bridge.value("run-private-old"),
          @bridge.value("run-team-failed"),
          @bridge.value("run-policy-hall-1"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_third, "nextPath"),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(v_state, "runs"), "reverse", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [v_state, @bridge.value("limit=1")]),
            "body",
          ),
          "sourceDigest",
        ),
        @bridge.get(v_first, "sourceDigest"),
      ])
      |> ignore
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "runs"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("run-private-old"),
              ),
            )
          }),
        ]),
        "status",
        @bridge.value("done"),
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
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inbox, [v_state, @bridge.value("offset=1")]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("snapshot first-five preview continues to remaining records"),
    @bridge.value(() => {
      let v_preview : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_prototype : @bridge.V = @bridge.call(
        @bridge.get(v_state, "runs"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.value("run-private-old"),
              ),
            )
          }),
        ],
      )
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_5734 = true
        while true {
          if first_5734 {
            first_5734 = false
          } else {
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<")),
            ) {
            break
          }
          @bridge.call(@bridge.get(v_state, "runs"), "push", [
            {
              let object_5778 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_5778, v_prototype,
              ])
              |> ignore
              @bridge.put(
                object_5778,
                "id",
                @bridge.value("run-extra-" + @bridge.text(v_i) + ""),
              )
              |> ignore
              @bridge.put(object_5778, "updatedAtMs", v_i) |> ignore
              object_5778
            },
          ])
          |> ignore
        }
      }
      v_preview.val = @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("/miniapp/town/snapshot"),
            ]),
            "body",
          ),
          "runInbox",
        ),
        "preview",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_preview.val, "totalMatches"),
        @bridge.value(8),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_preview.val, "results"), "length"),
        @bridge.value(5),
      ])
      |> ignore
      let v_rest : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_preview.val, "nextPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_rest, "results"), "length"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_rest, "sourceDigest"),
        @bridge.get(v_preview.val, "sourceDigest"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_preview.val, "results"),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_rest, "results"),
                  ]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(@bridge.get(v_item, "run"), "id")
                }),
              ],
            ),
          ]),
          "size",
        ),
        @bridge.value(8),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "archive hides the run and restore returns the same retained record",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_selected : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      let v_first : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [v_state, @bridge.value("limit=1")]),
        "body",
      )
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
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "totalMatches",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_selected, "inspectPath"),
          ]),
          "status",
        ),
        @bridge.value(404),
      ])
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
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/buildings/restore"),
        @bridge.value("user-a"),
        @bridge.object([
          ("buildingId", @bridge.get(v_building, "id")),
          ("expectedVersion", @bridge.get(v_building, "version")),
        ]),
        @bridge.value("POST"),
      ])
      |> ignore
      let v_reopened : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_item, "run"), "id"),
                @bridge.get(@bridge.get(v_selected, "run"), "id"),
              ),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_reopened, "run"),
        @bridge.get(v_selected, "run"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_selected, "inspectPath"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_reopened, "inspectPath"),
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reviewed run exits backlog and stale inspection requests cannot relabel it",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_row : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("/miniapp/reviews/accept"),
        @bridge.value("user-a"),
        @bridge.object([("runId", @bridge.get(@bridge.get(v_row, "run"), "id"))]),
        @bridge.value("POST"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "totalMatches",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_row, "inspectPath"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      let v_done : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_inbox, [v_state, @bridge.value("status=done")]),
            "body",
          ),
          "results",
        ),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_item, "run"), "id"),
                @bridge.get(@bridge.get(v_row, "run"), "id"),
              ),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_done, "run"), "status"),
        @bridge.value("done"),
      ])
      |> ignore
      let v_detail : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_done, "inspectPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.get(@bridge.get(v_detail, "source"), "auditEvents"),
          "some",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "action"),
                  @bridge.value("review.accepted"),
                ),
              )
            }),
          ],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_detail, "qualification"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("records only"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "conversation context is current, source-bound and explicitly missing when unretained",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_selected : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      let v_first : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_selected, "inspectPath"),
        ]),
        "body",
      )
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "messages"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "threadId"),
                @bridge.get(@bridge.get(v_selected, "thread"), "id"),
              ),
            )
          }),
        ]),
        "body",
        @bridge.add(
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "messages"), "find", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "threadId"),
                    @bridge.get(@bridge.get(v_selected, "thread"), "id"),
                  ),
                )
              }),
            ]),
            "body",
          ),
          @bridge.value(" new context"),
        ),
      )
      |> ignore
      let v_second : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_selected, "inspectPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_first, "runDigest"),
        @bridge.get(v_second, "runDigest"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.get(v_first, "sourceDigest"),
        @bridge.get(v_second, "sourceDigest"),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "threads",
        @bridge.call(@bridge.get(v_state, "threads"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(@bridge.get(v_selected, "thread"), "id"),
              ),
            )
          }),
        ]),
      )
      |> ignore
      let v_row : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_item, "run"), "id"),
                @bridge.get(@bridge.get(v_selected, "run"), "id"),
              ),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row, "thread"),
        @bridge.null_value,
      ])
      |> ignore
      let v_missing : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.get(v_row, "inspectPath"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_missing, "gaps"),
        @bridge.list([@bridge.value("thread-not-retained")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_missing, "source"), "messages"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved state reopens identically and read-only inspection leaves file bytes intact",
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
                "MOONTOWN_INBOX_EVIDENCE",
              ),
              () => @bridge.call(@bridge.get(bindings, "os"), "tmpdir", []),
            ),
            @bridge.value("moontown-inbox-"),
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
      let v_reopened : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "loadState"),
        [v_file],
      )
      let v_result : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [v_reopened]),
        "body",
      )
      let v_detail : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_reopened,
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "results"),
              @bridge.text(@bridge.value(0)),
            ),
            "inspectPath",
          ),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("inbox.json"),
        ]),
        @bridge.add(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            v_result,
            @bridge.null_value,
            @bridge.value(2),
          ]),
          @bridge.value("\n"),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("run-context.json"),
        ]),
        @bridge.add(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            v_detail,
            @bridge.null_value,
            @bridge.value(2),
          ]),
          @bridge.value("\n"),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_result,
        @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [v_file]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.global("console"), "log", [
        @bridge.add(@bridge.value("Retained inbox evidence: "), v_root),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "malformed options, crossed links and bounded evidence report explicit failures",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inbox, [v_state, @bridge.value("status=bogus")]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inbox, [v_state, @bridge.value("limit=0")]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inbox, [v_state, @bridge.value("minAgeMs=-1")]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "runInbox"), [
            v_state,
            @bridge.value("user-a"),
            @bridge.construct(@bridge.global("URLSearchParams"), [
              @bridge.value("asOfMs=1.5"),
            ]),
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      let v_row : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inbox, [v_state]), "body"),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.add(
              @bridge.value("/miniapp/runs/inspect?runId="),
              @bridge.get(@bridge.get(v_row, "run"), "id"),
            ),
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "threads"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(@bridge.get(v_row, "thread"), "id"),
              ),
            )
          }),
        ]),
        "buildingId",
        @bridge.value("other-private-lab"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_inbox, [v_state]), "status"),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.get(v_row, "inspectPath"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      let v_large : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_large, "runs"),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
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
        @bridge.get(@bridge.invoke(v_inbox, [v_large]), "status"),
        @bridge.value(413),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "generated next and inspect links omit session and unrecognized query data",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_page : @bridge.V = @bridge.get(
        @bridge.invoke(v_inbox, [
          v_state,
          @bridge.value("limit=1&secret=not-for-links"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_page, "nextPath"), "includes", [
              @bridge.value("secret"),
            ]),
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_page, "nextPath"), "includes", [
              @bridge.value("userId"),
            ]),
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_page, "results"),
                  @bridge.text(@bridge.value(0)),
                ),
                "inspectPath",
              ),
              "includes",
              [@bridge.value("userId")],
            ),
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "real service listener serializes inbox and inspection without persistence or sockets",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_server : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_get : Ref[@bridge.V] = Ref(@bridge.missing)
        v_get.val = @bridge.value((v_route : @bridge.V) => {
          @bridge.promise(() => {
            return @bridge.checked_construct(@bridge.global("Promise"), [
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
                    ("url", v_route),
                    ("headers", @bridge.object([])),
                  ]),
                ])
                |> ignore
                @bridge.call(v_req, "on", [@bridge.value("error"), v_reject])
                |> ignore
                let v_res : @bridge.V = {
                  let object_11224 = @bridge.object([])
                  @bridge.put(object_11224, "headers", @bridge.object([]))
                  |> ignore
                  @bridge.put(
                    object_11224,
                    "setHeader",
                    @bridge.value((v_k : @bridge.V, v_v : @bridge.V) => {
                      @bridge.put(
                        @bridge.get(object_11224, "headers"),
                        @bridge.text(v_k),
                        v_v,
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    object_11224,
                    "writeHead",
                    @bridge.value((v_status : @bridge.V, v_headers : @bridge.V) => {
                      @bridge.put(object_11224, "status", v_status) |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        @bridge.get(object_11224, "headers"),
                        v_headers,
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    object_11224,
                    "end",
                    @bridge.value((v_text : @bridge.V) => {
                      @bridge.invoke(v_resolve, [
                        @bridge.object([
                          ("status", @bridge.get(object_11224, "status")),
                          ("headers", @bridge.get(object_11224, "headers")),
                          (
                            "body",
                            @bridge.call(@bridge.global("JSON"), "parse", [
                              v_text,
                            ]),
                          ),
                        ]),
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                  )
                  |> ignore
                  object_11224
                }
                @bridge.call(v_server.val, "emit", [
                  @bridge.value("request"),
                  v_req,
                  v_res,
                ])
                |> ignore
                @bridge.missing
              }),
            ])
          })
        })
        let v_state : @bridge.V = @bridge.checked_invoke(v_prepare.val, [])
        let mut v_persists : @bridge.V = @bridge.value(0)
        v_server.val = @bridge.checked_invoke(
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
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_get.val, [
            @bridge.value("/miniapp/runs/inbox?asOfMs=10000"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_page, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_page, "headers"),
            @bridge.text(@bridge.value("cache-control")),
          ),
          @bridge.value("no-store"),
        ])
        |> ignore
        let v_inspected : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_get.val, [
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_page, "body"), "results"),
                @bridge.text(@bridge.value(0)),
              ),
              "inspectPath",
            ),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_inspected, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_inspected, "body"), "source"),
              "messages",
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        let v_denied : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_get.val, [
            @bridge.value("/miniapp/runs/inbox?sessionId=expired"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_denied, "status"),
          @bridge.value(401),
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
