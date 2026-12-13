///|
/// src/ui/rabbita-town/pack_material_groups.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__m_a_t_e_r_i_a_l__l_i_m_i_t_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_material_group_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_discover_material_groups : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_material_group_signature : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group_digest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_material_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert_current_material_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_material_review : Ref[@bridge.V] = Ref(@bridge.missing)
  // packs or treat reuse of one reference as independent corroboration.
  v_discover_material_groups.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_visible_packs : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.null_value
    })
    let group_551 : @bridge.V = v_state
    let v_capabilities : @bridge.V = @bridge.get(group_551, "capabilities")
    let v_projections : @bridge.V = @bridge.get(group_551, "projections")
    let v_lifecycles : @bridge.V = @bridge.get(group_551, "lifecycles")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([v_capabilities, v_projections, v_lifecycles]),
                "every",
                [@bridge.get(@bridge.global("Array"), "isArray")],
              ),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.list([v_capabilities, v_projections, v_lifecycles]),
              "some",
              [
                @bridge.value((v_items : @bridge.V) => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_items, "length"),
                      @bridge.get(v__m_a_t_e_r_i_a_l__l_i_m_i_t_s.val, "packs"),
                      ">",
                    ),
                  )
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Shared-material discovery requires a bounded Pack Bridge snapshot (at most 128 packs).",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(v_projections, "reduce", [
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
            @bridge.get(v__m_a_t_e_r_i_a_l__l_i_m_i_t_s.val, "subjects"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Shared-material discovery is limited to 1,000 projected observations; no partial scan was used.",
          ),
        ]),
      )
    }
    let v_groups : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let mut v_skipped_packs : @bridge.V = @bridge.value(0)
    let mut v_skipped_subjects : @bridge.V = @bridge.value(0)
    let mut v_inspected_subjects : @bridge.V = @bridge.value(0)
    for item_1223 in @bridge.entries(v_projections) {
      let v_projection : @bridge.V = item_1223
      let v_pack_id : @bridge.V = @bridge.get(v_projection, "pack_id")
      if @bridge.truth(
          @bridge.and_then(v_visible_packs, () => {
            @bridge.value(
              !@bridge.truth(@bridge.call(v_visible_packs, "has", [v_pack_id])),
            )
          }),
        ) {
        continue
      }
      let v_active : @bridge.V = @bridge.call(v_capabilities, "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "pack_id"), v_pack_id),
          )
        }),
      ])
      let v_lifecycle : @bridge.V = @bridge.call(v_lifecycles, "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "pack_id"), v_pack_id),
          )
        }),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.call(v_projections, "filter", [
                          @bridge.value((v_item : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_item, "pack_id"),
                                v_pack_id,
                              ),
                            )
                          }),
                        ]),
                        "length",
                      ),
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
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_lifecycle, "length"),
                      @bridge.value(1),
                    ),
                  )
                },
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
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_projection, "subjects"),
                  ]),
                ),
              )
            },
          ),
        ) {
        ({
          let prior = v_skipped_packs
          ({
            v_skipped_packs = @bridge.add(v_skipped_packs, @bridge.value(1))
            v_skipped_packs
          })
          |> ignore
          prior
        })
        |> ignore
        continue
      }
      let v_identities : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for item_1792 in @bridge.entries(@bridge.get(v_projection, "subjects")) {
        let v_subject : @bridge.V = item_1792
        @bridge.call(v_identities, "set", [
          @bridge.get(v_subject, "subject_ref"),
          @bridge.add(
            @bridge.alternative(
              @bridge.call(v_identities, "get", [
                @bridge.get(v_subject, "subject_ref"),
              ]),
              () => @bridge.value(0),
            ),
            @bridge.value(1),
          ),
        ])
        |> ignore
      }
      for item_1925 in @bridge.entries(@bridge.get(v_projection, "subjects")) {
        let v_subject : @bridge.V = item_1925
        let mut v_source : @bridge.V = @bridge.missing
        match
          @bridge.attempt(() => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.call(v_identities, "get", [
                      @bridge.get(v_subject, "subject_ref"),
                    ]),
                    @bridge.value(1),
                  ),
                ),
              ) {
              return Some(
                @bridge.throw_error(
                  @bridge.invoke(@bridge.global("Error"), [
                    @bridge.value("Ambiguous observation"),
                  ]),
                ),
              )
            }
            ({
              v_source = @bridge.invoke(
                @bridge.get(bindings, "captureSubject"),
                [v_projection, v_subject],
              )
              v_source
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => {
            ({
              let prior = v_skipped_subjects
              ({
                v_skipped_subjects = @bridge.add(
                  v_skipped_subjects,
                  @bridge.value(1),
                )
                v_skipped_subjects
              })
              |> ignore
              prior
            })
            |> ignore
            continue
          }
        }
        ({
          let prior = v_inspected_subjects
          ({
            v_inspected_subjects = @bridge.add(
              v_inspected_subjects,
              @bridge.value(1),
            )
            v_inspected_subjects
          })
          |> ignore
          prior
        })
        |> ignore
        for item_2223 in @bridge.entries(@bridge.get(v_source, "evidence_refs")) {
          let v_evidence_ref : @bridge.V = item_2223
          let v_key : @bridge.V = @bridge.invoke(v_material_group_key.val, [
            v_pack_id, v_evidence_ref,
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_groups, "has", [v_key])),
              ),
            ) {
            @bridge.call(v_groups, "set", [
              v_key,
              @bridge.object([
                ("key", v_key),
                ("pack_id", v_pack_id),
                ("evidence_ref", v_evidence_ref),
                ("sources", @bridge.list([])),
              ]),
            ])
            |> ignore
          }
          @bridge.call(
            @bridge.get(@bridge.call(v_groups, "get", [v_key]), "sources"),
            "push",
            [v_source],
          )
          |> ignore
        }
      }
    }
    let v_recurring : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_groups, "values", []),
          ]),
        ]),
      ),
      "filter",
      [
        @bridge.value((v_group : @bridge.V) => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_group, "sources"), "length"),
              @bridge.value(2),
              ">=",
            ),
          )
        }),
      ],
    )
    for item_2592 in @bridge.entries(v_recurring) {
      let v_group : @bridge.V = item_2592
      @bridge.call(@bridge.get(v_group, "sources"), "sort", [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.invoke(v_compare.val, [
            @bridge.get(v_a, "subject_ref"),
            @bridge.get(v_b, "subject_ref"),
          ])
        }),
      ])
      |> ignore
    }
    @bridge.call(v_recurring, "sort", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.alternative(
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_b, "sources"), "length")) -
            @bridge.number(@bridge.get(@bridge.get(v_a, "sources"), "length")),
          ),
          () => {
            @bridge.invoke(v_compare.val, [
              @bridge.get(v_a, "key"),
              @bridge.get(v_b, "key"),
            ])
          },
        )
      }),
    ])
    |> ignore
    return @bridge.object([
      ("groups", v_recurring),
      ("skippedPacks", v_skipped_packs),
      ("skippedSubjects", v_skipped_subjects),
      ("inspectedSubjects", v_inspected_subjects),
    ])
  })
  // member (including excluded members), independent of projection array order.
  v_material_group_signature.val = @bridge.value((v_group : @bridge.V) => {
    return @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.object([
        ("pack_id", @bridge.get(v_group, "pack_id")),
        ("evidence_ref", @bridge.get(v_group, "evidence_ref")),
        (
          "sources",
          @bridge.call(
            @bridge.call(@bridge.get(v_group, "sources"), "map", [
              @bridge.value((v_source : @bridge.V) => {
                let group_3210 : @bridge.V = v_source
                let _v_captured_generated_at : @bridge.V = @bridge.get(
                  group_3210, "captured_generated_at",
                )
                let v_content : @bridge.V = @bridge.omit(group_3210, [
                  "captured_generated_at",
                ])
                return v_content
              }),
            ]),
            "sort",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.invoke(v_compare.val, [
                  @bridge.get(v_a, "subject_ref"),
                  @bridge.get(v_b, "subject_ref"),
                ])
              }),
            ],
          ),
        ),
      ]),
    ])
  })
  v_group_digest.val = @bridge.value((v_group : @bridge.V) => {
    @bridge.promise(() => {
      let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_bytes : @bridge.V = @bridge.checked_call(
        @bridge.checked_construct(@bridge.global("TextEncoder"), []),
        "encode",
        [@bridge.checked_invoke(v_material_group_signature.val, [v_group])],
      )
      v_digest.val = @bridge.resolve(
        @bridge.checked_call(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "crypto"),
            "subtle",
          ),
          "digest",
          [@bridge.value("SHA-256"), v_bytes],
        ),
      )
      return @bridge.checked_call(
        @bridge.checked_call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.checked_construct(@bridge.global("Uint8Array"), [
                  v_digest.val,
                ]),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_byte : @bridge.V) => {
              @bridge.call(
                @bridge.call(v_byte, "toString", [@bridge.value(16)]),
                "padStart",
                [@bridge.value(2), @bridge.value("0")],
              )
            }),
          ],
        ),
        "join",
        [@bridge.value("")],
      )
    })
  })
  v_review_material_group.val = @bridge.value((
    v_group : @bridge.V,
    v_included_keys : @bridge.V,
    v_hypothesis : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_sources : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_group)), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_group, "sources"),
                    ]),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_group, "sources"), "length"),
                    @bridge.value(2),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_group, "sources"), "length"),
                  @bridge.get(v__m_a_t_e_r_i_a_l__l_i_m_i_t_s.val, "group"),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value(
              "Review requires a shared-material group of two to 128 observations.",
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
                  !@bridge.truth(@bridge.checked_call(v_hypothesis, "trim", [])),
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
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value(
              "Describe a tentative pattern in at most 2,000 characters.",
            ),
          ]),
        )
      }
      v_sources.val = @bridge.checked_call(
        @bridge.get(v_group, "sources"),
        "filter",
        [
          @bridge.value((v_source : @bridge.V) => {
            @bridge.call(v_included_keys, "has", [
              @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                @bridge.get(v_source, "pack_id"),
                @bridge.get(v_source, "subject_ref"),
              ]),
            ])
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_sources.val, "length"),
                  @bridge.value(2),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_sources.val, "length"),
                    @bridge.value(12),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_sources.val, "length"),
                  @bridge.get(v_included_keys, "size"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value(
              "Include between two and twelve observations from this group.",
            ),
          ]),
        )
      }
      let v_observed : @bridge.V = @bridge.checked_call(
        @bridge.get(v_group, "sources"),
        "map",
        [
          @bridge.value((v_source : @bridge.V) => {
            @bridge.get(v_source, "subject_ref")
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.checked_construct(@bridge.global("Set"), [v_observed]),
                  "size",
                ),
                @bridge.get(v_observed, "length"),
              ),
            ),
            () => {
              @bridge.checked_call(@bridge.get(v_group, "sources"), "some", [
                @bridge.value((v_source : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_source, "pack_id"),
                        @bridge.get(v_group, "pack_id"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.get(v_source, "evidence_refs"),
                            "includes",
                            [@bridge.get(v_group, "evidence_ref")],
                          ),
                        ),
                      )
                    },
                  )
                }),
              ])
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value(
              "The group has ambiguous sources or an invalid shared-material link.",
            ),
          ]),
        )
      }
      let v_selected : @bridge.V = @bridge.checked_call(v_sources.val, "map", [
        @bridge.value((v_source : @bridge.V) => {
          @bridge.get(v_source, "subject_ref")
        }),
      ])
      let v_review : @bridge.V = @bridge.object([
        ("contract_id", @bridge.value("moontown.shared-material-review.v1")),
        ("method", @bridge.value("same-pack-exact-evidence-reference")),
        ("pack_id", @bridge.get(v_group, "pack_id")),
        ("evidence_ref", @bridge.get(v_group, "evidence_ref")),
        (
          "group_binding_sha256",
          @bridge.resolve(@bridge.checked_invoke(v_group_digest.val, [v_group])),
        ),
        (
          "captured_generated_at",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_group, "sources"),
              @bridge.text(@bridge.value(0)),
            ),
            "captured_generated_at",
          ),
        ),
        ("observed_subject_refs", v_observed),
        ("included_subject_refs", v_selected),
        (
          "excluded_subject_refs",
          @bridge.checked_call(v_observed, "filter", [
            @bridge.value((v_ref : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_selected, "includes", [v_ref])),
              )
            }),
          ]),
        ),
        ("operator_hypothesis", @bridge.checked_call(v_hypothesis, "trim", [])),
        ("independent_corroboration", @bridge.value(false)),
      ])
      return @bridge.object([
        (
          "sources",
          @bridge.checked_invoke(@bridge.global("structuredClone"), [
            v_sources.val,
          ]),
        ),
        ("review", v_review),
      ])
    })
  })
  v_assert_current_material_review.val = @bridge.value((
    v_review : @bridge.V,
    v_state : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_key : @bridge.V = @bridge.checked_invoke(v_material_group_key.val, [
        @bridge.get(v_review, "pack_id"),
        @bridge.get(v_review, "evidence_ref"),
      ])
      let v_current : @bridge.V = @bridge.checked_call(
        @bridge.get(
          @bridge.checked_invoke(v_discover_material_groups.val, [v_state]),
          "groups",
        ),
        "find",
        [
          @bridge.value((v_group : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_group, "key"), v_key))
          }),
        ],
      )
      if @bridge.truth(
          {
            let check_0 = @bridge.value(!@bridge.truth(v_current))
            if @bridge.truth(check_0) {
              check_0
            } else {
              @bridge.value(
                !@bridge.equal(
                  @bridge.resolve(
                    @bridge.checked_invoke(v_group_digest.val, [v_current]),
                  ),
                  @bridge.get(v_review, "group_binding_sha256"),
                ),
              )
            }
          },
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value(
              "The shared-material group changed, including its membership or excluded observations. Reopen Pack layers and review the current group before proposing.",
            ),
          ]),
        )
      }
      @bridge.missing
    })
  })
  v_attach_material_review.val = @bridge.value((
    v_candidate : @bridge.V,
    v_review : @bridge.V,
    v_sources : @bridge.V,
  ) => {
    let v_refs : @bridge.V = @bridge.call(v_sources, "map", [
      @bridge.value((v_source : @bridge.V) => {
        @bridge.get(v_source, "subject_ref")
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
                          @bridge.value("moontown.shared-material-review.v1"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_review, "method"),
                            @bridge.value("same-pack-exact-evidence-reference"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^[a-f0-9]{64}$"),
                              @bridge.value(""),
                            ]),
                            "test",
                            [@bridge.get(v_review, "group_binding_sha256")],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_review, "independent_corroboration"),
                        @bridge.value(false),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.global("JSON"), "stringify", [v_refs]),
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_review, "included_subject_refs"),
                      ]),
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
            @bridge.call(v_sources, "some", [
              @bridge.value((v_source : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_source, "pack_id"),
                      @bridge.get(v_review, "pack_id"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(v_source, "evidence_refs"),
                          "includes",
                          [@bridge.get(v_review, "evidence_ref")],
                        ),
                      ),
                    )
                  },
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The reviewed group does not match the selected proposal sources.",
          ),
        ]),
      )
    }
    @bridge.put(
      @bridge.get(
        @bridge.get(v_candidate, "domain_payload"),
        "moontown_source_context",
      ),
      "material_review",
      @bridge.invoke(@bridge.global("structuredClone"), [v_review]),
    )
    |> ignore
    return v_candidate
  })
  v__m_a_t_e_r_i_a_l__l_i_m_i_t_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("packs", @bridge.value(128)),
        ("subjects", @bridge.value(1000)),
        ("group", @bridge.value(128)),
        ("shown", @bridge.value(40)),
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
  v_material_group_key.val = @bridge.value((
    v_pack_id : @bridge.V,
    v_evidence_ref : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([v_pack_id, v_evidence_ref]),
    ])
  })
  @bridge.object([
    ("MATERIAL_LIMITS", v__m_a_t_e_r_i_a_l__l_i_m_i_t_s.val),
    ("materialGroupKey", v_material_group_key.val),
    ("discoverMaterialGroups", v_discover_material_groups.val),
    ("materialGroupSignature", v_material_group_signature.val),
    ("reviewMaterialGroup", v_review_material_group.val),
    ("assertCurrentMaterialReview", v_assert_current_material_review.val),
    ("attachMaterialReview", v_attach_material_review.val),
  ])
}
