///|
/// scripts/miniapp-review-packet.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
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
  v_inspect.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("private-lab")
    })
    let v_user : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("user-a")
    })
    return @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value("GET"),
      @bridge.value(
        "/miniapp/buildings/review-packet?buildingId=" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
        ) +
        "",
      ),
      @bridge.object([]),
      v_user,
    ])
  })
  v_prepare.val = @bridge.value(() => {
    let v_state : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "initialState"),
      [],
    )
    @bridge.invoke(v_request.val, [
      v_state,
      @bridge.value("POST"),
      @bridge.value("/miniapp/agents"),
      @bridge.object([
        ("id", @bridge.value("lab-guide")),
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
        ("agentId", @bridge.value("lab-guide")),
        ("runId", @bridge.value("lab-run")),
        (
          "body",
          @bridge.value(
            "What changed in the local plan?\nKeep the original context.",
          ),
        ),
      ]),
    ])
    |> ignore
    return v_state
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
          let object_1500 = @bridge.object([])
          @bridge.put(object_1500, "headers", @bridge.object([])) |> ignore
          @bridge.put(
            object_1500,
            "setHeader",
            @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(object_1500, "headers"),
                @bridge.text(v_name),
                v_value,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_1500,
            "writeHead",
            @bridge.value((v_status : @bridge.V, v_headers : @bridge.V) => {
              @bridge.put(object_1500, "status", v_status) |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                @bridge.get(object_1500, "headers"),
                v_headers,
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            object_1500,
            "end",
            @bridge.value((v_text : @bridge.V) => {
              @bridge.invoke(v_resolve, [
                @bridge.object([
                  ("status", @bridge.get(object_1500, "status")),
                  ("headers", @bridge.get(object_1500, "headers")),
                  ("text", v_text),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          object_1500
        }
        @bridge.call(v_server, "emit", [@bridge.value("request"), v_req, v_res])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  v_digest.val = @bridge.value((v_text : @bridge.V) => {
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
      "town snapshot exposes packet actions only for editable buildings",
    ),
    @bridge.value(() => {
      let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_snapshot : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.value("/miniapp/town/snapshot"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_snapshot, "reviewPackets"), "map", [
          @bridge.value((v_action : @bridge.V) => {
            @bridge.get(v_action, "buildingId")
          }),
        ]),
        @bridge.list([
          @bridge.value("private-lab"),
          @bridge.value("team-studio"),
        ]),
      ])
      |> ignore
      v_action.val = @bridge.get(
        @bridge.get(v_snapshot, "reviewPackets"),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_action.val, "formats"),
        @bridge.list([@bridge.value("json"), @bridge.value("markdown")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_request.val, [
                v_state,
                @bridge.value("GET"),
                @bridge.get(v_action.val, "previewPath"),
              ]),
              "body",
            ),
            "building",
          ),
          "id",
        ),
        @bridge.get(v_action.val, "buildingId"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inspect.val, [v_state, @bridge.value("policy-hall")]),
          "status",
        ),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_inspect.val, [
            v_state,
            @bridge.value("other-private-lab"),
          ]),
          "status",
        ),
        @bridge.value(404),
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
        @bridge.call(@bridge.get(v_other, "reviewPackets"), "map", [
          @bridge.value((v_action : @bridge.V) => {
            @bridge.get(v_action, "buildingId")
          }),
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
      "inspect, export JSON and reopen one complete source-linked building packet",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_preview, "counts"),
        @bridge.object([
          ("placements", @bridge.value(1)),
          ("agents", @bridge.value(1)),
          ("threads", @bridge.value(1)),
          ("messages", @bridge.value(1)),
          ("runs", @bridge.value(1)),
          ("auditEvents", @bridge.value(2)),
        ]),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "status"),
        @bridge.value(200),
      ])
      |> ignore
      let v_packet : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.get(v_result, "body"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_packet, "sourceDigest"),
        @bridge.invoke(v_digest.val, [
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.get(v_packet, "source"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_packet, "sourceDigest"),
        @bridge.get(v_preview, "sourceDigest"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_packet, "source"), "building"),
          "primaryBookId",
        ),
        @bridge.value("book-private-lab"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_packet, "source"), "messages"),
            @bridge.text(@bridge.value(0)),
          ),
          "body",
        ),
        @bridge.value(
          "What changed in the local plan?\nKeep the original context.",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_packet, "source"), "runs"),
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
            @bridge.get(@bridge.get(v_packet, "source"), "runs"),
            @bridge.text(@bridge.value(0)),
          ),
          "id",
        ),
        @bridge.value("lab-run"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_packet, "source"), "threads"),
            @bridge.text(@bridge.value(0)),
          ),
          "id",
        ),
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_packet, "source"), "runs"),
            @bridge.text(@bridge.value(0)),
          ),
          "threadId",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_packet, "source"), "auditEvents"),
          "map",
          [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.get(v_event, "action")
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("agent.created"),
          @bridge.value("chat.sent"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_result, "headers"),
          @bridge.text(@bridge.value("x-content-sha256")),
        ),
        @bridge.invoke(v_digest.val, [@bridge.get(v_result, "body")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(
            @bridge.get(v_result, "headers"),
            @bridge.text(@bridge.value("content-length")),
          ),
        ]),
        @bridge.call(@bridge.global("Buffer"), "byteLength", [
          @bridge.get(v_result, "body"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(v_result, "headers"),
          @bridge.text(@bridge.value("content-disposition")),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "^attachment; filename=\"moontown-building-[a-f0-9]{12}\\.json\"$",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          @bridge.get(v_packet, "source"),
          @bridge.value("users"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          @bridge.get(v_packet, "source"),
          @bridge.value("sessions"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_result, "body"), "includes", [
          @bridge.value("book-policy-hall"),
        ]),
        @bridge.value(false),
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
      "readable Markdown preserves conversation text as inert code and reports recorded status",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.call(@bridge.get(v_state, "messages"), "find", [
          @bridge.value((v_message : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_message, "threadId"),
                @bridge.value("thread-private-lab"),
              ),
            )
          }),
        ]),
        "body",
        @bridge.value(
          "中文 plan\n# forged heading\n<script>alert(1)</script>\n```\n[link](https://example.invalid)",
        ),
      )
      |> ignore
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      let v_result : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(@bridge.get(v_preview, "downloads"), "markdown"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "status"),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_result, "headers"),
          @bridge.text(@bridge.value("content-type")),
        ),
        @bridge.value("text/markdown; charset=utf-8"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_result, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("    中文 plan\\n    # forged heading\\n    <script>"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_result, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("    ```\\n    \\[link\\]"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_result, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\"status\": \"waiting_review\""),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_result, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Not accepted Book knowledge"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_result, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.get(v_preview, "sourceDigest"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_result, "body"), "includes", [
          @bridge.value("Policy Hall"),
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
      "archive discovery exports retained conversation without restoring or publishing",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/archive"),
        @bridge.object([("buildingId", @bridge.value("private-lab"))]),
      ])
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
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
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_request.val, [
          v_state,
          @bridge.value("GET"),
          @bridge.get(@bridge.get(v_archived, "reviewPacket"), "previewPath"),
        ]),
        "body",
      )
      let v_packet : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
          ]),
          "body",
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_packet, "source"), "building"),
          "visibility",
        ),
        @bridge.value("archived"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_packet, "source"), "messages"),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(
            @bridge.get(@bridge.get(v_packet, "source"), "auditEvents"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          ),
          "action",
        ),
        @bridge.value("building.archived"),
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
            "reviewPackets",
          ),
          "some",
          [
            @bridge.value((v_action : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_action, "buildingId"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        ),
        @bridge.value(false),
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
      "empty buildings still export valid packets with explicit empty sections",
    ),
    @bridge.value(() => {
      let v_json : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_markdown : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "initialState"),
        [],
      )
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [
          v_state,
          @bridge.value("team-studio"),
          @bridge.value("user-b"),
        ]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_preview, "counts"), "messages"),
        @bridge.value(0),
      ])
      |> ignore
      v_json.val = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
        @bridge.object([]),
        @bridge.value("user-b"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.get(v_json.val, "body"),
            ]),
            "source",
          ),
          "messages",
        ),
        @bridge.list([]),
      ])
      |> ignore
      v_markdown.val = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(@bridge.get(v_preview, "downloads"), "markdown"),
        @bridge.object([]),
        @bridge.value("user-b"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_markdown.val, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("No retained conversations"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_markdown.val, "body"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("## Runs \\(recorded statuses\\) \\(0\\)"),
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
      "new messages and changed runs invalidate an inspected download even without building version changes",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_original_version : @bridge.V = @bridge.get(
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
        "version",
      )
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/query"),
        @bridge.object([
          ("buildingId", @bridge.value("private-lab")),
          ("body", @bridge.value("New review context")),
        ]),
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
          "version",
        ),
        v_original_version,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("GET"),
              @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
            ]),
            "body",
          ),
          "reason",
        ),
        @bridge.value("packet-source-changed"),
      ])
      |> ignore
      let v_refreshed : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/runs/cancel"),
        @bridge.object([
          ("runId", @bridge.value("lab-run")),
          ("summary", @bridge.value("Stop pending work")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.get(@bridge.get(v_refreshed, "downloads"), "markdown"),
          ]),
          "status",
        ),
        @bridge.value(409),
      ])
      |> ignore
      let v_current : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.invoke(v_request.val, [
                      v_state,
                      @bridge.value("GET"),
                      @bridge.get(@bridge.get(v_current, "downloads"), "json"),
                    ]),
                    "body",
                  ),
                ]),
                "source",
              ),
              "runs",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "status",
        ),
        @bridge.value("cancelled"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unrelated work and session changes do not invalidate the selected source projection",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/auth/dev-login"),
        @bridge.object([("userId", @bridge.value("user-a"))]),
      ])
      |> ignore
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/query"),
        @bridge.object([
          ("buildingId", @bridge.value("other-private-lab")),
          ("body", @bridge.value("Another user's context")),
        ]),
        @bridge.value("user-b"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inspect.val, [v_state]), "body"),
          "sourceDigest",
        ),
        @bridge.get(v_preview, "sourceDigest"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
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
      "the resolved session controls export and no private or system history is returned to other users",
    ),
    @bridge.value(() => {
      let v_session : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_preview : @bridge.V = @bridge.get(
        @bridge.invoke(v_inspect.val, [v_state]),
        "body",
      )
      v_session.val = @bridge.get(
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
      let v_denied : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
        @bridge.object([]),
        @bridge.value("user-a"),
        @bridge.object([("x-miniapp-session", v_session.val)]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_denied, "status"),
        @bridge.value(404),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_denied, "body"),
        @bridge.get(
          @bridge.invoke(v_inspect.val, [v_state, @bridge.value("missing")]),
          "body",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
            @bridge.object([]),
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
      "download needs explicit selection and refuses unsupported formats without state changes",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.value("/miniapp/buildings/review-packet"),
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.value(
              "/miniapp/buildings/review-packet?buildingId=private-lab&format=html",
            ),
          ]),
          "status",
        ),
        @bridge.value(400),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_request.val, [
              v_state,
              @bridge.value("GET"),
              @bridge.value(
                "/miniapp/buildings/review-packet?buildingId=private-lab&format=json",
              ),
            ]),
            "body",
          ),
          "reason",
        ),
        @bridge.value("inspected-source-digest-required"),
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
      "mixed conversation identities refuse export instead of including another building's context",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("POST"),
        @bridge.value("/miniapp/buildings/query"),
        @bridge.object([
          ("buildingId", @bridge.value("team-studio")),
          ("threadId", @bridge.value("thread-private-lab")),
          ("body", @bridge.value("Conflicting thread identity")),
        ]),
      ])
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inspect.val, [v_state]), "body"),
          "reason",
        ),
        @bridge.value("inconsistent-conversation-links"),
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
      "source size and retained-record limits fail without a partial packet",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state, "messages"),
          @bridge.text(@bridge.value(1)),
        ),
        "body",
        @bridge.call(@bridge.value("x"), "repeat", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ) *
            @bridge.number(@bridge.value(1024)),
          ),
        ]),
      )
      |> ignore
      let v_large : @bridge.V = @bridge.invoke(v_inspect.val, [v_state])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_large, "status"),
        @bridge.value(413),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_large, "body"), "reason"),
        @bridge.value("packet-source-byte-limit"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          @bridge.get(v_large, "body"),
          @bridge.value("downloads"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "messages",
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(5001))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.object([
              ("id", @bridge.value("message-" + @bridge.text(v_i) + "")),
              ("threadId", @bridge.value("thread-private-lab")),
              ("body", @bridge.value("retained")),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_inspect.val, [v_state]), "body"),
          "reason",
        ),
        @bridge.value("packet-record-limit"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a valid large conversation previews but refuses oversized rendered output atomically",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_prepare.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state, "messages"),
          @bridge.text(@bridge.value(1)),
        ),
        "body",
        @bridge.call(@bridge.value("\n"), "repeat", [@bridge.value(850000)]),
      )
      |> ignore
      let v_preview : @bridge.V = @bridge.invoke(v_inspect.val, [v_state])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_preview, "status"),
        @bridge.value(200),
      ])
      |> ignore
      let v_before : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_state],
      )
      let v_result : @bridge.V = @bridge.invoke(v_request.val, [
        v_state,
        @bridge.value("GET"),
        @bridge.get(
          @bridge.get(@bridge.get(v_preview, "body"), "downloads"),
          "markdown",
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "status"),
        @bridge.value(413),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "body"), "reason"),
        @bridge.value("packet-output-byte-limit"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          v_result,
          @bridge.value("headers"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_request.val, [
            v_state,
            @bridge.value("GET"),
            @bridge.get(
              @bridge.get(@bridge.get(v_preview, "body"), "downloads"),
              "json",
            ),
          ]),
          "status",
        ),
        @bridge.value(200),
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
      "service request listener exports files, reopens after restart, and never persists reads",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_evidence_root : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "MOONTOWN_PACKET_TEST_EVIDENCE",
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
              @bridge.value("moontown-packet-"),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "retained-packet-evidence=" + @bridge.text(v_directory) + "",
          ),
        ])
        |> ignore
        let v_state_path : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_directory, @bridge.value("state.json")],
        )
        let v_state : @bridge.V = @bridge.checked_invoke(v_prepare.val, [])
        @bridge.checked_invoke(@bridge.get(bindings, "saveState"), [
          v_state_path, v_state,
        ])
        |> ignore
        let v_bytes_before : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "fs"),
          "readFileSync",
          [v_state_path],
        )
        let mut v_writes : @bridge.V = @bridge.value(0)
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            v_state,
            @bridge.value(() => {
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
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(v_login, "text"),
                ]),
                "session",
              ),
              "id",
            ),
          ),
        ])
        let v_snapshot : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_service_request.val, [
                  v_server,
                  @bridge.value("GET"),
                  @bridge.value("/miniapp/town/snapshot"),
                  @bridge.object([]),
                  v_headers,
                ]),
              ),
              "text",
            ),
          ],
        )
        let v_action : @bridge.V = @bridge.checked_call(
          @bridge.get(v_snapshot, "reviewPackets"),
          "find",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "buildingId"),
                  @bridge.value("private-lab"),
                ),
              )
            }),
          ],
        )
        let v_preview : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_service_request.val, [
                  v_server,
                  @bridge.value("GET"),
                  @bridge.get(v_action, "previewPath"),
                  @bridge.object([]),
                  v_headers,
                ]),
              ),
              "text",
            ),
          ],
        )
        for
          item_12056 in @bridge.entries(
            @bridge.checked_call(@bridge.global("Object"), "entries", [
              @bridge.get(v_preview, "downloads"),
            ]),
          ) {
          let group_12067 : @bridge.V = item_12056
          let v_format : @bridge.V = @bridge.get(group_12067, "0")
          let v_route : @bridge.V = @bridge.get(group_12067, "1")
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_service_request.val, [
              v_server,
              @bridge.value("GET"),
              v_route,
              @bridge.object([]),
              v_headers,
            ]),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_result, "status"),
            @bridge.value(200),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(v_result, "headers"),
              @bridge.text(@bridge.value("cache-control")),
            ),
            @bridge.value("no-store"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(v_result, "headers"),
              @bridge.text(@bridge.value("x-source-digest")),
            ),
            @bridge.get(v_preview, "sourceDigest"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "fs"), "writeFileSync", [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_directory,
              @bridge.value(
                "review." +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_format, @bridge.value("json")),
                      ),
                    ) {
                    @bridge.value("json")
                  } else {
                    @bridge.value("md")
                  },
                ) +
                "",
              ),
            ]),
            @bridge.get(v_result, "text"),
            @bridge.object([("flag", @bridge.value("wx"))]),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
            v_state_path,
          ]),
          v_bytes_before,
        ])
        |> ignore
        let v_saved : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_directory,
                @bridge.value("review.json"),
              ]),
              @bridge.value("utf8"),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_saved, "source"), "messages"),
              @bridge.text(@bridge.value(0)),
            ),
            "body",
          ),
          @bridge.get(
            @bridge.get(
              @bridge.get(v_state, "messages"),
              @bridge.text(@bridge.value(1)),
            ),
            "body",
          ),
        ])
        |> ignore
        let v_restarted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [
            @bridge.checked_invoke(@bridge.get(bindings, "loadState"), [
              v_state_path,
            ]),
            @bridge.value(() => {
              ({
                v_writes = @bridge.add(v_writes, @bridge.value(1))
                v_writes
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_service_request.val, [
                v_restarted,
                @bridge.value("GET"),
                @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
                @bridge.object([]),
                v_headers,
              ]),
            ),
            "status",
          ),
          @bridge.value(401),
        ])
        |> ignore
        let v_new_login : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_service_request.val, [
                  v_restarted,
                  @bridge.value("POST"),
                  @bridge.value("/miniapp/auth/dev-login"),
                  @bridge.object([("userId", @bridge.value("user-a"))]),
                ]),
              ),
              "text",
            ),
          ],
        )
        let v_reopened : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_service_request.val, [
            v_restarted,
            @bridge.value("GET"),
            @bridge.get(@bridge.get(v_preview, "downloads"), "json"),
            @bridge.object([]),
            @bridge.object([
              (
                "x-miniapp-session",
                @bridge.get(@bridge.get(v_new_login, "session"), "id"),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_reopened, "status"),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_reopened, "text"),
          @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_directory,
              @bridge.value("review.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
            v_state_path,
          ]),
          v_bytes_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_writes,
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
