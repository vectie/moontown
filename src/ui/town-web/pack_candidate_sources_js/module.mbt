///|
/// src/ui/rabbita-town/pack_candidate_sources.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ref : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_subject_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_subject : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert_current_sources : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_source_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_serialize_candidate : Ref[@bridge.V] = Ref(@bridge.missing)
  v_capture_subject.val = @bridge.value((
    v_projection : @bridge.V,
    v_subject : @bridge.V,
  ) => {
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
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.value(!@bridge.truth(v_projection)),
                                    () => {
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.invoke(v_text.val, [
                                            @bridge.get(v_projection, "pack_id"),
                                            @bridge.value(256),
                                          ]),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.invoke(v_text.val, [
                                          @bridge.get(
                                            v_projection, "product_id",
                                          ),
                                          @bridge.value(256),
                                        ]),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.invoke(v_text.val, [
                                        @bridge.get(v_projection, "version"),
                                        @bridge.value(100),
                                      ]),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.invoke(v_text.val, [
                                      @bridge.get(v_projection, "generated_at"),
                                      @bridge.value(100),
                                    ]),
                                  ),
                                )
                              },
                            ),
                            () => @bridge.value(!@bridge.truth(v_subject)),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.invoke(v_ref.val, [
                                  @bridge.get(v_subject, "subject_ref"),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.invoke(v_text.val, [
                                @bridge.get(v_subject, "title"),
                                @bridge.value(4096),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.invoke(v_text.val, [
                              @bridge.get(v_subject, "summary"),
                              @bridge.value(16384),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_text.val, [
                            @bridge.get(v_subject, "schema_id"),
                            @bridge.value(256),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_text.val, [
                          @bridge.get(v_subject, "lifecycle_state"),
                          @bridge.value(256),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_subject, "evidence_refs"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.get(v_subject, "evidence_refs"),
                      "length",
                    ),
                    @bridge.value(100),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(v_subject, "evidence_refs"),
                    "every",
                    [v_ref.val],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.get(v_subject, "evidence_refs"),
                  ]),
                  "size",
                ),
                @bridge.get(@bridge.get(v_subject, "evidence_refs"), "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "This projected subject has missing or oversized source information.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("pack_id", @bridge.get(v_projection, "pack_id")),
      ("product_id", @bridge.get(v_projection, "product_id")),
      ("pack_version", @bridge.get(v_projection, "version")),
      ("captured_generated_at", @bridge.get(v_projection, "generated_at")),
      ("subject_ref", @bridge.get(v_subject, "subject_ref")),
      ("schema_id", @bridge.get(v_subject, "schema_id")),
      ("title", @bridge.get(v_subject, "title")),
      ("summary", @bridge.get(v_subject, "summary")),
      ("lifecycle_state", @bridge.get(v_subject, "lifecycle_state")),
      (
        "evidence_refs",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_subject, "evidence_refs"),
            ]),
          ]),
        ),
      ),
    ])
  })
  v_assert_current_sources.val = @bridge.value((
    v_sources : @bridge.V,
    v_state : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [v_sources]),
              ),
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_sources, "length")))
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
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Select between one and twelve projected subjects."),
        ]),
      )
    }
    let v_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_1777 in @bridge.entries(v_sources) {
      let v_source : @bridge.V = item_1777
      let v_projections : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_key : @bridge.V = @bridge.invoke(v_subject_key.val, [
        @bridge.get(v_source, "pack_id"),
        @bridge.get(v_source, "subject_ref"),
      ])
      if @bridge.truth(@bridge.call(v_keys, "has", [v_key])) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value("Duplicate selected subject."),
          ]),
        )
      }
      @bridge.call(v_keys, "add", [v_key]) |> ignore
      v_projections.val = @bridge.call(
        @bridge.get(v_state, "projections"),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "pack_id"),
                @bridge.get(v_source, "pack_id"),
              ),
            )
          }),
        ],
      )
      let v_active : @bridge.V = @bridge.call(
        @bridge.get(v_state, "capabilities"),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "pack_id"),
                @bridge.get(v_source, "pack_id"),
              ),
            )
          }),
        ],
      )
      let v_lifecycle : @bridge.V = @bridge.call(
        @bridge.get(v_state, "lifecycles"),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "pack_id"),
                @bridge.get(v_source, "pack_id"),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(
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
                    @bridge.get(v_active, "length"),
                    @bridge.value(1),
                  ),
                )
              },
            ),
            () => {
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_lifecycle, "length"),
                    @bridge.value(1),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_lifecycle, @bridge.text(@bridge.value(0))),
                        "stage",
                      ),
                      @bridge.value("projecting"),
                    ),
                  )
                },
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value(
              "A selected source pack is unavailable or degraded. Reopen Pack layers and select current sources.",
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
                @bridge.get(v_source, "subject_ref"),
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
              "A selected source disappeared or is ambiguous. Select it again.",
            ),
          ]),
        )
      }
      let v_current : @bridge.V = @bridge.invoke(v_capture_subject.val, [
        @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
        @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
      ])
      @bridge.put(
        v_current,
        "captured_generated_at",
        @bridge.get(v_source, "captured_generated_at"),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_current]),
              @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value(
              "Selected source content changed. Reopen Pack layers, reselect it and review your proposal.",
            ),
          ]),
        )
      }
    }
    @bridge.missing
  })
  v_source_context.val = @bridge.value((
    v_sources : @bridge.V,
    v_connections : @bridge.V,
    v_uncertainty : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_text.val, [v_uncertainty, @bridge.value(2000)]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Describe contrary evidence, uncertainty, or an observable reason to reject the idea.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [v_connections]),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_connections, "length"),
                  @bridge.get(v_sources, "length"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_connections, "every", [
                  @bridge.value((v_value : @bridge.V) => {
                    @bridge.invoke(v_text.val, [v_value, @bridge.value(2000)])
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Explain how every selected subject contributes to the idea.",
          ),
        ]),
      )
    }
    let v_context : @bridge.V = @bridge.object([
      ("contract_id", @bridge.value("moontown.source-linked-candidate.v1")),
      (
        "authorship",
        @bridge.value(
          "Operator-authored proposal; selected packs have not endorsed it.",
        ),
      ),
      ("accepted_knowledge", @bridge.value(false)),
      ("genuine_emergence_verified", @bridge.value(false)),
      ("uncertainty", v_uncertainty),
      (
        "sources",
        @bridge.call(v_sources, "map", [
          @bridge.value((v_source : @bridge.V, v_index : @bridge.V) => {
            let object_3806 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3806,
              @bridge.invoke(@bridge.global("structuredClone"), [v_source]),
            ])
            |> ignore
            @bridge.put(
              object_3806,
              "connection",
              @bridge.get(v_connections, @bridge.text(v_index)),
            )
            |> ignore
            object_3806
          }),
        ]),
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(
                @bridge.construct(@bridge.global("TextEncoder"), []),
                "encode",
                [@bridge.call(@bridge.global("JSON"), "stringify", [v_context])],
              ),
              "length",
            ),
            @bridge.value(131072),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Source context exceeds 128 KiB. Select fewer or smaller subjects.",
          ),
        ]),
      )
    }
    return v_context
  })
  v_attach_source_context.val = @bridge.value((
    v_candidate : @bridge.V,
    v_sources : @bridge.V,
    v_connections : @bridge.V,
    v_uncertainty : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.call(@bridge.global("Object"), "hasOwn", [
          @bridge.get(v_candidate, "domain_payload"),
          @bridge.value("moontown_source_context"),
        ]),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The domain payload already contains the reserved moontown_source_context field.",
          ),
        ]),
      )
    }
    let v_context : @bridge.V = @bridge.invoke(v_source_context.val, [
      v_sources, v_connections, v_uncertainty,
    ])
    let v_refs : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_sources, "flatMap", [
                    @bridge.value((v_source : @bridge.V) => {
                      @bridge.get(v_source, "evidence_refs")
                    }),
                  ]),
                ]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_candidate, "evidence_refs"),
                ]),
              ]),
            ),
          ]),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_refs, "length"),
              @bridge.value(200),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.call(v_refs, "every", [v_ref.val])),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Candidate evidence references must be unique safe workspace-relative paths, at most 200.",
          ),
        ]),
      )
    }
    return {
      let object_4635 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_4635, v_candidate,
      ])
      |> ignore
      @bridge.put(
        object_4635,
        "claim_ceiling",
        @bridge.value("research-evidence"),
      )
      |> ignore
      @bridge.put(object_4635, "evidence_refs", v_refs) |> ignore
      @bridge.put(
        object_4635,
        "domain_payload",
        {
          let object_4728 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4728,
            @bridge.get(v_candidate, "domain_payload"),
          ])
          |> ignore
          @bridge.put(object_4728, "moontown_source_context", v_context)
          |> ignore
          object_4728
        },
      )
      |> ignore
      object_4635
    }
  })
  v_serialize_candidate.val = @bridge.value((v_candidate : @bridge.V) => {
    let v_body : @bridge.V = @bridge.call(@bridge.global("JSON"), "stringify", [
      v_candidate,
    ])
    if @bridge.truth(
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
            v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val,
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Candidate exceeds the native 128 KiB request limit including source context and JSON overhead. Reduce the payload or select fewer sources.",
          ),
        ]),
      )
    }
    return v_body
  })
  v_text.val = @bridge.value((v_value : @bridge.V, v_maximum : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("string"),
          ),
        ),
        () => @bridge.call(v_value, "trim", []),
      ),
      () => {
        @bridge.value(
          @bridge.compare(@bridge.get(v_value, "length"), v_maximum, "<="),
        )
      },
    )
  })
  v_ref.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.invoke(v_text.val, [v_value, @bridge.value(1024)]),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_value, "startsWith", [@bridge.value("/")]),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\\\\\x00-\\x20\\x7f]"),
                  @bridge.value(""),
                ]),
                "test",
                [v_value],
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.call(
          @bridge.call(v_value, "split", [@bridge.value("/")]),
          "every",
          [
            @bridge.value((v_part : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(v_part, () => {
                  @bridge.value(!@bridge.equal(v_part, @bridge.value(".")))
                }),
                () => @bridge.value(!@bridge.equal(v_part, @bridge.value(".."))),
              )
            }),
          ],
        )
      },
    )
  })
  v_subject_key.val = @bridge.value((
    v_pack_id : @bridge.V,
    v_subject_ref : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([v_pack_id, v_subject_ref]),
    ])
  })
  v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val = @bridge.value(
    @bridge.number(@bridge.value(128)) * @bridge.number(@bridge.value(1024)),
  )
  @bridge.object([
    ("subjectKey", v_subject_key.val),
    ("captureSubject", v_capture_subject.val),
    ("assertCurrentSources", v_assert_current_sources.val),
    ("sourceContext", v_source_context.val),
    ("attachSourceContext", v_attach_source_context.val),
    ("CANDIDATE_BODY_LIMIT", v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val),
    ("serializeCandidate", v_serialize_candidate.val),
  ])
}
