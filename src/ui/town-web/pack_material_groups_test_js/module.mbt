///|
/// src/ui/rabbita-town/pack_material_groups.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_make_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wire : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reply : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_choose_two : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_continue_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill_candidate : Ref[@bridge.V] = Ref(@bridge.missing)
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
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("a"),
                      @bridge.value("b"),
                      @bridge.value("c"),
                    ]),
                    "map",
                    [
                      @bridge.value((v_ref : @bridge.V) => {
                        @bridge.object([
                          (
                            "subject_ref",
                            @bridge.value(
                              "subjects/" + @bridge.text(v_ref) + ".json",
                            ),
                          ),
                          ("schema_id", @bridge.value("observation.v1")),
                          (
                            "title",
                            @bridge.value(
                              "" +
                              @bridge.text(v_id) +
                              " observation " +
                              @bridge.text(v_ref) +
                              "",
                            ),
                          ),
                          (
                            "summary",
                            @bridge.value(
                              "<script>" +
                              @bridge.text(v_id) +
                              " exact observation " +
                              @bridge.text(v_ref) +
                              "</script>",
                            ),
                          ),
                          ("lifecycle_state", @bridge.value("pending")),
                          (
                            "evidence_refs",
                            @bridge.list([
                              @bridge.value("materials/shared.txt"),
                              @bridge.value(
                                "materials/" + @bridge.text(v_ref) + ".txt",
                              ),
                            ]),
                          ),
                          ("operation_ids", @bridge.list([])),
                        ])
                      }),
                    ],
                  ),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
  // browser and makes no claim about pixels, focus trapping or accessibility.
  v_dom.val = @bridge.value(() => {
    let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
    v__node.val = @bridge.factory(arguments => {
      let instance_6624 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_6624,
        "append",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            for item_6886 in @bridge.entries(v_nodes) {
              let v_node : @bridge.V = item_6886
              @bridge.call(@bridge.get(instance_6624, "children"), "push", [
                v_node,
              ])
              |> ignore
              @bridge.put(v_node, "parent", instance_6624) |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_6624, "tagName"),
                        @bridge.value("select"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_6624, "value")),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  instance_6624,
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
        instance_6624,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_nodes : @bridge.V) => {
            @bridge.put(instance_6624, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_6624,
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
        instance_6624,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_6624, "events"),
            @bridge.text(v_type),
            v_fn,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_6624,
        "setAttribute",
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_6624, @bridge.text(v_name), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_6624,
        "remove",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(instance_6624, "parent")) {
            @bridge.put(
              @bridge.get(instance_6624, "parent"),
              "children",
              @bridge.call(
                @bridge.get(@bridge.get(instance_6624, "parent"), "children"),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_n, instance_6624))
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
        instance_6624,
        "showModal",
        @bridge.value(() => {
          @bridge.put(instance_6624, "open", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_6624,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_6624, "open", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_6624,
        "fire",
        @bridge.value((v_type : @bridge.V) => {
          @bridge.promise(() => {
            let v_event : @bridge.V = {
              let object_7431 = @bridge.object([])
              @bridge.put(object_7431, "target", object_7431) |> ignore
              @bridge.put(object_7431, "prevented", @bridge.value(false))
              |> ignore
              @bridge.put(
                object_7431,
                "preventDefault",
                @bridge.value(() => {
                  @bridge.put(object_7431, "prevented", @bridge.value(true))
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              object_7431
            }
            @bridge.resolve(
              @bridge.checked_method_if(
                @bridge.get(instance_6624, "events"),
                @bridge.text(v_type),
                [v_event],
              ),
            )
            |> ignore
            return v_event
          })
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value((v_tag : @bridge.V) => {
          @bridge.put(instance_6624, "tagName", v_tag) |> ignore
          @bridge.put(instance_6624, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_6624, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_6624, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_6624, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_6624, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_6624, "disabled", @bridge.value(false)) |> ignore
          @bridge.put(instance_6624, "checked", @bridge.value(false)) |> ignore
          @bridge.put(instance_6624, "open", @bridge.value(false)) |> ignore
          @bridge.put(instance_6624, "hidden", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_6624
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
    v_find.val = @bridge.value((v_predicate : @bridge.V) => {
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
    })
    return @bridge.object([
      ("all", v_all.val),
      ("find", v_find.val),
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
  v_mounted.val = @bridge.value((v_run : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_fetcher : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.null_value
      })
      let v_d : @bridge.V = @bridge.checked_invoke(v_dom.val, [])
      let v_state : @bridge.V = @bridge.checked_invoke(v_make_state.val, [])
      let v_old_document : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "document",
      )
      let v_old_fetch : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "fetch",
      )
      let v_posts : @bridge.V = @bridge.list([])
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
            if @bridge.truth(
                @bridge.checked_call(v_url, "endsWith", [
                  @bridge.value("candidates"),
                ]),
              ) {
              @bridge.checked_call(v_posts, "push", [
                @bridge.get(v_opts, "body"),
              ])
              |> ignore
            }
            if @bridge.truth(v_fetcher) {
              return @bridge.checked_invoke(v_fetcher, [
                v_url, v_opts, v_state, v_posts,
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
  v_open_review.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_d, "find", [
            @bridge.value((v_n : @bridge.V) => {
              @bridge.method_if(
                @bridge.get(@bridge.get(v_n, "dataset"), "materialGroup"),
                "startsWith",
                [@bridge.value("[\"one\",")],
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
  v_choose_two.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.promise(() => {
      for
        item_8814 in @bridge.entries(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_d, "all", []),
              "filter",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.get(@bridge.get(v_n, "dataset"), "materialSource")
                }),
              ],
            ),
            "slice",
            [@bridge.value(0), @bridge.value(2)],
          ),
        ) {
        let v_node : @bridge.V = item_8814
        @bridge.put(v_node, "checked", @bridge.value(true)) |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_node, "fire", [@bridge.value("change")]),
        )
        |> ignore
      }
      let v_hypothesis : @bridge.V = @bridge.checked_call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "materialHypothesis")
        }),
      ])
      @bridge.put(
        v_hypothesis,
        "value",
        @bridge.value("Test whether repeated friction signals an unmet need"),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_hypothesis, "fire", [@bridge.value("input")]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_continue_review.val = @bridge.value((v_d : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_d, "find", [
            @bridge.value((v_n : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_n, "tagName"),
                    @bridge.value("form"),
                  ),
                ),
                () => {
                  @bridge.call(@bridge.call(v_d, "all", [v_n]), "some", [
                    @bridge.value((v_c : @bridge.V) => {
                      @bridge.get(
                        @bridge.get(v_c, "dataset"),
                        "materialHypothesis",
                      )
                    }),
                  ])
                },
              )
            }),
          ]),
          "fire",
          [@bridge.value("submit")],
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
      @bridge.value("A tentative domain question"),
    )
    |> ignore
    for
      item_9388 in @bridge.entries(
        @bridge.call(@bridge.call(v_d, "all", []), "filter", [
          @bridge.value((v_n : @bridge.V) => {
            @bridge.get(@bridge.get(v_n, "dataset"), "sourceConnection")
          }),
        ]),
      ) {
      let v_node : @bridge.V = item_9388
      @bridge.put(
        v_node,
        "value",
        @bridge.value(
          "This observation contributes a distinct question about the shared material",
        ),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.call(v_d, "find", [
        @bridge.value((v_n : @bridge.V) => {
          @bridge.get(@bridge.get(v_n, "dataset"), "sourceUncertainty")
        }),
      ]),
      "value",
      @bridge.value(
        "Reject if the shared material describes unrelated contexts",
      ),
    )
    |> ignore
    return @bridge.call(v_d, "find", [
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
  let v_group_of : @bridge.V = @bridge.value((v_state : @bridge.V) => {
    @bridge.call(
      @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
          v_state,
        ]),
        "groups",
      ),
      "find",
      [
        @bridge.value((v_group : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_group, "pack_id"), @bridge.value("one")),
          )
        }),
      ],
    )
  })
  let v_selected : @bridge.V = @bridge.value((v_group : @bridge.V) => {
    @bridge.construct(@bridge.global("Set"), [
      @bridge.call(
        @bridge.call(@bridge.get(v_group, "sources"), "slice", [
          @bridge.value(0),
          @bridge.value(2),
        ]),
        "map",
        [
          @bridge.value((v_source : @bridge.V) => {
            @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
              @bridge.get(v_source, "pack_id"),
              @bridge.get(v_source, "subject_ref"),
            ])
          }),
        ],
      ),
    ])
  })
  v_wire.val = @bridge.value((v_state : @bridge.V) => {
    let object_1361 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_1361, v_state])
    |> ignore
    @bridge.put(
      object_1361,
      "projections",
      @bridge.object([("projections", @bridge.get(v_state, "projections"))]),
    )
    |> ignore
    object_1361
  })
  v_reply.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.object([
      ("ok", @bridge.value(true)),
      ("json", @bridge.value(() => @bridge.promise(() => { return v_value }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "discovery groups exact pack-relative material, never equal paths in different packs or transitive relations",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_make_state.val, [])
      let v_before : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_state],
      )
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverMaterialGroups"),
        [v_state],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "groups"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      for item_1761 in @bridge.entries(@bridge.get(v_result, "groups")) {
        let v_group : @bridge.V = item_1761
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_group, "sources"), "length"),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_group, "sources"), "every", [
            @bridge.value((v_source : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_source, "pack_id"),
                  @bridge.get(v_group, "pack_id"),
                ),
              )
            }),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_group, "evidence_ref"),
          @bridge.value("materials/shared.txt"),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_state]),
        v_before,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
                v_state,
                @bridge.construct(@bridge.global("Set"), [
                  @bridge.list([@bridge.value("two")]),
                ]),
              ]),
              "groups",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "pack_id",
        ),
        @bridge.value("two"),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_state, "projections"), "reverse", []) |> ignore
      @bridge.call(@bridge.get(v_state, "projections"), "forEach", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(@bridge.get(v_p, "subjects"), "reverse", [])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
            v_state,
          ]),
          "groups",
        ),
        @bridge.get(v_result, "groups"),
      ])
      |> ignore
      let v_chain : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_chain, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "evidence_refs",
        @bridge.list([@bridge.value("left.txt")]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_chain, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(1)),
        ),
        "evidence_refs",
        @bridge.list([@bridge.value("left.txt"), @bridge.value("right.txt")]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_chain, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(2)),
        ),
        "evidence_refs",
        @bridge.list([@bridge.value("right.txt")]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
              v_chain,
              @bridge.construct(@bridge.global("Set"), [
                @bridge.list([@bridge.value("one")]),
              ]),
            ]),
            "groups",
          ),
          "map",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.get(@bridge.get(v_g, "sources"), "length")
            }),
          ],
        ),
        @bridge.list([@bridge.value(2), @bridge.value(2)]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "malformed, ambiguous and unavailable observations are skipped visibly; oversized scans fail without partial groups",
    ),
    @bridge.value(() => {
      let v_invalid : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_invalid, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          @bridge.text(@bridge.value(2)),
        ),
        "evidence_refs",
        @bridge.list([@bridge.value("../unsafe")]),
      )
      |> ignore
      let mut v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "discoverMaterialGroups"),
        [v_invalid],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "skippedSubjects"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_result, "groups"),
            @bridge.text(@bridge.value(0)),
          ),
          "pack_id",
        ),
        @bridge.value("two"),
      ])
      |> ignore
      let v_duplicate : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_duplicate, "projections"),
            @bridge.text(@bridge.value(0)),
          ),
          "subjects",
        ),
        "push",
        [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_duplicate, "projections"),
                @bridge.text(@bridge.value(0)),
              ),
              "subjects",
            ),
            @bridge.text(@bridge.value(0)),
          ),
        ],
      )
      |> ignore
      ({
        v_result = @bridge.invoke(
          @bridge.get(bindings, "discoverMaterialGroups"),
          [v_duplicate],
        )
        v_result
      })
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "skippedSubjects"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.get(v_result, "groups"), "find", [
              @bridge.value((v_g : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_g, "pack_id"),
                    @bridge.value("one"),
                  ),
                )
              }),
            ]),
            "sources",
          ),
          "length",
        ),
        @bridge.value(2),
      ])
      |> ignore
      for
        item_3262 in @bridge.entries(
          @bridge.list([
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
              @bridge.call(@bridge.get(v_s, "capabilities"), "shift", [])
            }),
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(@bridge.get(v_s, "projections"), "push", [
                @bridge.get(
                  @bridge.get(v_s, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
            }),
          ]),
        ) {
        let v_mutate : @bridge.V = item_3262
        let v_state : @bridge.V = @bridge.invoke(v_make_state.val, [])
        @bridge.invoke(v_mutate, [v_state]) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
                v_state,
              ]),
              "groups",
            ),
            "every",
            [
              @bridge.value((v_g : @bridge.V) => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_g, "pack_id"),
                    @bridge.value("one"),
                  ),
                )
              }),
            ],
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.invoke(
                  @bridge.get(bindings, "discoverMaterialGroups"),
                  [v_state],
                ),
                "skippedPacks",
              ),
              @bridge.value(0),
              ">",
            ),
          ),
        ])
        |> ignore
      }
      let v_huge : @bridge.V = @bridge.invoke(v_make_state.val, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_huge, "projections"),
          @bridge.text(@bridge.value(0)),
        ),
        "subjects",
        @bridge.call(
          @bridge.invoke(@bridge.global("Array"), [@bridge.value(1001)]),
          "fill",
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_huge, "projections"),
                  @bridge.text(@bridge.value(0)),
                ),
                "subjects",
              ),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
            v_huge,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("no partial scan"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_huge,
        "projections",
        @bridge.call(
          @bridge.invoke(@bridge.global("Array"), [@bridge.value(129)]),
          "fill",
          [
            @bridge.get(
              @bridge.get(@bridge.invoke(v_make_state.val, []), "projections"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
            v_huge,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("128 packs"),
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
      "review separates operator hypothesis, keeps exclusions and binds every original observation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state.val, [])
        let v_group : @bridge.V = @bridge.checked_invoke(v_group_of, [v_state])
        let v_prepared : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "reviewMaterialGroup"), [
            v_group,
            @bridge.checked_invoke(v_selected, [v_group]),
            @bridge.value(
              "  Repeated friction might suggest a new research question  ",
            ),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_prepared, "review"), "operator_hypothesis"),
          @bridge.value(
            "Repeated friction might suggest a new research question",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_prepared, "review"),
            "independent_corroboration",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(v_prepared, "review"),
            "excluded_subject_refs",
          ),
          @bridge.list([@bridge.value("subjects/c.json")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_prepared, "sources"),
              @bridge.text(@bridge.value(0)),
            ),
            "summary",
          ),
          @bridge.value("<script>one exact observation a</script>"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_prepared, "review"), "group_binding_sha256"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[a-f0-9]{64}$"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "assertCurrentMaterialReview"),
            [@bridge.get(v_prepared, "review"), v_state],
          ),
        )
        |> ignore
        let v_republished : @bridge.V = @bridge.checked_invoke(
          v_make_state.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_republished, "projections"),
            @bridge.text(@bridge.value(0)),
          ),
          "generated_at",
          @bridge.value("later"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_republished, "projections"),
              @bridge.text(@bridge.value(0)),
            ),
            "subjects",
          ),
          "reverse",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "materialGroupSignature"),
            [@bridge.checked_invoke(v_group_of, [v_republished])],
          ),
          @bridge.checked_invoke(
            @bridge.get(bindings, "materialGroupSignature"),
            [v_group],
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "assertCurrentMaterialReview"),
            [@bridge.get(v_prepared, "review"), v_republished],
          ),
        )
        |> ignore
        for
          item_4973 in @bridge.entries(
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
                    @bridge.text(@bridge.value(2)),
                  ),
                  "summary",
                  @bridge.value("Excluded observation changed"),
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
                  "pop",
                  [],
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
                    {
                      let object_5149 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_5149,
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_s, "projections"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            "subjects",
                          ),
                          @bridge.text(@bridge.value(2)),
                        ),
                      ])
                      |> ignore
                      @bridge.put(
                        object_5149,
                        "subject_ref",
                        @bridge.value("subjects/new.json"),
                      )
                      |> ignore
                      object_5149
                    },
                  ],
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
                    @bridge.get(v_s, "lifecycles"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "stage",
                  @bridge.value("degraded"),
                )
              }),
            ]),
          ) {
          let v_mutate : @bridge.V = item_4973
          let v_changed : @bridge.V = @bridge.checked_invoke(v_make_state.val, [])
          @bridge.checked_invoke(v_mutate, [v_changed]) |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
              @bridge.checked_invoke(
                @bridge.get(bindings, "assertCurrentMaterialReview"),
                [@bridge.get(v_prepared, "review"), v_changed],
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("group changed"),
                @bridge.value(""),
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "review rejects blank/oversized hypotheses and invalid selections instead of choosing sources for the operator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_group : @bridge.V = @bridge.checked_invoke(v_group_of, [
          @bridge.checked_invoke(v_make_state.val, []),
        ])
        for
          item_5631 in @bridge.entries(
            @bridge.list([
              @bridge.value(""),
              @bridge.value(" "),
              @bridge.checked_call(@bridge.value("x"), "repeat", [
                @bridge.value(2001),
              ]),
            ]),
          ) {
          let v_hypothesis : @bridge.V = item_5631
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
              @bridge.checked_invoke(
                @bridge.get(bindings, "reviewMaterialGroup"),
                [
                  v_group,
                  @bridge.checked_invoke(v_selected, [v_group]),
                  v_hypothesis,
                ],
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("tentative pattern"),
                @bridge.value(""),
              ]),
            ]),
          )
          |> ignore
        }
        for
          item_5786 in @bridge.entries(
            @bridge.list([
              @bridge.checked_construct(@bridge.global("Set"), []),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list([
                  @bridge.checked_invoke(@bridge.get(bindings, "subjectKey"), [
                    @bridge.value("one"),
                    @bridge.value("subjects/a.json"),
                  ]),
                ]),
              ]),
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_invoke(v_selected, [v_group]),
                    ]),
                    @bridge.list([@bridge.value("unknown")]),
                  ]),
                ),
              ]),
            ]),
          ) {
          let v_keys : @bridge.V = item_5786
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
              @bridge.checked_invoke(
                @bridge.get(bindings, "reviewMaterialGroup"),
                [v_group, v_keys, @bridge.value("Pattern")],
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("two and twelve"),
                @bridge.value(""),
              ]),
            ]),
          )
          |> ignore
        }
        let v_prepared : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "reviewMaterialGroup"), [
            v_group,
            @bridge.checked_invoke(v_selected, [v_group]),
            @bridge.value("Pattern"),
          ]),
        )
        let v_candidate : @bridge.V = @bridge.object([
          (
            "domain_payload",
            @bridge.object([("moontown_source_context", @bridge.object([]))]),
          ),
        ])
        @bridge.checked_invoke(@bridge.get(bindings, "attachMaterialReview"), [
          v_candidate,
          @bridge.get(v_prepared, "review"),
          @bridge.get(v_prepared, "sources"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_candidate, "domain_payload"),
              "moontown_source_context",
            ),
            "material_review",
          ),
          @bridge.get(v_prepared, "review"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "attachMaterialReview"), [
              v_candidate,
              @bridge.get(v_prepared, "review"),
              @bridge.call(@bridge.get(v_prepared, "sources"), "slice", [
                @bridge.value(0),
                @bridge.value(1),
              ]),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("does not match"),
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
      "mounted discovery → explicit group review → editable candidate → native submission preserves the inspected material and exclusions",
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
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
                              "materialSource",
                            ),
                            () => @bridge.get(v_n, "checked"),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value(
                              "<script>one exact observation a</script>",
                            ),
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
                    "Test whether repeated friction signals an unmet need",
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
                  @bridge.get(v_posts, "length"),
                  @bridge.value(1),
                ])
                |> ignore
                let v_candidate : @bridge.V = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [@bridge.get(v_posts, @bridge.text(@bridge.value(0)))],
                )
                let v_context : @bridge.V = @bridge.get(
                  @bridge.get(v_candidate, "domain_payload"),
                  "moontown_source_context",
                )
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_candidate, "contract_id"),
                  @bridge.value("moontown.pack-candidate-intake.v1"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_context, "accepted_knowledge"),
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(@bridge.get(v_context, "sources"), "length"),
                  @bridge.value(2),
                ])
                |> ignore
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.get(
                      @bridge.get(v_context, "material_review"),
                      "excluded_subject_refs",
                    ),
                    @bridge.list([@bridge.value("subjects/c.json")]),
                  ],
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.get(
                      @bridge.get(v_context, "material_review"),
                      "observed_subject_refs",
                    ),
                    @bridge.list([
                      @bridge.value("subjects/a.json"),
                      @bridge.value("subjects/b.json"),
                      @bridge.value("subjects/c.json"),
                    ]),
                  ],
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.get(v_context, "material_review"),
                    "operator_hypothesis",
                  ),
                  @bridge.value(
                    "Test whether repeated friction signals an unmet need",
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
      "cancel, filter, refresh and reopen preserve the explicit include/exclude choices and unsent hypothesis",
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("取消"),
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
                                "materialSource",
                              ),
                            ),
                          )
                        },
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
                @bridge.put(v_filter, "checked", @bridge.value(true)) |> ignore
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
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
                              "materialSource",
                            ),
                            () => @bridge.get(v_n, "checked"),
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
                          "materialHypothesis",
                        )
                      }),
                    ]),
                    "value",
                  ),
                  @bridge.value(
                    "Test whether repeated friction signals an unmet need",
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "find",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.method_if(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "materialSource",
                            ),
                            "includes",
                            [@bridge.value("subjects/c.json")],
                          )
                        }),
                      ],
                    ),
                    "checked",
                  ),
                  @bridge.value(false),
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
      "changed group requires explicit re-review after refresh, retains old choices, and excludes new observations",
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "textContent"),
                            @bridge.value("取消"),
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
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_state, "projections"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "subjects",
                    ),
                    @bridge.text(@bridge.value(2)),
                  ),
                  "summary",
                  @bridge.value("Changed excluded observation"),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_state, "projections"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                  "push",
                  [
                    {
                      let object_12448 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_12448,
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_state, "projections"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            "subjects",
                          ),
                          @bridge.text(@bridge.value(2)),
                        ),
                      ])
                      |> ignore
                      @bridge.put(
                        object_12448,
                        "subject_ref",
                        @bridge.value("subjects/new.json"),
                      )
                      |> ignore
                      @bridge.put(
                        object_12448,
                        "title",
                        @bridge.value("New observation"),
                      )
                      |> ignore
                      object_12448
                    },
                  ],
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "materialContinue",
                        )
                      }),
                    ]),
                    "disabled",
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                            @bridge.value("重新核对资料"),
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
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "materialSource",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(4),
                ])
                |> ignore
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
                              "materialSource",
                            ),
                            () => @bridge.get(v_n, "checked"),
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
                        @bridge.method_if(
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "materialSource",
                          ),
                          "includes",
                          [@bridge.value("subjects/new.json")],
                        )
                      }),
                    ]),
                    "checked",
                  ),
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                let v_review : @bridge.V = @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.checked_call(@bridge.global("JSON"), "parse", [
                        @bridge.get(v_posts, @bridge.text(@bridge.value(0))),
                      ]),
                      "domain_payload",
                    ),
                    "moontown_source_context",
                  ),
                  "material_review",
                )
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.get(v_review, "excluded_subject_refs"),
                    @bridge.list([
                      @bridge.value("subjects/c.json"),
                      @bridge.value("subjects/new.json"),
                    ]),
                  ],
                )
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
      "invalid review, repeated continue, Escape and cancel do not submit or create duplicate composers",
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                          [@bridge.value("Describe a tentative pattern")],
                        )
                      }),
                    ],
                  ),
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                let v_form : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "tagName"),
                        @bridge.value("form"),
                      ),
                    )
                  }),
                ])
                let v_first : @bridge.V = @bridge.checked_call(v_form, "fire", [
                  @bridge.value("submit"),
                ])
                let v_second : @bridge.V = @bridge.checked_call(
                  v_form,
                  "fire",
                  [@bridge.value("submit")],
                )
                @bridge.resolve(
                  @bridge.checked_call(@bridge.global("Promise"), "all", [
                    @bridge.list([v_first, v_second]),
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
                            @bridge.get(v_n, "tagName"),
                            @bridge.value("dialog"),
                          ),
                        )
                      }),
                    ]),
                    "fire",
                    [@bridge.value("cancel")],
                  ),
                )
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
      "final preflight rejects changes to excluded members, group membership and degraded groups with zero POSTs",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_14239 in @bridge.entries(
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
                    @bridge.text(@bridge.value(2)),
                  ),
                  "summary",
                  @bridge.value("Changed"),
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
                    {
                      let object_14356 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_14356,
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_s, "projections"),
                              @bridge.text(@bridge.value(0)),
                            ),
                            "subjects",
                          ),
                          @bridge.text(@bridge.value(2)),
                        ),
                      ])
                      |> ignore
                      @bridge.put(
                        object_14356,
                        "subject_ref",
                        @bridge.value("subjects/new.json"),
                      )
                      |> ignore
                      object_14356
                    },
                  ],
                )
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
          let v_mutate : @bridge.V = item_14239
          @bridge.resolve(
            @bridge.checked_invoke(v_mounted.val, [
              @bridge.value((
                v_d : @bridge.V,
                v_state : @bridge.V,
                v_posts : @bridge.V,
              ) => {
                @bridge.promise(() => {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_open_review.val, [v_d]),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_invoke(v_choose_two.val, [v_d]),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_invoke(v_continue_review.val, [v_d]),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_mutate, [v_state]) |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_fill_candidate.val, [v_d]),
                      "fire",
                      [@bridge.value("submit")],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [@bridge.get(v_posts, "length"), @bridge.value(0)],
                  )
                  |> ignore
                  @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "some",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value(
                                "group changed|unavailable or degraded",
                              ),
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
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [
                      @bridge.get(
                        @bridge.checked_call(v_d, "find", [
                          @bridge.value((v_n : @bridge.V) => {
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "sourceUncertainty",
                            )
                          }),
                        ]),
                        "disabled",
                      ),
                      @bridge.value(false),
                    ],
                  )
                  |> ignore
                  @bridge.missing
                })
              }),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "uncertain candidate resumes instead of opening another group; retry keeps exact body even after group changes",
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
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(1),
                ])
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
                @bridge.checked_call(v_dialog, "close", []) |> ignore
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_state, "projections"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "subjects",
                    ),
                    @bridge.text(@bridge.value(2)),
                  ),
                  "summary",
                  @bridge.value("Changed after attempted POST"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_dialog, "open"),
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
                            "materialHypothesis",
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
              _v_opts : @bridge.V,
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
      "production build declares both discovery modules and preserves native source-linked payload handling",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_15950 in @bridge.entries(
            @bridge.list([
              @bridge.value("./scripts/assemble-production-files.json"),
              @bridge.value("./scripts/verify-production-files.json"),
            ]),
          ) {
          let v_file : @bridge.V = item_15950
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
              [@bridge.value("pack_material_groups.js")],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_source]),
              "includes",
              [@bridge.value("pack_material_review.js")],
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
      "a preflight in progress retains the same candidate dialog when another group is clicked",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_release : @bridge.V = @bridge.missing
        let mut v_hold : @bridge.V = @bridge.value(false)
        let v_wait : @bridge.V = @bridge.checked_construct(
          @bridge.global("Promise"),
          [
            @bridge.value((v_resolve : @bridge.V) => {
              ({
                v_release = v_resolve
                v_release
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              _v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                let v_form : @bridge.V = @bridge.checked_invoke(
                  v_fill_candidate.val,
                  [v_d],
                )
                ({
                  v_hold = @bridge.value(true)
                  v_hold
                })
                |> ignore
                let v_active : @bridge.V = @bridge.checked_call(
                  v_form,
                  "fire",
                  [@bridge.value("submit")],
                )
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(@bridge.get(v_dialog, "dataset"), "candidateBusy"),
                  @bridge.value("true"),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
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
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(v_d, "all", []),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.get(
                            @bridge.get(v_n, "dataset"),
                            "materialHypothesis",
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                let v_escape : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_dialog, "fire", [
                    @bridge.value("cancel"),
                  ]),
                )
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_escape, "prevented"),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_invoke(v_release, []) |> ignore
                @bridge.resolve(v_active) |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_posts, "length"),
                  @bridge.value(1),
                ])
                |> ignore
                @bridge.missing
              })
            }),
            @bridge.value((
              v_url : @bridge.V,
              _v_opts : @bridge.V,
              v_state : @bridge.V,
            ) => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(v_url, "endsWith", [
                            @bridge.value("candidates"),
                          ]),
                        ),
                      ),
                      () => v_hold,
                    ),
                  ) {
                  @bridge.resolve(v_wait) |> ignore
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
                        @bridge.object([
                          ("status", @bridge.value("review-pending")),
                        ]),
                      ),
                    ])
                  } else {
                    @bridge.checked_invoke(v_wire.val, [v_state])
                  },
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
      "newer refresh wins; a late earlier response cannot replace current group observations",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_release_old : @bridge.V = @bridge.missing
        let mut v_gets : @bridge.V = @bridge.value(0)
        let v_wait : @bridge.V = @bridge.checked_construct(
          @bridge.global("Promise"),
          [
            @bridge.value((v_resolve : @bridge.V) => {
              ({
                v_release_old = v_resolve
                v_release_old
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((v_d : @bridge.V, v_state : @bridge.V) => {
              @bridge.promise(() => {
                let v_launch : @bridge.V = @bridge.checked_call(v_d, "find", [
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
                ])
                let v_old_refresh : @bridge.V = @bridge.checked_call(
                  v_launch,
                  "fire",
                  [@bridge.value("click")],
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
                  "title",
                  @bridge.value("Current generation title"),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_launch, "fire", [
                    @bridge.value("click"),
                  ]),
                )
                |> ignore
                @bridge.checked_invoke(v_release_old, []) |> ignore
                @bridge.resolve(v_old_refresh) |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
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
                            @bridge.value("Include Current generation title"),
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
            @bridge.value((
              _v_url : @bridge.V,
              _v_opts : @bridge.V,
              v_state : @bridge.V,
            ) => {
              @bridge.promise(() => {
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
                let v_snapshot : @bridge.V = @bridge.checked_invoke(
                  @bridge.global("structuredClone"),
                  [@bridge.checked_invoke(v_wire.val, [v_state])],
                )
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_gets, @bridge.value(2))),
                  ) {
                  @bridge.resolve(v_wait) |> ignore
                }
                return @bridge.checked_invoke(v_reply.val, [v_snapshot])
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
      "source limits require explicit narrowing and do not silently choose twelve from a large group",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_state : @bridge.V = @bridge.checked_invoke(v_make_state.val, [])
        @bridge.put(
          @bridge.get(
            @bridge.get(v_state, "projections"),
            @bridge.text(@bridge.value(0)),
          ),
          "subjects",
          @bridge.checked_call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(13))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              let object_18279 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_18279,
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
              ])
              |> ignore
              @bridge.put(
                object_18279,
                "subject_ref",
                @bridge.value("subjects/" + @bridge.text(v_i) + ".json"),
              )
              |> ignore
              object_18279
            }),
          ]),
        )
        |> ignore
        let v_group : @bridge.V = @bridge.checked_invoke(v_group_of, [v_state])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "reviewMaterialGroup"),
              [
                v_group,
                @bridge.checked_construct(@bridge.global("Set"), [
                  @bridge.checked_call(@bridge.get(v_group, "sources"), "map", [
                    @bridge.value((v_s : @bridge.V) => {
                      @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                        @bridge.get(v_s, "pack_id"),
                        @bridge.get(v_s, "subject_ref"),
                      ])
                    }),
                  ]),
                ]),
                @bridge.value("Pattern"),
              ],
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("two and twelve"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_state, "projections"),
            @bridge.text(@bridge.value(0)),
          ),
          "subjects",
          @bridge.checked_call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(129))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              let object_18611 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_18611,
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
              ])
              |> ignore
              @bridge.put(
                object_18611,
                "subject_ref",
                @bridge.value("subjects/" + @bridge.text(v_i) + ".json"),
              )
              |> ignore
              object_18611
            }),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "reviewMaterialGroup"),
              [
                @bridge.checked_invoke(v_group_of, [v_state]),
                @bridge.checked_construct(@bridge.global("Set"), []),
                @bridge.value("Pattern"),
              ],
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("two to 128"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              v_current : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(v_current, "projections"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "subjects",
                  @bridge.checked_invoke(@bridge.global("structuredClone"), [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_state, "projections"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "subjects",
                    ),
                  ]),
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
                let v_review : @bridge.V = @bridge.checked_call(v_d, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.method_if(
                      @bridge.get(@bridge.get(v_n, "dataset"), "materialGroup"),
                      "startsWith",
                      [@bridge.value("[\"one\",")],
                    )
                  }),
                ])
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_review, "disabled"),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_review, "fire", [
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
      "an unavailable refresh keeps a retained review blocked until the current group can be inspected",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_fail : @bridge.V = @bridge.value(false)
        @bridge.resolve(
          @bridge.checked_invoke(v_mounted.val, [
            @bridge.value((
              v_d : @bridge.V,
              _v_state : @bridge.V,
              v_posts : @bridge.V,
            ) => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_open_review.val, [v_d]),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_choose_two.val, [v_d]))
                |> ignore
                ({
                  v_fail = @bridge.value(true)
                  v_fail
                })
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
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(
                    @bridge.checked_call(v_d, "find", [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_n, "dataset"),
                          "materialContinue",
                        )
                      }),
                    ]),
                    "disabled",
                  ),
                  @bridge.value(true),
                ])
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
                          @bridge.and_then(
                            @bridge.get(
                              @bridge.get(v_n, "dataset"),
                              "materialSource",
                            ),
                            () => @bridge.get(v_n, "checked"),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(2),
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
                  @bridge.checked_invoke(v_continue_review.val, [v_d]),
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
                @bridge.missing
              })
            }),
            @bridge.value((
              _v_url : @bridge.V,
              _v_opts : @bridge.V,
              v_state : @bridge.V,
            ) => {
              @bridge.promise(() => {
                if @bridge.truth(v_fail) {
                  return @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.value("Offline"),
                    ]),
                  )
                }
                return @bridge.checked_invoke(v_reply.val, [
                  @bridge.checked_invoke(v_wire.val, [v_state]),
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
  @bridge.object([])
}
