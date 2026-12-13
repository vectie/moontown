///|
/// src/ui/rabbita-town/pack_vocabulary_explorer.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_words : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_vocabulary_explorer : Ref[@bridge.V] = Ref(@bridge.missing)
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_text : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_class_name : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("")
    })
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "textContent", v_text) |> ignore
    @bridge.put(v_node, "className", v_class_name) |> ignore
    return v_node
  })
  v_field.val = @bridge.value((v_label : @bridge.V, v_control : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("label"),
      @bridge.value(""),
      @bridge.value("pack-candidate-field"),
    ])
    @bridge.call(v_node, "append", [
      @bridge.invoke(v_element.val, [@bridge.value("span"), v_label]),
      v_control,
    ])
    |> ignore
    return v_node
  })
  v_button.val = @bridge.value((v_text : @bridge.V, v_key : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      v_text,
      @bridge.value("pack-candidate-open"),
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      @bridge.get(v_node, "dataset"),
      @bridge.text(v_key),
      @bridge.value("true"),
    )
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
  v_create_vocabulary_explorer.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1159 : @bridge.V = arg_0
    let v_on_propose : @bridge.V = @bridge.get(group_1159, "onPropose")
    let v_resume_pending : @bridge.V = @bridge.get(group_1159, "resumePending")
    let v_download : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1159, "download"),
      () => v_download_file.val,
    )
    let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_terms : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ignored : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mode : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_suggestions : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_summary : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_proceed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_report_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_upload : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_preview : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scope_ids : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_report : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_page : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_revision : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_import_generation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lens : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_invalidate_import : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selection_changed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_edit_lens : Ref[@bridge.V] = Ref(@bridge.missing)
    v_lens.val = @bridge.value(() => {
      return @bridge.invoke(@bridge.get(bindings, "normalizeVocabularyLens"), [
        @bridge.object([
          ("contract_id", @bridge.value("moontown.vocabulary-lens.v1")),
          ("method", @bridge.get(bindings, "VOCABULARY_METHOD")),
          ("accepted_knowledge", @bridge.value(false)),
          ("label", @bridge.get(v_label.val, "value")),
          ("scope_pack_ids", v_scope_ids.val),
          (
            "terms",
            @bridge.invoke(v_words.val, [@bridge.get(v_terms.val, "value")]),
          ),
          ("mode", @bridge.get(v_mode.val, "value")),
          (
            "ignored_suggestions",
            @bridge.invoke(v_words.val, [@bridge.get(v_ignored.val, "value")]),
          ),
        ]),
      ])
    })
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
    v_selection_changed.val = @bridge.value(() => {
      @bridge.put(
        v_proceed.val,
        "disabled",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_report.val)), () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_selected.val, "size"),
              @bridge.value(2),
              "<",
            ),
          )
        }),
      )
      |> ignore
      @bridge.put(
        v_proceed.val,
        "textContent",
        if @bridge.truth(@bridge.get(v_selected.val, "size")) {
          @bridge.value(
            "整理问题 · " +
            @bridge.text(@bridge.get(v_selected.val, "size")) +
            " 份资料",
          )
        } else {
          @bridge.value("整理相关资料")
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
      ({
        v_report.val = @bridge.null_value
        v_report.val
      })
      |> ignore
      @bridge.call(v_rows.val, "replaceChildren", []) |> ignore
      @bridge.call(v_suggestions.val, "replaceChildren", []) |> ignore
      @bridge.put(
        v_save.val,
        "disabled",
        @bridge.put(v_report_button.val, "disabled", @bridge.value(true)),
      )
      |> ignore
      @bridge.put(
        v_scope.val,
        "textContent",
        @bridge.value(
          "Lens scope: " +
          @bridge.text(
            @bridge.alternative(
              @bridge.call(v_scope_ids.val, "join", [@bridge.value(", ")]),
              () => @bridge.value("No packs selected"),
            ),
          ) +
          ". Layer checkboxes change this scope only when you choose “Use selected layers”.",
        ),
      )
      |> ignore
      match
        @bridge.attempt(() => {
          ({
            v_report.val = @bridge.invoke(
              @bridge.get(bindings, "discoverVocabulary"),
              [v_state.val, @bridge.invoke(v_lens.val, [])],
            )
            v_report.val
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
            @bridge.get(v_error, "message"),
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
          @bridge.invoke(v_selection_changed.val, []) |> ignore
          return @bridge.missing
        }
      }
      @bridge.put(
        v_save.val,
        "disabled",
        @bridge.put(v_report_button.val, "disabled", @bridge.value(false)),
      )
      |> ignore
      for
        item_5016 in @bridge.entries(
          @bridge.call(@bridge.get(v_report.val, "suggestions"), "slice", [
            @bridge.value(0),
            @bridge.get(
              @bridge.get(bindings, "VOCABULARY_LIMITS"),
              "suggestions",
            ),
          ]),
        ) {
        let v_item : @bridge.V = item_5016
        let v_choose : @bridge.V = @bridge.invoke(v_button.val, [
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_item, "term")) +
            " · " +
            @bridge.text(@bridge.get(@bridge.get(v_item, "pack_ids"), "length")) +
            " packs · " +
            @bridge.text(@bridge.get(v_item, "observation_count")) +
            " observations",
          ),
          @bridge.value("vocabularySuggestion"),
        ])
        @bridge.put(
          @bridge.get(v_choose, "dataset"),
          "vocabularySuggestion",
          @bridge.get(v_item, "term"),
        )
        |> ignore
        @bridge.call(v_choose, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_rendered, v_revision.val)),
              ) {
              return @bridge.missing
            }
            @bridge.put(v_terms.val, "value", @bridge.get(v_item, "term"))
            |> ignore
            @bridge.call(v_selected.val, "clear", []) |> ignore
            ({
              v_page.val = @bridge.value(0)
              v_page.val
            })
            |> ignore
            @bridge.invoke(v_invalidate_import.val, []) |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_suggestions.val, "append", [v_choose]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_report.val, "suggestions"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_suggestions.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "No suggested words span two available packs. Enter words directly or choose a wider scope.",
            ),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_report.val, "suggestions"), "length"),
              @bridge.get(
                @bridge.get(bindings, "VOCABULARY_LIMITS"),
                "suggestions",
              ),
              ">",
            ),
          ),
        ) {
        @bridge.call(v_suggestions.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Showing the first 40 of " +
              @bridge.text(
                @bridge.get(@bridge.get(v_report.val, "suggestions"), "length"),
              ) +
              " ranked words. Hide noisy suggestions to reveal more; the export includes all.",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.put(
        v_summary.val,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_report.val, "inspected_observation_count")) +
          " inspected observations · " +
          @bridge.text(@bridge.get(@bridge.get(v_report.val, "rows"), "length")) +
          " matches across " +
          @bridge.text(@bridge.get(v_report.val, "matching_pack_count")) +
          " packs · " +
          @bridge.text(@bridge.get(@bridge.get(v_report.val, "gaps"), "length")) +
          " unavailable packs. " +
          @bridge.text(
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.get(v_report.val, "lens"), "terms"),
                  "length",
                ),
              ) {
              @bridge.value(
                "Matching " +
                @bridge.text(
                  @bridge.call(
                    @bridge.get(@bridge.get(v_report.val, "lens"), "mode"),
                    "toUpperCase",
                    [],
                  ),
                ) +
                ": " +
                @bridge.text(
                  @bridge.call(
                    @bridge.get(@bridge.get(v_report.val, "lens"), "terms"),
                    "join",
                    [@bridge.value(", ")],
                  ),
                ) +
                ".",
              )
            } else {
              @bridge.value("Choose a word above or enter your own.")
            },
          ) +
          "",
        ),
      )
      |> ignore
      for item_6431 in @bridge.entries(@bridge.get(v_report.val, "gaps")) {
        let v_gap : @bridge.V = item_6431
        @bridge.call(v_rows.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_gap, "pack_id")) +
              ": " +
              @bridge.text(@bridge.get(v_gap, "message")) +
              " This is a coverage gap, not an absence of related observations.",
            ),
            @bridge.value("pack-question-gap"),
          ]),
        ])
        |> ignore
      }
      ({
        v_page.val = @bridge.call(@bridge.global("Math"), "min", [
          v_page.val,
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_report.val, "rows"), "length"),
                    ) /
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(bindings, "VOCABULARY_LIMITS"),
                        "page",
                      ),
                    ),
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
              @bridge.number(
                @bridge.get(@bridge.get(bindings, "VOCABULARY_LIMITS"), "page"),
              ),
            ),
            @bridge.get(@bridge.get(v_report.val, "rows"), "length"),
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
            if @bridge.truth(
                @bridge.get(@bridge.get(v_report.val, "rows"), "length"),
              ) {
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_page.val) *
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(bindings, "VOCABULARY_LIMITS"),
                      "page",
                    ),
                  ),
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
                @bridge.number(
                  @bridge.get(
                    @bridge.get(bindings, "VOCABULARY_LIMITS"),
                    "page",
                  ),
                ),
              ),
              @bridge.get(@bridge.get(v_report.val, "rows"), "length"),
            ]),
          ) +
          " of " +
          @bridge.text(@bridge.get(@bridge.get(v_report.val, "rows"), "length")) +
          "",
        ),
      )
      |> ignore
      for
        item_7007 in @bridge.entries(
          @bridge.call(@bridge.get(v_report.val, "rows"), "slice", [
            @bridge.value(
              @bridge.number(v_page.val) *
              @bridge.number(
                @bridge.get(@bridge.get(bindings, "VOCABULARY_LIMITS"), "page"),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.add(v_page.val, @bridge.value(1))) *
              @bridge.number(
                @bridge.get(@bridge.get(bindings, "VOCABULARY_LIMITS"), "page"),
              ),
            ),
          ]),
        ) {
        let v_row : @bridge.V = item_7007
        let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
        v_source.val = @bridge.get(v_row, "source")
        let v_card : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value(""),
          @bridge.value("pack-layer-subject"),
        ])
        @bridge.put(
          @bridge.get(v_card, "dataset"),
          "vocabularyRow",
          @bridge.get(v_row, "key"),
        )
        |> ignore
        @bridge.call(v_card, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("h4"),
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
            @bridge.get(v_source.val, "summary"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Matched words: " +
              @bridge.text(
                @bridge.call(@bridge.get(v_row, "matched_terms"), "join", [
                  @bridge.value(", "),
                ]),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_source.val, "subject_ref")) +
              " · " +
              @bridge.text(@bridge.get(v_source.val, "schema_id")) +
              " · " +
              @bridge.text(@bridge.get(v_source.val, "lifecycle_state")) +
              " · version " +
              @bridge.text(@bridge.get(v_source.val, "pack_version")) +
              " · published " +
              @bridge.text(@bridge.get(v_source.val, "captured_generated_at")) +
              "",
            ),
            @bridge.value("pack-material-ref"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Pack-relative evidence: " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.call(
                    @bridge.get(v_source.val, "evidence_refs"),
                    "join",
                    [@bridge.value(", ")],
                  ),
                  () => @bridge.value("None"),
                ),
              ) +
              "",
            ),
            @bridge.value("pack-material-ref"),
          ]),
        ])
        |> ignore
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
          "vocabularyChoose",
          @bridge.get(v_row, "key"),
        )
        |> ignore
        @bridge.call(v_choose, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_rendered, v_revision.val)),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_choose, "checked"))),
              ) {
              @bridge.call(v_selected.val, "delete", [@bridge.get(v_row, "key")])
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_selected.val, "size"),
                    @bridge.get(
                      @bridge.get(bindings, "VOCABULARY_LIMITS"),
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
                @bridge.value("Choose at most twelve observations."),
              )
              |> ignore
            }
            @bridge.invoke(v_selection_changed.val, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_card, "append", [
          @bridge.invoke(v_field.val, [@bridge.value("选作资料"), v_choose]),
        ])
        |> ignore
        @bridge.call(v_rows.val, "append", [v_card]) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_report.val, "rows"), "length"),
              ),
            ),
            () => {
              @bridge.get(
                @bridge.get(@bridge.get(v_report.val, "lens"), "terms"),
                "length",
              )
            },
          ),
        ) {
        @bridge.call(v_rows.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "No exact matches in available scoped observations. Try ANY, another whole word, or a wider scope. Unavailable packs above remain gaps.",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.invoke(v_selection_changed.val, []) |> ignore
      @bridge.missing
    })
    v_edit_lens.val = @bridge.value(() => {
      @bridge.call(v_selected.val, "clear", []) |> ignore
      ({
        v_page.val = @bridge.value(0)
        v_page.val
      })
      |> ignore
      @bridge.invoke(v_invalidate_import.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.missing
    })
    let v_section : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value(""),
      @bridge.value("pack-vocabulary-section"),
    ])
    @bridge.put(
      @bridge.get(v_section, "dataset"),
      "vocabularyExplorer",
      @bridge.value("true"),
    )
    |> ignore
    v_label.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_label.val, "maxLength", @bridge.value(140)) |> ignore
    @bridge.put(v_label.val, "value", @bridge.value("Cross-pack vocabulary"))
    |> ignore
    @bridge.put(
      @bridge.get(v_label.val, "dataset"),
      "vocabularyLabel",
      @bridge.value("true"),
    )
    |> ignore
    v_terms.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_terms.val, "maxLength", @bridge.value(1212)) |> ignore
    @bridge.put(
      @bridge.get(v_terms.val, "dataset"),
      "vocabularyTerms",
      @bridge.value("true"),
    )
    |> ignore
    v_ignored.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_ignored.val, "maxLength", @bridge.value(10100)) |> ignore
    @bridge.put(
      @bridge.get(v_ignored.val, "dataset"),
      "vocabularyIgnored",
      @bridge.value("true"),
    )
    |> ignore
    v_mode.val = @bridge.invoke(v_element.val, [@bridge.value("select")])
    @bridge.put(
      @bridge.get(v_mode.val, "dataset"),
      "vocabularyMode",
      @bridge.value("true"),
    )
    |> ignore
    for
      item_1740 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("any"), @bridge.value("ANY word (union)")]),
          @bridge.list([
            @bridge.value("all"),
            @bridge.value("ALL words in the same observation"),
          ]),
        ]),
      ) {
      let group_1751 : @bridge.V = item_1740
      let v_value : @bridge.V = @bridge.get(group_1751, "0")
      let v_text : @bridge.V = @bridge.get(group_1751, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        v_text,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_mode.val, "append", [v_option]) |> ignore
    }
    @bridge.put(v_mode.val, "value", @bridge.value("any")) |> ignore
    let v_use_scope : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("使用所选领域"),
      @bridge.value("vocabularyScope"),
    ])
    v_suggestions.val = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value(""),
      @bridge.value("pack-layer-actions"),
    ])
    v_scope.val = @bridge.invoke(v_element.val, [@bridge.value("p")])
    v_summary.val = @bridge.invoke(v_element.val, [@bridge.value("p")])
    v_rows.val = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value(""),
      @bridge.value("pack-vocabulary-rows"),
    ])
    v_previous.val = @bridge.invoke(v_button.val, [
      @bridge.value("上一页"),
      @bridge.value("vocabularyPrevious"),
    ])
    v_next.val = @bridge.invoke(v_button.val, [
      @bridge.value("下一页"),
      @bridge.value("vocabularyNext"),
    ])
    v_page_status.val = @bridge.invoke(v_element.val, [@bridge.value("span")])
    let v_hypothesis : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("textarea"),
    ])
    @bridge.put(v_hypothesis, "maxLength", @bridge.value(2000)) |> ignore
    @bridge.put(
      @bridge.get(v_hypothesis, "dataset"),
      "vocabularyHypothesis",
      @bridge.value("true"),
    )
    |> ignore
    v_proceed.val = @bridge.invoke(v_button.val, [
      @bridge.value("整理相关资料"),
      @bridge.value("vocabularyContinue"),
    ])
    v_save.val = @bridge.invoke(v_button.val, [
      @bridge.value("导出检索条件"),
      @bridge.value("vocabularyExport"),
    ])
    v_report_button.val = @bridge.invoke(v_button.val, [
      @bridge.value("导出匹配结果"),
      @bridge.value("vocabularyReport"),
    ])
    v_upload.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_upload.val, "type", @bridge.value("file")) |> ignore
    @bridge.put(v_upload.val, "accept", @bridge.value(".json,application/json"))
    |> ignore
    @bridge.put(
      @bridge.get(v_upload.val, "dataset"),
      "vocabularyImport",
      @bridge.value("true"),
    )
    |> ignore
    v_preview.val = @bridge.invoke(v_element.val, [@bridge.value("div")])
    v_status.val = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value(""),
      @bridge.value("pack-candidate-form-status"),
    ])
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_settings : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value(""),
      @bridge.value("town-advanced"),
    ])
    @bridge.call(v_settings, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value("高级 · 检索规则与文件"),
      ]),
      @bridge.invoke(v_field.val, [@bridge.value("检索名称"), v_label.val]),
      v_scope.val,
      v_use_scope,
      @bridge.invoke(v_field.val, [@bridge.value("Match"), v_mode.val]),
      @bridge.invoke(v_field.val, [
        @bridge.value("忽略词（用逗号分隔）"),
        v_ignored.val,
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.get(bindings, "VOCABULARY_INTERPRETATION"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(
          "Matching uses Unicode normalization and lowercase whole words in titles and summaries. Punctuation separates words. No stemming, translation, accent folding or language-specific word segmentation is performed.",
        ),
      ]),
      v_save.val,
      v_report_button.val,
      @bridge.invoke(v_field.val, [
        @bridge.value(
          "载入检索条件（本地 JSON，不包含资料正文）",
        ),
        v_upload.val,
      ]),
    ])
    |> ignore
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value("按相关词找资料"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(
          "按标题和摘要中的相同词查找，不代表语义一致或独立佐证。",
        ),
      ]),
      v_suggestions.val,
      @bridge.invoke(v_field.val, [
        @bridge.value("关键词（用逗号分隔）"),
        v_terms.val,
      ]),
      v_settings,
      v_preview.val,
      v_summary.val,
      v_rows.val,
      v_previous.val,
      v_page_status.val,
      v_next.val,
      @bridge.invoke(v_field.val, [
        @bridge.value("这些资料有什么值得研究的关联？"),
        v_hypothesis,
      ]),
      v_proceed.val,
      v_status.val,
    ])
    |> ignore
    v_state.val = @bridge.null_value
    let mut v_selected_packs : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [],
    )
    v_scope_ids.val = @bridge.list([])
    let mut v_initialized : @bridge.V = @bridge.value(false)
    v_report.val = @bridge.null_value
    v_page.val = @bridge.value(0)
    v_revision.val = @bridge.value(0)
    v_import_generation.val = @bridge.value(0)
    v_selected.val = @bridge.construct(@bridge.global("Set"), [])
    @bridge.call(v_terms.val, "addEventListener", [
      @bridge.value("input"),
      v_edit_lens.val,
    ])
    |> ignore
    @bridge.call(v_ignored.val, "addEventListener", [
      @bridge.value("input"),
      v_edit_lens.val,
    ])
    |> ignore
    @bridge.call(v_label.val, "addEventListener", [
      @bridge.value("input"),
      v_edit_lens.val,
    ])
    |> ignore
    @bridge.call(v_mode.val, "addEventListener", [
      @bridge.value("change"),
      v_edit_lens.val,
    ])
    |> ignore
    @bridge.call(v_use_scope, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        ({
          v_scope_ids.val = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_selected_packs]),
            ]),
          )
          v_scope_ids.val
        })
        |> ignore
        ({
          v_initialized = @bridge.value(true)
          v_initialized
        })
        |> ignore
        @bridge.invoke(v_edit_lens.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_previous.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_previous.val, "disabled")),
            ),
          ) {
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
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_next.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_next.val, "disabled"))),
          ) {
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
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_save.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_download, [
              @bridge.invoke(@bridge.get(bindings, "serializeVocabularyLens"), [
                @bridge.invoke(v_lens.val, []),
              ]),
              @bridge.value("moontown-vocabulary-lens.json"),
            ])
            |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Editable lens download requested. It contains scope and words, not saved source excerpts or an uncertain candidate identity.",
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
    @bridge.call(v_report_button.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_download, [
              @bridge.invoke(
                @bridge.get(bindings, "serializeVocabularyDiscovery"),
                [
                  @bridge.invoke(@bridge.get(bindings, "discoverVocabulary"), [
                    v_state.val,
                    @bridge.invoke(v_lens.val, []),
                  ]),
                ],
              ),
              @bridge.value("moontown-vocabulary-discovery.json"),
            ])
            |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Discovery download requested with all matching excerpts, ranked suggestions and named coverage gaps, including other result pages.",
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
                        @bridge.get(bindings, "VOCABULARY_LIMITS"),
                        "lensBytes",
                      ),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.value("Choose lens JSON no larger than 64 KiB."),
                    ]),
                  ),
                )
              }
              let v_value : @bridge.V = @bridge.checked_invoke(
                @bridge.get(bindings, "parseVocabularyLens"),
                [@bridge.resolve(@bridge.checked_call(v_file, "text", []))],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(v_generation, v_import_generation.val),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_accept : @bridge.V = @bridge.checked_invoke(v_button.val, [
                @bridge.value("使用检索条件"),
                @bridge.value("vocabularyAcceptImport"),
              ])
              let v_cancel : @bridge.V = @bridge.checked_invoke(v_button.val, [
                @bridge.value("取消导入"),
                @bridge.value("vocabularyCancelImport"),
              ])
              @bridge.checked_call(v_preview.val, "append", [
                @bridge.checked_invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Imported settings: " +
                    @bridge.text(@bridge.get(v_value, "label")) +
                    " · " +
                    @bridge.text(
                      @bridge.checked_call(
                        @bridge.get(v_value, "mode"),
                        "toUpperCase",
                        [],
                      ),
                    ) +
                    " " +
                    @bridge.text(
                      @bridge.alternative(
                        @bridge.checked_call(
                          @bridge.get(v_value, "terms"),
                          "join",
                          [@bridge.value(", ")],
                        ),
                        () => @bridge.value("(no words yet)"),
                      ),
                    ) +
                    " · packs: " +
                    @bridge.text(
                      @bridge.checked_call(
                        @bridge.get(v_value, "scope_pack_ids"),
                        "join",
                        [@bridge.value(", ")],
                      ),
                    ) +
                    ". Applying replaces your local lens and selections; it searches current projections and does not restore historical excerpts or submit anything.",
                  ),
                ]),
                v_accept,
                v_cancel,
              ])
              |> ignore
              @bridge.checked_call(v_accept, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(v_generation, v_import_generation.val),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.put(
                    v_label.val,
                    "value",
                    @bridge.get(v_value, "label"),
                  )
                  |> ignore
                  @bridge.put(
                    v_terms.val,
                    "value",
                    @bridge.call(@bridge.get(v_value, "terms"), "join", [
                      @bridge.value(", "),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    v_ignored.val,
                    "value",
                    @bridge.call(
                      @bridge.get(v_value, "ignored_suggestions"),
                      "join",
                      [@bridge.value(", ")],
                    ),
                  )
                  |> ignore
                  @bridge.put(v_mode.val, "value", @bridge.get(v_value, "mode"))
                  |> ignore
                  ({
                    v_scope_ids.val = @bridge.get(v_value, "scope_pack_ids")
                    v_scope_ids.val
                  })
                  |> ignore
                  ({
                    v_initialized = @bridge.value(true)
                    v_initialized
                  })
                  |> ignore
                  @bridge.invoke(v_edit_lens.val, []) |> ignore
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.value(
                      "Imported lens applied to current projections. Edit its words or scope and review the current excerpts before continuing.",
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
                        @bridge.equal(v_generation, v_import_generation.val),
                      ),
                    ) {
                    @bridge.invoke(v_invalidate_import.val, []) |> ignore
                    @bridge.put(
                      v_status.val,
                      "textContent",
                      @bridge.value(
                        "Import cancelled; the current lens is retained.",
                      ),
                    )
                    |> ignore
                  }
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
    @bridge.call(v_proceed.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(@bridge.invoke(v_resume_pending, []), () => {
              @bridge.get(v_proceed.val, "disabled")
            }),
          ) {
          return @bridge.missing
        }
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_on_propose, [
              @bridge.invoke(@bridge.get(bindings, "prepareVocabularyReview"), [
                v_state.val,
                @bridge.invoke(v_lens.val, []),
                v_selected.val,
                @bridge.get(v_hypothesis, "value"),
              ]),
            ])
            |> ignore
            @bridge.call(v_selected.val, "clear", []) |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value(
                "Opened editable candidate intake. Explain each source connection and a rejection test; submission remains explicit.",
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
            @bridge.call(v_selected.val, "clear", []) |> ignore
            if @bridge.truth(v_state.val) {
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Projections refreshed; inspect and select matching observations again.",
                ),
              )
              |> ignore
            }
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
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_initialized)), () => {
                @bridge.get(v_selected_packs, "size")
              }),
            ) {
            ({
              v_scope_ids.val = @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    v_selected_packs,
                  ]),
                ]),
              )
              v_scope_ids.val
            })
            |> ignore
            ({
              v_initialized = @bridge.value(true)
              v_initialized
            })
            |> ignore
          }
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_words.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(@bridge.call(v_value, "trim", [])) {
      @bridge.call(
        @bridge.call(v_value, "split", [@bridge.value(",")]),
        "map",
        [
          @bridge.value((v_part : @bridge.V) => @bridge.call(v_part, "trim", [])),
        ],
      )
    } else {
      @bridge.list([])
    }
  })
  @bridge.object([
    ("createVocabularyExplorer", v_create_vocabulary_explorer.val),
  ])
}
