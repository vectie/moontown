///|
/// src/ui/rabbita-town/pack_vocabulary.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_subject : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_state_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_search : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill_candidate : Ref[@bridge.V] = Ref(@bridge.missing)
  v_subject.val = @bridge.value((v_id : @bridge.V, v_summary : @bridge.V) => {
    return @bridge.object([
      (
        "subject_ref",
        @bridge.value("observations/" + @bridge.text(v_id) + ".json"),
      ),
      ("schema_id", @bridge.value("fixture-draft")),
      ("title", @bridge.value("" + @bridge.text(v_id) + " signal")),
      ("summary", v_summary),
      ("lifecycle_state", @bridge.value("draft")),
      (
        "evidence_refs",
        @bridge.list([@bridge.value("evidence/" + @bridge.text(v_id) + ".json")]),
      ),
      ("operation_ids", @bridge.list([@bridge.value("fixture.inspect")])),
      ("attention", @bridge.value("review")),
      ("place_refs", @bridge.list([])),
      ("related_refs", @bridge.list([])),
      ("workflow_refs", @bridge.list([])),
      ("run_refs", @bridge.list([])),
      ("domain_payload", @bridge.object([])),
    ])
  })
  v_state_of.val = @bridge.value(() => {
    return @bridge.object([
      (
        "capabilities",
        @bridge.call(
          @bridge.list([
            @bridge.value("bridge-fixture"),
            @bridge.value("second-fixture"),
          ]),
          "map",
          [
            @bridge.value((v_pack_id : @bridge.V) => {
              @bridge.object([
                ("pack_id", v_pack_id),
                (
                  "intake_operation_ids",
                  @bridge.list([@bridge.value("fixture.candidate.intake")]),
                ),
              ])
            }),
          ],
        ),
      ),
      (
        "lifecycles",
        @bridge.call(
          @bridge.list([
            @bridge.value("bridge-fixture"),
            @bridge.value("second-fixture"),
          ]),
          "map",
          [
            @bridge.value((v_pack_id : @bridge.V) => {
              @bridge.object([
                ("pack_id", v_pack_id),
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
          @bridge.list([
            @bridge.value("bridge-fixture"),
            @bridge.value("second-fixture"),
          ]),
          "map",
          [
            @bridge.value((v_pack_id : @bridge.V, v_i : @bridge.V) => {
              @bridge.object([
                ("contract_id", @bridge.value("moontown.pack-projection.v1")),
                ("pack_id", v_pack_id),
                ("product_id", v_pack_id),
                ("version", @bridge.value("1.0.0")),
                ("generated_at", @bridge.value("2026-10-13T08:00:00Z")),
                (
                  "subjects",
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                    ) {
                    @bridge.list([
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("interviews"),
                        @bridge.value(
                          "Customers request spreadsheet export for monthly reporting.",
                        ),
                      ]),
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("cost"),
                        @bridge.value(
                          "Export pricing remains an open question.",
                        ),
                      ]),
                    ])
                  } else {
                    @bridge.list([
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("field-notes"),
                        @bridge.value(
                          "Researchers manually export spreadsheet data after field visits.",
                        ),
                      ]),
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("shipping"),
                        @bridge.value(
                          "Shipping is unrelated to this reporting question.",
                        ),
                      ]),
                    ])
                  },
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
  v_lens.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_terms : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([@bridge.value("export")])
    })
    return @bridge.object([
      ("contract_id", @bridge.value("moontown.vocabulary-lens.v1")),
      ("method", @bridge.get(bindings, "VOCABULARY_METHOD")),
      ("accepted_knowledge", @bridge.value(false)),
      ("label", @bridge.value("A shared export need?")),
      (
        "scope_pack_ids",
        @bridge.list([
          @bridge.value("bridge-fixture"),
          @bridge.value("second-fixture"),
        ]),
      ),
      ("mode", @bridge.value("any")),
      ("terms", v_terms),
      ("ignored_suggestions", @bridge.list([@bridge.value("signal")])),
    ])
  })
  // Shipped handlers in a small event-DOM substitute, not a real browser claim.
  v_dom.val = @bridge.value(() => {
    let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : Ref[@bridge.V] = Ref(@bridge.missing)
    v__node.val = @bridge.factory(arguments => {
      let instance_10525 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_10525,
        "append",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            for item_10761 in @bridge.entries(v_nodes) {
              let v_node : @bridge.V = item_10761
              @bridge.call(@bridge.get(instance_10525, "children"), "push", [
                v_node,
              ])
              |> ignore
              @bridge.put(v_node, "parent", instance_10525) |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_10525, "tagName"),
                        @bridge.value("select"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_10525, "value")),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  instance_10525,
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
        instance_10525,
        "setAttribute",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_10525, @bridge.text(v_key), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_10525,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_10525, "events"),
            @bridge.text(v_type),
            v_fn,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_10525,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            @bridge.put(instance_10525, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_10525,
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
        instance_10525,
        "remove",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(instance_10525, "parent")) {
            @bridge.put(
              @bridge.get(instance_10525, "parent"),
              "children",
              @bridge.call(
                @bridge.get(@bridge.get(instance_10525, "parent"), "children"),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_n, instance_10525))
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
        instance_10525,
        "showModal",
        @bridge.value(() => {
          @bridge.put(instance_10525, "open", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_10525,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_10525, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_10525,
        "click",
        @bridge.value(() => {
          return @bridge.call(instance_10525, "fire", [@bridge.value("click")])
        }),
      )
      |> ignore
      @bridge.put(
        instance_10525,
        "fire",
        @bridge.value((v_type : @bridge.V) => {
          @bridge.promise(() => {
            return @bridge.checked_method_if(
              @bridge.get(instance_10525, "events"),
              @bridge.text(v_type),
              [
                @bridge.object([
                  ("target", instance_10525),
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
          @bridge.put(instance_10525, "tagName", v_tag) |> ignore
          @bridge.put(instance_10525, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_10525, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_10525, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_10525, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_10525, "textContent", @bridge.value(""))
          |> ignore
          @bridge.put(instance_10525, "disabled", @bridge.value(false))
          |> ignore
          @bridge.put(instance_10525, "open", @bridge.value(false)) |> ignore
          @bridge.put(instance_10525, "files", @bridge.list([])) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_10525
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
        @bridge.value(() => {
          @bridge.call(@bridge.invoke(v_all.val, []), "find", [
            @bridge.value((v_n : @bridge.V) => {
              @bridge.get(@bridge.get(v_n, "dataset"), "packBridgePanel")
            }),
          ])
        }),
      ),
    ])
    return @bridge.object([
      ("document", v_document),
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
    ])
  })
  v_mount.val = @bridge.value((
    v_d : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_state : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.invoke(v_state_of.val, [])
    })
    let v_ui : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createVocabularyExplorer"),
      [
        {
          let object_11872 = @bridge.object([])
          @bridge.put(
            object_11872,
            "onPropose",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.put(
            object_11872,
            "resumePending",
            @bridge.value(() => @bridge.value(false)),
          )
          |> ignore
          @bridge.put(
            object_11872,
            "download",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_11872, v_options,
          ])
          |> ignore
          object_11872
        },
      ],
    )
    @bridge.call(@bridge.get(@bridge.get(v_d, "document"), "body"), "append", [
      @bridge.get(v_ui, "section"),
    ])
    |> ignore
    @bridge.call(v_ui, "refresh", [
      v_state,
      @bridge.construct(@bridge.global("Set"), [
        @bridge.list([
          @bridge.value("bridge-fixture"),
          @bridge.value("second-fixture"),
        ]),
      ]),
    ])
    |> ignore
    return v_ui
  })
  v_search.val = @bridge.value((v_d : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_text : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value("export")
      })
      let v_input : @bridge.V = @bridge.checked_call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyTerms")
        }),
      ])
      @bridge.put(v_input, "value", v_text) |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_input, "fire", [@bridge.value("input")]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_select.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.promise(() => {
      for item_12236 in @bridge.entries(v_keys.val) {
        let v_key : @bridge.V = item_12236
        let v_choose : @bridge.V = @bridge.checked_call(v_d, "find", [
          @bridge.value((v_n : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyChoose"),
                v_key,
              ),
            )
          }),
        ])
        @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_fill_candidate.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.put(
      @bridge.call(v_d, "find", [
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
      @bridge.value("Investigate shared spreadsheet export friction"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.method_if(@bridge.get(v_n, "placeholder"), "startsWith", [
            @bridge.value("Why this"),
          ])
        }),
      ]),
      "value",
      @bridge.value(
        "Check whether customer reporting and field research need a common export primitive.",
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.call(v_d, "all", []), "filter", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "sourceConnection")
        }),
      ]),
      "forEach",
      [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.put(
            v_n,
            "value",
            @bridge.value(
              "The excerpt names spreadsheet export; compare dates and actual user needs before drawing a conclusion.",
            ),
          )
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "sourceUncertainty")
        }),
      ]),
      "value",
      @bridge.value(
        "Reject if these audiences need incompatible formats or the shared word hides different jobs.",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_n, "spellcheck"), @bridge.value(false)),
          )
        }),
      ]),
      "value",
      @bridge.value("{\"experiment_kind\":\"interview\"}"),
    )
    |> ignore
    return @bridge.call(v_d, "find", [
      @bridge.value((v_n : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_n, "tagName"), @bridge.value("form")),
        )
      }),
    ])
  })
  v_keys.val = @bridge.list([
    @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
      @bridge.value("bridge-fixture"),
      @bridge.value("observations/interviews.json"),
    ]),
    @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
      @bridge.value("second-fixture"),
      @bridge.value("observations/field-notes.json"),
    ]),
  ])
  let v_wire : @bridge.V = @bridge.value((v_state : @bridge.V) => {
    let object_2248 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_2248, v_state])
    |> ignore
    @bridge.put(
      object_2248,
      "projections",
      @bridge.object([("projections", @bridge.get(v_state, "projections"))]),
    )
    |> ignore
    object_2248
  })
  let v_reply : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.object([
      ("ok", @bridge.value(true)),
      ("json", @bridge.value(() => @bridge.promise(() => { return v_value }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Unicode whole-word matching normalizes compatible forms and accents without substring or stemming",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "vocabularyWords"), [
          @bridge.value(
            "CAFÉ Café ＥＸＰＯＲＴ export-ready 北京 数据 Ελληνικά Пример 123",
          ),
        ]),
        @bridge.list([
          @bridge.value("café"),
          @bridge.value("export"),
          @bridge.value("ready"),
          @bridge.value("北京"),
          @bridge.value("数据"),
          @bridge.value("ελληνικά"),
          @bridge.value("пример"),
          @bridge.value("123"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "vocabularyTerms"), [
          @bridge.list([
            @bridge.value("EXPORT"),
            @bridge.value("export"),
            @bridge.value("ＣＡＦÉ"),
          ]),
        ]),
        @bridge.list([@bridge.value("café"), @bridge.value("export")]),
      ])
      |> ignore
      let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_state, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.value("Café export-ready importing exports"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              v_state,
              @bridge.invoke(v_lens.val, [
                @bridge.list([@bridge.value("café")]),
              ]),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              v_state,
              @bridge.invoke(v_lens.val, [@bridge.list([@bridge.value("port")])]),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              v_state,
              @bridge.invoke(v_lens.val, [
                @bridge.list([@bridge.value("import")]),
              ]),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "vocabularyTerms"), [
            @bridge.list([@bridge.value("two words")]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("individual whole words"),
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
      "ranked suggestions discover distinct-path cross-pack vocabulary and count each observation only once",
    ),
    @bridge.value(() => {
      let v_term : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
      let v_original : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_state],
      )
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_state, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.add(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_state, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "subjects",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "summary",
          ),
          @bridge.value(" Export EXPORT the and 123."),
        ),
      )
      |> ignore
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
        @bridge.add(
          @bridge.get(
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
          ),
          @bridge.value(" the and 123."),
        ),
      )
      |> ignore
      let v_saved : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_state],
      )
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [v_state, @bridge.invoke(v_lens.val, [])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_state]),
        v_saved,
      ])
      |> ignore
      v_term.val = @bridge.call(@bridge.get(v_report, "suggestions"), "find", [
        @bridge.value((v_s : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_s, "term"), @bridge.value("export")),
          )
        }),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_term.val, "pack_ids"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_term.val, "observation_count"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_report, "suggestions"), "some", [
              @bridge.value((v_s : @bridge.V) => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("the"),
                    @bridge.value("and"),
                    @bridge.value("123"),
                    @bridge.value("signal"),
                  ]),
                  "includes",
                  [@bridge.get(v_s, "term")],
                )
              }),
            ]),
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "rows"),
              @bridge.text(@bridge.value(0)),
            ),
            "source",
          ),
          "evidence_refs",
        ),
        @bridge.list([@bridge.value("evidence/cost.json")]),
      ])
      |> ignore
      let v_stable : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [@bridge.invoke(v_state_of.val, []), @bridge.invoke(v_lens.val, [])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.invoke(v_state_of.val, []),
        ]),
        v_original,
      ])
      |> ignore
      let v_reordered : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.call(@bridge.get(v_reordered, "projections"), "reverse", [])
      |> ignore
      @bridge.call(@bridge.get(v_reordered, "projections"), "forEach", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(@bridge.get(v_p, "subjects"), "reverse", [])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
          v_reordered,
          @bridge.invoke(v_lens.val, []),
        ]),
        v_stable,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ANY is a union and ALL requires every word in each observation; explicit stop words remain searchable",
    ),
    @bridge.value(() => {
      let v_any : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [
          @bridge.invoke(v_state_of.val, []),
          {
            let object_4392 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4392,
              @bridge.invoke(v_lens.val, [
                @bridge.list([
                  @bridge.value("export"),
                  @bridge.value("spreadsheet"),
                ]),
              ]),
            ])
            |> ignore
            @bridge.put(object_4392, "mode", @bridge.value("any")) |> ignore
            object_4392
          },
        ],
      )
      let v_all : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [
          @bridge.invoke(v_state_of.val, []),
          {
            let object_4489 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4489,
              @bridge.invoke(v_lens.val, [
                @bridge.list([
                  @bridge.value("export"),
                  @bridge.value("spreadsheet"),
                ]),
              ]),
            ])
            |> ignore
            @bridge.put(object_4489, "mode", @bridge.value("all")) |> ignore
            object_4489
          },
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_any, "rows"), "length"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_all, "rows"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              @bridge.invoke(v_state_of.val, []),
              @bridge.invoke(v_lens.val, [@bridge.list([@bridge.value("for")])]),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              @bridge.invoke(v_state_of.val, []),
              @bridge.invoke(v_lens.val, [@bridge.list([])]),
            ]),
            "rows",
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
      "every suggestion obeys lens word bounds before and after Unicode normalization and roundtrips",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
      let v_boundary : @bridge.V = @bridge.call(@bridge.value("x"), "repeat", [
        @bridge.value(100),
      ])
      let v_oversized : @bridge.V = @bridge.call(@bridge.value("y"), "repeat", [
        @bridge.value(101),
      ])
      let v_accepted_ligatures : @bridge.V = @bridge.call(
        @bridge.value("ﬃ"),
        "repeat",
        [@bridge.value(33)],
      )
      let v_oversized_ligatures : @bridge.V = @bridge.call(
        @bridge.value("ﬃ"),
        "repeat",
        [@bridge.value(34)],
      )
      let v_summary : @bridge.V = @bridge.value(
        "" +
        @bridge.text(v_boundary) +
        " " +
        @bridge.text(v_oversized) +
        " " +
        @bridge.text(v_accepted_ligatures) +
        " " +
        @bridge.text(v_oversized_ligatures) +
        " export",
      )
      @bridge.call(@bridge.get(v_state, "projections"), "forEach", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.put(
            @bridge.get(
              @bridge.get(v_p, "subjects"),
              @bridge.text(@bridge.value(0)),
            ),
            "summary",
            v_summary,
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [v_state, @bridge.invoke(v_lens.val, [@bridge.list([])])],
      )
      let v_terms : @bridge.V = @bridge.call(
        @bridge.get(v_report, "suggestions"),
        "map",
        [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "term"))],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_terms, "includes", [v_boundary]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_terms, "includes", [
          @bridge.call(@bridge.value("ffi"), "repeat", [@bridge.value(33)]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(@bridge.call(v_terms, "includes", [v_oversized])),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_terms, "includes", [
              @bridge.call(@bridge.value("ffi"), "repeat", [@bridge.value(34)]),
            ]),
          ),
        ),
      ])
      |> ignore
      for item_5483 in @bridge.entries(v_terms) {
        let v_term : @bridge.V = item_5483
        let v_selected : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "parseVocabularyLens"),
          [
            @bridge.invoke(@bridge.get(bindings, "serializeVocabularyLens"), [
              @bridge.invoke(v_lens.val, [@bridge.list([v_term])]),
            ]),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_selected, "terms"),
          @bridge.list([v_term]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(
                  @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
                    v_state, v_selected,
                  ]),
                  "rows",
                ),
                "length",
              ),
              @bridge.value(2),
              ">=",
            ),
          ),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "vocabularyTerms"), [
          @bridge.list([v_accepted_ligatures]),
        ]),
        @bridge.list([
          @bridge.call(@bridge.value("ffi"), "repeat", [@bridge.value(33)]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "vocabularyTerms"), [
            @bridge.list([v_oversized]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("100 characters"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "vocabularyTerms"), [
            @bridge.list([v_oversized_ligatures]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("after normalization"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseVocabularyLens"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              {
                let object_5996 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5996,
                  @bridge.invoke(v_lens.val, []),
                ])
                |> ignore
                @bridge.put(
                  object_5996,
                  "ignored_suggestions",
                  @bridge.list([v_oversized_ligatures]),
                )
                |> ignore
                object_5996
              },
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("after normalization"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
                  v_state,
                  @bridge.invoke(v_lens.val, [
                    @bridge.list([@bridge.value("export")]),
                  ]),
                ]),
                "rows",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "source",
          ),
          "summary",
        ),
        v_summary,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "lens roundtrip preserves editable scope and word semantics and strips unknown claims",
    ),
    @bridge.value(() => {
      let v_restored : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseVocabularyLens"),
        [
          @bridge.invoke(@bridge.get(bindings, "serializeVocabularyLens"), [
            {
              let object_6339 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6339,
                @bridge.invoke(v_lens.val, [
                  @bridge.list([@bridge.value("EXPORT")]),
                ]),
              ])
              |> ignore
              @bridge.put(object_6339, "extra", @bridge.value("discard"))
              |> ignore
              object_6339
            },
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_restored,
        @bridge.invoke(v_lens.val, []),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_restored, "extra"),
        @bridge.missing,
      ])
      |> ignore
      let v_foreign : @bridge.V = {
        let object_6479 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_6479,
          @bridge.invoke(v_lens.val, []),
        ])
        |> ignore
        @bridge.put(
          object_6479,
          "scope_pack_ids",
          @bridge.list([@bridge.value("not-installed")]),
        )
        |> ignore
        object_6479
      }
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverVocabulary"),
        [
          @bridge.invoke(v_state_of.val, []),
          @bridge.invoke(@bridge.get(bindings, "parseVocabularyLens"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [v_foreign]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_report, "gaps"),
            @bridge.text(@bridge.value(0)),
          ),
          "pack_id",
        ),
        @bridge.value("not-installed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_report, "rows"), "length"),
        @bridge.value(0),
      ])
      |> ignore
      for
        item_6716 in @bridge.entries(
          @bridge.list([
            {
              let object_6737 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6737,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_6737,
                "accepted_knowledge",
                @bridge.value(true),
              )
              |> ignore
              object_6737
            },
            {
              let object_6778 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6778,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_6778,
                "method",
                @bridge.value("semantic-embedding"),
              )
              |> ignore
              object_6778
            },
            {
              let object_6823 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6823,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(object_6823, "scope_pack_ids", @bridge.list([]))
              |> ignore
              object_6823
            },
            {
              let object_6862 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6862,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_6862,
                "scope_pack_ids",
                @bridge.list([@bridge.value("a"), @bridge.value("a")]),
              )
              |> ignore
              object_6862
            },
            {
              let object_6905 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6905,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(object_6905, "mode", @bridge.value("maybe")) |> ignore
              object_6905
            },
            {
              let object_6935 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6935,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_6935,
                "terms",
                @bridge.list([@bridge.value("word phrase")]),
              )
              |> ignore
              object_6935
            },
            {
              let object_6978 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6978,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_6978,
                "terms",
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(13)]),
                  "fill",
                  [@bridge.value("export")],
                ),
              )
              |> ignore
              object_6978
            },
            {
              let object_7026 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7026,
                @bridge.invoke(v_lens.val, []),
              ])
              |> ignore
              @bridge.put(
                object_7026,
                "ignored_suggestions",
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(101)]),
                  "fill",
                  [@bridge.value("noise")],
                ),
              )
              |> ignore
              object_7026
            },
          ]),
        ) {
        let v_value : @bridge.V = item_6716
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseVocabularyLens"), [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseVocabularyLens"), [
            @bridge.value("{"),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseVocabularyLens"), [
            @bridge.call(@bridge.value("雪"), "repeat", [@bridge.value(22000)]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("64 KiB"),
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
      "malformed or unavailable scoped packs are named whole-pack gaps, never partial reassuring coverage",
    ),
    @bridge.value(() => {
      let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
      for
        item_7393 in @bridge.entries(
          @bridge.list([
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "projections"), "shift", [])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "capabilities"), "shift", [])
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
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "projections"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "capabilities"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "capabilities"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "lifecycles"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "lifecycles"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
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
                "summary",
                @bridge.value(""),
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_s, "projections"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "subjects",
                ),
                "push",
                [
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
                ],
              )
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "subjects",
                @bridge.null_value,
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
                @bridge.list([@bridge.value("../unsafe")]),
              )
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_7393
        let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
        @bridge.invoke(v_mutate, [v_state]) |> ignore
        let v_result : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "discoverVocabulary"),
          [v_state, @bridge.invoke(v_lens.val, [])],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_result, "gaps"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "gaps"),
              @bridge.text(@bridge.value(0)),
            ),
            "pack_id",
          ),
          @bridge.value("bridge-fixture"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_result, "rows"), "every", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_row, "source"), "pack_id"),
                  @bridge.value("second-fixture"),
                ),
              )
            }),
          ]),
        ])
        |> ignore
      }
      let v_excluded : @bridge.V = {
        let object_8169 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_8169,
          @bridge.invoke(v_lens.val, []),
        ])
        |> ignore
        @bridge.put(
          object_8169,
          "scope_pack_ids",
          @bridge.list([@bridge.value("second-fixture")]),
        )
        |> ignore
        object_8169
      }
      v_state.val = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state.val, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
        @bridge.null_value,
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              v_state.val,
              v_excluded,
            ]),
            "gaps",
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
      "discovery bounds fail the whole scan; empty available packs remain valid",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
        @bridge.list([]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
              v_state,
              @bridge.invoke(v_lens.val, []),
            ]),
            "gaps",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "capabilities",
        @bridge.call(
          @bridge.invoke(@bridge.global("Array"), [@bridge.value(129)]),
          "fill",
          [
            @bridge.get(
              @bridge.get(v_state, "capabilities"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
            v_state,
            @bridge.invoke(v_lens.val, []),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("128"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_many : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_many, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(1001))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.invoke(v_subject.val, [
              @bridge.invoke(@bridge.global("String"), [v_i]),
              @bridge.value("export"),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
            v_many,
            @bridge.invoke(v_lens.val, []),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_huge : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_huge, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(70))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.invoke(v_subject.val, [
              @bridge.invoke(@bridge.global("String"), [v_i]),
              @bridge.call(@bridge.value("雪"), "repeat", [
                @bridge.value(16000),
              ]),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
            v_huge,
            @bridge.invoke(v_lens.val, []),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1 MiB"),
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
      "review preserves lens, exact matching words, omissions and named gaps without acceptance",
    ),
    @bridge.value(() => {
      let v_scoped : @bridge.V = {
        let object_9203 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_9203,
          @bridge.invoke(v_lens.val, []),
        ])
        |> ignore
        @bridge.put(
          object_9203,
          "scope_pack_ids",
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(@bridge.invoke(v_lens.val, []), "scope_pack_ids"),
              ]),
              @bridge.list([@bridge.value("unavailable-pack")]),
            ]),
          ),
        )
        |> ignore
        object_9203
      }
      let v_prepared : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareVocabularyReview"),
        [
          @bridge.invoke(v_state_of.val, []),
          v_scoped,
          v_keys.val,
          @bridge.value("Explore whether these uses need the same workflow."),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_prepared, "review"), "omitted_match_count"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_prepared, "review"), "gaps"),
            @bridge.text(@bridge.value(0)),
          ),
          "pack_id",
        ),
        @bridge.value("unavailable-pack"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_prepared, "review"), "selected_matches"),
          "map",
          [
            @bridge.value((v_s : @bridge.V) => @bridge.get(v_s, "matched_terms")),
          ],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("export")]),
          @bridge.list([@bridge.value("export")]),
        ]),
      ])
      |> ignore
      let v_candidate : @bridge.V = @bridge.object([
        (
          "domain_payload",
          @bridge.object([("moontown_source_context", @bridge.object([]))]),
        ),
      ])
      @bridge.invoke(@bridge.get(bindings, "attachVocabularyReview"), [
        v_candidate,
        @bridge.get(v_prepared, "review"),
        @bridge.get(v_prepared, "sources"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_candidate, "domain_payload"),
              "moontown_source_context",
            ),
            "vocabulary_discovery",
          ),
          "accepted_knowledge",
        ),
        @bridge.value(false),
      ])
      |> ignore
      let v_invalid : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [@bridge.get(v_prepared, "sources")],
      )
      @bridge.put(
        @bridge.get(v_invalid, @bridge.text(@bridge.value(0))),
        "summary",
        @bridge.value("No relevant word"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_invalid, @bridge.text(@bridge.value(0))),
        "title",
        @bridge.value("Unrelated"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachVocabularyReview"), [
            v_candidate,
            @bridge.get(v_prepared, "review"),
            v_invalid,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("does not match"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for
        item_10113 in @bridge.entries(
          @bridge.list([
            @bridge.list([]),
            @bridge.list([@bridge.value("missing")]),
            @bridge.list([
              @bridge.get(v_keys.val, @bridge.text(@bridge.value(0))),
            ]),
            @bridge.list([
              @bridge.get(v_keys.val, @bridge.text(@bridge.value(0))),
              @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                @bridge.value("bridge-fixture"),
                @bridge.value("observations/cost.json"),
              ]),
            ]),
          ]),
        ) {
        let v_selected : @bridge.V = item_10113
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareVocabularyReview"), [
              @bridge.invoke(v_state_of.val, []),
              @bridge.invoke(v_lens.val, []),
              v_selected,
              @bridge.value("Reason"),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("two to twelve"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareVocabularyReview"), [
            @bridge.invoke(v_state_of.val, []),
            @bridge.invoke(v_lens.val, []),
            v_keys.val,
            @bridge.value(""),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("tentative"),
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
      "actual mounted pack panel discovers different-path evidence, edits intake and emits native v1 envelope",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        let v_previous_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_previous_date : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "Date",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "Date",
          @bridge.checked_construct(@bridge.global("Proxy"), [
            @bridge.get(@bridge.global("globalThis"), "Date"),
            @bridge.object([
              (
                "construct",
                @bridge.value((v_target : @bridge.V, v_args : @bridge.V) => {
                  return @bridge.call(@bridge.global("Reflect"), "construct", [
                    v_target,
                    if @bridge.truth(@bridge.get(v_args, "length")) {
                      v_args
                    } else {
                      @bridge.list([@bridge.value("2026-10-13T09:00:00Z")])
                    },
                  ])
                }),
              ),
              (
                "get",
                @bridge.value((v_target : @bridge.V, v_key : @bridge.V) => {
                  return if @bridge.truth(
                      @bridge.value(@bridge.equal(v_key, @bridge.value("now"))),
                    ) {
                    @bridge.value(() => @bridge.value(1791882000000.0))
                  } else {
                    @bridge.call(@bridge.global("Reflect"), "get", [
                      v_target, v_key,
                    ])
                  }
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        let v_sent : @bridge.V = @bridge.list([])
        let v_state : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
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
                @bridge.checked_call(v_sent, "push", [
                  @bridge.get(v_options, "body"),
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
              }
              return @bridge.checked_invoke(v_reply, [
                @bridge.checked_invoke(v_wire, [v_state]),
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
            let v_label : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyLabel")
              }),
            ])
            @bridge.put(
              v_label,
              "value",
              @bridge.get(@bridge.checked_invoke(v_lens.val, []), "label"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_label, "fire", [@bridge.value("input")]),
            )
            |> ignore
            let v_ignored : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyIgnored")
              }),
            ])
            @bridge.put(v_ignored, "value", @bridge.value("signal")) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_ignored, "fire", [@bridge.value("input")]),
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
                          "vocabularySuggestion",
                        ),
                        @bridge.value("export"),
                      ),
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_select.val, [v_d]))
            |> ignore
            @bridge.put(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(
                    @bridge.get(v_n, "dataset"),
                    "vocabularyHypothesis",
                  )
                }),
              ]),
              "value",
              @bridge.value(
                "Different domains describe manual spreadsheet exports.",
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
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
                    @bridge.method_if(
                      @bridge.get(v_n, "placeholder"),
                      "startsWith",
                      [@bridge.value("Why this")],
                    )
                  }),
                ]),
                "value",
              ),
              @bridge.value(
                "Different domains describe manual spreadsheet exports.",
              ),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(
              v_fill_candidate.val,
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
              @bridge.get(v_sent, "length"),
              @bridge.value(1),
            ])
            |> ignore
            let v_candidate : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [@bridge.get(v_sent, @bridge.text(@bridge.value(0)))],
            )
            let v_context : @bridge.V = @bridge.get(
              @bridge.get(v_candidate, "domain_payload"),
              "moontown_source_context",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_context, "vocabulary_discovery"),
                "omitted_match_count",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_context, "sources"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_context, "sources"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "evidence_refs",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_context, "sources"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "evidence_refs",
                ),
                @bridge.text(@bridge.value(0)),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_context, "accepted_knowledge"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_candidate, "domain_payload"),
                "experiment_kind",
              ),
              @bridge.value("interview"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_candidate, "intake_operation_id"),
              @bridge.value("fixture.candidate.intake"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONTOWN_VOCABULARY_SAMPLES",
                ),
              ) {
              let v_root : @bridge.V = @bridge.get(
                @bridge.get(@bridge.global("process"), "env"),
                "MOONTOWN_VOCABULARY_SAMPLES",
              )
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  @bridge.value("" + @bridge.text(v_root) + "/lens.json"),
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "serializeVocabularyLens"),
                    [@bridge.checked_invoke(v_lens.val, [])],
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  @bridge.value("" + @bridge.text(v_root) + "/discovery.json"),
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "serializeVocabularyDiscovery"),
                    [
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "discoverVocabulary"),
                        [v_state, @bridge.checked_invoke(v_lens.val, [])],
                      ),
                    ],
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  @bridge.value(
                    "" + @bridge.text(v_root) + "/current-snapshot.json",
                  ),
                  @bridge.add(
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.checked_invoke(v_wire, [v_state]),
                      @bridge.null_value,
                      @bridge.value(2),
                    ]),
                    @bridge.value("\n"),
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  @bridge.value("" + @bridge.text(v_root) + "/candidate.json"),
                  @bridge.add(
                    @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
                    @bridge.value("\n"),
                  ),
                ]),
              )
              |> ignore
            }
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_previous_fetch)
          |> ignore
          @bridge.put(@bridge.global("globalThis"), "Date", v_previous_date)
          |> ignore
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
      "mounted lens import is previewed, cancelable, explicitly applied and still editable against current sources",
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
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(v_mount.val, [v_d]) |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_search.val, [
                v_d,
                @bridge.value("shipping"),
              ]),
            )
            |> ignore
            let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyImport")
              }),
            ])
            let v_body : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "serializeVocabularyLens"),
              [
                @bridge.checked_invoke(v_lens.val, [
                  @bridge.list([@bridge.value("spreadsheet")]),
                ]),
              ],
            )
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
                      [v_body],
                    ),
                  ),
                  (
                    "text",
                    @bridge.value(() => @bridge.promise(() => { return v_body })),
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
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyTerms")
                  }),
                ]),
                "value",
              ),
              @bridge.value("shipping"),
            ])
            |> ignore
            let v_old_accept : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(
                  @bridge.get(v_n, "dataset"),
                  "vocabularyAcceptImport",
                )
              }),
            ])
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyCancelImport",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_old_accept, "fire", [
                @bridge.value("click"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyTerms")
                  }),
                ]),
                "value",
              ),
              @bridge.value("shipping"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_upload, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyAcceptImport",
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
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "vocabularyChoose",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_search.val, [
                v_d,
                @bridge.value("export, spreadsheet"),
              ]),
            )
            |> ignore
            let v_mode : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyMode")
              }),
            ])
            @bridge.put(v_mode, "value", @bridge.value("all")) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_mode, "fire", [@bridge.value("change")]),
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
                        "vocabularyChoose",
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
      "late file reads and stale suggestion or selection controls cannot replace a newer lens",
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
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(v_mount.val, [v_d]) |> ignore
            let v_old_suggestion : @bridge.V = @bridge.checked_call(
              v_d,
              "find",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "vocabularySuggestion",
                      ),
                      @bridge.value("export"),
                    ),
                  )
                }),
              ],
            )
            let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyImport")
              }),
            ])
            let mut v_finish : @bridge.V = @bridge.missing
            @bridge.put(
              v_upload,
              "files",
              @bridge.list([
                @bridge.object([
                  ("size", @bridge.value(10)),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.construct(@bridge.global("Promise"), [
                        @bridge.value((v_resolve : @bridge.V) => {
                          ({
                            v_finish = v_resolve
                            v_finish
                          })
                          |> ignore
                          @bridge.missing
                        }),
                      ])
                    }),
                  ),
                ]),
              ]),
            )
            |> ignore
            let v_pending : @bridge.V = @bridge.checked_call(v_upload, "fire", [
              @bridge.value("change"),
            ])
            @bridge.resolve(
              @bridge.checked_invoke(v_search.val, [
                v_d,
                @bridge.value("shipping"),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_finish, [
              @bridge.checked_invoke(
                @bridge.get(bindings, "serializeVocabularyLens"),
                [@bridge.checked_invoke(v_lens.val, [])],
              ),
            ])
            |> ignore
            @bridge.resolve(v_pending) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_old_suggestion, "fire", [
                @bridge.value("click"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyTerms")
                  }),
                ]),
                "value",
              ),
              @bridge.value("shipping"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "all", []),
                    "some",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "vocabularyAcceptImport",
                        )
                      }),
                    ],
                  ),
                ),
              ),
            ])
            |> ignore
            let v_stale : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyChoose")
              }),
            ])
            @bridge.resolve(
              @bridge.checked_invoke(v_search.val, [
                v_d,
                @bridge.value("export"),
              ]),
            )
            |> ignore
            @bridge.put(v_stale, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_stale, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            None
          })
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
      "scope remains explicit through layer changes; refresh invalidates selection and retains the editable lens",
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
        {
          let outcome = @bridge.attempt_async(() => {
            let v_state : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            let v_ui : @bridge.V = @bridge.checked_invoke(v_mount.val, [
              v_d,
              @bridge.object([]),
              v_state,
            ])
            @bridge.resolve(@bridge.checked_invoke(v_search.val, [v_d]))
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_select.val, [v_d]))
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              v_state,
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            let v_current : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_current, "projections"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "subjects",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "summary",
              @bridge.value("Changed current observation"),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              v_current,
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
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
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyTerms")
                  }),
                ]),
                "value",
              ),
              @bridge.value("export"),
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
                        "vocabularyChoose",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyScope")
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
                      "startsWith",
                      [@bridge.value("Lens scope: bridge-fixture.")],
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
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
      "pagination retains selection and exports every match while query editing clears selection",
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
        let v_downloads : @bridge.V = @bridge.list([])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_state : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            @bridge.put(
              @bridge.get(
                @bridge.get(v_state, "projections"),
                @bridge.text(@bridge.value(0)),
              ),
              "subjects",
              @bridge.checked_call(@bridge.global("Array"), "from", [
                @bridge.object([("length", @bridge.value(25))]),
                @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                  @bridge.invoke(v_subject.val, [
                    @bridge.value(
                      "a-" +
                      @bridge.text(
                        @bridge.call(
                          @bridge.invoke(@bridge.global("String"), [v_i]),
                          "padStart",
                          [@bridge.value(2), @bridge.value("0")],
                        ),
                      ) +
                      "",
                    ),
                    @bridge.value("Export observations"),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_mount.val, [
              v_d,
              @bridge.object([
                (
                  "download",
                  @bridge.value((v_body : @bridge.V, v_name : @bridge.V) => {
                    @bridge.call(v_downloads, "push", [
                      @bridge.object([("body", v_body), ("name", v_name)]),
                    ])
                  }),
                ),
              ]),
              v_state,
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_search.val, [v_d]))
            |> ignore
            let v_first : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyChoose")
              }),
            ])
            @bridge.put(v_first, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_first, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyNext")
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
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "vocabularyChoose",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(6),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyPrevious",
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
                          "vocabularyChoose",
                        ),
                        @bridge.get(
                          @bridge.get(v_first, "dataset"),
                          "vocabularyChoose",
                        ),
                      ),
                    )
                  }),
                ]),
                "checked",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyReport")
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
                    @bridge.get(@bridge.get(v_n, "dataset"), "vocabularyExport")
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                      "body",
                    ),
                  ]),
                  "rows",
                ),
                "length",
              ),
              @bridge.value(26),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.get(v_downloads, @bridge.text(@bridge.value(1))),
                    "body",
                  ),
                ]),
                "terms",
              ),
              @bridge.list([@bridge.value("export")]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_search.val, [
                v_d,
                @bridge.value("spreadsheet"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            None
          })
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
      "changed, unavailable and removed current observations block candidate POST",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_20337 in @bridge.entries(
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
                  @bridge.value("changed"),
                )
              }),
              @bridge.value((v_s : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_s, "lifecycles"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "stage",
                  @bridge.value("failed"),
                )
              }),
              @bridge.value((v_s : @bridge.V) => {
                @bridge.call(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_s, "projections"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  "shift",
                  [],
                )
              }),
            ]),
          ) {
          let v_mutate : @bridge.V = item_20337
          let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
          @bridge.put(
            @bridge.global("globalThis"),
            "document",
            @bridge.get(v_d, "document"),
          )
          |> ignore
          let outcome = @bridge.attempt_async(() => {
            let v_prepared : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "prepareVocabularyReview"),
              [
                @bridge.checked_invoke(v_state_of.val, []),
                @bridge.checked_invoke(v_lens.val, []),
                v_keys.val,
                @bridge.value("Compare"),
              ],
            )
            let v_current : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            @bridge.checked_invoke(v_mutate, [v_current]) |> ignore
            let mut v_posts : @bridge.V = @bridge.value(0)
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              @bridge.checked_invoke(v_state_of.val, []),
              @bridge.value(() => @bridge.missing),
              @bridge.get(v_prepared, "sources"),
              @bridge.object([
                ("vocabularyReview", @bridge.get(v_prepared, "review")),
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
                        @bridge.checked_invoke(v_wire, [v_current]),
                      ])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill_candidate.val, [v_d]),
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
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("changed|unavailable|disappeared"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [@bridge.get(v_n, "textContent")],
                    )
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
      "timestamp-only republishing allows the original reviewed excerpts and exact lens to continue",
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
        {
          let outcome = @bridge.attempt_async(() => {
            let v_prepared : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "prepareVocabularyReview"),
              [
                @bridge.checked_invoke(v_state_of.val, []),
                @bridge.checked_invoke(v_lens.val, []),
                v_keys.val,
                @bridge.value("Compare"),
              ],
            )
            let v_current : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            let v_posts : @bridge.V = @bridge.list([])
            @bridge.checked_call(
              @bridge.get(v_current, "projections"),
              "forEach",
              [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.put(
                    v_p,
                    "generated_at",
                    @bridge.value("later-publisher-claim"),
                  )
                }),
              ],
            )
            |> ignore
            @bridge.checked_invoke(@bridge.get(bindings, "candidateDialog"), [
              @bridge.checked_invoke(v_state_of.val, []),
              @bridge.value(() => @bridge.missing),
              @bridge.get(v_prepared, "sources"),
              @bridge.object([
                ("vocabularyReview", @bridge.get(v_prepared, "review")),
                (
                  "fetcher",
                  @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                    @bridge.promise(() => {
                      if @bridge.truth(
                          @bridge.checked_call(v_url, "endsWith", [
                            @bridge.value("candidates"),
                          ]),
                        ) {
                        @bridge.checked_call(v_posts, "push", [
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "parse",
                            [@bridge.get(v_options, "body")],
                          ),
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
                      }
                      return @bridge.checked_invoke(v_reply, [
                        @bridge.checked_invoke(v_wire, [v_current]),
                      ])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill_candidate.val, [v_d]),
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_posts, @bridge.text(@bridge.value(0))),
                        "domain_payload",
                      ),
                      "moontown_source_context",
                    ),
                    "sources",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "captured_generated_at",
              ),
              @bridge.value("2026-10-13T08:00:00Z"),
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
      "uncertain candidate reopening and retry preserve identity and exact lexical context",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        let v_previous_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_d, "document"),
        )
        |> ignore
        let v_bodies : @bridge.V = @bridge.list([])
        let mut v_first : @bridge.V = @bridge.value(true)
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
                @bridge.checked_call(v_bodies, "push", [
                  @bridge.get(v_options, "body"),
                ])
                |> ignore
                if @bridge.truth(v_first) {
                  ({
                    v_first = @bridge.value(false)
                    v_first
                  })
                  |> ignore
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
              }
              return @bridge.checked_invoke(v_reply, [
                @bridge.checked_invoke(v_wire, [
                  @bridge.checked_invoke(v_state_of.val, []),
                ]),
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
            @bridge.resolve(@bridge.checked_invoke(v_search.val, [v_d]))
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_select.val, [v_d]))
            |> ignore
            @bridge.put(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(
                    @bridge.get(v_n, "dataset"),
                    "vocabularyHypothesis",
                  )
                }),
              ]),
              "value",
              @bridge.value("Compare actual uses"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(
              v_fill_candidate.val,
              [v_d],
            )
            @bridge.resolve(
              @bridge.checked_call(v_form, "fire", [@bridge.value("submit")]),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_n, "tagName"),
                      @bridge.value("dialog"),
                    ),
                  )
                }),
              ]),
              "close",
              [],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "vocabularyContinue",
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
                        @bridge.get(v_n, "tagName"),
                        @bridge.value("dialog"),
                      ),
                    )
                  }),
                ]),
                "open",
              ),
              @bridge.value(true),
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
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_previous_fetch)
          |> ignore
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
      "literal source text stays text, and production assembly includes both explorer modules",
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
        {
          let outcome = @bridge.attempt_async(() => {
            let v_state : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_state, "projections"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "subjects",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "summary",
              @bridge.value("<img src=x onerror=alert(1)> export"),
            )
            |> ignore
            @bridge.checked_invoke(v_mount.val, [
              v_d,
              @bridge.object([]),
              v_state,
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_search.val, [v_d]))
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
                        @bridge.value("<img src=x onerror=alert(1)> export"),
                      ),
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "every",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "innerHTML"),
                        @bridge.missing,
                      ),
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            for
              item_23686 in @bridge.entries(
                @bridge.list([
                  @bridge.value("assemble-production-files.json"),
                  @bridge.value("verify-production-files.json"),
                ]),
              ) {
              let v_name : @bridge.V = item_23686
              let v_text : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value("./scripts/" + @bridge.text(v_name) + ""),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
              )
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.checked_call(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [v_text]),
                  "includes",
                  [@bridge.value("pack_vocabulary.js")],
                ),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.checked_call(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [v_text]),
                  "includes",
                  [@bridge.value("pack_vocabulary_explorer.js")],
                ),
              ])
              |> ignore
            }
            None
          })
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
  @bridge.object([])
}
