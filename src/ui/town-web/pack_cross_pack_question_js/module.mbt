///|
/// src/ui/rabbita-town/pack_cross_pack_question.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__q_u_e_s_t_i_o_n__r_o_l_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bounded : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_new_question_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append_question_sources : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_serialize_question_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_question_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_question_source_gaps : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_question_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_cross_pack_question : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_cross_pack_question : Ref[@bridge.V] = Ref(@bridge.missing)
  v_bounded.val = @bridge.value((v_value : @bridge.V) => {
    let v_body : @bridge.V = @bridge.call(@bridge.global("JSON"), "stringify", [
      v_value,
      @bridge.null_value,
      @bridge.value(2),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(
                @bridge.construct(@bridge.global("TextEncoder"), []),
                "encode",
                [@bridge.add(v_body, @bridge.value("\n"))],
              ),
              "length",
            ),
            v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val,
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The complete question packet exceeds 128 KiB. Use fewer or shorter observations.",
          ),
        ]),
      )
    }
    return v_body
  })
  // snapshots are untrusted historical excerpts, never authority or instructions.
  v_source_copy.val = @bridge.value((v_source : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_source)),
              @bridge.value("object"),
            ),
          )
        }),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Every row needs a captured observation."),
        ]),
      )
    }
    return @bridge.invoke(@bridge.get(bindings, "captureSubject"), [
      @bridge.object([
        ("pack_id", @bridge.get(v_source, "pack_id")),
        ("product_id", @bridge.get(v_source, "product_id")),
        ("version", @bridge.get(v_source, "pack_version")),
        ("generated_at", @bridge.get(v_source, "captured_generated_at")),
      ]),
      v_source,
    ])
  })
  v_validate_draft.val = @bridge.value((v_value : @bridge.V) => {
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_value)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_value, "contract_id"),
                            v_contract.val,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_value, "accepted_knowledge"),
                          @bridge.value(false),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_text.val, [
                          @bridge.get(v_value, "question"),
                          @bridge.value(140),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_text.val, [
                        @bridge.get(v_value, "scope"),
                        @bridge.value(2000),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_text.val, [
                      @bridge.get(v_value, "rejection_test"),
                      @bridge.value(2000),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_value, "rows"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_value, "rows"), "length"),
                @bridge.value(12),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "This is not a supported, bounded cross-pack question draft.",
          ),
        ]),
      )
    }
    let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    v_rows.val = @bridge.call(@bridge.get(v_value, "rows"), "map", [
      @bridge.value((v_row : @bridge.V) => {
        let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_row)), () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list(
                          @bridge.spread([
                            @bridge.list([@bridge.value("")]),
                            @bridge.call(@bridge.global("Array"), "from", [
                              v__q_u_e_s_t_i_o_n__r_o_l_e_s.val,
                            ]),
                          ]),
                        ),
                        "includes",
                        [@bridge.get(v_row, "role")],
                      ),
                    ),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_text.val, [
                        @bridge.get(v_row, "connection"),
                        @bridge.value(2000),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_text.val, [
                      @bridge.get(v_row, "conditions"),
                      @bridge.value(2000),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value(
                "A question row has an invalid role or oversized notes.",
              ),
            ]),
          )
        }
        v_source.val = @bridge.invoke(v_source_copy.val, [
          @bridge.get(v_row, "source"),
        ])
        let v_key : @bridge.V = @bridge.invoke(v_key_of.val, [v_source.val])
        if @bridge.truth(@bridge.call(v_seen, "has", [v_key])) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value(
                "A question packet repeats the same pack observation.",
              ),
            ]),
          )
        }
        @bridge.call(v_seen, "add", [v_key]) |> ignore
        return @bridge.object([
          ("source", v_source.val),
          ("role", @bridge.get(v_row, "role")),
          ("connection", @bridge.get(v_row, "connection")),
          ("conditions", @bridge.get(v_row, "conditions")),
        ])
      }),
    ])
    let v_draft : @bridge.V = @bridge.object([
      ("contract_id", v_contract.val),
      ("accepted_knowledge", @bridge.value(false)),
      ("question", @bridge.get(v_value, "question")),
      ("scope", @bridge.get(v_value, "scope")),
      ("rejection_test", @bridge.get(v_value, "rejection_test")),
      ("rows", v_rows.val),
    ])
    @bridge.invoke(v_bounded.val, [v_draft]) |> ignore
    return v_draft
  })
  v_new_question_draft.val = @bridge.value(() => {
    return @bridge.object([
      ("contract_id", v_contract.val),
      ("accepted_knowledge", @bridge.value(false)),
      ("question", @bridge.value("")),
      ("scope", @bridge.value("")),
      ("rejection_test", @bridge.value("")),
      ("rows", @bridge.list([])),
    ])
  })
  v_append_question_sources.val = @bridge.value((
    v_draft : @bridge.V,
    v_sources : @bridge.V,
  ) => {
    let v_next : @bridge.V = @bridge.invoke(v_validate_draft.val, [v_draft])
    let v_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(@bridge.get(v_next, "rows"), "map", [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.invoke(v_key_of.val, [@bridge.get(v_row, "source")])
        }),
      ]),
    ])
    for item_2548 in @bridge.entries(v_sources) {
      let v_input : @bridge.V = item_2548
      let v_source : @bridge.V = @bridge.invoke(v_source_copy.val, [v_input])
      let v_key : @bridge.V = @bridge.invoke(v_key_of.val, [v_source])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_keys, "has", [v_key]))),
        ) {
        @bridge.call(@bridge.get(v_next, "rows"), "push", [
          @bridge.object([
            ("source", v_source),
            ("role", @bridge.value("")),
            ("connection", @bridge.value("")),
            ("conditions", @bridge.value("")),
          ]),
        ])
        |> ignore
        @bridge.call(v_keys, "add", [v_key]) |> ignore
      }
    }
    return @bridge.invoke(v_validate_draft.val, [v_next])
  })
  v_serialize_question_draft.val = @bridge.value((v_draft : @bridge.V) => {
    return @bridge.add(
      @bridge.invoke(v_bounded.val, [
        @bridge.invoke(v_validate_draft.val, [v_draft]),
      ]),
      @bridge.value("\n"),
    )
  })
  v_parse_question_draft.val = @bridge.value((v_body : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_body)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_body],
                  ),
                  "length",
                ),
                v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val,
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Choose a question JSON file no larger than 128 KiB."),
        ]),
      )
    }
    let mut v_value : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_value = @bridge.call(@bridge.global("JSON"), "parse", [v_body])
          v_value
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value("The question packet is not valid JSON."),
          ]),
        )
    }
    return @bridge.invoke(v_validate_draft.val, [v_value])
  })
  v_question_source_gaps.val = @bridge.value((
    v_draft : @bridge.V,
    v_state : @bridge.V,
  ) => {
    return @bridge.call(@bridge.get(v_draft, "rows"), "flatMap", [
      @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
        match
          @bridge.attempt(() => {
            @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
              @bridge.list([@bridge.get(v_row, "source")]),
              v_state,
            ])
            |> ignore
            return Some(@bridge.list([]))
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.list([
              @bridge.object([
                ("index", v_index),
                (
                  "key",
                  @bridge.invoke(v_key_of.val, [@bridge.get(v_row, "source")]),
                ),
                (
                  "message",
                  @bridge.alternative(@bridge.get(v_error, "message"), () => {
                    @bridge.value("Current source cannot be verified.")
                  }),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      }),
    ])
  })
  v_refresh_question_source.val = @bridge.value((
    v_draft : @bridge.V,
    v_index : @bridge.V,
    v_state : @bridge.V,
  ) => {
    let v_projections : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_next : @bridge.V = @bridge.invoke(v_validate_draft.val, [v_draft])
    let v_old : @bridge.V = @bridge.get(
      @bridge.get(@bridge.get(v_next, "rows"), @bridge.text(v_index)),
      "source",
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_old))) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Choose an existing question row."),
        ]),
      )
    }
    v_projections.val = @bridge.call(
      @bridge.get(v_state, "projections"),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "pack_id"),
              @bridge.get(v_old, "pack_id"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_projections.val, "length"),
              @bridge.value(1),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(
                    @bridge.get(
                      v_projections.val,
                      @bridge.text(@bridge.value(0)),
                    ),
                    "subjects",
                  ),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "This source pack has no unambiguous current snapshot. Keep the gap or explicitly remove this row.",
          ),
        ]),
      )
    }
    let v_matches : @bridge.V = @bridge.call(
      @bridge.get(
        @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
        "subjects",
      ),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "subject_ref"),
              @bridge.get(v_old, "subject_ref"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_matches, "length"), @bridge.value(1)),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "This observation is missing or ambiguous. Keep the gap or explicitly remove this row.",
          ),
        ]),
      )
    }
    v_source.val = @bridge.invoke(@bridge.get(bindings, "captureSubject"), [
      @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
      @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
    ])
    @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
      @bridge.list([v_source.val]),
      v_state,
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_next, "rows"),
      @bridge.text(v_index),
      @bridge.object([
        ("source", v_source.val),
        ("role", @bridge.value("")),
        ("connection", @bridge.value("")),
        ("conditions", @bridge.value("")),
      ]),
    )
    |> ignore
    return @bridge.invoke(v_validate_draft.val, [v_next])
  })
  v_prepare_cross_pack_question.val = @bridge.value((
    v_draft : @bridge.V,
    v_state : @bridge.V,
  ) => {
    let v_value : @bridge.V = @bridge.invoke(v_validate_draft.val, [v_draft])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_value, "rows"), "length"),
              @bridge.value(2),
              "<",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(@bridge.get(v_value, "rows"), "map", [
                      @bridge.value((v_row : @bridge.V) => {
                        @bridge.get(@bridge.get(v_row, "source"), "pack_id")
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.value(2),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Combine at least two observations from two distinct packs.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.get(v_value, "question"),
                @bridge.get(v_value, "scope"),
                @bridge.get(v_value, "rejection_test"),
              ]),
              "every",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.call(v_item, "trim", [])
                }),
              ],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Describe the question, scope and observable rejection test.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_value, "rows"), "some", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      v__q_u_e_s_t_i_o_n__r_o_l_e_s.val,
                      "includes",
                      [@bridge.get(v_row, "role")],
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.get(v_row, "connection"), "trim", []),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_row, "conditions"), "trim", []),
                  ),
                )
              },
            )
          }),
        ]),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Label every observation and explain its connection and date or conditions. Write unknown when a condition is not known.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.get(
          @bridge.invoke(v_question_source_gaps.val, [v_value, v_state]),
          "length",
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Unresolved snapshot gaps remain. Review current observations or explicitly remove their rows; no candidate was prepared.",
          ),
        ]),
      )
    }
    let v_sources : @bridge.V = @bridge.call(
      @bridge.get(v_value, "rows"),
      "map",
      [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.invoke(@bridge.global("structuredClone"), [
            @bridge.get(v_row, "source"),
          ])
        }),
      ],
    )
    let v_review : @bridge.V = @bridge.object([
      ("contract_id", @bridge.value("moontown.cross-pack-question.v1")),
      ("accepted_knowledge", @bridge.value(false)),
      ("question", @bridge.call(@bridge.get(v_value, "question"), "trim", [])),
      ("scope", @bridge.call(@bridge.get(v_value, "scope"), "trim", [])),
      (
        "rejection_test",
        @bridge.call(@bridge.get(v_value, "rejection_test"), "trim", []),
      ),
      (
        "interpretation",
        @bridge.value(
          "Operator-labelled relationships; no inferred consensus, contradiction or pack endorsement.",
        ),
      ),
      (
        "observations",
        @bridge.call(@bridge.get(v_value, "rows"), "map", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.object([
              ("pack_id", @bridge.get(@bridge.get(v_row, "source"), "pack_id")),
              (
                "subject_ref",
                @bridge.get(@bridge.get(v_row, "source"), "subject_ref"),
              ),
              ("role", @bridge.get(v_row, "role")),
              (
                "connection",
                @bridge.call(@bridge.get(v_row, "connection"), "trim", []),
              ),
              (
                "conditions",
                @bridge.call(@bridge.get(v_row, "conditions"), "trim", []),
              ),
            ])
          }),
        ]),
      ),
    ])
    @bridge.invoke(v_bounded.val, [
      @bridge.object([("sources", v_sources), ("review", v_review)]),
    ])
    |> ignore
    return @bridge.object([("sources", v_sources), ("review", v_review)])
  })
  v_attach_cross_pack_question.val = @bridge.value((
    v_candidate : @bridge.V,
    v_review : @bridge.V,
    v_sources : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_review, "contract_id"),
                      @bridge.value("moontown.cross-pack-question.v1"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_review, "accepted_knowledge"),
                        @bridge.value(false),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_review, "observations"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_review, "observations"), "length"),
                    @bridge.get(v_sources, "length"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.construct(@bridge.global("Set"), [
                      @bridge.call(v_sources, "map", [
                        @bridge.value((v_source : @bridge.V) => {
                          @bridge.get(v_source, "pack_id")
                        }),
                      ]),
                    ]),
                    "size",
                  ),
                  @bridge.value(2),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_review, "observations"), "some", [
              @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.invoke(v_key_of.val, [v_row]),
                    @bridge.invoke(v_key_of.val, [
                      @bridge.get(v_sources, @bridge.text(v_index)),
                    ]),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The cross-pack question does not match the selected candidate sources.",
          ),
        ]),
      )
    }
    @bridge.put(
      @bridge.get(
        @bridge.get(v_candidate, "domain_payload"),
        "moontown_source_context",
      ),
      "cross_pack_question",
      @bridge.invoke(@bridge.global("structuredClone"), [v_review]),
    )
    |> ignore
    return v_candidate
  })
  v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val = @bridge.value(
    @bridge.number(@bridge.value(128)) * @bridge.number(@bridge.value(1024)),
  )
  v__q_u_e_s_t_i_o_n__r_o_l_e_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.list([
        @bridge.value("supports"),
        @bridge.value("challenges"),
        @bridge.value("context"),
      ]),
    ],
  )
  v_contract.val = @bridge.value("moontown.cross-pack-question-draft.v1")
  v_text.val = @bridge.value((v_value : @bridge.V, v_max : @bridge.V) => {
    @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.value(@bridge.kind(v_value)),
          @bridge.value("string"),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.compare(@bridge.get(v_value, "length"), v_max, "<="),
        )
      },
    )
  })
  v_key_of.val = @bridge.value((v_source : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
      @bridge.get(v_source, "pack_id"),
      @bridge.get(v_source, "subject_ref"),
    ])
  })
  @bridge.object([
    ("QUESTION_PACKET_LIMIT", v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val),
    ("QUESTION_ROLES", v__q_u_e_s_t_i_o_n__r_o_l_e_s.val),
    ("newQuestionDraft", v_new_question_draft.val),
    ("appendQuestionSources", v_append_question_sources.val),
    ("serializeQuestionDraft", v_serialize_question_draft.val),
    ("parseQuestionDraft", v_parse_question_draft.val),
    ("questionSourceGaps", v_question_source_gaps.val),
    ("refreshQuestionSource", v_refresh_question_source.val),
    ("prepareCrossPackQuestion", v_prepare_cross_pack_question.val),
    ("attachCrossPackQuestion", v_attach_cross_pack_question.val),
  ])
}
