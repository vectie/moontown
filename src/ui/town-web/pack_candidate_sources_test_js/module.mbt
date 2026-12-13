///|
/// src/ui/rabbita-town/pack_candidate_sources.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill : Ref[@bridge.V] = Ref(@bridge.missing)
  // It does not qualify browser layout, dialog accessibility or native intake.
  v_dom.val = @bridge.value(() => {
    let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : Ref[@bridge.V] = Ref(@bridge.missing)
    v__node.val = @bridge.factory(arguments => {
      let instance_4136 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_4136,
        "append",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            for item_4337 in @bridge.entries(v_nodes) {
              let v_node : @bridge.V = item_4337
              @bridge.call(@bridge.get(instance_4136, "children"), "push", [
                v_node,
              ])
              |> ignore
              @bridge.put(v_node, "parent", instance_4136) |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(instance_4136, "tagName"),
                          @bridge.value("select"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_node, "tagName"),
                            @bridge.value("option"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_4136, "value")),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  instance_4136,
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
        instance_4136,
        "setAttribute",
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_4136, @bridge.text(v_name), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_4136,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_4136, "events"),
            @bridge.text(v_type),
            v_fn,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_4136,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            @bridge.put(instance_4136, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_4136,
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
        instance_4136,
        "remove",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(instance_4136, "parent")) {
            @bridge.put(
              @bridge.get(instance_4136, "parent"),
              "children",
              @bridge.call(
                @bridge.get(@bridge.get(instance_4136, "parent"), "children"),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_n, instance_4136))
                  }),
                ],
              ),
            )
            |> ignore
          }
          @bridge.put(instance_4136, "removed", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_4136,
        "showModal",
        @bridge.value(() => {
          @bridge.put(instance_4136, "open", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_4136,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_4136, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_4136,
        "fire",
        @bridge.value((v_type : @bridge.V) => {
          @bridge.promise(() => {
            return @bridge.checked_method_if(
              @bridge.get(instance_4136, "events"),
              @bridge.text(v_type),
              [
                @bridge.object([
                  ("target", instance_4136),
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
          @bridge.put(instance_4136, "tagName", v_tag) |> ignore
          @bridge.put(instance_4136, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_4136, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_4136, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_4136, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_4136, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_4136, "disabled", @bridge.value(false)) |> ignore
          @bridge.put(instance_4136, "checked", @bridge.value(false)) |> ignore
          @bridge.put(instance_4136, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_4136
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
    let v_document : @bridge.V = @bridge.object([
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
    ])
    return @bridge.object([
      ("document", v_document),
      ("all", v_all.val),
      (
        "find",
        @bridge.value((v_predicate : @bridge.V) => {
          let v_found : @bridge.V = @bridge.call(
            @bridge.invoke(v_all.val, []),
            "find",
            [v_predicate],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_found,
            @bridge.value("Missing control"),
          ])
          |> ignore
          return v_found
        }),
      ),
    ])
  })
  v_fill.val = @bridge.value((v_d : @bridge.V) => {
    let v_fields : @bridge.V = @bridge.call(
      @bridge.call(v_d, "all", []),
      "filter",
      [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_n, "tagName"), @bridge.value("input")),
          )
        }),
      ],
    )
    let v_title : @bridge.V = @bridge.call(v_fields, "find", [
      @bridge.value((v_n : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_n, "placeholder"),
            @bridge.value("What emerged in MoonTown?"),
          ),
        )
      }),
    ])
    @bridge.put(v_title, "value", @bridge.value("Shared opportunity")) |> ignore
    let v_rationale : @bridge.V = @bridge.call(
      @bridge.call(v_d, "all", []),
      "find",
      [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.method_if(@bridge.get(v_n, "placeholder"), "startsWith", [
            @bridge.value("Why this"),
          ])
        }),
      ],
    )
    @bridge.put(
      v_rationale,
      "value",
      @bridge.value("Independent observations suggest testing"),
    )
    |> ignore
    for
      item_5629 in @bridge.entries(
        @bridge.call(@bridge.call(v_d, "all", []), "filter", [
          @bridge.value((v_n : @bridge.V) => {
            @bridge.get(@bridge.get(v_n, "dataset"), "sourceConnection")
          }),
        ]),
      ) {
      let v_n : @bridge.V = item_5629
      @bridge.put(v_n, "value", @bridge.value("Relevant independent source"))
      |> ignore
    }
    let v_uncertainty : @bridge.V = @bridge.call(
      @bridge.call(v_d, "all", []),
      "find",
      [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "sourceUncertainty")
        }),
      ],
    )
    if @bridge.truth(v_uncertainty) {
      @bridge.put(
        v_uncertainty,
        "value",
        @bridge.value("Could reflect different dates; ask the owners"),
      )
      |> ignore
    }
    return @bridge.call(v_d, "find", [
      @bridge.value((v_n : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_n, "tagName"), @bridge.value("form")),
        )
      }),
    ])
  })
  let v_make_state : @bridge.V = @bridge.value(() => {
    @bridge.object([
      (
        "capabilities",
        @bridge.list([
          @bridge.object([
            ("pack_id", @bridge.value("one")),
            ("display_name", @bridge.value("One")),
            ("intake_operation_ids", @bridge.list([@bridge.value("intake")])),
          ]),
          @bridge.object([
            ("pack_id", @bridge.value("two")),
            ("display_name", @bridge.value("Two")),
            ("intake_operation_ids", @bridge.list([])),
          ]),
        ]),
      ),
      (
        "lifecycles",
        @bridge.list([
          @bridge.object([
            ("pack_id", @bridge.value("one")),
            ("stage", @bridge.value("projecting")),
          ]),
          @bridge.object([
            ("pack_id", @bridge.value("two")),
            ("stage", @bridge.value("projecting")),
          ]),
        ]),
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
                ("contract_id", @bridge.value("moontown.pack-projection.v1")),
                ("pack_id", v_id),
                ("product_id", v_id),
                ("version", @bridge.value("1.0.0")),
                ("generated_at", @bridge.value("2026-10-13")),
                (
                  "subjects",
                  @bridge.list([
                    @bridge.object([
                      (
                        "subject_ref",
                        @bridge.value(
                          "subjects/" + @bridge.text(v_id) + ".json",
                        ),
                      ),
                      ("schema_id", @bridge.value("subject.v1")),
                      (
                        "title",
                        @bridge.value("Title " + @bridge.text(v_id) + ""),
                      ),
                      (
                        "summary",
                        @bridge.value(
                          "<script>source " + @bridge.text(v_id) + "</script>",
                        ),
                      ),
                      ("lifecycle_state", @bridge.value("pending")),
                      (
                        "evidence_refs",
                        @bridge.list([
                          @bridge.value(
                            "evidence/" + @bridge.text(v_id) + ".json",
                          ),
                        ]),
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
  let v_sources_of : @bridge.V = @bridge.value((v_state : @bridge.V) => {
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
  let v_candidate : @bridge.V = @bridge.value(() => {
    @bridge.object([
      ("contract_id", @bridge.value("moontown.pack-candidate-intake.v1")),
      ("candidate_ref", @bridge.value("town/candidates/fixture")),
      ("origin_ref", @bridge.value("town/ideas/fixture")),
      ("target_pack_id", @bridge.value("one")),
      ("intake_operation_id", @bridge.value("intake")),
      ("submitted_by", @bridge.value("moontown-operator")),
      ("submitted_at", @bridge.value("2026-10-13")),
      ("title", @bridge.value("Idea")),
      ("rationale", @bridge.value("Why")),
      ("claim_ceiling", @bridge.value("research-evidence")),
      ("evidence_refs", @bridge.list([@bridge.value("evidence/one.json")])),
      (
        "domain_payload",
        @bridge.object([
          ("proposed_topic", @bridge.value("Domain-specific value")),
        ]),
      ),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "attributed combination retains exact selected observations, independent connection notes and counterevidence",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_make_state, [])
      let v_sources : @bridge.V = @bridge.invoke(v_sources_of, [v_state])
      let v_before : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_state],
      )
      @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
        v_sources, v_state,
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "attachSourceContext"),
        [
          @bridge.invoke(v_candidate, []),
          v_sources,
          @bridge.list([
            @bridge.value("These costs suggest an opening"),
            @bridge.value("Independent user concern"),
          ]),
          @bridge.value("Reject if no buyer confirms the need"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_state]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_result, "evidence_refs"),
        @bridge.list([
          @bridge.value("evidence/one.json"),
          @bridge.value("evidence/two.json"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "domain_payload"), "proposed_topic"),
        @bridge.value("Domain-specific value"),
      ])
      |> ignore
      let v_context : @bridge.V = @bridge.get(
        @bridge.get(v_result, "domain_payload"),
        "moontown_source_context",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_context, "sources"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_context, "sources"),
            @bridge.text(@bridge.value(1)),
          ),
          "summary",
        ),
        @bridge.value("<script>source two</script>"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_context, "genuine_emergence_verified"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_context, "accepted_knowledge"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "claim_ceiling"),
        @bridge.value("research-evidence"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_context, "sources"),
            @bridge.text(@bridge.value(0)),
          ),
          "captured_generated_at",
        ),
        @bridge.value("2026-10-13"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "source changes, ambiguous identities, inactive packs and disappearing subjects block a fresh submission",
    ),
    @bridge.value(() => {
      let v_s : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sources : @bridge.V = @bridge.invoke(v_sources_of, [
        @bridge.invoke(v_make_state, []),
      ])
      for
        item_2611 in @bridge.entries(
          @bridge.list([
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_s, "projections"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "summary",
                @bridge.value("Changed"),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_s, "projections"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "evidence_refs",
                @bridge.list([]),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "version",
                @bridge.value("2"),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "subjects",
                @bridge.list([]),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "projections"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(v_s, "capabilities", @bridge.list([]))
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "lifecycles"),
                  @bridge.text(@bridge.value(0)),
                ),
                "stage",
                @bridge.value("degraded"),
              )
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_2611
        let v_s : @bridge.V = @bridge.invoke(v_make_state, [])
        @bridge.invoke(v_mutate, [v_s]) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
              v_sources, v_s,
            ])
          }),
        ])
        |> ignore
      }
      v_s.val = @bridge.invoke(v_make_state, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_s.val, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "generated_at",
        @bridge.value("later"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotThrow", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
            v_sources,
            v_s.val,
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
            @bridge.list([
              @bridge.get(v_sources, @bridge.text(@bridge.value(0))),
              @bridge.get(v_sources, @bridge.text(@bridge.value(0))),
            ]),
            v_s.val,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Duplicate"),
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
      "bounded input and domain-reserved field fail closed without merging instructions",
    ),
    @bridge.value(() => {
      let v_sources : @bridge.V = @bridge.invoke(v_sources_of, [
        @bridge.invoke(v_make_state, []),
      ])
      for
        item_3307 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.list([@bridge.value("one"), @bridge.value("")]),
              @bridge.value("uncertain"),
            ]),
            @bridge.list([
              @bridge.list([@bridge.value("one"), @bridge.value("two")]),
              @bridge.value(""),
            ]),
            @bridge.list([
              @bridge.list([@bridge.value("one")]),
              @bridge.value("uncertain"),
            ]),
          ]),
        ) {
        let group_3317 : @bridge.V = item_3307
        let v_notes : @bridge.V = @bridge.get(group_3317, "0")
        let v_dissent : @bridge.V = @bridge.get(group_3317, "1")
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "sourceContext"), [
              v_sources, v_notes, v_dissent,
            ])
          }),
        ])
        |> ignore
      }
      let v_c : @bridge.V = @bridge.invoke(v_candidate, [])
      @bridge.put(
        @bridge.get(v_c, "domain_payload"),
        "moontown_source_context",
        @bridge.object([("accepted_knowledge", @bridge.value(true))]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachSourceContext"), [
            v_c,
            v_sources,
            @bridge.list([@bridge.value("one"), @bridge.value("two")]),
            @bridge.value("unknown"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("reserved"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_c, "domain_payload", @bridge.object([])) |> ignore
      @bridge.put(
        v_c,
        "evidence_refs",
        @bridge.list([@bridge.value("../escape")]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachSourceContext"), [
            v_c,
            v_sources,
            @bridge.list([@bridge.value("one"), @bridge.value("two")]),
            @bridge.value("unknown"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("safe"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_s : @bridge.V = @bridge.invoke(v_make_state, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_s, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(16385)]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => @bridge.invoke(v_sources_of, [v_s])),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
            @bridge.call(
              @bridge.invoke(@bridge.global("Array"), [@bridge.value(13)]),
              "fill",
              [@bridge.get(v_sources, @bridge.text(@bridge.value(0)))],
            ),
            @bridge.invoke(v_make_state, []),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  let v_reply : @bridge.V = @bridge.value((
    v_value : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_ok : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(true))
    @bridge.object([
      ("ok", v_ok),
      ("json", @bridge.value(() => @bridge.promise(() => { return v_value }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "actual composer rechecks sources then sends the native v1 envelope with editable pack vocabulary and literal source text",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        let v_calls : @bridge.V = @bridge.list([])
        let mut v_refreshed : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              v_state,
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_refreshed
                    ({
                      v_refreshed = @bridge.add(v_refreshed, @bridge.value(1))
                      v_refreshed
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  @bridge.missing
                })
              }),
              @bridge.checked_invoke(v_sources_of, [v_state]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V, v_opts : @bridge.V) => {
                    @bridge.promise(() => {
                      @bridge.checked_call(v_calls, "push", [
                        @bridge.object([("url", v_url), ("opts", v_opts)]),
                      ])
                      |> ignore
                      return @bridge.checked_invoke(v_reply, [
                        if @bridge.truth(
                            @bridge.checked_call(v_url, "endsWith", [
                              @bridge.value("candidates"),
                            ]),
                          ) {
                          @bridge.object([
                            (
                              "receipt",
                              @bridge.object([
                                ("status", @bridge.value("review-pending")),
                              ]),
                            ),
                          ])
                        } else {
                          let object_6339 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_6339, v_state,
                          ])
                          |> ignore
                          @bridge.put(
                            object_6339,
                            "projections",
                            @bridge.object([
                              (
                                "projections",
                                @bridge.get(v_state, "projections"),
                              ),
                            ]),
                          )
                          |> ignore
                          object_6339
                        },
                      ])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(v_fill.val, [v_d])
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                "url",
              ),
              @bridge.value("/api/pack-bridge"),
            ])
            |> ignore
            let v_sent : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                    "opts",
                  ),
                  "body",
                ),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_sent, "contract_id"),
              @bridge.value("moontown.pack-candidate-intake.v1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_sent, "domain_payload"),
                    "moontown_source_context",
                  ),
                  "sources",
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_refreshed,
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
                        @bridge.value("<script>source one</script>"),
                      ),
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "disabled",
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(2),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "changed observation prevents POST, keeps notes editable and reports reselection",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        let v_changed : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_changed, "projections"),
                @bridge.text(@bridge.value(0)),
              ),
              "subjects",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "summary",
          @bridge.value("new"),
        )
        |> ignore
        let mut v_posts : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              v_state,
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.checked_invoke(v_sources_of, [v_state]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V) => {
                    @bridge.promise(() => {
                      if @bridge.truth(
                          @bridge.checked_call(v_url, "endsWith", [
                            @bridge.value("candidates"),
                          ]),
                        ) {
                        ({
                          let prior = v_posts
                          ({
                            v_posts = @bridge.add(v_posts, @bridge.value(1))
                            v_posts
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                      }
                      return @bridge.checked_invoke(v_reply, [
                        {
                          let object_7327 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_7327, v_changed,
                          ])
                          |> ignore
                          @bridge.put(
                            object_7327,
                            "projections",
                            @bridge.object([
                              (
                                "projections",
                                @bridge.get(v_changed, "projections"),
                              ),
                            ]),
                          )
                          |> ignore
                          object_7327
                        },
                      ])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_posts,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("source content changed"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "sourceConnection",
                      )
                    }),
                  ],
                ),
                "every",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_n, "disabled")))
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "uncertain POST retry preserves exact candidate identity and bytes, freezes form and avoids a second preflight",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        let v_bodies : @bridge.V = @bridge.list([])
        let mut v_gets : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              v_state,
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.checked_invoke(v_sources_of, [v_state]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V, v_opts : @bridge.V) => {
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
                        ({
                          let prior = v_gets
                          ({
                            v_gets = @bridge.add(v_gets, @bridge.value(1))
                            v_gets
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                        return @bridge.checked_invoke(v_reply, [
                          {
                            let object_7991 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_7991, v_state,
                            ])
                            |> ignore
                            @bridge.put(
                              object_7991,
                              "projections",
                              @bridge.object([
                                (
                                  "projections",
                                  @bridge.get(v_state, "projections"),
                                ),
                              ]),
                            )
                            |> ignore
                            object_7991
                          },
                        ])
                      }
                      @bridge.checked_call(v_bodies, "push", [
                        @bridge.get(v_opts, "body"),
                      ])
                      |> ignore
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_bodies, "length"),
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
                      return @bridge.checked_invoke(v_reply, [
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
                ),
              ]),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(v_fill.val, [v_d])
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "textContent",
              ),
              @bridge.value("核对并重试"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "sourceConnection",
                      )
                    }),
                  ],
                ),
                "every",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(v_n, "disabled")
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_bodies, "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_bodies, @bridge.text(@bridge.value(0))),
              @bridge.get(v_bodies, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_gets,
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "double submission and dismissal while request is pending cannot send another candidate",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let mut v_release : @bridge.V = @bridge.missing
        let v_promise : @bridge.V = @bridge.checked_construct(
          @bridge.global("Promise"),
          [
            @bridge.value((v_r : @bridge.V) => {
              v_release = v_r
              v_release
            }),
          ],
        )
        let mut v_posts : @bridge.V = @bridge.value(0)
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        {
          defer @bridge.remove(@bridge.global("globalThis"), "document")
            |> ignore
          match
            @bridge.attempt_async(() => {
              let v_dialog : @bridge.V = @bridge.checked_invoke(
                @bridge.get(bindings, "candidateDialog"),
                [
                  v_state,
                  @bridge.value(() => @bridge.promise(() => @bridge.missing)),
                  @bridge.checked_invoke(v_sources_of, [v_state]),
                  @bridge.object([
                    (
                      "fetcher",
                      @bridge.value((v_url : @bridge.V) => {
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
                            return @bridge.checked_invoke(v_reply, [
                              {
                                let object_8886 = @bridge.object([])
                                @bridge.call(
                                  @bridge.global("Object"),
                                  "assign",
                                  [object_8886, v_state],
                                )
                                |> ignore
                                @bridge.put(
                                  object_8886,
                                  "projections",
                                  @bridge.object([
                                    (
                                      "projections",
                                      @bridge.get(v_state, "projections"),
                                    ),
                                  ]),
                                )
                                |> ignore
                                object_8886
                              },
                            ])
                          }
                          ({
                            let prior = v_posts
                            ({
                              v_posts = @bridge.add(v_posts, @bridge.value(1))
                              v_posts
                            })
                            |> ignore
                            prior
                          })
                          |> ignore
                          @bridge.resolve(v_promise) |> ignore
                          return @bridge.checked_invoke(v_reply, [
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
                    ),
                  ]),
                ],
              )
              @bridge.checked_call(v_dialog, "showModal", []) |> ignore
              let v_form : @bridge.V = @bridge.checked_invoke(v_fill.val, [v_d])
              let v_active : @bridge.V = @bridge.checked_call(v_form, "fire", [
                @bridge.value("submit"),
              ])
              @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
                  @bridge.value((v_r : @bridge.V) => {
                    @bridge.invoke(@bridge.global("setTimeout"), [
                      v_r,
                      @bridge.value(0),
                    ])
                  }),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "textContent"),
                          @bridge.value("关闭"),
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
                @bridge.get(v_dialog, "open"),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_posts,
                @bridge.value(1),
              ])
              |> ignore
              @bridge.checked_invoke(v_release, []) |> ignore
              @bridge.resolve(v_active) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_release, []) |> ignore
              return @bridge.invalid(v_error)
            }
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted Pack layers selects actual subjects, preserves selection across filters, opens linked proposal",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_invoke(v_reply, [
                {
                  let object_9604 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_9604, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_9604,
                    "projections",
                    @bridge.object([
                      ("projections", @bridge.get(v_state, "projections")),
                    ]),
                  )
                  |> ignore
                  object_9604
                },
              ])
            })
          }),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_filter : Ref[@bridge.V] = Ref(@bridge.missing)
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
            let v_choices : @bridge.V = @bridge.checked_call(
              @bridge.checked_call(v_d, "all", []),
              "filter",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "sourceSubject")
                }),
              ],
            )
            for item_9815 in @bridge.entries(v_choices) {
              let v_c : @bridge.V = item_9815
              @bridge.put(v_c, "checked", @bridge.value(true)) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_c, "fire", [@bridge.value("change")]),
              )
              |> ignore
            }
            v_filter.val = @bridge.checked_call(
              @bridge.checked_call(v_d, "all", []),
              "find",
              [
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
              ],
            )
            @bridge.put(v_filter.val, "checked", @bridge.value(false)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_filter.val, "fire", [
                @bridge.value("change"),
              ]),
            )
            |> ignore
            let v_open : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "textContent"),
                    @bridge.value("整理问题 · 2 份资料"),
                  ),
                )
              }),
            ])
            @bridge.resolve(
              @bridge.checked_call(v_open, "fire", [@bridge.value("click")]),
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
                        "sourceConnection",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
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
      "production asset declaration and native intake contract preserve source context without widening schema",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_build : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("./scripts/assemble-production-files.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [v_build]),
            "includes",
            [@bridge.value("pack_candidate_sources.js")],
          ),
        ])
        |> ignore
        let v_types : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../pack_town_bridge/types.mbt"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_validation : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../pack_town_bridge/validation.mbt"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_store : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../pack_town_bridge_runtime/store.mbt"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_types,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("domain_payload : Json"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_validation,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("candidate.domain_payload is Object"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_store,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("candidate_envelopes.push\\(candidate\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_store,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "candidate identity is already bound to another payload",
            ),
            @bridge.value(""),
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
      "mounted uncertain candidate reopens the same dialog and cannot become an accidental duplicate",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        let mut v_posts : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((v_url : @bridge.V) => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.checked_call(v_url, "endsWith", [
                    @bridge.value("candidates"),
                  ]),
                ) {
                ({
                  let prior = v_posts
                  ({
                    v_posts = @bridge.add(v_posts, @bridge.value(1))
                    v_posts
                  })
                  |> ignore
                  prior
                })
                |> ignore
                return @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.value("Lost connection"),
                  ]),
                )
              }
              return @bridge.checked_invoke(v_reply, [
                {
                  let object_11392 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_11392, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_11392,
                    "projections",
                    @bridge.object([
                      ("projections", @bridge.get(v_state, "projections")),
                    ]),
                  )
                  |> ignore
                  object_11392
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
            let v_choice : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "sourceSubject")
              }),
            ])
            @bridge.put(v_choice, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_choice, "fire", [@bridge.value("change")]),
            )
            |> ignore
            let v_launch : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "textContent"),
                    @bridge.value("整理问题 · 1 份资料"),
                  ),
                )
              }),
            ])
            @bridge.resolve(
              @bridge.checked_call(v_launch, "fire", [@bridge.value("click")]),
            )
            |> ignore
            let v_dialog : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "tagName"),
                    @bridge.value("dialog"),
                  ),
                )
              }),
            ])
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_posts,
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_dialog, "dataset"), "candidatePending"),
              @bridge.value("true"),
            ])
            |> ignore
            @bridge.checked_call(v_dialog, "close", []) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_launch, "fire", [@bridge.value("click")]),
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
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_dialog, "open"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "textContent",
              ),
              @bridge.value("核对并重试"),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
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
      "unavailable freshness fetch and removed destination retain unsent form without POST",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_12238 in @bridge.entries(
            @bridge.list([@bridge.value(true), @bridge.value(false)]),
          ) {
          let v_unavailable : @bridge.V = item_12238
          let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
          @bridge.put(
            @bridge.global("globalThis"),
            "document",
            @bridge.get(v_d, "document"),
          )
          |> ignore
          let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
          let v_changed : @bridge.V = @bridge.checked_invoke(v_make_state, [])
          @bridge.put(
            @bridge.get(
              @bridge.get(v_changed, "capabilities"),
              @bridge.text(@bridge.value(0)),
            ),
            "intake_operation_ids",
            @bridge.list([]),
          )
          |> ignore
          let mut v_posts : @bridge.V = @bridge.value(0)
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              v_state,
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.checked_invoke(v_sources_of, [v_state]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V) => {
                    @bridge.promise(() => {
                      if @bridge.truth(
                          @bridge.checked_call(v_url, "endsWith", [
                            @bridge.value("candidates"),
                          ]),
                        ) {
                        ({
                          let prior = v_posts
                          ({
                            v_posts = @bridge.add(v_posts, @bridge.value(1))
                            v_posts
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                      }
                      return if @bridge.truth(v_unavailable) {
                        @bridge.checked_invoke(v_reply, [
                          @bridge.object([]),
                          @bridge.value(false),
                        ])
                      } else {
                        @bridge.checked_invoke(v_reply, [
                          {
                            let object_12584 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_12584, v_changed,
                            ])
                            |> ignore
                            @bridge.put(
                              object_12584,
                              "projections",
                              @bridge.object([
                                (
                                  "projections",
                                  @bridge.get(v_changed, "projections"),
                                ),
                              ]),
                            )
                            |> ignore
                            object_12584
                          },
                        ])
                      }
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_posts,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "textContent",
              ),
              @bridge.value("提交审阅"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "sourceConnection",
                      )
                    }),
                  ],
                ),
                "every",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_n, "disabled")))
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "legacy manual candidate composer remains compatible without selected projection sources",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_calls : @bridge.V = @bridge.list([])
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              @bridge.checked_invoke(v_make_state, []),
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.list([]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V, v_opts : @bridge.V) => {
                    @bridge.promise(() => {
                      @bridge.checked_call(v_calls, "push", [
                        @bridge.object([("url", v_url), ("opts", v_opts)]),
                      ])
                      |> ignore
                      return @bridge.checked_invoke(v_reply, [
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
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                "url",
              ),
              @bridge.value("/api/pack-bridge/candidates"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                      "opts",
                    ),
                    "body",
                  ),
                ]),
                "domain_payload",
              ),
              @bridge.object([]),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "whole candidate serializer enforces the exact native UTF-8 byte boundary including envelope overhead",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_13545 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:./pack_candidate_sources.js"),
            [],
          ),
        )
        let v_serialize_candidate : @bridge.V = @bridge.get(
          group_13545, "serializeCandidate",
        )
        let v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t : @bridge.V = @bridge.get(
          group_13545, "CANDIDATE_BODY_LIMIT",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t,
          @bridge.value(131072),
        ])
        |> ignore
        let v_value : @bridge.V = @bridge.checked_invoke(v_candidate, [])
        @bridge.put(
          v_value,
          "domain_payload",
          @bridge.object([("padding", @bridge.value(""))]),
        )
        |> ignore
        let v_empty_bytes : @bridge.V = @bridge.checked_call(
          @bridge.global("Buffer"),
          "byteLength",
          [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_value]),
            @bridge.value("utf8"),
          ],
        )
        let v_room : @bridge.V = @bridge.value(
          @bridge.number(v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t) -
          @bridge.number(v_empty_bytes),
        )
        for
          item_13843 in @bridge.entries(
            @bridge.list([
              @bridge.value(""),
              @bridge.value("é"),
              @bridge.value("雪"),
              @bridge.value("🌓"),
            ]),
          ) {
          let v_suffix : @bridge.V = item_13843
          let v_suffix_bytes : @bridge.V = @bridge.checked_call(
            @bridge.global("Buffer"),
            "byteLength",
            [v_suffix, @bridge.value("utf8")],
          )
          @bridge.put(
            @bridge.get(v_value, "domain_payload"),
            "padding",
            @bridge.add(
              @bridge.checked_call(@bridge.value("x"), "repeat", [
                @bridge.value(
                  @bridge.number(v_room) - @bridge.number(v_suffix_bytes),
                ),
              ]),
              v_suffix,
            ),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.global("Buffer"), "byteLength", [
              @bridge.checked_invoke(v_serialize_candidate, [v_value]),
              @bridge.value("utf8"),
            ]),
            @bridge.value(131072),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_value, "domain_payload"),
            "padding",
            @bridge.add(
              @bridge.get(@bridge.get(v_value, "domain_payload"), "padding"),
              @bridge.value("a"),
            ),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
            @bridge.value(() => @bridge.invoke(v_serialize_candidate, [v_value])),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("native 128 KiB"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
        }
        let v_envelope : @bridge.V = @bridge.checked_invoke(v_candidate, [])
        @bridge.put(
          v_envelope,
          "domain_payload",
          @bridge.object([
            (
              "moontown_source_context",
              @bridge.object([("padding", @bridge.value(""))]),
            ),
          ]),
        )
        |> ignore
        let v_context_bytes : @bridge.V = @bridge.checked_call(
          @bridge.global("Buffer"),
          "byteLength",
          [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.get(
                @bridge.get(v_envelope, "domain_payload"),
                "moontown_source_context",
              ),
            ]),
          ],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_envelope, "domain_payload"),
            "moontown_source_context",
          ),
          "padding",
          @bridge.checked_call(@bridge.value("x"), "repeat", [
            @bridge.value(
              @bridge.number(@bridge.value(131072)) -
              @bridge.number(v_context_bytes),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Buffer"), "byteLength", [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.get(
                @bridge.get(v_envelope, "domain_payload"),
                "moontown_source_context",
              ),
            ]),
          ]),
          @bridge.value(131072),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(v_serialize_candidate, [v_envelope])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("including source context and JSON overhead"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_guard : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../cmd/desktop_server/main.mbt"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_guard,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("size < 0 \\|\\| size > 128 \\* 1024"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_guard,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "path == @town_contract.desktop_pack_candidate_path\\(\\)[\\s\\S]*?reject_unsafe_operator_write\\(request, conn\\)",
            ),
            @bridge.value(""),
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
      "oversized ASCII or multibyte envelope is rejected locally with editable form and zero fetches",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_15148 in @bridge.entries(
            @bridge.list([
              @bridge.checked_call(@bridge.value("x"), "repeat", [
                @bridge.value(131072),
              ]),
              @bridge.checked_call(@bridge.value("雪"), "repeat", [
                @bridge.value(44000),
              ]),
              @bridge.checked_call(@bridge.value("🌓"), "repeat", [
                @bridge.value(33000),
              ]),
            ]),
          ) {
          let v_padding : @bridge.V = item_15148
          let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
          @bridge.put(
            @bridge.global("globalThis"),
            "document",
            @bridge.get(v_d, "document"),
          )
          |> ignore
          let mut v_calls : @bridge.V = @bridge.value(0)
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              @bridge.checked_invoke(v_make_state, []),
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.list([]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      ({
                        let prior = v_calls
                        ({
                          v_calls = @bridge.add(v_calls, @bridge.value(1))
                          v_calls
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                      return @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("Must reject locally"),
                        ]),
                      )
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(v_fill.val, [v_d])
            @bridge.put(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_n, "spellcheck"),
                      @bridge.value(false),
                    ),
                  )
                }),
              ]),
              "value",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("padding", v_padding)]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("native 128 KiB request limit"),
                    ])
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
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "spellcheck"),
                        @bridge.value(false),
                      ),
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "definite native size rejection unlocks correction instead of trapping identical retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let mut v_calls : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            let v_dialog : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "candidateDialog"),
              [
                @bridge.checked_invoke(v_make_state, []),
                @bridge.value(() => @bridge.promise(() => @bridge.missing)),
                @bridge.list([]),
                @bridge.object([
                  (
                    "fetcher",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        ({
                          let prior = v_calls
                          ({
                            v_calls = @bridge.add(v_calls, @bridge.value(1))
                            v_calls
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                        return @bridge.object([
                          ("status", @bridge.value(413)),
                          ("ok", @bridge.value(false)),
                          (
                            "json",
                            @bridge.value(() => {
                              @bridge.promise(() => {
                                @bridge.object([
                                  ("ok", @bridge.value(false)),
                                  (
                                    "error",
                                    @bridge.value("request body too large"),
                                  ),
                                ])
                              })
                            }),
                          ),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            )
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_dialog, "dataset"), "candidatePending"),
              @bridge.value("false"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "type"),
                        @bridge.value("submit"),
                      ),
                    )
                  }),
                ]),
                "textContent",
              ),
              @bridge.value("提交审阅"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "spellcheck"),
                        @bridge.value(false),
                      ),
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("before intake"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "public town shows one actionable account boundary without probing private Pack APIs or mounting forms",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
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
          "__MOONTOWN_PUBLIC_PLATFORM",
          @bridge.value(true),
        )
        |> ignore
        let mut v_calls : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              ({
                let prior = v_calls
                ({
                  v_calls = @bridge.add(v_calls, @bridge.value(1))
                  v_calls
                })
                |> ignore
                prior
              })
              |> ignore
              return @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), [
                  @bridge.value("Public town must not probe Pack APIs"),
                ]),
              )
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "packBridgeWorkspace",
                    )
                  }),
                ]),
                "hidden",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "packAccountLink")
                  }),
                ]),
                "href",
              ),
              @bridge.value("/user/"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("登录账户不代表工作区已连接"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "vocabularyExplorer",
                            ),
                            () => {
                              @bridge.get(
                                @bridge.get(v_n, "dataset"),
                                "observationChanges",
                              )
                            },
                          ),
                          () => {
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "materialDiscovery",
                            )
                          },
                        ),
                        () => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "crossPackQuestion",
                          )
                        },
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
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "tagName"),
                          @bridge.value("textarea"),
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
            None
          })
          @bridge.remove(
            @bridge.global("globalThis"),
            "__MOONTOWN_PUBLIC_PLATFORM",
          )
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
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
      "hosted scope failure never probes APIs and offers reload rather than a false empty research workspace",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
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
          "__MOONTOWN_BASE_PATH",
          @bridge.value("/moontown/workspace"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__MOONTOWN_SCOPE_READY",
          @bridge.value(false),
        )
        |> ignore
        let mut v_calls : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              ({
                let prior = v_calls
                ({
                  v_calls = @bridge.add(v_calls, @bridge.value(1))
                  v_calls
                })
                |> ignore
                prior
              })
              |> ignore
              return @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), [
                  @bridge.value("Scope is not ready"),
                ]),
              )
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "packBridgeRetry")
                  }),
                ]),
                "textContent",
              ),
              @bridge.value("重新载入"),
            ])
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
                          @bridge.value("textarea"),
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
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "__MOONTOWN_BASE_PATH")
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "__MOONTOWN_SCOPE_READY")
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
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
      "401, 403, 404, malformed and empty capabilities stay concise and never construct discovery forms",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_old_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            for
              item_18402 in @bridge.entries(
                @bridge.list([
                  @bridge.object([
                    ("status", @bridge.value(401)),
                    ("ok", @bridge.value(false)),
                  ]),
                  @bridge.object([
                    ("status", @bridge.value(403)),
                    ("ok", @bridge.value(false)),
                  ]),
                  @bridge.object([
                    ("status", @bridge.value(404)),
                    ("ok", @bridge.value(false)),
                  ]),
                  @bridge.checked_invoke(v_reply, [@bridge.object([])]),
                  @bridge.checked_invoke(v_reply, [
                    @bridge.object([
                      ("capabilities", @bridge.list([])),
                      ("lifecycles", @bridge.list([])),
                      (
                        "projections",
                        @bridge.object([("projections", @bridge.list([]))]),
                      ),
                    ]),
                  ]),
                ]),
              ) {
              let v_result : @bridge.V = item_18402
              let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
              @bridge.put(
                @bridge.global("globalThis"),
                "document",
                @bridge.get(v_d, "document"),
              )
              |> ignore
              let mut v_calls : @bridge.V = @bridge.value(0)
              @bridge.put(
                @bridge.global("globalThis"),
                "fetch",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    ({
                      let prior = v_calls
                      ({
                        v_calls = @bridge.add(v_calls, @bridge.value(1))
                        v_calls
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                    return v_result
                  })
                }),
              )
              |> ignore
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
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_calls,
                @bridge.value(1),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "packBridgeWorkspace",
                      )
                    }),
                  ]),
                  "hidden",
                ),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.checked_call(v_d, "find", [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "packBridgeEmpty",
                      )
                    }),
                  ]),
                  "hidden",
                ),
                @bridge.value(false),
              ])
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
                            @bridge.value("textarea"),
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
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "packBridgeRetry")
                  }),
                ]),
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
                          "vocabularyExplorer",
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
                @bridge.value(0),
              ])
              |> ignore
            }
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "connected workspace exposes exactly one discovery mode while keeping source selections and drafts mounted",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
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
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_invoke(v_reply, [
                {
                  let object_19446 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_19446, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_19446,
                    "projections",
                    @bridge.object([
                      ("projections", @bridge.get(v_state, "projections")),
                    ]),
                  )
                  |> ignore
                  object_19446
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
            let v_panes : @bridge.V = @bridge.checked_call(
              @bridge.checked_call(v_d, "all", []),
              "filter",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "packDiscoveryPane")
                }),
              ],
            )
            let v_mode : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "packDiscoveryMode")
              }),
            ])
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_panes, "length"),
              @bridge.value(5),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(
                @bridge.checked_call(v_panes, "filter", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_n, "hidden")))
                  }),
                ]),
                "map",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "packDiscoveryPane",
                    )
                  }),
                ],
              ),
              @bridge.list([@bridge.value("browse")]),
            ])
            |> ignore
            let v_source : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "sourceSubject")
              }),
            ])
            @bridge.put(v_source, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_source, "fire", [@bridge.value("change")]),
            )
            |> ignore
            for
              item_19932 in @bridge.entries(
                @bridge.list([
                  @bridge.value("vocabulary"),
                  @bridge.value("changes"),
                  @bridge.value("shared"),
                  @bridge.value("question"),
                  @bridge.value("browse"),
                ]),
              ) {
              let v_key : @bridge.V = item_19932
              @bridge.put(v_mode, "value", v_key) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_mode, "fire", [@bridge.value("change")]),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [
                  @bridge.checked_call(
                    @bridge.checked_call(v_panes, "filter", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_n, "hidden")),
                        )
                      }),
                    ]),
                    "map",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "packDiscoveryPane",
                        )
                      }),
                    ],
                  ),
                  @bridge.list([v_key]),
                ],
              )
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_source, "checked"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_n, "textContent"),
                      @bridge.value("整理问题 · 1 份资料"),
                    ),
                  )
                }),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "tagName"),
                            @bridge.value("details"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_n, "open")),
                          )
                        },
                      ),
                      () => {
                        @bridge.call(@bridge.get(v_n, "children"), "some", [
                          @bridge.value((v_c : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_c, "textContent"),
                                @bridge.value("高级 · 检索规则与文件"),
                              ),
                            )
                          }),
                        ])
                      },
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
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
      "outage hides the whole workspace and retry restores the selected mode without automatic POST",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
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
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        let mut v_fail : @bridge.V = @bridge.value(false)
        let mut v_posts : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((v_url : @bridge.V) => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.checked_call(v_url, "endsWith", [
                    @bridge.value("candidates"),
                  ]),
                ) {
                ({
                  let prior = v_posts
                  ({
                    v_posts = @bridge.add(v_posts, @bridge.value(1))
                    v_posts
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if @bridge.truth(v_fail) {
                return @bridge.object([
                  ("status", @bridge.value(404)),
                  ("ok", @bridge.value(false)),
                ])
              }
              return @bridge.checked_invoke(v_reply, [
                {
                  let object_20763 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_20763, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_20763,
                    "projections",
                    @bridge.object([
                      ("projections", @bridge.get(v_state, "projections")),
                    ]),
                  )
                  |> ignore
                  object_20763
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
            let v_launch : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_n, "dataset"), "packBridgePanel"),
                    @bridge.value("launch"),
                  ),
                )
              }),
            ])
            @bridge.resolve(
              @bridge.checked_call(v_launch, "fire", [@bridge.value("click")]),
            )
            |> ignore
            let v_mode : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "packDiscoveryMode")
              }),
            ])
            @bridge.put(v_mode, "value", @bridge.value("changes")) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_mode, "fire", [@bridge.value("change")]),
            )
            |> ignore
            ({
              v_fail = @bridge.value(true)
              v_fail
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_launch, "fire", [@bridge.value("click")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "packBridgeWorkspace",
                    )
                  }),
                ]),
                "hidden",
              ),
              @bridge.value(true),
            ])
            |> ignore
            ({
              v_fail = @bridge.value(false)
              v_fail
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "packBridgeRetry")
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
                      "packBridgeWorkspace",
                    )
                  }),
                ]),
                "hidden",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_mode, "value"),
              @bridge.value("changes"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_posts,
              @bridge.value(0),
            ])
            |> ignore
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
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
      "candidate parameters are advanced by default, invalid JSON reveals correction, and public mode never posts",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let mut v_calls : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              @bridge.checked_invoke(v_make_state, []),
              @bridge.value(() => @bridge.promise(() => @bridge.missing)),
              @bridge.list([]),
              @bridge.object([
                (
                  "fetcher",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      ({
                        let prior = v_calls
                        ({
                          v_calls = @bridge.add(v_calls, @bridge.value(1))
                          v_calls
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                      return @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("Must not send"),
                        ]),
                      )
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(v_fill.val, [v_d])
            let v_payload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "spellcheck"),
                    @bridge.value(false),
                  ),
                )
              }),
            ])
            let v_details : @bridge.V = @bridge.get(
              @bridge.get(v_payload, "parent"),
              "parent",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_details, "tagName"),
              @bridge.value("details"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_invoke(@bridge.global("Boolean"), [
                @bridge.get(v_details, "open"),
              ]),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.put(v_payload, "value", @bridge.value("{bad")) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_details, "open"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.put(v_payload, "value", @bridge.value("{}")) |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              @bridge.value(true),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("没有发送候选"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.remove(
            @bridge.global("globalThis"),
            "__MOONTOWN_PUBLIC_PLATFORM",
          )
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Pack requests resolve standalone, authenticated workspace and embedded product mounts without doubling the base",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_old_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_old_location : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "location",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            for
              item_22455 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(""),
                    @bridge.value("/index.html"),
                    @bridge.value(""),
                  ]),
                  @bridge.list([
                    @bridge.value("/moontown"),
                    @bridge.value("/moontown/index.html"),
                    @bridge.value("/moontown"),
                  ]),
                  @bridge.list([
                    @bridge.value("/moontown/workspace"),
                    @bridge.value("/moontown/workspace/index.html"),
                    @bridge.value("/moontown/workspace"),
                  ]),
                  @bridge.list([
                    @bridge.value(""),
                    @bridge.value("/pack-apps/moontown/index.html"),
                    @bridge.value("/pack-apps/moontown"),
                  ]),
                ]),
              ) {
              let group_22465 : @bridge.V = item_22455
              let v_base : @bridge.V = @bridge.get(group_22465, "0")
              let v_pathname : @bridge.V = @bridge.get(group_22465, "1")
              let v_prefix : @bridge.V = @bridge.get(group_22465, "2")
              @bridge.put(
                @bridge.global("globalThis"),
                "__MOONTOWN_BASE_PATH",
                v_base,
              )
              |> ignore
              @bridge.put(
                @bridge.global("globalThis"),
                "location",
                @bridge.object([("pathname", v_pathname)]),
              )
              |> ignore
              @bridge.put(
                @bridge.global("globalThis"),
                "__MOONTOWN_SCOPE_READY",
                @bridge.value(true),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.checked_invoke(
                  @bridge.get(bindings, "packProductPath"),
                  [@bridge.value("/api/pack-bridge")],
                ),
                @bridge.value("" + @bridge.text(v_prefix) + "/api/pack-bridge"),
              ])
              |> ignore
              let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
              let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
              let v_calls : @bridge.V = @bridge.list([])
              @bridge.put(
                @bridge.global("globalThis"),
                "document",
                @bridge.get(v_d, "document"),
              )
              |> ignore
              @bridge.put(
                @bridge.global("globalThis"),
                "fetch",
                @bridge.value((v_url : @bridge.V, v_opts : @bridge.V) => {
                  @bridge.promise(() => {
                    @bridge.checked_call(v_calls, "push", [
                      @bridge.object([("url", v_url), ("opts", v_opts)]),
                    ])
                    |> ignore
                    return @bridge.checked_invoke(v_reply, [
                      {
                        let object_23045 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_23045, v_state,
                        ])
                        |> ignore
                        @bridge.put(
                          object_23045,
                          "projections",
                          @bridge.object([
                            ("projections", @bridge.get(v_state, "projections")),
                          ]),
                        )
                        |> ignore
                        object_23045
                      },
                    ])
                  })
                }),
              )
              |> ignore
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
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                  "url",
                ),
                @bridge.value("" + @bridge.text(v_prefix) + "/api/pack-bridge"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                    "opts",
                  ),
                  "credentials",
                ),
                @bridge.value("same-origin"),
              ])
              |> ignore
              @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
                v_state,
                @bridge.value(() => @bridge.promise(() => @bridge.missing)),
                @bridge.checked_invoke(v_sources_of, [v_state]),
                @bridge.object([
                  (
                    "fetcher",
                    @bridge.value((v_url : @bridge.V, v_opts : @bridge.V) => {
                      @bridge.promise(() => {
                        @bridge.checked_call(v_calls, "push", [
                          @bridge.object([("url", v_url), ("opts", v_opts)]),
                        ])
                        |> ignore
                        return @bridge.checked_invoke(v_reply, [
                          if @bridge.truth(
                              @bridge.checked_call(v_url, "endsWith", [
                                @bridge.value("candidates"),
                              ]),
                            ) {
                            @bridge.object([
                              (
                                "receipt",
                                @bridge.object([
                                  ("status", @bridge.value("review-pending")),
                                ]),
                              ),
                            ])
                          } else {
                            let object_23490 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_23490, v_state,
                            ])
                            |> ignore
                            @bridge.put(
                              object_23490,
                              "projections",
                              @bridge.object([
                                (
                                  "projections",
                                  @bridge.get(v_state, "projections"),
                                ),
                              ]),
                            )
                            |> ignore
                            object_23490
                          },
                        ])
                      })
                    }),
                  ),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_fill.val, [v_d]),
                  "fire",
                  [@bridge.value("submit")],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                  "url",
                ),
                @bridge.value("" + @bridge.text(v_prefix) + "/api/pack-bridge"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(2))),
                  "url",
                ),
                @bridge.value(
                  "" + @bridge.text(v_prefix) + "/api/pack-bridge/candidates",
                ),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_calls, @bridge.text(@bridge.value(2))),
                    "opts",
                  ),
                  "credentials",
                ),
                @bridge.value("same-origin"),
              ])
              |> ignore
            }
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.remove(@bridge.global("globalThis"), "__MOONTOWN_BASE_PATH")
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "__MOONTOWN_SCOPE_READY")
          |> ignore
          @bridge.put(@bridge.global("globalThis"), "location", v_old_location)
          |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "read-only Pack capabilities keep material browsing but cannot open a destinationless submission form",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        let v_old_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state, [])
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        for item_24160 in @bridge.entries(@bridge.get(v_state, "capabilities")) {
          let v_capability : @bridge.V = item_24160
          @bridge.put(v_capability, "intake_operation_ids", @bridge.list([]))
          |> ignore
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_invoke(v_reply, [
                {
                  let object_24271 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_24271, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_24271,
                    "projections",
                    @bridge.object([
                      ("projections", @bridge.get(v_state, "projections")),
                    ]),
                  )
                  |> ignore
                  object_24271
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(@bridge.get(v_n, "dataset"), "sourceSubject")
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            let v_launch : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "textContent"),
                    @bridge.value("整理问题"),
                  ),
                )
              }),
            ])
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_launch, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_launch, "fire", [@bridge.value("click")]),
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
            None
          })
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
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
      "Pack disclosures retain light-surface contrast and hidden modes cannot be overridden by existing grid styles",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_css : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("./styles/pack-bridge-panel.css"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\.pack-bridge-panel \\[hidden\\],[\\s\\S]*?display: none !important",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\.pack-bridge-panel \\.town-advanced,[\\s\\S]*?var\\(--town-ui-ink, #334155\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
