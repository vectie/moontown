///|
/// scripts/miniapp-local-backend.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_default_port : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_durable_keys : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_initial_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_placement : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_parse_args : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_create_server : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_should_persist : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_route_request : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dev_login : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_require_session : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_header_value : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_search_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_create_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_share_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_publish_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_archive_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_restore_visibility : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_archived_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_restore_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_create_agent : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_send_chat : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_run : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_visible_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_can_view : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_can_edit : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_audit : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_read_json : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_set_cors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_send_json : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ok : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_json : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_load_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_serialize_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_get : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_post : Ref[@bridge.V] = Ref(@bridge.missing)
    v_initial_state.val = @bridge.value(() => {
      return @bridge.object([
        ("sessions", @bridge.construct(@bridge.global("Map"), [])),
        (
          "users",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("user-a")),
              ("displayName", @bridge.value("User A")),
            ]),
            @bridge.object([
              ("id", @bridge.value("user-b")),
              ("displayName", @bridge.value("User B")),
            ]),
          ]),
        ),
        (
          "buildings",
          @bridge.list([
            @bridge.invoke(v_building.val, [
              @bridge.value("policy-hall"),
              @bridge.value("Policy Hall"),
              @bridge.value("published"),
              @bridge.value("system"),
              @bridge.value("book-policy-hall"),
              @bridge.list([
                @bridge.value("policy"),
                @bridge.value("review"),
                @bridge.value("public"),
              ]),
              @bridge.list([
                @bridge.value("query"),
                @bridge.value("review"),
                @bridge.value("publish"),
              ]),
            ]),
            @bridge.invoke(v_building.val, [
              @bridge.value("private-lab"),
              @bridge.value("Private Agent Lab"),
              @bridge.value("private_draft"),
              @bridge.value("user-a"),
              @bridge.value("book-private-lab"),
              @bridge.list([
                @bridge.value("agent"),
                @bridge.value("private"),
                @bridge.value("draft"),
              ]),
              @bridge.list([
                @bridge.value("query"),
                @bridge.value("create-agent"),
              ]),
            ]),
            @bridge.invoke(v_building.val, [
              @bridge.value("team-studio"),
              @bridge.value("Team Project Studio"),
              @bridge.value("shared_private"),
              @bridge.value("org-a"),
              @bridge.value("book-team-studio"),
              @bridge.list([
                @bridge.value("project"),
                @bridge.value("team"),
                @bridge.value("shared"),
              ]),
              @bridge.list([@bridge.value("query"), @bridge.value("review")]),
            ]),
            @bridge.invoke(v_building.val, [
              @bridge.value("other-private-lab"),
              @bridge.value("Other Private Lab"),
              @bridge.value("private_draft"),
              @bridge.value("user-b"),
              @bridge.value("book-other-private-lab"),
              @bridge.list([@bridge.value("hidden"), @bridge.value("private")]),
              @bridge.list([@bridge.value("query")]),
            ]),
          ]),
        ),
        (
          "placements",
          @bridge.list([
            @bridge.invoke(v_placement.val, [
              @bridge.value("placement-policy-hall"),
              @bridge.value("policy-hall"),
              @bridge.value("layer-personal-user-a"),
              @bridge.value(42),
              @bridge.value(24),
            ]),
            @bridge.invoke(v_placement.val, [
              @bridge.value("placement-private-lab"),
              @bridge.value("private-lab"),
              @bridge.value("layer-personal-user-a"),
              @bridge.value(64),
              @bridge.value(36),
            ]),
            @bridge.invoke(v_placement.val, [
              @bridge.value("placement-team-studio"),
              @bridge.value("team-studio"),
              @bridge.value("layer-personal-user-a"),
              @bridge.value(76),
              @bridge.value(42),
            ]),
          ]),
        ),
        (
          "agents",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("agent-policy-guide")),
              ("displayName", @bridge.value("Policy Guide")),
              ("ownerId", @bridge.value("system")),
              ("buildingId", @bridge.value("policy-hall")),
              (
                "capabilities",
                @bridge.list([
                  @bridge.value("answer"),
                  @bridge.value("review"),
                  @bridge.value("route"),
                ]),
              ),
              ("version", @bridge.value(1)),
            ]),
          ]),
        ),
        (
          "threads",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("thread-policy-hall")),
              ("buildingId", @bridge.value("policy-hall")),
              ("title", @bridge.value("Policy Hall chat")),
              ("messageCount", @bridge.value(1)),
              ("unreadCount", @bridge.value(0)),
              ("version", @bridge.value(1)),
            ]),
          ]),
        ),
        (
          "messages",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("msg-policy-hall-1")),
              ("threadId", @bridge.value("thread-policy-hall")),
              ("actorId", @bridge.value("agent-policy-guide")),
              ("actorLabel", @bridge.value("Policy Guide")),
              (
                "body",
                @bridge.value(
                  "Policy Hall can answer with reviewable book-backed output.",
                ),
              ),
              ("createdAtMs", @bridge.value(2100)),
              ("version", @bridge.value(1)),
            ]),
          ]),
        ),
        (
          "runs",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("run-policy-hall-1")),
              ("userId", @bridge.value("user-a")),
              ("buildingId", @bridge.value("policy-hall")),
              ("bookId", @bridge.value("book-policy-hall")),
              ("agentId", @bridge.value("agent-policy-guide")),
              ("threadId", @bridge.value("thread-policy-hall")),
              ("status", @bridge.value("waiting_review")),
              (
                "summary",
                @bridge.value(
                  "Waiting for human review before accepting memory.",
                ),
              ),
              ("createdAtMs", @bridge.value(2000)),
              ("updatedAtMs", @bridge.value(2500)),
              ("version", @bridge.value(1)),
            ]),
          ]),
        ),
        (
          "auditEvents",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("audit-policy-hall-1")),
              ("actorUserId", @bridge.value("user-a")),
              ("objectKind", @bridge.value("run")),
              ("objectId", @bridge.value("run-policy-hall-1")),
              ("action", @bridge.value("query.waiting_review")),
              (
                "summary",
                @bridge.value("Policy Hall answer is waiting for review."),
              ),
              ("createdAtMs", @bridge.value(2500)),
            ]),
          ]),
        ),
      ])
    })
    v_building.val = @bridge.value((
      v_id : @bridge.V,
      v_title : @bridge.V,
      v_visibility : @bridge.V,
      v_owner_id : @bridge.V,
      v_primary_book_id : @bridge.V,
      v_tags : @bridge.V,
      v_capabilities : @bridge.V,
    ) => {
      return @bridge.object([
        ("id", v_id),
        ("title", v_title),
        ("visibility", v_visibility),
        ("ownerId", v_owner_id),
        ("primaryBookId", v_primary_book_id),
        (
          "kind",
          if @bridge.truth(
              @bridge.call(v_id, "includes", [@bridge.value("lab")]),
            ) {
            @bridge.value("agent_lab")
          } else {
            @bridge.value("policy_hall")
          },
        ),
        (
          "summary",
          @bridge.value("" + @bridge.text(v_title) + " local backend fixture."),
        ),
        ("tags", v_tags),
        ("capabilities", v_capabilities),
        ("version", @bridge.value(1)),
        ("updatedAtMs", @bridge.value(2000)),
      ])
    })
    v_placement.val = @bridge.value((
      v_id : @bridge.V,
      v_building_id : @bridge.V,
      v_layer_id : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
    ) => {
      return @bridge.object([
        ("id", v_id),
        ("buildingId", v_building_id),
        ("layerId", v_layer_id),
        ("x", v_x),
        ("y", v_y),
        ("regionId", @bridge.value("central-plaza")),
        ("pinned", @bridge.value(true)),
        ("version", @bridge.value(1)),
      ])
    })
    v_parse_args.val = @bridge.value((v_argv : @bridge.V) => {
      let v_result : @bridge.V = @bridge.object([
        (
          "port",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.alternative(
              @bridge.get(@bridge.get(@bridge.global("process"), "env"), "PORT"),
              () => v_default_port.val,
            ),
          ]),
        ),
        ("smoke", @bridge.value(false)),
        ("resetState", @bridge.value(false)),
        (
          "statePath",
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "MOONTOWN_MINIAPP_STATE",
            ),
            () => {
              @bridge.call(@bridge.get(bindings, "path"), "join", [
                @bridge.value(".moontown"),
                @bridge.value("miniapp-local-backend-state.json"),
              ])
            },
          ),
        ),
        (
          "statePathExplicit",
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "MOONTOWN_MINIAPP_STATE",
            ),
          ]),
        ),
      ])
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_3896 = true
        while true {
          if first_3896 {
            first_3896 = false
          } else {
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_argv, "length"), "<"),
              ),
            ) {
            break
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_argv, @bridge.text(v_i)),
                    @bridge.value("--port"),
                  ),
                ),
                () => {
                  @bridge.get(
                    v_argv,
                    @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_result,
              "port",
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(
                  v_argv,
                  @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                ),
              ]),
            )
            |> ignore
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_argv, @bridge.text(v_i)),
                    @bridge.value("--state"),
                  ),
                ),
                () => {
                  @bridge.get(
                    v_argv,
                    @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_result,
              "statePath",
              @bridge.get(
                v_argv,
                @bridge.text(@bridge.add(v_i, @bridge.value(1))),
              ),
            )
            |> ignore
            @bridge.put(v_result, "statePathExplicit", @bridge.value(true))
            |> ignore
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_argv, @bridge.text(v_i)),
                  @bridge.value("--reset-state"),
                ),
              ),
            ) {
            @bridge.put(v_result, "resetState", @bridge.value(true)) |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_argv, @bridge.text(v_i)),
                  @bridge.value("--smoke"),
                ),
              ),
            ) {
            @bridge.put(v_result, "smoke", @bridge.value(true)) |> ignore
          }
        }
      }
      return v_result
    })
    v_create_server.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
      let v_state : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.invoke(v_initial_state.val, [])
      })
      let v_persist_state : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.null_value
      })
      return @bridge.call(@bridge.get(bindings, "http"), "createServer", [
        @bridge.value((v_req : @bridge.V, v_res : @bridge.V) => {
          @bridge.promise(() => {
            let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
            v_url.val = @bridge.checked_construct(
              @bridge.get(bindings, "URL"),
              [
                @bridge.alternative(@bridge.get(v_req, "url"), () => {
                  @bridge.value("/")
                }),
                @bridge.value("http://127.0.0.1"),
              ],
            )
            @bridge.checked_invoke(v_set_cors.val, [v_res]) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_req, "method"),
                    @bridge.value("OPTIONS"),
                  ),
                ),
              ) {
              return @bridge.checked_invoke(v_send_json.val, [
                v_res,
                @bridge.value(204),
                @bridge.object([]),
              ])
            }
            match
              @bridge.attempt_async(() => {
                let v_body : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_read_json.val, [v_req]),
                )
                let v_response : @bridge.V = @bridge.checked_invoke(
                  v_route_request.val,
                  [
                    v_state,
                    @bridge.alternative(@bridge.get(v_req, "method"), () => {
                      @bridge.value("GET")
                    }),
                    v_url.val,
                    v_body,
                    @bridge.get(v_req, "headers"),
                  ],
                )
                if @bridge.truth(
                    @bridge.and_then(v_persist_state, () => {
                      @bridge.checked_invoke(v_should_persist.val, [
                        @bridge.alternative(@bridge.get(v_req, "method"), () => {
                          @bridge.value("GET")
                        }),
                        @bridge.get(v_url.val, "pathname"),
                        v_response,
                      ])
                    }),
                  ) {
                  @bridge.checked_invoke(v_persist_state, [v_state]) |> ignore
                }
                if @bridge.truth(@bridge.get(v_response, "headers")) {
                  let v_is_json : @bridge.V = @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.value(
                          @bridge.kind(@bridge.get(v_response, "body")),
                        ),
                        @bridge.value("string"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Buffer"),
                            "isBuffer",
                            [@bridge.get(v_response, "body")],
                          ),
                        ),
                      )
                    },
                  )
                  @bridge.checked_call(v_res, "writeHead", [
                    @bridge.get(v_response, "status"),
                    {
                      let object_5071 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_5071,
                        if @bridge.truth(v_is_json) {
                          @bridge.object([
                            (
                              "content-type",
                              @bridge.value("application/json; charset=utf-8"),
                            ),
                          ])
                        } else {
                          @bridge.object([])
                        },
                      ])
                      |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_5071,
                        @bridge.get(v_response, "headers"),
                      ])
                      |> ignore
                      object_5071
                    },
                  ])
                  |> ignore
                  return Some(
                    @bridge.checked_call(v_res, "end", [
                      if @bridge.truth(v_is_json) {
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [@bridge.get(v_response, "body")],
                        )
                      } else {
                        @bridge.get(v_response, "body")
                      },
                    ]),
                  )
                }
                return Some(
                  @bridge.checked_invoke(v_send_json.val, [
                    v_res,
                    @bridge.get(v_response, "status"),
                    @bridge.get(v_response, "body"),
                  ]),
                )
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                return @bridge.checked_invoke(v_send_json.val, [
                  v_res,
                  @bridge.value(500),
                  @bridge.object([
                    ("ok", @bridge.value(false)),
                    ("kind", @bridge.value("server-error")),
                    (
                      "error",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        if @bridge.truth(
                            @bridge.and_then(v_error, () => {
                              @bridge.get(v_error, "message")
                            }),
                          ) {
                          @bridge.get(v_error, "message")
                        } else {
                          v_error
                        },
                      ]),
                    ),
                  ]),
                ])
              }
            }
            @bridge.missing
          })
        }),
      ])
    })
    v_should_persist.val = @bridge.value((
      v_method : @bridge.V,
      v_path_name : @bridge.V,
      v_response : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.equal(v_method, @bridge.value("POST"))),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_response, "status"),
                    @bridge.value(200),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_response, "status"),
                  @bridge.value(300),
                  ">=",
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              v_path_name,
              @bridge.value("/miniapp/buildings/profile/preview"),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                v_path_name,
                @bridge.value("/miniapp/buildings/profile/apply"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_response, "body"), "changed"),
                  @bridge.value(false),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      return @bridge.value(
        !@bridge.equal(v_path_name, @bridge.value("/miniapp/auth/dev-login")),
      )
    })
    v_route_request.val = @bridge.value((
      v_state : @bridge.V,
      v_method : @bridge.V,
      v_url : @bridge.V,
      v_body : @bridge.V,
      v_headers : @bridge.V,
    ) => {
      let v_path : @bridge.V = @bridge.get(v_url, "pathname")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(@bridge.equal(v_path, @bridge.value("/healthz")))
            },
          ),
        ) {
        return @bridge.invoke(v_ok.val, [
          @bridge.object([
            ("kind", @bridge.value("health")),
            ("ok", @bridge.value(true)),
            ("service", @bridge.value("moontown-miniapp-local-backend")),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/auth/dev-login")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_dev_login.val, [v_state, v_body])
      }
      let v_session : @bridge.V = @bridge.invoke(v_require_session.val, [
        v_state, v_url, v_body, v_headers,
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_session, "ok"))),
        ) {
        return v_session
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/town/snapshot")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_snapshot.val, [
          v_state,
          @bridge.get(v_session, "userId"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/runs/inbox")),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "runInbox"), [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.get(v_url, "searchParams"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/runs/inspect")),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "inspectRun"), [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.get(v_url, "searchParams"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/conversations/search"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "conversationSearch"), [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.get(v_url, "searchParams"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/search"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_search_buildings.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                @bridge.value("query"),
              ]),
              () => @bridge.get(v_body, "query"),
            ),
            () => @bridge.value(""),
          ),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/review-packet"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "buildingReviewPacket"), [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.get(v_url, "searchParams"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("GET"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/archived"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_archived_buildings.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          @bridge.alternative(
            @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
              @bridge.value("query"),
            ]),
            () => @bridge.value(""),
          ),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/profile/preview"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "buildingProfile"), [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/profile/apply"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(@bridge.get(bindings, "buildingProfile"), [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
          @bridge.value(true),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/restore"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_restore_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/buildings")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_create_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/buildings/place")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_place_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/buildings/share")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_share_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/publish"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_publish_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_path,
                  @bridge.value("/miniapp/buildings/archive"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_archive_building.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/agents")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_create_agent.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/buildings/query")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_send_chat.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/runs/cancel")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_update_run.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
          @bridge.value("cancelled"),
          @bridge.value("run.cancelled"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/runs/retry")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_update_run.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
          @bridge.value("pending"),
          @bridge.value("run.retry"),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_method, @bridge.value("POST"))),
            () => {
              @bridge.value(
                @bridge.equal(v_path, @bridge.value("/miniapp/reviews/accept")),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_update_run.val, [
          v_state,
          @bridge.get(v_session, "userId"),
          v_body,
          @bridge.value("done"),
          @bridge.value("review.accepted"),
        ])
      }
      return @bridge.invoke(v_json.val, [
        @bridge.value(404),
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("kind", @bridge.value("not-found")),
          ("path", v_path),
          ("method", v_method),
        ]),
      ])
    })
    v_dev_login.val = @bridge.value((v_state : @bridge.V, v_body : @bridge.V) => {
      let v_user_id : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.invoke(@bridge.get(bindings, "pruneMiniappSessions"), [
        @bridge.get(v_state, "sessions"),
        @bridge.invoke(v_now.val, []),
        @bridge.get(bindings, "MAX_MINIAPP_SESSIONS"),
      ])
      |> ignore
      v_user_id.val = @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_body, "userId"), () => {
            @bridge.get(v_body, "loginId")
          }),
          () => @bridge.get(v_body, "login_id"),
        ),
        () => @bridge.value("user-a"),
      )
      let v_user : @bridge.V = @bridge.call(
        @bridge.get(v_state, "users"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_user_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_user))) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("dev-login")),
            ("reason", @bridge.value("user-not-found")),
            ("userId", v_user_id.val),
          ]),
        ])
      }
      let v_session_id : @bridge.V = @bridge.value(
        "dev-session-" +
        @bridge.text(v_user_id.val) +
        "-" +
        @bridge.text(@bridge.invoke(v_now.val, [])) +
        "",
      )
      @bridge.call(@bridge.get(v_state, "sessions"), "set", [
        v_session_id,
        @bridge.object([
          ("id", v_session_id),
          ("userId", v_user_id.val),
          (
            "expiresAtMs",
            @bridge.add(@bridge.invoke(v_now.val, []), @bridge.value(3600000)),
          ),
        ]),
      ])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "pruneMiniappSessions"), [
        @bridge.get(v_state, "sessions"),
        @bridge.invoke(v_now.val, []),
        @bridge.get(bindings, "MAX_MINIAPP_SESSIONS"),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("dev-login")),
          ("user", v_user),
          (
            "session",
            @bridge.object([
              ("id", v_session_id),
              ("userId", v_user_id.val),
              (
                "tokenLabel",
                @bridge.value("dev:" + @bridge.text(v_user_id.val) + ""),
              ),
            ]),
          ),
        ]),
      ])
    })
    v_require_session.val = @bridge.value((
      v_state : @bridge.V,
      v_url : @bridge.V,
      v_body : @bridge.V,
      v_headers : @bridge.V,
    ) => {
      let v_session_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_user_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_session_id.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_body, "sessionId"), () => {
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("sessionId"),
          ])
        }),
        () => {
          @bridge.invoke(v_header_value.val, [
            v_headers,
            @bridge.value("x-miniapp-session"),
          ])
        },
      )
      v_user_id.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_body, "userId"), () => {
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("userId"),
          ])
        }),
        () => @bridge.value("user-a"),
      )
      let v_authorization : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "authorizeMiniappRequest"),
        [
          @bridge.object([
            ("sessions", @bridge.get(v_state, "sessions")),
            ("users", @bridge.get(v_state, "users")),
            ("sessionId", v_session_id.val),
            ("userId", v_user_id.val),
            ("nowMs", @bridge.invoke(v_now.val, [])),
          ]),
        ],
      )
      if @bridge.truth(@bridge.get(v_authorization, "ok")) {
        return v_authorization
      }
      return @bridge.invoke(v_json.val, [
        @bridge.get(v_authorization, "status"),
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("kind", @bridge.value("auth")),
          ("reason", @bridge.get(v_authorization, "reason")),
        ]),
      ])
    })
    v_header_value.val = @bridge.value((
      v_headers : @bridge.V,
      v_name : @bridge.V,
    ) => {
      let v_value : @bridge.V = @bridge.get(v_headers, @bridge.text(v_name))
      if @bridge.truth(
          @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
        ) {
        return @bridge.alternative(
          @bridge.get(v_value, @bridge.text(@bridge.value(0))),
          () => @bridge.value(""),
        )
      }
      return @bridge.alternative(v_value, () => @bridge.value(""))
    })
    v_snapshot.val = @bridge.value((v_state : @bridge.V, v_user_id : @bridge.V) => {
      let v_threads : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_runs : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_buildings : @bridge.V = @bridge.invoke(v_visible_buildings.val, [
        v_state, v_user_id,
      ])
      let v_building_ids : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.call(v_buildings, "map", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
          ]),
        ],
      )
      v_threads.val = @bridge.call(@bridge.get(v_state, "threads"), "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.call(v_building_ids, "has", [
            @bridge.get(v_item, "buildingId"),
          ])
        }),
      ])
      let v_thread_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(v_threads.val, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
      ])
      v_runs.val = @bridge.call(@bridge.get(v_state, "runs"), "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "userId"), v_user_id),
            ),
            () => {
              @bridge.call(v_building_ids, "has", [
                @bridge.get(v_item, "buildingId"),
              ])
            },
          )
        }),
      ])
      let v_run_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(v_runs.val, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
      ])
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("snapshot")),
          (
            "runInbox",
            @bridge.object([
              ("path", @bridge.value("/miniapp/runs/inbox")),
              (
                "filters",
                @bridge.list([
                  @bridge.value("status"),
                  @bridge.value("owner"),
                  @bridge.value("buildingId"),
                  @bridge.value("asOfMs"),
                  @bridge.value("minAgeMs"),
                ]),
              ),
              (
                "preview",
                @bridge.get(
                  @bridge.invoke(@bridge.get(bindings, "runInbox"), [
                    v_state,
                    v_user_id,
                    @bridge.construct(@bridge.global("URLSearchParams"), [
                      @bridge.object([("limit", @bridge.value("5"))]),
                    ]),
                  ]),
                  "body",
                ),
              ),
            ]),
          ),
          (
            "conversationSearch",
            @bridge.object([
              ("path", @bridge.value("/miniapp/conversations/search")),
              ("queryRequired", @bridge.value(true)),
              (
                "filters",
                @bridge.list([
                  @bridge.value("buildingId"),
                  @bridge.value("actorId"),
                  @bridge.value("case"),
                ]),
              ),
            ]),
          ),
          ("userId", v_user_id),
          ("buildings", v_buildings),
          (
            "reviewPackets",
            @bridge.call(
              @bridge.call(v_buildings, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.invoke(@bridge.get(bindings, "reviewPacketAction"), [
                    v_item, v_user_id,
                  ])
                }),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
          (
            "profileEdits",
            @bridge.call(
              @bridge.call(v_buildings, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.invoke(@bridge.get(bindings, "profileEditAction"), [
                    v_item, v_user_id,
                  ])
                }),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
          (
            "placements",
            @bridge.call(@bridge.get(v_state, "placements"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.call(v_building_ids, "has", [
                  @bridge.get(v_item, "buildingId"),
                ])
              }),
            ]),
          ),
          (
            "agents",
            @bridge.call(@bridge.get(v_state, "agents"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_item, "buildingId")),
                  ),
                  () => {
                    @bridge.call(v_building_ids, "has", [
                      @bridge.get(v_item, "buildingId"),
                    ])
                  },
                )
              }),
            ]),
          ),
          ("threads", v_threads.val),
          (
            "messages",
            @bridge.call(@bridge.get(v_state, "messages"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.call(v_thread_ids, "has", [
                  @bridge.get(v_item, "threadId"),
                ])
              }),
            ]),
          ),
          ("runs", v_runs.val),
          (
            "auditEvents",
            @bridge.call(@bridge.get(v_state, "auditEvents"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "actorUserId"), v_user_id),
                  ),
                  () => {
                    @bridge.call(v_run_ids, "has", [
                      @bridge.get(v_item, "objectId"),
                    ])
                  },
                )
              }),
            ]),
          ),
        ]),
      ])
    })
    v_search_buildings.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_query : @bridge.V,
    ) => {
      let v_normalized : @bridge.V = @bridge.call(v_query, "toLowerCase", [])
      let v_results : @bridge.V = @bridge.call(
        @bridge.invoke(v_visible_buildings.val, [v_state, v_user_id]),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            return @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "visibility"),
                  @bridge.value("published"),
                ),
              ),
              () => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(v_normalized, @bridge.value("")),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.call(
                          @bridge.get(v_item, "title"),
                          "toLowerCase",
                          [],
                        ),
                        "includes",
                        [v_normalized],
                      )
                    },
                  ),
                  () => {
                    @bridge.call(@bridge.get(v_item, "tags"), "some", [
                      @bridge.value((v_tag : @bridge.V) => {
                        @bridge.call(
                          @bridge.call(v_tag, "toLowerCase", []),
                          "includes",
                          [v_normalized],
                        )
                      }),
                    ])
                  },
                )
              },
            )
          }),
        ],
      )
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("search-buildings")),
          ("query", v_query),
          ("results", v_results),
        ]),
      ])
    })
    v_create_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_id.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_body, "id"), () => {
          @bridge.get(v_body, "buildingId")
        }),
        () => {
          @bridge.value(
            "building-" +
            @bridge.text(
              @bridge.add(
                @bridge.get(@bridge.get(v_state, "buildings"), "length"),
                @bridge.value(1),
              ),
            ) +
            "",
          )
        },
      )
      if @bridge.truth(
          @bridge.call(@bridge.get(v_state, "buildings"), "some", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_id.val))
            }),
          ]),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(409),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("create-building")),
            ("reason", @bridge.value("building-exists")),
            ("id", v_id.val),
          ]),
        ])
      }
      let v_next : @bridge.V = @bridge.invoke(v_building.val, [
        v_id.val,
        @bridge.alternative(@bridge.get(v_body, "title"), () => {
          @bridge.value("New Agent Lab")
        }),
        @bridge.value("private_draft"),
        v_user_id,
        @bridge.alternative(@bridge.get(v_body, "primaryBookId"), () => {
          @bridge.value("book-" + @bridge.text(v_id.val) + "")
        }),
        @bridge.alternative(@bridge.get(v_body, "tags"), () => {
          @bridge.list([@bridge.value("agent"), @bridge.value("private")])
        }),
        @bridge.alternative(@bridge.get(v_body, "capabilities"), () => {
          @bridge.list([@bridge.value("query"), @bridge.value("create-agent")])
        }),
      ])
      @bridge.call(@bridge.get(v_state, "buildings"), "push", [v_next])
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_id.val,
        @bridge.value("building.created"),
        @bridge.value("Private building created locally."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("create-building")),
          ("building", v_next),
        ]),
      ])
    })
    v_place_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.value("policy-hall"),
      )
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_view.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("place-building")),
            ("reason", @bridge.value("building-not-visible")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      let v_next : @bridge.V = @bridge.invoke(v_placement.val, [
        @bridge.alternative(@bridge.get(v_body, "id"), () => {
          @bridge.value(
            "placement-" +
            @bridge.text(v_user_id) +
            "-" +
            @bridge.text(v_building_id.val) +
            "",
          )
        }),
        v_building_id.val,
        @bridge.alternative(@bridge.get(v_body, "layerId"), () => {
          @bridge.value("layer-personal-" + @bridge.text(v_user_id) + "")
        }),
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(@bridge.get(v_body, "x"), () => @bridge.value(12)),
        ]),
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(@bridge.get(v_body, "y"), () => @bridge.value(18)),
        ]),
      ])
      @bridge.put(
        v_state,
        "placements",
        @bridge.call(@bridge.get(v_state, "placements"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_next, "id"),
              ),
            )
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(v_state, "placements"), "push", [v_next])
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_building_id.val,
        @bridge.value("building.placed"),
        @bridge.value("Building placed locally."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("place-building")),
          ("placement", v_next),
        ]),
      ])
    })
    v_share_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_target_user_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.get(v_body, "id"),
      )
      v_target_user_id.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_body, "targetUserId"), () => {
          @bridge.get(v_body, "userId")
        }),
        () => @bridge.value("user-b"),
      )
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_edit.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(403),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("share-building")),
            ("reason", @bridge.value("building-not-editable")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_state, "users"), "some", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      v_target_user_id.val,
                    ),
                  )
                }),
              ]),
            ),
          ),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("share-building")),
            ("reason", @bridge.value("target-user-not-found")),
            ("targetUserId", v_target_user_id.val),
          ]),
        ])
      }
      @bridge.put(v_target, "visibility", @bridge.value("shared_private"))
      |> ignore
      @bridge.put(v_target, "ownerId", @bridge.value("org-a")) |> ignore
      @bridge.put(v_target, "updatedAtMs", @bridge.invoke(v_now.val, []))
      |> ignore
      @bridge.put(
        v_target,
        "version",
        @bridge.add(@bridge.get(v_target, "version"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_building_id.val,
        @bridge.value("building.shared"),
        @bridge.value(
          "Building shared locally with " +
          @bridge.text(v_target_user_id.val) +
          ".",
        ),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("share-building")),
          ("building", v_target),
          ("targetUserId", v_target_user_id.val),
        ]),
      ])
    })
    v_publish_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.get(v_body, "id"),
      )
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_edit.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(403),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("publish-building")),
            ("reason", @bridge.value("building-not-editable")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_target, "visibility"),
                @bridge.value("private_draft"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_target, "visibility"),
                  @bridge.value("shared_private"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(409),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("publish-building")),
            ("reason", @bridge.value("building-not-publishable")),
            ("buildingId", v_building_id.val),
            ("visibility", @bridge.get(v_target, "visibility")),
          ]),
        ])
      }
      @bridge.put(v_target, "visibility", @bridge.value("published")) |> ignore
      @bridge.put(
        v_target,
        "ownerId",
        @bridge.alternative(@bridge.get(v_target, "ownerId"), () => v_user_id),
      )
      |> ignore
      @bridge.put(v_target, "updatedAtMs", @bridge.invoke(v_now.val, []))
      |> ignore
      @bridge.put(
        v_target,
        "version",
        @bridge.add(@bridge.get(v_target, "version"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_building_id.val,
        @bridge.value("building.published"),
        @bridge.value("Building published to local town."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("publish-building")),
          ("building", v_target),
        ]),
      ])
    })
    v_archive_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.get(v_body, "id"),
      )
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_edit.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(403),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("archive-building")),
            ("reason", @bridge.value("building-not-editable")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      @bridge.put(v_target, "visibility", @bridge.value("archived")) |> ignore
      @bridge.put(v_target, "updatedAtMs", @bridge.invoke(v_now.val, []))
      |> ignore
      @bridge.put(
        v_target,
        "version",
        @bridge.add(@bridge.get(v_target, "version"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_building_id.val,
        @bridge.value("building.archived"),
        @bridge.value("Building archived locally."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("archive-building")),
          ("building", v_target),
        ]),
      ])
    })
    // Recovery is deliberately non-public, including for formerly published buildings.
    v_restore_visibility.val = @bridge.value((v_target : @bridge.V) => {
      return if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_target, "ownerId"),
              @bridge.value("org-a"),
            ),
          ),
        ) {
        @bridge.value("shared_private")
      } else {
        @bridge.value("private_draft")
      }
    })
    v_archived_buildings.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_query : @bridge.V,
    ) => {
      let v_normalized : @bridge.V = @bridge.call(
        @bridge.call(v_query, "trim", []),
        "toLowerCase",
        [],
      )
      let v_results : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(@bridge.get(v_state, "buildings"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "visibility"),
                      @bridge.value("archived"),
                    ),
                  ),
                  () => @bridge.invoke(v_can_edit.val, [v_item, v_user_id]),
                )
              }),
            ]),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_normalized)),
                  () => {
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.list([@bridge.get(v_item, "id")]),
                          @bridge.list([@bridge.get(v_item, "title")]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.get(v_item, "tags"),
                          ]),
                        ]),
                      ),
                      "some",
                      [
                        @bridge.value((v_value : @bridge.V) => {
                          @bridge.call(
                            @bridge.call(v_value, "toLowerCase", []),
                            "includes",
                            [v_normalized],
                          )
                        }),
                      ],
                    )
                  },
                )
              }),
            ],
          ),
          "sort",
          [
            @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
              @bridge.alternative(
                @bridge.value(
                  @bridge.number(@bridge.get(v_right, "updatedAtMs")) -
                  @bridge.number(@bridge.get(v_left, "updatedAtMs")),
                ),
                () => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_left, "id"),
                          @bridge.get(v_right, "id"),
                          "<",
                        ),
                      ),
                    ) {
                    @bridge.value(-@bridge.number(@bridge.value(1)))
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_left, "id"),
                          @bridge.get(v_right, "id"),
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
          ],
        ),
        "map",
        [
          @bridge.value((v_item : @bridge.V) => {
            let v_thread_ids : @bridge.V = @bridge.construct(
              @bridge.global("Set"),
              [
                @bridge.call(
                  @bridge.call(@bridge.get(v_state, "threads"), "filter", [
                    @bridge.value((v_thread : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_thread, "buildingId"),
                          @bridge.get(v_item, "id"),
                        ),
                      )
                    }),
                  ]),
                  "map",
                  [
                    @bridge.value((v_thread : @bridge.V) => {
                      @bridge.get(v_thread, "id")
                    }),
                  ],
                ),
              ],
            )
            return @bridge.object([
              ("building", v_item),
              (
                "restoreVisibility",
                @bridge.invoke(v_restore_visibility.val, [v_item]),
              ),
              (
                "reviewPacket",
                @bridge.invoke(@bridge.get(bindings, "reviewPacketAction"), [
                  v_item, v_user_id,
                ]),
              ),
              (
                "profileEdit",
                @bridge.invoke(@bridge.get(bindings, "profileEditAction"), [
                  v_item, v_user_id,
                ]),
              ),
              (
                "retained",
                @bridge.object([
                  (
                    "placements",
                    @bridge.get(
                      @bridge.call(
                        @bridge.get(v_state, "placements"),
                        "filter",
                        [
                          @bridge.value((v_entry : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_entry, "buildingId"),
                                @bridge.get(v_item, "id"),
                              ),
                            )
                          }),
                        ],
                      ),
                      "length",
                    ),
                  ),
                  (
                    "agents",
                    @bridge.get(
                      @bridge.call(@bridge.get(v_state, "agents"), "filter", [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "buildingId"),
                              @bridge.get(v_item, "id"),
                            ),
                          )
                        }),
                      ]),
                      "length",
                    ),
                  ),
                  ("threads", @bridge.get(v_thread_ids, "size")),
                  (
                    "messages",
                    @bridge.get(
                      @bridge.call(@bridge.get(v_state, "messages"), "filter", [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.call(v_thread_ids, "has", [
                            @bridge.get(v_entry, "threadId"),
                          ])
                        }),
                      ]),
                      "length",
                    ),
                  ),
                  (
                    "runs",
                    @bridge.get(
                      @bridge.call(@bridge.get(v_state, "runs"), "filter", [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "buildingId"),
                              @bridge.get(v_item, "id"),
                            ),
                          )
                        }),
                      ]),
                      "length",
                    ),
                  ),
                ]),
              ),
            ])
          }),
        ],
      )
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("archived-buildings")),
          ("userId", v_user_id),
          ("query", v_query),
          ("results", v_results),
        ]),
      ])
    })
    v_restore_building.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_expected_version : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.get(v_body, "buildingId")
      v_expected_version.val = @bridge.get(v_body, "expectedVersion")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_building_id.val)),
                    @bridge.value("string"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_building_id.val, "trim", [])),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      v_expected_version.val,
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(v_expected_version.val, @bridge.value(1), "<"),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(400),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("restore-building")),
            ("reason", @bridge.value("building-id-and-version-required")),
          ]),
        ])
      }
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_edit.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("restore-building")),
            ("reason", @bridge.value("building-not-editable")),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_target, "visibility"),
              @bridge.value("archived"),
            ),
          ),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(409),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("restore-building")),
            ("reason", @bridge.value("building-not-archived")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_target, "version"),
              v_expected_version.val,
            ),
          ),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(409),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("restore-building")),
            ("reason", @bridge.value("building-version-changed")),
            ("buildingId", v_building_id.val),
            ("currentVersion", @bridge.get(v_target, "version")),
          ]),
        ])
      }
      @bridge.put(
        v_target,
        "visibility",
        @bridge.invoke(v_restore_visibility.val, [v_target]),
      )
      |> ignore
      @bridge.put(v_target, "updatedAtMs", @bridge.invoke(v_now.val, []))
      |> ignore
      @bridge.put(
        v_target,
        "version",
        @bridge.add(@bridge.get(v_target, "version"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("building"),
        v_building_id.val,
        @bridge.value("building.restored"),
        @bridge.value(
          "Archived building restored locally as " +
          @bridge.text(@bridge.get(v_target, "visibility")) +
          "; retained history preserved.",
        ),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("restore-building")),
          ("building", v_target),
        ]),
      ])
    })
    v_create_agent.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_id.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_body, "id"), () => {
          @bridge.get(v_body, "agentId")
        }),
        () => {
          @bridge.value(
            "agent-" +
            @bridge.text(
              @bridge.add(
                @bridge.get(@bridge.get(v_state, "agents"), "length"),
                @bridge.value(1),
              ),
            ) +
            "",
          )
        },
      )
      if @bridge.truth(
          @bridge.call(@bridge.get(v_state, "agents"), "some", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_id.val))
            }),
          ]),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(409),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("create-agent")),
            ("reason", @bridge.value("agent-exists")),
            ("id", v_id.val),
          ]),
        ])
      }
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.null_value,
      )
      if @bridge.truth(v_building_id.val) {
        let v_target : @bridge.V = @bridge.call(
          @bridge.get(v_state, "buildings"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_can_edit.val, [v_target, v_user_id]),
                ),
              )
            }),
          ) {
          return @bridge.invoke(v_json.val, [
            @bridge.value(403),
            @bridge.object([
              ("ok", @bridge.value(false)),
              ("kind", @bridge.value("create-agent")),
              ("reason", @bridge.value("building-not-editable")),
              ("buildingId", v_building_id.val),
            ]),
          ])
        }
      }
      let v_agent : @bridge.V = @bridge.object([
        ("id", v_id.val),
        (
          "displayName",
          @bridge.alternative(@bridge.get(v_body, "displayName"), () => {
            @bridge.value("Local Agent")
          }),
        ),
        ("ownerId", v_user_id),
        ("buildingId", v_building_id.val),
        (
          "capabilities",
          @bridge.alternative(@bridge.get(v_body, "capabilities"), () => {
            @bridge.list([@bridge.value("answer")])
          }),
        ),
        ("version", @bridge.value(1)),
      ])
      @bridge.call(@bridge.get(v_state, "agents"), "push", [v_agent]) |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("agent"),
        v_id.val,
        @bridge.value("agent.created"),
        @bridge.value("Agent created locally."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("create-agent")),
          ("agent", v_agent),
        ]),
      ])
    })
    v_send_chat.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
    ) => {
      let v_building_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_thread_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_run_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_message_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_building_id.val = @bridge.alternative(
        @bridge.get(v_body, "buildingId"),
        () => @bridge.value("policy-hall"),
      )
      let v_target : @bridge.V = @bridge.call(
        @bridge.get(v_state, "buildings"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_building_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_can_view.val, [v_target, v_user_id]),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", @bridge.value("chat-send")),
            ("reason", @bridge.value("building-not-visible")),
            ("buildingId", v_building_id.val),
          ]),
        ])
      }
      v_thread_id.val = @bridge.alternative(@bridge.get(v_body, "threadId"), () => {
        @bridge.value("thread-" + @bridge.text(v_building_id.val) + "")
      })
      v_run_id.val = @bridge.alternative(@bridge.get(v_body, "runId"), () => {
        @bridge.value(
          "run-" +
          @bridge.text(v_thread_id.val) +
          "-" +
          @bridge.text(
            @bridge.add(
              @bridge.get(@bridge.get(v_state, "runs"), "length"),
              @bridge.value(1),
            ),
          ) +
          "",
        )
      })
      v_message_id.val = @bridge.alternative(@bridge.get(v_body, "messageId"), () => {
        @bridge.value(
          "msg-" +
          @bridge.text(v_thread_id.val) +
          "-" +
          @bridge.text(
            @bridge.add(
              @bridge.get(@bridge.get(v_state, "messages"), "length"),
              @bridge.value(1),
            ),
          ) +
          "",
        )
      })
      let mut v_thread : @bridge.V = @bridge.call(
        @bridge.get(v_state, "threads"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_thread_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
        ({
          v_thread = @bridge.object([
            ("id", v_thread_id.val),
            ("buildingId", v_building_id.val),
            (
              "title",
              @bridge.value(
                "" + @bridge.text(@bridge.get(v_target, "title")) + " chat",
              ),
            ),
            ("messageCount", @bridge.value(0)),
            ("unreadCount", @bridge.value(0)),
            ("version", @bridge.value(1)),
          ])
          v_thread
        })
        |> ignore
        @bridge.call(@bridge.get(v_state, "threads"), "push", [v_thread])
        |> ignore
      }
      @bridge.put(
        v_thread,
        "messageCount",
        @bridge.add(@bridge.get(v_thread, "messageCount"), @bridge.value(1)),
      )
      |> ignore
      @bridge.put(
        v_thread,
        "unreadCount",
        @bridge.add(@bridge.get(v_thread, "unreadCount"), @bridge.value(1)),
      )
      |> ignore
      @bridge.call(@bridge.get(v_state, "messages"), "push", [
        @bridge.object([
          ("id", v_message_id.val),
          ("threadId", v_thread_id.val),
          ("actorId", v_user_id),
          ("actorLabel", @bridge.value("user")),
          (
            "body",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_body, "body"), () => {
                @bridge.get(v_body, "message")
              }),
              () => @bridge.value("Ask local agent."),
            ),
          ),
          ("createdAtMs", @bridge.invoke(v_now.val, [])),
          ("version", @bridge.value(1)),
        ]),
      ])
      |> ignore
      let v_run : @bridge.V = @bridge.object([
        ("id", v_run_id.val),
        ("userId", v_user_id),
        ("buildingId", v_building_id.val),
        ("bookId", @bridge.get(v_target, "primaryBookId")),
        (
          "agentId",
          @bridge.alternative(@bridge.get(v_body, "agentId"), () => {
            @bridge.null_value
          }),
        ),
        ("threadId", v_thread_id.val),
        ("status", @bridge.value("waiting_review")),
        (
          "summary",
          @bridge.alternative(@bridge.get(v_body, "answerSummary"), () => {
            @bridge.value("Local answer waiting for review.")
          }),
        ),
        ("createdAtMs", @bridge.invoke(v_now.val, [])),
        ("updatedAtMs", @bridge.invoke(v_now.val, [])),
        ("version", @bridge.value(1)),
      ])
      @bridge.call(@bridge.get(v_state, "runs"), "push", [v_run]) |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("run"),
        v_run_id.val,
        @bridge.value("chat.sent"),
        @bridge.value("Chat message recorded for reviewable agent run."),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", @bridge.value("chat-send")),
          ("thread", v_thread),
          ("run", v_run),
        ]),
      ])
    })
    v_update_run.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_body : @bridge.V,
      v_status : @bridge.V,
      v_action : @bridge.V,
    ) => {
      let v_run_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_run_id.val = @bridge.alternative(@bridge.get(v_body, "runId"), () => {
        @bridge.get(v_body, "id")
      })
      let v_run : @bridge.V = @bridge.call(
        @bridge.get(v_state, "runs"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), v_run_id.val),
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_run))) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(404),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", v_action),
            ("reason", @bridge.value("run-not-found")),
            ("runId", v_run_id.val),
          ]),
        ])
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(@bridge.get(v_run, "userId"), v_user_id)),
        ) {
        return @bridge.invoke(v_json.val, [
          @bridge.value(403),
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("kind", v_action),
            ("reason", @bridge.value("run-not-owned")),
            ("runId", v_run_id.val),
          ]),
        ])
      }
      @bridge.put(v_run, "status", v_status) |> ignore
      @bridge.put(
        v_run,
        "summary",
        @bridge.alternative(@bridge.get(v_body, "summary"), () => {
          @bridge.get(v_run, "summary")
        }),
      )
      |> ignore
      @bridge.put(v_run, "updatedAtMs", @bridge.invoke(v_now.val, [])) |> ignore
      @bridge.put(
        v_run,
        "version",
        @bridge.add(@bridge.get(v_run, "version"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_audit.val, [
        v_state,
        v_user_id,
        @bridge.value("run"),
        v_run_id.val,
        v_action,
        @bridge.get(v_run, "summary"),
      ])
      |> ignore
      return @bridge.invoke(v_ok.val, [
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("kind", v_action),
          ("run", v_run),
        ]),
      ])
    })
    v_visible_buildings.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
    ) => {
      return @bridge.call(@bridge.get(v_state, "buildings"), "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.invoke(v_can_view.val, [v_item, v_user_id])
        }),
      ])
    })
    v_can_view.val = @bridge.value((
      v_building : @bridge.V,
      v_user_id : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "visibility"),
              @bridge.value("archived"),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      return @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_building, "visibility"),
                @bridge.value("published"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_building, "ownerId"), v_user_id),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_building, "ownerId"),
                @bridge.value("org-a"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "ownerId"),
              @bridge.value("system"),
            ),
          )
        },
      )
    })
    v_can_edit.val = @bridge.value((
      v_building : @bridge.V,
      v_user_id : @bridge.V,
    ) => {
      return @bridge.alternative(
        @bridge.value(
          @bridge.equal(@bridge.get(v_building, "ownerId"), v_user_id),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "ownerId"),
              @bridge.value("org-a"),
            ),
          )
        },
      )
    })
    v_audit.val = @bridge.value((
      v_state : @bridge.V,
      v_user_id : @bridge.V,
      v_object_kind : @bridge.V,
      v_object_id : @bridge.V,
      v_action : @bridge.V,
      v_summary : @bridge.V,
    ) => {
      @bridge.call(@bridge.get(v_state, "auditEvents"), "push", [
        @bridge.object([
          (
            "id",
            @bridge.value(
              "audit-" +
              @bridge.text(
                @bridge.add(
                  @bridge.get(@bridge.get(v_state, "auditEvents"), "length"),
                  @bridge.value(1),
                ),
              ) +
              "",
            ),
          ),
          ("actorUserId", v_user_id),
          ("objectKind", v_object_kind),
          ("objectId", v_object_id),
          ("action", v_action),
          ("summary", v_summary),
          ("createdAtMs", @bridge.invoke(v_now.val, [])),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
    v_read_json.val = @bridge.value((v_req : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_req, "method"),
                  @bridge.value("GET"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_req, "method"),
                    @bridge.value("HEAD"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.object([])
        }
        let v_chunks : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Array"), "fromAsync", [v_req]),
        )
        let v_text : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(@bridge.global("Buffer"), "concat", [v_chunks]),
            "toString",
            [@bridge.value("utf8")],
          ),
          "trim",
          [],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
          return @bridge.object([])
        }
        match
          @bridge.attempt(() => {
            return Some(@bridge.call(@bridge.global("JSON"), "parse", [v_text]))
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.object([])
        }
        @bridge.missing
      })
    })
    v_set_cors.val = @bridge.value((v_res : @bridge.V) => {
      @bridge.call(v_res, "setHeader", [
        @bridge.value("Access-Control-Allow-Origin"),
        @bridge.value("*"),
      ])
      |> ignore
      @bridge.call(v_res, "setHeader", [
        @bridge.value("Access-Control-Allow-Methods"),
        @bridge.value("GET,POST,OPTIONS"),
      ])
      |> ignore
      @bridge.call(v_res, "setHeader", [
        @bridge.value("Access-Control-Allow-Headers"),
        @bridge.value("content-type,x-miniapp-session"),
      ])
      |> ignore
      @bridge.missing
    })
    v_send_json.val = @bridge.value((
      v_res : @bridge.V,
      v_status : @bridge.V,
      v_body : @bridge.V,
    ) => {
      @bridge.call(v_res, "writeHead", [
        v_status,
        @bridge.object([
          ("content-type", @bridge.value("application/json; charset=utf-8")),
        ]),
      ])
      |> ignore
      @bridge.call(v_res, "end", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_body]),
      ])
      |> ignore
      @bridge.missing
    })
    v_ok.val = @bridge.value((v_body : @bridge.V) => {
      return @bridge.invoke(v_json.val, [@bridge.value(200), v_body])
    })
    v_json.val = @bridge.value((v_status : @bridge.V, v_body : @bridge.V) => {
      return @bridge.object([("status", v_status), ("body", v_body)])
    })
    v_load_state.val = @bridge.value((
      v_state_path : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_reset_state : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      let v_resolved : @bridge.V = @bridge.call(
        @bridge.get(bindings, "path"),
        "resolve",
        [v_state_path],
      )
      if @bridge.truth(
          @bridge.and_then(v_reset_state, () => {
            @bridge.call(@bridge.get(bindings, "fs"), "existsSync", [v_resolved])
          }),
        ) {
        @bridge.call(@bridge.get(bindings, "fs"), "unlinkSync", [v_resolved])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(bindings, "fs"), "existsSync", [
                v_resolved,
              ]),
            ),
          ),
        ) {
        return @bridge.invoke(v_initial_state.val, [])
      }
      let v_loaded : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
          v_resolved,
          @bridge.value("utf8"),
        ]),
      ])
      let v_state : @bridge.V = @bridge.invoke(v_initial_state.val, [])
      for item_23652 in @bridge.entries(v_durable_keys.val) {
        let v_key : @bridge.V = item_23652
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_loaded, @bridge.text(v_key)),
            ]),
          ) {
          @bridge.put(
            v_state,
            @bridge.text(v_key),
            @bridge.get(v_loaded, @bridge.text(v_key)),
          )
          |> ignore
        }
      }
      return v_state
    })
    v_save_state.val = @bridge.value((
      v_state_path : @bridge.V,
      v_state : @bridge.V,
    ) => {
      let v_resolved : @bridge.V = @bridge.call(
        @bridge.get(bindings, "path"),
        "resolve",
        [v_state_path],
      )
      @bridge.call(@bridge.get(bindings, "fs"), "mkdirSync", [
        @bridge.call(@bridge.get(bindings, "path"), "dirname", [v_resolved]),
        @bridge.object([("recursive", @bridge.value(true))]),
      ])
      |> ignore
      let v_tmp_path : @bridge.V = @bridge.value(
        "" +
        @bridge.text(v_resolved) +
        "." +
        @bridge.text(@bridge.get(@bridge.global("process"), "pid")) +
        ".tmp",
      )
      @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
        v_tmp_path,
        @bridge.add(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.invoke(v_serialize_state.val, [v_state]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
          @bridge.value("\n"),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "fs"), "renameSync", [
        v_tmp_path, v_resolved,
      ])
      |> ignore
      @bridge.missing
    })
    v_serialize_state.val = @bridge.value((v_state : @bridge.V) => {
      let v_output : @bridge.V = @bridge.object([
        ("version", @bridge.value(1)),
        ("savedAtMs", @bridge.invoke(v_now.val, [])),
      ])
      for item_24182 in @bridge.entries(v_durable_keys.val) {
        let v_key : @bridge.V = item_24182
        @bridge.put(
          v_output,
          @bridge.text(v_key),
          @bridge.get(v_state, @bridge.text(v_key)),
        )
        |> ignore
      }
      return v_output
    })
    v_smoke.val = @bridge.value((v_port : @bridge.V, arg_1 : @bridge.V) => {
      @bridge.promise(() => {
        let v_state_path : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_effective_state_path : @bridge.V = @bridge.alternative(
          v_state_path,
          () => {
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.checked_call(@bridge.get(bindings, "os"), "tmpdir", []),
              @bridge.value(
                "moontown-miniapp-local-backend-smoke-" +
                @bridge.text(@bridge.get(@bridge.global("process"), "pid")) +
                "-" +
                @bridge.text(@bridge.checked_invoke(v_now.val, [])) +
                ".json",
              ),
            ])
          },
        )
        let v_smoke_building_id : @bridge.V = @bridge.value(
          "smoke-persisted-building-" +
          @bridge.text(@bridge.get(@bridge.global("process"), "pid")) +
          "-" +
          @bridge.text(@bridge.checked_invoke(v_now.val, [])) +
          "",
        )
        let v_archive_building_id : @bridge.V = @bridge.value(
          "" + @bridge.text(v_smoke_building_id) + "-archive",
        )
        let v_server : @bridge.V = @bridge.checked_invoke(v_create_server.val, [
          @bridge.checked_invoke(v_load_state.val, [
            v_effective_state_path,
            @bridge.value(!@bridge.truth(v_state_path)),
          ]),
          @bridge.value((v_state : @bridge.V) => {
            @bridge.invoke(v_save_state.val, [v_effective_state_path, v_state])
          }),
        ])
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.call(v_server, "listen", [
                v_port,
                @bridge.value("127.0.0.1"),
                v_resolve,
              ])
            }),
          ]),
        )
        |> ignore
        let v_base : @bridge.V = @bridge.value(
          "http://127.0.0.1:" + @bridge.text(v_port) + "",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let v_login : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/auth/dev-login",
                ),
                @bridge.object([("userId", @bridge.value("user-a"))]),
              ]),
            )
            let v_session_id : @bridge.V = @bridge.get(
              @bridge.get(v_login, "session"),
              "id",
            )
            let v_snapshot_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_get.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/town/snapshot",
                ),
                @bridge.object([("x-miniapp-session", v_session_id)]),
              ]),
            )
            let v_created : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value("" + @bridge.text(v_base) + "/miniapp/buildings"),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("id", v_smoke_building_id),
                  ("title", @bridge.value("Smoke Persisted Building")),
                  (
                    "tags",
                    @bridge.list([
                      @bridge.value("smoke"),
                      @bridge.value("local"),
                    ]),
                  ),
                ]),
              ]),
            )
            let v_archive_created : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value("" + @bridge.text(v_base) + "/miniapp/buildings"),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("id", v_archive_building_id),
                  ("title", @bridge.value("Smoke Archived Building")),
                  (
                    "tags",
                    @bridge.list([
                      @bridge.value("smoke"),
                      @bridge.value("archive"),
                    ]),
                  ),
                ]),
              ]),
            )
            let v_archived : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/buildings/archive",
                ),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("buildingId", v_archive_building_id),
                ]),
              ]),
            )
            let v_user_a_archived_snapshot : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_get.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/town/snapshot",
                ),
                @bridge.object([("x-miniapp-session", v_session_id)]),
              ]),
            )
            let v_archived_hidden : @bridge.V = @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.get(v_user_a_archived_snapshot, "buildings"),
                  "some",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "id"),
                          v_archive_building_id,
                        ),
                      )
                    }),
                  ],
                ),
              ),
            )
            let v_shared : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/buildings/share",
                ),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("buildingId", v_smoke_building_id),
                  ("targetUserId", @bridge.value("user-b")),
                ]),
              ]),
            )
            let v_user_b_shared_snapshot : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_get.val, [
                @bridge.value(
                  "" +
                  @bridge.text(v_base) +
                  "/miniapp/town/snapshot?userId=user-b",
                ),
              ]),
            )
            let v_shared_visible : @bridge.V = @bridge.checked_call(
              @bridge.get(v_user_b_shared_snapshot, "buildings"),
              "some",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      v_smoke_building_id,
                    ),
                  )
                }),
              ],
            )
            let v_published : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/buildings/publish",
                ),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("buildingId", v_smoke_building_id),
                ]),
              ]),
            )
            let v_user_b_login : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/auth/dev-login",
                ),
                @bridge.object([("userId", @bridge.value("user-b"))]),
              ]),
            )
            let v_user_b_search : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_get.val, [
                @bridge.value(
                  "" +
                  @bridge.text(v_base) +
                  "/miniapp/buildings/search?query=smoke",
                ),
                @bridge.object([
                  (
                    "x-miniapp-session",
                    @bridge.get(@bridge.get(v_user_b_login, "session"), "id"),
                  ),
                ]),
              ]),
            )
            let v_chat : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post.val, [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/miniapp/buildings/query",
                ),
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("buildingId", @bridge.value("private-lab")),
                  ("threadId", @bridge.value("thread-private-lab")),
                  ("runId", @bridge.value("run-smoke-chat")),
                  ("messageId", @bridge.value("msg-smoke-chat")),
                  ("body", @bridge.value("Smoke test chat.")),
                ]),
              ]),
            )
            let v_reloaded : @bridge.V = @bridge.checked_invoke(
              v_load_state.val,
              [v_effective_state_path],
            )
            let v_persisted : @bridge.V = @bridge.checked_call(
              @bridge.get(v_reloaded, "buildings"),
              "some",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      v_smoke_building_id,
                    ),
                  )
                }),
              ],
            )
            let v_discoverable : @bridge.V = @bridge.checked_call(
              @bridge.get(v_user_b_search, "results"),
              "some",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      v_smoke_building_id,
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.value(
                                          !@bridge.truth(
                                            @bridge.get(v_login, "ok"),
                                          ),
                                        ),
                                        () => {
                                          @bridge.value(
                                            !@bridge.truth(
                                              @bridge.get(
                                                v_snapshot_response, "ok",
                                              ),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          !@bridge.truth(
                                            @bridge.get(v_created, "ok"),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.get(v_archive_created, "ok"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.get(v_archived, "ok"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(v_archived_hidden),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_shared, "ok")),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(!@bridge.truth(v_shared_visible))
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_published, "ok")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_user_b_login, "ok")),
                          )
                        },
                      ),
                      () => @bridge.value(!@bridge.truth(v_discoverable)),
                    ),
                    () => {
                      @bridge.value(!@bridge.truth(@bridge.get(v_chat, "ok")))
                    },
                  ),
                  () => @bridge.value(!@bridge.truth(v_persisted)),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("miniapp local backend smoke failed"),
                  ]),
                ),
              )
            }
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.value(
                "miniapp-local-backend-smoke=ok port=" +
                @bridge.text(v_port) +
                " buildings=" +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(v_snapshot_response, "buildings"),
                    "length",
                  ),
                ) +
                " created=" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_created, "building"), "id"),
                ) +
                " archived=" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_archived, "building"), "id"),
                ) +
                " archivedHidden=" +
                @bridge.text(v_archived_hidden) +
                " shared=" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_shared, "building"), "id"),
                ) +
                " sharedVisible=" +
                @bridge.text(v_shared_visible) +
                " published=" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_published, "building"), "id"),
                ) +
                " discoverable=" +
                @bridge.text(v_discoverable) +
                " persisted=" +
                @bridge.text(v_persisted) +
                " run=" +
                @bridge.text(@bridge.get(@bridge.get(v_chat, "run"), "id")) +
                "",
              ),
            ])
            |> ignore
            None
          })
          @bridge.resolve(
            @bridge.checked_construct(@bridge.global("Promise"), [
              @bridge.value((v_resolve : @bridge.V) => {
                @bridge.call(v_server, "close", [v_resolve])
              }),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_state_path)), () => {
                @bridge.checked_call(
                  @bridge.get(bindings, "fs"),
                  "existsSync",
                  [v_effective_state_path],
                )
              }),
            ) {
            @bridge.checked_call(@bridge.get(bindings, "fs"), "unlinkSync", [
              v_effective_state_path,
            ])
            |> ignore
          }
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    })
    v_get.val = @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
      @bridge.promise(() => {
        let v_headers : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.object([])
        })
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_url,
            @bridge.object([("headers", v_headers)]),
          ]),
        )
        return @bridge.checked_call(v_response, "json", [])
      })
    })
    v_post.val = @bridge.value((v_url : @bridge.V, v_body : @bridge.V) => {
      @bridge.promise(() => {
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_url,
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "headers",
                @bridge.object([
                  ("content-type", @bridge.value("application/json")),
                ]),
              ),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_body,
                ]),
              ),
            ]),
          ]),
        )
        return @bridge.checked_call(v_response, "json", [])
      })
    })
    v_default_port.val = @bridge.value(18191)
    v_durable_keys.val = @bridge.list([
      @bridge.value("users"),
      @bridge.value("buildings"),
      @bridge.value("placements"),
      @bridge.value("agents"),
      @bridge.value("threads"),
      @bridge.value("messages"),
      @bridge.value("runs"),
      @bridge.value("auditEvents"),
    ])
    v_now.val = @bridge.value(() => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    if @bridge.truth(
        @bridge.and_then(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "argv"),
            @bridge.text(@bridge.value(1)),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(bindings, "meta"), "url"),
                @bridge.get(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "pathToFileURL"),
                    [
                      @bridge.checked_call(
                        @bridge.get(bindings, "path"),
                        "resolve",
                        [
                          @bridge.get(
                            @bridge.get(@bridge.global("process"), "argv"),
                            @bridge.text(@bridge.value(1)),
                          ),
                        ],
                      ),
                    ],
                  ),
                  "href",
                ),
              ),
            )
          },
        ),
      ) {
      let v_args : @bridge.V = @bridge.checked_invoke(v_parse_args.val, [
        @bridge.checked_call(
          @bridge.get(@bridge.global("process"), "argv"),
          "slice",
          [@bridge.value(2)],
        ),
      ])
      if @bridge.truth(@bridge.get(v_args, "smoke")) {
        @bridge.resolve(
          @bridge.checked_invoke(v_smoke.val, [
            @bridge.get(v_args, "port"),
            if @bridge.truth(@bridge.get(v_args, "statePathExplicit")) {
              @bridge.get(v_args, "statePath")
            } else {
              @bridge.value("")
            },
          ]),
        )
        |> ignore
      } else {
        let v_state_path : Ref[@bridge.V] = Ref(@bridge.missing)
        v_state_path.val = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "resolve",
          [@bridge.get(v_args, "statePath")],
        )
        let v_state : @bridge.V = @bridge.checked_invoke(v_load_state.val, [
          v_state_path.val,
          @bridge.get(v_args, "resetState"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_create_server.val, [
            v_state,
            @bridge.value((v_next_state : @bridge.V) => {
              @bridge.invoke(v_save_state.val, [v_state_path.val, v_next_state])
            }),
          ]),
          "listen",
          [
            @bridge.get(v_args, "port"),
            @bridge.value("127.0.0.1"),
            @bridge.value(() => {
              @bridge.call(@bridge.global("console"), "log", [
                @bridge.value(
                  "moontown-miniapp-local-backend=http://127.0.0.1:" +
                  @bridge.text(@bridge.get(v_args, "port")) +
                  "",
                ),
              ])
              |> ignore
              @bridge.call(@bridge.global("console"), "log", [
                @bridge.add(
                  @bridge.value(
                    "wechat-devtools-backendBaseUrl=http://127.0.0.1:",
                  ),
                  @bridge.get(v_args, "port"),
                ),
              ])
              |> ignore
              @bridge.call(@bridge.global("console"), "log", [
                @bridge.add(
                  @bridge.value("moontown-miniapp-local-state="),
                  v_state_path.val,
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
      }
    }
    @bridge.object([
      ("initialState", v_initial_state.val),
      ("createServer", v_create_server.val),
      ("routeRequest", v_route_request.val),
      ("loadState", v_load_state.val),
      ("saveState", v_save_state.val),
    ])
  })
}
