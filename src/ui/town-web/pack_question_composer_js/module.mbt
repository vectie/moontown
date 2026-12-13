///|
/// src/ui/rabbita-town/pack_question_composer.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_question_packet : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_cross_pack_question : Ref[@bridge.V] = Ref(@bridge.missing)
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
    @bridge.put(v_node, "className", v_class_name) |> ignore
    @bridge.put(v_node, "textContent", v_text) |> ignore
    return v_node
  })
  v_field.val = @bridge.value((v_text : @bridge.V, v_control : @bridge.V) => {
    let v_label : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value("pack-candidate-field"),
    ])
    @bridge.call(v_label, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        v_text,
      ]),
      v_control,
    ])
    |> ignore
    return v_label
  })
  v_download_question_packet.val = @bridge.value((v_body : @bridge.V) => {
    let v_url : @bridge.V = @bridge.call(
      @bridge.global("URL"),
      "createObjectURL",
      [
        @bridge.construct(@bridge.global("Blob"), [
          @bridge.list([v_body]),
          @bridge.object([("type", @bridge.value("application/json"))]),
        ]),
      ],
    )
    let v_link : @bridge.V = @bridge.invoke(v_element.val, [@bridge.value("a")])
    @bridge.put(v_link, "href", v_url) |> ignore
    @bridge.put(
      v_link,
      "download",
      @bridge.value("moontown-cross-pack-question.json"),
    )
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_link,
    ])
    |> ignore
    {
      let outcome = @bridge.attempt(() => {
        @bridge.call(v_link, "click", []) |> ignore
        None
      })
      @bridge.call(v_link, "remove", []) |> ignore
      @bridge.invoke(@bridge.global("setTimeout"), [
        @bridge.value(() => {
          @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
        }),
        @bridge.value(1000),
      ])
      |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.missing
  })
  // explicit restart path. It is not uploaded, posted, or auto-accepted on import.
  v_create_cross_pack_question.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1125 : @bridge.V = arg_0
    let v_on_propose : @bridge.V = @bridge.get(group_1125, "onPropose")
    let v_resume_pending : @bridge.V = @bridge.get(group_1125, "resumePending")
    let v_get_selected : @bridge.V = @bridge.get(group_1125, "getSelected")
    let v_download : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1125, "download"),
      () => v_download_question_packet.val,
    )
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_upload : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending_import : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_open : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_import_generation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_invalidate_import : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
    v_invalidate_import.val = @bridge.value(() => {
      ({
        let prior = v_import_generation.val
        ({
          v_import_generation.val = @bridge.add(
            v_import_generation.val,
            @bridge.value(1),
          )
          v_import_generation.val
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.call(v_pending_import.val, "replaceChildren", []) |> ignore
      @bridge.put(v_upload.val, "value", @bridge.value("")) |> ignore
      @bridge.missing
    })
    v_open.val = @bridge.value(() => {
      let v_current_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_question : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_rejection : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_feedback : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_proceed : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_continued : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_rows_revision : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_live : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_close_current : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_capture : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_rows : Ref[@bridge.V] = Ref(@bridge.missing)
      v_close_current.val = @bridge.value(() => {
        ({
          v_active.val = @bridge.value(false)
          v_active.val
        })
        |> ignore
        @bridge.call(v_current_dialog.val, "close", []) |> ignore
        @bridge.missing
      })
      v_capture.val = @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.invoke(v_live.val, []))),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          v_draft.val,
          "question",
          @bridge.get(v_question.val, "value"),
        )
        |> ignore
        @bridge.put(v_draft.val, "scope", @bridge.get(v_scope.val, "value"))
        |> ignore
        @bridge.put(
          v_draft.val,
          "rejection_test",
          @bridge.get(v_rejection.val, "value"),
        )
        |> ignore
        @bridge.missing
      })
      v_render_rows.val = @bridge.value(() => {
        let v_revision : @bridge.V = {
          v_rows_revision.val = @bridge.add(
            v_rows_revision.val,
            @bridge.value(1),
          )
          v_rows_revision.val
        }
        let v_gaps : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "questionSourceGaps"),
          [v_draft.val, v_state.val],
        )
        @bridge.call(v_rows.val, "replaceChildren", []) |> ignore
        @bridge.call(@bridge.get(v_draft.val, "rows"), "forEach", [
          @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
            let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_live_row : @bridge.V = @bridge.value(() => {
              @bridge.and_then(
                @bridge.and_then(@bridge.invoke(v_live.val, []), () => {
                  @bridge.value(@bridge.equal(v_rows_revision.val, v_revision))
                }),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_draft.val, "rows"),
                        @bridge.text(v_index),
                      ),
                      v_row,
                    ),
                  )
                },
              )
            })
            v_source.val = @bridge.get(v_row, "source")
            let v_box : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("article"),
              @bridge.value("pack-layer-subject"),
            ])
            @bridge.put(
              @bridge.get(v_box, "dataset"),
              "questionRow",
              @bridge.invoke(@bridge.global("String"), [v_index]),
            )
            |> ignore
            @bridge.call(v_box, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("h3"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_source.val, "pack_id")) +
                  ": " +
                  @bridge.text(@bridge.get(v_source.val, "title")) +
                  "",
                ),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-layer-summary"),
                @bridge.get(v_source.val, "summary"),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-material-ref"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_source.val, "subject_ref")) +
                  " · " +
                  @bridge.text(@bridge.get(v_source.val, "lifecycle_state")) +
                  " · snapshot " +
                  @bridge.text(
                    @bridge.get(v_source.val, "captured_generated_at"),
                  ) +
                  " · version " +
                  @bridge.text(@bridge.get(v_source.val, "pack_version")) +
                  "",
                ),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-material-ref"),
                @bridge.value(
                  "Pack-relative evidence: " +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.call(
                        @bridge.get(v_source.val, "evidence_refs"),
                        "join",
                        [@bridge.value(", ")],
                      ),
                      () => @bridge.value("None provided"),
                    ),
                  ) +
                  "",
                ),
              ]),
            ])
            |> ignore
            let v_gap : @bridge.V = @bridge.call(v_gaps, "find", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "index"), v_index),
                )
              }),
            ])
            let v_freshness : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              if @bridge.truth(v_gap) {
                @bridge.value("pack-question-gap")
              } else {
                @bridge.value("pack-layer-summary")
              },
              if @bridge.truth(v_gap) {
                @bridge.value(
                  "Unresolved snapshot gap: " +
                  @bridge.text(@bridge.get(v_gap, "message")) +
                  "",
                )
              } else {
                @bridge.value(
                  "Inspected excerpt matches the loaded current projection.",
                )
              },
            ])
            @bridge.put(
              @bridge.get(v_freshness, "dataset"),
              "questionGap",
              if @bridge.truth(v_gap) {
                @bridge.invoke(@bridge.global("String"), [v_index])
              } else {
                @bridge.value("")
              },
            )
            |> ignore
            @bridge.call(v_box, "append", [v_freshness]) |> ignore
            if @bridge.truth(v_gap) {
              let v_reread : @bridge.V = @bridge.invoke(v_element.val, [
                @bridge.value("button"),
                @bridge.value("pack-candidate-open"),
                @bridge.value("核对最新资料"),
              ])
              @bridge.put(v_reread, "type", @bridge.value("button")) |> ignore
              @bridge.put(
                @bridge.get(v_reread, "dataset"),
                "questionRefreshSource",
                @bridge.invoke(@bridge.global("String"), [v_index]),
              )
              |> ignore
              @bridge.call(v_reread, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_live_row, [])),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.invoke(v_capture.val, []) |> ignore
                  match
                    @bridge.attempt(() => {
                      ({
                        v_draft.val = @bridge.invoke(
                          @bridge.get(bindings, "refreshQuestionSource"),
                          [v_draft.val, v_index, v_state.val],
                        )
                        v_draft.val
                      })
                      |> ignore
                      @bridge.invoke(v_render_rows.val, []) |> ignore
                      @bridge.put(
                        v_feedback.val,
                        "textContent",
                        @bridge.value(
                          "Current excerpt loaded. Its role, connection and conditions were cleared so you can review them again.",
                        ),
                      )
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(failure) => {
                      let v_error : @bridge.V = failure
                      @bridge.put(
                        v_feedback.val,
                        "textContent",
                        @bridge.get(v_error, "message"),
                      )
                      |> ignore
                    }
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.call(v_box, "append", [v_reread]) |> ignore
            }
            let v_role : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("select"),
            ])
            @bridge.put(
              @bridge.get(v_role, "dataset"),
              "questionRole",
              @bridge.invoke(@bridge.global("String"), [v_index]),
            )
            |> ignore
            for
              item_5951 in @bridge.entries(
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(""),
                        @bridge.value("Choose your interpretation"),
                      ]),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(bindings, "QUESTION_ROLES"),
                        "map",
                        [
                          @bridge.value((v_item : @bridge.V) => {
                            @bridge.list([v_item, v_item])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                ),
              ) {
              let group_5962 : @bridge.V = item_5951
              let v_value : @bridge.V = @bridge.get(group_5962, "0")
              let v_label : @bridge.V = @bridge.get(group_5962, "1")
              let v_option : @bridge.V = @bridge.invoke(v_element.val, [
                @bridge.value("option"),
                @bridge.value(""),
                v_label,
              ])
              @bridge.put(v_option, "value", v_value) |> ignore
              @bridge.call(v_role, "append", [v_option]) |> ignore
            }
            @bridge.put(v_role, "value", @bridge.get(v_row, "role")) |> ignore
            @bridge.call(v_role, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                if @bridge.truth(@bridge.invoke(v_live_row, [])) {
                  @bridge.put(v_row, "role", @bridge.get(v_role, "value"))
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            let v_connection : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("textarea"),
            ])
            let v_conditions : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("textarea"),
            ])
            @bridge.put(v_connection, "maxLength", @bridge.value(2000))
            |> ignore
            @bridge.put(v_conditions, "maxLength", @bridge.value(2000))
            |> ignore
            @bridge.put(v_connection, "value", @bridge.get(v_row, "connection"))
            |> ignore
            @bridge.put(v_conditions, "value", @bridge.get(v_row, "conditions"))
            |> ignore
            @bridge.put(
              @bridge.get(v_connection, "dataset"),
              "questionConnection",
              @bridge.invoke(@bridge.global("String"), [v_index]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_conditions, "dataset"),
              "questionConditions",
              @bridge.invoke(@bridge.global("String"), [v_index]),
            )
            |> ignore
            @bridge.call(v_connection, "addEventListener", [
              @bridge.value("input"),
              @bridge.value(() => {
                if @bridge.truth(@bridge.invoke(v_live_row, [])) {
                  @bridge.put(
                    v_row,
                    "connection",
                    @bridge.get(v_connection, "value"),
                  )
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_conditions, "addEventListener", [
              @bridge.value("input"),
              @bridge.value(() => {
                if @bridge.truth(@bridge.invoke(v_live_row, [])) {
                  @bridge.put(
                    v_row,
                    "conditions",
                    @bridge.get(v_conditions, "value"),
                  )
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            let v_remove : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("button"),
              @bridge.value("pack-candidate-open"),
              @bridge.value("移除资料"),
            ])
            @bridge.put(v_remove, "type", @bridge.value("button")) |> ignore
            @bridge.put(
              @bridge.get(v_remove, "dataset"),
              "questionRemove",
              @bridge.invoke(@bridge.global("String"), [v_index]),
            )
            |> ignore
            @bridge.call(v_remove, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.invoke(v_live_row, [])),
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.invoke(v_capture.val, []) |> ignore
                @bridge.call(@bridge.get(v_draft.val, "rows"), "splice", [
                  v_index,
                  @bridge.value(1),
                ])
                |> ignore
                @bridge.invoke(v_render_rows.val, []) |> ignore
                @bridge.put(
                  v_feedback.val,
                  "textContent",
                  @bridge.value(
                    "Observation explicitly removed from this question.",
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_box, "append", [
              @bridge.invoke(v_field.val, [
                @bridge.value("与问题的关系"),
                v_role,
              ]),
              @bridge.invoke(v_field.val, [
                @bridge.value("与问题有什么关系？"),
                v_connection,
              ]),
              @bridge.invoke(v_field.val, [
                @bridge.value(
                  "日期、人群或适用条件（不清楚则填未知）",
                ),
                v_conditions,
              ]),
              v_remove,
            ])
            |> ignore
            @bridge.call(v_rows.val, "append", [v_box]) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.put(
          v_proceed.val,
          "disabled",
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_gaps, "length"),
                @bridge.value(0),
                ">",
              ),
            ),
            () => v_continued.val,
          ),
        )
        |> ignore
        let v_packs : @bridge.V = @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(@bridge.get(v_draft.val, "rows"), "map", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.get(@bridge.get(v_row, "source"), "pack_id")
              }),
            ]),
          ]),
          "size",
        )
        @bridge.put(
          v_feedback.val,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.get(@bridge.get(v_draft.val, "rows"), "length"),
            ) +
            " observation(s) from " +
            @bridge.text(v_packs) +
            " pack(s) · " +
            @bridge.text(@bridge.get(v_gaps, "length")) +
            " unresolved snapshot gap(s). At least two packs are required.",
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_draft.val, "rows"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_rows.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-layer-empty"),
              @bridge.value(
                "Select proposal sources in Pack layers, then reopen this composer to add them.",
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
      if @bridge.truth(@bridge.invoke(v_resume_pending, [])) {
        return @bridge.missing
      }
      if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
        return @bridge.missing
      }
      @bridge.method_if(v_dialog.val, "remove", []) |> ignore
      ({
        v_dialog.val = @bridge.invoke(v_element.val, [
          @bridge.value("dialog"),
          @bridge.value("pack-candidate-dialog pack-question-dialog"),
        ])
        v_dialog.val
      })
      |> ignore
      v_current_dialog.val = v_dialog.val
      let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        @bridge.value("Compose a cross-pack question"),
      ])
      @bridge.put(v_heading, "id", @bridge.value("pack-cross-question-title"))
      |> ignore
      @bridge.call(v_dialog.val, "setAttribute", [
        @bridge.value("aria-labelledby"),
        @bridge.get(v_heading, "id"),
      ])
      |> ignore
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("pack-candidate-form"),
      ])
      v_question.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
      v_scope.val = @bridge.invoke(v_element.val, [@bridge.value("textarea")])
      v_rejection.val = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_question.val, "maxLength", @bridge.value(140)) |> ignore
      @bridge.put(v_scope.val, "maxLength", @bridge.value(2000)) |> ignore
      @bridge.put(v_rejection.val, "maxLength", @bridge.value(2000)) |> ignore
      @bridge.put(v_question.val, "value", @bridge.get(v_draft.val, "question"))
      |> ignore
      @bridge.put(v_scope.val, "value", @bridge.get(v_draft.val, "scope"))
      |> ignore
      @bridge.put(
        v_rejection.val,
        "value",
        @bridge.get(v_draft.val, "rejection_test"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_question.val, "dataset"),
        "questionText",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_scope.val, "dataset"),
        "questionScope",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_rejection.val, "dataset"),
        "questionRejection",
        @bridge.value("true"),
      )
      |> ignore
      v_rows.val = @bridge.invoke(v_element.val, [
        @bridge.value("section"),
        @bridge.value("pack-question-rows"),
      ])
      v_feedback.val = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("pack-candidate-form-status"),
      ])
      @bridge.call(v_feedback.val, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      v_close.val = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-dialog-close"),
        @bridge.value("保留并关闭"),
      ])
      @bridge.put(v_close.val, "type", @bridge.value("button")) |> ignore
      let v_save : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-candidate-open"),
        @bridge.value("下载草稿"),
      ])
      @bridge.put(v_save, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        @bridge.get(v_save, "dataset"),
        "questionExport",
        @bridge.value("true"),
      )
      |> ignore
      v_proceed.val = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-candidate-submit"),
        @bridge.value("整理为建议"),
      ])
      @bridge.put(v_proceed.val, "type", @bridge.value("submit")) |> ignore
      @bridge.put(
        @bridge.get(v_proceed.val, "dataset"),
        "questionContinue",
        @bridge.value("true"),
      )
      |> ignore
      v_continued.val = @bridge.value(false)
      v_active.val = @bridge.value(true)
      v_rows_revision.val = @bridge.value(0)
      v_live.val = @bridge.value(() => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(v_active.val, () => {
              @bridge.value(@bridge.equal(v_dialog.val, v_current_dialog.val))
            }),
            () => @bridge.get(v_current_dialog.val, "open"),
          ),
          () => @bridge.value(!@bridge.truth(v_continued.val)),
        )
      })
      ({
        v_update_open.val = @bridge.value(() => {
          if @bridge.truth(@bridge.invoke(v_live.val, [])) {
            @bridge.invoke(v_capture.val, []) |> ignore
            @bridge.invoke(v_render_rows.val, []) |> ignore
          }
          @bridge.missing
        })
        v_update_open.val
      })
      |> ignore
      @bridge.call(v_close.val, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.invoke(v_live.val, [])) {
            @bridge.invoke(v_capture.val, []) |> ignore
            @bridge.invoke(v_close_current.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_current_dialog.val, "addEventListener", [
        @bridge.value("cancel"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.invoke(v_live.val, [])) {
            @bridge.invoke(v_capture.val, []) |> ignore
            @bridge.invoke(v_close_current.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_current_dialog.val, "addEventListener", [
        @bridge.value("close"),
        @bridge.value(() => {
          ({
            v_active.val = @bridge.value(false)
            v_active.val
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_save, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.invoke(v_live.val, []))),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_capture.val, []) |> ignore
          match
            @bridge.attempt(() => {
              @bridge.invoke(v_download, [
                @bridge.invoke(
                  @bridge.get(bindings, "serializeQuestionDraft"),
                  [v_draft.val],
                ),
              ])
              |> ignore
              @bridge.put(
                v_feedback.val,
                "textContent",
                @bridge.value(
                  "Question packet downloaded with historical excerpts and your notes. Re-import checks current sources before intake.",
                ),
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                v_feedback.val,
                "textContent",
                @bridge.get(v_error, "message"),
              )
              |> ignore
            }
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.invoke(v_live.val, []))),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_capture.val, []) |> ignore
          match
            @bridge.attempt(() => {
              let v_prepared : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "prepareCrossPackQuestion"),
                [v_draft.val, v_state.val],
              )
              @bridge.invoke(v_close_current.val, []) |> ignore
              @bridge.invoke(v_on_propose, [v_prepared]) |> ignore
              ({
                v_continued.val = @bridge.value(true)
                v_continued.val
              })
              |> ignore
              @bridge.put(v_proceed.val, "disabled", @bridge.value(true))
              |> ignore
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Question copied into an editable intake candidate. Only its explicit Submit sends it; inspect Candidate flow before creating another copy.",
                ),
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                v_feedback.val,
                "textContent",
                @bridge.get(v_error, "message"),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_current_dialog.val, "open")),
                  ),
                ) {
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.get(v_error, "message"),
                )
                |> ignore
                @bridge.invoke(v_open.val, []) |> ignore
              }
            }
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_form, "append", [
        v_heading,
        v_close.val,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("pack-layer-summary"),
          @bridge.value(
            "Supporting, challenging and contextual are your labels. Different dates or conditions may explain apparent differences. No consensus, contradiction or accepted Book knowledge is inferred.",
          ),
        ]),
        @bridge.invoke(v_field.val, [
          @bridge.value("你想研究什么问题？"),
          v_question.val,
        ]),
        @bridge.invoke(v_field.val, [
          @bridge.value("范围与理由"),
          v_scope.val,
        ]),
        v_rows.val,
        @bridge.invoke(v_field.val, [
          @bridge.value("什么证据会推翻这个想法？"),
          v_rejection.val,
        ]),
        v_feedback.val,
        v_save,
        v_proceed.val,
      ])
      |> ignore
      @bridge.call(v_dialog.val, "append", [v_form]) |> ignore
      @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
        v_dialog.val,
      ])
      |> ignore
      @bridge.invoke(v_render_rows.val, []) |> ignore
      @bridge.call(v_dialog.val, "showModal", []) |> ignore
      @bridge.missing
    })
    let v_section : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-question-section"),
    ])
    @bridge.put(
      @bridge.get(v_section, "dataset"),
      "crossPackQuestion",
      @bridge.value("true"),
    )
    |> ignore
    let v_launch : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("整理跨领域问题"),
    ])
    @bridge.put(v_launch, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_launch, "dataset"),
      "questionLaunch",
      @bridge.value("true"),
    )
    |> ignore
    let v_hint : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-layer-summary"),
      @bridge.value(
        "先在“浏览资料”中选择至少两个领域的资料，再整理一个待审阅的问题。",
      ),
    ])
    v_status.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-candidate-form-status"),
    ])
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    v_upload.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_upload.val, "type", @bridge.value("file")) |> ignore
    @bridge.put(v_upload.val, "accept", @bridge.value(".json,application/json"))
    |> ignore
    @bridge.put(
      @bridge.get(v_upload.val, "dataset"),
      "questionImport",
      @bridge.value("true"),
    )
    |> ignore
    v_pending_import.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    let v_portable : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("town-advanced"),
    ])
    @bridge.call(v_portable, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("高级 · 恢复问题草稿"),
      ]),
      @bridge.invoke(v_field.val, [
        @bridge.value("载入已下载的草稿"),
        v_upload.val,
      ]),
    ])
    |> ignore
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("跨领域问题"),
      ]),
      v_hint,
      v_launch,
      v_portable,
      v_pending_import.val,
      v_status.val,
    ])
    |> ignore
    v_draft.val = @bridge.invoke(@bridge.get(bindings, "newQuestionDraft"), [])
    v_state.val = @bridge.null_value
    v_dialog.val = @bridge.null_value
    v_update_open.val = @bridge.null_value
    v_import_generation.val = @bridge.value(0)
    @bridge.call(v_launch, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.invoke(v_resume_pending, [])) {
          return @bridge.missing
        }
        if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
          return @bridge.missing
        }
        @bridge.invoke(v_invalidate_import.val, []) |> ignore
        match
          @bridge.attempt(() => {
            ({
              v_draft.val = @bridge.invoke(
                @bridge.get(bindings, "appendQuestionSources"),
                [v_draft.val, @bridge.invoke(v_get_selected, [])],
              )
              v_draft.val
            })
            |> ignore
            @bridge.invoke(v_open.val, []) |> ignore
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
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_upload.val, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_file : @bridge.V = @bridge.get(
            @bridge.get(v_upload.val, "files"),
            @bridge.text(@bridge.value(0)),
          )
          @bridge.checked_invoke(v_invalidate_import.val, []) |> ignore
          let v_generation : @bridge.V = v_import_generation.val
          if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
            return @bridge.missing
          }
          if @bridge.truth(@bridge.checked_invoke(v_resume_pending, [])) {
            @bridge.put(v_upload.val, "value", @bridge.value("")) |> ignore
            return @bridge.missing
          }
          if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Close the current question before importing a replacement.",
              ),
            )
            |> ignore
            return @bridge.missing
          }
          {
            defer (if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_generation, v_import_generation.val),
                ),
              ) {
              @bridge.put(v_upload.val, "value", @bridge.value("")) |> ignore
            })
            match
              @bridge.attempt_async(() => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_file, "size"),
                        @bridge.get(bindings, "QUESTION_PACKET_LIMIT"),
                        ">",
                      ),
                    ),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_invoke(@bridge.global("Error"), [
                        @bridge.value(
                          "Choose a question JSON file no larger than 128 KiB.",
                        ),
                      ]),
                    ),
                  )
                }
                let v_incoming : @bridge.V = @bridge.checked_invoke(
                  @bridge.get(bindings, "parseQuestionDraft"),
                  [@bridge.resolve(@bridge.checked_call(v_file, "text", []))],
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(v_generation, v_import_generation.val),
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                @bridge.checked_call(v_pending_import.val, "replaceChildren", [
                  @bridge.checked_invoke(v_element.val, [
                    @bridge.value("p"),
                    @bridge.value("pack-layer-summary"),
                    @bridge.value(
                      "Loaded " +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_incoming, "rows"), "length"),
                      ) +
                      " historical observation(s). Replacing affects only the unsent local question. Download that question first if you need it.",
                    ),
                  ]),
                ])
                |> ignore
                let v_replace : @bridge.V = @bridge.checked_invoke(
                  v_element.val,
                  [
                    @bridge.value("button"),
                    @bridge.value("pack-candidate-open"),
                    @bridge.value("替换本页草稿"),
                  ],
                )
                @bridge.put(v_replace, "type", @bridge.value("button"))
                |> ignore
                @bridge.put(
                  @bridge.get(v_replace, "dataset"),
                  "questionReplace",
                  @bridge.value("true"),
                )
                |> ignore
                @bridge.checked_call(v_replace, "addEventListener", [
                  @bridge.value("click"),
                  @bridge.value(() => {
                    if @bridge.truth(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(
                              v_generation,
                              v_import_generation.val,
                            ),
                          ),
                          () => @bridge.get(v_dialog.val, "open"),
                        ),
                      ) {
                      return @bridge.missing
                    }
                    if @bridge.truth(@bridge.invoke(v_resume_pending, [])) {
                      return @bridge.missing
                    }
                    @bridge.invoke(v_invalidate_import.val, []) |> ignore
                    ({
                      v_draft.val = v_incoming
                      v_draft.val
                    })
                    |> ignore
                    @bridge.method_if(v_dialog.val, "close", []) |> ignore
                    @bridge.invoke(v_open.val, []) |> ignore
                    @bridge.put(
                      v_status.val,
                      "textContent",
                      @bridge.value(
                        "Imported as an untrusted draft. Missing, incompatible or changed observations remain visible and block intake.",
                      ),
                    )
                    |> ignore
                    @bridge.missing
                  }),
                ])
                |> ignore
                let v_cancel : @bridge.V = @bridge.checked_invoke(
                  v_element.val,
                  [
                    @bridge.value("button"),
                    @bridge.value("pack-candidate-open"),
                    @bridge.value("取消导入"),
                  ],
                )
                @bridge.put(v_cancel, "type", @bridge.value("button")) |> ignore
                @bridge.checked_call(v_cancel, "addEventListener", [
                  @bridge.value("click"),
                  @bridge.value(() => {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_generation, v_import_generation.val),
                        ),
                      ) {
                      @bridge.invoke(v_invalidate_import.val, []) |> ignore
                    }
                    @bridge.missing
                  }),
                ])
                |> ignore
                @bridge.checked_call(v_pending_import.val, "append", [
                  v_replace, v_cancel,
                ])
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_generation, v_import_generation.val),
                    ),
                  ) {
                  @bridge.checked_call(
                    v_pending_import.val,
                    "replaceChildren",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.get(v_error, "message"),
                  )
                  |> ignore
                }
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    return @bridge.object([
      ("section", v_section),
      (
        "refresh",
        @bridge.value((v_next_state : @bridge.V) => {
          ({
            v_state.val = v_next_state
            v_state.val
          })
          |> ignore
          @bridge.invoke_if(v_update_open.val, []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  @bridge.object([
    ("downloadQuestionPacket", v_download_question_packet.val),
    ("createCrossPackQuestion", v_create_cross_pack_question.val),
  ])
}
