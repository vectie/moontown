///|
/// src/ui/rabbita-town/pack_observation_changes.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__b_a_s_e_l_i_n_e__l_i_m_i_t_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bounded : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pack_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validated : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_check_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_pack : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_observation_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_serialize_observation_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_observation_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_observation_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_observation_changes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_observation_changes : Ref[@bridge.V] = Ref(@bridge.missing)
  v_bounded.val = @bridge.value((v_value : @bridge.V) => {
    let v_body : @bridge.V = @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        v_value,
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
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
            @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "The complete baseline exceeds 1 MiB. Select fewer packs; no partial baseline was saved.",
          ),
        ]),
      )
    }
    return v_body
  })
  v_pack_copy.val = @bridge.value((v_value : @bridge.V) => {
    let v_subjects : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_text.val, [
                          @bridge.get(v_value, "pack_id"),
                          @bridge.value(256),
                        ]),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_text.val, [
                          @bridge.get(v_value, "product_id"),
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
                        @bridge.get(v_value, "version"),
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
                      @bridge.get(v_value, "generated_at"),
                      @bridge.value(100),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_value, "subjects"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_value, "subjects"), "length"),
                @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Pack metadata or observations are missing or oversized.",
          ),
        ]),
      )
    }
    let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    v_subjects.val = @bridge.call(
      @bridge.call(@bridge.get(v_value, "subjects"), "map", [
        @bridge.value((v_subject : @bridge.V) => {
          let v_source : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "captureSubject"),
            [v_value, v_subject],
          )
          if @bridge.truth(
              @bridge.call(v_seen, "has", [@bridge.get(v_source, "subject_ref")]),
            ) {
            return @bridge.throw_error(
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("Pack observation identities are ambiguous."),
              ]),
            )
          }
          @bridge.call(v_seen, "add", [@bridge.get(v_source, "subject_ref")])
          |> ignore
          return v_source
        }),
      ]),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.invoke(v_order.val, [
            @bridge.get(v_a, "subject_ref"),
            @bridge.get(v_b, "subject_ref"),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("pack_id", @bridge.get(v_value, "pack_id")),
      ("product_id", @bridge.get(v_value, "product_id")),
      ("version", @bridge.get(v_value, "version")),
      ("generated_at", @bridge.get(v_value, "generated_at")),
      ("subjects", v_subjects.val),
    ])
  })
  v_validated.val = @bridge.value((v_value : @bridge.V) => {
    let v_packs : Ref[@bridge.V] = Ref(@bridge.missing)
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
                          @bridge.get(v_value, "label"),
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
                        @bridge.get(v_value, "saved_at"),
                        @bridge.value(100),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_value, "packs"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_value, "packs"), "length"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_value, "packs"), "length"),
                @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "packs"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Choose a supported observation baseline with one to 128 packs and a label.",
          ),
        ]),
      )
    }
    let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    v_packs.val = @bridge.call(
      @bridge.call(@bridge.get(v_value, "packs"), "map", [
        @bridge.value((v_pack : @bridge.V) => {
          let v_copy : @bridge.V = @bridge.invoke(v_pack_copy.val, [v_pack])
          if @bridge.truth(
              @bridge.call(v_seen, "has", [@bridge.get(v_copy, "pack_id")]),
            ) {
            return @bridge.throw_error(
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("The baseline repeats a pack identity."),
              ]),
            )
          }
          @bridge.call(v_seen, "add", [@bridge.get(v_copy, "pack_id")])
          |> ignore
          return v_copy
        }),
      ]),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.invoke(v_order.val, [
            @bridge.get(v_a, "pack_id"),
            @bridge.get(v_b, "pack_id"),
          ])
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(v_packs.val, "reduce", [
              @bridge.value((v_n : @bridge.V, v_pack : @bridge.V) => {
                @bridge.add(
                  v_n,
                  @bridge.get(@bridge.get(v_pack, "subjects"), "length"),
                )
              }),
              @bridge.value(0),
            ]),
            @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "A baseline is limited to 1,000 observations; no subset was used.",
          ),
        ]),
      )
    }
    let v_result : @bridge.V = @bridge.object([
      ("contract_id", v_contract.val),
      ("accepted_knowledge", @bridge.value(false)),
      ("label", @bridge.get(v_value, "label")),
      ("saved_at", @bridge.get(v_value, "saved_at")),
      ("packs", v_packs.val),
    ])
    @bridge.invoke(v_bounded.val, [v_result]) |> ignore
    return v_result
  })
  v_check_state.val = @bridge.value((v_state : @bridge.V) => {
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
                              v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val,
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
            "Comparison needs a bounded Pack Bridge snapshot of at most 128 packs.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.get(v_state, "projections"), "reduce", [
              @bridge.value((v_n : @bridge.V, v_pack : @bridge.V) => {
                @bridge.add(
                  v_n,
                  if @bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_pack, "subjects"),
                      ]),
                    ) {
                    @bridge.get(@bridge.get(v_pack, "subjects"), "length")
                  } else {
                    @bridge.value(0)
                  },
                )
              }),
              @bridge.value(0),
            ]),
            @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Comparison is limited to 1,000 current observations; no partial scan was used.",
          ),
        ]),
      )
    }
    @bridge.missing
  })
  v_current_pack.val = @bridge.value((v_state : @bridge.V, v_id : @bridge.V) => {
    let v_projections : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_capabilities : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lifecycles : Ref[@bridge.V] = Ref(@bridge.missing)
    v_projections.val = @bridge.call(
      @bridge.get(v_state, "projections"),
      "filter",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_id))
        }),
      ],
    )
    v_capabilities.val = @bridge.call(
      @bridge.get(v_state, "capabilities"),
      "filter",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_id))
        }),
      ],
    )
    v_lifecycles.val = @bridge.call(
      @bridge.get(v_state, "lifecycles"),
      "filter",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "pack_id"), v_id))
        }),
      ],
    )
    if @bridge.truth(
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
                  @bridge.get(v_lifecycles.val, @bridge.text(@bridge.value(0))),
                  "stage",
                ),
                @bridge.value("projecting"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "No single active, projecting snapshot is available. Absence of observations is unknown.",
          ),
        ]),
      )
    }
    return @bridge.invoke(v_pack_copy.val, [
      @bridge.get(v_projections.val, @bridge.text(@bridge.value(0))),
    ])
  })
  v_capture_observation_baseline.val = @bridge.value((
    v_state : @bridge.V,
    v_selected_packs : @bridge.V,
    v_label : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_saved_at : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.call(
        @bridge.construct(@bridge.global("Date"), []),
        "toISOString",
        [],
      )
    })
    @bridge.invoke(v_check_state.val, [v_state]) |> ignore
    let v_ids : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_selected_packs]),
      ]),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_ids, "length"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [v_ids]),
                  "size",
                ),
                @bridge.get(v_ids, "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Select at least one distinct pack for the baseline."),
        ]),
      )
    }
    return @bridge.invoke(v_validated.val, [
      @bridge.object([
        ("contract_id", v_contract.val),
        ("accepted_knowledge", @bridge.value(false)),
        ("label", v_label),
        ("saved_at", v_saved_at),
        (
          "packs",
          @bridge.call(v_ids, "map", [
            @bridge.value((v_id : @bridge.V) => {
              match
                @bridge.attempt(() => {
                  return Some(
                    @bridge.invoke(v_current_pack.val, [v_state, v_id]),
                  )
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  return @bridge.throw_error(
                    @bridge.invoke(@bridge.global("Error"), [
                      @bridge.value(
                        "" +
                        @bridge.text(v_id) +
                        ": " +
                        @bridge.text(@bridge.get(v_error, "message")) +
                        " Narrow the selected layers or repair the pack before saving.",
                      ),
                    ]),
                  )
                }
              }
              @bridge.missing
            }),
          ]),
        ),
      ]),
    ])
  })
  v_serialize_observation_baseline.val = @bridge.value((v_baseline : @bridge.V) => {
    return @bridge.invoke(v_bounded.val, [
      @bridge.invoke(v_validated.val, [v_baseline]),
    ])
  })
  v_parse_observation_baseline.val = @bridge.value((v_body : @bridge.V) => {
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
                @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Choose a baseline JSON file no larger than 1 MiB."),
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
            @bridge.value("The baseline file is not valid JSON."),
          ]),
        )
    }
    return @bridge.invoke(v_validated.val, [v_value])
  })
  v_compare_observation_baseline.val = @bridge.value((
    v_input : @bridge.V,
    v_state : @bridge.V,
  ) => {
    let v_baseline : @bridge.V = @bridge.invoke(v_validated.val, [v_input])
    @bridge.invoke(v_check_state.val, [v_state]) |> ignore
    let v_rows : @bridge.V = @bridge.list([])
    let v_gaps : @bridge.V = @bridge.list([])
    let mut v_current_bytes : @bridge.V = @bridge.value(0)
    for item_4894 in @bridge.entries(@bridge.get(v_baseline, "packs")) {
      let v_previous : @bridge.V = item_4894
      let mut v_current : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_current = @bridge.invoke(v_current_pack.val, [
              v_state,
              @bridge.get(v_previous, "pack_id"),
            ])
            v_current
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_current, "product_id"),
                  @bridge.get(v_previous, "product_id"),
                ),
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.invoke(@bridge.global("Error"), [
                  @bridge.value(
                    "The product identity changed. Save a separate baseline after inspecting the replacement.",
                  ),
                ]),
              ),
            )
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.call(v_gaps, "push", [
            @bridge.object([
              ("pack_id", @bridge.get(v_previous, "pack_id")),
              ("message", @bridge.get(v_error, "message")),
              ("previous", v_previous),
            ]),
          ])
          |> ignore
          continue
        }
      }
      ({
        v_current_bytes = @bridge.add(
          v_current_bytes,
          @bridge.get(
            @bridge.call(
              @bridge.construct(@bridge.global("TextEncoder"), []),
              "encode",
              [@bridge.call(@bridge.global("JSON"), "stringify", [v_current])],
            ),
            "length",
          ),
        )
        v_current_bytes
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              v_current_bytes,
              @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"),
              ">",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value(
              "Current comparison scope exceeds 1 MiB of normalized observations; no partial comparison was used.",
            ),
          ]),
        )
      }
      let v_old : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_previous, "subjects"), "map", [
          @bridge.value((v_source : @bridge.V) => {
            @bridge.list([@bridge.get(v_source, "subject_ref"), v_source])
          }),
        ]),
      ])
      let v_now : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_current, "subjects"), "map", [
          @bridge.value((v_source : @bridge.V) => {
            @bridge.list([@bridge.get(v_source, "subject_ref"), v_source])
          }),
        ]),
      ])
      for
        item_5710 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_old, "keys", []),
                        ]),
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_now, "keys", []),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
              ]),
            ),
            "sort",
            [v_order.val],
          ),
        ) {
        let v_ref : @bridge.V = item_5710
        let v_before : @bridge.V = @bridge.alternative(
          @bridge.call(v_old, "get", [v_ref]),
          () => @bridge.null_value,
        )
        let v_after : @bridge.V = @bridge.alternative(
          @bridge.call(v_now, "get", [v_ref]),
          () => @bridge.null_value,
        )
        let v_changed_fields : @bridge.V = if @bridge.truth(
            @bridge.and_then(v_before, () => v_after),
          ) {
          @bridge.call(v_fields.val, "filter", [
            @bridge.value((v_field : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_before, @bridge.text(v_field)),
                  ]),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_after, @bridge.text(v_field)),
                  ]),
                ),
              )
            }),
          ])
        } else {
          @bridge.list([])
        }
        let v_status : @bridge.V = if @bridge.truth(
            @bridge.value(!@bridge.truth(v_before)),
          ) {
          @bridge.value("newly-projected")
        } else if @bridge.truth(@bridge.value(!@bridge.truth(v_after))) {
          @bridge.value("no-longer-projected")
        } else if @bridge.truth(@bridge.get(v_changed_fields, "length")) {
          @bridge.value("changed")
        } else {
          @bridge.value("unchanged")
        }
        @bridge.call(v_rows, "push", [
          @bridge.object([
            (
              "key",
              @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                @bridge.get(v_previous, "pack_id"),
                v_ref,
              ]),
            ),
            ("status", v_status),
            ("changed_fields", v_changed_fields),
            ("before", v_before),
            ("after", v_after),
          ]),
        ])
        |> ignore
      }
    }
    return @bridge.object([
      ("contract_id", @bridge.value("moontown.pack-observation-comparison.v1")),
      ("accepted_knowledge", @bridge.value(false)),
      ("label", @bridge.get(v_baseline, "label")),
      ("saved_at", @bridge.get(v_baseline, "saved_at")),
      (
        "scope_pack_ids",
        @bridge.call(@bridge.get(v_baseline, "packs"), "map", [
          @bridge.value((v_p : @bridge.V) => @bridge.get(v_p, "pack_id")),
        ]),
      ),
      (
        "interpretation",
        @bridge.value(
          "Exact projected-field comparison within saved pack scope. Publisher timestamps alone are ignored. Not semantic importance, verified evidence bytes, removed knowledge or pack endorsement.",
        ),
      ),
      ("rows", v_rows),
      ("gaps", v_gaps),
    ])
  })
  v_prepare_observation_changes.val = @bridge.value((
    v_baseline : @bridge.V,
    v_state : @bridge.V,
    v_selected_keys : @bridge.V,
  ) => {
    let v_comparison : @bridge.V = @bridge.invoke(
      v_compare_observation_baseline.val,
      [v_baseline, v_state],
    )
    let v_keys : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_selected_keys]),
      ]),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_keys, "length"))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_keys, "length"),
                  @bridge.get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "selected"),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [v_keys]),
                  "size",
                ),
                @bridge.get(v_keys, "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value(
            "Select one to twelve distinct new or changed observations.",
          ),
        ]),
      )
    }
    let v_changes : @bridge.V = @bridge.call(v_keys, "map", [
      @bridge.value((v_key : @bridge.V) => {
        let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
        v_row.val = @bridge.call(@bridge.get(v_comparison, "rows"), "find", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_row, "key"), v_key))
          }),
        ])
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_row.val)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("changed"),
                      @bridge.value("newly-projected"),
                    ]),
                    "includes",
                    [@bridge.get(v_row.val, "status")],
                  ),
                ),
              )
            }),
          ) {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value(
                "A selected change is no longer available. Inspect the refreshed comparison and select it again.",
              ),
            ]),
          )
        }
        return @bridge.invoke(@bridge.global("structuredClone"), [v_row.val])
      }),
    ])
    let v_sources : @bridge.V = @bridge.call(v_changes, "map", [
      @bridge.value((v_row : @bridge.V) => {
        @bridge.invoke(@bridge.global("structuredClone"), [
          @bridge.get(v_row, "after"),
        ])
      }),
    ])
    @bridge.invoke(@bridge.get(bindings, "assertCurrentSources"), [
      v_sources, v_state,
    ])
    |> ignore
    let v_review : @bridge.V = @bridge.object([
      ("contract_id", @bridge.value("moontown.observation-change-review.v1")),
      ("accepted_knowledge", @bridge.value(false)),
      ("baseline_label", @bridge.get(v_comparison, "label")),
      ("baseline_saved_at", @bridge.get(v_comparison, "saved_at")),
      ("scope_pack_ids", @bridge.get(v_comparison, "scope_pack_ids")),
      ("interpretation", @bridge.get(v_comparison, "interpretation")),
      ("selected_changes", v_changes),
      (
        "omitted_change_count",
        @bridge.value(
          @bridge.number(
            @bridge.get(
              @bridge.call(@bridge.get(v_comparison, "rows"), "filter", [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_row, "status"),
                      @bridge.value("unchanged"),
                    ),
                  )
                }),
              ]),
              "length",
            ),
          ) -
          @bridge.number(@bridge.get(v_changes, "length")),
        ),
      ),
      (
        "gaps",
        @bridge.call(@bridge.get(v_comparison, "gaps"), "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_7879 : @bridge.V = arg_0
            let v_pack_id : @bridge.V = @bridge.get(group_7879, "pack_id")
            let v_message : @bridge.V = @bridge.get(group_7879, "message")
            @bridge.object([("pack_id", v_pack_id), ("message", v_message)])
          }),
        ]),
      ),
    ])
    return @bridge.object([("sources", v_sources), ("review", v_review)])
  })
  v_attach_observation_changes.val = @bridge.value((
    v_candidate : @bridge.V,
    v_review : @bridge.V,
    v_sources : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_review, "contract_id"),
                    @bridge.value("moontown.observation-change-review.v1"),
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
                      @bridge.get(v_review, "selected_changes"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(v_review, "selected_changes"),
                    "length",
                  ),
                  @bridge.get(v_sources, "length"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_review, "selected_changes"), "some", [
              @bridge.value((v_row : @bridge.V, v_i : @bridge.V) => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.list([
                              @bridge.value("changed"),
                              @bridge.value("newly-projected"),
                            ]),
                            "includes",
                            [@bridge.get(v_row, "status")],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_row, "after")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_row, "key"),
                          @bridge.invoke(v_key_of.val, [
                            @bridge.get(v_sources, @bridge.text(v_i)),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_row, "after"),
                        ]),
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_sources, @bridge.text(v_i)),
                        ]),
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
            "The change review does not match the selected candidate observations.",
          ),
        ]),
      )
    }
    @bridge.put(
      @bridge.get(
        @bridge.get(v_candidate, "domain_payload"),
        "moontown_source_context",
      ),
      "observation_changes",
      @bridge.invoke(@bridge.global("structuredClone"), [v_review]),
    )
    |> ignore
    return v_candidate
  })
  v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("packs", @bridge.value(128)),
        ("subjects", @bridge.value(1000)),
        (
          "bytes",
          @bridge.value(
            @bridge.number(@bridge.value(1024)) *
            @bridge.number(@bridge.value(1024)),
          ),
        ),
        ("selected", @bridge.value(12)),
      ]),
    ],
  )
  v_contract.val = @bridge.value("moontown.pack-observation-baseline.v1")
  v_fields.val = @bridge.list([
    @bridge.value("pack_version"),
    @bridge.value("schema_id"),
    @bridge.value("title"),
    @bridge.value("summary"),
    @bridge.value("lifecycle_state"),
    @bridge.value("evidence_refs"),
  ])
  v_text.val = @bridge.value((v_value : @bridge.V, v_max : @bridge.V) => {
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
          @bridge.compare(@bridge.get(v_value, "length"), v_max, "<="),
        )
      },
    )
  })
  v_order.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, "<"))) {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    } else if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, ">"))) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
  })
  v_key_of.val = @bridge.value((v_source : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
      @bridge.get(v_source, "pack_id"),
      @bridge.get(v_source, "subject_ref"),
    ])
  })
  @bridge.object([
    ("BASELINE_LIMITS", v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val),
    ("captureObservationBaseline", v_capture_observation_baseline.val),
    ("serializeObservationBaseline", v_serialize_observation_baseline.val),
    ("parseObservationBaseline", v_parse_observation_baseline.val),
    ("compareObservationBaseline", v_compare_observation_baseline.val),
    ("prepareObservationChanges", v_prepare_observation_changes.val),
    ("attachObservationChanges", v_attach_observation_changes.val),
  ])
}
