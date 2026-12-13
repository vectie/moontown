///|
/// src/ui/rabbita-town/pack_observation_review.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_observation_changes : Ref[@bridge.V] = Ref(@bridge.missing)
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
  v_field.val = @bridge.value((v_label : @bridge.V, v_control : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value("pack-candidate-field"),
    ])
    @bridge.call(v_node, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        v_label,
      ]),
      v_control,
    ])
    |> ignore
    return v_node
  })
  v_download_file.val = @bridge.value((v_body : @bridge.V, v_name : @bridge.V) => {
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
    @bridge.put(v_link, "download", v_name) |> ignore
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
  v_create_observation_changes.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_885 : @bridge.V = arg_0
    let v_on_propose : @bridge.V = @bridge.get(group_885, "onPropose")
    let v_resume_pending : @bridge.V = @bridge.get(group_885, "resumePending")
    let v_download : @bridge.V = @bridge.defaulted(
      @bridge.get(group_885, "download"),
      () => v_download_file.val,
    )
    let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_capture : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_upload : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_preview : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_summary : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_search : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_filter : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_proceed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_report : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_revision : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_import_generation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page_size : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_invalidate_import : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_adopt : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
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
      @bridge.call(v_preview.val, "replaceChildren", []) |> ignore
      @bridge.put(v_upload.val, "value", @bridge.value("")) |> ignore
      @bridge.missing
    })
    v_adopt.val = @bridge.value((v_value : @bridge.V) => {
      ({
        v_baseline.val = v_value
        v_baseline.val
      })
      |> ignore
      @bridge.call(v_selected.val, "clear", []) |> ignore
      ({
        v_page.val = @bridge.value(0)
        v_page.val
      })
      |> ignore
      @bridge.put(v_label.val, "value", @bridge.get(v_value, "label")) |> ignore
      @bridge.invoke(v_invalidate_import.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.missing
    })
    v_update_button.val = @bridge.value(() => {
      @bridge.put(
        v_proceed.val,
        "disabled",
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_selected.val, "size"))),
          () => @bridge.value(!@bridge.truth(v_comparison.val)),
        ),
      )
      |> ignore
      @bridge.put(
        v_proceed.val,
        "textContent",
        if @bridge.truth(@bridge.get(v_selected.val, "size")) {
          @bridge.value(
            "整理问题 · " +
            @bridge.text(@bridge.get(v_selected.val, "size")) +
            " 项变化",
          )
        } else {
          @bridge.value("整理变化")
        },
      )
      |> ignore
      @bridge.missing
    })
    v_render.val = @bridge.value(() => {
      let v_rendered : @bridge.V = {
        v_revision.val = @bridge.add(v_revision.val, @bridge.value(1))
        v_revision.val
      }
      @bridge.call(v_rows.val, "replaceChildren", []) |> ignore
      ({
        v_comparison.val = @bridge.null_value
        v_comparison.val
      })
      |> ignore
      @bridge.put(
        v_save.val,
        "disabled",
        @bridge.value(!@bridge.truth(v_baseline.val)),
      )
      |> ignore
      @bridge.put(v_report.val, "disabled", @bridge.value(true)) |> ignore
      @bridge.put(
        v_capture.val,
        "textContent",
        if @bridge.truth(v_baseline.val) {
          @bridge.value("更新对比点")
        } else {
          @bridge.value("保存当前对比点")
        },
      )
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_baseline.val))) {
        @bridge.put(
          v_summary.val,
          "textContent",
          @bridge.value(
            "No baseline retained yet. Save selected layers, or import a baseline from an earlier visit.",
          ),
        )
        |> ignore
        @bridge.put(
          v_previous.val,
          "disabled",
          @bridge.put(v_next.val, "disabled", @bridge.value(true)),
        )
        |> ignore
        @bridge.put(v_page_status.val, "textContent", @bridge.value(""))
        |> ignore
        @bridge.invoke(v_update_button.val, []) |> ignore
        return @bridge.missing
      }
      match
        @bridge.attempt(() => {
          ({
            v_comparison.val = @bridge.invoke(
              @bridge.get(bindings, "compareObservationBaseline"),
              [v_baseline.val, v_state.val],
            )
            v_comparison.val
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.call(v_selected.val, "clear", []) |> ignore
          @bridge.put(
            v_summary.val,
            "textContent",
            @bridge.value(
              "Comparison unavailable: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            v_previous.val,
            "disabled",
            @bridge.put(v_next.val, "disabled", @bridge.value(true)),
          )
          |> ignore
          @bridge.put(v_page_status.val, "textContent", @bridge.value(""))
          |> ignore
          @bridge.invoke(v_update_button.val, []) |> ignore
          return @bridge.missing
        }
      }
      @bridge.put(v_report.val, "disabled", @bridge.value(false)) |> ignore
      let v_counts : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for item_4973 in @bridge.entries(@bridge.get(v_comparison.val, "rows")) {
        let v_row : @bridge.V = item_4973
        @bridge.call(v_counts, "set", [
          @bridge.get(v_row, "status"),
          @bridge.add(
            @bridge.alternative(
              @bridge.call(v_counts, "get", [@bridge.get(v_row, "status")]),
              () => @bridge.value(0),
            ),
            @bridge.value(1),
          ),
        ])
        |> ignore
      }
      @bridge.put(
        v_summary.val,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_baseline.val, "label")) +
          " · saved " +
          @bridge.text(@bridge.get(v_baseline.val, "saved_at")) +
          " · scope: " +
          @bridge.text(
            @bridge.call(
              @bridge.get(v_comparison.val, "scope_pack_ids"),
              "join",
              [@bridge.value(", ")],
            ),
          ) +
          " · " +
          @bridge.text(
            @bridge.alternative(
              @bridge.call(v_counts, "get", [@bridge.value("changed")]),
              () => @bridge.value(0),
            ),
          ) +
          " changed · " +
          @bridge.text(
            @bridge.alternative(
              @bridge.call(v_counts, "get", [@bridge.value("newly-projected")]),
              () => @bridge.value(0),
            ),
          ) +
          " new · " +
          @bridge.text(
            @bridge.alternative(
              @bridge.call(v_counts, "get", [
                @bridge.value("no-longer-projected"),
              ]),
              () => @bridge.value(0),
            ),
          ) +
          " no longer projected · " +
          @bridge.text(
            @bridge.alternative(
              @bridge.call(v_counts, "get", [@bridge.value("unchanged")]),
              () => @bridge.value(0),
            ),
          ) +
          " unchanged · " +
          @bridge.text(
            @bridge.get(@bridge.get(v_comparison.val, "gaps"), "length"),
          ) +
          " unavailable pack(s)",
        ),
      )
      |> ignore
      for item_5434 in @bridge.entries(@bridge.get(v_comparison.val, "gaps")) {
        let v_gap : @bridge.V = item_5434
        @bridge.call(v_rows.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("pack-question-gap"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_gap, "pack_id")) +
              ": " +
              @bridge.text(@bridge.get(v_gap, "message")) +
              " Historical observations are retained in the baseline; this is not a no-change result.",
            ),
          ]),
        ])
        |> ignore
      }
      let v_query : @bridge.V = @bridge.call(
        @bridge.call(@bridge.get(v_search.val, "value"), "trim", []),
        "toLowerCase",
        [],
      )
      let v_matching : @bridge.V = @bridge.call(
        @bridge.get(v_comparison.val, "rows"),
        "filter",
        [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.and_then(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_filter.val, "value"),
                      @bridge.value("changes"),
                    ),
                  ),
                ) {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_row, "status"),
                    @bridge.value("unchanged"),
                  ),
                )
              } else {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, "status"),
                    @bridge.get(v_filter.val, "value"),
                  ),
                )
              },
              () => {
                @bridge.alternative(@bridge.value(!@bridge.truth(v_query)), () => {
                  @bridge.call(
                    @bridge.call(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.list([
                          @bridge.get(v_row, "before"),
                          @bridge.get(v_row, "after"),
                        ]),
                      ]),
                      "toLowerCase",
                      [],
                    ),
                    "includes",
                    [v_query],
                  )
                })
              },
            )
          }),
        ],
      )
      ({
        v_page.val = @bridge.call(@bridge.global("Math"), "min", [
          v_page.val,
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_matching, "length")) /
                    @bridge.number(v_page_size.val),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ]),
        ])
        v_page.val
      })
      |> ignore
      @bridge.put(
        v_previous.val,
        "disabled",
        @bridge.value(@bridge.equal(v_page.val, @bridge.value(0))),
      )
      |> ignore
      @bridge.put(
        v_next.val,
        "disabled",
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(@bridge.add(v_page.val, @bridge.value(1))) *
              @bridge.number(v_page_size.val),
            ),
            @bridge.get(v_matching, "length"),
            ">=",
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_page_status.val,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_matching, "length")) {
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_page.val) * @bridge.number(v_page_size.val),
                ),
                @bridge.value(1),
              )
            } else {
              @bridge.value(0)
            },
          ) +
          "–" +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(
                @bridge.number(@bridge.add(v_page.val, @bridge.value(1))) *
                @bridge.number(v_page_size.val),
              ),
              @bridge.get(v_matching, "length"),
            ]),
          ) +
          " of " +
          @bridge.text(@bridge.get(v_matching, "length")) +
          "",
        ),
      )
      |> ignore
      for
        item_6248 in @bridge.entries(
          @bridge.call(v_matching, "slice", [
            @bridge.value(
              @bridge.number(v_page.val) * @bridge.number(v_page_size.val),
            ),
            @bridge.value(
              @bridge.number(@bridge.add(v_page.val, @bridge.value(1))) *
              @bridge.number(v_page_size.val),
            ),
          ]),
        ) {
        let v_row : @bridge.V = item_6248
        let v_source : @bridge.V = @bridge.alternative(
          @bridge.get(v_row, "after"),
          () => @bridge.get(v_row, "before"),
        )
        let v_card : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value("pack-layer-subject"),
        ])
        @bridge.put(
          @bridge.get(v_card, "dataset"),
          "observationRow",
          @bridge.get(v_row, "key"),
        )
        |> ignore
        @bridge.call(v_card, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("h4"),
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
            @bridge.value("pack-material-ref"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_row, "status")) +
              " · " +
              @bridge.text(@bridge.get(v_source, "subject_ref")) +
              "",
            ),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.get(@bridge.get(v_row, "changed_fields"), "length"),
          ) {
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Changed fields: " +
                @bridge.text(
                  @bridge.call(@bridge.get(v_row, "changed_fields"), "join", [
                    @bridge.value(", "),
                  ]),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        for
          item_6738 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("Before"),
                @bridge.get(v_row, "before"),
              ]),
              @bridge.list([
                @bridge.value("Current"),
                @bridge.get(v_row, "after"),
              ]),
            ]),
          ) {
          let group_6749 : @bridge.V = item_6738
          let v_name : @bridge.V = @bridge.get(group_6749, "0")
          let v_snapshot : @bridge.V = @bridge.get(group_6749, "1")
          let v_box : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("section"),
            @bridge.value("pack-observation-excerpt"),
          ])
          @bridge.call(v_box, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              v_name,
            ]),
          ])
          |> ignore
          if @bridge.truth(v_snapshot) {
            @bridge.call(v_box, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.get(v_snapshot, "title"),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.get(v_snapshot, "summary"),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-material-ref"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_snapshot, "schema_id")) +
                  " · " +
                  @bridge.text(@bridge.get(v_snapshot, "lifecycle_state")) +
                  " · version " +
                  @bridge.text(@bridge.get(v_snapshot, "pack_version")) +
                  " · published " +
                  @bridge.text(@bridge.get(v_snapshot, "captured_generated_at")) +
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
                        @bridge.get(v_snapshot, "evidence_refs"),
                        "join",
                        [@bridge.value(", ")],
                      ),
                      () => @bridge.value("None"),
                    ),
                  ) +
                  "",
                ),
              ]),
            ])
            |> ignore
          } else {
            @bridge.call(v_box, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_name, @bridge.value("Before")),
                    ),
                  ) {
                  @bridge.value("Not present in the saved projection.")
                } else {
                  @bridge.value(
                    "Not present in this current projection. This does not prove the source or knowledge was deleted.",
                  )
                },
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_card, "append", [v_box]) |> ignore
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("changed"),
                @bridge.value("newly-projected"),
              ]),
              "includes",
              [@bridge.get(v_row, "status")],
            ),
          ) {
          let v_choose : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_choose, "type", @bridge.value("checkbox")) |> ignore
          @bridge.put(
            v_choose,
            "checked",
            @bridge.call(v_selected.val, "has", [@bridge.get(v_row, "key")]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_choose, "dataset"),
            "observationChoose",
            @bridge.get(v_row, "key"),
          )
          |> ignore
          @bridge.call(v_choose, "addEventListener", [
            @bridge.value("change"),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(!@bridge.equal(v_revision.val, v_rendered)),
                ) {
                return @bridge.missing
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_choose, "checked")),
                  ),
                ) {
                @bridge.call(v_selected.val, "delete", [
                  @bridge.get(v_row, "key"),
                ])
                |> ignore
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_selected.val, "size"),
                      @bridge.get(
                        @bridge.get(bindings, "BASELINE_LIMITS"),
                        "selected",
                      ),
                      "<",
                    ),
                  ),
                ) {
                @bridge.call(v_selected.val, "add", [@bridge.get(v_row, "key")])
                |> ignore
              } else {
                @bridge.put(v_choose, "checked", @bridge.value(false)) |> ignore
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.value(
                    "Choose at most twelve observations for one candidate.",
                  ),
                )
                |> ignore
              }
              @bridge.invoke(v_update_button.val, []) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_field.val, [
              @bridge.value("引用这份资料及变化"),
              v_choose,
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_rows.val, "append", [v_card]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_matching, "length"))),
        ) {
        @bridge.call(v_rows.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("pack-layer-empty"),
            if @bridge.truth(
                @bridge.get(@bridge.get(v_comparison.val, "gaps"), "length"),
              ) {
              @bridge.value(
                "No matching comparable observations. Unavailable packs above still require attention.",
              )
            } else {
              @bridge.value("No observations match this view.")
            },
          ]),
        ])
        |> ignore
      }
      @bridge.invoke(v_update_button.val, []) |> ignore
      @bridge.missing
    })
    let v_section : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-observation-section"),
    ])
    @bridge.put(
      @bridge.get(v_section, "dataset"),
      "observationChanges",
      @bridge.value("true"),
    )
    |> ignore
    v_label.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_label.val, "maxLength", @bridge.value(140)) |> ignore
    @bridge.put(v_label.val, "value", @bridge.value("My observation baseline"))
    |> ignore
    @bridge.put(
      @bridge.get(v_label.val, "dataset"),
      "observationLabel",
      @bridge.value("true"),
    )
    |> ignore
    v_capture.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("保存当前对比点"),
    ])
    @bridge.put(v_capture.val, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_capture.val, "dataset"),
      "observationCapture",
      @bridge.value("true"),
    )
    |> ignore
    v_save.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("下载对比点"),
    ])
    @bridge.put(v_save.val, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_save.val, "dataset"),
      "observationExport",
      @bridge.value("true"),
    )
    |> ignore
    v_upload.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_upload.val, "type", @bridge.value("file")) |> ignore
    @bridge.put(v_upload.val, "accept", @bridge.value(".json,application/json"))
    |> ignore
    @bridge.put(
      @bridge.get(v_upload.val, "dataset"),
      "observationImport",
      @bridge.value("true"),
    )
    |> ignore
    v_preview.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    v_summary.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-layer-summary"),
    ])
    v_rows.val = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("pack-observation-rows"),
    ])
    v_search.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_search.val, "type", @bridge.value("search")) |> ignore
    @bridge.put(
      @bridge.get(v_search.val, "dataset"),
      "observationSearch",
      @bridge.value("true"),
    )
    |> ignore
    v_filter.val = @bridge.invoke(v_element.val, [@bridge.value("select")])
    @bridge.put(
      @bridge.get(v_filter.val, "dataset"),
      "observationFilter",
      @bridge.value("true"),
    )
    |> ignore
    for
      item_1908 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("changes"),
            @bridge.value("All changed observations"),
          ]),
          @bridge.list([
            @bridge.value("changed"),
            @bridge.value("Changed fields"),
          ]),
          @bridge.list([
            @bridge.value("newly-projected"),
            @bridge.value("Newly projected"),
          ]),
          @bridge.list([
            @bridge.value("no-longer-projected"),
            @bridge.value("No longer projected"),
          ]),
          @bridge.list([@bridge.value("unchanged"), @bridge.value("Unchanged")]),
        ]),
      ) {
      let group_1919 : @bridge.V = item_1908
      let v_value : @bridge.V = @bridge.get(group_1919, "0")
      let v_name : @bridge.V = @bridge.get(group_1919, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        @bridge.value(""),
        v_name,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_filter.val, "append", [v_option]) |> ignore
    }
    @bridge.put(v_filter.val, "value", @bridge.value("changes")) |> ignore
    v_previous.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("上一页"),
    ])
    v_next.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("下一页"),
    ])
    @bridge.put(
      v_previous.val,
      "type",
      @bridge.put(v_next.val, "type", @bridge.value("button")),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_previous.val, "dataset"),
      "observationPrevious",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_next.val, "dataset"),
      "observationNext",
      @bridge.value("true"),
    )
    |> ignore
    v_page_status.val = @bridge.invoke(v_element.val, [@bridge.value("span")])
    let v_pages : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("pack-layer-actions"),
    ])
    @bridge.call(v_pages, "append", [
      v_previous.val,
      v_page_status.val,
      v_next.val,
    ])
    |> ignore
    v_proceed.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-submit"),
      @bridge.value("整理变化"),
    ])
    @bridge.put(v_proceed.val, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_proceed.val, "dataset"),
      "observationContinue",
      @bridge.value("true"),
    )
    |> ignore
    v_report.val = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("pack-candidate-open"),
      @bridge.value("导出对比"),
    ])
    @bridge.put(v_report.val, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_report.val, "dataset"),
      "observationReport",
      @bridge.value("true"),
    )
    |> ignore
    v_status.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("pack-candidate-form-status"),
    ])
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_settings : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("town-advanced"),
    ])
    @bridge.call(v_settings, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("高级 · 对比设置与导出"),
      ]),
      @bridge.invoke(v_field.val, [
        @bridge.value("对比点名称"),
        v_label.val,
      ]),
      v_save.val,
      v_report.val,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("pack-layer-summary"),
        @bridge.value(
          "A saved baseline keeps its original pack scope when layer filters change. Download the baseline to resume after leaving this page.",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("查看资料变化"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("pack-layer-summary"),
        @bridge.value(
          "保存当前资料作对比，或载入上次文件。这是手动对比，不会后台监测或自动发送。",
        ),
      ]),
      v_capture.val,
      @bridge.invoke(v_field.val, [
        @bridge.value("载入上次保存的对比文件"),
        v_upload.val,
      ]),
      v_settings,
      v_preview.val,
      v_summary.val,
      @bridge.invoke(v_field.val, [@bridge.value("搜索资料"), v_search.val]),
      @bridge.invoke(v_field.val, [@bridge.value("Show"), v_filter.val]),
      v_rows.val,
      v_pages,
      v_proceed.val,
      v_status.val,
    ])
    |> ignore
    v_baseline.val = @bridge.null_value
    v_state.val = @bridge.null_value
    let mut v_selected_packs : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [],
    )
    v_comparison.val = @bridge.null_value
    v_page.val = @bridge.value(0)
    v_revision.val = @bridge.value(0)
    v_import_generation.val = @bridge.value(0)
    v_selected.val = @bridge.construct(@bridge.global("Set"), [])
    v_page_size.val = @bridge.value(20)
    @bridge.call(v_capture.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        match
          @bridge.attempt(() => {
            let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
            v_value.val = @bridge.invoke(
              @bridge.get(bindings, "captureObservationBaseline"),
              [v_state.val, v_selected_packs, @bridge.get(v_label.val, "value")],
            )
            @bridge.invoke(v_download, [
              @bridge.invoke(
                @bridge.get(bindings, "serializeObservationBaseline"),
                [v_value.val],
              ),
              @bridge.value("moontown-observation-baseline.json"),
            ])
            |> ignore
            @bridge.invoke(v_adopt.val, [v_value.val]) |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Baseline retained and download requested. Keep the file to compare after a page restart.",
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
    @bridge.call(v_save.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_baseline.val))) {
          return @bridge.missing
        }
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_download, [
              @bridge.invoke(
                @bridge.get(bindings, "serializeObservationBaseline"),
                [v_baseline.val],
              ),
              @bridge.value("moontown-observation-baseline.json"),
            ])
            |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value("Baseline download requested."),
            )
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
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_report.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_baseline.val))) {
          return @bridge.missing
        }
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_download, [
              @bridge.add(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.invoke(
                    @bridge.get(bindings, "compareObservationBaseline"),
                    [v_baseline.val, v_state.val],
                  ),
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
                @bridge.value("\n"),
              ),
              @bridge.value("moontown-observation-comparison.json"),
            ])
            |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Comparison download requested, including before/after snapshots and unavailable-pack gaps.",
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
          let v_generation : @bridge.V = {
            v_import_generation.val = @bridge.add(
              v_import_generation.val,
              @bridge.value(1),
            )
            v_import_generation.val
          }
          @bridge.checked_call(v_preview.val, "replaceChildren", []) |> ignore
          let v_file : @bridge.V = @bridge.get(
            @bridge.get(v_upload.val, "files"),
            @bridge.text(@bridge.value(0)),
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
            return @bridge.missing
          }
          match
            @bridge.attempt_async(() => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_file, "size"),
                      @bridge.get(
                        @bridge.get(bindings, "BASELINE_LIMITS"),
                        "bytes",
                      ),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.value(
                        "Choose a baseline JSON file no larger than 1 MiB.",
                      ),
                    ]),
                  ),
                )
              }
              let v_value : @bridge.V = @bridge.checked_invoke(
                @bridge.get(bindings, "parseObservationBaseline"),
                [@bridge.resolve(@bridge.checked_call(v_file, "text", []))],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(v_generation, v_import_generation.val),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_replace : @bridge.V = @bridge.checked_invoke(
                v_element.val,
                [
                  @bridge.value("button"),
                  @bridge.value("pack-candidate-open"),
                  @bridge.value("使用此对比点"),
                ],
              )
              @bridge.put(v_replace, "type", @bridge.value("button")) |> ignore
              @bridge.put(
                @bridge.get(v_replace, "dataset"),
                "observationAcceptImport",
                @bridge.value("true"),
              )
              |> ignore
              let v_cancel : @bridge.V = @bridge.checked_invoke(v_element.val, [
                @bridge.value("button"),
                @bridge.value("pack-candidate-open"),
                @bridge.value("取消导入"),
              ])
              @bridge.put(v_cancel, "type", @bridge.value("button")) |> ignore
              @bridge.checked_call(v_preview.val, "append", [
                @bridge.checked_invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value("pack-question-gap"),
                  @bridge.value(
                    "Untrusted baseline: " +
                    @bridge.text(@bridge.get(v_value, "label")) +
                    " · saved " +
                    @bridge.text(@bridge.get(v_value, "saved_at")) +
                    " · " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_value, "packs"), "length"),
                    ) +
                    " pack(s): " +
                    @bridge.text(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.get(v_value, "packs"),
                          "map",
                          [
                            @bridge.value((v_p : @bridge.V) => {
                              @bridge.get(v_p, "pack_id")
                            }),
                          ],
                        ),
                        "join",
                        [@bridge.value(", ")],
                      ),
                    ) +
                    ". This replaces your local comparison baseline only.",
                  ),
                ]),
                v_replace,
                v_cancel,
              ])
              |> ignore
              @bridge.checked_call(v_replace, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(v_generation, v_import_generation.val),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.invoke(v_adopt.val, [v_value]) |> ignore
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.value(
                      "Imported baseline loaded for comparison. Historical excerpts remain unverified operator-supplied data.",
                    ),
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.checked_call(v_cancel, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(v_generation, v_import_generation.val),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.invoke(v_invalidate_import.val, []) |> ignore
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.value(
                      "Import cancelled. The previous baseline is retained.",
                    ),
                  )
                  |> ignore
                  @bridge.missing
                }),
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
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.get(v_error, "message"),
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
    @bridge.call(v_search.val, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => {
        ({
          v_page.val = @bridge.value(0)
          v_page.val
        })
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_filter.val, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        ({
          v_page.val = @bridge.value(0)
          v_page.val
        })
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_previous.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_previous.val, "disabled")) {
          return @bridge.missing
        }
        ({
          let prior = v_page.val
          ({
            v_page.val = @bridge.value(
              @bridge.number(v_page.val) - @bridge.number(@bridge.value(1)),
            )
            v_page.val
          })
          |> ignore
          prior
        })
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_next.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_next.val, "disabled")) {
          return @bridge.missing
        }
        ({
          let prior = v_page.val
          ({
            v_page.val = @bridge.add(v_page.val, @bridge.value(1))
            v_page.val
          })
          |> ignore
          prior
        })
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_proceed.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.invoke(v_resume_pending, [])) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_baseline.val)), () => {
              @bridge.get(v_proceed.val, "disabled")
            }),
          ) {
          return @bridge.missing
        }
        match
          @bridge.attempt(() => {
            let v_prepared : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "prepareObservationChanges"),
              [v_baseline.val, v_state.val, v_selected.val],
            )
            @bridge.invoke(v_on_propose, [v_prepared]) |> ignore
            @bridge.call(v_selected.val, "clear", []) |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Change history opened in the editable candidate. Describe why it matters and what could disprove the idea before submitting.",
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
    @bridge.invoke(v_render.val, []) |> ignore
    return @bridge.object([
      ("section", v_section),
      (
        "refresh",
        @bridge.value((v_next_state : @bridge.V, v_visible_packs : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_state.val, v_next_state)),
            ) {
            if @bridge.truth(@bridge.get(v_selected.val, "size")) {
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Projections refreshed. Re-read and select the changes again before continuing.",
                ),
              )
              |> ignore
            }
            @bridge.call(v_selected.val, "clear", []) |> ignore
          }
          ({
            v_state.val = v_next_state
            v_state.val
          })
          |> ignore
          ({
            v_selected_packs = @bridge.construct(@bridge.global("Set"), [
              v_visible_packs,
            ])
            v_selected_packs
          })
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  @bridge.object([
    ("createObservationChanges", v_create_observation_changes.val),
  ])
}
