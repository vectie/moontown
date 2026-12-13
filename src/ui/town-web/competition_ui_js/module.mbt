///|
/// src/ui/rabbita-town/competition-ui.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_safe_external_u_r_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_filter_f_a_q : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_tracks : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_competition_calendar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_competition_rubric : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_editor_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_submission_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_competition_u_i : Ref[@bridge.V] = Ref(@bridge.missing)
  // Contest Express extends the Challenge ledger with competition journeys.
  v_safe_external_u_r_l.val = @bridge.value((v_value : @bridge.V) => {
    match
      @bridge.attempt(() => {
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          v_value,
        ])
        return Some(
          if @bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("https:"), @bridge.value("http:")]),
                "includes",
                [@bridge.get(v_url, "protocol")],
              ),
            ) {
            @bridge.get(v_url, "href")
          } else {
            @bridge.null_value
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_filter_f_a_q.val = @bridge.value((v_items : @bridge.V, v_query : @bridge.V) => {
    let v_needle : @bridge.V = @bridge.call(
      @bridge.call(v_query, "trim", []),
      "toLocaleLowerCase",
      [],
    )
    return @bridge.call(v_items, "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.call(
          @bridge.call(
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_item, "category")) +
              " " +
              @bridge.text(@bridge.get(v_item, "question")) +
              " " +
              @bridge.text(@bridge.get(v_item, "answer")) +
              "",
            ),
            "toLocaleLowerCase",
            [],
          ),
          "includes",
          [v_needle],
        )
      }),
    ])
  })
  v_validate_tracks.val = @bridge.value((v_tracks : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_tracks, "length"))),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Add at least one competition track."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.construct(@bridge.global("Set"), [
                @bridge.call(v_tracks, "map", [
                  @bridge.value((v_track : @bridge.V) => {
                    @bridge.get(v_track, "id")
                  }),
                ]),
              ]),
              "size",
            ),
            @bridge.get(v_tracks, "length"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Every track needs a unique ID."),
        ]),
      )
    }
    for item_700 in @bridge.entries(v_tracks) {
      let v_track : @bridge.V = item_700
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-z0-9-]{1,64}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_track, "id")],
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_track, "name"), "trim", []),
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Each track needs a lowercase ID and name."),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_track, "scoring_mode"),
              @bridge.value("metric"),
            ),
          ),
        ) {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_track, "runner_key"))),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_track, "name")) +
                ": choose a registered benchmark runner.",
              ),
            ]),
          )
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_track, "metrics"), "length"),
              ),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_track, "name")) +
                ": add at least one metric.",
              ),
            ]),
          )
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(@bridge.get(v_track, "metrics"), "map", [
                      @bridge.value((v_metric : @bridge.V) => {
                        @bridge.get(v_metric, "id")
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.get(@bridge.get(v_track, "metrics"), "length"),
              ),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_track, "name")) +
                ": metric IDs must be unique.",
              ),
            ]),
          )
        }
        for item_1250 in @bridge.entries(@bridge.get(v_track, "metrics")) {
          let v_metric : @bridge.V = item_1250
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_metric, "id")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_metric, "label")),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(@bridge.global("Number"), "isFinite", [
                              @bridge.get(v_metric, "baseline"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_metric, "baseline"),
                          @bridge.value(0),
                          "<=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isFinite", [
                          @bridge.get(v_metric, "weight"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_metric, "weight"),
                      @bridge.value(0),
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_track, "name")) +
                  ": metrics need a name, positive baseline, and positive weight.",
                ),
              ]),
            )
          }
        }
        for item_1556 in @bridge.entries(@bridge.get(v_track, "gates")) {
          let v_gate : @bridge.V = item_1556
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_track, "metrics"), "some", [
                      @bridge.value((v_metric : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_metric, "id"),
                            @bridge.get(v_gate, "metric_id"),
                          ),
                        )
                      }),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isFinite", [
                        @bridge.get(v_gate, "threshold"),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_track, "name")) +
                  ": each qualification gate must reference a metric and threshold.",
                ),
              ]),
            )
          }
        }
      }
    }
    return v_tracks
  })
  v_validate_competition_calendar.val = @bridge.value((
    v_program : @bridge.V,
    v_deadline_ms : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.global("Intl"), "DateTimeFormat"),
            [
              @bridge.value("en"),
              @bridge.object([("timeZone", @bridge.get(v_program, "timezone"))]),
            ],
          ),
          "format",
          [],
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Choose a valid IANA time zone, such as Asia/Shanghai or UTC.",
            ),
          ]),
        )
    }
    let v_open : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_program, "registration_open_ms"),
    ])
    let v_close : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_program, "registration_close_ms"),
    ])
    let v_submissions : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_program, "submission_open_ms"),
    ])
    let v_review : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_program, "review_close_ms"),
    ])
    let v_deadline : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      v_deadline_ms,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list([
                          v_open, v_close, v_submissions, v_review, v_deadline,
                        ]),
                        "every",
                        [@bridge.get(@bridge.global("Number"), "isFinite")],
                      ),
                    ),
                  ),
                  () => @bridge.value(@bridge.compare(v_open, v_close, ">")),
                ),
                () => @bridge.value(@bridge.compare(v_open, v_submissions, ">")),
              ),
              () => @bridge.value(@bridge.compare(v_close, v_deadline, ">")),
            ),
            () => {
              @bridge.value(@bridge.compare(v_submissions, v_deadline, ">="))
            },
          ),
          () => @bridge.value(@bridge.compare(v_review, v_deadline, "<")),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Calendar order: registration opens before registration closes and submissions open; both close by the submission deadline; review closes after the deadline.",
          ),
        ]),
      )
    }
    return v_program
  })
  v_parse_competition_rubric.val = @bridge.value((
    v_text : @bridge.V,
    v_tracks : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.call(v_text, "trim", []))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_tracks, "some", [
                  @bridge.value((v_track : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_track, "scoring_mode"),
                        @bridge.value("rubric"),
                      ),
                    )
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.list([])
    }
    let v_result : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(v_text, "split", [@bridge.value("\n")]),
          "map",
          [
            @bridge.value((v_line : @bridge.V) => {
              @bridge.call(v_line, "trim", [])
            }),
          ],
        ),
        "filter",
        [@bridge.global("Boolean")],
      ),
      "map",
      [
        @bridge.value((v_line : @bridge.V) => {
          let group_2895 : @bridge.V = @bridge.call(
            @bridge.call(v_line, "split", [@bridge.value("|")]),
            "map",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.call(v_item, "trim", [])
              }),
            ],
          )
          let v_id : @bridge.V = @bridge.get(group_2895, "0")
          let v_label : @bridge.V = @bridge.get(group_2895, "1")
          let v_points : @bridge.V = @bridge.get(group_2895, "2")
          let v_extra : @bridge.V = @bridge.call(group_2895, "slice", [
            @bridge.value(3),
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_extra, "length"), () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^[a-z0-9-]{1,64}$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [@bridge.alternative(v_id, () => @bridge.value(""))],
                        ),
                      ),
                    )
                  }),
                  () => @bridge.value(!@bridge.truth(v_label)),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^[1-9]\\d*$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [@bridge.alternative(v_points, () => @bridge.value(""))],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Use id | Label | Max points for each rubric line.",
                ),
              ]),
            )
          }
          return @bridge.object([
            ("id", v_id),
            ("label", v_label),
            ("max_points", @bridge.invoke(@bridge.global("Number"), [v_points])),
          ])
        }),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_result, "length"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(v_result, "map", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.get(v_item, "id")
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.get(v_result, "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Add unique rubric criteria for human review tracks."),
        ]),
      )
    }
    return v_result
  })
  v_create_editor_control.val = @bridge.value((
    v_document : @bridge.V,
    v_key : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_value : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_options : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_tag : @bridge.V = if @bridge.truth(@bridge.get(v_options, "choices")) {
      @bridge.value("select")
    } else if @bridge.truth(@bridge.get(v_options, "multiline")) {
      @bridge.value("textarea")
    } else {
      @bridge.value("input")
    }
    let v_control : @bridge.V = @bridge.call(v_document, "createElement", [
      v_tag,
    ])
    @bridge.put(@bridge.get(v_control, "dataset"), "field", v_key) |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
      ) {
      @bridge.put(
        v_control,
        "type",
        @bridge.alternative(@bridge.get(v_options, "type"), () => {
          @bridge.value("text")
        }),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_tag, @bridge.value("select"))),
      ) {
      for item_3701 in @bridge.entries(@bridge.get(v_options, "choices")) {
        let group_3712 : @bridge.V = item_3701
        let v_id : @bridge.V = @bridge.get(group_3712, "0")
        let v_title : @bridge.V = @bridge.get(group_3712, "1")
        let v_option : @bridge.V = @bridge.call(v_document, "createElement", [
          @bridge.value("option"),
        ])
        @bridge.put(v_option, "value", v_id) |> ignore
        @bridge.put(v_option, "textContent", v_title) |> ignore
        @bridge.call(v_control, "add", [v_option]) |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_tag, @bridge.value("textarea"))),
      ) {
      @bridge.put(v_control, "rows", @bridge.value(2)) |> ignore
    }
    if @bridge.truth(@bridge.get(v_options, "required")) {
      @bridge.put(v_control, "required", @bridge.value(true)) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_options, "min"), @bridge.missing),
            )
          },
        ),
      ) {
      @bridge.put(v_control, "min", @bridge.get(v_options, "min")) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
          () => @bridge.get(v_options, "step"),
        ),
      ) {
      @bridge.put(v_control, "step", @bridge.get(v_options, "step")) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_tag, @bridge.value("select"))),
          () => @bridge.get(v_options, "placeholder"),
        ),
      ) {
      @bridge.put(
        v_control,
        "placeholder",
        @bridge.get(v_options, "placeholder"),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
          () => @bridge.get(v_options, "pattern"),
        ),
      ) {
      @bridge.put(v_control, "pattern", @bridge.get(v_options, "pattern"))
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_tag, @bridge.value("select"))),
          () => @bridge.get(v_options, "maxLength"),
        ),
      ) {
      @bridge.put(v_control, "maxLength", @bridge.get(v_options, "maxLength"))
      |> ignore
    }
    @bridge.put(v_control, "value", v_value) |> ignore
    return v_control
  })
  v_submission_status.val = @bridge.value((
    v_submission : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_runs : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.list([]))
    let v_evaluations : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.list([])
    })
    let v_appeals : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.list([]))
    let v_relevant : @bridge.V = @bridge.call(v_runs, "filter", [
      @bridge.value((v_run : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_run, "submission_id"),
            @bridge.get(v_submission, "id"),
          ),
        )
      }),
    ])
    let v_latest : @bridge.V = @bridge.get(
      v_relevant,
      @bridge.text(
        @bridge.value(
          @bridge.number(@bridge.get(v_relevant, "length")) -
          @bridge.number(@bridge.value(1)),
        ),
      ),
    )
    let v_appeal : @bridge.V = @bridge.call(v_appeals, "find", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "submission_id"),
              @bridge.get(v_submission, "id"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "state"), @bridge.value("open")),
            )
          },
        )
      }),
    ])
    if @bridge.truth(v_appeal) {
      return @bridge.value("Appeal open")
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_latest, "state"),
              @bridge.value("approved"),
            ),
          ),
          () => {
            @bridge.method_if(@bridge.get(v_latest, "reason"), "startsWith", [
              @bridge.value("Unranked: qualification gates failed"),
            ])
          },
        ),
      ) {
      return @bridge.value("Approved · unranked")
    }
    if @bridge.truth(v_latest) {
      return @bridge.alternative(
        @bridge.get(
          @bridge.object([
            ("queued", @bridge.value("Queued")),
            ("running", @bridge.value("Running")),
            ("failed", @bridge.value("Run failed")),
            ("review", @bridge.value("Awaiting approval")),
            ("approved", @bridge.value("Approved · provisional")),
            ("rejected", @bridge.value("Rejected")),
          ]),
          @bridge.text(@bridge.get(v_latest, "state")),
        ),
        () => @bridge.get(v_latest, "state"),
      )
    }
    return if @bridge.truth(
        @bridge.call(v_evaluations, "some", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "submission_id"),
                @bridge.get(v_submission, "id"),
              ),
            )
          }),
        ]),
      ) {
      @bridge.value("Reviewed · provisional")
    } else {
      @bridge.value("Awaiting review")
    }
  })
  v_create_competition_u_i.val = @bridge.value((v_context : @bridge.V) => {
    let v_get_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_get_challenge : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_get_challenge_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_submit : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_set_options : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_material_list : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pretty_time : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_append : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_by_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_list : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_uid : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_current_tab : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_material_team : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_form : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fields : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_program : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_viewer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_actor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_can_review : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_own_teams : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_profile : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_external_link : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_read_row : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_row_editor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_metric_spec : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_gate_spec : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_editorial_specs : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_editor_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_rubric_requirement : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_add_track : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tracks_from_editors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_date_value : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_local_date : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_collect_program : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_active_book_release : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save_program : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update_authoring : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_load_builder : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_switch_tab : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_public : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_f_a_q : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_board : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_add_material : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_reset_materials : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_submission_package : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_invites : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_team_management : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_receipts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_review_queue : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_controls : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    v_button.val = @bridge.value((
      v_label : @bridge.V,
      v_handler : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_style : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value("button button-light")
      })
      let v_element : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("button"),
        v_style,
        v_label,
      ])
      @bridge.put(v_element, "type", @bridge.value("button")) |> ignore
      @bridge.call(v_element, "addEventListener", [
        @bridge.value("click"),
        v_handler,
      ])
      |> ignore
      return v_element
    })
    v_external_link.val = @bridge.value((v_label : @bridge.V, v_url : @bridge.V) => {
      let v_safe : @bridge.V = @bridge.invoke(v_safe_external_u_r_l.val, [v_url])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_safe))) {
        return @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value("muted-note"),
          v_label,
        ])
      }
      let v_link : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("a"),
        @bridge.value(""),
        v_label,
      ])
      @bridge.put(v_link, "href", v_safe) |> ignore
      @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
      @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer")) |> ignore
      return v_link
    })
    v_field.val = @bridge.value((
      v_parent : @bridge.V,
      v_key : @bridge.V,
      v_label : @bridge.V,
      arg_3 : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_value : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(""))
      let v_options : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.object([])
      })
      let v_wrapper : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("label"),
        @bridge.value(""),
        v_label,
      ])
      let v_input : @bridge.V = @bridge.invoke(v_create_editor_control.val, [
        @bridge.global("document"),
        v_key,
        v_value,
        v_options,
      ])
      @bridge.call(v_wrapper, "append", [v_input]) |> ignore
      @bridge.call(v_parent, "append", [v_wrapper]) |> ignore
      return v_input
    })
    v_read_row.val = @bridge.value((v_row : @bridge.V) => {
      let v_output : @bridge.V = @bridge.object([])
      for
        item_7577 in @bridge.entries(
          @bridge.call(v_row, "querySelectorAll", [
            @bridge.value(
              ":scope > label > [data-field], :scope > .editor-grid > label > [data-field]",
            ),
          ]),
        ) {
        let v_input : @bridge.V = item_7577
        @bridge.put(
          v_output,
          @bridge.text(@bridge.get(@bridge.get(v_input, "dataset"), "field")),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_input, "type"),
                  @bridge.value("number"),
                ),
              ),
            ) {
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_input, "value"),
            ])
          } else {
            @bridge.call(@bridge.get(v_input, "value"), "trim", [])
          },
        )
        |> ignore
      }
      return v_output
    })
    v_row_editor.val = @bridge.value((
      v_container : @bridge.V,
      v_values : @bridge.V,
      v_spec : @bridge.V,
    ) => {
      let v_row : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("editor-row"),
      ])
      let v_grid : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("editor-grid"),
      ])
      for item_7956 in @bridge.entries(v_spec) {
        let group_7967 : @bridge.V = item_7956
        let v_key : @bridge.V = @bridge.get(group_7967, "0")
        let v_label : @bridge.V = @bridge.get(group_7967, "1")
        let v_options : @bridge.V = @bridge.get(group_7967, "2")
        @bridge.invoke(v_field.val, [
          v_grid,
          v_key,
          v_label,
          @bridge.or_else(@bridge.get(v_values, @bridge.text(v_key)), () => {
            @bridge.value("")
          }),
          @bridge.alternative(v_options, () => @bridge.object([])),
        ])
        |> ignore
      }
      @bridge.invoke(v_append.val, [
        v_row,
        v_grid,
        @bridge.invoke(v_button.val, [
          @bridge.value("Remove"),
          @bridge.value(() => @bridge.call(v_row, "remove", [])),
          @bridge.value("text-button remove-row"),
        ]),
      ])
      |> ignore
      @bridge.call(v_container, "append", [v_row]) |> ignore
      return v_row
    })
    v_update_rubric_requirement.val = @bridge.value(() => {
      @bridge.put(
        @bridge.get(v_fields.val, "rubric"),
        "required",
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.invoke(v_by_id.val, [@bridge.value("track-editors")]),
                  "querySelectorAll",
                  [@bridge.value("[data-field=\"scoring_mode\"]")],
                ),
              ]),
            ]),
          ),
          "some",
          [
            @bridge.value((v_input : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_input, "value"),
                  @bridge.value("rubric"),
                ),
              )
            }),
          ],
        ),
      )
      |> ignore
      @bridge.missing
    })
    v_add_track.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_value : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      let v_editor : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("fieldset"),
        @bridge.value("track-editor"),
      ])
      @bridge.invoke(v_append.val, [
        v_editor,
        @bridge.invoke(v_node.val, [
          @bridge.value("legend"),
          @bridge.value(""),
          @bridge.alternative(@bridge.get(v_value, "name"), () => {
            @bridge.value("Competition track")
          }),
        ]),
      ])
      |> ignore
      let v_grid : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("editor-grid"),
      ])
      @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("id"),
        @bridge.value("Track ID"),
        @bridge.alternative(@bridge.get(v_value, "id"), () => @bridge.value("")),
        @bridge.object([
          ("required", @bridge.value(true)),
          ("placeholder", @bridge.value("voice-speed")),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("name"),
        @bridge.value("Track name"),
        @bridge.alternative(@bridge.get(v_value, "name"), () => {
          @bridge.value("")
        }),
        @bridge.object([("required", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("description"),
        @bridge.value("Description & eligibility"),
        @bridge.alternative(@bridge.get(v_value, "description"), () => {
          @bridge.value("")
        }),
        @bridge.object([
          ("required", @bridge.value(true)),
          ("multiline", @bridge.value(true)),
        ]),
      ])
      |> ignore
      let v_mode : @bridge.V = @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("scoring_mode"),
        @bridge.value("Evaluation"),
        @bridge.alternative(@bridge.get(v_value, "scoring_mode"), () => {
          @bridge.value("rubric")
        }),
        @bridge.object([
          (
            "choices",
            @bridge.list([
              @bridge.list([
                @bridge.value("rubric"),
                @bridge.value("Human rubric review"),
              ]),
              @bridge.list([
                @bridge.value("metric"),
                @bridge.value("Measured benchmark + approval"),
              ]),
            ]),
          ),
        ]),
      ])
      @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("runner_key"),
        @bridge.value("Registered runner key"),
        @bridge.alternative(@bridge.get(v_value, "runner_key"), () => {
          @bridge.value("")
        }),
        @bridge.object([
          ("placeholder", @bridge.value("Operator-configured runner name")),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_field.val, [
        v_grid,
        @bridge.value("required_materials"),
        @bridge.value("Required material kinds"),
        @bridge.call(
          @bridge.alternative(@bridge.get(v_value, "required_materials"), () => {
            @bridge.list([@bridge.value("source"), @bridge.value("report")])
          }),
          "join",
          [@bridge.value("\n")],
        ),
        @bridge.object([
          ("multiline", @bridge.value(true)),
          ("placeholder", @bridge.value("source\nreport\ncontainer")),
        ]),
      ])
      |> ignore
      @bridge.call(v_editor, "append", [v_grid]) |> ignore
      let v_measured : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("metric-editor"),
      ])
      let v_metrics : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("metric-rows"),
      ])
      let v_gates : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("gate-rows"),
      ])
      @bridge.invoke(v_append.val, [
        v_measured,
        @bridge.invoke(v_node.val, [
          @bridge.value("h4"),
          @bridge.value(""),
          @bridge.value("Measured metrics"),
        ]),
        v_metrics,
        @bridge.invoke(v_button.val, [
          @bridge.value("Add metric"),
          @bridge.value(() => {
            @bridge.invoke(v_row_editor.val, [
              v_metrics,
              @bridge.object([
                ("direction", @bridge.value("min")),
                ("baseline", @bridge.value(1)),
                ("weight", @bridge.value(1)),
              ]),
              v_metric_spec.val,
            ])
          }),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("h4"),
          @bridge.value(""),
          @bridge.value("Qualification gates"),
        ]),
        v_gates,
        @bridge.invoke(v_button.val, [
          @bridge.value("Add qualification gate"),
          @bridge.value(() => {
            @bridge.invoke(v_row_editor.val, [
              v_gates,
              @bridge.object([]),
              v_gate_spec.val,
            ])
          }),
        ]),
      ])
      |> ignore
      for
        item_11138 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_value, "metrics"), () => {
            @bridge.list([])
          }),
        ) {
        let v_metric : @bridge.V = item_11138
        @bridge.invoke(v_row_editor.val, [
          v_metrics,
          v_metric,
          v_metric_spec.val,
        ])
        |> ignore
      }
      for
        item_11223 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_value, "gates"), () => {
            @bridge.list([])
          }),
        ) {
        let v_gate : @bridge.V = item_11223
        @bridge.invoke(v_row_editor.val, [v_gates, v_gate, v_gate_spec.val])
        |> ignore
      }
      let v_update_mode : @bridge.V = @bridge.value(() => {
        @bridge.put(
          v_measured,
          "hidden",
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_mode, "value"),
              @bridge.value("metric"),
            ),
          ),
        )
        |> ignore
        for
          item_11368 in @bridge.entries(
            @bridge.call(v_measured, "querySelectorAll", [
              @bridge.value("input,select,textarea"),
            ]),
          ) {
          let v_input : @bridge.V = item_11368
          @bridge.put(v_input, "disabled", @bridge.get(v_measured, "hidden"))
          |> ignore
        }
        @bridge.invoke(v_update_rubric_requirement.val, []) |> ignore
        @bridge.missing
      })
      @bridge.invoke(v_update_mode, []) |> ignore
      @bridge.call(v_mode, "addEventListener", [
        @bridge.value("change"),
        v_update_mode,
      ])
      |> ignore
      @bridge.invoke(v_append.val, [
        v_editor,
        v_measured,
        @bridge.invoke(v_button.val, [
          @bridge.value("Remove track"),
          @bridge.value(() => {
            @bridge.call(v_editor, "remove", []) |> ignore
            @bridge.invoke(v_update_rubric_requirement.val, []) |> ignore
            @bridge.missing
          }),
          @bridge.value("text-button remove-row"),
        ]),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_by_id.val, [@bridge.value("track-editors")]),
        "append",
        [v_editor],
      )
      |> ignore
      @bridge.invoke(v_update_rubric_requirement.val, []) |> ignore
      @bridge.missing
    })
    v_tracks_from_editors.val = @bridge.value(() => {
      return @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(
                @bridge.invoke(v_by_id.val, [@bridge.value("track-editors")]),
                "children",
              ),
            ]),
          ]),
        ),
        "map",
        [
          @bridge.value((v_editor : @bridge.V) => {
            let v_track : @bridge.V = @bridge.invoke(v_read_row.val, [v_editor])
            @bridge.put(
              v_track,
              "required_materials",
              @bridge.invoke(v_list.val, [
                @bridge.get(v_track, "required_materials"),
              ]),
            )
            |> ignore
            @bridge.put(
              v_track,
              "metrics",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_track, "scoring_mode"),
                      @bridge.value("metric"),
                    ),
                  ),
                ) {
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(
                          @bridge.call(v_editor, "querySelector", [
                            @bridge.value(".metric-rows"),
                          ]),
                          "children",
                        ),
                      ]),
                    ]),
                  ),
                  "map",
                  [v_read_row.val],
                )
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_track,
              "gates",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_track, "scoring_mode"),
                      @bridge.value("metric"),
                    ),
                  ),
                ) {
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(
                          @bridge.call(v_editor, "querySelector", [
                            @bridge.value(".gate-rows"),
                          ]),
                          "children",
                        ),
                      ]),
                    ]),
                  ),
                  "map",
                  [v_read_row.val],
                )
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_track, "scoring_mode"),
                    @bridge.value("rubric"),
                  ),
                ),
              ) {
              @bridge.put(v_track, "runner_key", @bridge.value("")) |> ignore
            }
            return v_track
          }),
        ],
      )
    })
    v_date_value.val = @bridge.value((v_value : @bridge.V) => {
      let v_millis : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("Date"), [v_value]),
        "getTime",
        [],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_millis]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Complete every calendar date."),
          ]),
        )
      }
      return @bridge.invoke(@bridge.global("String"), [v_millis])
    })
    v_local_date.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.invoke(@bridge.global("Number"), [v_value])),
          ),
        ) {
        return @bridge.value("")
      }
      let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
        @bridge.invoke(@bridge.global("Number"), [v_value]),
      ])
      return @bridge.call(
        @bridge.call(
          @bridge.construct(@bridge.global("Date"), [
            @bridge.value(
              @bridge.number(@bridge.call(v_date, "getTime", [])) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.call(v_date, "getTimezoneOffset", [])) *
                  @bridge.number(@bridge.value(60000)),
                ),
              ),
            ),
          ]),
          "toISOString",
          [],
        ),
        "slice",
        [@bridge.value(0), @bridge.value(16)],
      )
    })
    v_collect_program.val = @bridge.value(() => {
      let v_challenge : @bridge.V = @bridge.method_if(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "challenges"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.call(
                  @bridge.get(@bridge.get(v_fields.val, "id"), "value"),
                  "trim",
                  [],
                ),
              ),
            )
          }),
        ],
      )
      let v_previous : @bridge.V = @bridge.method_if(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "programs"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.call(
                  @bridge.get(@bridge.get(v_fields.val, "id"), "value"),
                  "trim",
                  [],
                ),
              ),
            )
          }),
        ],
      )
      let v_tracks : @bridge.V = @bridge.invoke(v_validate_tracks.val, [
        @bridge.invoke(v_tracks_from_editors.val, []),
      ])
      let v_brief : @bridge.V = @bridge.object([
        (
          "id",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "id"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "name",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "name"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "topic",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "topic"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "scope",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "scope"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "possibility_wiki",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "possibility_wiki"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "first_person_solution",
          @bridge.call(
            @bridge.get(
              @bridge.get(v_fields.val, "first_person_solution"),
              "value",
            ),
            "trim",
            [],
          ),
        ),
        (
          "deadline_ms",
          @bridge.invoke(v_date_value.val, [
            @bridge.get(@bridge.get(v_fields.val, "deadline_ms"), "value"),
          ]),
        ),
        (
          "benchmark_version",
          @bridge.alternative(@bridge.get(v_challenge, "benchmark_version"), () => {
            @bridge.value(1)
          }),
        ),
        (
          "benchmark_materials",
          @bridge.invoke(v_list.val, [
            @bridge.get(
              @bridge.get(v_fields.val, "benchmark_materials"),
              "value",
            ),
          ]),
        ),
        (
          "evaluation_materials",
          @bridge.invoke(v_list.val, [
            @bridge.get(
              @bridge.get(v_fields.val, "evaluation_materials"),
              "value",
            ),
          ]),
        ),
        (
          "rubric",
          @bridge.invoke(v_parse_competition_rubric.val, [
            @bridge.get(@bridge.get(v_fields.val, "rubric"), "value"),
            v_tracks,
          ]),
        ),
        (
          "published",
          @bridge.alternative(@bridge.get(v_challenge, "published"), () => {
            @bridge.value(false)
          }),
        ),
      ])
      let v_record : @bridge.V = @bridge.object([
        ("challenge_id", @bridge.get(v_brief, "id")),
        (
          "state",
          @bridge.alternative(@bridge.get(v_previous, "state"), () => {
            @bridge.value("draft")
          }),
        ),
        (
          "organizer",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "organizer"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "timezone",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "timezone"), "value"),
            "trim",
            [],
          ),
        ),
        (
          "registration_open_ms",
          @bridge.invoke(v_date_value.val, [
            @bridge.get(
              @bridge.get(v_fields.val, "registration_open_ms"),
              "value",
            ),
          ]),
        ),
        (
          "registration_close_ms",
          @bridge.invoke(v_date_value.val, [
            @bridge.get(
              @bridge.get(v_fields.val, "registration_close_ms"),
              "value",
            ),
          ]),
        ),
        (
          "submission_open_ms",
          @bridge.invoke(v_date_value.val, [
            @bridge.get(
              @bridge.get(v_fields.val, "submission_open_ms"),
              "value",
            ),
          ]),
        ),
        (
          "review_close_ms",
          @bridge.invoke(v_date_value.val, [
            @bridge.get(@bridge.get(v_fields.val, "review_close_ms"), "value"),
          ]),
        ),
        (
          "max_team_size",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(@bridge.get(v_fields.val, "max_team_size"), "value"),
          ]),
        ),
        (
          "daily_submission_limit",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(
              @bridge.get(v_fields.val, "daily_submission_limit"),
              "value",
            ),
          ]),
        ),
        (
          "contact_url",
          @bridge.call(
            @bridge.get(@bridge.get(v_fields.val, "contact_url"), "value"),
            "trim",
            [],
          ),
        ),
        ("tracks", v_tracks),
        (
          "evaluator_ids",
          @bridge.invoke(v_list.val, [
            @bridge.get(@bridge.get(v_fields.val, "evaluator_ids"), "value"),
          ]),
        ),
        (
          "announcements",
          @bridge.alternative(@bridge.get(v_previous, "announcements"), () => {
            @bridge.list([])
          }),
        ),
        (
          "prizes",
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(
                    @bridge.invoke(v_by_id.val, [@bridge.value("prize-editors")]),
                    "children",
                  ),
                ]),
              ]),
            ),
            "map",
            [v_read_row.val],
          ),
        ),
        (
          "partners",
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(
                    @bridge.invoke(v_by_id.val, [
                      @bridge.value("partner-editors"),
                    ]),
                    "children",
                  ),
                ]),
              ]),
            ),
            "map",
            [v_read_row.val],
          ),
        ),
        (
          "faq",
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(
                    @bridge.invoke(v_by_id.val, [@bridge.value("faq-editors")]),
                    "children",
                  ),
                ]),
              ]),
            ),
            "map",
            [v_read_row.val],
          ),
        ),
      ])
      @bridge.invoke(v_validate_competition_calendar.val, [
        v_record,
        @bridge.get(v_brief, "deadline_ms"),
      ])
      |> ignore
      return @bridge.object([("brief", v_brief), ("program", v_record)])
    })
    v_active_book_release.val = @bridge.value((v_id : @bridge.V) => {
      return @bridge.method_if(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "book_publications"),
        "findLast",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "challenge_id"), v_id),
            )
          }),
        ],
      )
    })
    v_update_authoring.val = @bridge.value(() => {
      @bridge.put(
        v_save_program.val,
        "disabled",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.invoke(v_active_book_release.val, [
            @bridge.call(
              @bridge.get(@bridge.get(v_fields.val, "id"), "value"),
              "trim",
              [],
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_load_builder.val = @bridge.value((
      v_record : @bridge.V,
      v_brief : @bridge.V,
    ) => {
      @bridge.call(v_form.val, "reset", []) |> ignore
      for
        item_17041 in @bridge.entries(
          @bridge.list([
            @bridge.value("track-editors"),
            @bridge.value("prize-editors"),
            @bridge.value("partner-editors"),
            @bridge.value("faq-editors"),
          ]),
        ) {
        let v_container : @bridge.V = item_17041
        @bridge.call(
          @bridge.invoke(v_by_id.val, [v_container]),
          "replaceChildren",
          [],
        )
        |> ignore
      }
      if @bridge.truth(@bridge.and_then(v_record, () => v_brief)) {
        for
          item_17202 in @bridge.entries(
            @bridge.list([
              @bridge.value("id"),
              @bridge.value("name"),
              @bridge.value("topic"),
              @bridge.value("scope"),
              @bridge.value("possibility_wiki"),
              @bridge.value("first_person_solution"),
            ]),
          ) {
          let v_key : @bridge.V = item_17202
          @bridge.put(
            @bridge.get(v_fields.val, @bridge.text(v_key)),
            "value",
            @bridge.get(v_brief, @bridge.text(v_key)),
          )
          |> ignore
        }
        for
          item_17336 in @bridge.entries(
            @bridge.list([
              @bridge.value("organizer"),
              @bridge.value("timezone"),
              @bridge.value("max_team_size"),
              @bridge.value("daily_submission_limit"),
              @bridge.value("contact_url"),
            ]),
          ) {
          let v_key : @bridge.V = item_17336
          @bridge.put(
            @bridge.get(v_fields.val, @bridge.text(v_key)),
            "value",
            @bridge.get(v_record, @bridge.text(v_key)),
          )
          |> ignore
        }
        for
          item_17477 in @bridge.entries(
            @bridge.list([
              @bridge.value("registration_open_ms"),
              @bridge.value("registration_close_ms"),
              @bridge.value("submission_open_ms"),
              @bridge.value("review_close_ms"),
            ]),
          ) {
          let v_key : @bridge.V = item_17477
          @bridge.put(
            @bridge.get(v_fields.val, @bridge.text(v_key)),
            "value",
            @bridge.invoke(v_local_date.val, [
              @bridge.get(v_record, @bridge.text(v_key)),
            ]),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.get(v_fields.val, "deadline_ms"),
          "value",
          @bridge.invoke(v_local_date.val, [@bridge.get(v_brief, "deadline_ms")]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_fields.val, "benchmark_materials"),
          "value",
          @bridge.call(
            @bridge.alternative(@bridge.get(v_brief, "benchmark_materials"), () => {
              @bridge.list([])
            }),
            "join",
            [@bridge.value("\n")],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_fields.val, "evaluation_materials"),
          "value",
          @bridge.call(
            @bridge.alternative(@bridge.get(v_brief, "evaluation_materials"), () => {
              @bridge.list([])
            }),
            "join",
            [@bridge.value("\n")],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_fields.val, "rubric"),
          "value",
          @bridge.call(
            @bridge.call(
              @bridge.alternative(@bridge.get(v_brief, "rubric"), () => {
                @bridge.list([])
              }),
              "map",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_item, "id")) +
                    " | " +
                    @bridge.text(@bridge.get(v_item, "label")) +
                    " | " +
                    @bridge.text(@bridge.get(v_item, "max_points")) +
                    "",
                  )
                }),
              ],
            ),
            "join",
            [@bridge.value("\n")],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_fields.val, "evaluator_ids"),
          "value",
          @bridge.call(
            @bridge.alternative(@bridge.get(v_record, "evaluator_ids"), () => {
              @bridge.list([])
            }),
            "join",
            [@bridge.value("\n")],
          ),
        )
        |> ignore
        for item_18070 in @bridge.entries(@bridge.get(v_record, "tracks")) {
          let v_track : @bridge.V = item_18070
          @bridge.invoke(v_add_track.val, [v_track]) |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_record, "tracks"), "length"),
              ),
            ),
          ) {
          @bridge.invoke(v_add_track.val, []) |> ignore
        }
        for
          item_18171 in @bridge.entries(
            @bridge.call(@bridge.global("Object"), "keys", [
              v_editorial_specs.val,
            ]),
          ) {
          let v_kind : @bridge.V = item_18171
          for
            item_18219 in @bridge.entries(
              @bridge.alternative(
                @bridge.get(
                  v_record,
                  @bridge.text(
                    @bridge.get(
                      @bridge.object([
                        ("prize", @bridge.value("prizes")),
                        ("partner", @bridge.value("partners")),
                        ("faq", @bridge.value("faq")),
                      ]),
                      @bridge.text(v_kind),
                    ),
                  ),
                ),
                () => @bridge.list([]),
              ),
            ) {
            let v_item : @bridge.V = item_18219
            @bridge.invoke(v_row_editor.val, [
              @bridge.invoke(v_by_id.val, [
                @bridge.get(v_editor_id.val, @bridge.text(v_kind)),
              ]),
              v_item,
              @bridge.get(v_editorial_specs.val, @bridge.text(v_kind)),
            ])
            |> ignore
          }
        }
      } else {
        @bridge.invoke(v_add_track.val, []) |> ignore
      }
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("program-preview")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.invoke(v_update_authoring.val, []) |> ignore
      @bridge.missing
    })
    v_switch_tab.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
      let mut v_id = v_id
      let v_update_hash : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(true)
      })
      let v_tab : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("[data-tab=\"" + @bridge.text(v_id) + "\"]")],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_tab)), () => {
            @bridge.get(v_tab, "hidden")
          }),
        ) {
        ({
          v_id = @bridge.value("challenge")
          v_id
        })
        |> ignore
      }
      ({
        v_current_tab.val = v_id
        v_current_tab.val
      })
      |> ignore
      for
        item_18639 in @bridge.entries(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("[data-tab]"),
          ]),
        ) {
        let v_button : @bridge.V = item_18639
        let v_selected : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_button, "dataset"), "tab"),
            v_id,
          ),
        )
        if @bridge.truth(v_selected) {
          @bridge.call(v_button, "setAttribute", [
            @bridge.value("aria-current"),
            @bridge.value("page"),
          ])
          |> ignore
        } else {
          @bridge.call(v_button, "removeAttribute", [
            @bridge.value("aria-current"),
          ])
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_by_id.val, [
            @bridge.get(@bridge.get(v_button, "dataset"), "tab"),
          ]),
          "hidden",
          @bridge.value(!@bridge.truth(v_selected)),
        )
        |> ignore
      }
      if @bridge.truth(v_update_hash) {
        @bridge.call(@bridge.global("history"), "replaceState", [
          @bridge.null_value,
          @bridge.value(""),
          @bridge.value("#" + @bridge.text(v_id) + ""),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_render_public.val = @bridge.value((
      v_record : @bridge.V,
      v_brief : @bridge.V,
    ) => {
      let v_tracks : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("event-state")]),
        "textContent",
        if @bridge.truth(v_record) {
          @bridge.alternative(
            @bridge.get(
              @bridge.object([
                ("draft", @bridge.value("Draft · visible to Mayor")),
                ("open", @bridge.value("Open competition")),
                ("paused", @bridge.value("Paused")),
                ("evaluating", @bridge.value("Evaluation period")),
                ("final", @bridge.value("Final results")),
              ]),
              @bridge.text(@bridge.get(v_record, "state")),
            ),
            () => @bridge.get(v_record, "state"),
          )
        } else if @bridge.truth(v_brief) {
          @bridge.value("Community challenge")
        } else {
          @bridge.value("No competition selected")
        },
      )
      |> ignore
      let v_calendar : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("event-calendar"),
      ])
      @bridge.call(v_calendar, "replaceChildren", []) |> ignore
      if @bridge.truth(v_record) {
        for
          item_19390 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("Registration opens"),
                @bridge.get(v_record, "registration_open_ms"),
              ]),
              @bridge.list([
                @bridge.value("Registration closes"),
                @bridge.get(v_record, "registration_close_ms"),
              ]),
              @bridge.list([
                @bridge.value("Submissions open"),
                @bridge.get(v_record, "submission_open_ms"),
              ]),
              @bridge.list([
                @bridge.value("Submission deadline"),
                @bridge.get(v_brief, "deadline_ms"),
              ]),
              @bridge.list([
                @bridge.value("Review closes"),
                @bridge.get(v_record, "review_close_ms"),
              ]),
            ]),
          ) {
          let group_19401 : @bridge.V = item_19390
          let v_label : @bridge.V = @bridge.get(group_19401, "0")
          let v_millis : @bridge.V = @bridge.get(group_19401, "1")
          @bridge.call(v_calendar, "append", [
            @bridge.invoke(v_append.val, [
              @bridge.invoke(v_node.val, [
                @bridge.value("div"),
                @bridge.value("milestone"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                v_label,
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("span"),
                @bridge.value(""),
                @bridge.invoke(v_pretty_time.val, [v_millis]),
              ]),
            ]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(v_record) {
        @bridge.call(v_calendar, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("muted-note"),
            @bridge.value(
              "Calendar shown in your device time zone. Organizer time zone: " +
              @bridge.text(@bridge.get(v_record, "timezone")) +
              " (descriptive). Saved UTC timestamps determine competition windows. Daily submission quotas reset at 00:00 UTC.",
            ),
          ]),
        ])
        |> ignore
      }
      let v_prizes : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("event-prizes"),
      ])
      @bridge.call(v_prizes, "replaceChildren", []) |> ignore
      if @bridge.truth(v_record) {
        @bridge.call(v_prizes, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.value(
              "Hosted by " +
              @bridge.text(@bridge.get(v_record, "organizer")) +
              "",
            ),
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(@bridge.get(v_record, "prizes"), "length")) {
          @bridge.call(
            v_prizes,
            "append",
            @bridge.spread([
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("Prizes"),
                ]),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(@bridge.get(v_record, "prizes"), "map", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(""),
                      @bridge.value(
                        "" +
                        @bridge.text(
                          @bridge.alternative(
                            @bridge.get(
                              @bridge.call(
                                @bridge.get(v_record, "tracks"),
                                "find",
                                [
                                  @bridge.value((v_track : @bridge.V) => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(v_track, "id"),
                                        @bridge.get(v_item, "track_id"),
                                      ),
                                    )
                                  }),
                                ],
                              ),
                              "name",
                            ),
                            () => @bridge.get(v_item, "track_id"),
                          ),
                        ) +
                        " · " +
                        @bridge.text(@bridge.get(v_item, "place")) +
                        ": " +
                        @bridge.text(@bridge.get(v_item, "description")) +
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
        if @bridge.truth(
            @bridge.get(@bridge.get(v_record, "partners"), "length"),
          ) {
          @bridge.call(
            v_prizes,
            "append",
            @bridge.spread([
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("Partners"),
                ]),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(@bridge.get(v_record, "partners"), "map", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.invoke(v_append.val, [
                      @bridge.invoke(v_node.val, [@bridge.value("p")]),
                      @bridge.invoke(v_external_link.val, [
                        @bridge.get(v_item, "name"),
                        @bridge.get(v_item, "url"),
                      ]),
                    ])
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_record, "contact_url")) {
          @bridge.call(v_prizes, "append", [
            @bridge.invoke(v_external_link.val, [
              @bridge.value("Contact the organizers ↗"),
              @bridge.get(v_record, "contact_url"),
            ]),
          ])
          |> ignore
        }
      }
      v_tracks.val = @bridge.invoke(v_by_id.val, [@bridge.value("track-list")])
      @bridge.call(v_tracks.val, "replaceChildren", []) |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
        @bridge.call(v_tracks.val, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            @bridge.value(
              "This community challenge uses the shared Mayor’s rubric.",
            ),
          ]),
        ])
        |> ignore
      }
      for
        item_20887 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_record, "tracks"), () => {
            @bridge.list([])
          }),
        ) {
        let v_track : @bridge.V = item_20887
        let v_article : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.value("track-summary"),
        ])
        @bridge.invoke(v_append.val, [
          v_article,
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("eyebrow"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_track, "scoring_mode"),
                    @bridge.value("metric"),
                  ),
                ),
              ) {
              @bridge.value("Measured benchmark · reviewer approval")
            } else {
              @bridge.value("Human rubric review")
            },
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.get(v_track, "name"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.get(v_track, "description"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Required submission materials"),
          ]),
          @bridge.invoke(v_material_list.val, [
            @bridge.get(v_track, "required_materials"),
          ]),
        ])
        |> ignore
        for
          item_21287 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_track, "metrics"), () => {
              @bridge.list([])
            }),
          ) {
          let v_metric : @bridge.V = item_21287
          @bridge.call(v_article, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_metric, "label")) +
                " (" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_metric, "unit"), () => {
                    @bridge.value("value")
                  }),
                ) +
                ") · " +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_metric, "direction"),
                          @bridge.value("min"),
                        ),
                      ),
                    ) {
                    @bridge.value("lower")
                  } else {
                    @bridge.value("higher")
                  },
                ) +
                " is better · baseline " +
                @bridge.text(@bridge.get(v_metric, "baseline")) +
                " · weight " +
                @bridge.text(@bridge.get(v_metric, "weight")) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        for
          item_21531 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_track, "gates"), () => {
              @bridge.list([])
            }),
          ) {
          let v_gate : @bridge.V = item_21531
          @bridge.call(v_article, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("qualification-rule"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_gate, "label")) +
                ": " +
                @bridge.text(@bridge.get(v_gate, "metric_id")) +
                " " +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_gate, "comparison"),
                          @bridge.value("gte"),
                        ),
                      ),
                    ) {
                    @bridge.value("≥")
                  } else {
                    @bridge.value("≤")
                  },
                ) +
                " " +
                @bridge.text(@bridge.get(v_gate, "threshold")) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_tracks.val, "append", [v_article]) |> ignore
      }
      @bridge.call(
        @bridge.invoke(v_by_id.val, [@bridge.value("policy-detail")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(v_record) {
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("h3"),
                  @bridge.value(""),
                  @bridge.value("Team & submission rules"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "One team per account in this competition. Up to " +
                    @bridge.text(@bridge.get(v_record, "max_team_size")) +
                    " members per team, with invitations approved by each member. Up to " +
                    @bridge.text(
                      @bridge.get(v_record, "daily_submission_limit"),
                    ) +
                    " submissions per team each day; the quota resets at 00:00 UTC. Each receipt records the benchmark version used.",
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "Measured results appear after a reviewer checks the evidence and approves them. Qualification gates must pass. Results remain provisional until the Mayor finalizes the event.",
                  ),
                ]),
              ])
            } else {
              @bridge.list([])
            },
          ]),
        ]),
      )
      |> ignore
      let v_stories : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("story-list"),
      ])
      @bridge.call(v_stories, "replaceChildren", []) |> ignore
      for
        item_22416 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.alternative(@bridge.get(v_record, "announcements"), () => {
                    @bridge.list([])
                  }),
                ]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_b, "published_ms"),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_a, "published_ms"),
                    ]),
                  ),
                )
              }),
            ],
          ),
        ) {
        let v_item : @bridge.V = item_22416
        @bridge.call(v_stories, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("article"),
              @bridge.value("story"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("eyebrow"),
              @bridge.invoke(v_pretty_time.val, [
                @bridge.get(v_item, "published_ms"),
              ]),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("h3"),
              @bridge.value(""),
              @bridge.get(v_item, "title"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("preserve-text"),
              @bridge.get(v_item, "body"),
            ]),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_stories, "children"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_stories, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            @bridge.value(
              "The Mayor’s updates and competition stories will appear here.",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.invoke(v_render_f_a_q.val, []) |> ignore
      @bridge.missing
    })
    v_render_f_a_q.val = @bridge.value(() => {
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("faq-list"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      let v_items : @bridge.V = @bridge.invoke(v_filter_f_a_q.val, [
        @bridge.alternative(
          @bridge.get(@bridge.invoke(v_program.val, []), "faq"),
          () => @bridge.list([]),
        ),
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("faq-search")]),
          "value",
        ),
      ])
      for item_23032 in @bridge.entries(v_items) {
        let v_item : @bridge.V = item_23032
        let v_details : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("details"),
          @bridge.value("faq-item"),
        ])
        @bridge.invoke(v_append.val, [
          v_details,
          @bridge.invoke(v_node.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.get(v_item, "question"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("eyebrow"),
            @bridge.get(v_item, "category"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("preserve-text"),
            @bridge.get(v_item, "answer"),
          ]),
        ])
        |> ignore
        @bridge.call(v_target, "append", [v_details]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_items, "length"))),
        ) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            if @bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_by_id.val, [@bridge.value("faq-search")]),
                  "value",
                ),
              ) {
              @bridge.value(
                "No matching questions. Try another word or contact the organizers.",
              )
            } else {
              @bridge.value(
                "No FAQ published yet. Check Tracks & rules for competition policies.",
              )
            },
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_render_board.val = @bridge.value((
      v_record : @bridge.V,
      v_brief : @bridge.V,
    ) => {
      let v_track : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_picker : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("board-track"),
      ])
      @bridge.put(
        @bridge.call(v_picker, "closest", [@bridge.value("label")]),
        "hidden",
        @bridge.value(!@bridge.truth(v_record)),
      )
      |> ignore
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_record)), () => {
            @bridge.value(!@bridge.truth(v_brief))
          }),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(v_set_options.val, [
        v_picker,
        @bridge.call(@bridge.get(v_record, "tracks"), "map", [
          @bridge.value((v_track : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_track, "id"),
              @bridge.get(v_track, "name"),
            ])
          }),
        ]),
        @bridge.value("Choose track"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_picker, "value"))),
        ) {
        @bridge.put(
          v_picker,
          "value",
          @bridge.alternative(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_record, "tracks"),
                @bridge.text(@bridge.value(0)),
              ),
              "id",
            ),
            () => @bridge.value(""),
          ),
        )
        |> ignore
      }
      v_track.val = @bridge.call(@bridge.get(v_record, "tracks"), "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "id"),
              @bridge.get(v_picker, "value"),
            ),
          )
        }),
      ])
      let v_entries : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "competition_boards"),
          @bridge.text(
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_brief, "id")) +
              ":" +
              @bridge.text(@bridge.get(v_picker, "value")) +
              "",
            ),
          ),
        ),
        () => @bridge.list([]),
      )
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("leaderboard-content"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      @bridge.put(v_target, "className", @bridge.value("card leaderboard-card"))
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_entries, "length"))),
        ) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "state"),
                    @bridge.value("draft"),
                  ),
                ),
              ) {
              @bridge.value(
                "The board opens after publication and approved reviews.",
              )
            } else {
              @bridge.value(
                "No approved results for this track yet. Pending and failed runs never rank.",
              )
            },
          ]),
        ])
        |> ignore
        return @bridge.missing
      }
      let v_table : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("table"),
      ])
      let v_head : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("thead"),
      ])
      let v_body : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("tbody"),
      ])
      let v_row : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tr")])
      for
        item_24462 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.list([@bridge.value("Rank")]),
              @bridge.list([@bridge.value("Team")]),
              @bridge.list([@bridge.value("Score")]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.alternative(@bridge.get(v_track.val, "metrics"), () => {
                    @bridge.list([])
                  }),
                  "map",
                  [
                    @bridge.value((v_metric : @bridge.V) => {
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.get(v_metric, "label")) +
                        "" +
                        @bridge.text(
                          if @bridge.truth(@bridge.get(v_metric, "unit")) {
                            @bridge.value(
                              " (" +
                              @bridge.text(@bridge.get(v_metric, "unit")) +
                              ")",
                            )
                          } else {
                            @bridge.value("")
                          },
                        ) +
                        "",
                      )
                    }),
                  ],
                ),
              ]),
              @bridge.list([@bridge.value("Status")]),
              @bridge.list([@bridge.value("Reviewed")]),
            ]),
          ),
        ) {
        let v_title : @bridge.V = item_24462
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("th"),
            @bridge.value(""),
            v_title,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_head, "append", [v_row]) |> ignore
      for item_24691 in @bridge.entries(v_entries) {
        let v_entry : @bridge.V = item_24691
        let v_tr : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tr")])
        @bridge.invoke(v_append.val, [
          v_tr,
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value("rank-cell"),
            @bridge.value("#" + @bridge.text(@bridge.get(v_entry, "rank")) + ""),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value("team-cell"),
            @bridge.get(v_entry, "team_name"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value("score-cell"),
            @bridge.call(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_entry, "score"),
              ]),
              "toFixed",
              [@bridge.value(3)],
            ),
          ]),
        ])
        |> ignore
        for
          item_24911 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_track.val, "metrics"), () => {
              @bridge.list([])
            }),
          ) {
          let v_metric : @bridge.V = item_24911
          @bridge.call(v_tr, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("td"),
              @bridge.value(""),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.or_else(
                  @bridge.get(
                    @bridge.method_if(@bridge.get(v_entry, "metrics"), "find", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "metric_id"),
                            @bridge.get(v_metric, "id"),
                          ),
                        )
                      }),
                    ]),
                    "value",
                  ),
                  () => @bridge.value("—"),
                ),
              ]),
            ]),
          ])
          |> ignore
        }
        @bridge.invoke(v_append.val, [
          v_tr,
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value(""),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "state"),
                    @bridge.value("final"),
                  ),
                ),
              ) {
              @bridge.value("Final")
            } else {
              @bridge.alternative(@bridge.get(v_entry, "status"), () => {
                @bridge.value("Provisional")
              })
            },
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value(""),
            @bridge.invoke(v_pretty_time.val, [
              @bridge.get(v_entry, "reviewed_ms"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_body, "append", [v_tr]) |> ignore
      }
      @bridge.invoke(v_append.val, [
        v_table,
        @bridge.invoke(v_node.val, [
          @bridge.value("caption"),
          @bridge.value("visually-hidden"),
          @bridge.value(
            "Champion Wall for " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_track.val, "name"), () => {
                @bridge.value("track")
              }),
            ) +
            "",
          ),
        ]),
        v_head,
        v_body,
      ])
      |> ignore
      @bridge.call(v_target, "append", [v_table]) |> ignore
      @bridge.missing
    })
    v_add_material.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_value : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      return @bridge.invoke(v_row_editor.val, [
        @bridge.invoke(v_by_id.val, [@bridge.value("package-materials")]),
        v_value,
        @bridge.list([
          @bridge.list([
            @bridge.value("kind"),
            @bridge.value("Material kind"),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("placeholder", @bridge.value("source")),
            ]),
          ]),
          @bridge.list([
            @bridge.value("url"),
            @bridge.value("Material URL"),
            @bridge.object([
              ("type", @bridge.value("url")),
              ("required", @bridge.value(true)),
            ]),
          ]),
          @bridge.list([
            @bridge.value("sha256"),
            @bridge.value("SHA-256 checksum"),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("pattern", @bridge.value("[a-fA-F0-9]{64}")),
              ("maxLength", @bridge.value(64)),
              (
                "placeholder",
                @bridge.value("64 hexadecimal characters from the exact file"),
              ),
            ]),
          ]),
        ]),
      ])
    })
    v_reset_materials.val = @bridge.value(() => {
      @bridge.call(
        @bridge.invoke(v_by_id.val, [@bridge.value("package-materials")]),
        "replaceChildren",
        [],
      )
      |> ignore
      let v_team : @bridge.V = @bridge.call(
        @bridge.invoke(v_own_teams.val, []),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(
                  @bridge.invoke(v_by_id.val, [@bridge.value("submission-team")]),
                  "value",
                ),
              ),
            )
          }),
        ],
      )
      let v_track : @bridge.V = @bridge.method_if(
        @bridge.get(@bridge.invoke(v_program.val, []), "tracks"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(
                  @bridge.invoke(v_profile.val, [
                    @bridge.alternative(v_team, () => @bridge.object([])),
                  ]),
                  "track_id",
                ),
              ),
            )
          }),
        ],
      )
      for
        item_26018 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_track, "required_materials"), () => {
            @bridge.list([])
          }),
        ) {
        let v_kind : @bridge.V = item_26018
        @bridge.invoke(v_add_material.val, [@bridge.object([("kind", v_kind)])])
        |> ignore
      }
      @bridge.missing
    })
    v_submission_package.val = @bridge.value((v_submission : @bridge.V) => {
      let v_team : @bridge.V = @bridge.call(
        @bridge.invoke(v_own_teams.val, []),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_submission, "team_id"),
              ),
            )
          }),
        ],
      )
      return @bridge.object([
        ("submission_id", @bridge.get(v_submission, "id")),
        (
          "track_id",
          @bridge.alternative(
            @bridge.get(
              @bridge.invoke(v_profile.val, [
                @bridge.alternative(v_team, () => @bridge.object([])),
              ]),
              "track_id",
            ),
            () => @bridge.value(""),
          ),
        ),
        (
          "benchmark_version",
          @bridge.alternative(
            @bridge.get(
              @bridge.invoke(v_get_challenge.val, []),
              "benchmark_version",
            ),
            () => @bridge.value(1),
          ),
        ),
        (
          "materials",
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(
                    @bridge.invoke(v_by_id.val, [
                      @bridge.value("package-materials"),
                    ]),
                    "children",
                  ),
                ]),
              ]),
            ),
            "map",
            [v_read_row.val],
          ),
        ),
      ])
    })
    v_render_invites.val = @bridge.value(() => {
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("invitation-list"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      for
        item_26540 in @bridge.entries(
          @bridge.alternative(
            @bridge.get(@bridge.invoke(v_get_state.val, []), "invitations"),
            () => @bridge.list([]),
          ),
        ) {
        let v_invitation : @bridge.V = item_26540
        let v_team : @bridge.V = @bridge.call(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "teams"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_invitation, "team_id"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(v_team, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_team, "challenge_id"),
                  @bridge.invoke(v_get_challenge_id.val, []),
                ),
              )
            }),
          ) {
          continue
        }
        let v_article : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.value("receipt"),
        ])
        @bridge.invoke(v_append.val, [
          v_article,
          @bridge.invoke(v_node.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_team, "name"), () => {
                  @bridge.get(v_invitation, "team_id")
                }),
              ) +
              " · invitation " +
              @bridge.text(@bridge.get(v_invitation, "state")) +
              "",
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "Invitation for " +
              @bridge.text(@bridge.get(v_invitation, "invitee_id")) +
              "",
            ),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_invitation, "state"),
                  @bridge.value("pending"),
                ),
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_invitation, "invitee_id"),
                      @bridge.get(
                        @bridge.invoke(v_viewer.val, []),
                        "account_id",
                      ),
                    ),
                  ),
                  () => {
                    @bridge.get(
                      @bridge.invoke(v_viewer.val, []),
                      "local_operator",
                    )
                  },
                )
              },
            ),
          ) {
          for
            item_27087 in @bridge.entries(
              @bridge.list([@bridge.value(true), @bridge.value(false)]),
            ) {
            let v_accept : @bridge.V = item_27087
            @bridge.call(v_article, "append", [
              @bridge.invoke(v_button.val, [
                if @bridge.truth(v_accept) {
                  @bridge.value("Accept invitation")
                } else {
                  @bridge.value("Decline invitation")
                },
                @bridge.value(() => {
                  @bridge.invoke(v_submit.val, [
                    @bridge.value("respond-invitation"),
                    @bridge.object([
                      ("invitation_id", @bridge.get(v_invitation, "id")),
                      (
                        "member_id",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.invoke(v_viewer.val, []),
                            "account_id",
                          ),
                          () => @bridge.get(v_invitation, "invitee_id"),
                        ),
                      ),
                      ("accept", v_accept),
                    ]),
                    @bridge.value("team"),
                    if @bridge.truth(v_accept) {
                      @bridge.value("Invitation accepted.")
                    } else {
                      @bridge.value("Invitation declined.")
                    },
                  ])
                }),
              ]),
            ])
            |> ignore
          }
        }
        @bridge.call(v_target, "append", [v_article]) |> ignore
      }
      @bridge.missing
    })
    v_render_team_management.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_program.val, []))),
        ) {
        return @bridge.missing
      }
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("team-list"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      for item_27570 in @bridge.entries(@bridge.invoke(v_own_teams.val, [])) {
        let v_team : @bridge.V = item_27570
        let v_meta : @bridge.V = @bridge.invoke(v_profile.val, [v_team])
        let v_captain : @bridge.V = @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_meta, "captain_id"),
              @bridge.get(@bridge.invoke(v_viewer.val, []), "account_id"),
            ),
          ),
          () => @bridge.get(@bridge.invoke(v_viewer.val, []), "local_operator"),
        )
        let v_article : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.value("team-management"),
        ])
        @bridge.invoke(v_append.val, [
          v_article,
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.get(v_team, "name"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.call(
                        @bridge.get(@bridge.invoke(v_program.val, []), "tracks"),
                        "find",
                        [
                          @bridge.value((v_track : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_track, "id"),
                                @bridge.get(v_meta, "track_id"),
                              ),
                            )
                          }),
                        ],
                      ),
                      "name",
                    ),
                    () => @bridge.get(v_meta, "track_id"),
                  ),
                  () => @bridge.value(""),
                ),
              ) +
              " · " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_meta, "affiliation"), () => {
                  @bridge.value("Independent")
                }),
              ) +
              " · captain " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_meta, "captain_id"), () => {
                  @bridge.value("")
                }),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        for
          item_28020 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_team, "members"), () => {
              @bridge.list([])
            }),
          ) {
          let v_member : @bridge.V = item_28020
          let v_line : @bridge.V = @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("member-line"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value(""),
              v_member,
            ]),
          ])
          if @bridge.truth(
              @bridge.and_then(v_captain, () => {
                @bridge.value(
                  !@bridge.equal(v_member, @bridge.get(v_meta, "captain_id")),
                )
              }),
            ) {
            @bridge.call(v_line, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Remove member"),
                @bridge.value(() => {
                  @bridge.invoke(v_submit.val, [
                    @bridge.value("remove-member"),
                    @bridge.object([
                      ("team_id", @bridge.get(v_team, "id")),
                      ("captain_id", @bridge.get(v_meta, "captain_id")),
                      ("member_id", v_member),
                    ]),
                    @bridge.value("team"),
                    @bridge.value("Member removed."),
                  ])
                }),
                @bridge.value("text-button"),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_article, "append", [v_line]) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_captain, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                  @bridge.value("final"),
                ),
              )
            }),
          ) {
          let v_invite_form : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("form"),
            @bridge.value("inline-form"),
          ])
          let v_input : @bridge.V = @bridge.invoke(v_field.val, [
            v_invite_form,
            @bridge.value("invitee_id"),
            @bridge.value("Invite account"),
            @bridge.value(""),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("placeholder", @bridge.value("Member account ID")),
            ]),
          ])
          let v_invite : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("button"),
            @bridge.value("button button-light"),
            @bridge.value("Send invitation"),
          ])
          @bridge.put(v_invite, "type", @bridge.value("submit")) |> ignore
          @bridge.call(v_invite_form, "append", [v_invite]) |> ignore
          @bridge.call(v_invite_form, "addEventListener", [
            @bridge.value("submit"),
            @bridge.value((v_event : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_event, "preventDefault", []) |> ignore
                if @bridge.truth(
                    @bridge.resolve(
                      @bridge.checked_invoke(v_submit.val, [
                        @bridge.value("invite-member"),
                        @bridge.object([
                          (
                            "id",
                            @bridge.checked_invoke(v_uid.val, [
                              @bridge.value("invitation"),
                            ]),
                          ),
                          ("team_id", @bridge.get(v_team, "id")),
                          ("inviter_id", @bridge.get(v_meta, "captain_id")),
                          (
                            "invitee_id",
                            @bridge.checked_call(
                              @bridge.get(v_input, "value"),
                              "trim",
                              [],
                            ),
                          ),
                        ]),
                        @bridge.value("team"),
                        @bridge.value(
                          "Invitation sent. The member can accept from their workbench.",
                        ),
                      ]),
                    ),
                  ) {
                  @bridge.put(v_input, "value", @bridge.value("")) |> ignore
                }
                @bridge.missing
              })
            }),
          ])
          |> ignore
          @bridge.call(v_article, "append", [v_invite_form]) |> ignore
        }
        @bridge.call(v_target, "append", [v_article]) |> ignore
      }
      @bridge.missing
    })
    v_render_receipts.val = @bridge.value(() => {
      let v_submissions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("own-submissions"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      let v_team_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(@bridge.invoke(v_own_teams.val, []), "map", [
          @bridge.value((v_team : @bridge.V) => @bridge.get(v_team, "id")),
        ]),
      ])
      v_submissions.val = @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "submissions"),
          () => @bridge.list([]),
        ),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "challenge_id"),
                  @bridge.invoke(v_get_challenge_id.val, []),
                ),
              ),
              () => {
                @bridge.call(v_team_ids, "has", [@bridge.get(v_item, "team_id")])
              },
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_submissions.val, "length")),
          ),
        ) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("muted-note"),
            @bridge.value(
              "Your submission versions and review feedback will appear here.",
            ),
          ]),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.call(v_target, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value("Your submission receipts"),
        ]),
      ])
      |> ignore
      for
        item_29688 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  v_submissions.val,
                ]),
              ]),
            ),
            "reverse",
            [],
          ),
        ) {
        let v_submission : @bridge.V = item_29688
        let v_appeals : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_package_record : @bridge.V = @bridge.method_if(
          @bridge.get(
            @bridge.invoke(v_get_state.val, []),
            "submission_packages",
          ),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "submission_id"),
                  @bridge.get(v_submission, "id"),
                ),
              )
            }),
          ],
        )
        let v_runs : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "benchmark_runs"),
          () => @bridge.list([]),
        )
        let v_reviews : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "evaluations"),
          () => @bridge.list([]),
        )
        v_appeals.val = @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "appeals"),
          () => @bridge.list([]),
        )
        let v_receipt : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.value("receipt"),
        ])
        @bridge.invoke(v_append.val, [
          v_receipt,
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value(
              "Version " +
              @bridge.text(@bridge.get(v_submission, "version")) +
              " · " +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                        @bridge.value("final"),
                      ),
                    ),
                  ) {
                  @bridge.value("Final")
                } else {
                  @bridge.invoke(v_submission_status.val, [
                    v_submission,
                    v_runs,
                    v_reviews,
                    v_appeals.val,
                  ])
                },
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("muted-note"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.invoke(v_pretty_time.val, [
                  @bridge.get(v_submission, "submitted_ms"),
                ]),
              ) +
              " · benchmark v" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(v_package_record, "benchmark_version"),
                  () => {
                    @bridge.get(
                      @bridge.invoke(v_get_challenge.val, []),
                      "benchmark_version",
                    )
                  },
                ),
              ) +
              " · " +
              @bridge.text(@bridge.get(v_submission, "id")) +
              "",
            ),
          ]),
          @bridge.invoke(v_external_link.val, [
            @bridge.value("Open submitted artifact ↗"),
            @bridge.get(v_submission, "artifact_url"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("preserve-text"),
            @bridge.get(v_submission, "first_person_solution"),
          ]),
        ])
        |> ignore
        if @bridge.truth(v_package_record) {
          @bridge.call(v_receipt, "append", [
            @bridge.invoke(v_material_list.val, [
              @bridge.call(@bridge.get(v_package_record, "materials"), "map", [
                @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "url")),
              ]),
            ]),
          ])
          |> ignore
        }
        for
          item_30625 in @bridge.entries(
            @bridge.call(v_reviews, "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "submission_id"),
                    @bridge.get(v_submission, "id"),
                  ),
                )
              }),
            ]),
          ) {
          let v_review : @bridge.V = item_30625
          @bridge.call(v_receipt, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Review: " +
                @bridge.text(@bridge.get(v_review, "total")) +
                " points · benchmark v" +
                @bridge.text(@bridge.get(v_review, "benchmark_version")) +
                "",
              ),
            ]),
          ])
          |> ignore
          for
            item_30831 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_review, "scores"), () => {
                @bridge.list([])
              }),
            ) {
            let v_score : @bridge.V = item_30831
            @bridge.call(v_receipt, "append", [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_score, "criterion_id")) +
                  ": " +
                  @bridge.text(@bridge.get(v_score, "points")) +
                  " · " +
                  @bridge.text(@bridge.get(v_score, "evidence")) +
                  "",
                ),
              ]),
            ])
            |> ignore
          }
        }
        for
          item_30978 in @bridge.entries(
            @bridge.call(v_runs, "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "submission_id"),
                    @bridge.get(v_submission, "id"),
                  ),
                )
              }),
            ]),
          ) {
          let v_run : @bridge.V = item_30978
          @bridge.call(v_receipt, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Benchmark " +
                @bridge.text(@bridge.get(v_run, "state")) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_run, "reason")) {
                    @bridge.value(
                      " · " + @bridge.text(@bridge.get(v_run, "reason")) + "",
                    )
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
          for
            item_31168 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_run, "metrics"), () => {
                @bridge.list([])
              }),
            ) {
            let v_metric : @bridge.V = item_31168
            @bridge.call(v_receipt, "append", [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_metric, "metric_id")) +
                  ": " +
                  @bridge.text(@bridge.get(v_metric, "value")) +
                  "",
                ),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.get(@bridge.get(v_run, "evidence"), "length"),
            ) {
            @bridge.call(v_receipt, "append", [
              @bridge.invoke(v_material_list.val, [
                @bridge.get(v_run, "evidence"),
              ]),
            ])
            |> ignore
          }
        }
        for
          item_31369 in @bridge.entries(
            @bridge.call(v_appeals.val, "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "submission_id"),
                    @bridge.get(v_submission, "id"),
                  ),
                )
              }),
            ]),
          ) {
          let v_appeal : @bridge.V = item_31369
          @bridge.call(v_receipt, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Appeal " +
                @bridge.text(@bridge.get(v_appeal, "state")) +
                ": " +
                @bridge.text(@bridge.get(v_appeal, "reason")) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_appeal, "resolution")) {
                    @bridge.value(
                      " · " +
                      @bridge.text(@bridge.get(v_appeal, "resolution")) +
                      "",
                    )
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(@bridge.invoke(v_program.val, []), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                    @bridge.value("final"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_appeals.val, "some", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "submission_id"),
                              @bridge.get(v_submission, "id"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_item, "state"),
                                @bridge.value("open"),
                              ),
                            )
                          },
                        )
                      }),
                    ]),
                  ),
                )
              },
            ),
          ) {
          let v_details : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("details"),
          ])
          @bridge.call(v_details, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("summary"),
              @bridge.value(""),
              @bridge.value("Ask for a review of this result"),
            ]),
          ])
          |> ignore
          let v_appeal_form : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("form"),
          ])
          let v_reason : @bridge.V = @bridge.invoke(v_field.val, [
            v_appeal_form,
            @bridge.value("reason"),
            @bridge.value("Reason & evidence"),
            @bridge.value(""),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("multiline", @bridge.value(true)),
            ]),
          ])
          let v_open : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("button"),
            @bridge.value("button button-light"),
            @bridge.value("Open appeal"),
          ])
          @bridge.put(v_open, "type", @bridge.value("submit")) |> ignore
          @bridge.call(v_appeal_form, "append", [v_open]) |> ignore
          @bridge.call(v_appeal_form, "addEventListener", [
            @bridge.value("submit"),
            @bridge.value((v_event : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_event, "preventDefault", []) |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("open-appeal"),
                    @bridge.object([
                      (
                        "id",
                        @bridge.checked_invoke(v_uid.val, [
                          @bridge.value("appeal"),
                        ]),
                      ),
                      ("submission_id", @bridge.get(v_submission, "id")),
                      (
                        "member_id",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.checked_invoke(v_viewer.val, []),
                            "account_id",
                          ),
                          () => {
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_call(
                                  @bridge.checked_invoke(v_own_teams.val, []),
                                  "find",
                                  [
                                    @bridge.value((v_team : @bridge.V) => {
                                      @bridge.value(
                                        @bridge.equal(
                                          @bridge.get(v_team, "id"),
                                          @bridge.get(v_submission, "team_id"),
                                        ),
                                      )
                                    }),
                                  ],
                                ),
                                "members",
                              ),
                              @bridge.text(@bridge.value(0)),
                            )
                          },
                        ),
                      ),
                      (
                        "reason",
                        @bridge.checked_call(
                          @bridge.get(v_reason, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ]),
                    @bridge.value("submission"),
                    @bridge.value(
                      "Appeal recorded. The Mayor can respond from the review desk.",
                    ),
                  ]),
                )
                |> ignore
                @bridge.missing
              })
            }),
          ])
          |> ignore
          @bridge.call(v_details, "append", [v_appeal_form]) |> ignore
          @bridge.call(v_receipt, "append", [v_details]) |> ignore
        }
        @bridge.call(v_target, "append", [v_receipt]) |> ignore
      }
      @bridge.missing
    })
    v_render_review_queue.val = @bridge.value(() => {
      let v_submissions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("review-queue"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      let v_reviewer : @bridge.V = @bridge.invoke(v_can_review.val, [])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_reviewer))) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            @bridge.value(
              "Your account is not assigned to review this competition. Add the evaluator account in the Mayor’s competition builder.",
            ),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.invoke(v_viewer.val, []), "can_publish"),
              ),
            ),
          ) {
          return @bridge.missing
        }
      }
      v_submissions.val = @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "submissions"),
          () => @bridge.list([]),
        ),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.invoke(v_get_challenge_id.val, []),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_submissions.val, "length")),
          ),
        ) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("empty-state"),
            @bridge.value("No submissions waiting for review."),
          ]),
        ])
        |> ignore
      }
      for
        item_33158 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  v_submissions.val,
                ]),
              ]),
            ),
            "reverse",
            [],
          ),
        ) {
        let v_submission : @bridge.V = item_33158
        let v_package_record : @bridge.V = @bridge.method_if(
          @bridge.get(
            @bridge.invoke(v_get_state.val, []),
            "submission_packages",
          ),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "submission_id"),
                  @bridge.get(v_submission, "id"),
                ),
              )
            }),
          ],
        )
        let v_track : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.invoke(v_program.val, []), "tracks"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_package_record, "track_id"),
                ),
              )
            }),
          ],
        )
        let v_row : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.value("review-item"),
        ])
        @bridge.invoke(v_append.val, [
          v_row,
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(
                    @bridge.call(
                      @bridge.get(@bridge.invoke(v_get_state.val, []), "teams"),
                      "find",
                      [
                        @bridge.value((v_team : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_team, "id"),
                              @bridge.get(v_submission, "team_id"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "name",
                  ),
                  () => @bridge.get(v_submission, "team_id"),
                ),
              ) +
              " · version " +
              @bridge.text(@bridge.get(v_submission, "version")) +
              "",
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("eyebrow"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_track, "name"), () => {
                  @bridge.value("Shared rubric")
                }),
              ) +
              " · benchmark v" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(v_package_record, "benchmark_version"),
                  () => {
                    @bridge.get(
                      @bridge.invoke(v_get_challenge.val, []),
                      "benchmark_version",
                    )
                  },
                ),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_external_link.val, [
            @bridge.value("Inspect artifact ↗"),
            @bridge.get(v_submission, "artifact_url"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("preserve-text"),
            @bridge.get(v_submission, "first_person_solution"),
          ]),
        ])
        |> ignore
        if @bridge.truth(v_package_record) {
          for
            item_33917 in @bridge.entries(
              @bridge.get(v_package_record, "materials"),
            ) {
            let v_material : @bridge.V = item_33917
            @bridge.call(v_row, "append", [
              @bridge.invoke(v_append.val, [
                @bridge.invoke(v_node.val, [@bridge.value("p")]),
                @bridge.invoke(v_external_link.val, [
                  @bridge.value(
                    "" + @bridge.text(@bridge.get(v_material, "kind")) + " ↗",
                  ),
                  @bridge.get(v_material, "url"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("small"),
                  @bridge.value("muted-note"),
                  if @bridge.truth(@bridge.get(v_material, "sha256")) {
                    @bridge.value(
                      " SHA-256 " +
                      @bridge.text(@bridge.get(v_material, "sha256")) +
                      "",
                    )
                  } else {
                    @bridge.value("")
                  },
                ]),
              ]),
            ])
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.and_then(v_reviewer, () => {
              @bridge.alternative(@bridge.value(!@bridge.truth(v_track)), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_track, "scoring_mode"),
                    @bridge.value("rubric"),
                  ),
                )
              })
            }),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("Review with rubric"),
              @bridge.value(() => {
                @bridge.put(
                  @bridge.invoke(v_by_id.val, [
                    @bridge.value("evaluation-submission"),
                  ]),
                  "value",
                  @bridge.get(v_submission, "id"),
                )
                |> ignore
                @bridge.call(
                  @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
                  "scrollIntoView",
                  [@bridge.object([("block", @bridge.value("start"))])],
                )
                |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        let v_runs : @bridge.V = @bridge.call(
          @bridge.alternative(
            @bridge.get(@bridge.invoke(v_get_state.val, []), "benchmark_runs"),
            () => @bridge.list([]),
          ),
          "filter",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "submission_id"),
                  @bridge.get(v_submission, "id"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(v_reviewer, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_track, "scoring_mode"),
                      @bridge.value("metric"),
                    ),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                      @bridge.value("final"),
                    ),
                  )
                },
              ),
              () => @bridge.value(!@bridge.truth(@bridge.get(v_runs, "length"))),
            ),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("Queue benchmark"),
              @bridge.value(() => {
                @bridge.invoke(v_submit.val, [
                  @bridge.value("queue-benchmark"),
                  @bridge.object([
                    ("id", @bridge.invoke(v_uid.val, [@bridge.value("run")])),
                    ("submission_id", @bridge.get(v_submission, "id")),
                    ("reviewer_id", @bridge.invoke(v_actor.val, [])),
                  ]),
                  @bridge.value("review"),
                  @bridge.value(
                    "Benchmark queued. The registered worker will run it; status updates here automatically.",
                  ),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        for item_34820 in @bridge.entries(v_runs) {
          let v_run : @bridge.V = item_34820
          let v_evidence : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_details : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("run-details"),
          ])
          @bridge.invoke(v_append.val, [
            v_details,
            @bridge.invoke(v_node.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.value(
                "Run " + @bridge.text(@bridge.get(v_run, "state")) + "",
              ),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_run, "reason"), () => {
                @bridge.value("")
              }),
            ]),
          ])
          |> ignore
          for
            item_35002 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_run, "metrics"), () => {
                @bridge.list([])
              }),
            ) {
            let v_metric : @bridge.V = item_35002
            @bridge.call(v_details, "append", [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_metric, "metric_id")) +
                  ": " +
                  @bridge.text(@bridge.get(v_metric, "value")) +
                  "",
                ),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.get(@bridge.get(v_run, "evidence"), "length"),
            ) {
            @bridge.call(v_details, "append", [
              @bridge.invoke(v_material_list.val, [
                @bridge.get(v_run, "evidence"),
              ]),
            ])
            |> ignore
          }
          v_evidence.val = @bridge.invoke(v_node.val, [@bridge.value("details")])
          @bridge.invoke(v_append.val, [
            v_evidence.val,
            @bridge.invoke(v_node.val, [
              @bridge.value("summary"),
              @bridge.value(""),
              @bridge.value("Evidence receipt"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("muted-note preserve-text"),
              @bridge.value(
                "Run: " +
                @bridge.text(@bridge.get(v_run, "id")) +
                "\nWorker: " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_run, "worker_run_id"), () => {
                    @bridge.value("pending")
                  }),
                ) +
                "\nInput: " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_run, "input_hash"), () => {
                    @bridge.value("pending")
                  }),
                ) +
                "\nOutput: " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_run, "output_hash"), () => {
                    @bridge.value("pending")
                  }),
                ) +
                "\nBenchmark v" +
                @bridge.text(@bridge.get(v_run, "benchmark_version")) +
                "",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_details, "append", [v_evidence.val]) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                  @bridge.value("final"),
                ),
              ),
            ) {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_run, "state"),
                      @bridge.value("queued"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_run, "state"),
                        @bridge.value("running"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_details, "append", [
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("muted-note"),
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_run, "state"),
                          @bridge.value("queued"),
                        ),
                      ),
                    ) {
                    @bridge.value(
                      "Waiting for the registered benchmark worker. This page updates automatically.",
                    )
                  } else {
                    @bridge.value(
                      "Worker running. The evidence receipt will appear when it finishes.",
                    )
                  },
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(v_reviewer, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_run, "state"),
                      @bridge.value("failed"),
                    ),
                  )
                }),
              ) {
              @bridge.call(v_details, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Retry benchmark"),
                  @bridge.value(() => {
                    @bridge.invoke(v_submit.val, [
                      @bridge.value("retry-benchmark"),
                      @bridge.object([("run_id", @bridge.get(v_run, "id"))]),
                      @bridge.value("review"),
                      @bridge.value("Benchmark queued for retry."),
                    ])
                  }),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(v_reviewer, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_run, "state"),
                      @bridge.value("review"),
                    ),
                  )
                }),
              ) {
              @bridge.call(v_details, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Approve measured result"),
                  @bridge.value(() => {
                    @bridge.invoke(v_submit.val, [
                      @bridge.value("approve-benchmark"),
                      @bridge.object([
                        ("run_id", @bridge.get(v_run, "id")),
                        ("reviewer_id", @bridge.invoke(v_actor.val, [])),
                      ]),
                      @bridge.value("review"),
                      @bridge.value(
                        "Measured result approved. The Champion Wall has updated.",
                      ),
                    ])
                  }),
                ]),
              ])
              |> ignore
              @bridge.call(v_details, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Reject measured result"),
                  @bridge.value(() => {
                    @bridge.invoke(v_submit.val, [
                      @bridge.value("reject-benchmark"),
                      @bridge.object([
                        ("run_id", @bridge.get(v_run, "id")),
                        ("reviewer_id", @bridge.invoke(v_actor.val, [])),
                      ]),
                      @bridge.value("review"),
                      @bridge.value(
                        "Measured result rejected. It will not rank on the Champion Wall.",
                      ),
                    ])
                  }),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.get(@bridge.invoke(v_viewer.val, []), "can_publish"),
                  () => {
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("queued"),
                        @bridge.value("running"),
                      ]),
                      "includes",
                      [@bridge.get(v_run, "state")],
                    )
                  },
                ),
              ) {
              let v_recovery : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("details"),
              ])
              @bridge.call(v_recovery, "append", [
                @bridge.invoke(v_node.val, [
                  @bridge.value("summary"),
                  @bridge.value(""),
                  @bridge.value("Recover an interrupted benchmark"),
                ]),
              ])
              |> ignore
              let v_recovery_form : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("form"),
              ])
              let v_reason : @bridge.V = @bridge.invoke(v_field.val, [
                v_recovery_form,
                @bridge.value("reason"),
                @bridge.value("Recovery reason"),
                @bridge.value(""),
                @bridge.object([
                  ("required", @bridge.value(true)),
                  ("multiline", @bridge.value(true)),
                ]),
              ])
              let v_recover : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("button"),
                @bridge.value("button button-light"),
                @bridge.value("Record interruption"),
              ])
              @bridge.put(v_recover, "type", @bridge.value("submit")) |> ignore
              @bridge.call(v_recovery_form, "append", [v_recover]) |> ignore
              @bridge.call(v_recovery_form, "addEventListener", [
                @bridge.value("submit"),
                @bridge.value((v_event : @bridge.V) => {
                  @bridge.promise(() => {
                    @bridge.checked_call(v_event, "preventDefault", [])
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_invoke(v_submit.val, [
                        @bridge.value("recover-interrupted-benchmark"),
                        @bridge.object([
                          ("run_id", @bridge.get(v_run, "id")),
                          (
                            "reason",
                            @bridge.checked_call(
                              @bridge.get(v_reason, "value"),
                              "trim",
                              [],
                            ),
                          ),
                        ]),
                        @bridge.value("review"),
                        @bridge.value(
                          "Interruption recorded. The failed attempt is preserved; a reviewer can retry it.",
                        ),
                      ]),
                    )
                    |> ignore
                    @bridge.missing
                  })
                }),
              ])
              |> ignore
              @bridge.invoke(v_append.val, [
                v_recovery,
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("muted-note"),
                  @bridge.value(
                    "Explain why this queued or running attempt needs recovery. Its receipt stays in the event record.",
                  ),
                ]),
                v_recovery_form,
              ])
              |> ignore
              @bridge.call(v_details, "append", [v_recovery]) |> ignore
            }
          }
          @bridge.call(v_row, "append", [v_details]) |> ignore
        }
        @bridge.call(v_target, "append", [v_row]) |> ignore
      }
      for
        item_37603 in @bridge.entries(
          @bridge.alternative(
            @bridge.get(@bridge.invoke(v_get_state.val, []), "appeals"),
            () => @bridge.list([]),
          ),
        ) {
        let v_appeal : @bridge.V = item_37603
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_submissions.val, "some", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "id"),
                        @bridge.get(v_appeal, "submission_id"),
                      ),
                    )
                  }),
                ]),
              ),
            ),
          ) {
          continue
        }
        let v_row : @bridge.V = @bridge.invoke(v_append.val, [
          @bridge.invoke(v_node.val, [
            @bridge.value("article"),
            @bridge.value("receipt"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value(
              "Appeal · " + @bridge.text(@bridge.get(v_appeal, "state")) + "",
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.get(v_appeal, "reason"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.alternative(@bridge.get(v_appeal, "resolution"), () => {
              @bridge.value("")
            }),
          ]),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_appeal, "state"),
                  @bridge.value("open"),
                ),
              ),
              () => {
                @bridge.get(
                  @bridge.invoke(v_viewer.val, []),
                  "can_resolve_appeal",
                )
              },
            ),
          ) {
          let v_resolve_form : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("form"),
          ])
          let v_resolution : @bridge.V = @bridge.invoke(v_field.val, [
            v_resolve_form,
            @bridge.value("resolution"),
            @bridge.value("Decision & explanation"),
            @bridge.value(""),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("multiline", @bridge.value(true)),
            ]),
          ])
          let v_save : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("button"),
            @bridge.value("button button-light"),
            @bridge.value("Resolve appeal"),
          ])
          @bridge.put(v_save, "type", @bridge.value("submit")) |> ignore
          @bridge.call(v_resolve_form, "append", [v_save]) |> ignore
          @bridge.call(v_resolve_form, "addEventListener", [
            @bridge.value("submit"),
            @bridge.value((v_event : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_event, "preventDefault", []) |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("resolve-appeal"),
                    @bridge.object([
                      ("appeal_id", @bridge.get(v_appeal, "id")),
                      (
                        "resolution",
                        @bridge.checked_call(
                          @bridge.get(v_resolution, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ]),
                    @bridge.value("review"),
                    @bridge.value("Appeal resolved."),
                  ]),
                )
                |> ignore
                @bridge.missing
              })
            }),
          ])
          |> ignore
          @bridge.call(v_row, "append", [v_resolve_form]) |> ignore
        }
        @bridge.call(v_target, "append", [v_row]) |> ignore
      }
      @bridge.missing
    })
    v_render_controls.val = @bridge.value(() => {
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("program-controls"),
      ])
      @bridge.call(v_target, "replaceChildren", []) |> ignore
      let v_record : @bridge.V = @bridge.invoke(v_program.val, [])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "Create a new competition draft below. Existing community challenges keep their original team and scoring workflow.",
            ),
          ]),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.invoke(v_append.val, [
        v_target,
        @bridge.invoke(v_node.val, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.get(@bridge.invoke(v_get_challenge.val, []), "name"),
            ) +
            " · " +
            @bridge.text(@bridge.get(v_record, "state")) +
            "",
          ),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value("card-intro"),
          @bridge.value(
            "Review the saved brief in Overview and Tracks & rules. Publication opens the configured registration window. Finalization freezes results.",
          ),
        ]),
      ])
      |> ignore
      let v_release : @bridge.V = @bridge.invoke(v_active_book_release.val, [
        @bridge.get(v_record, "challenge_id"),
      ])
      if @bridge.truth(v_release) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("muted-note"),
            @bridge.value(
              "MoonBook " +
              @bridge.text(@bridge.get(v_release, "version")) +
              " · ledger revision " +
              @bridge.text(@bridge.get(v_release, "ledger_revision")) +
              ". Publish a new Book revision to change the rules.",
            ),
          ]),
        ])
        |> ignore
      }
      let v_row : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("action-row"),
      ])
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_record, "state"),
              @bridge.value("draft"),
            ),
          ),
        ) {
        let v_missing : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(
                    @bridge.invoke(v_get_state.val, []),
                    "program_readiness",
                  ),
                  @bridge.text(@bridge.get(v_record, "challenge_id")),
                ),
                () => @bridge.list([]),
              ),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_record, "evaluator_ids"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_missing, "push", [
            @bridge.value("Assign at least one evaluator account."),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_record, "tracks"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_missing, "push", [
            @bridge.value("Add a competition track."),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.and_then(
                  @bridge.get(
                    @bridge.get(
                      @bridge.invoke(v_get_challenge.val, []),
                      "benchmark_materials",
                    ),
                    "length",
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_get_challenge.val, []),
                        "evaluation_materials",
                      ),
                      "length",
                    )
                  },
                ),
              ),
            ),
          ) {
          @bridge.call(v_missing, "push", [
            @bridge.value(
              "Add benchmark materials and private evaluation guidance.",
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_record, "registration_close_ms"),
                  ]),
                  @bridge.call(@bridge.global("Date"), "now", []),
                  "<=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(
                        @bridge.invoke(v_get_challenge.val, []),
                        "deadline_ms",
                      ),
                    ]),
                    @bridge.call(@bridge.global("Date"), "now", []),
                    "<=",
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_missing, "push", [
            @bridge.value(
              "Set future registration and submission closing dates.",
            ),
          ])
          |> ignore
        }
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Publication checklist"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value(""),
            if @bridge.truth(@bridge.get(v_missing, "length")) {
              @bridge.call(v_missing, "join", [@bridge.value(" ")])
            } else {
              @bridge.value(
                "Brief, materials, tracks, evaluator roster and calendar are ready for publication.",
              )
            },
          ]),
        ])
        |> ignore
        let v_publish : @bridge.V = @bridge.invoke(v_button.val, [
          @bridge.value("Publish competition"),
          @bridge.value(() => {
            @bridge.invoke(v_submit.val, [
              @bridge.value("publish-program"),
              @bridge.object([
                ("challenge_id", @bridge.get(v_record, "challenge_id")),
              ]),
              @bridge.value("program"),
              @bridge.value(
                "Competition published. Registration follows your calendar.",
              ),
            ])
          }),
          @bridge.value("button button-primary"),
        ])
        @bridge.put(
          v_publish,
          "disabled",
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_missing, "length"),
              @bridge.value(0),
              ">",
            ),
          ),
        )
        |> ignore
        @bridge.call(v_row, "append", [v_publish]) |> ignore
      }
      for
        item_40521 in @bridge.entries(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("open"),
                ),
              ),
            ) {
            @bridge.list([
              @bridge.list([
                @bridge.value("paused"),
                @bridge.value("Pause competition"),
              ]),
              @bridge.list([
                @bridge.value("evaluating"),
                @bridge.value("Enter evaluation period"),
              ]),
            ])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("paused"),
                ),
              ),
            ) {
            @bridge.list([
              @bridge.list([
                @bridge.value("open"),
                @bridge.value("Resume competition"),
              ]),
              @bridge.list([
                @bridge.value("evaluating"),
                @bridge.value("Enter evaluation period"),
              ]),
            ])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("evaluating"),
                ),
              ),
            ) {
            @bridge.list([
              @bridge.list([
                @bridge.value("final"),
                @bridge.value("Finalize results"),
              ]),
            ])
          } else {
            @bridge.list([])
          },
        ) {
        let group_40532 : @bridge.V = item_40521
        let v_next : @bridge.V = @bridge.get(group_40532, "0")
        let v_label : @bridge.V = @bridge.get(group_40532, "1")
        let v_transition_form : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("form"),
          @bridge.value("inline-form"),
        ])
        let v_reason : @bridge.V = @bridge.invoke(v_field.val, [
          v_transition_form,
          @bridge.value("reason"),
          @bridge.value("" + @bridge.text(v_label) + ": reason"),
          @bridge.value(""),
          @bridge.object([("required", @bridge.value(true))]),
        ])
        let v_change : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("button"),
          @bridge.value("button button-light"),
          v_label,
        ])
        @bridge.put(v_change, "type", @bridge.value("submit")) |> ignore
        @bridge.call(v_transition_form, "append", [v_change]) |> ignore
        @bridge.call(v_transition_form, "addEventListener", [
          @bridge.value("submit"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(v_event, "preventDefault", []) |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_submit.val, [
                  @bridge.value("transition-program"),
                  @bridge.object([
                    ("challenge_id", @bridge.get(v_record, "challenge_id")),
                    ("state", v_next),
                    (
                      "reason",
                      @bridge.checked_call(
                        @bridge.get(v_reason, "value"),
                        "trim",
                        [],
                      ),
                    ),
                  ]),
                  @bridge.value("program"),
                  @bridge.value(
                    "Competition is now " + @bridge.text(v_next) + ".",
                  ),
                ]),
              )
              |> ignore
              @bridge.missing
            })
          }),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_transition_form]) |> ignore
      }
      @bridge.call(v_target, "append", [v_row]) |> ignore
      @bridge.call(v_target, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Sync MoonBook & workspaces"),
          @bridge.value(() => {
            @bridge.invoke(v_submit.val, [
              @bridge.value("sync-workspaces"),
              @bridge.object([
                ("challenge_id", @bridge.get(v_record, "challenge_id")),
              ]),
              @bridge.value("program"),
              @bridge.value(
                "Sync attempt recorded. Inspect the workspace status below.",
              ),
            ])
          }),
        ]),
      ])
      |> ignore
      let v_sync : @bridge.V = @bridge.get(
        @bridge.invoke(v_get_state.val, []),
        "workspace_sync",
      )
      if @bridge.truth(v_sync) {
        @bridge.call(v_target, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_sync, "ready"),
                    @bridge.value(false),
                  ),
                ),
              ) {
              @bridge.value("form-feedback is-error")
            } else {
              @bridge.value("muted-note")
            },
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_sync)),
                    @bridge.value("string"),
                  ),
                ),
              ) {
              v_sync
            } else {
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_sync, "message"), () => {
                    @bridge.value(
                      "Workspace synchronization receipt is available.",
                    )
                  }),
                ) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_sync, "ready")) {
                    @bridge.value(
                      " · " +
                      @bridge.text(@bridge.get(v_sync, "book_count")) +
                      " books · revision " +
                      @bridge.text(@bridge.get(v_sync, "synced_revision")) +
                      "",
                    )
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              )
            },
          ]),
        ])
        |> ignore
      }
      let v_history : @bridge.V = @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "program_history"),
          () => @bridge.list([]),
        ),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.get(v_record, "challenge_id"),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.get(v_history, "length")) {
        let v_details : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_details, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Archived program revisions"),
          ]),
        ])
        |> ignore
        for item_42194 in @bridge.entries(v_history) {
          let v_item : @bridge.V = item_42194
          @bridge.call(v_details, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("muted-note"),
              @bridge.value(
                "Archived " +
                @bridge.text(@bridge.get(v_item, "state")) +
                " program · " +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_item, "tracks"), "length"),
                    () => @bridge.value(0),
                  ),
                ) +
                " tracks · registration closes " +
                @bridge.text(
                  @bridge.invoke(v_pretty_time.val, [
                    @bridge.get(v_item, "registration_close_ms"),
                  ]),
                ) +
                " · review closes " +
                @bridge.text(
                  @bridge.invoke(v_pretty_time.val, [
                    @bridge.get(v_item, "review_close_ms"),
                  ]),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_target, "append", [v_details]) |> ignore
      }
      if @bridge.truth(
          @bridge.get(@bridge.get(v_record, "announcements"), "length"),
        ) {
        let v_timeline : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_timeline, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Published updates & lifecycle receipts"),
          ]),
        ])
        |> ignore
        for
          item_42649 in @bridge.entries(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_record, "announcements"),
                  ]),
                ]),
              ),
              "reverse",
              [],
            ),
          ) {
          let v_item : @bridge.V = item_42649
          @bridge.call(v_timeline, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("muted-note"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.invoke(v_pretty_time.val, [
                    @bridge.get(v_item, "published_ms"),
                  ]),
                ) +
                " · " +
                @bridge.text(@bridge.get(v_item, "title")) +
                "",
              ),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("preserve-text"),
              @bridge.get(v_item, "body"),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_target, "append", [v_timeline]) |> ignore
      }
      @bridge.missing
    })
    v_render.val = @bridge.value(() => {
      let v_state : @bridge.V = @bridge.invoke(v_get_state.val, [])
      let v_record : @bridge.V = @bridge.invoke(v_program.val, [])
      let v_brief : @bridge.V = @bridge.invoke(v_get_challenge.val, [])
      let v_access : @bridge.V = @bridge.invoke(v_viewer.val, [])
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("viewer-status")]),
        "textContent",
        if @bridge.truth(@bridge.get(v_access, "account_id")) {
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_access, "role"), () => {
                @bridge.value("Town member")
              }),
            ) +
            " · " +
            @bridge.text(@bridge.get(v_access, "account_id")) +
            "",
          )
        } else if @bridge.truth(
            @bridge.alternative(@bridge.get(v_access, "local_operator"), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "viewer")))
            }),
          ) {
          @bridge.value("Local Mayor workspace")
        } else {
          @bridge.value("Public visitor")
        },
      )
      |> ignore
      for
        item_43217 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("teams"),
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(v_access, "can_register_team"),
                    () => @bridge.get(v_access, "can_submit"),
                  ),
                  () => @bridge.get(v_access, "account_id"),
                ),
              ]),
            ]),
            @bridge.list([
              @bridge.value("reviews"),
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.get(v_access, "can_evaluate"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("mayor"),
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.get(v_access, "can_publish"),
              ]),
            ]),
          ]),
        ) {
        let group_43228 : @bridge.V = item_43217
        let v_tab : @bridge.V = @bridge.get(group_43228, "0")
        let v_allowed : @bridge.V = @bridge.get(group_43228, "1")
        @bridge.put(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("[data-tab=\"" + @bridge.text(v_tab) + "\"]"),
          ]),
          "hidden",
          @bridge.value(!@bridge.truth(v_allowed)),
        )
        |> ignore
      }
      @bridge.invoke(v_switch_tab.val, [v_current_tab.val, @bridge.value(false)])
      |> ignore
      let v_hero_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value(".hero-actions .button-primary")],
      )
      @bridge.put(
        v_hero_link,
        "textContent",
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_access, "can_submit"), () => {
              @bridge.get(v_access, "can_register_team")
            }),
          ) {
          @bridge.value("Open my workbench")
        } else {
          @bridge.value("Sign in to compete")
        },
      )
      |> ignore
      @bridge.put(
        v_hero_link,
        "href",
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_access, "can_submit"), () => {
              @bridge.get(v_access, "can_register_team")
            }),
          ) {
          @bridge.value("#teams")
        } else {
          @bridge.value("/contest-express/login")
        },
      )
      |> ignore
      for
        item_43816 in @bridge.entries(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value(".program-field"),
          ]),
        ) {
        let v_element : @bridge.V = item_43816
        @bridge.put(
          v_element,
          "hidden",
          @bridge.value(!@bridge.truth(v_record)),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("join-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.alternative(
          @bridge.invoke(@bridge.global("Boolean"), [v_record]),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_access, "can_join_team")),
            )
          },
        ),
      )
      |> ignore
      let v_can_participate : @bridge.V = @bridge.alternative(
        @bridge.value(!@bridge.truth(v_record)),
        () => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("open"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_record, "registration_open_ms"),
                    ]),
                    @bridge.call(@bridge.global("Date"), "now", []),
                    "<=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_record, "registration_close_ms"),
                  ]),
                  @bridge.call(@bridge.global("Date"), "now", []),
                  ">=",
                ),
              )
            },
          )
        },
      )
      let v_can_submit : @bridge.V = @bridge.alternative(
        @bridge.value(!@bridge.truth(v_record)),
        () => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("open"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_record, "submission_open_ms"),
                    ]),
                    @bridge.call(@bridge.global("Date"), "now", []),
                    "<=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_brief, "deadline_ms"),
                  ]),
                  @bridge.call(@bridge.global("Date"), "now", []),
                  ">=",
                ),
              )
            },
          )
        },
      )
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("team-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_access, "can_register_team")),
          ),
          () => {
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.and_then(
                @bridge.and_then(v_record, () => {
                  @bridge.get(@bridge.invoke(v_own_teams.val, []), "length")
                }),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_access, "local_operator")),
                  )
                },
              ),
            ])
          },
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.call(
          @bridge.invoke(v_by_id.val, [@bridge.value("team-form")]),
          "querySelector",
          [@bridge.value("button[type=\"submit\"]")],
        ),
        "disabled",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_can_participate)), () => {
          @bridge.value(!@bridge.truth(v_brief))
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.call(
          @bridge.invoke(v_by_id.val, [@bridge.value("submission-form")]),
          "querySelector",
          [@bridge.value("button[type=\"submit\"]")],
        ),
        "disabled",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_can_submit)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.invoke(v_own_teams.val, []), "length"),
            ),
          )
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("participation-status")]),
        "textContent",
        if @bridge.truth(@bridge.value(!@bridge.truth(v_brief))) {
          @bridge.value("Choose an open competition before creating a team.")
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_access, "account_id")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_access, "local_operator")),
                  )
                },
              ),
              () => @bridge.get(v_state, "viewer"),
            ),
          ) {
          @bridge.value(
            "Sign in to register, accept invitations, and submit your work.",
          )
        } else if @bridge.truth(v_record) {
          @bridge.value(
            "" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "state"),
                      @bridge.value("final"),
                    ),
                  ),
                ) {
                @bridge.value("Final results are frozen.")
              } else if @bridge.truth(
                  @bridge.value(!@bridge.truth(v_can_participate)),
                ) {
                @bridge.value(
                  "Team registration is outside its configured window.",
                )
              } else {
                @bridge.value("Registration is open.")
              },
            ) +
            " " +
            @bridge.text(
              if @bridge.truth(v_can_submit) {
                @bridge.value("Submissions are open.")
              } else {
                @bridge.value("Submissions are currently closed.")
              },
            ) +
            "",
          )
        } else {
          @bridge.value(
            "Register a team and submit your first person solution.",
          )
        },
      )
      |> ignore
      @bridge.invoke(v_set_options.val, [
        @bridge.invoke(v_by_id.val, [@bridge.value("registration-track")]),
        @bridge.call(
          @bridge.alternative(@bridge.get(v_record, "tracks"), () => {
            @bridge.list([])
          }),
          "map",
          [
            @bridge.value((v_track : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_track, "id"),
                @bridge.get(v_track, "name"),
              ])
            }),
          ],
        ),
        @bridge.value("Choose a track"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_by_id.val, [
                    @bridge.value("registration-track"),
                  ]),
                  "value",
                ),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_record, "tracks"), "length"),
                  @bridge.value(1),
                ),
              )
            },
          ),
        ) {
        @bridge.put(
          @bridge.invoke(v_by_id.val, [@bridge.value("registration-track")]),
          "value",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_record, "tracks"),
              @bridge.text(@bridge.value(0)),
            ),
            "id",
          ),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("registration-track")]),
        "required",
        @bridge.invoke(@bridge.global("Boolean"), [v_record]),
      )
      |> ignore
      let v_team_select : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("submission-team"),
      ])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_team_select, "value"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.invoke(v_own_teams.val, []), "length"),
                  @bridge.value(1),
                ),
              )
            },
          ),
        ) {
        @bridge.put(
          v_team_select,
          "value",
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_own_teams.val, []),
              @bridge.text(@bridge.value(0)),
            ),
            "id",
          ),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              v_material_team.val,
              @bridge.value(
                "" +
                @bridge.text(@bridge.invoke(v_get_challenge_id.val, [])) +
                ":" +
                @bridge.text(@bridge.get(v_team_select, "value")) +
                "",
              ),
            ),
          ),
        ) {
        ({
          v_material_team.val = @bridge.value(
            "" +
            @bridge.text(@bridge.invoke(v_get_challenge_id.val, [])) +
            ":" +
            @bridge.text(@bridge.get(v_team_select, "value")) +
            "",
          )
          v_material_team.val
        })
        |> ignore
        @bridge.invoke(v_reset_materials.val, []) |> ignore
      }
      @bridge.invoke(v_render_public.val, [v_record, v_brief]) |> ignore
      @bridge.invoke(v_render_board.val, [v_record, v_brief]) |> ignore
      @bridge.invoke(v_render_invites.val, []) |> ignore
      @bridge.invoke(v_render_team_management.val, []) |> ignore
      @bridge.invoke(v_render_receipts.val, []) |> ignore
      @bridge.invoke(v_render_review_queue.val, []) |> ignore
      @bridge.invoke(v_render_controls.val, []) |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.and_then(v_record, () => {
            @bridge.alternative(
              @bridge.call(@bridge.get(v_record, "tracks"), "every", [
                @bridge.value((v_track : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_track, "scoring_mode"),
                      @bridge.value("rubric"),
                    ),
                  )
                }),
              ]),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.get(
                        @bridge.invoke(v_by_id.val, [
                          @bridge.value("evaluation-submission"),
                        ]),
                        "options",
                      ),
                      "length",
                    ),
                    @bridge.value(1),
                    "<=",
                  ),
                )
              },
            )
          }),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.call(
          @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
          "querySelector",
          [@bridge.value("button[type=\"submit\"]")],
        ),
        "disabled",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_record, "state"),
                @bridge.value("final"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_brief)),
          ),
          () => {
            @bridge.value(!@bridge.truth(@bridge.invoke(v_can_review.val, [])))
          },
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_access, "account_id"), () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_access, "local_operator")),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.invoke(v_by_id.val, [
                            @bridge.value("evaluation-form"),
                          ]),
                          "elements",
                        ),
                        "reviewer",
                      ),
                      "value",
                    ),
                  ),
                )
              },
            )
          }),
        ) {
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
              "elements",
            ),
            "reviewer",
          ),
          "value",
          @bridge.get(v_access, "account_id"),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.call(
          @bridge.invoke(v_by_id.val, [@bridge.value("benchmark-form")]),
          "querySelector",
          [@bridge.value("button[type=\"submit\"]")],
        ),
        "disabled",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_record, "state"),
                @bridge.value("final"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_brief)),
          ),
          () => {
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.invoke(v_active_book_release.val, [
                @bridge.invoke(v_get_challenge_id.val, []),
              ]),
            ])
          },
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("load-program")]),
        "disabled",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_record)), () => {
          @bridge.value(!@bridge.truth(v_brief))
        }),
      )
      |> ignore
      @bridge.invoke(v_update_authoring.val, []) |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_fields.val, "evaluator_ids"), "value"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_fields.val, "id"), "value"),
                ),
              )
            },
          ),
        ) {
        @bridge.put(
          @bridge.get(v_fields.val, "evaluator_ids"),
          "value",
          @bridge.alternative(@bridge.get(v_access, "account_id"), () => {
            @bridge.value("local-mayor")
          }),
        )
        |> ignore
      }
      @bridge.missing
    })
    let group_5260 : @bridge.V = v_context
    v_get_state.val = @bridge.get(group_5260, "getState")
    v_get_challenge.val = @bridge.get(group_5260, "getChallenge")
    v_get_challenge_id.val = @bridge.get(group_5260, "getChallengeId")
    v_submit.val = @bridge.get(group_5260, "submit")
    let v_show_feedback : @bridge.V = @bridge.get(group_5260, "showFeedback")
    v_set_options.val = @bridge.get(group_5260, "setOptions")
    v_material_list.val = @bridge.get(group_5260, "materialList")
    v_pretty_time.val = @bridge.get(group_5260, "prettyTime")
    v_node.val = @bridge.get(group_5260, "node")
    v_append.val = @bridge.get(group_5260, "append")
    let v_select_challenge : @bridge.V = @bridge.get(
      group_5260, "selectChallenge",
    )
    v_by_id.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_list.val = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(
        @bridge.call(
          @bridge.call(v_value, "split", [@bridge.value("\n")]),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.call(v_item, "trim", [])
            }),
          ],
        ),
        "filter",
        [@bridge.global("Boolean")],
      )
    })
    v_uid.val = @bridge.value((v_prefix : @bridge.V) => {
      @bridge.value(
        "" +
        @bridge.text(v_prefix) +
        "-" +
        @bridge.text(@bridge.call(@bridge.global("crypto"), "randomUUID", [])) +
        "",
      )
    })
    v_current_tab.val = @bridge.alternative(
      @bridge.call(@bridge.get(@bridge.global("location"), "hash"), "slice", [
        @bridge.value(1),
      ]),
      () => @bridge.value("challenge"),
    )
    v_material_team.val = @bridge.value("")
    v_form.val = @bridge.invoke(v_by_id.val, [@bridge.value("program-form")])
    v_fields.val = @bridge.get(v_form.val, "elements")
    v_program.val = @bridge.value(() => {
      @bridge.method_if(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "programs"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.invoke(v_get_challenge_id.val, []),
              ),
            )
          }),
        ],
      )
    })
    v_viewer.val = @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "viewer"),
        () => {
          @bridge.object([
            ("can_publish", @bridge.value(true)),
            ("can_evaluate", @bridge.value(true)),
            ("can_register_team", @bridge.value(true)),
            ("can_submit", @bridge.value(true)),
            ("local_operator", @bridge.value(true)),
          ])
        },
      )
    })
    v_actor.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.get(@bridge.invoke(v_viewer.val, []), "local_operator"),
        ) {
        @bridge.alternative(
          @bridge.alternative(
            @bridge.call(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.invoke(v_by_id.val, [
                      @bridge.value("evaluation-form"),
                    ]),
                    "elements",
                  ),
                  "reviewer",
                ),
                "value",
              ),
              "trim",
              [],
            ),
            () => @bridge.get(@bridge.invoke(v_viewer.val, []), "account_id"),
          ),
          () => @bridge.value("local-mayor"),
        )
      } else {
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.invoke(v_viewer.val, []), "account_id"),
            () => {
              @bridge.call(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.invoke(v_by_id.val, [
                        @bridge.value("evaluation-form"),
                      ]),
                      "elements",
                    ),
                    "reviewer",
                  ),
                  "value",
                ),
                "trim",
                [],
              )
            },
          ),
          () => @bridge.value("local-mayor"),
        )
      }
    })
    v_can_review.val = @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.get(@bridge.invoke(v_viewer.val, []), "can_evaluate"),
          () => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.invoke(v_program.val, []))),
                () => {
                  @bridge.method_if(
                    @bridge.get(
                      @bridge.invoke(v_program.val, []),
                      "evaluator_ids",
                    ),
                    "includes",
                    [
                      if @bridge.truth(
                          @bridge.get(
                            @bridge.invoke(v_viewer.val, []),
                            "local_operator",
                          ),
                        ) {
                        @bridge.invoke(v_actor.val, [])
                      } else {
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.invoke(v_viewer.val, []),
                            "account_id",
                          ),
                          () => @bridge.value("local-mayor"),
                        )
                      },
                    ],
                  )
                },
              ),
              () => {
                @bridge.method_if(
                  @bridge.get(
                    @bridge.invoke(v_viewer.val, []),
                    "review_challenge_ids",
                  ),
                  "includes",
                  [@bridge.invoke(v_get_challenge_id.val, [])],
                )
              },
            )
          },
        ),
      ])
    })
    v_own_teams.val = @bridge.value(() => {
      @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.invoke(v_get_state.val, []), "teams"),
          () => @bridge.list([]),
        ),
        "filter",
        [
          @bridge.value((v_team : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_team, "challenge_id"),
                  @bridge.invoke(v_get_challenge_id.val, []),
                ),
              ),
              () => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_team, "is_member"),
                          @bridge.value(true),
                        ),
                      ),
                      () => {
                        @bridge.method_if(
                          @bridge.get(v_team, "members"),
                          "includes",
                          [
                            @bridge.get(
                              @bridge.invoke(v_viewer.val, []),
                              "account_id",
                            ),
                          ],
                        )
                      },
                    ),
                    () => {
                      @bridge.get(
                        @bridge.invoke(v_viewer.val, []),
                        "local_operator",
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.invoke(v_get_state.val, []),
                          "viewer",
                        ),
                      ),
                    )
                  },
                )
              },
            )
          }),
        ],
      )
    })
    v_profile.val = @bridge.value((v_team : @bridge.V) => {
      @bridge.method_if(
        @bridge.get(@bridge.invoke(v_get_state.val, []), "team_profiles"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "team_id"),
                @bridge.get(v_team, "id"),
              ),
            )
          }),
        ],
      )
    })
    v_metric_spec.val = @bridge.list([
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("Metric ID"),
        @bridge.object([("required", @bridge.value(true))]),
      ]),
      @bridge.list([
        @bridge.value("label"),
        @bridge.value("Metric label"),
        @bridge.object([("required", @bridge.value(true))]),
      ]),
      @bridge.list([
        @bridge.value("unit"),
        @bridge.value("Unit"),
        @bridge.object([]),
      ]),
      @bridge.list([
        @bridge.value("direction"),
        @bridge.value("Ranking direction"),
        @bridge.object([
          (
            "choices",
            @bridge.list([
              @bridge.list([
                @bridge.value("min"),
                @bridge.value("Lower is better"),
              ]),
              @bridge.list([
                @bridge.value("max"),
                @bridge.value("Higher is better"),
              ]),
            ]),
          ),
        ]),
      ]),
      @bridge.list([
        @bridge.value("baseline"),
        @bridge.value("Baseline"),
        @bridge.object([
          ("type", @bridge.value("number")),
          ("min", @bridge.value("0.000001")),
          ("step", @bridge.value("any")),
          ("required", @bridge.value(true)),
        ]),
      ]),
      @bridge.list([
        @bridge.value("weight"),
        @bridge.value("Weight"),
        @bridge.object([
          ("type", @bridge.value("number")),
          ("min", @bridge.value("0.000001")),
          ("step", @bridge.value("any")),
          ("required", @bridge.value(true)),
        ]),
      ]),
    ])
    v_gate_spec.val = @bridge.list([
      @bridge.list([
        @bridge.value("id"),
        @bridge.value("Gate ID"),
        @bridge.object([("required", @bridge.value(true))]),
      ]),
      @bridge.list([
        @bridge.value("label"),
        @bridge.value("Qualification rule"),
        @bridge.object([("required", @bridge.value(true))]),
      ]),
      @bridge.list([
        @bridge.value("metric_id"),
        @bridge.value("Metric ID"),
        @bridge.object([("required", @bridge.value(true))]),
      ]),
      @bridge.list([
        @bridge.value("comparison"),
        @bridge.value("Must be"),
        @bridge.object([
          (
            "choices",
            @bridge.list([
              @bridge.list([@bridge.value("gte"), @bridge.value("At least")]),
              @bridge.list([@bridge.value("lte"), @bridge.value("At most")]),
            ]),
          ),
        ]),
      ]),
      @bridge.list([
        @bridge.value("threshold"),
        @bridge.value("Threshold"),
        @bridge.object([
          ("type", @bridge.value("number")),
          ("step", @bridge.value("any")),
          ("required", @bridge.value(true)),
        ]),
      ]),
    ])
    v_editorial_specs.val = @bridge.object([
      (
        "prize",
        @bridge.list([
          @bridge.list([
            @bridge.value("track_id"),
            @bridge.value("Track ID"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
          @bridge.list([
            @bridge.value("place"),
            @bridge.value("Place"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
          @bridge.list([
            @bridge.value("description"),
            @bridge.value("Prize"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
        ]),
      ),
      (
        "partner",
        @bridge.list([
          @bridge.list([
            @bridge.value("name"),
            @bridge.value("Partner name"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
          @bridge.list([
            @bridge.value("url"),
            @bridge.value("Partner URL"),
            @bridge.object([
              ("type", @bridge.value("url")),
              ("required", @bridge.value(true)),
            ]),
          ]),
        ]),
      ),
      (
        "faq",
        @bridge.list([
          @bridge.list([
            @bridge.value("category"),
            @bridge.value("Category"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
          @bridge.list([
            @bridge.value("question"),
            @bridge.value("Question"),
            @bridge.object([("required", @bridge.value(true))]),
          ]),
          @bridge.list([
            @bridge.value("answer"),
            @bridge.value("Answer"),
            @bridge.object([
              ("required", @bridge.value(true)),
              ("multiline", @bridge.value(true)),
            ]),
          ]),
        ]),
      ),
    ])
    v_editor_id.val = @bridge.object([
      ("prize", @bridge.value("prize-editors")),
      ("partner", @bridge.value("partner-editors")),
      ("faq", @bridge.value("faq-editors")),
    ])
    let v_book_form : @bridge.V = @bridge.invoke(v_by_id.val, [
      @bridge.value("book-publish-form"),
    ])
    let v_book_publish : @bridge.V = @bridge.call(
      v_book_form,
      "querySelector",
      [@bridge.value("button[type=\"submit\"]")],
    )
    let mut v_pending_release : @bridge.V = @bridge.null_value
    @bridge.call(
      @bridge.get(@bridge.get(v_book_form, "elements"), "release"),
      "addEventListener",
      [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_file : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_book_form, "elements"), "release"),
                "files",
              ),
              @bridge.text(@bridge.value(0)),
            )
            ({
              v_pending_release = @bridge.null_value
              v_pending_release
            })
            |> ignore
            @bridge.put(v_book_publish, "disabled", @bridge.value(true))
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v_by_id.val, [
                @bridge.value("book-release-summary"),
              ]),
              "textContent",
              @bridge.value(""),
            )
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
              return @bridge.missing
            }
            match
              @bridge.attempt_async(() => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_file, "size"),
                        @bridge.value(96000),
                        ">",
                      ),
                    ),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.value("Choose a release file under 96 KB."),
                      ]),
                    ),
                  )
                }
                let v_release : @bridge.V = @bridge.checked_call(
                  @bridge.checked_construct(@bridge.global("TextDecoder"), [
                    @bridge.value("utf-8"),
                    @bridge.object([
                      ("fatal", @bridge.value(true)),
                      ("ignoreBOM", @bridge.value(true)),
                    ]),
                  ]),
                  "decode",
                  [
                    @bridge.resolve(
                      @bridge.checked_call(v_file, "arrayBuffer", []),
                    ),
                  ],
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_book_form, "elements"),
                              "release",
                            ),
                            "files",
                          ),
                          @bridge.text(@bridge.value(0)),
                        ),
                        v_file,
                      ),
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                let group_15413 : @bridge.V = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [v_release],
                )
                let v_schema : @bridge.V = @bridge.get(group_15413, "schema")
                let v_version : @bridge.V = @bridge.get(group_15413, "version")
                let v_brief : @bridge.V = @bridge.get(group_15413, "brief")
                let v_book_id : @bridge.V = @bridge.get(group_15413, "book_id")
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.equal(
                                  v_schema,
                                  @bridge.value("moonbook.competition.v1"),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.value(
                                      @bridge.kind(@bridge.get(v_brief, "id")),
                                    ),
                                    @bridge.value("string"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.checked_call(
                                    @bridge.construct(
                                      @bridge.global("RegExp"),
                                      [
                                        @bridge.value("^[a-z0-9-]{1,64}$"),
                                        @bridge.value(""),
                                      ],
                                    ),
                                    "test",
                                    [@bridge.get(v_brief, "id")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                v_book_id,
                                @bridge.value(
                                  "contest-event-" +
                                  @bridge.text(@bridge.get(v_brief, "id")) +
                                  "",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.value(@bridge.kind(v_version)),
                              @bridge.value("string"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_call(
                              @bridge.construct(@bridge.global("RegExp"), [
                                @bridge.value("^[a-zA-Z0-9.-]{1,48}$"),
                                @bridge.value(""),
                              ]),
                              "test",
                              [v_version],
                            ),
                          ),
                        )
                      },
                    ),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.value(
                          "Choose a valid competition MoonBook release.",
                        ),
                      ]),
                    ),
                  )
                }
                let v_previous : @bridge.V = @bridge.checked_invoke(
                  v_active_book_release.val,
                  [@bridge.get(v_brief, "id")],
                )
                ({
                  v_pending_release = @bridge.object([
                    ("release", v_release),
                    ("challengeId", @bridge.get(v_brief, "id")),
                    (
                      "expected",
                      @bridge.alternative(@bridge.get(v_previous, "sha256"), () => {
                        @bridge.value("")
                      }),
                    ),
                  ])
                  v_pending_release
                })
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v_by_id.val, [
                    @bridge.value("book-release-summary"),
                  ]),
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_brief, "name")) +
                    " (" +
                    @bridge.text(@bridge.get(v_brief, "id")) +
                    ") · " +
                    @bridge.text(
                      if @bridge.truth(v_previous) {
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_previous, "version")) +
                          " → ",
                        )
                      } else {
                        @bridge.value("")
                      },
                    ) +
                    "" +
                    @bridge.text(v_version) +
                    "",
                  ),
                )
                |> ignore
                @bridge.checked_invoke(v_show_feedback, [
                  @bridge.value("book-publish"),
                  @bridge.value(""),
                ])
                |> ignore
                @bridge.put(v_book_publish, "disabled", @bridge.value(false))
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_book_form, "elements"),
                              "release",
                            ),
                            "files",
                          ),
                          @bridge.text(@bridge.value(0)),
                        ),
                        v_file,
                      ),
                    ),
                  ) {
                  @bridge.checked_invoke(v_show_feedback, [
                    @bridge.value("book-publish"),
                    @bridge.get(v_error, "message"),
                    @bridge.value(true),
                  ])
                  |> ignore
                }
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(v_book_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          let v_pending : @bridge.V = v_pending_release
          if @bridge.truth(
              {
                let check_0 = v_pending
                if @bridge.truth(check_0) {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_submit.val, [
                      @bridge.value("publish-book-revision"),
                      @bridge.object([
                        ("release", @bridge.get(v_pending, "release")),
                        ("expected_sha256", @bridge.get(v_pending, "expected")),
                      ]),
                      @bridge.value("book-publish"),
                      @bridge.value("Book revision published."),
                    ]),
                  )
                } else {
                  check_0
                }
              },
            ) {
            @bridge.checked_call(v_book_form, "reset", []) |> ignore
            ({
              v_pending_release = @bridge.null_value
              v_pending_release
            })
            |> ignore
            @bridge.put(v_book_publish, "disabled", @bridge.value(true))
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v_by_id.val, [
                @bridge.value("book-release-summary"),
              ]),
              "textContent",
              @bridge.value(""),
            )
            |> ignore
            @bridge.checked_invoke(v_select_challenge, [
              @bridge.get(v_pending, "challengeId"),
            ])
            |> ignore
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    v_save_program.val = @bridge.call(v_form.val, "querySelector", [
      @bridge.value("button[type=\"submit\"]"),
    ])
    @bridge.call(@bridge.get(v_fields.val, "id"), "addEventListener", [
      @bridge.value("input"),
      v_update_authoring.val,
    ])
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-tab]"),
      ]),
      "forEach",
      [
        @bridge.value((v_tab : @bridge.V) => {
          @bridge.call(v_tab, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.invoke(v_switch_tab.val, [
                @bridge.get(@bridge.get(v_tab, "dataset"), "tab"),
              ])
            }),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value(".hero-actions a[href^=\"#\"]"),
      ]),
      "forEach",
      [
        @bridge.value((v_link : @bridge.V) => {
          @bridge.call(v_link, "addEventListener", [
            @bridge.value("click"),
            @bridge.value((v_event : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(
                    @bridge.call(v_link, "getAttribute", [@bridge.value("href")]),
                    "startsWith",
                    [@bridge.value("#")],
                  ),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.invoke(v_switch_tab.val, [
                  @bridge.call(@bridge.get(v_link, "hash"), "slice", [
                    @bridge.value(1),
                  ]),
                ])
                |> ignore
              }
              @bridge.missing
            }),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("hashchange"),
      @bridge.value(() => {
        @bridge.invoke(v_switch_tab.val, [
          @bridge.call(
            @bridge.get(@bridge.global("location"), "hash"),
            "slice",
            [@bridge.value(1)],
          ),
          @bridge.value(false),
        ])
      }),
    ])
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("faq-search")]),
      "addEventListener",
      [@bridge.value("input"), v_render_f_a_q.val],
    )
    |> ignore
    @bridge.call(
      @bridge.get(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
          "elements",
        ),
        "reviewer",
      ),
      "addEventListener",
      [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_render_review_queue.val, []) |> ignore
          @bridge.put(
            @bridge.call(
              @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
              "querySelector",
              [@bridge.value("button[type=\"submit\"]")],
            ),
            "disabled",
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_can_review.val, [])),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.invoke(v_program.val, []), "state"),
                    @bridge.value("final"),
                  ),
                )
              },
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("board-track")]),
      "addEventListener",
      [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_render_board.val, [
            @bridge.invoke(v_program.val, []),
            @bridge.invoke(v_get_challenge.val, []),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("submission-team")]),
      "addEventListener",
      [@bridge.value("change"), v_reset_materials.val],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("add-material")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => @bridge.invoke(v_add_material.val, [])),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("add-track")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => @bridge.invoke(v_add_track.val, [])),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-add-editor]"),
      ]),
      "forEach",
      [
        @bridge.value((v_button : @bridge.V) => {
          @bridge.call(v_button, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.invoke(v_row_editor.val, [
                @bridge.invoke(v_by_id.val, [
                  @bridge.get(
                    v_editor_id.val,
                    @bridge.text(
                      @bridge.get(@bridge.get(v_button, "dataset"), "addEditor"),
                    ),
                  ),
                ]),
                @bridge.object([]),
                @bridge.get(
                  v_editorial_specs.val,
                  @bridge.text(
                    @bridge.get(@bridge.get(v_button, "dataset"), "addEditor"),
                  ),
                ),
              ])
            }),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("load-program")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.invoke(v_program.val, [])) {
            @bridge.invoke(v_load_builder.val, [
              @bridge.invoke(v_program.val, []),
              @bridge.invoke(v_get_challenge.val, []),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("new-program")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => @bridge.invoke(v_load_builder.val, [])),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("export-book-release")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_form.val, "reportValidity", []),
                    ),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_version : @bridge.V = @bridge.call(
                @bridge.get(
                  @bridge.invoke(v_by_id.val, [
                    @bridge.value("book-release-version"),
                  ]),
                  "value",
                ),
                "trim",
                [],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^[a-zA-Z0-9.-]{1,48}$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_version],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Enter a version using letters, numbers, dots, or hyphens.",
                      ),
                    ]),
                  ),
                )
              }
              let group_48534 : @bridge.V = @bridge.invoke(
                v_collect_program.val,
                [],
              )
              let v_brief : @bridge.V = @bridge.get(group_48534, "brief")
              let v_program : @bridge.V = @bridge.get(group_48534, "program")
              let v_release : @bridge.V = @bridge.object([
                ("schema", @bridge.value("moonbook.competition.v1")),
                (
                  "book_id",
                  @bridge.value(
                    "contest-event-" +
                    @bridge.text(@bridge.get(v_brief, "id")) +
                    "",
                  ),
                ),
                ("version", v_version),
                ("brief", v_brief),
                (
                  "program",
                  {
                    let object_48694 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_48694, v_program,
                    ])
                    |> ignore
                    @bridge.put(object_48694, "announcements", @bridge.list([]))
                    |> ignore
                    object_48694
                  },
                ),
              ])
              let v_blob : @bridge.V = @bridge.construct(
                @bridge.global("Blob"),
                [
                  @bridge.list([
                    @bridge.add(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_release,
                        @bridge.null_value,
                        @bridge.value(2),
                      ]),
                      @bridge.value("\n"),
                    ),
                  ]),
                  @bridge.object([("type", @bridge.value("application/json"))]),
                ],
              )
              let v_url : @bridge.V = @bridge.call(
                @bridge.global("URL"),
                "createObjectURL",
                [v_blob],
              )
              let v_download : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("a"),
              ])
              @bridge.put(v_download, "href", v_url) |> ignore
              @bridge.put(
                v_download,
                "download",
                @bridge.value("competition.json"),
              )
              |> ignore
              @bridge.call(v_download, "click", []) |> ignore
              @bridge.invoke(@bridge.global("setTimeout"), [
                @bridge.value(() => {
                  @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
                }),
                @bridge.value(1000),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.invoke(v_show_feedback, [
                @bridge.value("program"),
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
            }
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("preview-program")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_form.val, "reportValidity", []),
                    ),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_payload : @bridge.V = @bridge.invoke(
                v_collect_program.val,
                [],
              )
              let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
                @bridge.value("program-preview"),
              ])
              @bridge.call(v_target, "replaceChildren", []) |> ignore
              @bridge.invoke(v_append.val, [
                v_target,
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("eyebrow"),
                  @bridge.value("Public preview · unsaved"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("h3"),
                  @bridge.value(""),
                  @bridge.get(@bridge.get(v_payload, "brief"), "name"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.get(@bridge.get(v_payload, "brief"), "topic"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("preserve-text"),
                  @bridge.get(@bridge.get(v_payload, "brief"), "scope"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "Hosted by " +
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(v_payload, "program"),
                        "organizer",
                      ),
                    ) +
                    " · " +
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_payload, "program"), "tracks"),
                        "length",
                      ),
                    ) +
                    " tracks · up to " +
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(v_payload, "program"),
                        "max_team_size",
                      ),
                    ) +
                    " members per team",
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "Deadline " +
                    @bridge.text(
                      @bridge.invoke(v_pretty_time.val, [
                        @bridge.get(
                          @bridge.get(v_payload, "brief"),
                          "deadline_ms",
                        ),
                      ]),
                    ) +
                    "",
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("Possibility wiki"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("preserve-text"),
                  @bridge.get(
                    @bridge.get(v_payload, "brief"),
                    "possibility_wiki",
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("First person solution prompt"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value("preserve-text"),
                  @bridge.get(
                    @bridge.get(v_payload, "brief"),
                    "first_person_solution",
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("Benchmark materials"),
                ]),
                @bridge.invoke(v_material_list.val, [
                  @bridge.get(
                    @bridge.get(v_payload, "brief"),
                    "benchmark_materials",
                  ),
                ]),
              ])
              |> ignore
              @bridge.call(v_target, "append", [
                @bridge.invoke(v_node.val, [
                  @bridge.value("h4"),
                  @bridge.value(""),
                  @bridge.value("Calendar & rules"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(""),
                  @bridge.value(
                    "Registration " +
                    @bridge.text(
                      @bridge.invoke(v_pretty_time.val, [
                        @bridge.get(
                          @bridge.get(v_payload, "program"),
                          "registration_open_ms",
                        ),
                      ]),
                    ) +
                    " – " +
                    @bridge.text(
                      @bridge.invoke(v_pretty_time.val, [
                        @bridge.get(
                          @bridge.get(v_payload, "program"),
                          "registration_close_ms",
                        ),
                      ]),
                    ) +
                    ". Submissions open " +
                    @bridge.text(
                      @bridge.invoke(v_pretty_time.val, [
                        @bridge.get(
                          @bridge.get(v_payload, "program"),
                          "submission_open_ms",
                        ),
                      ]),
                    ) +
                    ". Review closes " +
                    @bridge.text(
                      @bridge.invoke(v_pretty_time.val, [
                        @bridge.get(
                          @bridge.get(v_payload, "program"),
                          "review_close_ms",
                        ),
                      ]),
                    ) +
                    ". Up to " +
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(v_payload, "program"),
                        "daily_submission_limit",
                      ),
                    ) +
                    " submissions per team daily; quota resets at 00:00 UTC. Calendar shown in your device time zone; organizer time zone " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_payload, "program"), "timezone"),
                    ) +
                    " is descriptive. Saved UTC timestamps determine competition windows.",
                  ),
                ]),
              ])
              |> ignore
              for
                item_50652 in @bridge.entries(
                  @bridge.get(@bridge.get(v_payload, "program"), "tracks"),
                ) {
                let v_track : @bridge.V = item_50652
                @bridge.call(v_target, "append", [
                  @bridge.invoke(v_node.val, [
                    @bridge.value("h4"),
                    @bridge.value(""),
                    @bridge.get(v_track, "name"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.value(""),
                    @bridge.get(v_track, "description"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.value(""),
                    @bridge.value(
                      "Required materials: " +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.call(
                            @bridge.get(v_track, "required_materials"),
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
                for
                  item_50877 in @bridge.entries(@bridge.get(v_track, "metrics")) {
                  let v_metric : @bridge.V = item_50877
                  @bridge.call(v_target, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(""),
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.get(v_metric, "label")) +
                        " · " +
                        @bridge.text(@bridge.get(v_metric, "unit")) +
                        " · " +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_metric, "direction"),
                                  @bridge.value("min"),
                                ),
                              ),
                            ) {
                            @bridge.value("lower")
                          } else {
                            @bridge.value("higher")
                          },
                        ) +
                        " is better · baseline " +
                        @bridge.text(@bridge.get(v_metric, "baseline")) +
                        " · weight " +
                        @bridge.text(@bridge.get(v_metric, "weight")) +
                        "",
                      ),
                    ]),
                  ])
                  |> ignore
                }
                for item_51105 in @bridge.entries(@bridge.get(v_track, "gates")) {
                  let v_gate : @bridge.V = item_51105
                  @bridge.call(v_target, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(""),
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.get(v_gate, "label")) +
                        ": " +
                        @bridge.text(@bridge.get(v_gate, "metric_id")) +
                        " " +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_gate, "comparison"),
                                  @bridge.value("gte"),
                                ),
                              ),
                            ) {
                            @bridge.value("≥")
                          } else {
                            @bridge.value("≤")
                          },
                        ) +
                        " " +
                        @bridge.text(@bridge.get(v_gate, "threshold")) +
                        "",
                      ),
                    ]),
                  ])
                  |> ignore
                }
              }
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_payload, "program"), "prizes"),
                    "length",
                  ),
                ) {
                @bridge.call(
                  v_target,
                  "append",
                  @bridge.spread([
                    @bridge.list([
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h4"),
                        @bridge.value(""),
                        @bridge.value("Prizes"),
                      ]),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(@bridge.get(v_payload, "program"), "prizes"),
                        "map",
                        [
                          @bridge.value((v_item : @bridge.V) => {
                            @bridge.invoke(v_node.val, [
                              @bridge.value("p"),
                              @bridge.value(""),
                              @bridge.value(
                                "" +
                                @bridge.text(@bridge.get(v_item, "track_id")) +
                                " · " +
                                @bridge.text(@bridge.get(v_item, "place")) +
                                ": " +
                                @bridge.text(@bridge.get(v_item, "description")) +
                                "",
                              ),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_payload, "program"), "partners"),
                    "length",
                  ),
                ) {
                @bridge.call(
                  v_target,
                  "append",
                  @bridge.spread([
                    @bridge.list([
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h4"),
                        @bridge.value(""),
                        @bridge.value("Partners"),
                      ]),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(
                          @bridge.get(v_payload, "program"),
                          "partners",
                        ),
                        "map",
                        [
                          @bridge.value((v_item : @bridge.V) => {
                            @bridge.invoke(v_external_link.val, [
                              @bridge.get(v_item, "name"),
                              @bridge.get(v_item, "url"),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_payload, "program"), "faq"),
                    "length",
                  ),
                ) {
                @bridge.call(
                  v_target,
                  "append",
                  @bridge.spread([
                    @bridge.list([
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h4"),
                        @bridge.value(""),
                        @bridge.value("FAQ"),
                      ]),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(@bridge.get(v_payload, "program"), "faq"),
                        "flatMap",
                        [
                          @bridge.value((v_item : @bridge.V) => {
                            @bridge.list([
                              @bridge.invoke(v_node.val, [
                                @bridge.value("strong"),
                                @bridge.value(""),
                                @bridge.get(v_item, "question"),
                              ]),
                              @bridge.invoke(v_node.val, [
                                @bridge.value("p"),
                                @bridge.value("preserve-text"),
                                @bridge.get(v_item, "answer"),
                              ]),
                            ])
                          }),
                        ],
                      ),
                    ]),
                  ]),
                )
                |> ignore
              }
              @bridge.put(v_target, "hidden", @bridge.value(false)) |> ignore
              @bridge.call(v_target, "scrollIntoView", [
                @bridge.object([("block", @bridge.value("nearest"))]),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.invoke(v_show_feedback, [
                @bridge.value("program"),
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
            }
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(v_form.val, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          match
            @bridge.attempt_async(() => {
              let v_payload : @bridge.V = @bridge.checked_invoke(
                v_collect_program.val,
                [],
              )
              if @bridge.truth(
                  @bridge.resolve(
                    @bridge.checked_invoke(v_submit.val, [
                      @bridge.value("save-program"),
                      v_payload,
                      @bridge.value("program"),
                      @bridge.value(
                        "Draft / amendment saved. Preview the competition before publishing.",
                      ),
                    ]),
                  ),
                ) {
                @bridge.checked_invoke(v_select_challenge, [
                  @bridge.get(@bridge.get(v_payload, "brief"), "id"),
                ])
                |> ignore
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_show_feedback, [
                @bridge.value("program"),
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("announcement-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.checked_invoke(v_program.val, [])),
                ),
              ) {
              return @bridge.checked_invoke(v_show_feedback, [
                @bridge.value("announcement"),
                @bridge.value("Select a saved competition first."),
                @bridge.value(true),
              ])
            }
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("announce"),
                    @bridge.object([
                      (
                        "challenge_id",
                        @bridge.checked_invoke(v_get_challenge_id.val, []),
                      ),
                      (
                        "id",
                        @bridge.checked_invoke(v_uid.val, [
                          @bridge.value("story"),
                        ]),
                      ),
                      (
                        "title",
                        @bridge.checked_call(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_form, "elements"),
                              "title",
                            ),
                            "value",
                          ),
                          "trim",
                          [],
                        ),
                      ),
                      (
                        "body",
                        @bridge.checked_call(
                          @bridge.get(
                            @bridge.get(@bridge.get(v_form, "elements"), "body"),
                            "value",
                          ),
                          "trim",
                          [],
                        ),
                      ),
                    ]),
                    @bridge.value("announcement"),
                    @bridge.value("Update published to Stories & updates."),
                  ]),
                ),
              ) {
              @bridge.checked_call(v_form, "reset", []) |> ignore
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_load_builder.val, []) |> ignore
    return @bridge.object([
      ("render", v_render.val),
      ("submissionPackage", v_submission_package.val),
      ("resetMaterials", v_reset_materials.val),
    ])
  })
  @bridge.object([
    ("safeExternalURL", v_safe_external_u_r_l.val),
    ("filterFAQ", v_filter_f_a_q.val),
    ("validateTracks", v_validate_tracks.val),
    ("validateCompetitionCalendar", v_validate_competition_calendar.val),
    ("parseCompetitionRubric", v_parse_competition_rubric.val),
    ("createEditorControl", v_create_editor_control.val),
    ("submissionStatus", v_submission_status.val),
    ("createCompetitionUI", v_create_competition_u_i.val),
  ])
}
