///|
/// src/ui/rabbita-town/pack_bridge_panel.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__s_n_a_p_s_h_o_t__u_r_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__c_a_n_d_i_d_a_t_e__u_r_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pack_product_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_advanced : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hosted_town : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bridge_access_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slug : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bridge_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fetch_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lifecycle_for : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_projection_for : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pack_operation_href : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pack_filter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_subject_card : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_candidate_row : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_candidate_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_pack_bridge_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  // URLs are left alone by that transport wrapper, so they are never doubled.
  v_pack_product_path.val = @bridge.value((v_route : @bridge.V) => {
    let v_pathname : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_base : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(
          @bridge.get(@bridge.global("globalThis"), "__MOONTOWN_BASE_PATH"),
          () => @bridge.value(""),
        ),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\/$"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ],
    )
    let v_prefix : @bridge.V = @bridge.value("/pack-apps/moontown")
    v_pathname.val = @bridge.invoke(@bridge.global("String"), [
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "pathname",
        ),
        () => @bridge.value("/"),
      ),
    ])
    let v_mount : @bridge.V = @bridge.alternative(v_base, () => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_pathname.val, v_prefix)),
            () => {
              @bridge.call(v_pathname.val, "startsWith", [
                @bridge.value("" + @bridge.text(v_prefix) + "/"),
              ])
            },
          ),
        ) {
        v_prefix
      } else {
        @bridge.value("")
      }
    })
    return @bridge.value(
      "" +
      @bridge.text(v_mount) +
      "/" +
      @bridge.text(
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [v_route]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\/+"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ],
        ),
      ) +
      "",
    )
  })
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_node, "className", v_class_name) |> ignore
    }
    if @bridge.truth(v_text) {
      @bridge.put(v_node, "textContent", v_text) |> ignore
    }
    return v_node
  })
  v_advanced.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_label : @bridge.V = @bridge.get(all_args, "0")
      let v_children : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      let v_details : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value("town-advanced"),
      ])
      let v_summary : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("高级 · " + @bridge.text(v_label) + ""),
      ])
      @bridge.call(
        v_details,
        "append",
        @bridge.spread([
          @bridge.list([v_summary]),
          @bridge.call(@bridge.global("Array"), "from", [v_children]),
        ]),
      )
      |> ignore
      return v_details
    }),
  )
  v_hosted_town.val = @bridge.value(() => {
    return @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.global("globalThis"),
            "__MOONTOWN_PUBLIC_PLATFORM",
          ),
          @bridge.value(true),
        ),
      ),
      () => {
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\/moontown(?:\\/|$)"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.alternative(
              @bridge.get(@bridge.global("globalThis"), "__MOONTOWN_BASE_PATH"),
              () => @bridge.value(""),
            ),
          ],
        )
      },
    )
  })
  v_bridge_access_error.val = @bridge.value((v_status : @bridge.V) => {
    let v_error : @bridge.V = @bridge.construct(@bridge.global("Error"), [
      @bridge.value("Pack Bridge unavailable (" + @bridge.text(v_status) + ")"),
    ])
    @bridge.put(v_error, "status", v_status) |> ignore
    return v_error
  })
  v_slug.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.alternative(
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(v_value, () => @bridge.value("")),
              ]),
              "toLowerCase",
              [],
            ),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[^a-z0-9]+"),
                @bridge.value("g"),
              ]),
              @bridge.value("-"),
            ],
          ),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^-+|-+$"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        "slice",
        [@bridge.value(0), @bridge.value(72)],
      ),
      () => @bridge.value("candidate"),
    )
  })
  v_bridge_state.val = @bridge.value((v_snapshot : @bridge.V) => {
    return @bridge.object([
      (
        "capabilities",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "capabilities"),
            ]),
          ) {
          @bridge.get(v_snapshot, "capabilities")
        } else {
          @bridge.list([])
        },
      ),
      (
        "lifecycles",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "lifecycles"),
            ]),
          ) {
          @bridge.get(v_snapshot, "lifecycles")
        } else {
          @bridge.list([])
        },
      ),
      (
        "candidates",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "candidates"),
            ]),
          ) {
          @bridge.get(v_snapshot, "candidates")
        } else {
          @bridge.list([])
        },
      ),
      (
        "projections",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(@bridge.get(v_snapshot, "projections"), "projections"),
            ]),
          ) {
          @bridge.get(@bridge.get(v_snapshot, "projections"), "projections")
        } else {
          @bridge.list([])
        },
      ),
    ])
  })
  v_fetch_snapshot.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_invoke(v_pack_product_path.val, [
            v__s_n_a_p_s_h_o_t__u_r_l.val,
          ]),
          @bridge.object([
            ("cache", @bridge.value("no-store")),
            ("credentials", @bridge.value("same-origin")),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(v_bridge_access_error.val, [
            @bridge.get(v_response, "status"),
          ]),
        )
      }
      let v_snapshot : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_snapshot, "capabilities"),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_snapshot, "lifecycles"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(@bridge.global("Array"), "isArray", [
                    @bridge.get(
                      @bridge.get(v_snapshot, "projections"),
                      "projections",
                    ),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(v_bridge_access_error.val, [
            @bridge.value("invalid-response"),
          ]),
        )
      }
      return @bridge.checked_invoke(v_bridge_state.val, [v_snapshot])
    })
  })
  v_lifecycle_for.val = @bridge.value((
    v_state : @bridge.V,
    v_pack_id : @bridge.V,
  ) => {
    return @bridge.alternative(
      @bridge.call(@bridge.get(v_state, "lifecycles"), "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "pack_id"), v_pack_id),
          )
        }),
      ]),
      () => @bridge.null_value,
    )
  })
  v_projection_for.val = @bridge.value((
    v_state : @bridge.V,
    v_pack_id : @bridge.V,
  ) => {
    return @bridge.alternative(
      @bridge.call(@bridge.get(v_state, "projections"), "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "pack_id"), v_pack_id),
          )
        }),
      ]),
      () => @bridge.null_value,
    )
  })
  v_pack_operation_href.val = @bridge.value((
    v_pack_id : @bridge.V,
    v_subject_ref : @bridge.V,
    v_operation_id : @bridge.V,
  ) => {
    let v_query : @bridge.V = @bridge.construct(
      @bridge.global("URLSearchParams"),
      [
        @bridge.object([
          ("subject", v_subject_ref),
          ("operation", v_operation_id),
          ("source", @bridge.value("moontown-pack-bridge")),
        ]),
      ],
    )
    return @bridge.value(
      "/pack-apps/" +
      @bridge.text(
        @bridge.invoke(@bridge.global("encodeURIComponent"), [v_pack_id]),
      ) +
      "/?" +
      @bridge.text(@bridge.call(v_query, "toString", [])) +
      "",
    )
  })
  v_pack_filter.val = @bridge.value((
    v_capability : @bridge.V,
    v_selected : @bridge.V,
    v_on_change : @bridge.V,
  ) => {
    let v_label : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value("pack-layer-filter"),
    ])
    let v_input : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("input")],
    )
    @bridge.put(v_input, "type", @bridge.value("checkbox")) |> ignore
    @bridge.put(
      v_input,
      "checked",
      @bridge.call(v_selected, "has", [@bridge.get(v_capability, "pack_id")]),
    )
    |> ignore
    @bridge.call(v_input, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.invoke(v_on_change, [
          @bridge.get(v_capability, "pack_id"),
          @bridge.get(v_input, "checked"),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_label, "append", [
      v_input,
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.alternative(@bridge.get(v_capability, "display_name"), () => {
          @bridge.get(v_capability, "pack_id")
        }),
      ]),
    ])
    |> ignore
    return v_label
  })
  v_subject_card.val = @bridge.value((
    v_pack : @bridge.V,
    v_subject : @bridge.V,
    v_status : @bridge.V,
    v_selected : @bridge.V,
    v_on_select : @bridge.V,
  ) => {
    let v_attention : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_card : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("article"),
      @bridge.value("pack-layer-subject"),
    ])
    @bridge.put(
      @bridge.get(v_card, "dataset"),
      "packId",
      @bridge.get(v_pack, "pack_id"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_card, "dataset"),
      "subjectRef",
      @bridge.get(v_subject, "subject_ref"),
    )
    |> ignore
    let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("pack-layer-subject-head"),
    ])
    let v_identity : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_identity, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("small"),
        @bridge.value(""),
        @bridge.alternative(@bridge.get(v_pack, "display_name"), () => {
          @bridge.get(v_pack, "pack_id")
        }),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.alternative(@bridge.get(v_subject, "title"), () => {
          @bridge.get(v_subject, "subject_ref")
        }),
      ]),
    ])
    |> ignore
    v_attention.val = @bridge.invoke(v_element.val, [
      @bridge.value("span"),
      @bridge.value(
        "pack-layer-attention " +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_subject, "attention"), () => {
            @bridge.value("notice")
          }),
        ) +
        "",
      ),
      @bridge.alternative(@bridge.get(v_subject, "attention"), () => {
        @bridge.value("notice")
      }),
    ])
    @bridge.call(v_heading, "append", [v_identity, v_attention.val]) |> ignore
    @bridge.call(v_card, "append", [v_heading]) |> ignore
    @bridge.call(v_card, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("pack-layer-summary"),
        @bridge.alternative(@bridge.get(v_subject, "summary"), () => {
          @bridge.value("暂无摘要。")
        }),
      ]),
    ])
    |> ignore
    let v_choose : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("input"),
    ])
    @bridge.put(v_choose, "type", @bridge.value("checkbox")) |> ignore
    @bridge.put(v_choose, "checked", v_selected) |> ignore
    @bridge.put(
      @bridge.get(v_choose, "dataset"),
      "sourceSubject",
      @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
        @bridge.get(v_pack, "pack_id"),
        @bridge.get(v_subject, "subject_ref"),
      ]),
    )
    |> ignore
    @bridge.call(v_choose, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => @bridge.invoke(v_on_select, [v_choose])),
    ])
    |> ignore
    let v_source_label : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value("pack-layer-filter"),
    ])
    @bridge.call(v_source_label, "append", [
      v_choose,
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value("选作资料"),
      ]),
    ])
    |> ignore
    @bridge.call(v_card, "append", [v_source_label]) |> ignore
    let v_meta : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("pack-layer-meta"),
    ])
    @bridge.call(v_meta, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.alternative(@bridge.get(v_subject, "schema_id"), () => {
          @bridge.value("domain-record")
        }),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.alternative(@bridge.get(v_subject, "lifecycle_state"), () => {
          @bridge.value("unknown")
        }),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_subject, "evidence_refs"), "length"),
              () => @bridge.value(0),
            ),
          ) +
          " evidence",
        ),
      ]),
    ])
    |> ignore
    let v_provenance : @bridge.V = @bridge.invoke(v_advanced.val, [
      @bridge.value("来源详情"),
      v_meta,
    ])
    @bridge.call(v_card, "append", [v_provenance]) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(@bridge.global("Array"), "isArray", [
            @bridge.get(v_subject, "operation_ids"),
          ]),
          () => @bridge.get(@bridge.get(v_subject, "operation_ids"), "length"),
        ),
      ) {
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("pack-layer-actions"),
      ])
      @bridge.call(@bridge.get(v_subject, "operation_ids"), "forEach", [
        @bridge.value((v_operation_id : @bridge.V) => {
          let v_action : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("a"),
            @bridge.value("pack-layer-action"),
            v_operation_id,
          ])
          @bridge.put(
            v_action,
            "href",
            @bridge.invoke(v_pack_operation_href.val, [
              @bridge.get(v_pack, "pack_id"),
              @bridge.get(v_subject, "subject_ref"),
              v_operation_id,
            ]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_action, "dataset"),
            "packOperation",
            v_operation_id,
          )
          |> ignore
          @bridge.call(v_action, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value(
                  "Opening " +
                  @bridge.text(v_operation_id) +
                  " in " +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_pack, "display_name"), () => {
                      @bridge.get(v_pack, "pack_id")
                    }),
                  ) +
                  ". The pack’s reviewed workflow retains authority.",
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_actions, "append", [v_action]) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_provenance, "append", [v_actions]) |> ignore
    }
    return v_card
  })
  v_candidate_row.val = @bridge.value((v_receipt : @bridge.V) => {
    let v_row : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("li"),
      @bridge.value("pack-candidate-row"),
    ])
    let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("strong"),
        @bridge.value(""),
        @bridge.get(v_receipt, "candidate_ref"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("small"),
        @bridge.value(""),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_receipt, "pack_id")) +
          " · " +
          @bridge.text(@bridge.get(v_receipt, "operation_id")) +
          "",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_row, "append", [
      v_copy,
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(
          "candidate-status " +
          @bridge.text(@bridge.get(v_receipt, "status")) +
          "",
        ),
        @bridge.get(v_receipt, "status"),
      ]),
    ])
    |> ignore
    return v_row
  })
  v_candidate_dialog.val = @bridge.value((
    v_state : @bridge.V,
    v_on_submitted : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_sources : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.list([]))
    let group_6847 : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_fetcher : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6847, "fetcher"),
      () => @bridge.global("fetch"),
    )
    let v_material_review : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6847, "materialReview"),
      () => @bridge.null_value,
    )
    let v_question_review : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6847, "questionReview"),
      () => @bridge.null_value,
    )
    let v_change_review : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6847, "changeReview"),
      () => @bridge.null_value,
    )
    let v_vocabulary_review : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6847, "vocabularyReview"),
      () => @bridge.null_value,
    )
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
    v_field.val = @bridge.value((
      v_label_text : @bridge.V,
      v_control : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_hint : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
      let v_label : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
        @bridge.value("pack-candidate-field"),
      ])
      @bridge.call(v_label, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          v_label_text,
        ]),
        v_control,
      ])
      |> ignore
      if @bridge.truth(v_hint) {
        @bridge.call(v_label, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            v_hint,
          ]),
        ])
        |> ignore
      }
      return v_label
    })
    let mut v_busy : @bridge.V = @bridge.value(false)
    let mut v_pending : @bridge.V = @bridge.null_value
    let mut v_completed : @bridge.V = @bridge.value(false)
    let v_controls : @bridge.V = @bridge.list([])
    let v_dialog : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("dialog"),
      @bridge.value("pack-candidate-dialog"),
    ])
    let v_form : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("form"),
      @bridge.value("pack-candidate-form"),
    ])
    @bridge.put(v_form, "method", @bridge.value("dialog")) |> ignore
    let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
    ])
    let v_heading_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_heading_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("small"),
        @bridge.value(""),
        @bridge.value("2 · 提出问题 → 3 · 提交审阅"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        @bridge.value("整理问题与资料"),
      ]),
    ])
    |> ignore
    let v_close : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-dialog-close"),
      @bridge.value("关闭"),
    ])
    @bridge.put(v_close, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_close, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_busy))) {
          @bridge.call(v_dialog, "close", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("cancel"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(v_busy) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_heading, "append", [v_heading_copy, v_close]) |> ignore
    let v_pack_select : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("select")],
    )
    @bridge.put(v_pack_select, "required", @bridge.value(true)) |> ignore
    @bridge.call(
      @bridge.call(@bridge.get(v_state, "capabilities"), "filter", [
        @bridge.value((v_capability : @bridge.V) => {
          @bridge.get(
            @bridge.get(v_capability, "intake_operation_ids"),
            "length",
          )
        }),
      ]),
      "forEach",
      [
        @bridge.value((v_capability : @bridge.V) => {
          @bridge.call(
            @bridge.get(v_capability, "intake_operation_ids"),
            "forEach",
            [
              @bridge.value((v_operation_id : @bridge.V) => {
                let v_option : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("option")],
                )
                @bridge.put(
                  v_option,
                  "value",
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_capability, "pack_id")) +
                    "\n" +
                    @bridge.text(v_operation_id) +
                    "",
                  ),
                )
                |> ignore
                @bridge.put(
                  v_option,
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.alternative(
                        @bridge.get(v_capability, "display_name"),
                        () => @bridge.get(v_capability, "pack_id"),
                      ),
                    ) +
                    " · " +
                    @bridge.text(v_operation_id) +
                    "",
                  ),
                )
                |> ignore
                @bridge.call(v_pack_select, "append", [v_option]) |> ignore
                @bridge.missing
              }),
            ],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("input")],
    )
    @bridge.put(v_title, "required", @bridge.value(true)) |> ignore
    @bridge.put(v_title, "maxLength", @bridge.value(140)) |> ignore
    @bridge.put(
      v_title,
      "placeholder",
      @bridge.value("What emerged in MoonTown?"),
    )
    |> ignore
    if @bridge.truth(v_question_review) {
      @bridge.put(v_title, "value", @bridge.get(v_question_review, "question"))
      |> ignore
    }
    let v_rationale : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("textarea")],
    )
    @bridge.put(v_rationale, "required", @bridge.value(true)) |> ignore
    @bridge.put(v_rationale, "maxLength", @bridge.value(2000)) |> ignore
    @bridge.put(
      v_rationale,
      "placeholder",
      @bridge.value("Why this deserves the pack’s reviewed workflow"),
    )
    |> ignore
    if @bridge.truth(v_material_review) {
      @bridge.put(
        v_rationale,
        "value",
        @bridge.get(v_material_review, "operator_hypothesis"),
      )
      |> ignore
    }
    if @bridge.truth(v_vocabulary_review) {
      @bridge.put(
        v_rationale,
        "value",
        @bridge.get(v_vocabulary_review, "operator_hypothesis"),
      )
      |> ignore
    }
    if @bridge.truth(v_question_review) {
      @bridge.put(v_rationale, "value", @bridge.get(v_question_review, "scope"))
      |> ignore
    }
    let v_evidence : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("input")],
    )
    @bridge.put(
      v_evidence,
      "placeholder",
      @bridge.value("evidence/ref.json, evidence/other.json"),
    )
    |> ignore
    let v_payload : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("textarea")],
    )
    @bridge.put(v_payload, "value", @bridge.value("{}")) |> ignore
    @bridge.put(v_payload, "spellcheck", @bridge.value(false)) |> ignore
    let v_source_fields : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-candidate-sources"),
    ])
    if @bridge.truth(v_vocabulary_review) {
      @bridge.call(
        v_source_fields,
        "append",
        @bridge.spread([
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("h3"),
              @bridge.value(""),
              @bridge.value("Reviewed vocabulary discovery"),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_vocabulary_review, "lens"), "label"),
                ) +
                " · " +
                @bridge.text(
                  @bridge.call(
                    @bridge.get(
                      @bridge.get(v_vocabulary_review, "lens"),
                      "mode",
                    ),
                    "toUpperCase",
                    [],
                  ),
                ) +
                ": " +
                @bridge.text(
                  @bridge.call(
                    @bridge.get(
                      @bridge.get(v_vocabulary_review, "lens"),
                      "terms",
                    ),
                    "join",
                    [@bridge.value(", ")],
                  ),
                ) +
                "",
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Scope: " +
                @bridge.text(
                  @bridge.call(
                    @bridge.get(
                      @bridge.get(v_vocabulary_review, "lens"),
                      "scope_pack_ids",
                    ),
                    "join",
                    [@bridge.value(", ")],
                  ),
                ) +
                "",
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_vocabulary_review, "interpretation"),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.get(v_vocabulary_review, "selected_matches"),
              "map",
              [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.invoke(v_element.val, [
                    @bridge.value("p"),
                    @bridge.value("pack-material-ref"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_row, "pack_id")) +
                      ": " +
                      @bridge.text(@bridge.get(v_row, "subject_ref")) +
                      " · matched " +
                      @bridge.text(
                        @bridge.call(
                          @bridge.get(v_row, "matched_terms"),
                          "join",
                          [@bridge.value(", ")],
                        ),
                      ) +
                      "",
                    ),
                  ])
                }),
              ],
            ),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(v_vocabulary_review, "omitted_match_count"),
                ) +
                " other matching observations not selected. " +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(v_vocabulary_review, "gaps"),
                    "length",
                  ),
                ) +
                " unavailable packs.",
              ),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_vocabulary_review, "gaps"), "map", [
              @bridge.value((v_gap : @bridge.V) => {
                @bridge.invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value("pack-question-gap"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_gap, "pack_id")) +
                    ": " +
                    @bridge.text(@bridge.get(v_gap, "message")) +
                    "",
                  ),
                ])
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(v_change_review) {
      @bridge.call(
        v_source_fields,
        "append",
        @bridge.spread([
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("h3"),
              @bridge.value(""),
              @bridge.value("Selected observation changes"),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Baseline: " +
                @bridge.text(@bridge.get(v_change_review, "baseline_label")) +
                " · saved " +
                @bridge.text(@bridge.get(v_change_review, "baseline_saved_at")) +
                "",
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_change_review, "interpretation"),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.get(v_change_review, "selected_changes"),
              "flatMap",
              [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.list([
                    @bridge.invoke(v_element.val, [
                      @bridge.value("p"),
                      @bridge.value("pack-material-ref"),
                      @bridge.value(
                        "" +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_row, "after"), "pack_id"),
                        ) +
                        ": " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_row, "after"),
                            "subject_ref",
                          ),
                        ) +
                        " · " +
                        @bridge.text(@bridge.get(v_row, "status")) +
                        " · " +
                        @bridge.text(
                          @bridge.call(
                            @bridge.get(v_row, "changed_fields"),
                            "join",
                            [@bridge.value(", ")],
                          ),
                        ) +
                        "",
                      ),
                    ]),
                    @bridge.invoke(v_element.val, [
                      @bridge.value("p"),
                      @bridge.value(""),
                      @bridge.value(
                        "Before: " +
                        @bridge.text(
                          if @bridge.truth(@bridge.get(v_row, "before")) {
                            @bridge.get(@bridge.get(v_row, "before"), "summary")
                          } else {
                            @bridge.value(
                              "Not present in the saved projection.",
                            )
                          },
                        ) +
                        "",
                      ),
                    ]),
                  ])
                }),
              ],
            ),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(v_change_review, "omitted_change_count"),
                ) +
                " other changed observation(s) not selected. " +
                @bridge.text(
                  @bridge.get(@bridge.get(v_change_review, "gaps"), "length"),
                ) +
                " unavailable pack(s).",
              ),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_change_review, "gaps"), "map", [
              @bridge.value((v_gap : @bridge.V) => {
                @bridge.invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value("pack-question-gap"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_gap, "pack_id")) +
                    ": " +
                    @bridge.text(@bridge.get(v_gap, "message")) +
                    "",
                  ),
                ])
              }),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Explain why the selected changes deserve investigation. Historical excerpts are unverified baseline data and do not authorize action.",
              ),
            ]),
          ]),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(v_question_review) {
      @bridge.call(
        v_source_fields,
        "append",
        @bridge.spread([
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("h3"),
              @bridge.value(""),
              @bridge.value("Reviewed cross-pack question"),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_question_review, "question"),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Scope: " +
                @bridge.text(@bridge.get(v_question_review, "scope")) +
                "",
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Rejection test: " +
                @bridge.text(@bridge.get(v_question_review, "rejection_test")) +
                "",
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_question_review, "interpretation"),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.get(v_question_review, "observations"),
              "map",
              [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.invoke(v_element.val, [
                    @bridge.value("p"),
                    @bridge.value("pack-material-ref"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_row, "pack_id")) +
                      ": " +
                      @bridge.text(@bridge.get(v_row, "subject_ref")) +
                      " · " +
                      @bridge.text(@bridge.get(v_row, "role")) +
                      " · conditions: " +
                      @bridge.text(@bridge.get(v_row, "conditions")) +
                      "",
                    ),
                  ])
                }),
              ],
            ),
          ]),
          @bridge.list([
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "The original question labels stay attached as reviewed context. You can refine the candidate title, rationale and source connections below.",
              ),
            ]),
          ]),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(v_material_review) {
      @bridge.call(v_source_fields, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value("Reviewed shared-material group"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_material_review, "pack_id")) +
            ": " +
            @bridge.text(@bridge.get(v_material_review, "evidence_ref")) +
            "",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Operator hypothesis: " +
            @bridge.text(@bridge.get(v_material_review, "operator_hypothesis")) +
            "",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Included: " +
            @bridge.text(
              @bridge.call(
                @bridge.get(v_material_review, "included_subject_refs"),
                "join",
                [@bridge.value(", ")],
              ),
            ) +
            "",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Excluded: " +
            @bridge.text(
              @bridge.alternative(
                @bridge.call(
                  @bridge.get(v_material_review, "excluded_subject_refs"),
                  "join",
                  [@bridge.value(", ")],
                ),
                () => @bridge.value("None"),
              ),
            ) +
            "",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Shared material is not independent corroboration. The hypothesis is your interpretation; source excerpts remain unchanged.",
          ),
        ]),
      ])
      |> ignore
    }
    let v_connections : @bridge.V = @bridge.call(v_sources, "map", [
      @bridge.value((v_source : @bridge.V, v_index : @bridge.V) => {
        let v_box : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
        ])
        let v_note : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("textarea"),
        ])
        @bridge.put(v_note, "required", @bridge.value(true)) |> ignore
        @bridge.put(v_note, "maxLength", @bridge.value(2000)) |> ignore
        @bridge.put(
          @bridge.get(v_note, "dataset"),
          "sourceConnection",
          @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
            @bridge.get(v_source, "pack_id"),
            @bridge.get(v_source, "subject_ref"),
          ]),
        )
        |> ignore
        if @bridge.truth(v_question_review) {
          @bridge.put(
            v_note,
            "value",
            @bridge.get(
              @bridge.get(
                @bridge.get(v_question_review, "observations"),
                @bridge.text(v_index),
              ),
              "connection",
            ),
          )
          |> ignore
        }
        @bridge.call(v_box, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_source, "pack_id")) +
              ": " +
              @bridge.text(@bridge.get(v_source, "title")) +
              "",
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.get(v_source, "summary"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_source, "subject_ref")) +
              " · " +
              @bridge.text(@bridge.get(v_source, "lifecycle_state")) +
              " · observed " +
              @bridge.text(@bridge.get(v_source, "captured_generated_at")) +
              "",
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "Evidence: " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.call(@bridge.get(v_source, "evidence_refs"), "join", [
                    @bridge.value(", "),
                  ]),
                  () => {
                    @bridge.value("No evidence refs supplied by this subject")
                  },
                ),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_box, "append", [
          @bridge.invoke(v_field.val, [
            @bridge.value("这份资料与问题有什么关系？"),
            v_note,
          ]),
        ])
        |> ignore
        @bridge.call(v_source_fields, "append", [v_box]) |> ignore
        @bridge.call(v_controls, "push", [v_note]) |> ignore
        return v_note
      }),
    ])
    let v_uncertainty : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("textarea"),
    ])
    @bridge.put(v_uncertainty, "maxLength", @bridge.value(2000)) |> ignore
    @bridge.put(
      v_uncertainty,
      "required",
      @bridge.value(
        @bridge.compare(@bridge.get(v_sources, "length"), @bridge.value(0), ">"),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_uncertainty, "dataset"),
      "sourceUncertainty",
      @bridge.value("true"),
    )
    |> ignore
    if @bridge.truth(v_question_review) {
      @bridge.put(
        v_uncertainty,
        "value",
        @bridge.get(v_question_review, "rejection_test"),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_sources, "length")) {
      @bridge.call(v_source_fields, "append", [
        @bridge.invoke(v_field.val, [
          @bridge.value("疑点或反证"),
          v_uncertainty,
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "引用只是待核实的观察，不代表认可或已接受的知识。",
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_controls, "push", [
      v_pack_select, v_title, v_rationale, v_evidence, v_payload, v_uncertainty,
    ])
    |> ignore
    v_status.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-candidate-form-status"),
    ])
    let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-submit"),
      @bridge.value("提交审阅"),
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    let v_technical : @bridge.V = @bridge.invoke(v_advanced.val, [
      @bridge.value("补充引用与领域参数"),
      @bridge.invoke(v_field.val, [
        @bridge.value("Evidence references"),
        v_evidence,
        @bridge.value("Comma-separated, workspace-relative references."),
      ]),
      @bridge.invoke(v_field.val, [
        @bridge.value("Domain payload (JSON)"),
        v_payload,
        @bridge.value("The receiving pack owns this vocabulary."),
      ]),
    ])
    @bridge.call(v_form, "append", [
      v_heading,
      @bridge.invoke(v_field.val, [
        @bridge.value("交给哪个领域审阅？"),
        v_pack_select,
      ]),
      v_source_fields,
      @bridge.invoke(v_field.val, [@bridge.value("问题"), v_title]),
      @bridge.invoke(v_field.val, [
        @bridge.value("为什么值得研究？"),
        v_rationale,
      ]),
      v_technical,
      v_status.val,
      v_submit,
    ])
    |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(@bridge.alternative(v_busy, () => v_completed)) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__MOONTOWN_PUBLIC_PLATFORM",
                    ),
                    @bridge.value(true),
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.checked_invoke(v_hosted_town.val, []),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__MOONTOWN_SCOPE_READY",
                          ),
                          @bridge.value(false),
                        ),
                      )
                    },
                  )
                },
              ),
            ) {
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "当前是公共展示或账户尚未就绪。请从账户门户进入已授权工作区；没有发送候选。",
              ),
            )
            |> ignore
            return @bridge.missing
          }
          let group_14515 : @bridge.V = @bridge.checked_call(
            @bridge.get(v_pack_select, "value"),
            "split",
            [@bridge.value("\n")],
          )
          let v_pack_id : @bridge.V = @bridge.get(group_14515, "0")
          let v_operation_id : @bridge.V = @bridge.get(group_14515, "1")
          let mut v_domain_payload : @bridge.V = @bridge.missing
          match
            @bridge.attempt(() => {
              ({
                v_domain_payload = @bridge.call(
                  @bridge.global("JSON"),
                  "parse",
                  [
                    @bridge.alternative(@bridge.get(v_payload, "value"), () => {
                      @bridge.value("{}")
                    }),
                  ],
                )
                v_domain_payload
              })
              |> ignore
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_domain_payload)),
                      () => {
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          v_domain_payload,
                        ])
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.value(@bridge.kind(v_domain_payload)),
                          @bridge.value("object"),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Domain payload must be a JSON object."),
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
              @bridge.put(v_technical, "open", @bridge.value(true)) |> ignore
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.alternative(@bridge.get(v_error, "message"), () => {
                  @bridge.value("Invalid domain payload.")
                }),
              )
              |> ignore
              return @bridge.missing
            }
          }
          let v_id : @bridge.V = @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_invoke(v_slug.val, [@bridge.get(v_title, "value")]),
            ) +
            "-" +
            @bridge.text(
              @bridge.checked_call(
                @bridge.checked_call(@bridge.global("Date"), "now", []),
                "toString",
                [@bridge.value(36)],
              ),
            ) +
            "",
          )
          let mut v_candidate : @bridge.V = @bridge.object([
            ("contract_id", @bridge.value("moontown.pack-candidate-intake.v1")),
            (
              "candidate_ref",
              @bridge.value("town/candidates/" + @bridge.text(v_id) + ""),
            ),
            (
              "origin_ref",
              @bridge.value(
                "town/ideas/" +
                @bridge.text(
                  @bridge.checked_invoke(v_slug.val, [
                    @bridge.get(v_title, "value"),
                  ]),
                ) +
                "",
              ),
            ),
            ("target_pack_id", v_pack_id),
            ("intake_operation_id", v_operation_id),
            ("submitted_by", @bridge.value("moontown-operator")),
            (
              "submitted_at",
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("Date"), []),
                "toISOString",
                [],
              ),
            ),
            (
              "title",
              @bridge.checked_call(@bridge.get(v_title, "value"), "trim", []),
            ),
            (
              "rationale",
              @bridge.checked_call(@bridge.get(v_rationale, "value"), "trim", []),
            ),
            ("claim_ceiling", @bridge.value("research-evidence")),
            (
              "evidence_refs",
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_evidence, "value"),
                    "split",
                    [@bridge.value(",")],
                  ),
                  "map",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.call(v_item, "trim", [])
                    }),
                  ],
                ),
                "filter",
                [@bridge.global("Boolean")],
              ),
            ),
            ("domain_payload", v_domain_payload),
          ])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_pending))) {
            match
              @bridge.attempt(() => {
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(v_title, "value"),
                                "trim",
                                [],
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.get(v_rationale, "value"),
                                  "trim",
                                  [],
                                ),
                              ),
                            )
                          },
                        ),
                        () => @bridge.value(!@bridge.truth(v_pack_id)),
                      ),
                      () => @bridge.value(!@bridge.truth(v_operation_id)),
                    ),
                  ) {
                  return Some(
                    @bridge.throw_error(
                      @bridge.invoke(@bridge.global("Error"), [
                        @bridge.value(
                          "Choose a destination and describe the idea and rationale.",
                        ),
                      ]),
                    ),
                  )
                }
                if @bridge.truth(@bridge.get(v_sources, "length")) {
                  ({
                    v_candidate = @bridge.invoke(
                      @bridge.get(bindings, "attachSourceContext"),
                      [
                        v_candidate,
                        v_sources,
                        @bridge.call(v_connections, "map", [
                          @bridge.value((v_control : @bridge.V) => {
                            @bridge.get(v_control, "value")
                          }),
                        ]),
                        @bridge.get(v_uncertainty, "value"),
                      ],
                    )
                    v_candidate
                  })
                  |> ignore
                }
                if @bridge.truth(v_material_review) {
                  ({
                    v_candidate = @bridge.invoke(
                      @bridge.get(bindings, "attachMaterialReview"),
                      [v_candidate, v_material_review, v_sources],
                    )
                    v_candidate
                  })
                  |> ignore
                }
                if @bridge.truth(v_question_review) {
                  ({
                    v_candidate = @bridge.invoke(
                      @bridge.get(bindings, "attachCrossPackQuestion"),
                      [v_candidate, v_question_review, v_sources],
                    )
                    v_candidate
                  })
                  |> ignore
                }
                if @bridge.truth(v_change_review) {
                  ({
                    v_candidate = @bridge.invoke(
                      @bridge.get(bindings, "attachObservationChanges"),
                      [v_candidate, v_change_review, v_sources],
                    )
                    v_candidate
                  })
                  |> ignore
                }
                if @bridge.truth(v_vocabulary_review) {
                  ({
                    v_candidate = @bridge.invoke(
                      @bridge.get(bindings, "attachVocabularyReview"),
                      [v_candidate, v_vocabulary_review, v_sources],
                    )
                    v_candidate
                  })
                  |> ignore
                }
                @bridge.invoke(@bridge.get(bindings, "serializeCandidate"), [
                  v_candidate,
                ])
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.get(v_error, "message"),
                )
                |> ignore
                return @bridge.missing
              }
            }
          } else {
            ({
              v_candidate = v_pending
              v_candidate
            })
            |> ignore
          }
          ({
            v_busy = @bridge.value(true)
            v_busy
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_dialog, "dataset"),
            "candidateBusy",
            @bridge.value("true"),
          )
          |> ignore
          @bridge.checked_call(v_controls, "forEach", [
            @bridge.value((v_control : @bridge.V) => {
              @bridge.put(v_control, "disabled", @bridge.value(true)) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.put(v_submit, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(
            v_status.val,
            "textContent",
            @bridge.value("正在提交审阅…"),
          )
          |> ignore
          {
            defer {
              ({
                v_busy = @bridge.value(false)
                v_busy
              })
              |> ignore
              @bridge.put(
                @bridge.get(v_dialog, "dataset"),
                "candidateBusy",
                @bridge.value("false"),
              )
              |> ignore
              @bridge.put(v_submit, "disabled", v_completed) |> ignore
              @bridge.put(
                v_submit,
                "textContent",
                if @bridge.truth(v_completed) {
                  @bridge.value("已提交审阅")
                } else if @bridge.truth(v_pending) {
                  @bridge.value("核对并重试")
                } else {
                  @bridge.value("提交审阅")
                },
              )
              |> ignore
              @bridge.checked_call(v_controls, "forEach", [
                @bridge.value((v_control : @bridge.V) => {
                  @bridge.put(
                    v_control,
                    "disabled",
                    @bridge.alternative(
                      @bridge.invoke(@bridge.global("Boolean"), [v_pending]),
                      () => v_completed,
                    ),
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
            }
            match
              @bridge.attempt_async(() => {
                if @bridge.truth(
                    @bridge.and_then(@bridge.value(!@bridge.truth(v_pending)), () => {
                      @bridge.get(v_sources, "length")
                    }),
                  ) {
                  let v_check : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_fetcher, [
                      @bridge.checked_invoke(v_pack_product_path.val, [
                        v__s_n_a_p_s_h_o_t__u_r_l.val,
                      ]),
                      @bridge.object([
                        ("cache", @bridge.value("no-store")),
                        ("credentials", @bridge.value("same-origin")),
                      ]),
                    ]),
                  )
                  if @bridge.truth(
                      @bridge.value(!@bridge.truth(@bridge.get(v_check, "ok"))),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value(
                            "Could not recheck the selected sources. No candidate was sent.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_current : @bridge.V = @bridge.checked_invoke(
                    v_bridge_state.val,
                    [@bridge.resolve(@bridge.checked_call(v_check, "json", []))],
                  )
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "assertCurrentSources"),
                    [v_sources, v_current],
                  )
                  |> ignore
                  if @bridge.truth(v_material_review) {
                    @bridge.resolve(
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "assertCurrentMaterialReview"),
                        [v_material_review, v_current],
                      ),
                    )
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.get(v_current, "capabilities"),
                            "some",
                            [
                              @bridge.value((v_item : @bridge.V) => {
                                @bridge.and_then(
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_item, "pack_id"),
                                      @bridge.get(v_candidate, "target_pack_id"),
                                    ),
                                  ),
                                  () => {
                                    @bridge.method_if(
                                      @bridge.get(
                                        v_item, "intake_operation_ids",
                                      ),
                                      "includes",
                                      [
                                        @bridge.get(
                                          v_candidate, "intake_operation_id",
                                        ),
                                      ],
                                    )
                                  },
                                )
                              }),
                            ],
                          ),
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value(
                            "The selected destination is no longer available.",
                          ),
                        ]),
                      ),
                    )
                  }
                }
                ({
                  v_pending = v_candidate
                  v_pending
                })
                |> ignore
                @bridge.put(
                  @bridge.get(v_dialog, "dataset"),
                  "candidatePending",
                  @bridge.value("true"),
                )
                |> ignore
                let v_response : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_fetcher, [
                    @bridge.checked_invoke(v_pack_product_path.val, [
                      v__c_a_n_d_i_d_a_t_e__u_r_l.val,
                    ]),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      ("credentials", @bridge.value("same-origin")),
                      (
                        "headers",
                        @bridge.object([
                          ("content-type", @bridge.value("application/json")),
                        ]),
                      ),
                      (
                        "body",
                        @bridge.checked_invoke(
                          @bridge.get(bindings, "serializeCandidate"),
                          [v_candidate],
                        ),
                      ),
                    ]),
                  ]),
                )
                let v_result : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_response, "json", []),
                )
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_response, "status"),
                          @bridge.value(413),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_result, "error"),
                            @bridge.value("request body too large"),
                          ),
                        )
                      },
                    ),
                  ) {
                  ({
                    v_pending = @bridge.null_value
                    v_pending
                  })
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_dialog, "dataset"),
                    "candidatePending",
                    @bridge.value("false"),
                  )
                  |> ignore
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_invoke(@bridge.global("Error"), [
                        @bridge.value(
                          "The native request-size guard rejected this candidate before intake. Reduce its content and submit again.",
                        ),
                      ]),
                    ),
                  )
                }
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.alternative(@bridge.get(v_result, "error"), () => {
                          @bridge.value("Candidate routing failed.")
                        }),
                      ]),
                    ),
                  )
                }
                ({
                  v_completed = @bridge.value(true)
                  v_completed
                })
                |> ignore
                @bridge.put(
                  @bridge.get(v_dialog, "dataset"),
                  "candidatePending",
                  @bridge.value("false"),
                )
                |> ignore
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.value(
                    "Routed as " +
                    @bridge.text(
                      @bridge.alternative(
                        @bridge.get(@bridge.get(v_result, "receipt"), "status"),
                        () => @bridge.value("submitted"),
                      ),
                    ) +
                    "; no downstream action was authorized.",
                  ),
                )
                |> ignore
                match
                  @bridge.attempt_async(() => {
                    @bridge.resolve(@bridge.checked_invoke(v_on_submitted, []))
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return Some(result)
                  Ok(None) => ()
                  Err(_) =>
                    @bridge.put(
                      v_status.val,
                      "textContent",
                      @bridge.add(
                        @bridge.get(v_status.val, "textContent"),
                        @bridge.value(
                          " Refresh Pack layers to view the saved receipt.",
                        ),
                      ),
                    )
                    |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.add(
                    @bridge.alternative(@bridge.get(v_error, "message"), () => {
                      @bridge.checked_invoke(@bridge.global("String"), [v_error])
                    }),
                    if @bridge.truth(v_pending) {
                      @bridge.value(
                        " The same candidate is retained; retry to reconcile. Do not submit a new copy while its outcome is unknown.",
                      )
                    } else {
                      @bridge.value("")
                    },
                  ),
                )
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(v_dialog, "append", [v_form]) |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_dialog,
    ])
    |> ignore
    return v_dialog
  })
  v_install_pack_bridge_panel.val = @bridge.value(() => {
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_empty : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_workspace : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_filters : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_subjects : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_propose : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_candidates : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_manual : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mode : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mode_content : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_no_intake : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_proposal_sources : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selection_initialized : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh_generation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ready : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_explorers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_modes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_resume_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open_candidate : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ensure_explorers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_select_mode : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh_explorers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_unavailable : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    v_resume_pending.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_dialog.val, "dataset"),
                  "candidatePending",
                ),
                @bridge.value("true"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_dialog.val, "dataset"),
                    "candidateBusy",
                  ),
                  @bridge.value("true"),
                ),
              )
            },
          ),
        ) {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
          ) {
          @bridge.call(v_dialog.val, "showModal", []) |> ignore
        }
        return @bridge.value(true)
      }
      return @bridge.value(false)
    })
    v_open_candidate.val = @bridge.value((
      v_sources : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      if @bridge.truth(@bridge.invoke(v_resume_pending.val, [])) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_ready.val)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__MOONTOWN_PUBLIC_PLATFORM",
                ),
                @bridge.value(true),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_state.val, "capabilities"), "some", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(
                    @bridge.get(v_item, "intake_operation_ids"),
                    "length",
                  )
                }),
              ]),
            ),
          ),
        ) {
        @bridge.put(
          v_status.val,
          "textContent",
          @bridge.value(
            "资料可浏览，但当前工作区尚无可接收建议的审阅入口。",
          ),
        )
        |> ignore
        return @bridge.missing
      }
      @bridge.method_if(v_dialog.val, "remove", []) |> ignore
      ({
        v_dialog.val = @bridge.invoke(v_candidate_dialog.val, [
          v_state.val,
          v_refresh.val,
          v_sources,
          v_options,
        ])
        v_dialog.val
      })
      |> ignore
      @bridge.call(v_dialog.val, "showModal", []) |> ignore
      @bridge.missing
    })
    v_ensure_explorers.val = @bridge.value(() => {
      if @bridge.truth(v_explorers.val) {
        return @bridge.missing
      }
      let v_discovery : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createMaterialDiscovery"),
        [
          @bridge.object([
            ("resumePending", v_resume_pending.val),
            (
              "onPropose",
              @bridge.value((arg_0 : @bridge.V) => {
                let group_22905 : @bridge.V = arg_0
                let v_sources : @bridge.V = @bridge.get(group_22905, "sources")
                let v_review : @bridge.V = @bridge.get(group_22905, "review")
                @bridge.invoke(v_open_candidate.val, [
                  v_sources,
                  @bridge.object([("materialReview", v_review)]),
                ])
              }),
            ),
          ]),
        ],
      )
      let v_question_composer : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createCrossPackQuestion"),
        [
          @bridge.object([
            ("resumePending", v_resume_pending.val),
            (
              "getSelected",
              @bridge.value(() => {
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_proposal_sources.val, "values", []),
                    ]),
                  ]),
                )
              }),
            ),
            (
              "onPropose",
              @bridge.value((arg_0 : @bridge.V) => {
                let group_23115 : @bridge.V = arg_0
                let v_sources : @bridge.V = @bridge.get(group_23115, "sources")
                let v_review : @bridge.V = @bridge.get(group_23115, "review")
                @bridge.invoke(v_open_candidate.val, [
                  v_sources,
                  @bridge.object([("questionReview", v_review)]),
                ])
              }),
            ),
          ]),
        ],
      )
      let v_changes : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createObservationChanges"),
        [
          @bridge.object([
            ("resumePending", v_resume_pending.val),
            (
              "onPropose",
              @bridge.value((arg_0 : @bridge.V) => {
                let group_23267 : @bridge.V = arg_0
                let v_sources : @bridge.V = @bridge.get(group_23267, "sources")
                let v_review : @bridge.V = @bridge.get(group_23267, "review")
                @bridge.invoke(v_open_candidate.val, [
                  v_sources,
                  @bridge.object([("changeReview", v_review)]),
                ])
              }),
            ),
          ]),
        ],
      )
      let v_vocabulary : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createVocabularyExplorer"),
        [
          @bridge.object([
            ("resumePending", v_resume_pending.val),
            (
              "onPropose",
              @bridge.value((arg_0 : @bridge.V) => {
                let group_23420 : @bridge.V = arg_0
                let v_sources : @bridge.V = @bridge.get(group_23420, "sources")
                let v_review : @bridge.V = @bridge.get(group_23420, "review")
                @bridge.invoke(v_open_candidate.val, [
                  v_sources,
                  @bridge.object([("vocabularyReview", v_review)]),
                ])
              }),
            ),
          ]),
        ],
      )
      ({
        v_explorers.val = @bridge.object([
          ("discovery", v_discovery),
          ("questionComposer", v_question_composer),
          ("changes", v_changes),
          ("vocabulary", v_vocabulary),
        ])
        v_explorers.val
      })
      |> ignore
      for
        item_23731 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("browse"), v_manual.val]),
            @bridge.list([
              @bridge.value("vocabulary"),
              @bridge.get(v_vocabulary, "section"),
            ]),
            @bridge.list([
              @bridge.value("changes"),
              @bridge.get(v_changes, "section"),
            ]),
            @bridge.list([
              @bridge.value("shared"),
              @bridge.get(v_discovery, "section"),
            ]),
            @bridge.list([
              @bridge.value("question"),
              @bridge.get(v_question_composer, "section"),
            ]),
          ]),
        ) {
        let group_23742 : @bridge.V = item_23731
        let v_key : @bridge.V = @bridge.get(group_23742, "0")
        let v_section : @bridge.V = @bridge.get(group_23742, "1")
        let v_wrapper : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
        ])
        @bridge.put(
          @bridge.get(v_wrapper, "dataset"),
          "packDiscoveryPane",
          v_key,
        )
        |> ignore
        @bridge.call(v_wrapper, "append", [v_section]) |> ignore
        @bridge.call(v_modes.val, "set", [v_key, v_wrapper]) |> ignore
        @bridge.call(v_mode_content.val, "append", [v_wrapper]) |> ignore
      }
      @bridge.invoke(v_select_mode.val, []) |> ignore
      @bridge.missing
    })
    v_select_mode.val = @bridge.value(() => {
      for item_24141 in @bridge.entries(v_modes.val) {
        let group_24152 : @bridge.V = item_24141
        let v_key : @bridge.V = @bridge.get(group_24152, "0")
        let v_wrapper : @bridge.V = @bridge.get(group_24152, "1")
        @bridge.put(
          v_wrapper,
          "hidden",
          @bridge.value(!@bridge.equal(v_key, @bridge.get(v_mode.val, "value"))),
        )
        |> ignore
      }
      @bridge.missing
    })
    v_refresh_explorers.val = @bridge.value(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_explorers.val))) {
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_explorers.val, "discovery"), "refresh", [
        v_state.val,
        v_selected.val,
      ])
      |> ignore
      @bridge.call(
        @bridge.get(v_explorers.val, "questionComposer"),
        "refresh",
        [v_state.val],
      )
      |> ignore
      @bridge.call(@bridge.get(v_explorers.val, "changes"), "refresh", [
        v_state.val,
        v_selected.val,
      ])
      |> ignore
      @bridge.call(@bridge.get(v_explorers.val, "vocabulary"), "refresh", [
        v_state.val,
        v_selected.val,
      ])
      |> ignore
      @bridge.missing
    })
    v_unavailable.val = @bridge.value((v_kind : @bridge.V, arg_1 : @bridge.V) => {
      let v_detail : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value("")
      })
      ({
        v_ready.val = @bridge.value(false)
        v_ready.val
      })
      |> ignore
      @bridge.put(v_workspace.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.put(v_empty.val, "hidden", @bridge.value(false)) |> ignore
      ({
        v_state.val = @bridge.invoke(v_bridge_state.val, [@bridge.null_value])
        v_state.val
      })
      |> ignore
      @bridge.call(v_proposal_sources.val, "clear", []) |> ignore
      @bridge.invoke(v_refresh_explorers.val, []) |> ignore
      let v_copy : @bridge.V = @bridge.get(
        @bridge.object([
          (
            "public",
            @bridge.list([
              @bridge.value("公共小镇仅供浏览"),
              @bridge.value(
                "领域资料与提问需要在已授权的个人工作区中使用。登录账户不代表工作区已连接。",
              ),
            ]),
          ),
          (
            "auth",
            @bridge.list([
              @bridge.value("请先确认工作区访问权限"),
              @bridge.value(
                "登录已过期或当前账户无权读取这里的领域资料。登录后仍需进入已授权工作区。",
              ),
            ]),
          ),
          (
            "scope",
            @bridge.list([
              @bridge.value("账户连接尚未就绪"),
              @bridge.value(
                "请重新载入页面，或从账户门户进入已授权工作区。",
              ),
            ]),
          ),
          (
            "missing",
            @bridge.list([
              @bridge.value("当前工作区尚未连接领域资料"),
              @bridge.value(
                "资料服务未启用。请进入已配置的工作区；此处没有可提交的操作。",
              ),
            ]),
          ),
          (
            "empty",
            @bridge.list([
              @bridge.value("还没有已连接的领域资料"),
              @bridge.value(
                "当前工作区没有可用的领域模块。连接完成后可在这里选择资料、提出问题。",
              ),
            ]),
          ),
          (
            "offline",
            @bridge.list([
              @bridge.value("暂时无法读取领域资料"),
              @bridge.value(
                "已有草稿仍保留在本页。连接恢复后重试，不会自动发送。",
              ),
            ]),
          ),
        ]),
        @bridge.text(v_kind),
      )
      @bridge.put(
        v_status.val,
        "textContent",
        @bridge.get(v_copy, @bridge.text(@bridge.value(0))),
      )
      |> ignore
      @bridge.call(v_empty.val, "replaceChildren", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("pack-layer-summary"),
          @bridge.get(v_copy, @bridge.text(@bridge.value(1))),
        ]),
      ])
      |> ignore
      if @bridge.truth(@bridge.invoke(v_hosted_town.val, [])) {
        let v_account : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("a"),
          @bridge.value("pack-layer-action"),
          @bridge.value("打开账户门户"),
        ])
        @bridge.put(v_account, "href", @bridge.value("/user/")) |> ignore
        @bridge.put(
          @bridge.get(v_account, "dataset"),
          "packAccountLink",
          @bridge.value("true"),
        )
        |> ignore
        @bridge.call(v_empty.val, "append", [v_account]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_kind, @bridge.value("public"))),
        ) {
        let v_retry : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("pack-candidate-open"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("scope"))),
            ) {
            @bridge.value("重新载入")
          } else {
            @bridge.value("重试连接")
          },
        ])
        @bridge.put(v_retry, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_retry, "dataset"),
          "packBridgeRetry",
          @bridge.value("true"),
        )
        |> ignore
        @bridge.call(v_retry, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("scope"))),
              ) {
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "reload",
                [],
              )
            } else {
              @bridge.invoke(v_refresh.val, [])
            }
          }),
        ])
        |> ignore
        @bridge.call(v_empty.val, "append", [v_retry]) |> ignore
      }
      if @bridge.truth(v_detail) {
        @bridge.call(v_empty.val, "append", [
          @bridge.invoke(v_advanced.val, [
            @bridge.value("连接详情"),
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              v_detail,
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_render.val = @bridge.value(() => {
      @bridge.invoke(v_ensure_explorers.val, []) |> ignore
      @bridge.call(v_filters.val, "replaceChildren", []) |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(v_selection_initialized.val)),
        ) {
        @bridge.call(@bridge.get(v_state.val, "capabilities"), "forEach", [
          @bridge.value((v_capability : @bridge.V) => {
            @bridge.call(v_selected.val, "add", [
              @bridge.get(v_capability, "pack_id"),
            ])
          }),
        ])
        |> ignore
        ({
          v_selection_initialized.val = @bridge.value(true)
          v_selection_initialized.val
        })
        |> ignore
      }
      @bridge.call(@bridge.get(v_state.val, "capabilities"), "forEach", [
        @bridge.value((v_capability : @bridge.V) => {
          @bridge.call(v_filters.val, "append", [
            @bridge.invoke(v_pack_filter.val, [
              v_capability,
              v_selected.val,
              @bridge.value((v_pack_id : @bridge.V, v_enabled : @bridge.V) => {
                if @bridge.truth(v_enabled) {
                  @bridge.call(v_selected.val, "add", [v_pack_id]) |> ignore
                } else {
                  @bridge.call(v_selected.val, "delete", [v_pack_id]) |> ignore
                }
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.invoke(v_refresh_explorers.val, []) |> ignore
      @bridge.call(v_subjects.val, "replaceChildren", []) |> ignore
      let mut v_count : @bridge.V = @bridge.value(0)
      @bridge.call(@bridge.get(v_state.val, "capabilities"), "forEach", [
        @bridge.value((v_capability : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_selected.val, "has", [
                    @bridge.get(v_capability, "pack_id"),
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_projection : @bridge.V = @bridge.invoke(v_projection_for.val, [
            v_state.val,
            @bridge.get(v_capability, "pack_id"),
          ])
          @bridge.call(
            @bridge.alternative(@bridge.get(v_projection, "subjects"), () => {
              @bridge.list([])
            }),
            "forEach",
            [
              @bridge.value((v_subject : @bridge.V) => {
                @bridge.call(v_subjects.val, "append", [
                  @bridge.invoke(v_subject_card.val, [
                    v_capability,
                    v_subject,
                    v_status.val,
                    @bridge.call(v_proposal_sources.val, "has", [
                      @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                        @bridge.get(v_capability, "pack_id"),
                        @bridge.get(v_subject, "subject_ref"),
                      ]),
                    ]),
                    @bridge.value((v_choose : @bridge.V) => {
                      let v_key : @bridge.V = @bridge.invoke(
                        @bridge.get(bindings, "subjectKey"),
                        [
                          @bridge.get(v_capability, "pack_id"),
                          @bridge.get(v_subject, "subject_ref"),
                        ],
                      )
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_choose, "checked")),
                          ),
                        ) {
                        @bridge.call(v_proposal_sources.val, "delete", [v_key])
                        |> ignore
                      } else {
                        match
                          @bridge.attempt(() => {
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.get(v_proposal_sources.val, "size"),
                                    @bridge.value(12),
                                    ">=",
                                  ),
                                ),
                              ) {
                              return Some(
                                @bridge.throw_error(
                                  @bridge.invoke(@bridge.global("Error"), [
                                    @bridge.value(
                                      "Choose at most twelve subjects.",
                                    ),
                                  ]),
                                ),
                              )
                            }
                            @bridge.call(v_proposal_sources.val, "set", [
                              v_key,
                              @bridge.invoke(
                                @bridge.get(bindings, "captureSubject"),
                                [v_projection, v_subject],
                              ),
                            ])
                            |> ignore
                            None
                          }) {
                          Ok(Some(result)) => return result
                          Ok(None) => ()
                          Err(failure) => {
                            let v_error : @bridge.V = failure
                            @bridge.put(
                              v_choose,
                              "checked",
                              @bridge.value(false),
                            )
                            |> ignore
                            @bridge.put(
                              v_status.val,
                              "textContent",
                              @bridge.get(v_error, "message"),
                            )
                            |> ignore
                            return @bridge.missing
                          }
                        }
                      }
                      @bridge.put(
                        v_propose.val,
                        "textContent",
                        if @bridge.truth(
                            @bridge.get(v_proposal_sources.val, "size"),
                          ) {
                          @bridge.value(
                            "整理问题 · " +
                            @bridge.text(
                              @bridge.get(v_proposal_sources.val, "size"),
                            ) +
                            " 份资料",
                          )
                        } else {
                          @bridge.value("整理问题")
                        },
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  ]),
                ])
                |> ignore
                ({
                  v_count = @bridge.add(v_count, @bridge.value(1))
                  v_count
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_count))) {
        @bridge.call(v_subjects.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("pack-layer-empty"),
            @bridge.value("所选领域还没有可浏览的资料。"),
          ]),
        ])
        |> ignore
      }
      @bridge.call(
        v_candidates.val,
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.get(v_state.val, "candidates"), "slice", [
                  @bridge.value(-@bridge.number(@bridge.value(8))),
                ]),
                "reverse",
                [],
              ),
              "map",
              [v_candidate_row.val],
            ),
          ]),
        ]),
      )
      |> ignore
      let v_projecting : @bridge.V = @bridge.get(
        @bridge.call(@bridge.get(v_state.val, "lifecycles"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "stage"),
                @bridge.value("projecting"),
              ),
            )
          }),
        ]),
        "length",
      )
      @bridge.put(
        v_status.val,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(@bridge.get(v_state.val, "capabilities"), "length"),
          ) +
          " 个领域 · " +
          @bridge.text(v_count) +
          " 条资料 · " +
          @bridge.text(v_projecting) +
          " 个已连接",
        ),
      )
      |> ignore
      @bridge.put(
        v_propose.val,
        "textContent",
        if @bridge.truth(@bridge.get(v_proposal_sources.val, "size")) {
          @bridge.value(
            "整理问题 · " +
            @bridge.text(@bridge.get(v_proposal_sources.val, "size")) +
            " 份资料",
          )
        } else {
          @bridge.value("整理问题")
        },
      )
      |> ignore
      @bridge.put(
        v_propose.val,
        "disabled",
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_state.val, "capabilities"), "some", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.get(
                  @bridge.get(v_item, "intake_operation_ids"),
                  "length",
                )
              }),
            ]),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_no_intake.val,
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_propose.val, "disabled"))),
      )
      |> ignore
      @bridge.put(
        v_no_intake.val,
        "textContent",
        @bridge.value(
          "当前领域仅提供资料浏览，尚无可接收建议的审阅入口。",
        ),
      )
      |> ignore
      ({
        v_ready.val = @bridge.value(true)
        v_ready.val
      })
      |> ignore
      @bridge.put(v_empty.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.put(v_workspace.val, "hidden", @bridge.value(false)) |> ignore
      @bridge.invoke(v_select_mode.val, []) |> ignore
      @bridge.missing
    })
    v_refresh.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_generation : @bridge.V = {
          v_refresh_generation.val = @bridge.add(
            v_refresh_generation.val,
            @bridge.value(1),
          )
          v_refresh_generation.val
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__MOONTOWN_PUBLIC_PLATFORM",
                ),
                @bridge.value(true),
              ),
            ),
          ) {
          @bridge.checked_invoke(v_unavailable.val, [@bridge.value("public")])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.checked_invoke(v_hosted_town.val, []), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__MOONTOWN_SCOPE_READY",
                  ),
                  @bridge.value(false),
                ),
              )
            }),
          ) {
          @bridge.checked_invoke(v_unavailable.val, [@bridge.value("scope")])
          |> ignore
          return @bridge.missing
        }
        @bridge.put(
          v_status.val,
          "textContent",
          @bridge.value("正在检查资料连接…"),
        )
        |> ignore
        ({
          v_ready.val = @bridge.value(false)
          v_ready.val
        })
        |> ignore
        @bridge.put(v_workspace.val, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(v_empty.val, "hidden", @bridge.value(true)) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_snapshot : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_fetch_snapshot.val, []),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(v_generation, v_refresh_generation.val),
                ),
              ) {
              return Some(@bridge.missing)
            }
            ({
              v_state.val = v_snapshot
              v_state.val
            })
            |> ignore
            @bridge.checked_call(v_proposal_sources.val, "clear", []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(v_state.val, "capabilities"),
                      "length",
                    ),
                  ),
                ),
              ) {
              @bridge.checked_invoke(v_unavailable.val, [@bridge.value("empty")])
              |> ignore
              return Some(@bridge.missing)
            }
            @bridge.checked_invoke(v_render.val, []) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(v_generation, v_refresh_generation.val),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.checked_invoke(v_unavailable.val, [
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_error, "status"),
                        @bridge.value(401),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_error, "status"),
                          @bridge.value(403),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.value("auth")
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_error, "status"),
                      @bridge.value(404),
                    ),
                  ),
                ) {
                @bridge.value("missing")
              } else {
                @bridge.value("offline")
              },
              @bridge.alternative(@bridge.get(v_error, "message"), () => {
                @bridge.checked_invoke(@bridge.global("String"), [v_error])
              }),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    if @bridge.truth(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value("[data-pack-bridge-panel]"),
        ]),
      ) {
      return @bridge.missing
    }
    let v_launch : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-bridge-launch"),
      @bridge.value(""),
    ])
    @bridge.put(v_launch, "title", @bridge.value("扩展工具（高级）"))
    |> ignore
    @bridge.call(v_launch, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("扩展工具（高级）"),
    ])
    |> ignore
    @bridge.put(
      v_launch,
      "innerHTML",
      @bridge.value(
        "<svg aria-hidden=\"true\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 3v6m0 6v6M12 3v12m0 4v2M20 3v2m0 6v10M1 9h6v6H1zM9 15h6v4H9zM17 5h6v6h-6z\"/></svg>",
      ),
    )
    |> ignore
    @bridge.put(v_launch, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_launch, "dataset"),
      "packBridgePanel",
      @bridge.value("launch"),
    )
    |> ignore
    let v_panel : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("aside"),
      @bridge.value("pack-bridge-panel"),
    ])
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "packBridgePanel",
      @bridge.value("panel"),
    )
    |> ignore
    @bridge.put(v_panel, "hidden", @bridge.value(true)) |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("pack-bridge-header"),
    ])
    let v_header_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_header_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("small"),
        @bridge.value(""),
        @bridge.value("研究资料"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        @bridge.value("领域资料"),
      ]),
    ])
    |> ignore
    let v_close : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-bridge-close"),
      @bridge.value("关闭"),
    ])
    @bridge.put(v_close, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_header, "append", [v_header_copy, v_close]) |> ignore
    v_status.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-bridge-status"),
      @bridge.value("打开后检查当前工作区的资料连接。"),
    ])
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    v_empty.val = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-layer-empty"),
    ])
    @bridge.put(
      @bridge.get(v_empty.val, "dataset"),
      "packBridgeEmpty",
      @bridge.value("true"),
    )
    |> ignore
    v_workspace.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    @bridge.put(
      @bridge.get(v_workspace.val, "dataset"),
      "packBridgeWorkspace",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.put(v_workspace.val, "hidden", @bridge.value(true)) |> ignore
    v_filters.val = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("pack-layer-filters"),
    ])
    v_subjects.val = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-layer-subjects"),
    ])
    let v_candidates_heading : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("pack-candidates-heading"),
    ])
    @bridge.call(v_candidates_heading, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("最近提交"),
      ]),
    ])
    |> ignore
    v_propose.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("整理问题"),
    ])
    @bridge.put(v_propose.val, "type", @bridge.value("button")) |> ignore
    v_candidates.val = @bridge.invoke(v_element.val, [
      @bridge.value("ul"),
      @bridge.value("pack-candidate-list"),
    ])
    v_manual.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    @bridge.call(v_manual.val, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("pack-layer-summary"),
        @bridge.value(
          "选择要引用的资料，再整理问题。提交只进入审阅，不自动执行。",
        ),
      ]),
      v_subjects.val,
      v_propose.val,
    ])
    |> ignore
    let v_mode_label : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value("pack-candidate-field"),
    ])
    v_mode.val = @bridge.invoke(v_element.val, [@bridge.value("select")])
    @bridge.put(
      @bridge.get(v_mode.val, "dataset"),
      "packDiscoveryMode",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.call(v_mode.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("选择资料方式"),
    ])
    |> ignore
    for
      item_21206 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("browse"), @bridge.value("浏览资料")]),
          @bridge.list([@bridge.value("vocabulary"), @bridge.value("相关词")]),
          @bridge.list([@bridge.value("changes"), @bridge.value("查看变化")]),
          @bridge.list([@bridge.value("shared"), @bridge.value("相同来源")]),
          @bridge.list([
            @bridge.value("question"),
            @bridge.value("跨领域问题"),
          ]),
        ]),
      ) {
      let group_21217 : @bridge.V = item_21206
      let v_value : @bridge.V = @bridge.get(group_21217, "0")
      let v_label : @bridge.V = @bridge.get(group_21217, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        @bridge.value(""),
        v_label,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_mode.val, "append", [v_option]) |> ignore
    }
    @bridge.put(v_mode.val, "value", @bridge.value("browse")) |> ignore
    @bridge.call(v_mode_label, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value("1 · 选择资料"),
      ]),
      v_mode.val,
    ])
    |> ignore
    v_mode_content.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    let v_submitted : @bridge.V = @bridge.invoke(v_advanced.val, [
      @bridge.value("提交记录"),
      v_candidates_heading,
      v_candidates.val,
    ])
    v_no_intake.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-layer-summary"),
    ])
    @bridge.put(v_no_intake.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(v_workspace.val, "append", [
      v_mode_label,
      @bridge.invoke(v_advanced.val, [
        @bridge.value("资料范围"),
        v_filters.val,
      ]),
      v_no_intake.val,
      v_mode_content.val,
      v_submitted,
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_header,
      v_status.val,
      v_empty.val,
      v_workspace.val,
    ])
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_launch, v_panel,
    ])
    |> ignore
    v_state.val = @bridge.invoke(v_bridge_state.val, [@bridge.null_value])
    v_selected.val = @bridge.construct(@bridge.global("Set"), [])
    v_proposal_sources.val = @bridge.construct(@bridge.global("Map"), [])
    v_selection_initialized.val = @bridge.value(false)
    v_dialog.val = @bridge.null_value
    v_refresh_generation.val = @bridge.value(0)
    v_ready.val = @bridge.value(false)
    v_explorers.val = @bridge.null_value
    v_modes.val = @bridge.construct(@bridge.global("Map"), [])
    @bridge.call(v_mode.val, "addEventListener", [
      @bridge.value("change"),
      v_select_mode.val,
    ])
    |> ignore
    @bridge.call(v_launch, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.put(v_panel, "hidden", @bridge.value(false)) |> ignore
          @bridge.put(v_launch, "hidden", @bridge.value(true)) |> ignore
          @bridge.checked_method_if(v_close, "focus", []) |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_refresh.val, [])) |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(v_close, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.put(v_panel, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(v_launch, "hidden", @bridge.value(false)) |> ignore
        let v_origin : @bridge.V = @bridge.alternative(
          @bridge.alternative(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("#account-pack-tools-open"),
            ]),
            () => {
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("#town-pack-tools-open"),
              ])
            },
          ),
          () => v_launch,
        )
        @bridge.method_if(v_origin, "focus", []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_propose.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.invoke(v_open_candidate.val, [
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_proposal_sources.val, "values", []),
              ]),
            ]),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v__s_n_a_p_s_h_o_t__u_r_l.val = @bridge.value("/api/pack-bridge")
  v__c_a_n_d_i_d_a_t_e__u_r_l.val = @bridge.value("/api/pack-bridge/candidates")
  @bridge.object([
    ("packProductPath", v_pack_product_path.val),
    ("candidateDialog", v_candidate_dialog.val),
    ("installPackBridgePanel", v_install_pack_bridge_panel.val),
  ])
}
