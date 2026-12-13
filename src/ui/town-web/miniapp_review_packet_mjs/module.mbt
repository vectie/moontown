///|
/// scripts/miniapp-review-packet.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__s_c_h_e_m_a : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__m_a_x__r_e_c_o_r_d_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__m_a_x__s_o_u_r_c_e__b_y_t_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__m_a_x__o_u_t_p_u_t__b_y_t_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hash : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_editable : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_packet_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_collect_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_literal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_record_section : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_markdown : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_building_review_packet : Ref[@bridge.V] = Ref(@bridge.missing)
  v_review_packet_action.val = @bridge.value((
    v_building : @bridge.V,
    v_user_id : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_editable.val, [v_building, v_user_id]),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("buildingId", @bridge.get(v_building, "id")),
      (
        "previewPath",
        @bridge.value(
          "/miniapp/buildings/review-packet?buildingId=" +
          @bridge.text(
            @bridge.invoke(@bridge.global("encodeURIComponent"), [
              @bridge.get(v_building, "id"),
            ]),
          ) +
          "",
        ),
      ),
      (
        "formats",
        @bridge.list([@bridge.value("json"), @bridge.value("markdown")]),
      ),
    ])
  })
  // Only documented fixture fields enter the portable source projection.
  v_collect_source.val = @bridge.value((
    v_state : @bridge.V,
    v_building : @bridge.V,
  ) => {
    let v_serialized : Ref[@bridge.V] = Ref(@bridge.missing)
    for
      item_1712 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "keys", [v_fields.val]),
      ) {
      let v_key : @bridge.V = item_1712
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
            ("reason", @bridge.value("state-scan-limit")),
          ]),
        )
      }
      let v_index : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for
        item_1902 in @bridge.entries(@bridge.get(v_state, @bridge.text(v_key))) {
        let v_item : @bridge.V = item_1902
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_item)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(@bridge.get(v_item, "id"))),
                      @bridge.value("string"),
                    ),
                  )
                }),
                () => @bridge.value(!@bridge.truth(@bridge.get(v_item, "id"))),
              ),
              () => @bridge.call(v_index, "has", [@bridge.get(v_item, "id")]),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.object([
              ("status", @bridge.value(409)),
              ("reason", @bridge.value("ambiguous-state-records")),
            ]),
          )
        }
        @bridge.call(v_index, "set", [@bridge.get(v_item, "id"), v_item])
        |> ignore
      }
    }
    let v_belongs : @bridge.V = @bridge.value((v_key : @bridge.V) => {
      @bridge.call(@bridge.get(v_state, @bridge.text(v_key)), "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "buildingId"),
              @bridge.get(v_building, "id"),
            ),
          )
        }),
      ])
    })
    let v_threads : @bridge.V = @bridge.invoke(v_belongs, [
      @bridge.value("threads"),
    ])
    let v_thread_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(v_threads, "map", [
        @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
      ]),
    ])
    let v_runs : @bridge.V = @bridge.invoke(v_belongs, [@bridge.value("runs")])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(v_runs, "some", [
            @bridge.value((v_run : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_thread_ids, "has", [
                    @bridge.get(v_run, "threadId"),
                  ]),
                ),
              )
            }),
          ]),
          () => {
            @bridge.call(@bridge.get(v_state, "runs"), "some", [
              @bridge.value((v_run : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_run, "buildingId"),
                      @bridge.get(v_building, "id"),
                    ),
                  ),
                  () => {
                    @bridge.call(v_thread_ids, "has", [
                      @bridge.get(v_run, "threadId"),
                    ])
                  },
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.object([
          ("status", @bridge.value(409)),
          ("reason", @bridge.value("inconsistent-conversation-links")),
        ]),
      )
    }
    let v_agents : @bridge.V = @bridge.invoke(v_belongs, [
      @bridge.value("agents"),
    ])
    let v_object_ids : @bridge.V = @bridge.object([
      (
        "building",
        @bridge.construct(@bridge.global("Set"), [
          @bridge.list([@bridge.get(v_building, "id")]),
        ]),
      ),
      (
        "agent",
        @bridge.construct(@bridge.global("Set"), [
          @bridge.call(v_agents, "map", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
          ]),
        ]),
      ),
      ("thread", v_thread_ids),
      (
        "run",
        @bridge.construct(@bridge.global("Set"), [
          @bridge.call(v_runs, "map", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
          ]),
        ]),
      ),
    ])
    let v_selected : @bridge.V = @bridge.object([
      ("buildings", @bridge.list([v_building])),
      ("placements", @bridge.invoke(v_belongs, [@bridge.value("placements")])),
      ("agents", v_agents),
      ("threads", v_threads),
      (
        "messages",
        @bridge.call(@bridge.get(v_state, "messages"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.call(v_thread_ids, "has", [@bridge.get(v_item, "threadId")])
          }),
        ]),
      ),
      ("runs", v_runs),
      (
        "auditEvents",
        @bridge.call(@bridge.get(v_state, "auditEvents"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.call(@bridge.global("Object"), "hasOwn", [
                v_object_ids,
                @bridge.get(v_item, "objectKind"),
              ]),
              () => {
                @bridge.call(
                  @bridge.get(
                    v_object_ids,
                    @bridge.text(@bridge.get(v_item, "objectKind")),
                  ),
                  "has",
                  [@bridge.get(v_item, "objectId")],
                )
              },
            )
          }),
        ]),
      ),
    ])
    let mut v_count : @bridge.V = @bridge.value(0)
    let mut v_bytes : @bridge.V = @bridge.value(0)
    let v_source : @bridge.V = @bridge.object([
      ("schema", v__s_c_h_e_m_a.val),
      ("origin", @bridge.value("moontown-miniapp-local-development-service")),
    ])
    for
      item_3403 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_selected]),
      ) {
      let group_3414 : @bridge.V = item_3403
      let v_key : @bridge.V = @bridge.get(group_3414, "0")
      let v_records : @bridge.V = @bridge.get(group_3414, "1")
      ({
        v_count = @bridge.add(v_count, @bridge.get(v_records, "length"))
        v_count
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(v_count, v__m_a_x__r_e_c_o_r_d_s.val, ">"),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.object([
            ("status", @bridge.value(413)),
            ("reason", @bridge.value("packet-record-limit")),
          ]),
        )
      }
      let v_projected : @bridge.V = @bridge.call(v_records, "map", [
        @bridge.value((v_record : @bridge.V) => {
          let v_value : @bridge.V = @bridge.call(
            @bridge.global("Object"),
            "fromEntries",
            [
              @bridge.call(
                @bridge.call(
                  @bridge.get(v_fields.val, @bridge.text(v_key)),
                  "filter",
                  [
                    @bridge.value((v_field : @bridge.V) => {
                      @bridge.call(@bridge.global("Object"), "hasOwn", [
                        v_record, v_field,
                      ])
                    }),
                  ],
                ),
                "map",
                [
                  @bridge.value((v_field : @bridge.V) => {
                    @bridge.list([
                      v_field,
                      @bridge.get(v_record, @bridge.text(v_field)),
                    ])
                  }),
                ],
              ),
            ],
          )
          let v_serialized : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "stringify",
            [v_value],
          )
          ({
            v_bytes = @bridge.add(
              v_bytes,
              @bridge.call(@bridge.global("Buffer"), "byteLength", [
                v_serialized,
              ]),
            )
            v_bytes
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_bytes,
                  v__m_a_x__s_o_u_r_c_e__b_y_t_e_s.val,
                  ">",
                ),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.object([
                ("status", @bridge.value(413)),
                ("reason", @bridge.value("packet-source-byte-limit")),
              ]),
            )
          }
          return @bridge.call(@bridge.global("JSON"), "parse", [v_serialized])
        }),
      ])
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_key, @bridge.value("buildings"))),
        ) {
        @bridge.put(
          v_source,
          "building",
          @bridge.get(v_projected, @bridge.text(@bridge.value(0))),
        )
        |> ignore
      } else {
        @bridge.put(v_source, @bridge.text(v_key), v_projected) |> ignore
      }
    }
    v_serialized.val = @bridge.call(@bridge.global("JSON"), "stringify", [
      v_source,
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Buffer"), "byteLength", [
              v_serialized.val,
            ]),
            v__m_a_x__s_o_u_r_c_e__b_y_t_e_s.val,
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.object([
          ("status", @bridge.value(413)),
          ("reason", @bridge.value("packet-source-byte-limit")),
        ]),
      )
    }
    return @bridge.object([
      ("source", v_source),
      ("sourceDigest", @bridge.invoke(v_hash.val, [v_serialized.val])),
    ])
  })
  // HTML, links, headings or fences. Preserve embedded newlines in a readable form.
  v_literal.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.invoke(@bridge.global("String"), [
              @bridge.or_else(v_value, () => @bridge.value("")),
            ]),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\r\\n?"),
                @bridge.value("g"),
              ]),
              @bridge.value("\n"),
            ],
          ),
          "split",
          [@bridge.value("\n")],
        ),
        "map",
        [
          @bridge.value((v_line : @bridge.V) => {
            @bridge.value("    " + @bridge.text(v_line) + "")
          }),
        ],
      ),
      "join",
      [@bridge.value("\n")],
    )
  })
  v_record_section.val = @bridge.value((
    v_label : @bridge.V,
    v_records : @bridge.V,
  ) => {
    return @bridge.add(
      @bridge.add(
        @bridge.value(
          "## " +
          @bridge.text(v_label) +
          " (" +
          @bridge.text(@bridge.get(v_records, "length")) +
          ")\n\n",
        ),
        if @bridge.truth(@bridge.get(v_records, "length")) {
          @bridge.call(
            @bridge.call(v_records, "map", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.invoke(v_literal.val, [
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_record,
                        @bridge.null_value,
                        @bridge.value(2),
                      ]),
                    ]),
                  ) +
                  "\n",
                )
              }),
            ]),
            "join",
            [@bridge.value("\n")],
          )
        } else {
          @bridge.value("No retained records.\n")
        },
      ),
      @bridge.value("\n"),
    )
  })
  v_markdown.val = @bridge.value((
    v_source : @bridge.V,
    v_source_digest : @bridge.V,
  ) => {
    let mut v_text : @bridge.V = @bridge.value(
      "# MoonTown building review packet\n\n",
    )
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.value(
          "Local development-service evidence only. Not accepted Book knowledge, proof of successful execution, a backup, or a live status view.\n\n",
        ),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.value(
          "Source projection SHA-256: " + @bridge.text(v_source_digest) + "\n\n",
        ),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.add(
          @bridge.add(
            @bridge.value("## Building\n\n"),
            @bridge.invoke(v_literal.val, [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_source, "building"),
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ]),
          ),
          @bridge.value("\n\n"),
        ),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.add(
          @bridge.invoke(v_record_section.val, [
            @bridge.value("Placements"),
            @bridge.get(v_source, "placements"),
          ]),
          @bridge.invoke(v_record_section.val, [
            @bridge.value("Agents"),
            @bridge.get(v_source, "agents"),
          ]),
        ),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.value(
          "## Conversations (" +
          @bridge.text(@bridge.get(@bridge.get(v_source, "threads"), "length")) +
          ")\n\n",
        ),
      )
      v_text
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_source, "threads"), "length"),
          ),
        ),
      ) {
      ({
        v_text = @bridge.add(
          v_text,
          @bridge.value("No retained conversations.\n\n"),
        )
        v_text
      })
      |> ignore
    }
    for item_5553 in @bridge.entries(@bridge.get(v_source, "threads")) {
      let v_thread : @bridge.V = item_5553
      let v_messages : Ref[@bridge.V] = Ref(@bridge.missing)
      ({
        v_text = @bridge.add(
          v_text,
          @bridge.add(
            @bridge.add(
              @bridge.value("### Thread\n\n"),
              @bridge.invoke(v_literal.val, [
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  v_thread,
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
              ]),
            ),
            @bridge.value("\n\n"),
          ),
        )
        v_text
      })
      |> ignore
      v_messages.val = @bridge.call(
        @bridge.get(v_source, "messages"),
        "filter",
        [
          @bridge.value((v_message : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_message, "threadId"),
                @bridge.get(v_thread, "id"),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_messages.val, "length"))),
        ) {
        ({
          v_text = @bridge.add(
            v_text,
            @bridge.value("No retained messages.\n\n"),
          )
          v_text
        })
        |> ignore
      }
      for item_5831 in @bridge.entries(v_messages.val) {
        let v_message : @bridge.V = item_5831
        let group_5877 : @bridge.V = v_message
        let v_body : @bridge.V = @bridge.get(group_5877, "body")
        let v_metadata : @bridge.V = @bridge.omit(group_5877, ["body"])
        ({
          v_text = @bridge.add(
            v_text,
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("Message record:\n\n"),
                    @bridge.invoke(v_literal.val, [
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_metadata,
                      ]),
                    ]),
                  ),
                  @bridge.value("\n\n"),
                ),
                @bridge.invoke(v_literal.val, [v_body]),
              ),
              @bridge.value("\n\n"),
            ),
          )
          v_text
        })
        |> ignore
      }
    }
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.invoke(v_record_section.val, [
          @bridge.value("Runs (recorded statuses)"),
          @bridge.get(v_source, "runs"),
        ]),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.invoke(v_record_section.val, [
          @bridge.value("Scoped audit events"),
          @bridge.get(v_source, "auditEvents"),
        ]),
      )
      v_text
    })
    |> ignore
    ({
      v_text = @bridge.add(
        v_text,
        @bridge.value(
          "## Reading this packet\n\nThe source digest binds JSON.stringify(source) in the companion JSON representation, not the state-file bytes. Record arrays retain saved order. Message counts are recorded values; listed messages are the retained records. No synthesis, verification, acceptance, dispatch, publication, restore or upload occurred. Review source text for private data before sharing.\n",
        ),
      )
      v_text
    })
    |> ignore
    return v_text
  })
  v_building_review_packet.val = @bridge.value((
    v_state : @bridge.V,
    v_user_id : @bridge.V,
    v_params : @bridge.V,
  ) => {
    let v_building_id : @bridge.V = @bridge.call(v_params, "get", [
      @bridge.value("buildingId"),
    ])
    let v_format : @bridge.V = @bridge.alternative(
      @bridge.call(v_params, "get", [@bridge.value("format")]),
      () => @bridge.value("preview"),
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_building_id)), () => {
          @bridge.value(!@bridge.truth(@bridge.call(v_building_id, "trim", [])))
        }),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("building-id-required"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("preview"),
                @bridge.value("json"),
                @bridge.value("markdown"),
              ]),
              "includes",
              [v_format],
            ),
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("unsupported-packet-format"),
      ])
    }
    let v_building : @bridge.V = @bridge.call(
      @bridge.get(v_state, "buildings"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_building_id))
        }),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_building)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_editable.val, [v_building, v_user_id]),
            ),
          )
        }),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(404),
        @bridge.value("building-not-editable"),
      ])
    }
    match
      @bridge.attempt(() => {
        let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_7127 : @bridge.V = @bridge.invoke(v_collect_source.val, [
          v_state, v_building,
        ])
        let v_source : @bridge.V = @bridge.get(group_7127, "source")
        let v_source_digest : @bridge.V = @bridge.get(
          group_7127, "sourceDigest",
        )
        let v_counts : @bridge.V = @bridge.call(
          @bridge.global("Object"),
          "fromEntries",
          [
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Object"), "keys", [v_fields.val]),
                "filter",
                [
                  @bridge.value((v_key : @bridge.V) => {
                    @bridge.value(
                      !@bridge.equal(v_key, @bridge.value("buildings")),
                    )
                  }),
                ],
              ),
              "map",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.list([
                    v_key,
                    @bridge.get(
                      @bridge.get(v_source, @bridge.text(v_key)),
                      "length",
                    ),
                  ])
                }),
              ],
            ),
          ],
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_format, @bridge.value("preview"))),
          ) {
          let v_preview_path : Ref[@bridge.V] = Ref(@bridge.missing)
          v_preview_path.val = @bridge.get(
            @bridge.invoke(v_review_packet_action.val, [v_building, v_user_id]),
            "previewPath",
          )
          return Some(
            @bridge.object([
              ("status", @bridge.value(200)),
              (
                "body",
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("kind", @bridge.value("building-review-packet")),
                  ("schema", v__s_c_h_e_m_a.val),
                  ("building", @bridge.get(v_source, "building")),
                  ("counts", v_counts),
                  ("sourceDigest", v_source_digest),
                  (
                    "qualification",
                    @bridge.value(
                      "Local development-service records; no accepted knowledge or execution proof.",
                    ),
                  ),
                  (
                    "downloads",
                    @bridge.call(@bridge.global("Object"), "fromEntries", [
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("json"),
                          @bridge.value("markdown"),
                        ]),
                        "map",
                        [
                          @bridge.value((v_name : @bridge.V) => {
                            @bridge.list([
                              v_name,
                              @bridge.value(
                                "" +
                                @bridge.text(v_preview_path.val) +
                                "&format=" +
                                @bridge.text(v_name) +
                                "&expectedDigest=" +
                                @bridge.text(v_source_digest) +
                                "",
                              ),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ),
                ]),
              ),
            ]),
          )
        }
        let v_expected_digest : @bridge.V = @bridge.call(v_params, "get", [
          @bridge.value("expectedDigest"),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-f0-9]{64}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [
                    @bridge.alternative(v_expected_digest, () => {
                      @bridge.value("")
                    }),
                  ],
                ),
              ),
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(400),
              @bridge.value("inspected-source-digest-required"),
            ]),
          )
        }
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_expected_digest, v_source_digest)),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(409),
              @bridge.value("packet-source-changed"),
            ]),
          )
        }
        let v_content : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_format, @bridge.value("json"))),
          ) {
          @bridge.add(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("schema", v__s_c_h_e_m_a.val),
                ("sourceDigest", v_source_digest),
                ("source", v_source),
              ]),
              @bridge.null_value,
              @bridge.value(2),
            ]),
            @bridge.value("\n"),
          )
        } else {
          @bridge.invoke(v_markdown.val, [v_source, v_source_digest])
        }
        v_length.val = @bridge.call(@bridge.global("Buffer"), "byteLength", [
          v_content,
        ])
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_length.val,
                v__m_a_x__o_u_t_p_u_t__b_y_t_e_s.val,
                ">",
              ),
            ),
          ) {
          return Some(
            @bridge.invoke(v_failure.val, [
              @bridge.value(413),
              @bridge.value("packet-output-byte-limit"),
            ]),
          )
        }
        return Some(
          @bridge.object([
            ("status", @bridge.value(200)),
            ("body", v_content),
            (
              "headers",
              @bridge.object([
                (
                  "content-type",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_format, @bridge.value("json")),
                      ),
                    ) {
                    @bridge.value("application/json; charset=utf-8")
                  } else {
                    @bridge.value("text/markdown; charset=utf-8")
                  },
                ),
                (
                  "content-disposition",
                  @bridge.value(
                    "attachment; filename=\"moontown-building-" +
                    @bridge.text(
                      @bridge.call(v_source_digest, "slice", [
                        @bridge.value(0),
                        @bridge.value(12),
                      ]),
                    ) +
                    "." +
                    @bridge.text(
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_format, @bridge.value("json")),
                          ),
                        ) {
                        @bridge.value("json")
                      } else {
                        @bridge.value("md")
                      },
                    ) +
                    "\"",
                  ),
                ),
                (
                  "content-length",
                  @bridge.invoke(@bridge.global("String"), [v_length.val]),
                ),
                ("cache-control", @bridge.value("no-store")),
                ("x-content-type-options", @bridge.value("nosniff")),
                ("x-source-digest", v_source_digest),
                ("x-content-sha256", @bridge.invoke(v_hash.val, [v_content])),
              ]),
            ),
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
            @bridge.value("invalid-packet-source")
          }),
        ])
      }
    }
    @bridge.missing
  })
  v__s_c_h_e_m_a.val = @bridge.value("moontown.miniapp-building-review.v1")
  v__m_a_x__r_e_c_o_r_d_s.val = @bridge.value(5000)
  v__m_a_x__s_o_u_r_c_e__b_y_t_e_s.val = @bridge.value(
    @bridge.number(
      @bridge.value(
        @bridge.number(@bridge.value(2)) * @bridge.number(@bridge.value(1024)),
      ),
    ) *
    @bridge.number(@bridge.value(1024)),
  )
  v__m_a_x__o_u_t_p_u_t__b_y_t_e_s.val = @bridge.value(
    @bridge.number(
      @bridge.value(
        @bridge.number(@bridge.value(4)) * @bridge.number(@bridge.value(1024)),
      ),
    ) *
    @bridge.number(@bridge.value(1024)),
  )
  v_fields.val = @bridge.object([
    (
      "buildings",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("title"),
        @bridge.value("visibility"),
        @bridge.value("ownerId"),
        @bridge.value("primaryBookId"),
        @bridge.value("kind"),
        @bridge.value("summary"),
        @bridge.value("tags"),
        @bridge.value("capabilities"),
        @bridge.value("version"),
        @bridge.value("updatedAtMs"),
      ]),
    ),
    (
      "placements",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("buildingId"),
        @bridge.value("layerId"),
        @bridge.value("x"),
        @bridge.value("y"),
        @bridge.value("regionId"),
        @bridge.value("pinned"),
        @bridge.value("version"),
      ]),
    ),
    (
      "agents",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("displayName"),
        @bridge.value("ownerId"),
        @bridge.value("buildingId"),
        @bridge.value("capabilities"),
        @bridge.value("version"),
      ]),
    ),
    (
      "threads",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("buildingId"),
        @bridge.value("title"),
        @bridge.value("messageCount"),
        @bridge.value("unreadCount"),
        @bridge.value("version"),
      ]),
    ),
    (
      "messages",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("threadId"),
        @bridge.value("actorId"),
        @bridge.value("actorLabel"),
        @bridge.value("body"),
        @bridge.value("createdAtMs"),
        @bridge.value("version"),
      ]),
    ),
    (
      "runs",
      @bridge.list([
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
      ]),
    ),
    (
      "auditEvents",
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("actorUserId"),
        @bridge.value("objectKind"),
        @bridge.value("objectId"),
        @bridge.value("action"),
        @bridge.value("summary"),
        @bridge.value("createdAtMs"),
      ]),
    ),
  ])
  v_hash.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [v_text, @bridge.value("utf8")],
      ),
      "digest",
      [@bridge.value("hex")],
    )
  })
  v_editable.val = @bridge.value((v_building : @bridge.V, v_user_id : @bridge.V) => {
    @bridge.alternative(
      @bridge.value(
        @bridge.equal(@bridge.get(v_building, "ownerId"), v_user_id),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_building, "ownerId"),
            @bridge.value("org-a"),
          ),
        )
      },
    )
  })
  v_failure.val = @bridge.value((v_status : @bridge.V, v_reason : @bridge.V) => {
    @bridge.object([
      ("status", v_status),
      (
        "body",
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("kind", @bridge.value("building-review-packet")),
          ("reason", v_reason),
        ]),
      ),
    ])
  })
  @bridge.object([
    ("reviewPacketAction", v_review_packet_action.val),
    ("buildingReviewPacket", v_building_review_packet.val),
  ])
}
