///|
/// src/ui/rabbita-town/pack_observation_changes.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_subject : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_state_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_changed_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_import_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill_candidate : Ref[@bridge.V] = Ref(@bridge.missing)
  v_subject.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_summary : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("Earlier " + @bridge.text(v_id) + " observation")
    })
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
            @bridge.value((v_pack_id : @bridge.V) => {
              @bridge.object([
                ("contract_id", @bridge.value("moontown.pack-projection.v1")),
                ("pack_id", v_pack_id),
                ("product_id", v_pack_id),
                ("version", @bridge.value("1.0.0")),
                ("generated_at", @bridge.value("2026-10-12T12:00:00Z")),
                (
                  "subjects",
                  @bridge.list([
                    @bridge.invoke(v_subject.val, [@bridge.value("demand")]),
                    @bridge.invoke(v_subject.val, [@bridge.value("retention")]),
                  ]),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
  v_changed_state.val = @bridge.value(() => {
    let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
    @bridge.call(@bridge.get(v_state, "projections"), "forEach", [
      @bridge.value((v_p : @bridge.V) => {
        @bridge.put(v_p, "generated_at", @bridge.value("2026-10-13T08:00:00Z"))
      }),
    ])
    |> ignore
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
      @bridge.value("Three interviewees now request a shared export."),
    )
    |> ignore
    @bridge.call(
      @bridge.get(
        @bridge.get(
          @bridge.get(v_state, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
      ),
      "pop",
      [],
    )
    |> ignore
    @bridge.call(
      @bridge.get(
        @bridge.get(
          @bridge.get(v_state, "projections"),
          @bridge.text(@bridge.value(1)),
        ),
        "subjects",
      ),
      "push",
      [
        @bridge.invoke(v_subject.val, [
          @bridge.value("export"),
          @bridge.value(
            "A second domain reports repeated copy/paste into spreadsheets.",
          ),
        ]),
      ],
    )
    |> ignore
    return v_state
  })
  // actual browser layout, download confirmation and accessibility stay unrun.
  v_dom.val = @bridge.value(() => {
    let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : Ref[@bridge.V] = Ref(@bridge.missing)
    v__node.val = @bridge.factory(arguments => {
      let instance_8595 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_8595,
        "append",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            for item_8831 in @bridge.entries(v_nodes) {
              let v_node : @bridge.V = item_8831
              @bridge.call(@bridge.get(instance_8595, "children"), "push", [
                v_node,
              ])
              |> ignore
              @bridge.put(v_node, "parent", instance_8595) |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_8595, "tagName"),
                        @bridge.value("select"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_8595, "value")),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  instance_8595,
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
        instance_8595,
        "setAttribute",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_8595, @bridge.text(v_key), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_8595,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_8595, "events"),
            @bridge.text(v_type),
            v_fn,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_8595,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            @bridge.put(instance_8595, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_8595,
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
        instance_8595,
        "remove",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(instance_8595, "parent")) {
            @bridge.put(
              @bridge.get(instance_8595, "parent"),
              "children",
              @bridge.call(
                @bridge.get(@bridge.get(instance_8595, "parent"), "children"),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_n, instance_8595))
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
        instance_8595,
        "showModal",
        @bridge.value(() => {
          @bridge.put(instance_8595, "open", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_8595,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_8595, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_8595,
        "click",
        @bridge.value(() => {
          return @bridge.call(instance_8595, "fire", [@bridge.value("click")])
        }),
      )
      |> ignore
      @bridge.put(
        instance_8595,
        "fire",
        @bridge.value((v_type : @bridge.V) => {
          @bridge.promise(() => {
            return @bridge.checked_method_if(
              @bridge.get(instance_8595, "events"),
              @bridge.text(v_type),
              [
                @bridge.object([
                  ("target", instance_8595),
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
          @bridge.put(instance_8595, "tagName", v_tag) |> ignore
          @bridge.put(instance_8595, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_8595, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_8595, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_8595, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_8595, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_8595, "disabled", @bridge.value(false)) |> ignore
          @bridge.put(instance_8595, "open", @bridge.value(false)) |> ignore
          @bridge.put(instance_8595, "files", @bridge.list([])) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_8595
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
  v_panel.val = @bridge.value((v_d : @bridge.V, arg_1 : @bridge.V) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_result : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createObservationChanges"),
      [
        {
          let object_9927 = @bridge.object([])
          @bridge.put(
            object_9927,
            "onPropose",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.put(
            object_9927,
            "resumePending",
            @bridge.value(() => @bridge.value(false)),
          )
          |> ignore
          @bridge.put(
            object_9927,
            "download",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_9927, v_options,
          ])
          |> ignore
          object_9927
        },
      ],
    )
    @bridge.call(@bridge.get(@bridge.get(v_d, "document"), "body"), "append", [
      @bridge.get(v_result, "section"),
    ])
    |> ignore
    @bridge.call(v_result, "refresh", [
      @bridge.invoke(v_state_of.val, []),
      @bridge.construct(@bridge.global("Set"), [
        @bridge.list([
          @bridge.value("bridge-fixture"),
          @bridge.value("second-fixture"),
        ]),
      ]),
    ])
    |> ignore
    return v_result
  })
  v_import_baseline.val = @bridge.value((v_d : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_baseline : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.checked_invoke(v_capture.val, [])
      })
      let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "observationImport")
        }),
      ])
      let v_body : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "serializeObservationBaseline"),
        [v_baseline],
      )
      @bridge.put(
        v_upload,
        "files",
        @bridge.list([
          @bridge.object([
            (
              "size",
              @bridge.checked_call(@bridge.global("Buffer"), "byteLength", [
                v_body,
              ]),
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
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_d, "find", [
            @bridge.value((v_n : @bridge.V) => {
              @bridge.get(
                @bridge.get(v_n, "dataset"),
                "observationAcceptImport",
              )
            }),
          ]),
          "fire",
          [@bridge.value("click")],
        ),
      )
      |> ignore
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
      @bridge.value("Test a shared export workflow"),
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
        "Two locally changed signals suggest an interview, not a product commitment.",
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
              "Ask whether the changed workflow recurs under the same conditions.",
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
        "Reject if matched interviews show this was temporary reporting noise.",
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
  v_capture.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_state_of.val, [])
    })
    @bridge.invoke(@bridge.get(bindings, "captureObservationBaseline"), [
      v_state,
      @bridge.construct(@bridge.global("Set"), [
        @bridge.list([
          @bridge.value("bridge-fixture"),
          @bridge.value("second-fixture"),
        ]),
      ]),
      @bridge.value("Monday field notes"),
      @bridge.value("2026-10-12T13:00:00Z"),
    ])
  })
  let v_wire : @bridge.V = @bridge.value((v_state : @bridge.V) => {
    let object_1613 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_1613, v_state])
    |> ignore
    @bridge.put(
      object_1613,
      "projections",
      @bridge.object([("projections", @bridge.get(v_state, "projections"))]),
    )
    |> ignore
    object_1613
  })
  let v_reply : @bridge.V = @bridge.value((v_state : @bridge.V) => {
    @bridge.object([
      ("ok", @bridge.value(true)),
      ("json", @bridge.value(() => @bridge.promise(() => { return v_state }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "baseline roundtrip copies exact attributed observations and comparison finds new, changed and absent fields",
    ),
    @bridge.value(() => {
      let v_before : @bridge.V = @bridge.invoke(v_state_of.val, [])
      let v_baseline : @bridge.V = @bridge.invoke(v_capture.val, [v_before])
      let v_saved : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_before],
      )
      let v_roundtrip : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseObservationBaseline"),
        [
          @bridge.invoke(
            @bridge.get(bindings, "serializeObservationBaseline"),
            [v_baseline],
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_roundtrip, v_baseline,
      ])
      |> ignore
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareObservationBaseline"),
        [v_roundtrip, @bridge.invoke(v_changed_state.val, [])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_report, "rows"), "map", [
          @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "status")),
        ]),
        @bridge.list([
          @bridge.value("changed"),
          @bridge.value("no-longer-projected"),
          @bridge.value("unchanged"),
          @bridge.value("newly-projected"),
          @bridge.value("unchanged"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_report, "rows"),
            @bridge.text(@bridge.value(0)),
          ),
          "changed_fields",
        ),
        @bridge.list([@bridge.value("summary")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "rows"),
              @bridge.text(@bridge.value(0)),
            ),
            "before",
          ),
          "summary",
        ),
        @bridge.value("Earlier demand observation"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "rows"),
              @bridge.text(@bridge.value(0)),
            ),
            "after",
          ),
          "summary",
        ),
        @bridge.value("Three interviewees now request a shared export."),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_report, "accepted_knowledge"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_before]),
        v_saved,
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_baseline, "packs"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.value("edited local copy"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_before, "projections"),
                @bridge.text(@bridge.value(0)),
              ),
              "subjects",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "summary",
        ),
        @bridge.value("Earlier demand observation"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "republication and source ordering alone stay quiet; each inspected field change remains explicit",
    ),
    @bridge.value(() => {
      let v_baseline : @bridge.V = @bridge.invoke(v_capture.val, [])
      let v_current : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.call(@bridge.get(v_current, "projections"), "reverse", [])
      |> ignore
      @bridge.call(@bridge.get(v_current, "projections"), "forEach", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.put(v_p, "generated_at", @bridge.value("later")) |> ignore
          @bridge.call(@bridge.get(v_p, "subjects"), "reverse", []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(
              @bridge.get(bindings, "compareObservationBaseline"),
              [v_baseline, v_current],
            ),
            "rows",
          ),
          "every",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "status"),
                  @bridge.value("unchanged"),
                ),
              )
            }),
          ],
        ),
      ])
      |> ignore
      for
        item_3553 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("title"), @bridge.value("new title")]),
            @bridge.list([
              @bridge.value("schema_id"),
              @bridge.value("new-schema"),
            ]),
            @bridge.list([
              @bridge.value("lifecycle_state"),
              @bridge.value("reviewed"),
            ]),
            @bridge.list([
              @bridge.value("evidence_refs"),
              @bridge.list([@bridge.value("evidence/new.json")]),
            ]),
          ]),
        ) {
        let group_3564 : @bridge.V = item_3553
        let v_field : @bridge.V = @bridge.get(group_3564, "0")
        let v_value : @bridge.V = @bridge.get(group_3564, "1")
        let v_changed : @bridge.V = @bridge.invoke(v_state_of.val, [])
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
          @bridge.text(v_field),
          v_value,
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(
                  @bridge.get(bindings, "compareObservationBaseline"),
                  [v_baseline, v_changed],
                ),
                "rows",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "changed_fields",
          ),
          @bridge.list([v_field]),
        ])
        |> ignore
      }
      let v_upgraded : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_upgraded, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "version",
        @bridge.value("2.0.0"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(
                @bridge.get(bindings, "compareObservationBaseline"),
                [v_baseline, v_upgraded],
              ),
              "rows",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "changed_fields",
        ),
        @bridge.list([@bridge.value("pack_version")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "pack scope is explicit, including empty packs; a newly available pack is not silently added",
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
      let v_baseline : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "captureObservationBaseline"),
        [
          v_state,
          @bridge.construct(@bridge.global("Set"), [
            @bridge.list([@bridge.value("bridge-fixture")]),
          ]),
          @bridge.value("Empty selected lane"),
        ],
      )
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareObservationBaseline"),
        [v_baseline, @bridge.invoke(v_state_of.val, [])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_report, "scope_pack_ids"),
        @bridge.list([@bridge.value("bridge-fixture")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_report, "rows"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_report, "rows"), "every", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_row, "status"),
                @bridge.value("newly-projected"),
              ),
            )
          }),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing, degraded, duplicated, malformed and replacement packs are named gaps, never mass removals",
    ),
    @bridge.value(() => {
      for
        item_4715 in @bridge.entries(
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
                @bridge.value("failed"),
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
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "product_id",
                @bridge.value("replacement"),
              )
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_4715
        let v_state : @bridge.V = @bridge.invoke(v_state_of.val, [])
        @bridge.invoke(v_mutate, [v_state]) |> ignore
        let v_result : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "compareObservationBaseline"),
          [@bridge.invoke(v_capture.val, []), v_state],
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
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_result, "gaps"),
                  @bridge.text(@bridge.value(0)),
                ),
                "previous",
              ),
              "subjects",
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_result, "rows"), "every", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_row, "after"), "pack_id"),
                  @bridge.value("bridge-fixture"),
                ),
              )
            }),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "baseline imports reject oversized, malformed, duplicate, unsafe and partial inputs",
    ),
    @bridge.value(() => {
      for
        item_5635 in @bridge.entries(
          @bridge.list([
            @bridge.value("{"),
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(1048577)]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              {
                let object_5696 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5696,
                  @bridge.invoke(v_capture.val, []),
                ])
                |> ignore
                @bridge.put(
                  object_5696,
                  "accepted_knowledge",
                  @bridge.value(true),
                )
                |> ignore
                object_5696
              },
            ]),
          ]),
        ) {
        let v_body : @bridge.V = item_5635
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseObservationBaseline"), [
              v_body,
            ])
          }),
        ])
        |> ignore
      }
      for
        item_5796 in @bridge.entries(
          @bridge.list([
            @bridge.value((v_b : @bridge.V) => {
              @bridge.call(@bridge.get(v_b, "packs"), "push", [
                @bridge.get(
                  @bridge.get(v_b, "packs"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.call(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_b, "packs"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "subjects",
                ),
                "push",
                [
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_b, "packs"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "subjects",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                ],
              )
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_b, "packs"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "subject_ref",
                @bridge.value("../escape"),
              )
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_b, "packs"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "evidence_refs",
                @bridge.list([@bridge.value("https://example.com/a")]),
              )
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.put(v_b, "label", @bridge.value(""))
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.put(v_b, "packs", @bridge.list([]))
            }),
            @bridge.value((v_b : @bridge.V) => {
              @bridge.put(
                v_b,
                "saved_at",
                @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(101)]),
              )
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_5796
        let v_value : @bridge.V = @bridge.invoke(v_capture.val, [])
        @bridge.invoke(v_mutate, [v_value]) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseObservationBaseline"), [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "captureObservationBaseline"), [
            @bridge.invoke(v_state_of.val, []),
            @bridge.construct(@bridge.global("Set"), []),
            @bridge.value("none"),
          ])
        }),
      ])
      |> ignore
      let v_broken : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_broken, "lifecycles"),
          @bridge.text(@bridge.value(0)),
        ),
        "stage",
        @bridge.value("degraded"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => @bridge.invoke(v_capture.val, [v_broken])),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("repair the pack"),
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
          @bridge.object([("length", @bridge.value(1001))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.invoke(v_subject.val, [
              @bridge.invoke(@bridge.global("String"), [v_i]),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => @bridge.invoke(v_capture.val, [v_huge])),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_large : @bridge.V = @bridge.invoke(v_state_of.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_large, "projections"),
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
        @bridge.value(() => @bridge.invoke(v_capture.val, [v_large])),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1 MiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareObservationBaseline"), [
            @bridge.invoke(v_capture.val, []),
            v_large,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Current comparison scope exceeds 1 MiB"),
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
      "change selection carries before/after provenance and named gaps without accepting knowledge",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_changed_state.val, [])
      let v_baseline : @bridge.V = @bridge.invoke(v_capture.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_state, "lifecycles"),
          @bridge.text(@bridge.value(1)),
        ),
        "stage",
        @bridge.value("degraded"),
      )
      |> ignore
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareObservationBaseline"),
        [v_baseline, v_state],
      )
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareObservationChanges"),
        [
          v_baseline,
          v_state,
          @bridge.construct(@bridge.global("Set"), [
            @bridge.list([
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_report, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "key",
              ),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "sources"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_result, "review"), "gaps"),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "review"), "omitted_change_count"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_result, "review"), "selected_changes"),
              @bridge.text(@bridge.value(0)),
            ),
            "before",
          ),
          "summary",
        ),
        @bridge.value("Earlier demand observation"),
      ])
      |> ignore
      let v_candidate : @bridge.V = @bridge.object([
        (
          "domain_payload",
          @bridge.object([("moontown_source_context", @bridge.object([]))]),
        ),
      ])
      @bridge.invoke(@bridge.get(bindings, "attachObservationChanges"), [
        v_candidate,
        @bridge.get(v_result, "review"),
        @bridge.get(v_result, "sources"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_candidate, "domain_payload"),
              "moontown_source_context",
            ),
            "observation_changes",
          ),
          "accepted_knowledge",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachObservationChanges"), [
            v_candidate,
            @bridge.get(v_result, "review"),
            @bridge.list([]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("does not match"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_result, "sources"),
          @bridge.text(@bridge.value(0)),
        ),
        "summary",
        @bridge.value("changed after preparation"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "attachObservationChanges"), [
            v_candidate,
            @bridge.get(v_result, "review"),
            @bridge.get(v_result, "sources"),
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
      "unchanged, absent, missing and oversized selections cannot become current candidate sources",
    ),
    @bridge.value(() => {
      let v_baseline : @bridge.V = @bridge.invoke(v_capture.val, [])
      let v_state : @bridge.V = @bridge.invoke(v_changed_state.val, [])
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareObservationBaseline"),
        [v_baseline, v_state],
      )
      for
        item_8218 in @bridge.entries(
          @bridge.list([
            @bridge.list([]),
            @bridge.list([@bridge.value("unknown")]),
            @bridge.list([
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_report, "rows"),
                  @bridge.text(@bridge.value(1)),
                ),
                "key",
              ),
            ]),
            @bridge.list([
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_report, "rows"),
                  @bridge.text(@bridge.value(2)),
                ),
                "key",
              ),
            ]),
            @bridge.call(
              @bridge.invoke(@bridge.global("Array"), [@bridge.value(13)]),
              "fill",
              [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_report, "rows"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "key",
                ),
              ],
            ),
          ]),
        ) {
        let v_keys : @bridge.V = item_8218
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareObservationChanges"), [
              v_baseline, v_state, v_keys,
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
      "mounted actual panel imports baseline, explores changes and submits exact editable v1 envelope",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
        let v_old_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_old_date : @bridge.V = @bridge.get(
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
                      @bridge.list([@bridge.value("2026-10-13T08:30:00Z")])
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
                    @bridge.value(() => @bridge.value(1791880200000.0))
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
        let v_current : @bridge.V = @bridge.checked_invoke(
          v_changed_state.val,
          [],
        )
        let v_sent : @bridge.V = @bridge.list([])
        let v_baseline : @bridge.V = @bridge.checked_invoke(v_capture.val, [])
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
                @bridge.checked_invoke(v_wire, [v_current]),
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
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d, v_baseline]),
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
                        @bridge.value("Earlier demand observation"),
                      ),
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            let v_choices : @bridge.V = @bridge.checked_call(
              @bridge.checked_call(v_d, "all", []),
              "filter",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
                }),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_choices, "length"),
              @bridge.value(2),
            ])
            |> ignore
            for item_12216 in @bridge.entries(v_choices) {
              let v_choose : @bridge.V = item_12216
              @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
              )
              |> ignore
            }
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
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
              @bridge.get(v_candidate, "intake_operation_id"),
              @bridge.value("fixture.candidate.intake"),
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
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_context, "observation_changes"),
                      "selected_changes",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "before",
                ),
                "summary",
              ),
              @bridge.value("Earlier demand observation"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_context, "observation_changes"),
                    "selected_changes",
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
                "status",
              ),
              @bridge.value("newly-projected"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_context, "observation_changes"),
                "omitted_change_count",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_context, "accepted_knowledge"),
              @bridge.value(false),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONTOWN_CHANGE_SAMPLES",
                ),
              ) {
              let v_root : @bridge.V = @bridge.get(
                @bridge.get(@bridge.global("process"), "env"),
                "MOONTOWN_CHANGE_SAMPLES",
              )
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  @bridge.value("" + @bridge.text(v_root) + "/baseline.json"),
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "serializeObservationBaseline"),
                    [v_baseline],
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
                      @bridge.checked_invoke(v_wire, [v_current]),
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
                  @bridge.value("" + @bridge.text(v_root) + "/comparison.json"),
                  @bridge.add(
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "compareObservationBaseline"),
                        [v_baseline, v_current],
                      ),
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
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
          @bridge.put(@bridge.global("globalThis"), "Date", v_old_date)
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
      "capture downloads explicit selected scope; refresh retains baseline and clears inspected selections",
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
            let v_ui : @bridge.V = @bridge.checked_invoke(v_panel.val, [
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
            ])
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationCapture",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_downloads, "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "parseObservationBaseline"),
                    [
                      @bridge.get(
                        @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                        "body",
                      ),
                    ],
                  ),
                  "packs",
                ),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              @bridge.checked_invoke(v_changed_state.val, []),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            let v_choose : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
              }),
            ])
            @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            let v_stale_choose : @bridge.V = v_choose
            @bridge.checked_call(v_ui, "refresh", [
              @bridge.checked_invoke(v_changed_state.val, []),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            @bridge.put(v_stale_choose, "checked", @bridge.value(true))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_stale_choose, "fire", [
                @bridge.value("change"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
                    )
                  }),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationExport",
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
                @bridge.get(v_downloads, @bridge.text(@bridge.value(1))),
                "body",
              ),
              @bridge.get(
                @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                "body",
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationReport",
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
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(v_downloads, @bridge.text(@bridge.value(2))),
                      "body",
                    ),
                  ]),
                  "scope_pack_ids",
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
      "import requires explicit replacement; cancel, late reads and obsolete buttons cannot replace retained baseline",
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
            @bridge.checked_invoke(v_panel.val, [
              v_d,
              @bridge.object([
                (
                  "download",
                  @bridge.value((v_body : @bridge.V) => {
                    @bridge.call(v_downloads, "push", [v_body])
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationImport")
              }),
            ])
            let mut v_release : @bridge.V = @bridge.missing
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
                          v_release = v_resolve
                          v_release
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
            let v_newer : @bridge.V = @bridge.checked_invoke(v_capture.val, [])
            @bridge.put(v_newer, "label", @bridge.value("Newer baseline"))
            |> ignore
            @bridge.put(
              v_upload,
              "files",
              @bridge.list([
                @bridge.object([
                  ("size", @bridge.value(10)),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.checked_invoke(
                          @bridge.get(bindings, "serializeObservationBaseline"),
                          [v_newer],
                        )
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
            let v_obsolete : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(
                  @bridge.get(v_n, "dataset"),
                  "observationAcceptImport",
                )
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
              @bridge.checked_call(v_obsolete, "fire", [@bridge.value("click")]),
            )
            |> ignore
            @bridge.checked_invoke(v_release, [
              @bridge.checked_invoke(
                @bridge.get(bindings, "serializeObservationBaseline"),
                [v_newer],
              ),
            ])
            |> ignore
            @bridge.resolve(v_pending) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "observationAcceptImport",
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
                      "observationExport",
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
                @bridge.checked_invoke(
                  @bridge.get(bindings, "parseObservationBaseline"),
                  [@bridge.get(v_downloads, @bridge.text(@bridge.value(0)))],
                ),
                "label",
              ),
              @bridge.value("Monday field notes"),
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
      "replacement invalidates an unresolved import and file read failures leave historical baseline intact",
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
            @bridge.checked_invoke(v_panel.val, [
              v_d,
              @bridge.object([
                (
                  "download",
                  @bridge.value((v_body : @bridge.V) => {
                    @bridge.call(v_downloads, "push", [v_body])
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            let v_upload : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationImport")
              }),
            ])
            let mut v_release : @bridge.V = @bridge.missing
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
                          v_release = v_resolve
                          v_release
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
            @bridge.put(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "observationLabel")
                }),
              ]),
              "value",
              @bridge.value("Explicit new baseline"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationCapture",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            @bridge.checked_invoke(v_release, [
              @bridge.checked_invoke(
                @bridge.get(bindings, "serializeObservationBaseline"),
                [@bridge.checked_invoke(v_capture.val, [])],
              ),
            ])
            |> ignore
            @bridge.resolve(v_pending) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "observationAcceptImport",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.put(
              v_upload,
              "files",
              @bridge.list([
                @bridge.object([
                  ("size", @bridge.value(1048577)),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        return @bridge.invalid(
                          @bridge.checked_invoke(@bridge.global("Error"), [
                            @bridge.value("Must not read oversized file"),
                          ]),
                        )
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
            @bridge.put(
              v_upload,
              "files",
              @bridge.list([
                @bridge.object([
                  ("size", @bridge.value(10)),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        return @bridge.invalid(
                          @bridge.checked_invoke(@bridge.global("Error"), [
                            @bridge.value("Read interrupted"),
                          ]),
                        )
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
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationExport",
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
                @bridge.checked_invoke(
                  @bridge.get(bindings, "parseObservationBaseline"),
                  [
                    @bridge.checked_call(v_downloads, "at", [
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ]),
                  ],
                ),
                "label",
              ),
              @bridge.value("Explicit new baseline"),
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
      "search, change types and pagination retain selection without silently truncating discovery",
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
            let v_filter : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_ui : @bridge.V = @bridge.checked_invoke(v_panel.val, [v_d])
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            let v_current : @bridge.V = @bridge.checked_invoke(
              v_changed_state.val,
              [],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_current, "projections"),
                  @bridge.text(@bridge.value(1)),
                ),
                "subjects",
              ),
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(30))]),
                    @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("extra-" + @bridge.text(v_i) + ""),
                      ])
                    }),
                  ]),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              v_current,
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([
                  @bridge.value("bridge-fixture"),
                  @bridge.value("second-fixture"),
                ]),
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
                      @bridge.get(@bridge.get(v_n, "dataset"), "observationRow")
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(20),
            ])
            |> ignore
            let v_chosen : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
              }),
            ])
            @bridge.put(v_chosen, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_chosen, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(@bridge.get(v_n, "dataset"), "observationNext")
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
                      @bridge.get(@bridge.get(v_n, "dataset"), "observationRow")
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(13),
            ])
            |> ignore
            v_filter.val = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationFilter")
              }),
            ])
            @bridge.put(
              v_filter.val,
              "value",
              @bridge.value("no-longer-projected"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_filter.val, "fire", [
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
                      @bridge.get(@bridge.get(v_n, "dataset"), "observationRow")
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
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "observationChoose",
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.put(v_filter.val, "value", @bridge.value("changes"))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_filter.val, "fire", [
                @bridge.value("change"),
              ]),
            )
            |> ignore
            let v_search : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationSearch")
              }),
            ])
            @bridge.put(v_search, "value", @bridge.value("copy/paste"))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_search, "fire", [@bridge.value("input")]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(@bridge.get(v_n, "dataset"), "observationRow")
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
                    )
                  }),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("1 项变化"),
                @bridge.value(""),
              ]),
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
      "unavailable refreshed snapshot shows gaps and blocks prior selection; literal input never becomes HTML",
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
            let v_ui : @bridge.V = @bridge.checked_invoke(v_panel.val, [v_d])
            let v_baseline : @bridge.V = @bridge.checked_invoke(v_capture.val, [])
            @bridge.put(
              v_baseline,
              "label",
              @bridge.value("<script>untrusted</script>"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d, v_baseline]),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              @bridge.checked_invoke(v_changed_state.val, []),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            let v_choose : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
              }),
            ])
            @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              @bridge.object([
                ("capabilities", @bridge.list([])),
                ("lifecycles", @bridge.list([])),
                ("projections", @bridge.list([])),
              ]),
              @bridge.checked_construct(@bridge.global("Set"), []),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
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
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("2 unavailable pack(s)"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(v_d, "all", []),
                "some",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("<script>untrusted</script>"),
                    ])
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
      "existing uncertain candidate resumes instead of routing a second set of changes",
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
        let mut v_resumes : @bridge.V = @bridge.value(0)
        {
          let outcome = @bridge.attempt_async(() => {
            let v_ui : @bridge.V = @bridge.checked_invoke(v_panel.val, [
              v_d,
              @bridge.object([
                (
                  "onPropose",
                  @bridge.value(() => {
                    let prior = v_calls
                    ({
                      v_calls = @bridge.add(v_calls, @bridge.value(1))
                      v_calls
                    })
                    |> ignore
                    prior
                  }),
                ),
                (
                  "resumePending",
                  @bridge.value(() => {
                    ({
                      let prior = v_resumes
                      ({
                        v_resumes = @bridge.add(v_resumes, @bridge.value(1))
                        v_resumes
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                    return @bridge.value(true)
                  }),
                ),
              ]),
            ])
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              @bridge.checked_invoke(v_changed_state.val, []),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            let v_choose : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
              }),
            ])
            @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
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
              v_resumes,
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
      "native preflight refuses a changed selected observation before sending its historical comparison",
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
        let mut v_current : @bridge.V = @bridge.checked_invoke(
          v_changed_state.val,
          [],
        )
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
              return @bridge.checked_invoke(v_reply, [
                @bridge.checked_invoke(v_wire, [v_current]),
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
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            let v_choose : @bridge.V = @bridge.checked_call(v_d, "find", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.get(@bridge.get(v_n, "dataset"), "observationChoose")
              }),
            ])
            @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            ({
              v_current = @bridge.checked_invoke(v_changed_state.val, [])
              v_current
            })
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_current, "projections"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "subjects",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "summary",
              @bridge.value("Changed while composing"),
            )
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
                    @bridge.call(@bridge.get(v_n, "textContent"), "includes", [
                      @bridge.value("source content changed"),
                    ])
                  }),
                ],
              ),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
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
      "both production assembly and delivery verification include the new entrypoint modules",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_21506 in @bridge.entries(
            @bridge.list([
              @bridge.value("assemble-production-files.json"),
              @bridge.value("verify-production-files.json"),
            ]),
          ) {
          let v_name : @bridge.V = item_21506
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
              [@bridge.value("pack_observation_changes.js")],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_text]),
              "includes",
              [@bridge.value("pack_observation_review.js")],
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
      "change-history overhead participates in the native whole-envelope limit before any POST",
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
        let v_old : @bridge.V = @bridge.checked_invoke(v_state_of.val, [])
        @bridge.put(
          @bridge.get(
            @bridge.get(v_old, "projections"),
            @bridge.text(@bridge.value(0)),
          ),
          "subjects",
          @bridge.checked_call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(3))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              @bridge.invoke(v_subject.val, [
                @bridge.value("large-" + @bridge.text(v_i) + ""),
                @bridge.call(@bridge.value("雪"), "repeat", [
                  @bridge.value(16000),
                ]),
              ])
            }),
          ]),
        )
        |> ignore
        let v_baseline : @bridge.V = @bridge.checked_invoke(v_capture.val, [
          v_old,
        ])
        let v_current : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [v_old],
        )
        @bridge.checked_call(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_current, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          "forEach",
          [
            @bridge.value((v_s : @bridge.V) => {
              @bridge.put(
                v_s,
                "summary",
                @bridge.value("A short current observation"),
              )
            }),
          ],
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
              return @bridge.checked_invoke(v_reply, [
                @bridge.checked_invoke(v_wire, [v_current]),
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
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d, v_baseline]),
            )
            |> ignore
            for
              item_22547 in @bridge.entries(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "observationChoose",
                      )
                    }),
                  ],
                ),
              ) {
              let v_choose : @bridge.V = item_22547
              @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
              )
              |> ignore
            }
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationContinue",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            let v_loaded_calls : @bridge.V = v_calls
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_fill_candidate.val, [v_d]),
                "fire",
                [@bridge.value("submit")],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_calls, v_loaded_calls,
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
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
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
      "selection limit prevents silently choosing more than twelve and failed downloads preserve baseline",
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
        let mut v_fail_download : @bridge.V = @bridge.value(false)
        let mut v_retained : @bridge.V = @bridge.value("")
        {
          let outcome = @bridge.attempt_async(() => {
            let v_ui : @bridge.V = @bridge.checked_invoke(v_panel.val, [
              v_d,
              @bridge.object([
                (
                  "download",
                  @bridge.value((v_body : @bridge.V) => {
                    if @bridge.truth(v_fail_download) {
                      return @bridge.throw_error(
                        @bridge.invoke(@bridge.global("Error"), [
                          @bridge.value("Download unavailable"),
                        ]),
                      )
                    }
                    ({
                      v_retained = v_body
                      v_retained
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ),
              ]),
            ])
            @bridge.resolve(
              @bridge.checked_invoke(v_import_baseline.val, [v_d]),
            )
            |> ignore
            let v_current : @bridge.V = @bridge.checked_invoke(
              v_changed_state.val,
              [],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_current, "projections"),
                  @bridge.text(@bridge.value(1)),
                ),
                "subjects",
              ),
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(14))]),
                    @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                      @bridge.invoke(v_subject.val, [
                        @bridge.value("added-" + @bridge.text(v_i) + ""),
                      ])
                    }),
                  ]),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_ui, "refresh", [
              v_current,
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("bridge-fixture")]),
              ]),
            ])
            |> ignore
            for
              item_23644 in @bridge.entries(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_n, "dataset"),
                        "observationChoose",
                      )
                    }),
                  ],
                ),
              ) {
              let v_choose : @bridge.V = item_23644
              @bridge.put(v_choose, "checked", @bridge.value(true)) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_choose, "fire", [@bridge.value("change")]),
              )
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(v_d, "all", []),
                  "filter",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "observationChoose",
                        ),
                        () => @bridge.get(v_n, "checked"),
                      )
                    }),
                  ],
                ),
                "length",
              ),
              @bridge.value(12),
            ])
            |> ignore
            ({
              v_fail_download = @bridge.value(true)
              v_fail_download
            })
            |> ignore
            @bridge.put(
              @bridge.checked_call(v_d, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "observationLabel")
                }),
              ]),
              "value",
              @bridge.value("Would replace"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationCapture",
                    )
                  }),
                ]),
                "fire",
                [@bridge.value("click")],
              ),
            )
            |> ignore
            ({
              v_fail_download = @bridge.value(false)
              v_fail_download
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.get(
                      @bridge.get(v_n, "dataset"),
                      "observationExport",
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
                @bridge.checked_invoke(
                  @bridge.get(bindings, "parseObservationBaseline"),
                  [v_retained],
                ),
                "label",
              ),
              @bridge.value("Monday field notes"),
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
  @bridge.object([])
}
