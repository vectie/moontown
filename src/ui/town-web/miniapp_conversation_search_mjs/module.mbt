///|
/// scripts/miniapp-conversation-search.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_hash : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visible : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_conversation_search : Ref[@bridge.V] = Ref(@bridge.missing)
  // A read-only projection of existing development-service conversation records.
  v_conversation_search.val = @bridge.value((
    v_state : @bridge.V,
    v_user_id : @bridge.V,
    v_params : @bridge.V,
  ) => {
    let v_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_threads : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_runs : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_messages : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_query : @bridge.V = @bridge.or_else(
      @bridge.call(v_params, "get", [@bridge.value("query")]),
      () => @bridge.value(""),
    )
    let v_building_id : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("buildingId"),
    ])
    let v_actor_id : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("actorId"),
    ])
    let v_mode : @bridge.V = @bridge.alternative(
      @bridge.call(v_params, "get", [@bridge.value("case")]),
      () => @bridge.value("sensitive"),
    )
    let v_integer : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_fallback : @bridge.V,
    ) => {
      let v_raw : @bridge.V = @bridge.call(v_params, "get", [v_name])
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_raw, @bridge.null_value)),
        ) {
        v_fallback
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^(0|[1-9][0-9]*)$"),
              @bridge.value(""),
            ]),
            "test",
            [v_raw],
          ),
        ) {
        @bridge.invoke(@bridge.global("Number"), [v_raw])
      } else {
        @bridge.global("NaN")
      }
    })
    let v_offset : @bridge.V = @bridge.invoke(v_integer, [
      @bridge.value("offset"),
      @bridge.value(0),
    ])
    let v_limit : @bridge.V = @bridge.invoke(v_integer, [
      @bridge.value("limit"),
      @bridge.value(50),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.call(v_query, "trim", []))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_query, "length"),
                  @bridge.value(256),
                  ">",
                ),
              )
            },
          ),
          () => @bridge.call(v_query, "includes", [@bridge.value("\u{0000}")]),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("literal-query-required-max-256"),
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("sensitive"),
                          @bridge.value("insensitive"),
                        ]),
                        "includes",
                        [v_mode],
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.global("Number"),
                          "isSafeInteger",
                          [v_offset],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_offset, @bridge.value(0), "<"),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      v_limit,
                    ]),
                  ),
                )
              },
            ),
            () => @bridge.value(@bridge.compare(v_limit, @bridge.value(1), "<")),
          ),
          () => @bridge.value(@bridge.compare(v_limit, @bridge.value(100), ">")),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("invalid-search-options"),
      ])
    }
    let v_scopes : @bridge.V = @bridge.list([
      @bridge.value("buildings"),
      @bridge.value("threads"),
      @bridge.value("messages"),
      @bridge.value("runs"),
    ])
    for item_1353 in @bridge.entries(v_scopes) {
      let v_key : @bridge.V = item_1353
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_state, @bridge.text(v_key)),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_state, @bridge.text(v_key)),
                    "length",
                  ),
                  @bridge.value(20000),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_failure.val, [
          @bridge.value(413),
          @bridge.value("search-record-limit"),
        ])
      }
      let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      for
        item_1521 in @bridge.entries(@bridge.get(v_state, @bridge.text(v_key))) {
        let v_row : @bridge.V = item_1521
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_row)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(@bridge.get(v_row, "id"))),
                      @bridge.value("string"),
                    ),
                  )
                }),
                () => @bridge.value(!@bridge.truth(@bridge.get(v_row, "id"))),
              ),
              () => @bridge.call(v_ids, "has", [@bridge.get(v_row, "id")]),
            ),
          ) {
          return @bridge.invoke(v_failure.val, [
            @bridge.value(409),
            @bridge.value("ambiguous-state-records"),
          ])
        }
        @bridge.call(v_ids, "add", [@bridge.get(v_row, "id")]) |> ignore
      }
    }
    v_buildings.val = @bridge.call(
      @bridge.get(v_state, "buildings"),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(@bridge.invoke(v_visible.val, [v_item, v_user_id]), () => {
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_building_id, @bridge.null_value)),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "id"), v_building_id),
                )
              },
            )
          })
        }),
      ],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_building_id, @bridge.null_value)),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_buildings.val, "length")),
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(404),
        @bridge.value("building-not-visible"),
      ])
    }
    let v_building_map : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_buildings.val, "map", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.list([@bridge.get(v_item, "id"), v_item])
        }),
      ]),
    ])
    v_threads.val = @bridge.call(@bridge.get(v_state, "threads"), "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.call(v_building_map, "has", [@bridge.get(v_item, "buildingId")])
      }),
    ])
    let v_thread_map : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_threads.val, "map", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.list([@bridge.get(v_item, "id"), v_item])
        }),
      ]),
    ])
    v_runs.val = @bridge.call(@bridge.get(v_state, "runs"), "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.call(v_thread_map, "has", [@bridge.get(v_item, "threadId")])
      }),
    ])
    if @bridge.truth(
        @bridge.call(v_runs.val, "some", [
          @bridge.value((v_run : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_run, "buildingId"),
                @bridge.get(
                  @bridge.call(v_thread_map, "get", [
                    @bridge.get(v_run, "threadId"),
                  ]),
                  "buildingId",
                ),
              ),
            )
          }),
        ]),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("inconsistent-conversation-links"),
      ])
    }
    v_messages.val = @bridge.call(@bridge.get(v_state, "messages"), "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.and_then(
          @bridge.call(v_thread_map, "has", [@bridge.get(v_item, "threadId")]),
          () => {
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_actor_id, @bridge.null_value)),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "actorId"), v_actor_id),
                )
              },
            )
          },
        )
      }),
    ])
    if @bridge.truth(
        @bridge.call(v_messages.val, "some", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_item, "body"))),
                  @bridge.value("string"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      @bridge.get(v_item, "createdAtMs"),
                    ]),
                  ),
                )
              },
            )
          }),
        ]),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("invalid-message-record"),
      ])
    }
    let v_source : @bridge.V = @bridge.object([
      ("userId", v_user_id),
      ("query", v_query),
      ("case", v_mode),
      ("buildingId", v_building_id),
      ("actorId", v_actor_id),
      (
        "buildings",
        @bridge.call(v_buildings.val, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2757 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_2757, "id")
            let v_title : @bridge.V = @bridge.get(group_2757, "title")
            let v_version : @bridge.V = @bridge.get(group_2757, "version")
            let v_visibility : @bridge.V = @bridge.get(group_2757, "visibility")
            @bridge.object([
              ("id", v_id),
              ("title", v_title),
              ("version", v_version),
              ("visibility", v_visibility),
            ])
          }),
        ]),
      ),
      (
        "threads",
        @bridge.call(v_threads.val, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2861 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_2861, "id")
            let v_building_id : @bridge.V = @bridge.get(
              group_2861, "buildingId",
            )
            let v_title : @bridge.V = @bridge.get(group_2861, "title")
            let v_version : @bridge.V = @bridge.get(group_2861, "version")
            @bridge.object([
              ("id", v_id),
              ("buildingId", v_building_id),
              ("title", v_title),
              ("version", v_version),
            ])
          }),
        ]),
      ),
      (
        "messages",
        @bridge.call(v_messages.val, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_2967 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_2967, "id")
            let v_thread_id : @bridge.V = @bridge.get(group_2967, "threadId")
            let v_actor_id : @bridge.V = @bridge.get(group_2967, "actorId")
            let v_actor_label : @bridge.V = @bridge.get(
              group_2967, "actorLabel",
            )
            let v_body : @bridge.V = @bridge.get(group_2967, "body")
            let v_created_at_ms : @bridge.V = @bridge.get(
              group_2967, "createdAtMs",
            )
            let v_version : @bridge.V = @bridge.get(group_2967, "version")
            @bridge.object([
              ("id", v_id),
              ("threadId", v_thread_id),
              ("actorId", v_actor_id),
              ("actorLabel", v_actor_label),
              ("body", v_body),
              ("createdAtMs", v_created_at_ms),
              ("version", v_version),
            ])
          }),
        ]),
      ),
      (
        "runs",
        @bridge.call(v_runs.val, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_3127 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_3127, "id")
            let v_thread_id : @bridge.V = @bridge.get(group_3127, "threadId")
            let v_status : @bridge.V = @bridge.get(group_3127, "status")
            let v_version : @bridge.V = @bridge.get(group_3127, "version")
            let v_updated_at_ms : @bridge.V = @bridge.get(
              group_3127, "updatedAtMs",
            )
            @bridge.object([
              ("id", v_id),
              ("threadId", v_thread_id),
              ("status", v_status),
              ("version", v_version),
              ("updatedAtMs", v_updated_at_ms),
            ])
          }),
        ]),
      ),
    ])
    let v_serialized : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [v_source],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Buffer"), "byteLength", [v_serialized]),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(4)) *
                  @bridge.number(@bridge.value(1024)),
                ),
              ) *
              @bridge.number(@bridge.value(1024)),
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(413),
        @bridge.value("search-source-byte-limit"),
      ])
    }
    let v_source_digest : @bridge.V = @bridge.invoke(v_hash.val, [v_serialized])
    let v_expected : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("expectedDigest"),
    ])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_offset, @bridge.value(0), ">")),
          () => @bridge.value(!@bridge.truth(v_expected)),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("page-source-digest-required"),
      ])
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_expected, @bridge.null_value)),
          () => @bridge.value(!@bridge.equal(v_expected, v_source_digest)),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("search-source-changed"),
      ])
    }
    let v_pattern : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
      @bridge.call(v_query, "replace", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("[.*+?^${}()|[\\]\\\\]"),
          @bridge.value("g"),
        ]),
        @bridge.value("\\$&"),
      ]),
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_mode, @bridge.value("insensitive"))),
        ) {
        @bridge.value("iu")
      } else {
        @bridge.value("u")
      },
    ])
    let v_matches : @bridge.V = @bridge.list([])
    for item_3793 in @bridge.entries(@bridge.get(v_source, "messages")) {
      let v_message : @bridge.V = item_3793
      let v_match : @bridge.V = @bridge.call(v_pattern, "exec", [
        @bridge.get(v_message, "body"),
      ])
      if @bridge.truth(v_match) {
        @bridge.call(v_matches, "push", [
          @bridge.object([
            ("message", v_message),
            ("index", @bridge.get(v_match, "index")),
            (
              "length",
              @bridge.get(
                @bridge.get(v_match, @bridge.text(@bridge.value(0))),
                "length",
              ),
            ),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.call(v_matches, "sort", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.alternative(
          @bridge.value(
            @bridge.number(
              @bridge.get(@bridge.get(v_b, "message"), "createdAtMs"),
            ) -
            @bridge.number(
              @bridge.get(@bridge.get(v_a, "message"), "createdAtMs"),
            ),
          ),
          () => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_a, "message"), "id"),
                    @bridge.get(@bridge.get(v_b, "message"), "id"),
                    "<",
                  ),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_a, "message"), "id"),
                    @bridge.get(@bridge.get(v_b, "message"), "id"),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(1)
            } else {
              @bridge.value(0)
            }
          },
        )
      }),
    ])
    |> ignore
    let v_runs_by_thread : @bridge.V = @bridge.construct(
      @bridge.global("Map"),
      [],
    )
    for item_4160 in @bridge.entries(@bridge.get(v_source, "runs")) {
      let v_run : @bridge.V = item_4160
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_runs_by_thread, "has", [
                @bridge.get(v_run, "threadId"),
              ]),
            ),
          ),
        ) {
        @bridge.call(v_runs_by_thread, "set", [
          @bridge.get(v_run, "threadId"),
          @bridge.list([]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(v_runs_by_thread, "get", [@bridge.get(v_run, "threadId")]),
        "push",
        [v_run],
      )
      |> ignore
    }
    let v_results : @bridge.V = @bridge.list([])
    let mut v_result_bytes : @bridge.V = @bridge.value(0)
    for
      item_4367 in @bridge.entries(
        @bridge.call(v_matches, "slice", [
          v_offset,
          @bridge.add(v_offset, v_limit),
        ]),
      ) {
      let v_match : @bridge.V = item_4367
      let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
      v_message.val = @bridge.get(v_match, "message")
      let v_thread : @bridge.V = @bridge.call(v_thread_map, "get", [
        @bridge.get(v_message.val, "threadId"),
      ])
      let v_building : @bridge.V = @bridge.call(v_building_map, "get", [
        @bridge.get(v_thread, "buildingId"),
      ])
      let v_start : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.get(v_match, "index")) -
          @bridge.number(@bridge.value(80)),
        ),
      ])
      let v_end : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.get(@bridge.get(v_message.val, "body"), "length"),
        @bridge.add(
          @bridge.add(
            @bridge.get(v_match, "index"),
            @bridge.get(v_match, "length"),
          ),
          @bridge.value(160),
        ),
      ])
      let v_row : @bridge.V = @bridge.object([
        ("messageId", @bridge.get(v_message.val, "id")),
        ("threadId", @bridge.get(v_message.val, "threadId")),
        ("threadTitle", @bridge.get(v_thread, "title")),
        ("buildingId", @bridge.get(v_building, "id")),
        ("buildingTitle", @bridge.get(v_building, "title")),
        ("actorId", @bridge.get(v_message.val, "actorId")),
        ("actorLabel", @bridge.get(v_message.val, "actorLabel")),
        ("createdAtMs", @bridge.get(v_message.val, "createdAtMs")),
        ("version", @bridge.get(v_message.val, "version")),
        (
          "textDigest",
          @bridge.invoke(v_hash.val, [@bridge.get(v_message.val, "body")]),
        ),
        (
          "excerpt",
          @bridge.call(@bridge.get(v_message.val, "body"), "slice", [
            v_start, v_end,
          ]),
        ),
        ("excerptStart", v_start),
        ("matchStart", @bridge.get(v_match, "index")),
        ("matchLength", @bridge.get(v_match, "length")),
        (
          "excerptTruncated",
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_start, @bridge.value(0), ">")),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_end,
                  @bridge.get(@bridge.get(v_message.val, "body"), "length"),
                  "<",
                ),
              )
            },
          ),
        ),
        (
          "runs",
          @bridge.alternative(
            @bridge.call(v_runs_by_thread, "get", [@bridge.get(v_thread, "id")]),
            () => @bridge.list([]),
          ),
        ),
        ("inspectPath", @bridge.value("/miniapp/town/snapshot")),
      ])
      ({
        v_result_bytes = @bridge.add(
          v_result_bytes,
          @bridge.call(@bridge.global("Buffer"), "byteLength", [
            @bridge.call(@bridge.global("JSON"), "stringify", [v_row]),
          ]),
        )
        v_result_bytes
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              v_result_bytes,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(4)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                ) *
                @bridge.number(@bridge.value(1024)),
              ),
              ">",
            ),
          ),
        ) {
        return @bridge.invoke(v_failure.val, [
          @bridge.value(413),
          @bridge.value("search-output-byte-limit"),
        ])
      }
      @bridge.call(v_results, "push", [v_row]) |> ignore
    }
    let v_next_offset : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.add(v_offset, v_limit),
            @bridge.get(v_matches, "length"),
            "<",
          ),
        ),
      ) {
      @bridge.add(v_offset, v_limit)
    } else {
      @bridge.null_value
    }
    let mut v_next_path : @bridge.V = @bridge.null_value
    if @bridge.truth(
        @bridge.value(!@bridge.equal(v_next_offset, @bridge.null_value)),
      ) {
      let v_next : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [v_params],
      )
      @bridge.call(v_next, "delete", [@bridge.value("sessionId")]) |> ignore
      @bridge.call(v_next, "delete", [@bridge.value("userId")]) |> ignore
      @bridge.call(v_next, "set", [
        @bridge.value("offset"),
        @bridge.invoke(@bridge.global("String"), [v_next_offset]),
      ])
      |> ignore
      @bridge.call(v_next, "set", [
        @bridge.value("expectedDigest"),
        v_source_digest,
      ])
      |> ignore
      ({
        v_next_path = @bridge.value(
          "/miniapp/conversations/search?" + @bridge.text(v_next) + "",
        )
        v_next_path
      })
      |> ignore
    }
    v_body.val = @bridge.object([
      ("ok", @bridge.value(true)),
      ("kind", @bridge.value("conversation-search")),
      ("schema", @bridge.value("moontown.miniapp-conversation-search.v1")),
      ("query", v_query),
      ("case", v_mode),
      ("buildingId", v_building_id),
      ("actorId", v_actor_id),
      ("sourceDigest", v_source_digest),
      ("offset", v_offset),
      ("limit", v_limit),
      ("nextPath", v_next_path),
      ("totalMatches", @bridge.get(v_matches, "length")),
      ("searchedMessages", @bridge.get(v_messages.val, "length")),
      ("results", v_results),
      (
        "qualification",
        @bridge.value(
          "Retained local development-service message records; run statuses are recorded, not live execution evidence. Excerpts are plain text; render without HTML interpretation.",
        ),
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Buffer"), "byteLength", [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_body.val]),
            ]),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(4)) *
                  @bridge.number(@bridge.value(1024)),
                ),
              ) *
              @bridge.number(@bridge.value(1024)),
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(413),
        @bridge.value("search-output-byte-limit"),
      ])
    }
    return @bridge.object([
      ("status", @bridge.value(200)),
      ("body", v_body.val),
      (
        "headers",
        @bridge.object([("cache-control", @bridge.value("no-store"))]),
      ),
    ])
  })
  v_hash.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [v_value],
      ),
      "digest",
      [@bridge.value("hex")],
    )
  })
  v_failure.val = @bridge.value((v_status : @bridge.V, v_reason : @bridge.V) => {
    @bridge.object([
      ("status", v_status),
      (
        "body",
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("kind", @bridge.value("conversation-search")),
          ("reason", v_reason),
        ]),
      ),
    ])
  })
  v_visible.val = @bridge.value((v_building : @bridge.V, v_user : @bridge.V) => {
    @bridge.and_then(
      @bridge.value(
        !@bridge.equal(
          @bridge.get(v_building, "visibility"),
          @bridge.value("archived"),
        ),
      ),
      () => {
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "visibility"),
              @bridge.value("published"),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.list([
                v_user,
                @bridge.value("org-a"),
                @bridge.value("system"),
              ]),
              "includes",
              [@bridge.get(v_building, "ownerId")],
            )
          },
        )
      },
    )
  })
  @bridge.object([("conversationSearch", v_conversation_search.val)])
}
