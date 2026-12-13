///|
/// src/ui/rabbita-town/hackathon.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__a_p_i__u_r_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_o_l_l__i_n_t_e_r_v_a_l__m_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_derive_leaderboard : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_rubric : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lines : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rubric_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_material_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_labeled_block : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pretty_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api_get : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api_post : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init : Ref[@bridge.V] = Ref(@bridge.missing)
  v_derive_leaderboard.val = @bridge.value((
    v_state : @bridge.V,
    v_challenge_id : @bridge.V,
  ) => {
    let v_challenge : @bridge.V = @bridge.call(
      @bridge.get(v_state, "challenges"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "id"), v_challenge_id),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_challenge))) {
      return @bridge.list([])
    }
    let v_entries : @bridge.V = @bridge.list([])
    for
      item_321 in @bridge.entries(
        @bridge.call(@bridge.get(v_state, "teams"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "challenge_id"), v_challenge_id),
            )
          }),
        ]),
      ) {
      let v_team : @bridge.V = item_321
      let mut v_best : @bridge.V = @bridge.null_value
      for
        item_429 in @bridge.entries(
          @bridge.call(@bridge.get(v_state, "submissions"), "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "challenge_id"),
                    v_challenge_id,
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "team_id"),
                      @bridge.get(v_team, "id"),
                    ),
                  )
                },
              )
            }),
          ]),
        ) {
        let v_submission : @bridge.V = item_429
        let mut v_latest : @bridge.V = @bridge.null_value
        for
          item_589 in @bridge.entries(
            @bridge.call(
              @bridge.alternative(@bridge.get(v_state, "evaluations"), () => {
                @bridge.list([])
              }),
              "filter",
              [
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
                          @bridge.get(v_item, "benchmark_version"),
                          @bridge.get(v_challenge, "benchmark_version"),
                        ),
                      )
                    },
                  )
                }),
              ],
            ),
          ) {
          let v_evaluation : @bridge.V = item_589
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_latest)), () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_evaluation, "evaluated_ms"),
                    ]),
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_latest, "evaluated_ms"),
                    ]),
                    ">=",
                  ),
                )
              }),
            ) {
            ({
              v_latest = v_evaluation
              v_latest
            })
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.and_then(v_latest, () => {
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_best)), () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_latest, "total"),
                      @bridge.get(v_best, "total"),
                      ">",
                    ),
                  )
                }),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_latest, "total"),
                        @bridge.get(v_best, "total"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.invoke(@bridge.global("Number"), [
                            @bridge.get(v_latest, "evaluated_ms"),
                          ]),
                          @bridge.invoke(@bridge.global("Number"), [
                            @bridge.get(v_best, "evaluated_ms"),
                          ]),
                          "<",
                        ),
                      )
                    },
                  )
                },
              )
            }),
          ) {
          ({
            v_best = @bridge.object([
              ("team_id", @bridge.get(v_team, "id")),
              ("team_name", @bridge.get(v_team, "name")),
              ("submission_id", @bridge.get(v_submission, "id")),
              ("total", @bridge.get(v_latest, "total")),
              ("evaluated_ms", @bridge.get(v_latest, "evaluated_ms")),
            ])
            v_best
          })
          |> ignore
        }
      }
      if @bridge.truth(v_best) {
        @bridge.call(v_entries, "push", [v_best]) |> ignore
      }
    }
    @bridge.call(v_entries, "sort", [
      @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.number(@bridge.get(v_right, "total")) -
              @bridge.number(@bridge.get(v_left, "total")),
            ),
            () => {
              @bridge.value(
                @bridge.number(@bridge.get(v_left, "evaluated_ms")) -
                @bridge.number(@bridge.get(v_right, "evaluated_ms")),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_left, "team_id"), "localeCompare", [
              @bridge.get(v_right, "team_id"),
            ])
          },
        )
      }),
    ])
    |> ignore
    return @bridge.call(v_entries, "map", [
      @bridge.value((v_entry : @bridge.V, v_index : @bridge.V) => {
        let object_1489 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_1489, v_entry])
        |> ignore
        @bridge.put(object_1489, "rank", @bridge.add(v_index, @bridge.value(1)))
        |> ignore
        object_1489
      }),
    ])
  })
  v_parse_rubric.val = @bridge.value((v_text : @bridge.V) => {
    let v_criteria : @bridge.V = @bridge.call(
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
          let group_1668 : @bridge.V = @bridge.call(
            @bridge.call(v_line, "split", [@bridge.value("|")]),
            "map",
            [
              @bridge.value((v_part : @bridge.V) => {
                @bridge.call(v_part, "trim", [])
              }),
            ],
          )
          let v_id : @bridge.V = @bridge.get(group_1668, "0")
          let v_label : @bridge.V = @bridge.get(group_1668, "1")
          let v_points : @bridge.V = @bridge.get(group_1668, "2")
          let v_extra : @bridge.V = @bridge.call(group_1668, "slice", [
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
                  "Use “id | Label | Max points” for every rubric line.",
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
          @bridge.value(!@bridge.truth(@bridge.get(v_criteria, "length"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(v_criteria, "map", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.get(v_item, "id")
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.get(v_criteria, "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Add at least one criterion with a unique ID."),
        ]),
      )
    }
    return v_criteria
  })
  v_lines.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(
      @bridge.call(
        @bridge.call(v_value, "split", [@bridge.value("\n")]),
        "map",
        [
          @bridge.value((v_item : @bridge.V) => @bridge.call(v_item, "trim", [])),
        ],
      ),
      "filter",
      [@bridge.global("Boolean")],
    )
  })
  v_rubric_text.val = @bridge.value((v_rubric : @bridge.V) => {
    return @bridge.call(
      @bridge.call(v_rubric, "map", [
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
      ]),
      "join",
      [@bridge.value("\n")],
    )
  })
  v_node.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_element : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_element, "className", v_class_name) |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.equal(v_text, @bridge.missing))) {
      @bridge.put(v_element, "textContent", v_text) |> ignore
    }
    return v_element
  })
  v_append.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_parent : @bridge.V = @bridge.get(all_args, "0")
      let v_children : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      @bridge.call(
        v_parent,
        "append",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_children]),
        ]),
      )
      |> ignore
      return v_parent
    }),
  )
  v_material_list.val = @bridge.value((v_items : @bridge.V) => {
    let v_list : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("ul"),
      @bridge.value("material-list"),
    ])
    for item_2783 in @bridge.entries(v_items) {
      let v_item : @bridge.V = item_2783
      let v_row : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("li")])
      let mut v_url : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_url = @bridge.construct(@bridge.global("URL"), [v_item])
            v_url
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      if @bridge.truth(
          @bridge.and_then(v_url, () => {
            @bridge.call(
              @bridge.list([@bridge.value("http:"), @bridge.value("https:")]),
              "includes",
              [@bridge.get(v_url, "protocol")],
            )
          }),
        ) {
        let v_link : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("a"),
          @bridge.value(""),
          v_item,
        ])
        @bridge.put(v_link, "href", @bridge.get(v_url, "href")) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer"))
        |> ignore
        @bridge.call(v_row, "append", [v_link]) |> ignore
      } else {
        @bridge.put(v_row, "textContent", v_item) |> ignore
      }
      @bridge.call(v_list, "append", [v_row]) |> ignore
    }
    return v_list
  })
  v_labeled_block.val = @bridge.value((v_label : @bridge.V, v_value : @bridge.V) => {
    return @bridge.invoke(v_append.val, [
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("brief-block"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("h4"),
        @bridge.value(""),
        v_label,
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(""),
        v_value,
      ]),
    ])
  })
  v_pretty_time.val = @bridge.value((v_milliseconds : @bridge.V) => {
    let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
      @bridge.invoke(@bridge.global("Number"), [v_milliseconds]),
    ])
    return if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isNaN", [
          @bridge.call(v_date, "valueOf", []),
        ]),
      ) {
      @bridge.value("Date unavailable")
    } else {
      @bridge.call(
        @bridge.construct(
          @bridge.get(@bridge.global("Intl"), "DateTimeFormat"),
          [
            @bridge.missing,
            @bridge.object([
              ("dateStyle", @bridge.value("medium")),
              ("timeStyle", @bridge.value("short")),
            ]),
          ],
        ),
        "format",
        [v_date],
      )
    }
  })
  v_api_get.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v__a_p_i__u_r_l.val,
          @bridge.object([
            ("cache", @bridge.value("no-store")),
            ("credentials", @bridge.value("same-origin")),
          ]),
        ]),
      )
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.alternative(@bridge.get(v_data, "error"), () => {
              @bridge.value(
                "Request failed (" +
                @bridge.text(@bridge.get(v_response, "status")) +
                ")",
              )
            }),
          ]),
        )
      }
      return v_data
    })
  })
  v_api_post.val = @bridge.value((v_action : @bridge.V, v_payload : @bridge.V) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v__a_p_i__u_r_l.val,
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
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("action", v_action), ("payload", v_payload)]),
              ]),
            ),
          ]),
        ]),
      )
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.alternative(@bridge.get(v_data, "error"), () => {
              @bridge.value(
                "Request failed (" +
                @bridge.text(@bridge.get(v_response, "status")) +
                ")",
              )
            }),
          ]),
        )
      }
      return v_data
    })
  })
  v_init.val = @bridge.value(() => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_challenge_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rendered_rubric_key : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_benchmark_form_key : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_loading : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mutation_busy : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_by_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_competition_u_i : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_selected_challenge : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_feedback : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_set_options : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_challenge : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_leaderboard : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_teams : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_reviews : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_benchmark_form : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_submit : Ref[@bridge.V] = Ref(@bridge.missing)
    v_selected_challenge.val = @bridge.value(() => {
      return @bridge.method_if(@bridge.get(v_state.val, "challenges"), "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "id"), v_challenge_id.val),
          )
        }),
      ])
    })
    v_show_feedback.val = @bridge.value((
      v_id : @bridge.V,
      v_message : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_error : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      let v_element : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("" + @bridge.text(v_id) + "-feedback"),
      ])
      @bridge.put(v_element, "textContent", v_message) |> ignore
      @bridge.call(@bridge.get(v_element, "classList"), "toggle", [
        @bridge.value("is-error"),
        v_error,
      ])
      |> ignore
      @bridge.missing
    })
    v_set_options.val = @bridge.value((
      v_select : @bridge.V,
      v_options : @bridge.V,
      v_placeholder : @bridge.V,
    ) => {
      let v_previous : @bridge.V = @bridge.get(v_select, "value")
      @bridge.call(v_select, "replaceChildren", [
        @bridge.construct(@bridge.global("Option"), [
          v_placeholder,
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for item_5259 in @bridge.entries(v_options) {
        let group_5270 : @bridge.V = item_5259
        let v_value : @bridge.V = @bridge.get(group_5270, "0")
        let v_label : @bridge.V = @bridge.get(group_5270, "1")
        @bridge.call(v_select, "add", [
          @bridge.construct(@bridge.global("Option"), [v_label, v_value]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.call(v_options, "some", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_5356 : @bridge.V = arg_0
              let v_value : @bridge.V = @bridge.get(group_5356, "0")
              @bridge.value(@bridge.equal(v_value, v_previous))
            }),
          ]),
        ) {
        @bridge.put(v_select, "value", v_previous) |> ignore
      }
      @bridge.missing
    })
    v_render_challenge.val = @bridge.value((v_challenge : @bridge.V) => {
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("challenge-detail"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_challenge))) {
        @bridge.put(v_target, "className", @bridge.value("card empty-state"))
        |> ignore
        @bridge.put(
          v_target,
          "textContent",
          @bridge.value(
            "The Mayor has not published a challenge yet. Visit the Mayor desk to open one.",
          ),
        )
        |> ignore
        return @bridge.missing
      }
      @bridge.put(v_target, "className", @bridge.value("card brief-card"))
      |> ignore
      let v_header : @bridge.V = @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("brief-header"),
        ]),
        @bridge.invoke(v_append.val, [
          @bridge.invoke(v_node.val, [@bridge.value("div")]),
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("eyebrow"),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_challenge, "published"),
                        @bridge.value(false),
                      ),
                    ),
                  ) {
                  @bridge.value("Draft")
                } else {
                  @bridge.value("Published")
                },
              ) +
              " · Benchmark v" +
              @bridge.text(@bridge.get(v_challenge, "benchmark_version")) +
              "",
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.get(v_challenge, "name"),
          ]),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value("deadline"),
          @bridge.value(
            "Deadline · " +
            @bridge.text(
              @bridge.invoke(v_pretty_time.val, [
                @bridge.get(v_challenge, "deadline_ms"),
              ]),
            ) +
            "",
          ),
        ]),
      ])
      let v_grid : @bridge.V = @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("brief-grid"),
        ]),
        @bridge.invoke(v_labeled_block.val, [
          @bridge.value("Mayor’s topic"),
          @bridge.get(v_challenge, "topic"),
        ]),
        @bridge.invoke(v_labeled_block.val, [
          @bridge.value("Scope"),
          @bridge.get(v_challenge, "scope"),
        ]),
        @bridge.invoke(v_labeled_block.val, [
          @bridge.value("Possibility wiki"),
          @bridge.get(v_challenge, "possibility_wiki"),
        ]),
        @bridge.invoke(v_labeled_block.val, [
          @bridge.value("First person solution"),
          @bridge.get(v_challenge, "first_person_solution"),
        ]),
      ])
      let v_materials : @bridge.V = @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("brief-materials"),
        ]),
        @bridge.invoke(v_append.val, [
          @bridge.invoke(v_node.val, [@bridge.value("div")]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Benchmark materials"),
          ]),
          @bridge.invoke(v_material_list.val, [
            @bridge.alternative(
              @bridge.get(v_challenge, "benchmark_materials"),
              () => @bridge.list([]),
            ),
          ]),
        ]),
      ])
      if @bridge.truth(@bridge.get(v_challenge, "evaluation_materials")) {
        @bridge.call(v_materials, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [@bridge.value("div")]),
            @bridge.invoke(v_node.val, [
              @bridge.value("h4"),
              @bridge.value(""),
              @bridge.value("Evaluation materials"),
            ]),
            @bridge.invoke(v_material_list.val, [
              @bridge.get(v_challenge, "evaluation_materials"),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_target, "replaceChildren", [v_header, v_grid, v_materials])
      |> ignore
      @bridge.missing
    })
    v_render_leaderboard.val = @bridge.value((v_challenge : @bridge.V) => {
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("leaderboard-content"),
      ])
      @bridge.put(
        @bridge.invoke(v_by_id.val, [@bridge.value("leaderboard-version")]),
        "textContent",
        if @bridge.truth(v_challenge) {
          @bridge.value(
            "Benchmark v" +
            @bridge.text(@bridge.get(v_challenge, "benchmark_version")) +
            " · revision " +
            @bridge.text(@bridge.get(v_state.val, "revision")) +
            "",
          )
        } else {
          @bridge.value("")
        },
      )
      |> ignore
      let v_entries : @bridge.V = if @bridge.truth(v_challenge) {
        @bridge.alternative(
          @bridge.get(
            @bridge.get(v_state.val, "leaderboards"),
            @bridge.text(@bridge.get(v_challenge, "id")),
          ),
          () => {
            @bridge.invoke(v_derive_leaderboard.val, [
              v_state.val,
              @bridge.get(v_challenge, "id"),
            ])
          },
        )
      } else {
        @bridge.list([])
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_entries, "length"))),
        ) {
        @bridge.put(v_target, "className", @bridge.value("card empty-state"))
        |> ignore
        @bridge.put(
          v_target,
          "textContent",
          if @bridge.truth(v_challenge) {
            @bridge.value(
              "No current benchmark scores yet. Reviews will appear here as soon as they are recorded.",
            )
          } else {
            @bridge.value(
              "The Champion Wall opens with the first published challenge.",
            )
          },
        )
        |> ignore
        return @bridge.missing
      }
      @bridge.put(v_target, "className", @bridge.value("card leaderboard-card"))
      |> ignore
      let v_table : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("table"),
      ])
      let v_caption : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("caption"),
        @bridge.value("visually-hidden"),
        @bridge.value(
          "Leaderboard for " +
          @bridge.text(@bridge.get(v_challenge, "name")) +
          "",
        ),
      ])
      let v_head : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("thead"),
      ])
      let v_head_row : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("tr"),
      ])
      for
        item_7674 in @bridge.entries(
          @bridge.list([
            @bridge.value("Rank"),
            @bridge.value("Team"),
            @bridge.value("Score"),
            @bridge.value("Reviewed"),
          ]),
        ) {
        let v_title : @bridge.V = item_7674
        @bridge.call(v_head_row, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("th"),
            @bridge.value(""),
            v_title,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_head, "append", [v_head_row]) |> ignore
      let v_body : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("tbody"),
      ])
      for item_7831 in @bridge.entries(v_entries) {
        let v_entry : @bridge.V = item_7831
        let v_row : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tr")])
        @bridge.invoke(v_append.val, [
          v_row,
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
            @bridge.invoke(@bridge.global("String"), [
              @bridge.get(v_entry, "total"),
            ]),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.value(""),
            @bridge.invoke(v_pretty_time.val, [
              @bridge.get(v_entry, "evaluated_ms"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_body, "append", [v_row]) |> ignore
      }
      @bridge.call(v_table, "append", [v_caption, v_head, v_body]) |> ignore
      @bridge.call(v_target, "replaceChildren", [v_table]) |> ignore
      @bridge.missing
    })
    v_render_teams.val = @bridge.value((v_challenge : @bridge.V) => {
      let v_teams : Ref[@bridge.V] = Ref(@bridge.missing)
      v_teams.val = if @bridge.truth(v_challenge) {
        @bridge.call(@bridge.get(v_state.val, "teams"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.get(v_challenge, "id"),
              ),
            )
          }),
        ])
      } else {
        @bridge.list([])
      }
      let v_team_select : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("submission-team"),
      ])
      @bridge.invoke(v_set_options.val, [
        v_team_select,
        @bridge.call(
          @bridge.call(v_teams.val, "filter", [
            @bridge.value((v_team : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_team, "is_member"),
                  @bridge.value(false),
                ),
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_team : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_team, "id"),
                @bridge.get(v_team, "name"),
              ])
            }),
          ],
        ),
        @bridge.value("Choose one of your registered teams"),
      ])
      |> ignore
      @bridge.invoke(v_set_options.val, [
        @bridge.invoke(v_by_id.val, [@bridge.value("join-team")]),
        @bridge.call(
          @bridge.call(v_teams.val, "filter", [
            @bridge.value((v_team : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_team, "is_member"),
                  @bridge.value(true),
                ),
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_team : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_team, "id"),
                @bridge.get(v_team, "name"),
              ])
            }),
          ],
        ),
        @bridge.value("Choose a team to join"),
      ])
      |> ignore
      let v_target : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("team-list"),
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_teams.val, "length"))),
        ) {
        @bridge.call(v_target, "replaceChildren", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("muted-note"),
            @bridge.value("No teams have gathered for this challenge yet."),
          ]),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.call(
        v_target,
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_teams.val, "map", [
              @bridge.value((v_team : @bridge.V) => {
                let v_submissions : Ref[@bridge.V] = Ref(@bridge.missing)
                v_submissions.val = @bridge.call(
                  @bridge.get(v_state.val, "submissions"),
                  "filter",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "team_id"),
                            @bridge.get(v_team, "id"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "challenge_id"),
                              @bridge.get(v_challenge, "id"),
                            ),
                          )
                        },
                      )
                    }),
                  ],
                )
                return @bridge.invoke(v_append.val, [
                  @bridge.invoke(v_node.val, [
                    @bridge.value("article"),
                    @bridge.value("team-chip"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("strong"),
                    @bridge.value(""),
                    @bridge.get(v_team, "name"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("span"),
                    @bridge.value(""),
                    if @bridge.truth(@bridge.get(v_team, "members")) {
                      @bridge.value(
                        "" +
                        @bridge.text(
                          @bridge.call(@bridge.get(v_team, "members"), "join", [
                            @bridge.value(" · "),
                          ]),
                        ) +
                        " · " +
                        @bridge.text(@bridge.get(v_submissions.val, "length")) +
                        " submission" +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_submissions.val, "length"),
                                  @bridge.value(1),
                                ),
                              ),
                            ) {
                            @bridge.value("")
                          } else {
                            @bridge.value("s")
                          },
                        ) +
                        "",
                      )
                    } else if @bridge.truth(@bridge.get(v_team, "is_member")) {
                      @bridge.value("Your team")
                    } else {
                      @bridge.value("Competing team")
                    },
                  ]),
                ])
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_render_reviews.val = @bridge.value((v_challenge : @bridge.V) => {
      let v_submissions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_program : @bridge.V = @bridge.method_if(
        @bridge.get(v_state.val, "programs"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "challenge_id"),
                @bridge.get(v_challenge, "id"),
              ),
            )
          }),
        ],
      )
      v_submissions.val = if @bridge.truth(v_challenge) {
        @bridge.call(@bridge.get(v_state.val, "submissions"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_item, "challenge_id"),
                    @bridge.get(v_challenge, "id"),
                  ),
                ),
              ) {
              return @bridge.value(false)
            }
            if @bridge.truth(@bridge.value(!@bridge.truth(v_program))) {
              return @bridge.value(true)
            }
            let v_package_record : @bridge.V = @bridge.method_if(
              @bridge.get(v_state.val, "submission_packages"),
              "find",
              [
                @bridge.value((v_record : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "submission_id"),
                      @bridge.get(v_item, "id"),
                    ),
                  )
                }),
              ],
            )
            return @bridge.call(@bridge.get(v_program, "tracks"), "some", [
              @bridge.value((v_track : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_track, "id"),
                      @bridge.get(v_package_record, "track_id"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_track, "scoring_mode"),
                        @bridge.value("rubric"),
                      ),
                    )
                  },
                )
              }),
            ])
          }),
        ])
      } else {
        @bridge.list([])
      }
      @bridge.invoke(v_set_options.val, [
        @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-submission")]),
        @bridge.call(v_submissions.val, "map", [
          @bridge.value((v_submission : @bridge.V) => {
            let v_team : @bridge.V = @bridge.call(
              @bridge.get(v_state.val, "teams"),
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
            return @bridge.list([
              @bridge.get(v_submission, "id"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_team, "name"), () => {
                    @bridge.get(v_submission, "team_id")
                  }),
                ) +
                " · version " +
                @bridge.text(@bridge.get(v_submission, "version")) +
                "",
              ),
            ])
          }),
        ]),
        @bridge.value("Choose a submission"),
      ])
      |> ignore
      let v_materials : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("review-materials"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_challenge))) {
        @bridge.put(v_materials, "className", @bridge.value("empty-state"))
        |> ignore
        @bridge.put(
          v_materials,
          "textContent",
          @bridge.value(
            "Select a challenge to see its materials and scoring guide.",
          ),
        )
        |> ignore
      } else {
        @bridge.put(v_materials, "className", @bridge.value("")) |> ignore
        let v_guide : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("dl"),
          @bridge.value("rubric-guide"),
        ])
        for item_10488 in @bridge.entries(@bridge.get(v_challenge, "rubric")) {
          let v_criterion : @bridge.V = item_10488
          @bridge.call(v_guide, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("dt"),
              @bridge.value(""),
              @bridge.get(v_criterion, "label"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("dd"),
              @bridge.value(""),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_criterion, "max_points")) +
                " points",
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_materials, "replaceChildren", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("eyebrow"),
            @bridge.value(
              "Benchmark v" +
              @bridge.text(@bridge.get(v_challenge, "benchmark_version")) +
              "",
            ),
          ]),
          @bridge.invoke(v_material_list.val, [
            @bridge.alternative(
              @bridge.get(v_challenge, "evaluation_materials"),
              () => @bridge.list([]),
            ),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Scoring guide"),
          ]),
          v_guide,
        ])
        |> ignore
      }
      let v_rubric_key : @bridge.V = if @bridge.truth(v_challenge) {
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_challenge, "id")) +
          ":" +
          @bridge.text(@bridge.get(v_challenge, "benchmark_version")) +
          "",
        )
      } else {
        @bridge.value("")
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_rubric_key, v_rendered_rubric_key.val)),
        ) {
        return @bridge.missing
      }
      ({
        v_rendered_rubric_key.val = v_rubric_key
        v_rendered_rubric_key.val
      })
      |> ignore
      let v_fields : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("score-fields"),
      ])
      @bridge.call(v_fields, "replaceChildren", []) |> ignore
      for
        item_11092 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_challenge, "rubric"), () => {
            @bridge.list([])
          }),
        ) {
        let v_criterion : @bridge.V = item_11092
        let v_group : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("fieldset"),
          @bridge.value("score-group"),
        ])
        let v_legend : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("legend"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_criterion, "label")) +
            " · " +
            @bridge.text(@bridge.get(v_criterion, "max_points")) +
            " points",
          ),
        ])
        let v_points_label : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Points"),
        ])
        let v_points : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("input"),
        ])
        @bridge.put(v_points, "type", @bridge.value("number")) |> ignore
        @bridge.put(v_points, "min", @bridge.value("0")) |> ignore
        @bridge.put(
          v_points,
          "max",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_criterion, "max_points"),
          ]),
        )
        |> ignore
        @bridge.put(v_points, "step", @bridge.value("1")) |> ignore
        @bridge.put(v_points, "required", @bridge.value(true)) |> ignore
        @bridge.put(
          v_points,
          "name",
          @bridge.value(
            "points-" + @bridge.text(@bridge.get(v_criterion, "id")) + "",
          ),
        )
        |> ignore
        let v_evidence_label : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Evidence"),
        ])
        let v_evidence : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("textarea"),
        ])
        @bridge.put(
          v_evidence,
          "name",
          @bridge.value(
            "evidence-" + @bridge.text(@bridge.get(v_criterion, "id")) + "",
          ),
        )
        |> ignore
        @bridge.put(v_evidence, "rows", @bridge.value(2)) |> ignore
        @bridge.put(v_evidence, "required", @bridge.value(true)) |> ignore
        @bridge.put(
          v_evidence,
          "placeholder",
          @bridge.value("What in the artifact supports this score?"),
        )
        |> ignore
        @bridge.invoke(v_append.val, [
          v_group,
          v_legend,
          @bridge.invoke(v_append.val, [v_points_label, v_points]),
          @bridge.invoke(v_append.val, [v_evidence_label, v_evidence]),
        ])
        |> ignore
        @bridge.call(v_fields, "append", [v_group]) |> ignore
      }
      @bridge.missing
    })
    v_render_benchmark_form.val = @bridge.value((v_challenge : @bridge.V) => {
      let v_key : @bridge.V = if @bridge.truth(v_challenge) {
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_challenge, "id")) +
          ":" +
          @bridge.text(@bridge.get(v_challenge, "benchmark_version")) +
          "",
        )
      } else {
        @bridge.value("")
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_key, v_benchmark_form_key.val)),
        ) {
        return @bridge.missing
      }
      ({
        v_benchmark_form_key.val = v_key
        v_benchmark_form_key.val
      })
      |> ignore
      let v_form : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("benchmark-form"),
      ])
      @bridge.put(
        @bridge.get(@bridge.get(v_form, "elements"), "benchmark_materials"),
        "value",
        @bridge.alternative(
          @bridge.method_if(
            @bridge.get(v_challenge, "benchmark_materials"),
            "join",
            [@bridge.value("\n")],
          ),
          () => @bridge.value(""),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_form, "elements"), "evaluation_materials"),
        "value",
        @bridge.alternative(
          @bridge.method_if(
            @bridge.get(v_challenge, "evaluation_materials"),
            "join",
            [@bridge.value("\n")],
          ),
          () => @bridge.value(""),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_form, "elements"), "rubric"),
        "value",
        if @bridge.truth(v_challenge) {
          @bridge.invoke(v_rubric_text.val, [@bridge.get(v_challenge, "rubric")])
        } else {
          @bridge.value("")
        },
      )
      |> ignore
      @bridge.missing
    })
    v_render.val = @bridge.value(() => {
      let v_viewer : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_challenges : Ref[@bridge.V] = Ref(@bridge.missing)
      v_viewer.val = @bridge.alternative(@bridge.get(v_state.val, "viewer"), () => {
        @bridge.object([
          ("can_publish", @bridge.value(true)),
          ("can_register_team", @bridge.value(true)),
          ("can_join_team", @bridge.value(true)),
          ("can_submit", @bridge.value(true)),
          ("can_evaluate", @bridge.value(true)),
        ])
      })
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("team-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.value(
          !@bridge.truth(@bridge.get(v_viewer.val, "can_register_team")),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("join-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.value(
          !@bridge.truth(@bridge.get(v_viewer.val, "can_join_team")),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("submission-form")]),
          "parentElement",
        ),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_viewer.val, "can_submit"))),
      )
      |> ignore
      let v_member_field : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("team-form")]),
          "elements",
        ),
        "members",
      )
      @bridge.put(
        @bridge.call(v_member_field, "closest", [@bridge.value("label")]),
        "hidden",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        ) {
        @bridge.put(
          v_member_field,
          "value",
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        )
        |> ignore
      }
      let v_join_member_field : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.invoke(v_by_id.val, [@bridge.value("join-form")]),
          "elements",
        ),
        "member_id",
      )
      @bridge.put(
        @bridge.call(v_join_member_field, "closest", [@bridge.value("label")]),
        "hidden",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        ) {
        @bridge.put(
          v_join_member_field,
          "value",
          @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
        )
        |> ignore
      }
      v_challenges.val = @bridge.call(
        @bridge.get(v_state.val, "challenges"),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "published"),
                  @bridge.value(false),
                ),
              ),
              () => @bridge.get(v_viewer.val, "can_publish"),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_challenges.val, "some", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "id"), v_challenge_id.val),
                  )
                }),
              ]),
            ),
          ),
        ) {
        ({
          v_challenge_id.val = @bridge.alternative(
            @bridge.get(
              @bridge.get(v_challenges.val, @bridge.text(@bridge.value(0))),
              "id",
            ),
            () => @bridge.value(""),
          )
          v_challenge_id.val
        })
        |> ignore
      }
      let v_picker : @bridge.V = @bridge.invoke(v_by_id.val, [
        @bridge.value("challenge-select"),
      ])
      @bridge.invoke(v_set_options.val, [
        v_picker,
        @bridge.call(v_challenges.val, "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_item, "id"),
              @bridge.get(v_item, "name"),
            ])
          }),
        ]),
        @bridge.value("No published challenges"),
      ])
      |> ignore
      @bridge.put(v_picker, "value", v_challenge_id.val) |> ignore
      @bridge.put(
        v_picker,
        "disabled",
        @bridge.value(!@bridge.truth(@bridge.get(v_challenges.val, "length"))),
      )
      |> ignore
      let v_challenge : @bridge.V = @bridge.invoke(v_selected_challenge.val, [])
      @bridge.invoke(v_render_challenge.val, [v_challenge]) |> ignore
      @bridge.invoke(v_render_leaderboard.val, [v_challenge]) |> ignore
      @bridge.invoke(v_render_teams.val, [v_challenge]) |> ignore
      @bridge.invoke(v_render_reviews.val, [v_challenge]) |> ignore
      @bridge.invoke(v_render_benchmark_form.val, [v_challenge]) |> ignore
      @bridge.call(v_competition_u_i.val, "render", []) |> ignore
      @bridge.missing
    })
    v_refresh.val = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(v_loading.val, () => v_mutation_busy.val),
          ) {
          return @bridge.missing
        }
        ({
          v_loading.val = @bridge.value(true)
          v_loading.val
        })
        |> ignore
        {
          defer ({
              v_loading.val = @bridge.value(false)
              v_loading.val
            })
            |> ignore
          match
            @bridge.attempt_async(() => {
              let v_next : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_api_get.val, []),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_state.val)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_state.val, "revision"),
                            @bridge.get(v_next, "revision"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [@bridge.get(v_state.val, "viewer")],
                          ),
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [@bridge.get(v_next, "viewer")],
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                ({
                  v_state.val = v_next
                  v_state.val
                })
                |> ignore
                @bridge.checked_invoke(v_render.val, []) |> ignore
              }
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Live · revision " +
                  @bridge.text(@bridge.get(v_state.val, "revision")) +
                  " · checked " +
                  @bridge.text(
                    @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("Date"), []),
                      "toLocaleTimeString",
                      [],
                    ),
                  ) +
                  "",
                ),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(v_status.val, "parentElement"),
                  "classList",
                ),
                "remove",
                [@bridge.value("is-offline")],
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
                @bridge.value(
                  "Could not connect: " +
                  @bridge.text(@bridge.get(v_error, "message")) +
                  "",
                ),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(v_status.val, "parentElement"),
                  "classList",
                ),
                "add",
                [@bridge.value("is-offline")],
              )
              |> ignore
            }
          }
        }
        @bridge.missing
      })
    })
    v_submit.val = @bridge.value((
      v_action : @bridge.V,
      v_payload : @bridge.V,
      v_feedback_id : @bridge.V,
      v_success : @bridge.V,
    ) => {
      @bridge.promise(() => {
        if @bridge.truth(v_mutation_busy.val) {
          @bridge.checked_invoke(v_show_feedback.val, [
            v_feedback_id,
            @bridge.value(
              "A request is still running. Wait for its receipt before continuing.",
            ),
            @bridge.value(true),
          ])
          |> ignore
          return @bridge.value(false)
        }
        ({
          v_mutation_busy.val = @bridge.value(true)
          v_mutation_busy.val
        })
        |> ignore
        let mut v_succeeded : @bridge.V = @bridge.value(false)
        let v_buttons : @bridge.V = @bridge.checked_call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.checked_call(
                  @bridge.global("document"),
                  "querySelectorAll",
                  [@bridge.value(".workspace-section button")],
                ),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.list([v_button, @bridge.get(v_button, "disabled")])
            }),
          ],
        )
        for item_14964 in @bridge.entries(v_buttons) {
          let group_14975 : @bridge.V = item_14964
          let v_button : @bridge.V = @bridge.get(group_14975, "0")
          @bridge.put(v_button, "disabled", @bridge.value(true)) |> ignore
        }
        let v_wait_message : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_action, @bridge.value("execute-benchmark")),
            ),
          ) {
          @bridge.value("Scheduling the registered benchmark worker…")
        } else {
          @bridge.value("Saving to Contest Express…")
        }
        @bridge.checked_invoke(v_show_feedback.val, [
          v_feedback_id, v_wait_message,
        ])
        |> ignore
        @bridge.put(v_status.val, "textContent", v_wait_message) |> ignore
        @bridge.checked_call(
          @bridge.checked_call(@bridge.global("document"), "querySelector", [
            @bridge.value("main"),
          ]),
          "setAttribute",
          [@bridge.value("aria-busy"), @bridge.value("true")],
        )
        |> ignore
        {
          defer {
            ({
              v_mutation_busy.val = @bridge.value(false)
              v_mutation_busy.val
            })
            |> ignore
            for item_15792 in @bridge.entries(v_buttons) {
              let group_15803 : @bridge.V = item_15792
              let v_button : @bridge.V = @bridge.get(group_15803, "0")
              let v_disabled : @bridge.V = @bridge.get(group_15803, "1")
              @bridge.put(v_button, "disabled", v_disabled) |> ignore
            }
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("main")],
              ),
              "removeAttribute",
              [@bridge.value("aria-busy")],
            )
            |> ignore
            if @bridge.truth(@bridge.and_then(v_state.val, () => v_succeeded)) {
              @bridge.checked_call(v_competition_u_i.val, "render", [])
              |> ignore
            }
          }
          match
            @bridge.attempt_async(() => {
              ({
                v_state.val = @bridge.resolve(
                  @bridge.checked_invoke(v_api_post.val, [v_action, v_payload]),
                )
                v_state.val
              })
              |> ignore
              @bridge.checked_invoke(v_render.val, []) |> ignore
              @bridge.checked_invoke(v_show_feedback.val, [
                v_feedback_id, v_success,
              ])
              |> ignore
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Live · revision " +
                  @bridge.text(@bridge.get(v_state.val, "revision")) +
                  " · just updated",
                ),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(v_status.val, "parentElement"),
                  "classList",
                ),
                "remove",
                [@bridge.value("is-offline")],
              )
              |> ignore
              ({
                v_succeeded = @bridge.value(true)
                v_succeeded
              })
              |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_show_feedback.val, [
                v_feedback_id,
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.put(
                v_status.val,
                "textContent",
                @bridge.value(
                  "Request failed: " +
                  @bridge.text(@bridge.get(v_error, "message")) +
                  "",
                ),
              )
              |> ignore
              return @bridge.value(false)
            }
          }
        }
        @bridge.missing
      })
    })
    v_state.val = @bridge.null_value
    v_challenge_id.val = @bridge.alternative(
      @bridge.call(
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.get(@bridge.global("location"), "search"),
        ]),
        "get",
        [@bridge.value("event")],
      ),
      () => @bridge.value(""),
    )
    v_rendered_rubric_key.val = @bridge.value("")
    v_benchmark_form_key.val = @bridge.value("")
    v_loading.val = @bridge.value(false)
    v_mutation_busy.val = @bridge.value(false)
    v_by_id.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_status.val = @bridge.invoke(v_by_id.val, [@bridge.value("sync-status")])
    v_competition_u_i.val = @bridge.invoke(
      @bridge.get(bindings, "createCompetitionUI"),
      [
        @bridge.object([
          ("getState", @bridge.value(() => v_state.val)),
          ("getChallenge", v_selected_challenge.val),
          ("getChallengeId", @bridge.value(() => v_challenge_id.val)),
          ("submit", v_submit.val),
          ("showFeedback", v_show_feedback.val),
          ("setOptions", v_set_options.val),
          ("materialList", v_material_list.val),
          ("prettyTime", v_pretty_time.val),
          ("node", v_node.val),
          ("append", v_append.val),
          (
            "selectChallenge",
            @bridge.value((v_id : @bridge.V) => {
              ({
                v_challenge_id.val = v_id
                v_challenge_id.val
              })
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ],
    )
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("challenge-select")]),
      "addEventListener",
      [
        @bridge.value("change"),
        @bridge.value((v_event : @bridge.V) => {
          ({
            v_challenge_id.val = @bridge.get(
              @bridge.get(v_event, "target"),
              "value",
            )
            v_challenge_id.val
          })
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("refresh-button")]),
      "addEventListener",
      [@bridge.value("click"), v_refresh.val],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("publish-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            match
              @bridge.attempt_async(() => {
                let v_deadline : Ref[@bridge.V] = Ref(@bridge.missing)
                v_deadline.val = @bridge.checked_call(
                  @bridge.checked_construct(@bridge.global("Date"), [
                    @bridge.get(
                      @bridge.get(@bridge.get(v_form, "elements"), "deadline"),
                      "value",
                    ),
                  ]),
                  "getTime",
                  [],
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Number"),
                            "isFinite",
                            [v_deadline.val],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_deadline.val,
                            @bridge.checked_call(
                              @bridge.global("Date"),
                              "now",
                              [],
                            ),
                            "<=",
                          ),
                        )
                      },
                    ),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.value("Choose a future submission deadline."),
                      ]),
                    ),
                  )
                }
                let v_payload : @bridge.V = @bridge.object([
                  (
                    "id",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "id"),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "name",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "name"),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "topic",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "topic"),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "scope",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "scope"),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "possibility_wiki",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "possibility_wiki",
                        ),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "first_person_solution",
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "first_person_solution",
                        ),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  (
                    "deadline_ms",
                    @bridge.checked_invoke(@bridge.global("String"), [
                      v_deadline.val,
                    ]),
                  ),
                  ("benchmark_version", @bridge.value(1)),
                  (
                    "benchmark_materials",
                    @bridge.checked_invoke(v_lines.val, [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "benchmark_materials",
                        ),
                        "value",
                      ),
                    ]),
                  ),
                  (
                    "evaluation_materials",
                    @bridge.checked_invoke(v_lines.val, [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "evaluation_materials",
                        ),
                        "value",
                      ),
                    ]),
                  ),
                  (
                    "rubric",
                    @bridge.checked_invoke(v_parse_rubric.val, [
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "rubric"),
                        "value",
                      ),
                    ]),
                  ),
                  ("published", @bridge.value(true)),
                ])
                if @bridge.truth(
                    @bridge.resolve(
                      @bridge.checked_invoke(v_submit.val, [
                        @bridge.value("publish"),
                        v_payload,
                        @bridge.value("publish"),
                        @bridge.value(
                          "Challenge published. Teams can now join.",
                        ),
                      ]),
                    ),
                  ) {
                  ({
                    v_challenge_id.val = @bridge.get(v_payload, "id")
                    v_challenge_id.val
                  })
                  |> ignore
                  @bridge.checked_call(v_form, "reset", []) |> ignore
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_show_feedback.val, [
                  @bridge.value("publish"),
                  @bridge.get(v_error, "message"),
                  @bridge.value(true),
                ])
                |> ignore
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("team-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            let v_members : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_selected_challenge.val, []),
                  ),
                ),
              ) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("team"),
                @bridge.value("Choose a published challenge first."),
                @bridge.value(true),
              ])
            }
            v_members.val = if @bridge.truth(
                @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
              ) {
              @bridge.list([
                @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
              ])
            } else {
              @bridge.checked_invoke(v_lines.val, [
                @bridge.get(
                  @bridge.get(@bridge.get(v_form, "elements"), "members"),
                  "value",
                ),
              ])
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_members.val, "length")),
                ),
              ) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("team"),
                @bridge.value("List at least one team member."),
                @bridge.value(true),
              ])
            }
            let v_payload : @bridge.V = @bridge.object([
              (
                "id",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_form, "elements"), "id"),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
              ("challenge_id", v_challenge_id.val),
              (
                "name",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_form, "elements"), "name"),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
              ("members", v_members.val),
            ])
            let v_program : @bridge.V = @bridge.checked_method_if(
              @bridge.get(v_state.val, "programs"),
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "challenge_id"),
                      v_challenge_id.val,
                    ),
                  )
                }),
              ],
            )
            let v_action : @bridge.V = if @bridge.truth(v_program) {
              @bridge.value("register-competition-team")
            } else {
              @bridge.value("register-team")
            }
            let v_request : @bridge.V = if @bridge.truth(v_program) {
              @bridge.object([
                ("team", v_payload),
                (
                  "profile",
                  @bridge.object([
                    ("team_id", @bridge.get(v_payload, "id")),
                    (
                      "captain_id",
                      @bridge.get(v_members.val, @bridge.text(@bridge.value(0))),
                    ),
                    (
                      "affiliation",
                      @bridge.checked_call(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_form, "elements"),
                            "affiliation",
                          ),
                          "value",
                        ),
                        "trim",
                        [],
                      ),
                    ),
                    (
                      "track_id",
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "track_id"),
                        "value",
                      ),
                    ),
                  ]),
                ),
              ])
            } else {
              v_payload
            }
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    v_action,
                    v_request,
                    @bridge.value("team"),
                    if @bridge.truth(v_program) {
                      @bridge.value(
                        "Team registered. Invite your crew and prepare your materials.",
                      )
                    } else {
                      @bridge.value(
                        "Team registered. You can submit a solution now.",
                      )
                    },
                  ]),
                ),
              ) {
              @bridge.checked_call(v_form, "reset", []) |> ignore
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
                ) {
                @bridge.put(
                  @bridge.get(@bridge.get(v_form, "elements"), "members"),
                  "value",
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
                )
                |> ignore
              }
              @bridge.put(
                @bridge.checked_invoke(v_by_id.val, [
                  @bridge.value("submission-team"),
                ]),
                "value",
                @bridge.get(v_payload, "id"),
              )
              |> ignore
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("join-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_selected_challenge.val, []),
                  ),
                ),
              ) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("join"),
                @bridge.value("Choose a published challenge first."),
                @bridge.value(true),
              ])
            }
            let v_payload : @bridge.V = @bridge.object([
              (
                "team_id",
                @bridge.get(
                  @bridge.get(@bridge.get(v_form, "elements"), "team_id"),
                  "value",
                ),
              ),
              (
                "member_id",
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
                  () => {
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "member_id",
                        ),
                        "value",
                      ),
                      "trim",
                      [],
                    )
                  },
                ),
              ),
            ])
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("join-team"),
                    v_payload,
                    @bridge.value("join"),
                    @bridge.value(
                      "You joined the team. You can now submit with them.",
                    ),
                  ]),
                ),
              ) {
              @bridge.checked_call(v_form, "reset", []) |> ignore
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
                ) {
                @bridge.put(
                  @bridge.get(@bridge.get(v_form, "elements"), "member_id"),
                  "value",
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "account_id"),
                )
                |> ignore
              }
              @bridge.put(
                @bridge.checked_invoke(v_by_id.val, [
                  @bridge.value("submission-team"),
                ]),
                "value",
                @bridge.get(v_payload, "team_id"),
              )
              |> ignore
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("submission-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_selected_challenge.val, []),
                  ),
                ),
              ) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("submission"),
                @bridge.value("Choose a published challenge first."),
                @bridge.value(true),
              ])
            }
            let v_payload : @bridge.V = @bridge.object([
              (
                "id",
                @bridge.value(
                  "submission-" +
                  @bridge.text(
                    @bridge.checked_call(
                      @bridge.global("crypto"),
                      "randomUUID",
                      [],
                    ),
                  ) +
                  "",
                ),
              ),
              ("challenge_id", v_challenge_id.val),
              (
                "team_id",
                @bridge.get(
                  @bridge.get(@bridge.get(v_form, "elements"), "team_id"),
                  "value",
                ),
              ),
              ("version", @bridge.value(0)),
              (
                "artifact_url",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_form, "elements"), "artifact_url"),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
              (
                "first_person_solution",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_form, "elements"),
                      "first_person_solution",
                    ),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
              ("submitted_ms", @bridge.value("0")),
            ])
            let v_program : @bridge.V = @bridge.checked_method_if(
              @bridge.get(v_state.val, "programs"),
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "challenge_id"),
                      v_challenge_id.val,
                    ),
                  )
                }),
              ],
            )
            let v_request : @bridge.V = if @bridge.truth(v_program) {
              @bridge.object([
                ("submission", v_payload),
                (
                  "package",
                  @bridge.checked_call(
                    v_competition_u_i.val,
                    "submissionPackage",
                    [v_payload],
                  ),
                ),
              ])
            } else {
              v_payload
            }
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    if @bridge.truth(v_program) {
                      @bridge.value("submit-package")
                    } else {
                      @bridge.value("submit")
                    },
                    v_request,
                    @bridge.value("submission"),
                    @bridge.value(
                      "Solution submitted. Your version receipt appears below.",
                    ),
                  ]),
                ),
              ) {
              @bridge.checked_call(v_form, "reset", []) |> ignore
              @bridge.checked_call(v_competition_u_i.val, "resetMaterials", [])
              |> ignore
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("evaluation-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_challenge : @bridge.V = @bridge.checked_invoke(
              v_selected_challenge.val,
              [],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_challenge))) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("evaluation"),
                @bridge.value("Choose a published challenge first."),
                @bridge.value(true),
              ])
            }
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            let v_scores : @bridge.V = @bridge.checked_call(
              @bridge.get(v_challenge, "rubric"),
              "map",
              [
                @bridge.value((v_criterion : @bridge.V) => {
                  @bridge.object([
                    ("criterion_id", @bridge.get(v_criterion, "id")),
                    (
                      "points",
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_form, "elements"),
                            @bridge.text(
                              @bridge.value(
                                "points-" +
                                @bridge.text(@bridge.get(v_criterion, "id")) +
                                "",
                              ),
                            ),
                          ),
                          "value",
                        ),
                      ]),
                    ),
                    (
                      "evidence",
                      @bridge.call(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_form, "elements"),
                            @bridge.text(
                              @bridge.value(
                                "evidence-" +
                                @bridge.text(@bridge.get(v_criterion, "id")) +
                                "",
                              ),
                            ),
                          ),
                          "value",
                        ),
                        "trim",
                        [],
                      ),
                    ),
                  ])
                }),
              ],
            )
            let v_payload : @bridge.V = @bridge.object([
              (
                "submission_id",
                @bridge.get(
                  @bridge.get(@bridge.get(v_form, "elements"), "submission_id"),
                  "value",
                ),
              ),
              (
                "benchmark_version",
                @bridge.get(v_challenge, "benchmark_version"),
              ),
              (
                "reviewer",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_form, "elements"), "reviewer"),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
              ("scores", v_scores),
              ("total", @bridge.value(0)),
              ("evaluated_ms", @bridge.value("0")),
            ])
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("evaluate"),
                    v_payload,
                    @bridge.value("evaluation"),
                    @bridge.value(
                      "Review recorded. The Champion Wall has updated.",
                    ),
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
    @bridge.call(
      @bridge.invoke(v_by_id.val, [@bridge.value("benchmark-form")]),
      "addEventListener",
      [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_challenge : @bridge.V = @bridge.checked_invoke(
              v_selected_challenge.val,
              [],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_challenge))) {
              return @bridge.checked_invoke(v_show_feedback.val, [
                @bridge.value("benchmark"),
                @bridge.value("Choose a published challenge first."),
                @bridge.value(true),
              ])
            }
            let v_form : @bridge.V = @bridge.get(v_event, "currentTarget")
            match
              @bridge.attempt_async(() => {
                let v_payload : @bridge.V = @bridge.object([
                  ("challenge_id", @bridge.get(v_challenge, "id")),
                  (
                    "benchmark_materials",
                    @bridge.checked_invoke(v_lines.val, [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "benchmark_materials",
                        ),
                        "value",
                      ),
                    ]),
                  ),
                  (
                    "evaluation_materials",
                    @bridge.checked_invoke(v_lines.val, [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_form, "elements"),
                          "evaluation_materials",
                        ),
                        "value",
                      ),
                    ]),
                  ),
                  (
                    "rubric",
                    @bridge.checked_invoke(v_parse_rubric.val, [
                      @bridge.get(
                        @bridge.get(@bridge.get(v_form, "elements"), "rubric"),
                        "value",
                      ),
                    ]),
                  ),
                ])
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [
                    @bridge.value("revise-benchmark"),
                    v_payload,
                    @bridge.value("benchmark"),
                    @bridge.value(
                      "Benchmark v" +
                      @bridge.text(
                        @bridge.add(
                          @bridge.get(v_challenge, "benchmark_version"),
                          @bridge.value(1),
                        ),
                      ) +
                      " published. The Champion Wall now uses this version.",
                    ),
                  ]),
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_show_feedback.val, [
                  @bridge.value("benchmark"),
                  @bridge.get(v_error, "message"),
                  @bridge.value(true),
                ])
                |> ignore
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    @bridge.call(@bridge.global("window"), "setInterval", [
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
            ),
          ) {
          @bridge.invoke(v_refresh.val, []) |> ignore
        }
        @bridge.missing
      }),
      v__p_o_l_l__i_n_t_e_r_v_a_l__m_s.val,
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
            ),
          ) {
          @bridge.invoke(v_refresh.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v__a_p_i__u_r_l.val = @bridge.value("/api/contest-express/hackathons")
  v__p_o_l_l__i_n_t_e_r_v_a_l__m_s.val = @bridge.value(5000)
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_init.val, []) |> ignore
  }
  @bridge.object([
    ("deriveLeaderboard", v_derive_leaderboard.val),
    ("parseRubric", v_parse_rubric.val),
  ])
}
