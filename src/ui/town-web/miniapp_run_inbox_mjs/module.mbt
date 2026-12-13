///|
/// scripts/miniapp-run-inbox.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_hash : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__m_a_x__b_y_t_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visible : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pick : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_building_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_thread_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_integer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_qualification : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_index_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_age_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_inbox : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_run : Ref[@bridge.V] = Ref(@bridge.missing)
  v_index_state.val = @bridge.value((v_state : @bridge.V, v_keys : @bridge.V) => {
    let v_result : @bridge.V = @bridge.object([])
    for item_1502 in @bridge.entries(v_keys) {
      let v_key : @bridge.V = item_1502
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_state, @bridge.text(v_key)),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_state, @bridge.text(v_key)),
                    "length",
                  ),
                  @bridge.value(20000),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.object([
            ("status", @bridge.value(413)),
            ("reason", @bridge.value("inbox-state-scan-limit")),
          ]),
        )
      }
      let v_records : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for
        item_1685 in @bridge.entries(@bridge.get(v_state, @bridge.text(v_key))) {
        let v_row : @bridge.V = item_1685
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_row)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(@bridge.get(v_row, "id"))),
                      @bridge.value("string"),
                    ),
                  )
                }),
                () => @bridge.value(!@bridge.truth(@bridge.get(v_row, "id"))),
              ),
              () => @bridge.call(v_records, "has", [@bridge.get(v_row, "id")]),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.object([
              ("status", @bridge.value(409)),
              ("reason", @bridge.value("ambiguous-state-records")),
            ]),
          )
        }
        @bridge.call(v_records, "set", [@bridge.get(v_row, "id"), v_row])
        |> ignore
      }
      @bridge.put(v_result, @bridge.text(v_key), v_records) |> ignore
    }
    return v_result
  })
  v_selected_source.val = @bridge.value((
    v_run : @bridge.V,
    v_building : @bridge.V,
    v_threads : @bridge.V,
  ) => {
    let v_thread : @bridge.V = @bridge.call(v_threads, "get", [
      @bridge.get(v_run, "threadId"),
    ])
    if @bridge.truth(
        @bridge.and_then(v_thread, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_thread, "buildingId"),
              @bridge.get(v_building, "id"),
            ),
          )
        }),
      ) {
      return @bridge.throw_error(
        @bridge.object([
          ("status", @bridge.value(409)),
          ("reason", @bridge.value("inconsistent-conversation-links")),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_run, "status"))),
              @bridge.value("string"),
            ),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_run, "status"))),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.object([
          ("status", @bridge.value(409)),
          ("reason", @bridge.value("invalid-run-status")),
        ]),
      )
    }
    return @bridge.object([
      (
        "building",
        @bridge.invoke(v_pick.val, [v_building, v_building_fields.val]),
      ),
      ("run", @bridge.invoke(v_pick.val, [v_run, v_run_fields.val])),
      (
        "thread",
        if @bridge.truth(v_thread) {
          @bridge.invoke(v_pick.val, [v_thread, v_thread_fields.val])
        } else {
          @bridge.null_value
        },
      ),
    ])
  })
  v_age_of.val = @bridge.value((v_run : @bridge.V, v_as_of_ms : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_valid_time.val, [@bridge.get(v_run, "updatedAtMs")]),
          ),
        ),
      ) {
      return @bridge.object([
        ("ageMs", @bridge.null_value),
        ("timestampState", @bridge.value("unknown")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_run, "updatedAtMs"), v_as_of_ms, ">"),
        ),
      ) {
      return @bridge.object([
        ("ageMs", @bridge.null_value),
        ("timestampState", @bridge.value("after-as-of")),
      ])
    }
    return @bridge.object([
      (
        "ageMs",
        @bridge.value(
          @bridge.number(v_as_of_ms) -
          @bridge.number(@bridge.get(v_run, "updatedAtMs")),
        ),
      ),
      ("timestampState", @bridge.value("known")),
    ])
  })
  v_response.val = @bridge.value((v_body : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Buffer"), "byteLength", [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_body]),
            ]),
            v__m_a_x__b_y_t_e_s.val,
            ">",
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(413),
        @bridge.value("inbox-output-byte-limit"),
      ])
    }
    return @bridge.object([
      ("status", @bridge.value(200)),
      ("body", v_body),
      (
        "headers",
        @bridge.object([("cache-control", @bridge.value("no-store"))]),
      ),
    ])
  })
  // Read-only triage over retained runs. The snapshot embeds the same first page.
  v_run_inbox.val = @bridge.value((
    v_state : @bridge.V,
    v_user_id : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_params : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.construct(@bridge.global("URLSearchParams"), [])
    })
    let v_now_ms : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    let v_status : @bridge.V = @bridge.alternative(
      @bridge.call(v_params, "get", [@bridge.value("status")]),
      () => @bridge.value("attention"),
    )
    let v_owner : @bridge.V = @bridge.alternative(
      @bridge.call(v_params, "get", [@bridge.value("owner")]),
      () => @bridge.value("all"),
    )
    let v_building_id : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("buildingId"),
    ])
    let v_as_of_ms : @bridge.V = @bridge.invoke(v_integer.val, [
      v_params,
      @bridge.value("asOfMs"),
      v_now_ms,
    ])
    let v_min_age_ms : @bridge.V = @bridge.invoke(v_integer.val, [
      v_params,
      @bridge.value("minAgeMs"),
      @bridge.null_value,
    ])
    let v_offset : @bridge.V = @bridge.invoke(v_integer.val, [
      v_params,
      @bridge.value("offset"),
      @bridge.value(0),
    ])
    let v_limit : @bridge.V = @bridge.invoke(v_integer.val, [
      v_params,
      @bridge.value("limit"),
      @bridge.value(50),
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
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.list([
                              @bridge.value("attention"),
                              @bridge.value("waiting_review"),
                              @bridge.value("failed"),
                              @bridge.value("pending"),
                              @bridge.value("running"),
                              @bridge.value("done"),
                              @bridge.value("cancelled"),
                              @bridge.value("all"),
                            ]),
                            "includes",
                            [v_status],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.list([
                                @bridge.value("all"),
                                @bridge.value("mine"),
                              ]),
                              "includes",
                              [v_owner],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_valid_time.val, [v_as_of_ms]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.equal(v_min_age_ms, @bridge.null_value),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.invoke(v_valid_time.val, [v_min_age_ms]),
                          ),
                        )
                      },
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.invoke(v_valid_time.val, [v_offset])),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_valid_time.val, [v_limit])),
                )
              },
            ),
            () => @bridge.value(@bridge.compare(v_limit, @bridge.value(1), "<")),
          ),
          () => @bridge.value(@bridge.compare(v_limit, @bridge.value(100), ">")),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("invalid-inbox-options"),
      ])
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_offset, @bridge.value(0), ">")),
          () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [
                    @bridge.value("expectedDigest"),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("asOfMs")]),
                  ),
                )
              },
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("page-source-digest-and-as-of-required"),
      ])
    }
    match
      @bridge.attempt(() => {
        let v_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_indexes : @bridge.V = @bridge.invoke(v_index_state.val, [
          v_state,
          @bridge.list([
            @bridge.value("buildings"),
            @bridge.value("threads"),
            @bridge.value("runs"),
          ]),
        ])
        v_buildings.val = @bridge.call(
          @bridge.get(v_state, "buildings"),
          "filter",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.invoke(v_visible.val, [v_item, v_user_id]),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(v_building_id, @bridge.null_value),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_item, "id"), v_building_id),
                      )
                    },
                  )
                },
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.equal(v_building_id, @bridge.null_value)),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_buildings.val, "length")),
                )
              },
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(404),
              @bridge.value("building-not-visible"),
            ]),
          )
        }
        let v_building_map : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(v_buildings.val, "map", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.list([@bridge.get(v_item, "id"), v_item])
              }),
            ]),
          ],
        )
        let v_sources : @bridge.V = @bridge.call(
          @bridge.call(@bridge.get(v_state, "runs"), "filter", [
            @bridge.value((v_run : @bridge.V) => {
              @bridge.and_then(
                @bridge.call(v_building_map, "has", [
                  @bridge.get(v_run, "buildingId"),
                ]),
                () => {
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_owner, @bridge.value("all"))),
                    () => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_run, "userId"), v_user_id),
                      )
                    },
                  )
                },
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_run : @bridge.V) => {
              @bridge.invoke(v_selected_source.val, [
                v_run,
                @bridge.call(v_building_map, "get", [
                  @bridge.get(v_run, "buildingId"),
                ]),
                @bridge.get(v_indexes, "threads"),
              ])
            }),
          ],
        )
        @bridge.call(v_sources, "sort", [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.invoke(v_compare_text.val, [
              @bridge.get(@bridge.get(v_a, "run"), "id"),
              @bridge.get(@bridge.get(v_b, "run"), "id"),
            ])
          }),
        ])
        |> ignore
        let v_filters : @bridge.V = @bridge.object([
          ("status", v_status),
          ("owner", v_owner),
          ("buildingId", v_building_id),
          ("asOfMs", v_as_of_ms),
          ("minAgeMs", v_min_age_ms),
        ])
        let v_source : @bridge.V = @bridge.object([
          ("userId", v_user_id),
          ("filters", v_filters),
          ("sources", v_sources),
        ])
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Buffer"), "byteLength", [
                  @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
                ]),
                v__m_a_x__b_y_t_e_s.val,
                ">",
              ),
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(413),
              @bridge.value("inbox-source-byte-limit"),
            ]),
          )
        }
        let v_source_digest : @bridge.V = @bridge.invoke(v_hash.val, [v_source])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(v_params, "has", [@bridge.value("expectedDigest")]),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.call(v_params, "get", [
                      @bridge.value("expectedDigest"),
                    ]),
                    v_source_digest,
                  ),
                )
              },
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(409),
              @bridge.value("inbox-source-changed"),
            ]),
          )
        }
        let v_candidates : @bridge.V = @bridge.call(v_sources, "map", [
          @bridge.value((v_source : @bridge.V) => {
            let object_5086 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5086, v_source,
            ])
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5086,
              @bridge.invoke(v_age_of.val, [
                @bridge.get(v_source, "run"),
                v_as_of_ms,
              ]),
            ])
            |> ignore
            object_5086
          }),
        ])
        let v_matches : @bridge.V = @bridge.call(v_candidates, "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_status, @bridge.value("all"))),
                () => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_status, @bridge.value("attention")),
                      ),
                    ) {
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("waiting_review"),
                        @bridge.value("failed"),
                      ]),
                      "includes",
                      [@bridge.get(@bridge.get(v_item, "run"), "status")],
                    )
                  } else {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_item, "run"), "status"),
                        v_status,
                      ),
                    )
                  }
                },
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_min_age_ms, @bridge.null_value)),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_item, "ageMs"),
                          @bridge.null_value,
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_item, "ageMs"),
                            v_min_age_ms,
                            ">=",
                          ),
                        )
                      },
                    )
                  },
                )
              },
            )
          }),
        ])
        @bridge.call(v_matches, "sort", [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_a, "ageMs"),
                        @bridge.null_value,
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_b, "ageMs"),
                        @bridge.null_value,
                      ),
                    ),
                  ),
                ),
                () => {
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_a, "ageMs"),
                            @bridge.null_value,
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_b, "ageMs"),
                              @bridge.null_value,
                            ),
                          )
                        },
                      ),
                    ) {
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "ageMs")) -
                      @bridge.number(@bridge.get(v_a, "ageMs")),
                    )
                  } else {
                    @bridge.value(0)
                  }
                },
              ),
              () => {
                @bridge.invoke(v_compare_text.val, [
                  @bridge.get(@bridge.get(v_a, "run"), "id"),
                  @bridge.get(@bridge.get(v_b, "run"), "id"),
                ])
              },
            )
          }),
        ])
        |> ignore
        let v_counts : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_groups : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        for item_5630 in @bridge.entries(v_candidates) {
          let v_item : @bridge.V = item_5630
          @bridge.call(v_counts, "set", [
            @bridge.get(@bridge.get(v_item, "run"), "status"),
            @bridge.add(
              @bridge.alternative(
                @bridge.call(v_counts, "get", [
                  @bridge.get(@bridge.get(v_item, "run"), "status"),
                ]),
                () => @bridge.value(0),
              ),
              @bridge.value(1),
            ),
          ])
          |> ignore
        }
        for item_5734 in @bridge.entries(v_matches) {
          let v_item : @bridge.V = item_5734
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_groups, "has", [
                    @bridge.get(@bridge.get(v_item, "building"), "id"),
                  ]),
                ),
              ),
            ) {
            @bridge.call(v_groups, "set", [
              @bridge.get(@bridge.get(v_item, "building"), "id"),
              @bridge.object([
                (
                  "buildingId",
                  @bridge.get(@bridge.get(v_item, "building"), "id"),
                ),
                (
                  "buildingTitle",
                  @bridge.get(@bridge.get(v_item, "building"), "title"),
                ),
                ("count", @bridge.value(0)),
                ("oldestAgeMs", @bridge.null_value),
                ("unknownTimestampCount", @bridge.value(0)),
                ("afterAsOfCount", @bridge.value(0)),
              ]),
            ])
            |> ignore
          }
          let v_group : @bridge.V = @bridge.call(v_groups, "get", [
            @bridge.get(@bridge.get(v_item, "building"), "id"),
          ])
          ({
            let prior = @bridge.get(v_group, "count")
            @bridge.put(
              v_group,
              "count",
              @bridge.add(@bridge.get(v_group, "count"), @bridge.value(1)),
            )
            |> ignore
            prior
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_item, "ageMs"), @bridge.null_value),
              ),
            ) {
            @bridge.put(
              v_group,
              "oldestAgeMs",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.or_else(@bridge.get(v_group, "oldestAgeMs"), () => {
                  @bridge.value(0)
                }),
                @bridge.get(v_item, "ageMs"),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "timestampState"),
                  @bridge.value("unknown"),
                ),
              ),
            ) {
            ({
              let prior = @bridge.get(v_group, "unknownTimestampCount")
              @bridge.put(
                v_group,
                "unknownTimestampCount",
                @bridge.add(
                  @bridge.get(v_group, "unknownTimestampCount"),
                  @bridge.value(1),
                ),
              )
              |> ignore
              prior
            })
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "timestampState"),
                  @bridge.value("after-as-of"),
                ),
              ),
            ) {
            ({
              let prior = @bridge.get(v_group, "afterAsOfCount")
              @bridge.put(
                v_group,
                "afterAsOfCount",
                @bridge.add(
                  @bridge.get(v_group, "afterAsOfCount"),
                  @bridge.value(1),
                ),
              )
              |> ignore
              prior
            })
            |> ignore
          }
        }
        let v_results : @bridge.V = @bridge.call(
          @bridge.call(v_matches, "slice", [
            v_offset,
            @bridge.add(v_offset, v_limit),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_6367 : @bridge.V = arg_0
              let v_building : @bridge.V = @bridge.get(group_6367, "building")
              let v_run : @bridge.V = @bridge.get(group_6367, "run")
              let v_thread : @bridge.V = @bridge.get(group_6367, "thread")
              let v_age_ms : @bridge.V = @bridge.get(group_6367, "ageMs")
              let v_timestamp_state : @bridge.V = @bridge.get(
                group_6367, "timestampState",
              )
              let v_run_digest : @bridge.V = @bridge.invoke(v_hash.val, [
                @bridge.object([
                  ("building", v_building),
                  ("run", v_run),
                  ("thread", v_thread),
                ]),
              ])
              return @bridge.object([
                ("run", v_run),
                ("building", v_building),
                ("thread", v_thread),
                ("ageMs", v_age_ms),
                ("timestampState", v_timestamp_state),
                ("runDigest", v_run_digest),
                (
                  "inspectPath",
                  @bridge.value(
                    "/miniapp/runs/inspect?" +
                    @bridge.text(
                      @bridge.construct(@bridge.global("URLSearchParams"), [
                        @bridge.object([
                          ("runId", @bridge.get(v_run, "id")),
                          ("expectedRunDigest", v_run_digest),
                        ]),
                      ]),
                    ) +
                    "",
                  ),
                ),
              ])
            }),
          ],
        )
        let v_next_offset : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.add(v_offset, @bridge.get(v_results, "length")),
                @bridge.get(v_matches, "length"),
                "<",
              ),
            ),
          ) {
          @bridge.add(v_offset, @bridge.get(v_results, "length"))
        } else {
          @bridge.null_value
        }
        let v_next : @bridge.V = @bridge.construct(
          @bridge.global("URLSearchParams"),
          [
            @bridge.object([
              ("status", v_status),
              ("owner", v_owner),
              ("asOfMs", @bridge.invoke(@bridge.global("String"), [v_as_of_ms])),
              ("limit", @bridge.invoke(@bridge.global("String"), [v_limit])),
              ("expectedDigest", v_source_digest),
            ]),
          ],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_building_id, @bridge.null_value)),
          ) {
          @bridge.call(v_next, "set", [
            @bridge.value("buildingId"),
            v_building_id,
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_min_age_ms, @bridge.null_value)),
          ) {
          @bridge.call(v_next, "set", [
            @bridge.value("minAgeMs"),
            @bridge.invoke(@bridge.global("String"), [v_min_age_ms]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_next_offset, @bridge.null_value)),
          ) {
          @bridge.call(v_next, "set", [
            @bridge.value("offset"),
            @bridge.invoke(@bridge.global("String"), [v_next_offset]),
          ])
          |> ignore
        }
        return Some(
          @bridge.invoke(v_response.val, [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("kind", @bridge.value("run-inbox")),
              ("schema", @bridge.value("moontown.miniapp-run-inbox.v1")),
              ("filters", v_filters),
              ("sourceDigest", v_source_digest),
              ("offset", v_offset),
              ("limit", v_limit),
              ("totalMatches", @bridge.get(v_matches, "length")),
              ("consideredRuns", @bridge.get(v_candidates, "length")),
              (
                "statusCounts",
                @bridge.call(
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_counts]),
                      ]),
                    ),
                    "sort",
                    [
                      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                        @bridge.invoke(v_compare_text.val, [
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                          @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                        ])
                      }),
                    ],
                  ),
                  "map",
                  [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_7486 : @bridge.V = arg_0
                      let v_status : @bridge.V = @bridge.get(group_7486, "0")
                      let v_count : @bridge.V = @bridge.get(group_7486, "1")
                      @bridge.object([("status", v_status), ("count", v_count)])
                    }),
                  ],
                ),
              ),
              (
                "groups",
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_groups, "values", []),
                    ]),
                  ]),
                ),
              ),
              ("results", v_results),
              (
                "nextPath",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_next_offset, @bridge.null_value),
                    ),
                  ) {
                  @bridge.null_value
                } else {
                  @bridge.value(
                    "/miniapp/runs/inbox?" + @bridge.text(v_next) + "",
                  )
                },
              ),
              ("qualification", v_qualification.val),
            ]),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        return @bridge.invoke(v_failure.val, [
          @bridge.alternative(@bridge.get(v_error, "status"), () => {
            @bridge.value(409)
          }),
          @bridge.alternative(@bridge.get(v_error, "reason"), () => {
            @bridge.value("invalid-inbox-source")
          }),
        ])
      }
    }
    @bridge.missing
  })
  // not attributed to that run, because the fixture has no message-to-run key.
  v_inspect_run.val = @bridge.value((
    v_state : @bridge.V,
    v_user_id : @bridge.V,
    v_params : @bridge.V,
  ) => {
    let v_run_id : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("runId"),
    ])
    let v_expected : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("expectedRunDigest"),
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_run_id)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[a-f0-9]{64}$"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.alternative(v_expected, () => @bridge.value(""))],
              ),
            ),
          )
        }),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("run-id-and-inspected-digest-required"),
      ])
    }
    match
      @bridge.attempt(() => {
        let v_messages : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_audit_events : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_indexes : @bridge.V = @bridge.invoke(v_index_state.val, [
          v_state,
          @bridge.list([
            @bridge.value("buildings"),
            @bridge.value("threads"),
            @bridge.value("runs"),
            @bridge.value("messages"),
            @bridge.value("auditEvents"),
          ]),
        ])
        let v_run : @bridge.V = @bridge.call(
          @bridge.get(v_indexes, "runs"),
          "get",
          [v_run_id],
        )
        let v_building : @bridge.V = @bridge.and_then(v_run, () => {
          @bridge.call(@bridge.get(v_indexes, "buildings"), "get", [
            @bridge.get(v_run, "buildingId"),
          ])
        })
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_building)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_visible.val, [v_building, v_user_id]),
                ),
              )
            }),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(404),
              @bridge.value("run-not-visible"),
            ]),
          )
        }
        let v_source : @bridge.V = @bridge.invoke(v_selected_source.val, [
          v_run,
          v_building,
          @bridge.get(v_indexes, "threads"),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.invoke(v_hash.val, [v_source]), v_expected),
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(409),
              @bridge.value("run-source-changed"),
            ]),
          )
        }
        v_messages.val = if @bridge.truth(@bridge.get(v_source, "thread")) {
          @bridge.call(
            @bridge.call(@bridge.get(v_state, "messages"), "filter", [
              @bridge.value((v_message : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_message, "threadId"),
                    @bridge.get(@bridge.get(v_source, "thread"), "id"),
                  ),
                )
              }),
            ]),
            "map",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.invoke(v_pick.val, [
                  v_item,
                  @bridge.list([
                    @bridge.value("id"),
                    @bridge.value("threadId"),
                    @bridge.value("actorId"),
                    @bridge.value("actorLabel"),
                    @bridge.value("body"),
                    @bridge.value("createdAtMs"),
                    @bridge.value("version"),
                  ]),
                ])
              }),
            ],
          )
        } else {
          @bridge.list([])
        }
        v_audit_events.val = @bridge.call(
          @bridge.call(@bridge.get(v_state, "auditEvents"), "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "objectKind"),
                    @bridge.value("run"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "objectId"), v_run_id),
                  )
                },
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.invoke(v_pick.val, [
                v_item,
                @bridge.list([
                  @bridge.value("id"),
                  @bridge.value("actorUserId"),
                  @bridge.value("objectKind"),
                  @bridge.value("objectId"),
                  @bridge.value("action"),
                  @bridge.value("summary"),
                  @bridge.value("createdAtMs"),
                ]),
              ])
            }),
          ],
        )
        let v_detail : @bridge.V = {
          let object_9083 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_9083, v_source,
          ])
          |> ignore
          @bridge.put(object_9083, "messages", v_messages.val) |> ignore
          @bridge.put(object_9083, "auditEvents", v_audit_events.val) |> ignore
          object_9083
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Buffer"), "byteLength", [
                  @bridge.call(@bridge.global("JSON"), "stringify", [v_detail]),
                ]),
                v__m_a_x__b_y_t_e_s.val,
                ">",
              ),
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(413),
              @bridge.value("inbox-source-byte-limit"),
            ]),
          )
        }
        return Some(
          @bridge.invoke(v_response.val, [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("kind", @bridge.value("run-inspection")),
              ("schema", @bridge.value("moontown.miniapp-run-inspection.v1")),
              ("runDigest", v_expected),
              ("sourceDigest", @bridge.invoke(v_hash.val, [v_detail])),
              ("source", v_detail),
              (
                "gaps",
                if @bridge.truth(@bridge.get(v_source, "thread")) {
                  @bridge.list([])
                } else {
                  @bridge.list([@bridge.value("thread-not-retained")])
                },
              ),
              (
                "contextMeaning",
                @bridge.value(
                  "All retained messages in the linked thread, in saved order; not a run-specific transcript. Audit events refer exactly to this run. Context is captured at inspection time.",
                ),
              ),
              ("qualification", v_qualification.val),
            ]),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        return @bridge.invoke(v_failure.val, [
          @bridge.alternative(@bridge.get(v_error, "status"), () => {
            @bridge.value(409)
          }),
          @bridge.alternative(@bridge.get(v_error, "reason"), () => {
            @bridge.value("invalid-inbox-source")
          }),
        ])
      }
    }
    @bridge.missing
  })
  v_hash.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [@bridge.call(@bridge.global("JSON"), "stringify", [v_value])],
      ),
      "digest",
      [@bridge.value("hex")],
    )
  })
  v__m_a_x__b_y_t_e_s.val = @bridge.value(
    @bridge.number(
      @bridge.value(
        @bridge.number(@bridge.value(4)) * @bridge.number(@bridge.value(1024)),
      ),
    ) *
    @bridge.number(@bridge.value(1024)),
  )
  v_failure.val = @bridge.value((v_status : @bridge.V, v_reason : @bridge.V) => {
    @bridge.object([
      ("status", v_status),
      (
        "body",
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("kind", @bridge.value("run-inbox")),
          ("reason", v_reason),
        ]),
      ),
    ])
  })
  v_visible.val = @bridge.value((v_building : @bridge.V, v_user : @bridge.V) => {
    @bridge.and_then(
      @bridge.value(
        !@bridge.equal(
          @bridge.get(v_building, "visibility"),
          @bridge.value("archived"),
        ),
      ),
      () => {
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "visibility"),
              @bridge.value("published"),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.list([
                v_user,
                @bridge.value("org-a"),
                @bridge.value("system"),
              ]),
              "includes",
              [@bridge.get(v_building, "ownerId")],
            )
          },
        )
      },
    )
  })
  v_compare_text.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, "<"))) {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    } else if @bridge.truth(@bridge.value(@bridge.compare(v_a, v_b, ">"))) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
  })
  v_pick.val = @bridge.value((v_record : @bridge.V, v_fields : @bridge.V) => {
    @bridge.call(@bridge.global("Object"), "fromEntries", [
      @bridge.call(
        @bridge.call(v_fields, "filter", [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.call(@bridge.global("Object"), "hasOwn", [v_record, v_key])
          }),
        ]),
        "map",
        [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.list([v_key, @bridge.get(v_record, @bridge.text(v_key))])
          }),
        ],
      ),
    ])
  })
  v_run_fields.val = @bridge.list([
    @bridge.value("id"),
    @bridge.value("userId"),
    @bridge.value("buildingId"),
    @bridge.value("bookId"),
    @bridge.value("agentId"),
    @bridge.value("threadId"),
    @bridge.value("status"),
    @bridge.value("summary"),
    @bridge.value("createdAtMs"),
    @bridge.value("updatedAtMs"),
    @bridge.value("version"),
  ])
  v_building_fields.val = @bridge.list([
    @bridge.value("id"),
    @bridge.value("title"),
    @bridge.value("visibility"),
    @bridge.value("version"),
  ])
  v_thread_fields.val = @bridge.list([
    @bridge.value("id"),
    @bridge.value("buildingId"),
    @bridge.value("title"),
    @bridge.value("version"),
  ])
  v_integer.val = @bridge.value((
    v_params : @bridge.V,
    v_name : @bridge.V,
    v_fallback : @bridge.V,
  ) => {
    let v_raw : @bridge.V = @bridge.call(v_params, "get", [v_name])
    return if @bridge.truth(
        @bridge.value(@bridge.equal(v_raw, @bridge.null_value)),
      ) {
      v_fallback
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^(0|[1-9][0-9]*)$"),
              @bridge.value(""),
            ]),
            "test",
            [v_raw],
          ),
          () => {
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.invoke(@bridge.global("Number"), [v_raw]),
            ])
          },
        ),
      ) {
      @bridge.invoke(@bridge.global("Number"), [v_raw])
    } else {
      @bridge.global("NaN")
    }
  })
  v_valid_time.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.call(@bridge.global("Number"), "isSafeInteger", [v_value]),
      () => @bridge.value(@bridge.compare(v_value, @bridge.value(0), ">=")),
    )
  })
  v_qualification.val = @bridge.value(
    "Retained local development-service records only. Age is time since the recorded update, not time in status, a live heartbeat or execution proof. Viewing never accepts knowledge, retries or cancels work. Render source strings as plain text.",
  )
  @bridge.object([
    ("runInbox", v_run_inbox.val),
    ("inspectRun", v_inspect_run.val),
  ])
}
