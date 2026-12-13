///|
/// src/ui/rabbita-town/pack_vocabulary.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_compare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_allowed_word_length : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__v_o_c_a_b_u_l_a_r_y__m_e_t_h_o_d : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_vocabulary_words : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_vocabulary_terms : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalize_vocabulary_lens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_serialize_vocabulary_lens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_vocabulary_lens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_discover_vocabulary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_serialize_vocabulary_discovery : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_vocabulary_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_vocabulary_review : Ref[@bridge.V] = Ref(@bridge.missing)
  // No stemming, accent folding, translations or language-specific segmentation.
  v_vocabulary_words.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [
            @bridge.alternative(
              @bridge.call(
                @bridge.call(
                  @bridge.call(v_value, "normalize", [@bridge.value("NFKC")]),
                  "toLowerCase",
                  [],
                ),
                "match",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("[\\p{L}\\p{N}][\\p{L}\\p{M}\\p{N}]*"),
                    @bridge.value("gu"),
                  ]),
                ],
              ),
              () => @bridge.list([]),
            ),
          ]),
        ]),
      ]),
    )
  })
  v_vocabulary_terms.val = @bridge.value((
    v_values : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_maximum : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "terms")
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [v_values]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_values, "length"), v_maximum, ">"),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Use at most " + @bridge.text(v_maximum) + " comma-separated words.",
          ),
        ]),
      )
    }
    let v_terms : @bridge.V = @bridge.call(v_values, "map", [
      @bridge.value((v_value : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_allowed_word_length.val, [v_value]),
                ),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.call(v_value, "trim", [])))
              },
            ),
          ) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value("Each word must contain one to 100 characters."),
            ]),
          )
        }
        let v_normalized : @bridge.V = @bridge.call(
          @bridge.call(@bridge.call(v_value, "trim", []), "normalize", [
            @bridge.value("NFKC"),
          ]),
          "toLowerCase",
          [],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_allowed_word_length.val, [v_normalized]),
              ),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value(
                "Each word must contain one to 100 characters after normalization.",
              ),
            ]),
          )
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.invoke(v_vocabulary_words.val, [v_normalized]),
                    "length",
                  ),
                  @bridge.value(1),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.invoke(v_vocabulary_words.val, [v_normalized]),
                      @bridge.text(@bridge.value(0)),
                    ),
                    v_normalized,
                  ),
                )
              },
            ),
          ) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value(
                "Enter individual whole words separated by commas, not phrases or punctuation.",
              ),
            ]),
          )
        }
        return v_normalized
      }),
    ])
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [v_terms]),
          ]),
        ]),
      ),
      "sort",
      [v_compare.val],
    )
  })
  v_normalize_vocabulary_lens.val = @bridge.value((v_value : @bridge.V) => {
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
                                @bridge.value(!@bridge.truth(v_value)),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(v_value, "contract_id"),
                                      @bridge.value(
                                        "moontown.vocabulary-lens.v1",
                                      ),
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
                                !@bridge.equal(
                                  @bridge.get(v_value, "method"),
                                  v__v_o_c_a_b_u_l_a_r_y__m_e_t_h_o_d.val,
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.value(
                                  @bridge.kind(@bridge.get(v_value, "label")),
                                ),
                                @bridge.value("string"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(v_value, "label"),
                                "trim",
                                [],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_value, "label"), "length"),
                            @bridge.value(140),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.list([
                              @bridge.value("any"),
                              @bridge.value("all"),
                            ]),
                            "includes",
                            [@bridge.get(v_value, "mode")],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          @bridge.get(v_value, "scope_pack_ids"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(v_value, "scope_pack_ids"),
                        "length",
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.get(v_value, "scope_pack_ids"),
                      "length",
                    ),
                    @bridge.get(
                      v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val,
                      "packs",
                    ),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.get(v_value, "scope_pack_ids"), "some", [
                @bridge.value((v_id : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.value(@bridge.kind(v_id)),
                          @bridge.value("string"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.call(v_id, "trim", [])),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_id, "length"),
                          @bridge.value(256),
                          ">",
                        ),
                      )
                    },
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.get(v_value, "scope_pack_ids"),
                  ]),
                  "size",
                ),
                @bridge.get(@bridge.get(v_value, "scope_pack_ids"), "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Invalid vocabulary lens: name a bounded pack scope, ANY/ALL mode and unaccepted lexical method.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("contract_id", @bridge.get(v_value, "contract_id")),
      ("method", v__v_o_c_a_b_u_l_a_r_y__m_e_t_h_o_d.val),
      ("accepted_knowledge", @bridge.value(false)),
      ("label", @bridge.call(@bridge.get(v_value, "label"), "trim", [])),
      (
        "scope_pack_ids",
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_value, "scope_pack_ids"),
              ]),
            ]),
          ),
          "sort",
          [v_compare.val],
        ),
      ),
      ("mode", @bridge.get(v_value, "mode")),
      (
        "terms",
        @bridge.invoke(v_vocabulary_terms.val, [@bridge.get(v_value, "terms")]),
      ),
      (
        "ignored_suggestions",
        @bridge.invoke(v_vocabulary_terms.val, [
          @bridge.get(v_value, "ignored_suggestions"),
          @bridge.value(100),
        ]),
      ),
    ])
  })
  v_serialize_vocabulary_lens.val = @bridge.value((v_value : @bridge.V) => {
    let v_body : @bridge.V = @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.invoke(v_normalize_vocabulary_lens.val, [v_value]),
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_bytes.val, [v_body]),
            @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "lensBytes"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("The complete lens exceeds 64 KiB."),
        ]),
      )
    }
    return v_body
  })
  v_parse_vocabulary_lens.val = @bridge.value((v_body : @bridge.V) => {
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
                @bridge.invoke(v_bytes.val, [v_body]),
                @bridge.get(
                  v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val,
                  "lensBytes",
                ),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Choose lens JSON no larger than 64 KiB."),
        ]),
      )
    }
    return @bridge.invoke(v_normalize_vocabulary_lens.val, [
      @bridge.call(@bridge.global("JSON"), "parse", [v_body]),
    ])
  })
  v_discover_vocabulary.val = @bridge.value((
    v_state : @bridge.V,
    v_lens_value : @bridge.V,
  ) => {
    let v_lens : @bridge.V = @bridge.invoke(v_normalize_vocabulary_lens.val, [
      v_lens_value,
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.get(v_state, "capabilities"),
                  @bridge.get(v_state, "projections"),
                  @bridge.get(v_state, "lifecycles"),
                ]),
                "every",
                [
                  @bridge.value((v_items : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.call(@bridge.global("Array"), "isArray", [v_items]),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_items, "length"),
                            @bridge.get(
                              v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val,
                              "packs",
                            ),
                            "<=",
                          ),
                        )
                      },
                    )
                  }),
                ],
              ),
            ),
          )
        }),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Vocabulary discovery needs a bounded snapshot of at most 128 packs.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.get(v_state, "projections"), "reduce", [
              @bridge.value((v_n : @bridge.V, v_p : @bridge.V) => {
                @bridge.add(
                  v_n,
                  if @bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_p, "subjects"),
                      ]),
                    ) {
                    @bridge.get(@bridge.get(v_p, "subjects"), "length")
                  } else {
                    @bridge.value(0)
                  },
                )
              }),
              @bridge.value(0),
            ]),
            @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "subjects"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Vocabulary discovery is limited to 1,000 observations; no partial scan was used.",
          ),
        ]),
      )
    }
    let v_sources : @bridge.V = @bridge.list([])
    let v_gaps : @bridge.V = @bridge.list([])
    for item_4465 in @bridge.entries(@bridge.get(v_lens, "scope_pack_ids")) {
      let v_pack_id : @bridge.V = item_4465
      let v_projections : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_capabilities : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_lifecycles : Ref[@bridge.V] = Ref(@bridge.missing)
      v_projections.val = @bridge.call(
        @bridge.get(v_state, "projections"),
        "filter",
        [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_pack_id))
          }),
        ],
      )
      v_capabilities.val = @bridge.call(
        @bridge.get(v_state, "capabilities"),
        "filter",
        [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_pack_id))
          }),
        ],
      )
      v_lifecycles.val = @bridge.call(
        @bridge.get(v_state, "lifecycles"),
        "filter",
        [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_pack_id))
          }),
        ],
      )
      match
        @bridge.attempt(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_projections.val, "length"),
                          @bridge.value(1),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_capabilities.val, "length"),
                            @bridge.value(1),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_lifecycles.val, "length"),
                          @bridge.value(1),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            v_lifecycles.val,
                            @bridge.text(@bridge.value(0)),
                          ),
                          "stage",
                        ),
                        @bridge.value("projecting"),
                      ),
                    )
                  },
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
            return Some(
              @bridge.throw_error(
                @bridge.invoke(@bridge.global("Error"), [
                  @bridge.value(
                    "Missing, ambiguous or unavailable active projection.",
                  ),
                ]),
              ),
            )
          }
          let v_observations : @bridge.V = @bridge.call(
            @bridge.get(
              @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
              "subjects",
            ),
            "map",
            [
              @bridge.value((v_subject : @bridge.V) => {
                @bridge.invoke(@bridge.get(bindings, "captureSubject"), [
                  @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
                  v_subject,
                ])
              }),
            ],
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.construct(@bridge.global("Set"), [
                      @bridge.call(v_observations, "map", [
                        @bridge.value((v_s : @bridge.V) => {
                          @bridge.get(v_s, "subject_ref")
                        }),
                      ]),
                    ]),
                    "size",
                  ),
                  @bridge.get(v_observations, "length"),
                ),
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.invoke(@bridge.global("Error"), [
                  @bridge.value("Duplicate observation identity."),
                ]),
              ),
            )
          }
          @bridge.call(
            v_sources,
            "push",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_observations]),
            ]),
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.call(v_gaps, "push", [
            @bridge.object([
              ("pack_id", v_pack_id),
              ("message", @bridge.get(v_error, "message")),
            ]),
          ])
          |> ignore
        }
      }
    }
    @bridge.call(v_sources, "sort", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.invoke(v_compare.val, [
          @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
            @bridge.get(v_a, "pack_id"),
            @bridge.get(v_a, "subject_ref"),
          ]),
          @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
            @bridge.get(v_b, "pack_id"),
            @bridge.get(v_b, "subject_ref"),
          ]),
        ])
      }),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_bytes.val, [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("sources", v_sources), ("gaps", v_gaps)]),
              ]),
            ]),
            @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "bytes"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The complete discovery scope exceeds 1 MiB; narrow the selected layers. No partial results were used.",
          ),
        ]),
      )
    }
    let v_index : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_rows : @bridge.V = @bridge.list([])
    for item_5688 in @bridge.entries(v_sources) {
      let v_source : @bridge.V = item_5688
      let v_words : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.invoke(v_vocabulary_words.val, [
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_source, "title")) +
            "\n" +
            @bridge.text(@bridge.get(v_source, "summary")) +
            "",
          ),
        ]),
      ])
      for item_5805 in @bridge.entries(v_words) {
        let v_word : @bridge.V = item_5805
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_index, "has", [v_word])),
            ),
          ) {
          @bridge.call(v_index, "set", [
            v_word,
            @bridge.object([
              ("term", v_word),
              ("packs", @bridge.construct(@bridge.global("Set"), [])),
              ("observation_count", @bridge.value(0)),
            ]),
          ])
          |> ignore
        }
        let v_entry : @bridge.V = @bridge.call(v_index, "get", [v_word])
        @bridge.call(@bridge.get(v_entry, "packs"), "add", [
          @bridge.get(v_source, "pack_id"),
        ])
        |> ignore
        ({
          let prior = @bridge.get(v_entry, "observation_count")
          @bridge.put(
            v_entry,
            "observation_count",
            @bridge.add(
              @bridge.get(v_entry, "observation_count"),
              @bridge.value(1),
            ),
          )
          |> ignore
          prior
        })
        |> ignore
      }
      let v_matched_terms : @bridge.V = @bridge.call(
        @bridge.get(v_lens, "terms"),
        "filter",
        [
          @bridge.value((v_term : @bridge.V) => {
            @bridge.call(v_words, "has", [v_term])
          }),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.get(@bridge.get(v_lens, "terms"), "length"),
            () => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_lens, "mode"),
                      @bridge.value("any"),
                    ),
                  ),
                ) {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_matched_terms, "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              } else {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_matched_terms, "length"),
                    @bridge.get(@bridge.get(v_lens, "terms"), "length"),
                  ),
                )
              }
            },
          ),
        ) {
        @bridge.call(v_rows, "push", [
          @bridge.object([
            (
              "key",
              @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                @bridge.get(v_source, "pack_id"),
                @bridge.get(v_source, "subject_ref"),
              ]),
            ),
            ("source", v_source),
            ("matched_terms", v_matched_terms),
          ]),
        ])
        |> ignore
      }
    }
    let v_ignored : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.get(v_lens, "ignored_suggestions"),
    ])
    let v_suggestions : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_index, "values", []),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(@bridge.get(v_item, "packs"), "size"),
                            @bridge.value(2),
                            ">=",
                          ),
                        ),
                        () => {
                          @bridge.invoke(v_allowed_word_length.val, [
                            @bridge.get(v_item, "term"),
                          ])
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.list(
                                @bridge.spread([
                                  @bridge.call(
                                    @bridge.global("Array"),
                                    "from",
                                    [@bridge.get(v_item, "term")],
                                  ),
                                ]),
                              ),
                              "length",
                            ),
                            @bridge.value(3),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("\\p{L}"),
                          @bridge.value("u"),
                        ]),
                        "test",
                        [@bridge.get(v_item, "term")],
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_stop.val, "has", [
                          @bridge.get(v_item, "term"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_ignored, "has", [
                        @bridge.get(v_item, "term"),
                      ]),
                    ),
                  )
                },
              )
            }),
          ],
        ),
        "map",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.object([
              ("term", @bridge.get(v_item, "term")),
              (
                "pack_ids",
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(v_item, "packs"),
                      ]),
                    ]),
                  ),
                  "sort",
                  [v_compare.val],
                ),
              ),
              ("observation_count", @bridge.get(v_item, "observation_count")),
            ])
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.number(
                  @bridge.get(@bridge.get(v_b, "pack_ids"), "length"),
                ) -
                @bridge.number(
                  @bridge.get(@bridge.get(v_a, "pack_ids"), "length"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.number(@bridge.get(v_b, "observation_count")) -
                  @bridge.number(@bridge.get(v_a, "observation_count")),
                )
              },
            ),
            () => {
              @bridge.invoke(v_compare.val, [
                @bridge.get(v_a, "term"),
                @bridge.get(v_b, "term"),
              ])
            },
          )
        }),
      ],
    )
    return @bridge.object([
      ("contract_id", @bridge.value("moontown.vocabulary-discovery.v1")),
      ("accepted_knowledge", @bridge.value(false)),
      (
        "interpretation",
        v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n.val,
      ),
      ("lens", v_lens),
      ("inspected_observation_count", @bridge.get(v_sources, "length")),
      (
        "matching_pack_count",
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_rows, "map", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.get(@bridge.get(v_row, "source"), "pack_id")
              }),
            ]),
          ]),
          "size",
        ),
      ),
      ("suggestions", v_suggestions),
      ("rows", v_rows),
      ("gaps", v_gaps),
    ])
  })
  v_serialize_vocabulary_discovery.val = @bridge.value((v_report : @bridge.V) => {
    let v_body : @bridge.V = @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        v_report,
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_bytes.val, [v_body]),
            @bridge.value(
              @bridge.number(@bridge.value(4)) *
              @bridge.number(
                @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "bytes"),
              ),
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Discovery export exceeds 4 MiB; narrow the pack scope.",
          ),
        ]),
      )
    }
    return v_body
  })
  v_prepare_vocabulary_review.val = @bridge.value((
    v_state : @bridge.V,
    v_lens : @bridge.V,
    v_selected_keys : @bridge.V,
    v_hypothesis : @bridge.V,
  ) => {
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_report : @bridge.V = @bridge.invoke(v_discover_vocabulary.val, [
      v_state, v_lens,
    ])
    let v_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      v_selected_keys,
    ])
    v_rows.val = @bridge.call(@bridge.get(v_report, "rows"), "filter", [
      @bridge.value((v_row : @bridge.V) => {
        @bridge.call(v_keys, "has", [@bridge.get(v_row, "key")])
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_rows.val, "length"),
                  @bridge.value(2),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_rows.val, "length"),
                    @bridge.get(
                      v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val,
                      "selected",
                    ),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_rows.val, "length"),
                  @bridge.get(v_keys, "size"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(v_rows.val, "map", [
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
            "Select two to twelve matching observations spanning at least two packs.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_hypothesis)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_hypothesis, "trim", [])),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_hypothesis, "length"),
                @bridge.value(2000),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Explain the tentative connection in at most 2,000 characters.",
          ),
        ]),
      )
    }
    return @bridge.object([
      (
        "sources",
        @bridge.invoke(@bridge.global("structuredClone"), [
          @bridge.call(v_rows.val, "map", [
            @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "source")),
          ]),
        ]),
      ),
      (
        "review",
        @bridge.object([
          ("contract_id", @bridge.value("moontown.vocabulary-review.v1")),
          ("accepted_knowledge", @bridge.value(false)),
          (
            "interpretation",
            v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n.val,
          ),
          ("lens", @bridge.get(v_report, "lens")),
          ("operator_hypothesis", @bridge.call(v_hypothesis, "trim", [])),
          (
            "inspected_observation_count",
            @bridge.get(v_report, "inspected_observation_count"),
          ),
          (
            "matching_observation_count",
            @bridge.get(@bridge.get(v_report, "rows"), "length"),
          ),
          (
            "omitted_match_count",
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_report, "rows"), "length"),
              ) -
              @bridge.number(@bridge.get(v_rows.val, "length")),
            ),
          ),
          ("gaps", @bridge.get(v_report, "gaps")),
          (
            "selected_matches",
            @bridge.call(v_rows.val, "map", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.object([
                  (
                    "pack_id",
                    @bridge.get(@bridge.get(v_row, "source"), "pack_id"),
                  ),
                  (
                    "subject_ref",
                    @bridge.get(@bridge.get(v_row, "source"), "subject_ref"),
                  ),
                  ("matched_terms", @bridge.get(v_row, "matched_terms")),
                ])
              }),
            ]),
          ),
        ]),
      ),
    ])
  })
  v_attach_vocabulary_review.val = @bridge.value((
    v_candidate : @bridge.V,
    v_review : @bridge.V,
    v_sources : @bridge.V,
  ) => {
    let v_lens : Ref[@bridge.V] = Ref(@bridge.missing)
    v_lens.val = @bridge.invoke(v_normalize_vocabulary_lens.val, [
      @bridge.get(v_review, "lens"),
    ])
    let v_matches : @bridge.V = @bridge.call(v_sources, "map", [
      @bridge.value((v_source : @bridge.V) => {
        @bridge.object([
          ("pack_id", @bridge.get(v_source, "pack_id")),
          ("subject_ref", @bridge.get(v_source, "subject_ref")),
          (
            "matched_terms",
            @bridge.call(@bridge.get(v_lens.val, "terms"), "filter", [
              @bridge.value((v_term : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_vocabulary_words.val, [
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_source, "title")) +
                      "\n" +
                      @bridge.text(@bridge.get(v_source, "summary")) +
                      "",
                    ),
                  ]),
                  "includes",
                  [v_term],
                )
              }),
            ]),
          ),
        ])
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_review, "contract_id"),
                          @bridge.value("moontown.vocabulary-review.v1"),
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
                        !@bridge.equal(
                          @bridge.get(v_review, "interpretation"),
                          v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n.val,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_sources, "length"),
                        @bridge.value(2),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_sources, "length"),
                      @bridge.value(12),
                      ">",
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
              @bridge.call(v_matches, "some", [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.get(v_lens.val, "scope_pack_ids"),
                            "includes",
                            [@bridge.get(v_row, "pack_id")],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(v_row, "matched_terms"),
                              "length",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_lens.val, "mode"),
                            @bridge.value("all"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_row, "matched_terms"),
                                "length",
                              ),
                              @bridge.get(
                                @bridge.get(v_lens.val, "terms"),
                                "length",
                              ),
                            ),
                          )
                        },
                      )
                    },
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [v_matches]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_review, "selected_matches"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The vocabulary review does not match the selected sources.",
          ),
        ]),
      )
    }
    @bridge.put(
      @bridge.get(
        @bridge.get(v_candidate, "domain_payload"),
        "moontown_source_context",
      ),
      "vocabulary_discovery",
      @bridge.invoke(@bridge.global("structuredClone"), [v_review]),
    )
    |> ignore
    return v_candidate
  })
  v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("packs", @bridge.value(128)),
        ("subjects", @bridge.value(1000)),
        ("bytes", @bridge.value(1048576)),
        ("lensBytes", @bridge.value(65536)),
        ("terms", @bridge.value(12)),
        ("wordLength", @bridge.value(100)),
        ("selected", @bridge.value(12)),
        ("page", @bridge.value(20)),
        ("suggestions", @bridge.value(40)),
      ]),
    ],
  )
  v_compare.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, "<"))) {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    } else if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, ">"))) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
  })
  v_bytes.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.get(
      @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_value],
      ),
      "length",
    )
  })
  v_allowed_word_length.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("string"),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_value, "length"),
              @bridge.value(0),
              ">",
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_value, "length"),
            @bridge.get(v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val, "wordLength"),
            "<=",
          ),
        )
      },
    )
  })
  v_stop.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.call(
      @bridge.value(
        "a an and are as at be been being but by can could did do does for from had has have he her here hers him his how i if in into is it its may might more most my no not of on one or our ours out over she should so some than that the their theirs them then there these they this those through to too under up us was we were what when where which who why will with would you your yours",
      ),
      "split",
      [@bridge.value(" ")],
    ),
  ])
  v__v_o_c_a_b_u_l_a_r_y__m_e_t_h_o_d.val = @bridge.value(
    "nfkc-lowercase-unicode-word-runs-v1",
  )
  v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n.val = @bridge.value(
    "Shared words are navigation hints, not semantic similarity, independent corroboration, agreement or contradiction. Exact excerpts and pack-relative sources require operator review.",
  )
  @bridge.object([
    ("VOCABULARY_LIMITS", v__v_o_c_a_b_u_l_a_r_y__l_i_m_i_t_s.val),
    ("VOCABULARY_METHOD", v__v_o_c_a_b_u_l_a_r_y__m_e_t_h_o_d.val),
    (
      "VOCABULARY_INTERPRETATION",
      v__v_o_c_a_b_u_l_a_r_y__i_n_t_e_r_p_r_e_t_a_t_i_o_n.val,
    ),
    ("vocabularyWords", v_vocabulary_words.val),
    ("vocabularyTerms", v_vocabulary_terms.val),
    ("normalizeVocabularyLens", v_normalize_vocabulary_lens.val),
    ("serializeVocabularyLens", v_serialize_vocabulary_lens.val),
    ("parseVocabularyLens", v_parse_vocabulary_lens.val),
    ("discoverVocabulary", v_discover_vocabulary.val),
    ("serializeVocabularyDiscovery", v_serialize_vocabulary_discovery.val),
    ("prepareVocabularyReview", v_prepare_vocabulary_review.val),
    ("attachVocabularyReview", v_attach_vocabulary_review.val),
  ])
}
