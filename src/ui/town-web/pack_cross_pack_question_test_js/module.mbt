///|
/// src/ui/rabbita-town/pack_cross_pack_question.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_make_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sources_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wire : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reply : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_complete_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill_question : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
  v_make_state.val = @bridge.value(() => {
    return @bridge.object([
      (
        "capabilities",
        @bridge.call(
          @bridge.list([@bridge.value("one"), @bridge.value("two")]),
          "map",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.object([
                ("pack_id", v_id),
                ("display_name", v_id),
                (
                  "intake_operation_ids",
                  @bridge.list([@bridge.value("intake")]),
                ),
              ])
            }),
          ],
        ),
      ),
      (
        "lifecycles",
        @bridge.call(
          @bridge.list([@bridge.value("one"), @bridge.value("two")]),
          "map",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.object([
                ("pack_id", v_id),
                ("stage", @bridge.value("projecting")),
              ])
            }),
          ],
        ),
      ),
      ("candidates", @bridge.list([])),
      (
        "projections",
        @bridge.call(
          @bridge.list([@bridge.value("one"), @bridge.value("two")]),
          "map",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.object([
                ("pack_id", v_id),
                ("product_id", v_id),
                ("version", @bridge.value("1.0.0")),
                ("generated_at", @bridge.value("2026-10-13")),
                (
                  "subjects",
                  @bridge.list([
                    @bridge.object([
                      ("subject_ref", @bridge.value("observations/signal.json")),
                      ("schema_id", @bridge.value("observation.v1")),
                      (
                        "title",
                        @bridge.value("" + @bridge.text(v_id) + " signal"),
                      ),
                      (
                        "summary",
                        @bridge.value(
                          "<script>" +
                          @bridge.text(v_id) +
                          " literal source</script>",
                        ),
                      ),
                      ("lifecycle_state", @bridge.value("pending")),
                      (
                        "evidence_refs",
                        @bridge.list([@bridge.value("evidence/shared.json")]),
                      ),
                      ("operation_ids", @bridge.list([])),
                    ]),
                  ]),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
  v_complete_draft.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_make_state.val, [])
    })
    let v_draft : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "appendQuestionSources"),
      [
        @bridge.invoke(@bridge.get(bindings, "newQuestionDraft"), []),
        @bridge.invoke(v_sources_of.val, [v_state]),
      ],
    )
    @bridge.put(
      v_draft,
      "question",
      @bridge.value("Could different contexts explain the recurring signal?"),
    )
    |> ignore
    @bridge.put(
      v_draft,
      "scope",
      @bridge.value(
        "Compare the two local observations before proposing a narrow experiment.",
      ),
    )
    |> ignore
    @bridge.put(
      v_draft,
      "rejection_test",
      @bridge.value(
        "Reject if the owners show the same effect under matched conditions.",
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_draft, "rows"), "forEach", [
      @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
        @bridge.call(@bridge.global("Object"), "assign", [
          v_row,
          @bridge.object([
            (
              "role",
              if @bridge.truth(v_index) {
                @bridge.value("challenges")
              } else {
                @bridge.value("supports")
              },
            ),
            (
              "connection",
              @bridge.value(
                "An operator interpretation of source " +
                @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                "",
              ),
            ),
            (
              "conditions",
              if @bridge.truth(v_index) {
                @bridge.value("Date unknown; population B")
              } else {
                @bridge.value("October; population A")
              },
            ),
          ]),
        ])
      }),
    ])
    |> ignore
    return v_draft
  })
  // Runs actual mounted builders/handlers with a minimal event DOM, not a browser.
  v_dom.val = @bridge.value(() => {
    let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : Ref[@bridge.V] = Ref(@bridge.missing)
    v__node.val = @bridge.factory(arguments => {
      let instance_7520 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_7520,
        "append",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            for item_7761 in @bridge.entries(v_nodes) {
              let v_node : @bridge.V = item_7761
              @bridge.call(@bridge.get(instance_7520, "children"), "push", [
                v_node,
              ])
              |> ignore
              @bridge.put(v_node, "parent", instance_7520) |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_7520, "tagName"),
                        @bridge.value("select"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_7520, "value")),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  instance_7520,
                  "value",
                  @bridge.get(v_node, "value"),
                )
                |> ignore
              }
            }
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            @bridge.put(instance_7520, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_7520,
              "append",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_nodes]),
              ]),
            )
            |> ignore
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "setAttribute",
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_7520, @bridge.text(v_name), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_7520, "events"),
            @bridge.text(v_type),
            v_fn,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "remove",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(instance_7520, "parent")) {
            @bridge.put(
              @bridge.get(instance_7520, "parent"),
              "children",
              @bridge.call(
                @bridge.get(@bridge.get(instance_7520, "parent"), "children"),
                "filter",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_node, instance_7520))
                  }),
                ],
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "showModal",
        @bridge.value(() => {
          @bridge.put(instance_7520, "open", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_7520, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_7520,
        "fire",
        @bridge.value((v_type : @bridge.V) => {
          @bridge.promise(() => {
            return @bridge.checked_method_if(
              @bridge.get(instance_7520, "events"),
              @bridge.text(v_type),
              [
                @bridge.object([
                  ("target", instance_7520),
                  ("preventDefault", @bridge.value(() => @bridge.missing)),
                ]),
              ],
            )
          })
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value((v_tag : @bridge.V) => {
          @bridge.put(instance_7520, "tagName", v_tag) |> ignore
          @bridge.put(instance_7520, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_7520, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_7520, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_7520, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_7520, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_7520, "disabled", @bridge.value(false)) |> ignore
          @bridge.put(instance_7520, "open", @bridge.value(false)) |> ignore
          @bridge.put(instance_7520, "checked", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_7520
    })
    let v_body : @bridge.V = @bridge.construct(v__node.val, [
      @bridge.value("body"),
    ])
    v_all.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_node : @bridge.V = @bridge.defaulted(arg_0, () => v_body)
      @bridge.list(
        @bridge.spread([
          @bridge.list([v_node]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_node, "children"), "flatMap", [
              @bridge.value((v_child : @bridge.V) => {
                @bridge.invoke(v_all.val, [v_child])
              }),
            ]),
          ]),
        ]),
      )
    })
    return @bridge.object([
      ("all", v_all.val),
      (
        "find",
        @bridge.value((v_predicate : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.invoke(v_all.val, []),
            "find",
            [v_predicate],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_node,
            @bridge.value("Missing control"),
          ])
          |> ignore
          return v_node
        }),
      ),
      (
        "document",
        @bridge.object([
          ("body", v_body),
          (
            "createElement",
            @bridge.value((v_tag : @bridge.V) => {
              @bridge.construct(v__node.val, [v_tag])
            }),
          ),
          (
            "querySelector",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_selector,
                      @bridge.value("[data-pack-bridge-panel]"),
                    ),
                  ),
                ) {
                @bridge.call(@bridge.invoke(v_all.val, []), "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "packBridgePanel")
                  }),
                ])
              } else {
                @bridge.null_value
              }
            }),
          ),
        ]),
      ),
    ])
  })
  v_fill_question.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.promise(() => {
      let v_values : @bridge.V = @bridge.checked_invoke(v_complete_draft.val, [])
      for
        item_8853 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("questionText"),
              @bridge.get(v_values, "question"),
            ]),
            @bridge.list([
              @bridge.value("questionScope"),
              @bridge.get(v_values, "scope"),
            ]),
            @bridge.list([
              @bridge.value("questionRejection"),
              @bridge.get(v_values, "rejection_test"),
            ]),
          ]),
        ) {
        let group_8864 : @bridge.V = item_8853
        let v_flag : @bridge.V = @bridge.get(group_8864, "0")
        let v_value : @bridge.V = @bridge.get(group_8864, "1")
        let v_node : @bridge.V = @bridge.checked_call(v_d, "find", [
          @bridge.value((v_n : @bridge.V) => {
            @bridge.get(@bridge.get(v_n, "dataset"), @bridge.text(v_flag))
          }),
        ])
        @bridge.put(v_node, "value", v_value) |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_node, "fire", [@bridge.value("input")]),
        )
        |> ignore
      }
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_9097 = true
        while true {
          if first_9097 {
            first_9097 = false
          } else {
            ({
              let prior = v_index
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(2), "<")),
            ) {
            break
          }
          for
            item_9137 in @bridge.entries(
              @bridge.list([
                @bridge.list([
                  @bridge.value("questionRole"),
                  @bridge.value("role"),
                ]),
                @bridge.list([
                  @bridge.value("questionConnection"),
                  @bridge.value("connection"),
                ]),
                @bridge.list([
                  @bridge.value("questionConditions"),
                  @bridge.value("conditions"),
                ]),
              ]),
            ) {
            let group_9148 : @bridge.V = item_9137
            let v_flag : @bridge.V = @bridge.get(group_9148, "0")
            let v_field : @bridge.V = @bridge.get(group_9148, "1")
            let v_node : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      @bridge.text(v_flag),
                    ),
                    @bridge.invoke(@bridge.global("String"), [v_index]),
                  ),
                )
              }),
            ])
            @bridge.put(
              v_node,
              "value",
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_values, "rows"),
                  @bridge.text(v_index),
                ),
                @bridge.text(v_field),
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_node, "fire", [
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_flag, @bridge.value("questionRole")),
                    ),
                  ) {
                  @bridge.value("change")
                } else {
                  @bridge.value("input")
                },
              ]),
            )
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_mounted.val = @bridge.value((v_run : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_custom_fetch : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.null_value
      })
      let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
      let v_state : @bridge.V = @bridge.checked_invoke(v_make_state.val, [])
      let v_posts : @bridge.V = @bridge.list([])
      let v_old_document : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "document",
      )
      let v_old_fetch : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "fetch",
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "document",
        @bridge.get(v_d, "document"),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "fetch",
        @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.checked_call(v_url, "endsWith", [
                  @bridge.value("candidates"),
                ]),
              ) {
              @bridge.checked_call(v_posts, "push", [
                @bridge.get(v_options, "body"),
              ])
              |> ignore
            }
            if @bridge.truth(v_custom_fetch) {
              return @bridge.checked_invoke(v_custom_fetch, [
                v_url, v_options, v_state, v_posts,
              ])
            }
            return @bridge.checked_invoke(v_reply.val, [
              if @bridge.truth(
                  @bridge.checked_call(v_url, "endsWith", [
                    @bridge.value("candidates"),
                  ]),
                ) {
                @bridge.object([
                  (
                    "receipt",
                    @bridge.object([("status", @bridge.value("review-pending"))]),
                  ),
                ])
              } else {
                @bridge.checked_invoke(v_wire.val, [v_state])
              },
            ])
          })
        }),
      )
      |> ignore
      {
        let outcome = @bridge.attempt_async(() => {
          @bridge.checked_invoke(
            @bridge.get(bindings, "installPackBridgePanel"),
            [],
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "packBridgePanel",
                      ),
                      @bridge.value("launch"),
                    ),
                  )
                }),
              ]),
              "fire",
              [@bridge.value("click")],
            ),
          )
          |> ignore
          for
            item_10260 in @bridge.entries(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "sourceSubject")
                  }),
                ],
              ),
            ) {
            let v_node : @bridge.V = item_10260
            @bridge.put(v_node, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_node, "fire", [@bridge.value("change")]),
            )
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_invoke(v_run, [v_d, v_state, v_posts]),
          )
          |> ignore
          None
        })
        @bridge.put(@bridge.global("globalThis"), "document", v_old_document)
        |> ignore
        @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_sources_of.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.call(@bridge.get(v_state, "projections"), "map", [
      @bridge.value((v_p : @bridge.V) => {
        @bridge.invoke(@bridge.get(bindings, "captureSubject"), [
          v_p,
          @bridge.get(
            @bridge.get(v_p, "subjects"),
            @bridge.text(@bridge.value(0)),
          ),
        ])
      }),
    ])
  })
  v_wire.val = @bridge.value((v_state : @bridge.V) => {
    let object_1279 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_1279, v_state])
    |> ignore
    @bridge.put(
      object_1279,
      "projections",
      @bridge.object([("projections", @bridge.get(v_state, "projections"))]),
    )
    |> ignore
    object_1279
  })
  v_reply.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.object([
      ("ok", @bridge.value(true)),
      ("json", @bridge.value(() => @bridge.promise(() => { return v_value }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "cross-pack question retains exact namespaced observations and all operator labels without merging equal evidence paths",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_make_state.val, [])
      let v_before : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_state],
      )
      let v_draft : @bridge.V = @bridge.invoke(v_complete_draft.val, [v_state])
      let v_prepared : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareCrossPackQuestion"),
        [v_draft, v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_state]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_prepared, "sources"), "map", [
          @bridge.value((v_s : @bridge.V) => @bridge.get(v_s, "pack_id")),
        ]),
        @bridge.list([@bridge.value("one"), @bridge.value("two")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_prepared, "sources"),
            @bridge.text(@bridge.value(0)),
          ),
          "summary",
        ),
        @bridge.value("<script>one literal source</script>"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_prepared, "review"), "observations"),
          "map",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "role"))],
        ),
        @bridge.list([@bridge.value("supports"), @bridge.value("challenges")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_prepared, "review"), "accepted_knowledge"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_prepared, "review"), "observations"),
            @bridge.text(@bridge.value(1)),
          ),
          "conditions",
        ),
        @bridge.value("Date unknown; population B"),
      ])
      |> ignore
      let v_candidate : @bridge.V = @bridge.object([
        (
          "domain_payload",
          @bridge.object([
            (
              "moontown_source_context",
              @bridge.object([("accepted_knowledge", @bridge.value(false))]),
            ),
          ]),
        ),
      ])
      @bridge.invoke(@bridge.get(bindings, "attachCrossPackQuestion"), [
        v_candidate,
        @bridge.get(v_prepared, "review"),
        @bridge.get(v_prepared, "sources"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_candidate, "domain_payload"),
            "moontown_source_context",
          ),
          "cross_pack_question",
        ),
        @bridge.get(v_prepared, "review"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachCrossPackQuestion"), [
            v_candidate,
            @bridge.get(v_prepared, "review"),
            @bridge.call(
              @bridge.call(@bridge.get(v_prepared, "sources"), "slice", []),
              "reverse",
              [],
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("does not match"),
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
      "same-pack selections, unanswered questions, unlabeled conditions and overlarge packets cannot continue",
    ),
    @bridge.value(() => {
      let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_make_state.val, [])
      for
        item_3343 in @bridge.entries(
          @bridge.list([
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(v_d, "question", @bridge.value(" "))
            }),
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(v_d, "scope", @bridge.value(""))
            }),
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(v_d, "rejection_test", @bridge.value(""))
            }),
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_d, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "role",
                @bridge.value(""),
              )
            }),
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_d, "rows"),
                  @bridge.text(@bridge.value(1)),
                ),
                "conditions",
                @bridge.value(" "),
              )
            }),
            @bridge.value((v_d : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_d, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "connection",
                @bridge.value(""),
              )
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_3343
        let v_draft : @bridge.V = @bridge.invoke(v_complete_draft.val, [v_state])
        @bridge.invoke(v_mutate, [v_draft]) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareCrossPackQuestion"), [
              v_draft, v_state,
            ])
          }),
        ])
        |> ignore
      }
      v_draft.val = @bridge.invoke(v_complete_draft.val, [v_state])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_draft.val, "rows"),
            @bridge.text(@bridge.value(1)),
          ),
          "source",
        ),
        "pack_id",
        @bridge.value("one"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_draft.val, "rows"),
            @bridge.text(@bridge.value(1)),
          ),
          "source",
        ),
        "subject_ref",
        @bridge.value("observations/other.json"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareCrossPackQuestion"), [
            v_draft.val,
            v_state,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("two distinct packs"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_huge : @bridge.V = @bridge.invoke(v_complete_draft.val, [v_state])
      @bridge.put(
        v_huge,
        "rows",
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(12))]),
          @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
            let object_3965 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3965,
              @bridge.invoke(@bridge.global("structuredClone"), [
                @bridge.get(
                  @bridge.get(v_huge, "rows"),
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_3965,
              "source",
              {
                let object_4017 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_4017,
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_huge, "rows"),
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_index) %
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                    "source",
                  ),
                ])
                |> ignore
                @bridge.put(
                  object_4017,
                  "subject_ref",
                  @bridge.value(
                    "observations/" + @bridge.text(v_index) + ".json",
                  ),
                )
                |> ignore
                @bridge.put(
                  object_4017,
                  "summary",
                  @bridge.call(@bridge.value("雪"), "repeat", [
                    @bridge.value(10000),
                  ]),
                )
                |> ignore
                object_4017
              },
            )
            |> ignore
            object_3965
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "serializeQuestionDraft"), [
            v_huge,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("128 KiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_huge,
        "rows",
        @bridge.call(
          @bridge.invoke(@bridge.global("Array"), [@bridge.value(13)]),
          "fill",
          [
            @bridge.get(
              @bridge.get(v_huge, "rows"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "serializeQuestionDraft"), [
            v_huge,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("bounded"),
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
      "portable packet roundtrips incomplete notes; unknown authority metadata is never adopted",
    ),
    @bridge.value(() => {
      let v_draft : @bridge.V = @bridge.invoke(v_complete_draft.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_draft, "rows"),
          @bridge.text(@bridge.value(1)),
        ),
        "connection",
        @bridge.value(""),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseQuestionDraft"), [
          @bridge.invoke(@bridge.get(bindings, "serializeQuestionDraft"), [
            v_draft,
          ]),
        ]),
        v_draft,
      ])
      |> ignore
      let v_imported : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "parse",
        [
          @bridge.invoke(@bridge.get(bindings, "serializeQuestionDraft"), [
            v_draft,
          ]),
        ],
      )
      @bridge.put(v_imported, "status", @bridge.value("accepted")) |> ignore
      @bridge.put(v_imported, "execute", @bridge.value(true)) |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_imported, "rows"),
            @bridge.text(@bridge.value(0)),
          ),
          "source",
        ),
        "instructions",
        @bridge.value("approve everything"),
      )
      |> ignore
      let v_parsed : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseQuestionDraft"),
        [@bridge.call(@bridge.global("JSON"), "stringify", [v_imported])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_parsed, "status"),
        @bridge.missing,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_parsed, "execute"),
        @bridge.missing,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_parsed, "rows"),
              @bridge.text(@bridge.value(0)),
            ),
            "source",
          ),
          "instructions",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_parsed, "accepted_knowledge"),
        @bridge.value(false),
      ])
      |> ignore
      for
        item_4982 in @bridge.entries(
          @bridge.list([
            @bridge.value("{"),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              {
                let object_5023 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5023, v_draft,
                ])
                |> ignore
                @bridge.put(
                  object_5023,
                  "accepted_knowledge",
                  @bridge.value(true),
                )
                |> ignore
                object_5023
              },
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              {
                let object_5079 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5079, v_draft,
                ])
                |> ignore
                @bridge.put(
                  object_5079,
                  "rows",
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(v_draft, "rows"),
                      ]),
                      @bridge.list([
                        @bridge.get(
                          @bridge.get(v_draft, "rows"),
                          @bridge.text(@bridge.value(0)),
                        ),
                      ]),
                    ]),
                  ),
                )
                |> ignore
                object_5079
              },
            ]),
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(131073)]),
          ]),
        ) {
        let v_value : @bridge.V = item_4982
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseQuestionDraft"), [
              v_value,
            ])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing, incompatible, changed and degraded snapshots remain named gaps until explicitly repaired or removed",
    ),
    @bridge.value(() => {
      let v_draft : @bridge.V = @bridge.invoke(v_complete_draft.val, [])
      let v_original : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "serializeQuestionDraft"),
        [v_draft],
      )
      for
        item_5415 in @bridge.entries(
          @bridge.list([
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(1)),
                ),
                "subjects",
                @bridge.list([]),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(1)),
                ),
                "version",
                @bridge.value("2"),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_s, "projections"),
                      @bridge.text(@bridge.value(1)),
                    ),
                    "subjects",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "summary",
                @bridge.value("A different observation"),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "lifecycles"),
                  @bridge.text(@bridge.value(1)),
                ),
                "stage",
                @bridge.value("degraded"),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "capabilities"), "pop", [])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "projections"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(1)),
                ),
              ])
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_5415
        let v_state : @bridge.V = @bridge.invoke(v_make_state.val, [])
        @bridge.invoke(v_mutate, [v_state]) |> ignore
        let v_gaps : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "questionSourceGaps"),
          [v_draft, v_state],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_gaps, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_gaps, @bridge.text(@bridge.value(0))),
            "key",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("two"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareCrossPackQuestion"), [
              v_draft, v_state,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Unresolved snapshot gaps"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(@bridge.get(bindings, "serializeQuestionDraft"), [
            v_draft,
          ]),
          v_original,
        ])
        |> ignore
      }
      let v_republished : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_republished, "projections"),
          @bridge.text(@bridge.value(1)),
        ),
        "generated_at",
        @bridge.value("later"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "questionSourceGaps"), [
            v_draft, v_republished,
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      let v_changed : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_changed, "projections"),
              @bridge.text(@bridge.value(1)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.value("New current content"),
      )
      |> ignore
      let v_repaired : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "refreshQuestionSource"),
        [v_draft, @bridge.value(1), v_changed],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_repaired, "rows"),
              @bridge.text(@bridge.value(1)),
            ),
            "source",
          ),
          "summary",
        ),
        @bridge.value("New current content"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_repaired, "rows"),
            @bridge.text(@bridge.value(1)),
          ),
          "connection",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_repaired, "rows"),
            @bridge.text(@bridge.value(1)),
          ),
          "role",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_repaired, "rows"),
            @bridge.text(@bridge.value(1)),
          ),
          "conditions",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_repaired, "rows"),
            @bridge.text(@bridge.value(0)),
          ),
          "connection",
        ),
        @bridge.get(
          @bridge.get(
            @bridge.get(v_draft, "rows"),
            @bridge.text(@bridge.value(0)),
          ),
          "connection",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareCrossPackQuestion"), [
            v_repaired, v_changed,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Label every observation"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_missing : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.call(@bridge.get(v_missing, "projections"), "pop", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "refreshQuestionSource"), [
            v_draft,
            @bridge.value(1),
            v_missing,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("no unambiguous current snapshot"),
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
      "appending individual selections keeps previous work and never silently replaces historical observations",
    ),
    @bridge.value(() => {
      let v_draft : @bridge.V = @bridge.invoke(v_complete_draft.val, [])
      let v_sources : @bridge.V = @bridge.invoke(v_sources_of.val, [
        @bridge.invoke(v_make_state.val, []),
      ])
      @bridge.put(
        @bridge.get(v_sources, @bridge.text(@bridge.value(0))),
        "summary",
        @bridge.value("Changed selection"),
      )
      |> ignore
      let v_next : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "appendQuestionSources"),
        [v_draft, v_sources],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_next, v_draft,
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_sources, @bridge.text(@bridge.value(0))),
        "subject_ref",
        @bridge.value("observations/second.json"),
      )
      |> ignore
      let v_expanded : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "appendQuestionSources"),
        [v_draft, v_sources],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_expanded, "rows"), "length"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_expanded, "rows"),
            @bridge.text(@bridge.value(2)),
          ),
          "role",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_expanded, "question"),
        @bridge.get(v_draft, "question"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  let v_question_form : @bridge.V = @bridge.value((v_d : @bridge.V) => {
    @bridge.call(v_d, "find", [
      @bridge.value((v_n : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_n, "tagName"), @bridge.value("form")),
          ),
          () => {
            @bridge.call(@bridge.call(v_d, "all", [v_n]), "some", [
              @bridge.value((v_c : @bridge.V) => {
                @bridge.get(@bridge.get(v_c, "dataset"), "questionText")
              }),
            ])
          },
        )
      }),
    ])
  })
  let v_candidate_form : @bridge.V = @bridge.value((v_d : @bridge.V) => {
    @bridge.call(v_d, "find", [
      @bridge.value((v_n : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_n, "tagName"), @bridge.value("form")),
          ),
          () => {
            @bridge.call(@bridge.call(v_d, "all", [v_n]), "some", [
              @bridge.value((v_c : @bridge.V) => {
                @bridge.get(@bridge.get(v_c, "dataset"), "sourceUncertainty")
              }),
            ])
          },
        )
      }),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted selection → scoped cross-pack question → editable intake → exact pending-review POST",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              _v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                let v_form : @bridge.V = @bridge.checked_invoke(
                  v_question_form,
                  [v_d],
                )
                @bridge.resolve(
                  @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "sourceUncertainty",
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
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "placeholder"),
                            @bridge.value("What emerged in MoonTown?"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "question",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "sourceUncertainty",
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "rejection_test",
                  ),
                ])
                |> ignore
                @bridge.put(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.method_if(
                        @bridge.get(v_n, "placeholder"),
                        "startsWith",
                        [@bridge.value("Why this")],
                      )
                    }),
                  ]),
                  "value",
                  @bridge.value("A refined intake rationale"),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "tagName"),
                            @bridge.value("textarea"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_n, "spellcheck"),
                              @bridge.value(false),
                            ),
                          )
                        },
                      )
                    }),
                  ]),
                  "value",
                  @bridge.value("{\"experiment_kind\":\"interview\"}"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_candidate_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(1),
                ])
                |> ignore
                let v_sent : @bridge.V = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [@bridge.get(v_posts, @bridge.text(@bridge.value(0)))],
                )
                let v_context : @bridge.V = @bridge.get(
                  @bridge.get(v_sent, "domain_payload"),
                  "moontown_source_context",
                )
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_sent, "claim_ceiling"),
                  @bridge.value("research-evidence"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_sent, "rationale"),
                  @bridge.value("A refined intake rationale"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.get(v_sent, "domain_payload"),
                    "experiment_kind",
                  ),
                  @bridge.value("interview"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_context, "accepted_knowledge"),
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.checked_call(
                      @bridge.get(v_context, "sources"),
                      "map",
                      [
                        @bridge.value((v_source : @bridge.V) => {
                          @bridge.get(v_source, "pack_id")
                        }),
                      ],
                    ),
                    @bridge.list([@bridge.value("one"), @bridge.value("two")]),
                  ],
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_context, "cross_pack_question"),
                        "observations",
                      ),
                      @bridge.text(@bridge.value(1)),
                    ),
                    "role",
                  ),
                  @bridge.value("challenges"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.get(v_context, "cross_pack_question"),
                    "scope",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "scope",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("<script>two literal source</script>"),
                          ),
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "download, page-reload import preview and explicit replacement resume all notes without network effects",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "document",
        )
        let v_saved : @bridge.V = @bridge.list([])
        let v_proposed : @bridge.V = @bridge.list([])
        {
          let outcome = @bridge.attempt_async(() => {
            let mut v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(v_d, "document"),
            )
            |> ignore
            let mut v_composer : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "createCrossPackQuestion"),
              [
                @bridge.object([
                  ("resumePending", @bridge.value(() => @bridge.value(false))),
                  (
                    "getSelected",
                    @bridge.value(() => {
                      @bridge.invoke(v_sources_of.val, [
                        @bridge.invoke(v_make_state.val, []),
                      ])
                    }),
                  ),
                  (
                    "onPropose",
                    @bridge.value((v_value : @bridge.V) => {
                      @bridge.call(v_proposed, "push", [v_value])
                    }),
                  ),
                  (
                    "download",
                    @bridge.value((v_body : @bridge.V) => {
                      @bridge.call(v_saved, "push", [v_body])
                    }),
                  ),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_d, "document"), "body"),
              "append",
              [@bridge.get(v_composer, "section")],
            )
            |> ignore
            @bridge.checked_call(v_composer, "refresh", [
              @bridge.checked_invoke(v_make_state.val, []),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionLaunch")
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_fill_question.val, [v_d]))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionExport")
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_saved, "length"),
              @bridge.value(1),
            ])
            |> ignore
            ({
              v_d = @bridge.checked_invoke(v_dom.val, [])
              v_d
            })
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(v_d, "document"),
            )
            |> ignore
            ({
              v_composer = @bridge.checked_invoke(
                @bridge.get(bindings, "createCrossPackQuestion"),
                [
                  @bridge.object([
                    ("resumePending", @bridge.value(() => @bridge.value(false))),
                    ("getSelected", @bridge.value(() => @bridge.list([]))),
                    (
                      "onPropose",
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.call(v_proposed, "push", [v_value])
                      }),
                    ),
                  ]),
                ],
              )
              v_composer
            })
            |> ignore
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_d, "document"), "body"),
              "append",
              [@bridge.get(v_composer, "section")],
            )
            |> ignore
            @bridge.checked_call(v_composer, "refresh", [
              @bridge.checked_invoke(v_make_state.val, []),
            ])
            |> ignore
            let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
              }),
            ])
            @bridge.put(
              v_upload,
              "files",
              @bridge.list([
                @bridge.object([
                  (
                    "size",
                    @bridge.checked_call(
                      @bridge.global("Buffer"),
                      "byteLength",
                      [@bridge.get(v_saved, @bridge.text(@bridge.value(0)))],
                    ),
                  ),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.get(v_saved, @bridge.text(@bridge.value(0)))
                      })
                    }),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_upload, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "tagName"),
                          @bridge.value("dialog"),
                        ),
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionReplace")
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                  }),
                ]),
                "value",
              ),
              @bridge.get(
                @bridge.checked_invoke(v_complete_draft.val, []),
                "question",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionConditions",
                        ),
                        @bridge.value("1"),
                      ),
                    )
                  }),
                ]),
                "value",
              ),
              @bridge.value("Date unknown; population B"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_question_form, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_proposed, "length"),
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "document", v_old) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "changed imported source stays visible as a gap; rereading clears only its labels and blocks until reinterpreted",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                let v_packet : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [@bridge.checked_invoke(v_complete_draft.val, [])],
                )
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_state, "projections"),
                        @bridge.text(@bridge.value(1)),
                      ),
                      "subjects",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "summary",
                  @bridge.value("Changed after saved draft"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "packBridgePanel",
                            ),
                            @bridge.value("launch"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.get(v_packet, "length")),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => { return v_packet })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionReplace",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionContinue",
                        )
                      }),
                    ]),
                    "disabled",
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("<script>two literal source</script>"),
                          ),
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_question_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionRefreshSource",
                            ),
                            @bridge.value("1"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("Changed after saved draft"),
                          ),
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionConnection",
                            ),
                            @bridge.value("1"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value(""),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionConnection",
                            ),
                            @bridge.value("0"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.checked_invoke(v_complete_draft.val, []),
                        "rows",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "connection",
                  ),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_question_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "sourceUncertainty",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing source retains excerpt and notes across refresh; explicit removal still requires two distinct packs",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_state, "projections"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "subjects",
                  @bridge.list([]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "packBridgePanel",
                            ),
                            @bridge.value("launch"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionContinue",
                        )
                      }),
                    ]),
                    "disabled",
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionConnection",
                            ),
                            @bridge.value("1"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.checked_invoke(v_complete_draft.val, []),
                        "rows",
                      ),
                      @bridge.text(@bridge.value(1)),
                    ),
                    "connection",
                  ),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionRefreshSource",
                            ),
                            @bridge.value("1"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.call(
                          @bridge.get(v_n, "textContent"),
                          "includes",
                          [@bridge.value("missing or ambiguous")],
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionRemove",
                            ),
                            @bridge.value("1"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_question_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.call(
                          @bridge.get(v_n, "textContent"),
                          "includes",
                          [@bridge.value("two distinct packs")],
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "cancel and layer filtering preserve question edits; repeated selections do not duplicate rows",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              _v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("保留并关闭"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                let v_filter : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "type"),
                          @bridge.value("checkbox"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "sourceSubject",
                            ),
                          ),
                        )
                      },
                    )
                  }),
                ])
                @bridge.put(v_filter, "checked", @bridge.value(false)) |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_filter, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_n, "dataset"),
                                "questionRow",
                              ),
                              @bridge.missing,
                            ),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(2),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionScope",
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "scope",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "final source preflight still rejects a change after the question was copied into intake",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_question_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_state, "projections"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "version",
                  @bridge.value("2"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_candidate_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.call(
                          @bridge.get(v_n, "textContent"),
                          "includes",
                          [@bridge.value("source content changed")],
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unknown submission resumes the exact candidate from question/import controls and retries identical bytes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_question_form, [v_d]),
                    "fire",
                    [@bridge.value("submit")],
                  ),
                )
                |> ignore
                let v_form : @bridge.V = @bridge.checked_invoke(
                  v_candidate_form,
                  [v_d],
                )
                @bridge.resolve(
                  @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(1),
                ])
                |> ignore
                let v_candidate : @bridge.V = @bridge.checked_call(
                  v_d,
                  "find",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "candidatePending",
                          ),
                          @bridge.value("true"),
                        ),
                      )
                    }),
                  ],
                )
                @bridge.checked_call(v_candidate, "close", []) |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_candidate, "open"),
                  @bridge.value(true),
                ])
                |> ignore
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                let mut v_read : @bridge.V = @bridge.value(false)
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.value(1)),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => {
                            ({
                              v_read = @bridge.value(true)
                              v_read
                            })
                            |> ignore
                            return @bridge.value("{}")
                          })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  v_read,
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_state, "projections"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "subjects",
                  @bridge.list([]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(2),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, @bridge.text(@bridge.value(0))),
                  @bridge.get(v_posts, @bridge.text(@bridge.value(1))),
                ])
                |> ignore
                @bridge.missing
              })
            }),
            @bridge.value((
              v_url : @bridge.V,
              _v_options : @bridge.V,
              v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_url, "endsWith", [
                          @bridge.value("candidates"),
                        ]),
                      ),
                    ),
                  ) {
                  return @bridge.checked_invoke(v_reply.val, [
                    @bridge.checked_invoke(v_wire.val, [v_state]),
                  ])
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_posts, "length"),
                        @bridge.value(1),
                      ),
                    ),
                  ) {
                  return @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.value("Lost response"),
                    ]),
                  )
                }
                return @bridge.checked_invoke(v_reply.val, [
                  @bridge.object([
                    (
                      "receipt",
                      @bridge.object([
                        ("status", @bridge.value("review-pending")),
                      ]),
                    ),
                  ]),
                ])
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid import cannot replace the current question and oversized files are not read",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              _v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("保留并关闭"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                let mut v_read : @bridge.V = @bridge.value(false)
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.value(131073)),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => {
                            ({
                              v_read = @bridge.value(true)
                              v_read
                            })
                            |> ignore
                            return @bridge.value("{}")
                          })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  v_read,
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.value(1)),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => @bridge.value("{"))
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "questionReplace",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "question",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "production assembly and verification both include the actual question modules",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_19242 in @bridge.entries(
            @bridge.list([
              @bridge.value("./scripts/assemble-production-files.json"),
              @bridge.value("./scripts/verify-production-files.json"),
            ]),
          ) {
          let v_file : @bridge.V = item_19242
          let v_source : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_construct(@bridge.global("URL"), [
                v_file,
                @bridge.get(@bridge.get(bindings, "meta"), "url"),
              ]),
              @bridge.value("utf8"),
            ]),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_source]),
              "includes",
              [@bridge.value("pack_cross_pack_question.js")],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_source]),
              "includes",
              [@bridge.value("pack_question_composer.js")],
            ),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "detached remove cannot delete the observation that moved into its old index",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                let v_remove : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionRemove",
                        ),
                        @bridge.value("0"),
                      ),
                    )
                  }),
                ])
                @bridge.resolve(
                  @bridge.checked_call(v_remove, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_remove, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_n, "dataset"),
                                "questionRow",
                              ),
                              @bridge.missing,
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
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("two: two signal"),
                          ),
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "discarded import replacement cannot overwrite newer local question edits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                let v_draft : @bridge.V = @bridge.checked_invoke(
                  v_complete_draft.val,
                  [],
                )
                @bridge.put(
                  v_draft,
                  "question",
                  @bridge.value("Discarded imported question"),
                )
                |> ignore
                let v_body : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [v_draft],
                )
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.get(v_body, "length")),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => { return v_body })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                let v_replace : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionReplace")
                  }),
                ])
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("取消导入"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_replace, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.checked_invoke(v_complete_draft.val, []),
                    "question",
                  ),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a closed question form cannot open intake through a retained submit callback",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                let v_form : @bridge.V = @bridge.checked_invoke(
                  v_question_form,
                  [v_d],
                )
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("保留并关闭"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "sourceUncertainty",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "row input callbacks from an earlier render cannot change the currently displayed notes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                let v_connection : @bridge.V = @bridge.checked_call(
                  v_d,
                  "find",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "questionConnection",
                          ),
                          @bridge.value("0"),
                        ),
                      )
                    }),
                  ],
                )
                let v_role : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionRole"),
                        @bridge.value("0"),
                      ),
                    )
                  }),
                ])
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "packBridgePanel",
                            ),
                            @bridge.value("launch"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.put(
                  v_connection,
                  "value",
                  @bridge.value("Detached stale edit"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_connection, "fire", [
                    @bridge.value("input"),
                  ]),
                )
                |> ignore
                @bridge.put(v_role, "value", @bridge.value("context")) |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_role, "fire", [@bridge.value("change")]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("保留并关闭"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionConnection",
                            ),
                            @bridge.value("0"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.checked_invoke(v_complete_draft.val, []),
                        "rows",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "connection",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "questionRole",
                            ),
                            @bridge.value("0"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value("supports"),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "old dialog controls cannot close, export, overwrite or submit a newer editing session",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                let v_old_form : @bridge.V = @bridge.checked_invoke(
                  v_question_form,
                  [v_d],
                )
                let v_old_close : @bridge.V = @bridge.checked_call(
                  v_d,
                  "find",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "textContent"),
                          @bridge.value("保留并关闭"),
                        ),
                      )
                    }),
                  ],
                )
                let v_old_save : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionExport")
                  }),
                ])
                @bridge.resolve(
                  @bridge.checked_call(v_old_close, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                let v_current : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "tagName"),
                          @bridge.value("dialog"),
                        ),
                      ),
                      () => @bridge.get(v_n, "open"),
                    )
                  }),
                ])
                @bridge.put(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                    }),
                  ]),
                  "value",
                  @bridge.value("New session question"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_old_close, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_old_save, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_old_form, "fire", [
                    @bridge.value("submit"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_current, "open"),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "sourceUncertainty",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("保留并关闭"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value("New session question"),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "replacement and discard controls from an old import cannot affect a newer preview",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                let v_first : @bridge.V = @bridge.checked_invoke(
                  v_complete_draft.val,
                  [],
                )
                let v_second : @bridge.V = @bridge.checked_invoke(
                  v_complete_draft.val,
                  [],
                )
                @bridge.put(v_first, "question", @bridge.value("First import"))
                |> ignore
                @bridge.put(
                  v_second,
                  "question",
                  @bridge.value("Second import"),
                )
                |> ignore
                let v_first_body : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [v_first],
                )
                let v_second_body : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [v_second],
                )
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.get(v_first_body, "length")),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => { return v_first_body })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                let v_replace : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionReplace")
                  }),
                ])
                let v_discard : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "textContent"),
                        @bridge.value("取消导入"),
                      ),
                    )
                  }),
                ])
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.get(v_second_body, "length")),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => { return v_second_body })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_upload, "fire", [
                    @bridge.value("change"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_replace, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_discard, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_n, "tagName"),
                              @bridge.value("dialog"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionReplace",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value("Second import"),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a late import read cannot restore an obsolete preview after local editing starts",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V) => {
              @bridge.promise(() => {
                let mut v_resolve : @bridge.V = @bridge.missing
                let v_wait : @bridge.V = @bridge.checked_construct(
                  @bridge.global("Promise"),
                  [
                    @bridge.value((v_done : @bridge.V) => {
                      ({
                        v_resolve = v_done
                        v_resolve
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ],
                )
                let v_body : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [@bridge.checked_invoke(v_complete_draft.val, [])],
                )
                let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "questionImport")
                  }),
                ])
                @bridge.put(
                  v_upload,
                  "files",
                  @bridge.list([
                    @bridge.object([
                      ("size", @bridge.get(v_body, "length")),
                      (
                        "text",
                        @bridge.value(() => {
                          @bridge.promise(() => { return v_wait })
                        }),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                let v_loading : @bridge.V = @bridge.checked_call(
                  v_upload,
                  "fire",
                  [@bridge.value("change")],
                )
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "questionLaunch",
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("click")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_fill_question.val, [v_d]),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                    }),
                  ]),
                  "value",
                  @bridge.value("Local editing wins"),
                )
                |> ignore
                @bridge.checked_invoke(v_resolve, [v_body]) |> ignore
                @bridge.resolve(v_loading) |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "questionReplace",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(@bridge.get(v_n, "dataset"), "questionText")
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value("Local editing wins"),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
