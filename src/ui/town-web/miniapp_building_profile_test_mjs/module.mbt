///|
/// scripts/miniapp-building-profile.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_preview_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_proposal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_retained : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_service_request : Ref[@bridge.V] = Ref(@bridge.missing)
  v_request.val = @bridge.value((
    v_state : @bridge.V,
    v_method : @bridge.V,
    v_route : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_body : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.object([]))
    let v_user_id : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value("user-a")
    })
    let v_headers : @bridge.V = @bridge.defaulted(arg_5, () => {
      @bridge.object([])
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
      v_state, v_method, v_url, v_body, v_headers,
    ])
  })
  v_proposal.val = @bridge.value((
    v_state : @bridge.V,
    v_changes : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_building_id : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("private-lab")
    })
    let v_user_id : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("user-a")
    })
    let v_expected_version : @bridge.V = @bridge.get(
      @bridge.call(@bridge.get(v_state, "buildings"), "find", [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_b, "id"), v_building_id))
        }),
      ]),
      "version",
    )
    let v_body : @bridge.V = @bridge.object([
      ("buildingId", v_building_id),
      ("expectedVersion", v_expected_version),
      ("changes", v_changes),
    ])
    let v_preview : @bridge.V = @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value("POST"),
      v_preview_path.val,
      v_body,
      v_user_id,
    ])
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_preview, "status"),
      @bridge.value(200),
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.get(v_preview, "body"),
      ]),
    ])
    |> ignore
    return @bridge.object([
      (
        "body",
        {
          let object_1030 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_1030, v_body])
          |> ignore
          @bridge.put(
            object_1030,
            "previewDigest",
            @bridge.get(@bridge.get(v_preview, "body"), "previewDigest"),
          )
          |> ignore
          object_1030
        },
      ),
      ("preview", @bridge.get(v_preview, "body")),
    ])
  })
  v_retained.val = @bridge.value((v_state : @bridge.V) => {
    return @bridge.call(@bridge.global("Object"), "fromEntries", [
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
            @bridge.list([
              v_key,
              @bridge.invoke(@bridge.global("structuredClone"), [
                @bridge.get(v_state, @bridge.text(v_key)),
              ]),
            ])
          }),
        ],
      ),
    ])
  })
  v_service_request.val = @bridge.value((
    v_server : @bridge.V,
    v_method : @bridge.V,
    v_url : @bridge.V,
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
            ("url", v_url),
            ("headers", v_headers),
          ]),
        ])
        |> ignore
        @bridge.call(v_req, "on", [@bridge.value("error"), v_reject]) |> ignore
        let v_res : @bridge.V = {
          let object_1556 = @bridge.object([])
          @bridge.put(object_1556, "headers", @bridge.object([])) |> ignore
          @bridge.put(
            object_1556,
            "setHeader",
            @bridge.value((v_k : @bridge.V, v_v : @bridge.V) => {
              @bridge.put(
                @bridge.get(object_1556, "headers"),
                @bridge.text(v_k),
                v_v,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_1556,
            "writeHead",
            @bridge.value((v_status : @bridge.V, v_headers : @bridge.V) => {
              @bridge.put(object_1556, "status", v_status) |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                @bridge.get(object_1556, "headers"),
                v_headers,
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_1556,
            "end",
            @bridge.value((v_text : @bridge.V) => {
              @bridge.invoke(v_resolve, [
                @bridge.object([
                  ("status", @bridge.get(object_1556, "status")),
                  ("headers", @bridge.get(object_1556, "headers")),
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
          object_1556
        }
        @bridge.call(v_server, "emit", [@bridge.value("request"), v_req, v_res])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  v_preview_path.val = @bridge.value("/miniapp/buildings/profile/preview")
  let v_apply_path : @bridge.V = @bridge.value(
    "/miniapp/buildings/profile/apply",
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "snapshot exposes exact profile actions only for editable current buildings",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_view : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.value("/miniapp/town/snapshot"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_view, "profileEdits"), "map", [
          @bridge.value((v_a : @bridge.V) => @bridge.get(v_a, "buildingId")),
        ]),
        @bridge.list([
          @bridge.value("private-lab"),
          @bridge.value("team-studio"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(v_view, "profileEdits"),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          ("expectedVersion", @bridge.value(1)),
          (
            "fields",
            @bridge.list([
              @bridge.value("title"),
              @bridge.value("summary"),
              @bridge.value("tags"),
            ]),
          ),
          ("previewPath", v_preview_path.val),
          ("applyPath", v_apply_path),
        ]),
      ])
      |> ignore
      let v_other : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.value("/miniapp/town/snapshot"),
          @bridge.object([]),
          @bridge.value("user-b"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_other, "profileEdits"), "map", [
          @bridge.value((v_a : @bridge.V) => @bridge.get(v_a, "buildingId")),
        ]),
        @bridge.list([
          @bridge.value("team-studio"),
          @bridge.value("other-private-lab"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "review before/after then apply to the same building with retained conversation and audit",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/query"),
        @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          ("body", @bridge.value("Keep my evidence")),
        ]),
      ])
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_history : @bridge.V = @bridge.invoke(v_retained.val, [v_state])
      let v_changes : @bridge.V = @bridge.object([
        ("title", @bridge.value("Research 月 Lab")),
        ("summary", @bridge.value("New focus\nwith old evidence")),
        (
          "tags",
          @bridge.list([@bridge.value("research"), @bridge.value("月")]),
        ),
      ])
      let v_prepared : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state, v_changes,
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(@bridge.get(v_prepared, "preview"), "before"),
          "tags",
        ),
        @bridge.list([
          @bridge.value("agent"),
          @bridge.value("private"),
          @bridge.value("draft"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_prepared, "preview"), "after"),
        v_changes,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_prepared, "preview"), "changedFields"),
        @bridge.list([
          @bridge.value("title"),
          @bridge.value("summary"),
          @bridge.value("tags"),
        ]),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        v_apply_path,
        @bridge.get(v_prepared, "body"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "status"),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "body"), "changed"),
        @bridge.value(true),
      ])
      |> ignore
      let v_current : @bridge.V = @bridge.get(
        @bridge.get(v_result, "body"),
        "building",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "id"),
        @bridge.value("private-lab"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "version"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "primaryBookId"),
        @bridge.value("book-private-lab"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "ownerId"),
        @bridge.value("user-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "visibility"),
        @bridge.value("private_draft"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_current, "capabilities"),
        @bridge.get(
          @bridge.get(
            @bridge.get(v_before, "buildings"),
            @bridge.text(@bridge.value(1)),
          ),
          "capabilities",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_retained.val, [v_state]),
        v_history,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_state, "auditEvents"), "length"),
        @bridge.add(
          @bridge.get(@bridge.get(v_before, "auditEvents"), "length"),
          @bridge.value(1),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_state, "auditEvents"), "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "id",
        ),
        @bridge.get(@bridge.get(v_result, "body"), "auditEventId"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(v_state, "auditEvents"), "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "action",
        ),
        @bridge.value("building.profile.updated"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(v_request.val, [
                  v_state,
                  @bridge.value("GET"),
                  @bridge.value("/miniapp/town/snapshot"),
                ]),
                "body",
              ),
              "profileEdits",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "expectedVersion",
        ),
        @bridge.value(2),
      ])
      |> ignore
      let v_packet : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.value(
            "/miniapp/buildings/review-packet?buildingId=private-lab",
          ),
        ]),
        "body",
      )
      let v_exported : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "parse",
        [
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("GET"),
              @bridge.get(@bridge.get(v_packet, "downloads"), "json"),
            ]),
            "body",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_exported, "source"), "building"),
          "title",
        ),
        @bridge.get(v_changes, "title"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_exported, "source"), "messages"),
            @bridge.text(@bridge.value(0)),
          ),
          "body",
        ),
        @bridge.value("Keep my evidence"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(
            @bridge.get(@bridge.get(v_exported, "source"), "auditEvents"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          ),
          "action",
        ),
        @bridge.value("building.profile.updated"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "published building edits are rediscoverable by new title and tags with unchanged visibility",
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
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([
          ("title", @bridge.value("Climate Observatory")),
          ("tags", @bridge.list([@bridge.value("atmosphere")])),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_edit, "body"),
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      for
        item_4896 in @bridge.entries(
          @bridge.list([@bridge.value("climate"), @bridge.value("atmosphere")]),
        ) {
        let v_query : @bridge.V = item_4896
        let v_found : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("GET"),
              @bridge.value(
                "/miniapp/buildings/search?query=" + @bridge.text(v_query) + "",
              ),
              @bridge.object([]),
              @bridge.value("user-b"),
            ]),
            "body",
          ),
          "results",
        )
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(v_found, "map", [
            @bridge.value((v_b : @bridge.V) => @bridge.get(v_b, "id")),
          ]),
          @bridge.list([@bridge.value("private-lab")]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_found, @bridge.text(@bridge.value(0))),
            "visibility",
          ),
          @bridge.value("published"),
        ])
        |> ignore
      }
      let v_old : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.value("/miniapp/buildings/search?query=private"),
          ]),
          "body",
        ),
        "results",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_old, "some", [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_b, "id"),
                @bridge.value("private-lab"),
              ),
            )
          }),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "archived profile can be corrected and found without restoring or publishing",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/archive"),
        @bridge.object([("buildingId", @bridge.value("private-lab"))]),
      ])
      |> ignore
      let v_archived : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("GET"),
              @bridge.value("/miniapp/buildings/archived"),
            ]),
            "body",
          ),
          "results",
        ),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_archived, "profileEdit"), "expectedVersion"),
        @bridge.value(2),
      ])
      |> ignore
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([
          ("title", @bridge.value("Retained 2026 study")),
          ("tags", @bridge.list([@bridge.value("completed-study")])),
        ]),
      ])
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        v_apply_path,
        @bridge.get(v_edit, "body"),
      ])
      |> ignore
      let v_found : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.value("/miniapp/buildings/archived?query=completed-study"),
          ]),
          "body",
        ),
        "results",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_found, "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_found, @bridge.text(@bridge.value(0))),
            "building",
          ),
          "visibility",
        ),
        @bridge.value("archived"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_found, @bridge.text(@bridge.value(0))),
            "building",
          ),
          "version",
        ),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_request.val, [
                v_state,
                @bridge.value("GET"),
                @bridge.value("/miniapp/town/snapshot"),
              ]),
              "body",
            ),
            "buildings",
          ),
          "some",
          [
            @bridge.value((v_b : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_b, "id"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "newer metadata or changed proposed text requires fresh review and repeated apply adds no audit",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Reviewed title"))]),
      ])
      let v_original : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_wrong : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        v_apply_path,
        {
          let object_6503 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_6503,
            @bridge.get(v_edit, "body"),
          ])
          |> ignore
          @bridge.put(
            object_6503,
            "changes",
            @bridge.object([("title", @bridge.value("Different title"))]),
          )
          |> ignore
          object_6503
        },
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_wrong, "status"),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_wrong, "body"), "reason"),
        @bridge.value("profile-preview-changed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_original,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_edit, "body"),
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      let v_changed : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("POST"),
              v_apply_path,
              @bridge.get(v_edit, "body"),
            ]),
            "body",
          ),
          "reason",
        ),
        @bridge.value("building-version-changed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_changed,
      ])
      |> ignore
      let v_pending : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("summary", @bridge.value("Later review"))]),
      ])
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/archive"),
        @bridge.object([("buildingId", @bridge.value("private-lab"))]),
      ])
      |> ignore
      let v_archived : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_pending, "body"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_archived,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fixture sessions and organization ownership govern profile editing and actor binding",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_initial : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      for
        item_7439 in @bridge.entries(
          @bridge.list([
            @bridge.value("other-private-lab"),
            @bridge.value("policy-hall"),
            @bridge.value("missing"),
          ]),
        ) {
        let v_id : @bridge.V = item_7439
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("POST"),
              v_preview_path.val,
              @bridge.object([
                ("buildingId", v_id),
                ("expectedVersion", @bridge.value(1)),
                ("changes", @bridge.object([("title", @bridge.value("No"))])),
              ]),
            ]),
            "status",
          ),
          @bridge.value(404),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_state, v_initial,
      ])
      |> ignore
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Shared new name"))]),
        @bridge.value("team-studio"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_edit, "body"),
            @bridge.value("user-b"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      let v_other_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Shared new name"))]),
        @bridge.value("team-studio"),
        @bridge.value("user-b"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_other_edit, "body"),
            @bridge.value("user-b"),
          ]),
          "status",
        ),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_state, "sessions"), "set", [
        @bridge.value("valid-b"),
        @bridge.object([
          ("userId", @bridge.value("user-b")),
          (
            "expiresAtMs",
            @bridge.add(
              @bridge.call(@bridge.global("Date"), "now", []),
              @bridge.value(60000),
            ),
          ),
        ]),
      ])
      |> ignore
      let v_user_a_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Owner only"))]),
      ])
      let v_denied : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        v_apply_path,
        {
          let object_8223 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_8223,
            @bridge.get(v_user_a_edit, "body"),
          ])
          |> ignore
          @bridge.put(object_8223, "userId", @bridge.value("user-a")) |> ignore
          object_8223
        },
        @bridge.value("user-a"),
        @bridge.object([("x-miniapp-session", @bridge.value("valid-b"))]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_denied, "status"),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            @bridge.get(v_user_a_edit, "body"),
            @bridge.value("user-a"),
            @bridge.object([("x-miniapp-session", @bridge.value("expired"))]),
          ]),
          "status",
        ),
        @bridge.value(401),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid fields and malformed values are rejected before any profile mutation",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      for
        item_8637 in @bridge.entries(
          @bridge.list([
            @bridge.object([("ownerId", @bridge.value("user-b"))]),
            @bridge.object([("title", @bridge.value(" "))]),
            @bridge.object([("summary", @bridge.null_value)]),
            @bridge.object([
              (
                "tags",
                @bridge.list([@bridge.value("same"), @bridge.value("same")]),
              ),
            ]),
            @bridge.object([("tags", @bridge.list([@bridge.value(2)]))]),
            @bridge.object([]),
          ]),
        ) {
        let v_changes : @bridge.V = item_8637
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("POST"),
              v_preview_path.val,
              @bridge.object([
                ("buildingId", @bridge.value("private-lab")),
                ("expectedVersion", @bridge.value(1)),
                ("changes", v_changes),
              ]),
            ]),
            "status",
          ),
          @bridge.value(400),
        ])
        |> ignore
      }
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Valid preview"))]),
      ])
      let group_8967 : @bridge.V = @bridge.get(v_edit, "body")
      let _v_preview_digest : @bridge.V = @bridge.get(
        group_8967, "previewDigest",
      )
      let v_unbound : @bridge.V = @bridge.omit(group_8967, ["previewDigest"])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("POST"),
            v_apply_path,
            v_unbound,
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
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "no-op review preserves version and does not call persistence or append an event",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_state : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "initialState"),
          [],
        )
        let v_before : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [v_state],
        )
        let mut v_saves : @bridge.V = @bridge.value(0)
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            v_state,
            @bridge.value(() => {
              let prior = v_saves
              ({
                v_saves = @bridge.add(v_saves, @bridge.value(1))
                v_saves
              })
              |> ignore
              prior
            }),
          ],
        )
        let v_body : @bridge.V = @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          ("expectedVersion", @bridge.value(1)),
          (
            "changes",
            @bridge.object([("title", @bridge.value("Private Agent Lab"))]),
          ),
        ])
        let v_preview : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            v_preview_path.val,
            v_body,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_preview, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_preview, "body"), "changedFields"),
          @bridge.list([]),
        ])
        |> ignore
        let v_applied : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            v_apply_path,
            {
              let object_9696 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_9696, v_body,
              ])
              |> ignore
              @bridge.put(
                object_9696,
                "previewDigest",
                @bridge.get(@bridge.get(v_preview, "body"), "previewDigest"),
              )
              |> ignore
              object_9696
            },
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_applied, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_applied, "body"), "changed"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_applied, "body"), "auditEventId"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_saves,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_state, v_before,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "actual request listener persists an applied edit and reopens same identity/history after restart",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_root : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "MOONTOWN_PROFILE_EVIDENCE",
          ),
          () => @bridge.checked_call(@bridge.get(bindings, "os"), "tmpdir", []),
        )
        @bridge.checked_call(@bridge.get(bindings, "fs"), "mkdirSync", [
          v_root,
          @bridge.object([("recursive", @bridge.value(true))]),
        ])
        |> ignore
        let v_directory : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "fs"),
          "mkdtempSync",
          [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_root,
              @bridge.value("moontown-profile-"),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "retained-profile-evidence=" + @bridge.text(v_directory) + "",
          ),
        ])
        |> ignore
        let v_state_path : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_directory, @bridge.value("state.json")],
        )
        let v_state : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "initialState"),
          [],
        )
        @bridge.checked_invoke(v_request.val, [
          v_state,
          @bridge.value("POST"),
          @bridge.value("/miniapp/buildings/query"),
          @bridge.object([
            ("buildingId", @bridge.value("private-lab")),
            ("body", @bridge.value("Exact retained question")),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "saveState"), [
          v_state_path, v_state,
        ])
        |> ignore
        let v_saved_before : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "fs"),
          "readFileSync",
          [v_state_path],
        )
        let mut v_saves : @bridge.V = @bridge.value(0)
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            v_state,
            @bridge.value((v_next : @bridge.V) => {
              ({
                let prior = v_saves
                ({
                  v_saves = @bridge.add(v_saves, @bridge.value(1))
                  v_saves
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.invoke(@bridge.get(bindings, "saveState"), [
                v_state_path, v_next,
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        let v_snapshot : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("GET"),
            @bridge.value("/miniapp/town/snapshot"),
          ]),
        )
        let v_action : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_snapshot, "body"), "profileEdits"),
          "find",
          [
            @bridge.value((v_a : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_a, "buildingId"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        )
        v_body.val = @bridge.object([
          ("buildingId", @bridge.get(v_action, "buildingId")),
          ("expectedVersion", @bridge.get(v_action, "expectedVersion")),
          (
            "changes",
            @bridge.object([
              ("title", @bridge.value("Reviewed 月 archive")),
              ("summary", @bridge.value("")),
              ("tags", @bridge.list([])),
            ]),
          ),
        ])
        let v_preview : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.get(v_action, "previewPath"),
            v_body.val,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_preview, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_preview, "headers"),
            @bridge.text(@bridge.value("cache-control")),
          ),
          @bridge.value("no-store"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_saves,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
            v_state_path,
          ]),
          v_saved_before,
        ])
        |> ignore
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_server,
            @bridge.value("POST"),
            @bridge.get(v_action, "applyPath"),
            {
              let object_11377 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_11377,
                v_body.val,
              ])
              |> ignore
              @bridge.put(
                object_11377,
                "previewDigest",
                @bridge.get(@bridge.get(v_preview, "body"), "previewDigest"),
              )
              |> ignore
              object_11377
            },
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_saves,
          @bridge.value(1),
        ])
        |> ignore
        let v_reloaded : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "loadState"),
          [v_state_path],
        )
        let v_reopened : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            @bridge.checked_invoke(@bridge.get(bindings, "createServer"), [
              v_reloaded,
            ]),
            @bridge.value("GET"),
            @bridge.value("/miniapp/town/snapshot"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_reopened, "body"), "buildings"),
            "find",
            [
              @bridge.value((v_b : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_b, "id"),
                    @bridge.get(v_action, "buildingId"),
                  ),
                )
              }),
            ],
          ),
          @bridge.get(@bridge.get(v_result, "body"), "building"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_reopened, "body"), "messages"),
            "some",
            [
              @bridge.value((v_m : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_m, "body"),
                    @bridge.value("Exact retained question"),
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
              @bridge.get(@bridge.get(v_reopened, "body"), "auditEvents"),
              "filter",
              [
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "action"),
                      @bridge.value("building.profile.updated"),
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
        @bridge.checked_call(@bridge.get(bindings, "fs"), "writeFileSync", [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_directory,
            @bridge.value("responses.json"),
          ]),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("preview", v_preview),
              ("result", v_result),
              ("reopened", v_reopened),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "current source changes cannot reuse an earlier preview even without a version bump",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_edit : @bridge.V = @bridge.invoke(v_proposal.val, [
        v_state,
        @bridge.object([("title", @bridge.value("Reviewed"))]),
      ])
      @bridge.put(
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
        "summary",
        @bridge.value("Changed by another editor"),
      )
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("POST"),
              v_apply_path,
              @bridge.get(v_edit, "body"),
            ]),
            "body",
          ),
          "reason",
        ),
        @bridge.value("profile-preview-changed"),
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
  @bridge.object([])
}
