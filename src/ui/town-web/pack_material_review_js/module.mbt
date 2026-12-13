///|
/// src/ui/rabbita-town/pack_material_review.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_material_discovery : Ref[@bridge.V] = Ref(@bridge.missing)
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
  // reload recovery remains the native candidate mailbox's responsibility.
  v_create_material_discovery.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_549 : @bridge.V = arg_0
    let v_on_propose : @bridge.V = @bridge.get(group_549, "onPropose")
    let v_resume_pending : @bridge.V = @bridge.get(group_549, "resumePending")
    let v_section : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_active_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_current_group : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open_review : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    v_current_group.val = @bridge.value((v_key : @bridge.V) => {
      return @bridge.call(
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "discoverMaterialGroups"), [
            v_state.val,
          ]),
          "groups",
        ),
        "find",
        [
          @bridge.value((v_group : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_group, "key"), v_key))
          }),
        ],
      )
    })
    v_open_review.val = @bridge.value((v_group : @bridge.V) => {
      let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_hypothesis : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_update : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_proceed : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_busy : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_completed : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_stale : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
      v_stale.val = @bridge.value(() => {
        match
          @bridge.attempt(() => {
            let v_current : @bridge.V = @bridge.invoke(v_current_group.val, [
              @bridge.get(v_group, "key"),
            ])
            return Some(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_current)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.invoke(
                      @bridge.get(bindings, "materialGroupSignature"),
                      [v_current],
                    ),
                    @bridge.invoke(
                      @bridge.get(bindings, "materialGroupSignature"),
                      [@bridge.get(v_draft.val, "group")],
                    ),
                  ),
                )
              }),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.value(true)
        }
        @bridge.missing
      })
      v_render.val = @bridge.value(() => {
        @bridge.call(v_rows.val, "replaceChildren", []) |> ignore
        for
          item_3121 in @bridge.entries(
            @bridge.get(@bridge.get(v_draft.val, "group"), "sources"),
          ) {
          let v_source : @bridge.V = item_3121
          let v_box : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("article"),
            @bridge.value("pack-layer-subject"),
          ])
          let v_choice : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_choice, "type", @bridge.value("checkbox")) |> ignore
          let v_key : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "subjectKey"),
            [
              @bridge.get(v_source, "pack_id"),
              @bridge.get(v_source, "subject_ref"),
            ],
          )
          @bridge.put(@bridge.get(v_choice, "dataset"), "materialSource", v_key)
          |> ignore
          @bridge.put(
            v_choice,
            "checked",
            @bridge.call(@bridge.get(v_draft.val, "included"), "has", [v_key]),
          )
          |> ignore
          @bridge.call(v_choice, "addEventListener", [
            @bridge.value("change"),
            @bridge.value(() => {
              if @bridge.truth(v_busy.val) {
                @bridge.put(
                  v_choice,
                  "checked",
                  @bridge.call(@bridge.get(v_draft.val, "included"), "has", [
                    v_key,
                  ]),
                )
                |> ignore
                return @bridge.missing
              }
              if @bridge.truth(@bridge.get(v_choice, "checked")) {
                @bridge.call(@bridge.get(v_draft.val, "included"), "add", [
                  v_key,
                ])
                |> ignore
              } else {
                @bridge.call(@bridge.get(v_draft.val, "included"), "delete", [
                  v_key,
                ])
                |> ignore
              }
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_draft.val, "included"), "size"),
                  ) +
                  " included · " +
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_draft.val, "group"),
                            "sources",
                          ),
                          "length",
                        ),
                      ) -
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_draft.val, "included"),
                          "size",
                        ),
                      ),
                    ),
                  ) +
                  " excluded",
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_choose_label : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("label"),
            @bridge.value("pack-layer-filter"),
          ])
          @bridge.call(v_choose_label, "append", [
            v_choice,
            @bridge.invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.value(
                "Include " + @bridge.text(@bridge.get(v_source, "title")) + "",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_box, "append", [
            v_choose_label,
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-layer-summary"),
              @bridge.get(v_source, "summary"),
            ]),
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-material-ref"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_source, "pack_id")) +
                " · " +
                @bridge.text(@bridge.get(v_source, "subject_ref")) +
                " · " +
                @bridge.text(@bridge.get(v_source, "lifecycle_state")) +
                "",
              ),
            ]),
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-material-ref"),
              @bridge.value(
                "Observed " +
                @bridge.text(@bridge.get(v_source, "captured_generated_at")) +
                "; evidence: " +
                @bridge.text(
                  @bridge.call(@bridge.get(v_source, "evidence_refs"), "join", [
                    @bridge.value(", "),
                  ]),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_rows.val, "append", [v_box]) |> ignore
        }
        let v_changed : @bridge.V = @bridge.invoke(v_stale.val, [])
        @bridge.put(
          v_update.val,
          "hidden",
          @bridge.value(!@bridge.truth(v_changed)),
        )
        |> ignore
        @bridge.put(
          v_proceed.val,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(v_changed, () => v_busy.val),
            () => v_completed.val,
          ),
        )
        |> ignore
        @bridge.put(
          v_status.val,
          "textContent",
          if @bridge.truth(v_changed) {
            @bridge.value(
              "This group changed or is unavailable. Your choices and hypothesis are retained. Review the current group; newly added observations start excluded.",
            )
          } else {
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(@bridge.get(v_draft.val, "included"), "size"),
              ) +
              " included · " +
              @bridge.text(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_draft.val, "group"), "sources"),
                      "length",
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(@bridge.get(v_draft.val, "included"), "size"),
                  ),
                ),
              ) +
              " excluded. Continue opens an editable proposal; nothing is sent yet.",
            )
          },
        )
        |> ignore
        @bridge.missing
      })
      if @bridge.truth(@bridge.invoke(v_resume_pending, [])) {
        return @bridge.missing
      }
      if @bridge.truth(@bridge.get(v_active_dialog.val, "open")) {
        return @bridge.missing
      }
      @bridge.method_if(v_active_dialog.val, "remove", []) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_drafts.val, "has", [@bridge.get(v_group, "key")]),
            ),
          ),
        ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_drafts.val, "size"),
                @bridge.get(@bridge.get(bindings, "MATERIAL_LIMITS"), "shown"),
                ">=",
              ),
            ),
          ) {
          @bridge.call(v_section.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-layer-empty"),
              @bridge.value(
                "Forty local group reviews are already retained. Submit the needed proposals before reloading to clear unsent reviews.",
              ),
            ]),
          ])
          |> ignore
          return @bridge.missing
        }
        @bridge.call(v_drafts.val, "set", [
          @bridge.get(v_group, "key"),
          @bridge.object([
            (
              "group",
              @bridge.invoke(@bridge.global("structuredClone"), [v_group]),
            ),
            ("included", @bridge.construct(@bridge.global("Set"), [])),
            ("hypothesis", @bridge.value("")),
          ]),
        ])
        |> ignore
      }
      v_draft.val = @bridge.call(v_drafts.val, "get", [
        @bridge.get(v_group, "key"),
      ])
      let v_dialog : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("dialog"),
        @bridge.value("pack-candidate-dialog pack-material-dialog"),
      ])
      ({
        v_active_dialog.val = v_dialog
        v_active_dialog.val
      })
      |> ignore
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("pack-candidate-form"),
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
      let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        @bridge.value("核对共同来源"),
      ])
      @bridge.put(v_heading, "id", @bridge.value("pack-material-review-title"))
      |> ignore
      @bridge.call(v_dialog, "setAttribute", [
        @bridge.value("aria-labelledby"),
        @bridge.get(v_heading, "id"),
      ])
      |> ignore
      let v_close : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-dialog-close"),
        @bridge.value("取消"),
      ])
      @bridge.put(v_close, "type", @bridge.value("button")) |> ignore
      let v_description : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.value(
          "These observations reuse one pack-relative evidence reference. Read each excerpt and include two to twelve. Shared material is not independent corroboration.",
        ),
      ])
      v_rows.val = @bridge.invoke(v_element.val, [
        @bridge.value("section"),
        @bridge.value("pack-material-review-sources"),
      ])
      let v_label : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
        @bridge.value("pack-candidate-field"),
        @bridge.value("你的初步观察"),
      ])
      v_hypothesis.val = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_hypothesis.val, "maxLength", @bridge.value(2000)) |> ignore
      @bridge.put(
        v_hypothesis.val,
        "value",
        @bridge.get(v_draft.val, "hypothesis"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_hypothesis.val, "dataset"),
        "materialHypothesis",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_hypothesis.val, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.put(
            v_draft.val,
            "hypothesis",
            @bridge.get(v_hypothesis.val, "value"),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_hypothesis.val]) |> ignore
      v_update.val = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-candidate-open"),
        @bridge.value("重新核对资料"),
      ])
      @bridge.put(v_update.val, "type", @bridge.value("button")) |> ignore
      v_proceed.val = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("pack-candidate-submit"),
        @bridge.value("整理问题"),
      ])
      @bridge.put(v_proceed.val, "type", @bridge.value("submit")) |> ignore
      @bridge.put(
        @bridge.get(v_proceed.val, "dataset"),
        "materialContinue",
        @bridge.value("true"),
      )
      |> ignore
      v_busy.val = @bridge.value(false)
      v_completed.val = @bridge.value(false)
      @bridge.call(v_update.val, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(v_busy.val, () => v_completed.val),
            ) {
            return @bridge.missing
          }
          match
            @bridge.attempt(() => {
              let v_current : @bridge.V = @bridge.invoke(v_current_group.val, [
                @bridge.get(v_group, "key"),
              ])
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_current)),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(v_current, "sources"),
                            "length",
                          ),
                          @bridge.get(
                            @bridge.get(bindings, "MATERIAL_LIMITS"),
                            "group",
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.invoke(@bridge.global("Error"), [
                      @bridge.value(
                        "This group is unavailable for review. Refresh Pack layers after its sources are repaired.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.put(
                v_draft.val,
                "group",
                @bridge.invoke(@bridge.global("structuredClone"), [v_current]),
              )
              |> ignore
              let v_available : @bridge.V = @bridge.construct(
                @bridge.global("Set"),
                [
                  @bridge.call(@bridge.get(v_current, "sources"), "map", [
                    @bridge.value((v_source : @bridge.V) => {
                      @bridge.invoke(@bridge.get(bindings, "subjectKey"), [
                        @bridge.get(v_source, "pack_id"),
                        @bridge.get(v_source, "subject_ref"),
                      ])
                    }),
                  ]),
                ],
              )
              @bridge.put(
                v_draft.val,
                "included",
                @bridge.construct(@bridge.global("Set"), [
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.get(v_draft.val, "included"),
                        ]),
                      ]),
                    ),
                    "filter",
                    [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.call(v_available, "has", [v_key])
                      }),
                    ],
                  ),
                ]),
              )
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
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
      @bridge.call(v_close, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_busy.val))) {
            @bridge.put(
              v_draft.val,
              "hypothesis",
              @bridge.get(v_hypothesis.val, "value"),
            )
            |> ignore
            @bridge.call(v_dialog, "close", []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_dialog, "addEventListener", [
        @bridge.value("cancel"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(v_busy.val) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
          } else {
            @bridge.put(
              v_draft.val,
              "hypothesis",
              @bridge.get(v_hypothesis.val, "value"),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            if @bridge.truth(
                @bridge.alternative(v_busy.val, () => v_completed.val),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_draft.val,
              "hypothesis",
              @bridge.get(v_hypothesis.val, "value"),
            )
            |> ignore
            if @bridge.truth(@bridge.checked_invoke(v_stale.val, [])) {
              @bridge.checked_invoke(v_render.val, []) |> ignore
              return @bridge.missing
            }
            ({
              v_busy.val = @bridge.value(true)
              v_busy.val
            })
            |> ignore
            @bridge.put(v_proceed.val, "disabled", @bridge.value(true))
            |> ignore
            @bridge.put(v_hypothesis.val, "disabled", @bridge.value(true))
            |> ignore
            {
              defer {
                ({
                  v_busy.val = @bridge.value(false)
                  v_busy.val
                })
                |> ignore
                @bridge.put(
                  v_proceed.val,
                  "disabled",
                  @bridge.alternative(v_completed.val, () => {
                    @bridge.checked_invoke(v_stale.val, [])
                  }),
                )
                |> ignore
                @bridge.put(v_hypothesis.val, "disabled", @bridge.value(false))
                |> ignore
              }
              match
                @bridge.attempt_async(() => {
                  let v_prepared : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "reviewMaterialGroup"),
                      [
                        @bridge.get(v_draft.val, "group"),
                        @bridge.get(v_draft.val, "included"),
                        @bridge.get(v_draft.val, "hypothesis"),
                      ],
                    ),
                  )
                  if @bridge.truth(@bridge.checked_invoke(v_stale.val, [])) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value(
                            "The group changed while preparing the proposal. Review the current group first.",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.checked_call(v_dialog, "close", []) |> ignore
                  @bridge.checked_invoke(v_on_propose, [v_prepared]) |> ignore
                  ({
                    v_completed.val = @bridge.value(true)
                    v_completed.val
                  })
                  |> ignore
                  @bridge.checked_call(v_dialog, "remove", []) |> ignore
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
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_dialog, "open")),
                      ),
                    ) {
                    @bridge.checked_call(v_dialog, "showModal", []) |> ignore
                  }
                }
              }
            }
            @bridge.missing
          })
        }),
      ])
      |> ignore
      @bridge.call(v_form, "append", [
        v_heading,
        v_close,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("pack-material-ref"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_group, "pack_id")) +
            ": " +
            @bridge.text(@bridge.get(v_group, "evidence_ref")) +
            "",
          ),
        ]),
        v_description,
        v_rows.val,
        v_label,
        v_status.val,
        v_update.val,
        v_proceed.val,
      ])
      |> ignore
      @bridge.call(v_dialog, "append", [v_form]) |> ignore
      @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
        v_dialog,
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.call(v_dialog, "showModal", []) |> ignore
      @bridge.missing
    })
    v_refresh.val = @bridge.value((
      v_next_state : @bridge.V,
      v_visible_packs : @bridge.V,
    ) => {
      ({
        v_state.val = v_next_state
        v_state.val
      })
      |> ignore
      @bridge.call(v_section.val, "replaceChildren", [
        @bridge.invoke(v_element.val, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value("相同来源"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("pack-layer-summary"),
          @bridge.value(
            "Start with recurring local material. Each group contains observations from one pack citing the exact same evidence path.",
          ),
        ]),
      ])
      |> ignore
      match
        @bridge.attempt(() => {
          let v_shown : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_result : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "discoverMaterialGroups"),
            [v_state.val, v_visible_packs],
          )
          v_shown.val = @bridge.call(@bridge.get(v_result, "groups"), "slice", [
            @bridge.value(0),
            @bridge.get(@bridge.get(bindings, "MATERIAL_LIMITS"), "shown"),
          ])
          @bridge.call(v_section.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-layer-summary"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_result, "inspectedSubjects")) +
                " observations inspected · " +
                @bridge.text(
                  @bridge.get(@bridge.get(v_result, "groups"), "length"),
                ) +
                " group(s) · " +
                @bridge.text(@bridge.get(v_result, "skippedPacks")) +
                " unavailable pack(s) and " +
                @bridge.text(@bridge.get(v_result, "skippedSubjects")) +
                " invalid/ambiguous observation(s) skipped",
              ),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_shown.val, "length"))),
            ) {
            @bridge.call(v_section.val, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-layer-empty"),
                @bridge.value(
                  "No repeated evidence references in the visible, valid observations. You can still select individual proposal sources below.",
                ),
              ]),
            ])
            |> ignore
          }
          for item_7768 in @bridge.entries(v_shown.val) {
            let v_group : @bridge.V = item_7768
            let v_card : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("article"),
              @bridge.value("pack-layer-subject"),
            ])
            @bridge.call(v_card, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_group, "sources"), "length"),
                  ) +
                  " observations · " +
                  @bridge.text(@bridge.get(v_group, "pack_id")) +
                  "",
                ),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-material-ref"),
                @bridge.get(v_group, "evidence_ref"),
              ]),
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("pack-layer-summary"),
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.get(v_group, "sources"), "slice", [
                      @bridge.value(0),
                      @bridge.value(3),
                    ]),
                    "map",
                    [
                      @bridge.value((v_source : @bridge.V) => {
                        @bridge.get(v_source, "title")
                      }),
                    ],
                  ),
                  "join",
                  [@bridge.value(" · ")],
                ),
              ]),
            ])
            |> ignore
            let v_review : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("button"),
              @bridge.value("pack-candidate-open"),
              @bridge.value("查看共同来源"),
            ])
            @bridge.put(v_review, "type", @bridge.value("button")) |> ignore
            @bridge.put(
              @bridge.get(v_review, "dataset"),
              "materialGroup",
              @bridge.get(v_group, "key"),
            )
            |> ignore
            @bridge.put(
              v_review,
              "disabled",
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_group, "sources"), "length"),
                  @bridge.get(@bridge.get(bindings, "MATERIAL_LIMITS"), "group"),
                  ">",
                ),
              ),
            )
            |> ignore
            @bridge.call(v_review, "addEventListener", [
              @bridge.value("click"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_review, "disabled")),
                    ),
                  ) {
                  @bridge.invoke(v_open_review.val, [v_group]) |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_card, "append", [v_review]) |> ignore
            if @bridge.truth(@bridge.get(v_review, "disabled")) {
              @bridge.call(v_card, "append", [
                @bridge.invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "This group exceeds the 128-observation review limit; no subset was silently chosen.",
                  ),
                ]),
              ])
              |> ignore
            }
            @bridge.call(v_section.val, "append", [v_card]) |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_result, "groups"), "length"),
                  @bridge.get(v_shown.val, "length"),
                  ">",
                ),
              ),
            ) {
            @bridge.call(v_section.val, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.value(
                  "Showing the first " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(bindings, "MATERIAL_LIMITS"),
                      "shown",
                    ),
                  ) +
                  " groups by observation count, then pack/reference. Filter layers to narrow discovery.",
                ),
              ]),
            ])
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.call(v_section.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("pack-layer-empty"),
              @bridge.get(v_error, "message"),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_section.val = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("pack-material-discovery"),
    ])
    @bridge.put(
      @bridge.get(v_section.val, "dataset"),
      "materialDiscovery",
      @bridge.value("true"),
    )
    |> ignore
    v_drafts.val = @bridge.construct(@bridge.global("Map"), [])
    v_state.val = @bridge.null_value
    v_active_dialog.val = @bridge.null_value
    return @bridge.object([
      ("section", v_section.val),
      ("refresh", v_refresh.val),
    ])
  })
  @bridge.object([("createMaterialDiscovery", v_create_material_discovery.val)])
}
