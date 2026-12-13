///|
/// src/ui/rabbita-town/activity-program.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_app_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_application_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_activity_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_input_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_integer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cst_input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cst_millis : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_application_payload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_launch_payload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_launch_intent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_launch_preview_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init : Ref[@bridge.V] = Ref(@bridge.missing)
  v_input_error.val = @bridge.value((v_message : @bridge.V, v_field : @bridge.V) => {
    let v_error : @bridge.V = @bridge.construct(@bridge.global("Error"), [
      v_message,
    ])
    @bridge.put(v_error, "field", v_field) |> ignore
    return v_error
  })
  v_integer.val = @bridge.value((
    v_value : @bridge.V,
    v_field : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_min : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(1))
    let v_max : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(1000000)
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^\\d+$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.invoke(@bridge.global("String"), [v_value])],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      @bridge.invoke(@bridge.global("Number"), [v_value]),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.global("Number"), [v_value]),
                  v_min,
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [v_value]),
                v_max,
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          if @bridge.truth(v_min) {
            @bridge.value("请填写范围内的正整数。")
          } else {
            @bridge.value("请填写范围内的非负整数。")
          },
          v_field,
        ]),
      )
    }
    return @bridge.invoke(@bridge.global("Number"), [v_value])
  })
  v_text.val = @bridge.value((
    v_value : @bridge.V,
    v_field : @bridge.V,
    v_max : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_required : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(true)
    })
    let v_result : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.or_else(v_value, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(@bridge.get(v_result, "length"), v_max, ">"),
          ),
          () => {
            @bridge.and_then(v_required, () => {
              @bridge.value(!@bridge.truth(v_result))
            })
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          if @bridge.truth(v_required) {
            @bridge.value("请完整填写这项内容。")
          } else {
            @bridge.value("这项内容过长，请缩短后重试。")
          },
          v_field,
        ]),
      )
    }
    return v_result
  })
  v_cst_input.val = @bridge.value((v_value : @bridge.V) => {
    let v_millis : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      v_value,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_millis]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [v_millis]),
                @bridge.value(8000000000000000.0),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.value("")
    }
    return @bridge.call(
      @bridge.call(
        @bridge.construct(@bridge.global("Date"), [
          @bridge.add(
            v_millis,
            @bridge.value(
              @bridge.number(@bridge.value(8)) *
              @bridge.number(@bridge.value(3600000)),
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
  v_cst_millis.val = @bridge.value((v_value : @bridge.V, arg_1 : @bridge.V) => {
    let v_field : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("date")
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}$"),
                @bridge.value(""),
              ]),
              "test",
              [v_value],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          @bridge.value("请填写完整的北京时间。"),
          v_field,
        ]),
      )
    }
    let v_millis : @bridge.V = @bridge.call(@bridge.global("Date"), "parse", [
      @bridge.value("" + @bridge.text(v_value) + ":00+08:00"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_millis]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.invoke(v_cst_input.val, [v_millis]),
                v_value,
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          @bridge.value("日期无效，请重新选择。"),
          v_field,
        ]),
      )
    }
    return @bridge.invoke(@bridge.global("String"), [v_millis])
  })
  v_application_payload.val = @bridge.value((
    v_values : @bridge.V,
    v_editor : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_submit : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let v_result : @bridge.V = @bridge.object([
      (
        "application_id",
        @bridge.alternative(@bridge.get(v_editor, "id"), () => @bridge.value("")),
      ),
      (
        "expected_revision",
        @bridge.alternative(@bridge.get(v_editor, "revision"), () => {
          @bridge.value(0)
        }),
      ),
      ("intent", @bridge.get(v_editor, "intent")),
    ])
    for
      item_2011 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [
          @bridge.object([
            ("title", @bridge.value(120)),
            ("topic", @bridge.value(200)),
            ("scope", @bridge.value(2000)),
            ("audience", @bridge.value(1000)),
            ("proposal", @bridge.value(12000)),
            ("prize_plan", @bridge.value(2000)),
            ("contact", @bridge.value(500)),
          ]),
        ]),
      ) {
      let group_2022 : @bridge.V = item_2011
      let v_key : @bridge.V = @bridge.get(group_2022, "0")
      let v_max : @bridge.V = @bridge.get(group_2022, "1")
      @bridge.put(
        v_result,
        @bridge.text(v_key),
        @bridge.invoke(v_text.val, [
          @bridge.get(v_values, @bridge.text(v_key)),
          @bridge.get(v_app_fields.val, @bridge.text(v_key)),
          v_max,
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_key, @bridge.value("title"))),
            () => v_submit,
          ),
        ]),
      )
      |> ignore
    }
    @bridge.put(
      v_result,
      "cash_budget_cny",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "cash_budget_cny"),
        @bridge.value("app-cash"),
        @bridge.value(0),
      ]),
    )
    |> ignore
    @bridge.put(
      v_result,
      "requested_instances",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "requested_instances"),
        @bridge.value("app-instances"),
      ]),
    )
    |> ignore
    @bridge.put(
      v_result,
      "requested_total_quota",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "requested_total_quota"),
        @bridge.value("app-total"),
      ]),
    )
    |> ignore
    @bridge.put(
      v_result,
      "requested_participant_quota",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "requested_participant_quota"),
        @bridge.value("app-person"),
      ]),
    )
    |> ignore
    return v_result
  })
  v_launch_payload.val = @bridge.value((v_values : @bridge.V, v_app : @bridge.V) => {
    let v_grant : Ref[@bridge.V] = Ref(@bridge.missing)
    v_grant.val = @bridge.get(v_app, "grant")
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_grant.val)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_grant.val, "status"),
              @bridge.value("active"),
            ),
          )
        }),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("活动授权不可用，请查看审核结果。"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "remaining_instances"),
            ]),
            @bridge.value(0),
            "<=",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "已用完获批期数，请申请新的活动计划。",
          ),
        ]),
      )
    }
    let v_result : @bridge.V = @bridge.object([
      ("application_id", @bridge.get(v_app, "id")),
    ])
    if @bridge.truth(
        @bridge.method_if(@bridge.get(v_values, "lesson"), "trim", []),
      ) {
      @bridge.put(
        v_result,
        "lesson",
        @bridge.invoke(v_text.val, [
          @bridge.get(v_values, "lesson"),
          @bridge.value("launch-lesson"),
          @bridge.value(240),
        ]),
      )
      |> ignore
    }
    for
      item_2919 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [
          @bridge.object([
            ("title", @bridge.value(120)),
            ("topic", @bridge.value(200)),
            ("scope", @bridge.value(2000)),
            ("first_person_solution", @bridge.value(2000)),
            ("prize_plan", @bridge.value(2000)),
          ]),
        ]),
      ) {
      let group_2930 : @bridge.V = item_2919
      let v_key : @bridge.V = @bridge.get(group_2930, "0")
      let v_max : @bridge.V = @bridge.get(group_2930, "1")
      @bridge.put(
        v_result,
        @bridge.text(v_key),
        @bridge.invoke(v_text.val, [
          @bridge.get(v_values, @bridge.text(v_key)),
          @bridge.value(
            "launch-" +
            @bridge.text(
              @bridge.alternative(
                @bridge.get(
                  @bridge.object([
                    ("title", @bridge.value("name")),
                    ("first_person_solution", @bridge.value("solution")),
                    ("prize_plan", @bridge.value("prizes")),
                  ]),
                  @bridge.text(v_key),
                ),
                () => v_key,
              ),
            ) +
            "",
          ),
          v_max,
        ]),
      )
      |> ignore
    }
    let v_date_fields : @bridge.V = @bridge.object([
      ("opens_ms", @bridge.value("launch-opens")),
      ("deadline_ms", @bridge.value("launch-deadline")),
      ("voting_opens_ms", @bridge.value("launch-voting")),
      ("voting_closes_ms", @bridge.value("launch-close")),
      ("awards_ms", @bridge.value("launch-awards")),
    ])
    for
      item_3333 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_date_fields]),
      ) {
      let group_3344 : @bridge.V = item_3333
      let v_key : @bridge.V = @bridge.get(group_3344, "0")
      let v_id : @bridge.V = @bridge.get(group_3344, "1")
      @bridge.put(
        v_result,
        @bridge.text(v_key),
        @bridge.invoke(v_cst_millis.val, [
          @bridge.get(v_values, @bridge.text(v_key)),
          v_id,
        ]),
      )
      |> ignore
    }
    let group_3431 : @bridge.V = @bridge.call(
      @bridge.call(@bridge.global("Object"), "keys", [v_date_fields]),
      "map",
      [
        @bridge.value((v_key : @bridge.V) => {
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_result, @bridge.text(v_key)),
          ])
        }),
      ],
    )
    let v_opens : @bridge.V = @bridge.get(group_3431, "0")
    let v_deadline : @bridge.V = @bridge.get(group_3431, "1")
    let v_votes : @bridge.V = @bridge.get(group_3431, "2")
    let v_close : @bridge.V = @bridge.get(group_3431, "3")
    let v_awards : @bridge.V = @bridge.get(group_3431, "4")
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_opens, v_deadline, "<")),
                  () => {
                    @bridge.value(@bridge.compare(v_deadline, v_votes, "<="))
                  },
                ),
                () => @bridge.value(@bridge.compare(v_votes, v_close, "<")),
              ),
              () => @bridge.value(@bridge.compare(v_close, v_awards, "<=")),
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          @bridge.value(
            "赛程应依次为征集开始、投稿截止、投票开始、投票截止、公布结果。",
          ),
          @bridge.value("launch-opens"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              v_opens,
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_grant.val, "starts_ms"),
              ]),
              "<",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_awards,
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_grant.val, "ends_ms"),
                ]),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(v_input_error.val, [
          @bridge.value(
            "赛程超出授权有效期，请调整时间或申请延期。",
          ),
          @bridge.value("launch-opens"),
        ]),
      )
    }
    @bridge.put(
      v_result,
      "event_quota",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "event_quota"),
        @bridge.value("launch-quota"),
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "per_event_quota"),
          ]),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "remaining_generation_quota"),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      v_result,
      "participant_quota",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "participant_quota"),
        @bridge.value("launch-person"),
        @bridge.value(1),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "participant_quota"),
          ]),
          @bridge.get(v_result, "event_quota"),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      v_result,
      "cash_budget_cny",
      @bridge.invoke(v_integer.val, [
        @bridge.get(v_values, "cash_budget_cny"),
        @bridge.value("launch-cash"),
        @bridge.value(0),
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.or_else(
            @bridge.get(v_grant.val, "remaining_cash_budget_cny"),
            () => @bridge.get(v_grant.val, "cash_budget_cny"),
          ),
        ]),
      ]),
    )
    |> ignore
    return v_result
  })
  v_create_launch_intent.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_new_id : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(() => {
        @bridge.call(@bridge.global("crypto"), "randomUUID", [])
      })
    })
    let mut v_saved : @bridge.V = @bridge.null_value
    return {
      let object_4335 = @bridge.object([])
      @bridge.put(
        object_4335,
        "prepare",
        @bridge.value((v_payload : @bridge.V) => {
          let v_content : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "stringify",
            [v_payload],
          )
          if @bridge.truth(
              @bridge.and_then(v_saved, () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_saved, "content"), v_content),
                )
              }),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "创建请求已经发出，请先重试原请求或查看活动列表。",
                ),
              ]),
            )
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
            ({
              v_saved = @bridge.object([
                ("content", v_content),
                (
                  "payload",
                  {
                    let object_4535 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_4535, v_payload,
                    ])
                    |> ignore
                    @bridge.put(
                      object_4535,
                      "intent",
                      @bridge.invoke(v_new_id, []),
                    )
                    |> ignore
                    object_4535
                  },
                ),
              ])
              v_saved
            })
            |> ignore
          }
          return {
            let object_4578 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4578,
              @bridge.get(v_saved, "payload"),
            ])
            |> ignore
            object_4578
          }
        }),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_4335,
        @bridge.value("pending"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.invoke(@bridge.global("Boolean"), [v_saved])
            }),
          ),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_4335,
        @bridge.value("request"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return if @bridge.truth(v_saved) {
                let object_4686 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_4686,
                  @bridge.get(v_saved, "payload"),
                ])
                |> ignore
                object_4686
              } else {
                @bridge.null_value
              }
            }),
          ),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.put(
        object_4335,
        "clear",
        @bridge.value(() => {
          ({
            v_saved = @bridge.null_value
            v_saved
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      object_4335
    }
  })
  v_launch_preview_rows.val = @bridge.value((v_activity : @bridge.V) => {
    let v_rows : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value("作品要求"),
        @bridge.get(v_activity, "scope"),
      ]),
      @bridge.list([
        @bridge.value("怎么玩"),
        @bridge.get(v_activity, "first_person_solution"),
      ]),
      @bridge.list([
        @bridge.value("奖品"),
        @bridge.get(v_activity, "prize_plan"),
      ]),
    ])
    for
      item_4905 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("征集开始"),
            @bridge.value("opens_ms"),
          ]),
          @bridge.list([
            @bridge.value("投稿截止"),
            @bridge.value("deadline_ms"),
          ]),
          @bridge.list([
            @bridge.value("投票开始"),
            @bridge.value("voting_opens_ms"),
          ]),
          @bridge.list([
            @bridge.value("投票截止"),
            @bridge.value("voting_closes_ms"),
          ]),
          @bridge.list([
            @bridge.value("公布结果"),
            @bridge.value("awards_ms"),
          ]),
        ]),
      ) {
      let group_4915 : @bridge.V = item_4905
      let v_label : @bridge.V = @bridge.get(group_4915, "0")
      let v_key : @bridge.V = @bridge.get(group_4915, "1")
      @bridge.call(v_rows, "push", [
        @bridge.list([
          v_label,
          @bridge.call(
            @bridge.invoke(v_cst_input.val, [
              @bridge.get(v_activity, @bridge.text(v_key)),
            ]),
            "replace",
            [@bridge.value("T"), @bridge.value(" ")],
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_rows, "push", [
      @bridge.list([
        @bridge.value("生成额度"),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_activity, "event_quota")) +
          " 次，每人 " +
          @bridge.text(@bridge.get(v_activity, "participant_quota")) +
          " 次",
        ),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_activity, "cash_budget_cny"),
            @bridge.missing,
          ),
        ),
      ) {
      @bridge.call(v_rows, "push", [
        @bridge.list([
          @bridge.value("现金预算"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_activity, "cash_budget_cny")) +
            " 元",
          ),
        ]),
      ])
      |> ignore
    }
    return v_rows
  })
  v_init.val = @bridge.value(() => {
    let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_endpoint : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_notify : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_actor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_writing : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refreshing : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_epoch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_app_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_launch_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_launch_app : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_review_app : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_revoke_app : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_publish_activity : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_editor_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_launch_intent : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fit_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_auth : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_clear_private : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_details : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_facts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_application_body : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_applications : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_venue_controls : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_exhibit_picker : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_channels_for : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_requested_round : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_activities : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_set_busy : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_write : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_app_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_edit_application : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_app_values : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_error : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save_application : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_latest_launch_app : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lesson_request : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_lesson : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open_launch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_launch_values : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_launch_step : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open_review : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_review : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_poll : Ref[@bridge.V] = Ref(@bridge.missing)
    v_fit_dialog.val = @bridge.value(() => {
      let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_viewport : @bridge.V = @bridge.get(
        @bridge.global("window"),
        "visualViewport",
      )
      v_height.val = @bridge.alternative(@bridge.get(v_viewport, "height"), () => {
        @bridge.global("innerHeight")
      })
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("dialog[open]"),
        ]),
        "forEach",
        [
          @bridge.value((v_dialog : @bridge.V) => {
            @bridge.call(@bridge.get(v_dialog, "style"), "setProperty", [
              @bridge.value("--dialog-height"),
              @bridge.value("" + @bridge.text(v_height.val) + "px"),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_dialog, "style"), "setProperty", [
              @bridge.value("--dialog-center"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.add(
                    @bridge.alternative(@bridge.get(v_viewport, "offsetTop"), () => {
                      @bridge.value(0)
                    }),
                    @bridge.value(
                      @bridge.number(v_height.val) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ) +
                "px",
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    v_request.val = @bridge.value((v_path : @bridge.V, arg_1 : @bridge.V) => {
      @bridge.promise(() => {
        let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.object([])
        })
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              v_path,
              v_endpoint.val,
            ]),
            {
              let object_6990 = @bridge.object([])
              @bridge.put(
                object_6990,
                "credentials",
                @bridge.value("same-origin"),
              )
              |> ignore
              @bridge.put(object_6990, "cache", @bridge.value("no-store"))
              |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6990, v_options,
              ])
              |> ignore
              object_6990
            },
          ]),
        )
        let v_body : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_response, "json", []),
            "catch",
            [@bridge.value(() => @bridge.object([]))],
          ),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
          ) {
          let v_error : @bridge.V = @bridge.checked_construct(
            @bridge.global("Error"),
            [
              @bridge.alternative(@bridge.get(v_body, "message"), () => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_response, "status"),
                        @bridge.value(401),
                      ),
                    ),
                  ) {
                  @bridge.value("请先登录。")
                } else {
                  @bridge.value(
                    "活动服务暂时不可用，请稍后重试。",
                  )
                }
              }),
            ],
          )
          @bridge.put(v_error, "status", @bridge.get(v_response, "status"))
          |> ignore
          @bridge.put(v_error, "code", @bridge.get(v_body, "error")) |> ignore
          return @bridge.invalid(v_error)
        }
        return v_body
      })
    })
    v_clear_private.val = @bridge.value(() => {
      for
        item_7334 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-form"),
            @bridge.value("launch-form"),
            @bridge.value("review-form"),
            @bridge.value("revoke-form"),
            @bridge.value("publish-form"),
          ]),
        ) {
        let v_id : @bridge.V = item_7334
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "reset", [])
        |> ignore
      }
      for
        item_7447 in @bridge.entries(
          @bridge.list([
            @bridge.value("review-dialog"),
            @bridge.value("revoke-dialog"),
            @bridge.value("publish-dialog"),
          ]),
        ) {
        let v_id : @bridge.V = item_7447
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "close", [])
        |> ignore
      }
      for
        item_7533 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-editor"),
            @bridge.value("launch-editor"),
            @bridge.value("my-applications"),
            @bridge.value("owner-review"),
          ]),
        ) {
        let v_id : @bridge.V = item_7533
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
      }
      for
        item_7644 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-list"),
            @bridge.value("review-list"),
            @bridge.value("grant-list"),
            @bridge.value("activity-list"),
          ]),
        ) {
        let v_id : @bridge.V = item_7644
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "replaceChildren", [])
        |> ignore
      }
      @bridge.method_if(v_lesson_request.val, "abort", []) |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-learning")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-learning")]),
        "textContent",
        @bridge.value(""),
      )
      |> ignore
      ({
        v_editor.val = @bridge.object([
          ("id", @bridge.value("")),
          ("revision", @bridge.value(0)),
          ("intent", @bridge.call(@bridge.global("crypto"), "randomUUID", [])),
        ])
        v_editor.val
      })
      |> ignore
      ({
        v_editor_dirty.val = @bridge.value(false)
        v_editor_dirty.val
      })
      |> ignore
      ({
        v_launch_app.val = {
          v_review_app.val = {
            v_revoke_app.val = {
              v_publish_activity.val = @bridge.null_value
              v_publish_activity.val
            }
            v_revoke_app.val
          }
          v_review_app.val
        }
        v_launch_app.val
      })
      |> ignore
      @bridge.call(v_launch_intent.val, "clear", []) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("publish-preview")]),
        "replaceChildren",
        [],
      )
      |> ignore
      @bridge.missing
    })
    v_render.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_value, "viewer"))),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_value, "applications"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_value, "activities"),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "活动服务返回内容不完整，请刷新重试。",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_state.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_value, "viewer"), "account_id"),
                  v_actor.val,
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_value, "revision"),
                  @bridge.get(v_state.val, "revision"),
                  "<",
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      let v_changed : @bridge.V = @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_state.val)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_value, "revision"),
                  @bridge.get(v_state.val, "revision"),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  v_actor.val,
                  @bridge.get(@bridge.get(v_value, "viewer"), "account_id"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_value, "viewer"), "owner"),
                @bridge.get(@bridge.get(v_state.val, "viewer"), "owner"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_value, "activities"),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_state.val, "activities"),
              ]),
            ),
          )
        },
      )
      if @bridge.truth(
          @bridge.and_then(v_actor.val, () => {
            @bridge.value(
              !@bridge.equal(
                v_actor.val,
                @bridge.get(@bridge.get(v_value, "viewer"), "account_id"),
              ),
            )
          }),
        ) {
        @bridge.invoke(v_clear_private.val, []) |> ignore
        @bridge.invoke(v_notify.val, [
          @bridge.value("账户已切换，已清理上一账户的企划。"),
        ])
        |> ignore
      }
      ({
        v_actor.val = @bridge.alternative(
          @bridge.get(@bridge.get(v_value, "viewer"), "account_id"),
          () => @bridge.value(""),
        )
        v_actor.val
      })
      |> ignore
      ({
        v_state.val = v_value
        v_state.val
      })
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("login")]),
        "textContent",
        if @bridge.truth(v_actor.val) {
          @bridge.value("账户 ↗")
        } else {
          @bridge.value("登录 ↗")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("program-description")]),
        "hidden",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(@bridge.get(v_state.val, "applications"), "length"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("program-description")]),
        "textContent",
        if @bridge.truth(
            @bridge.get(@bridge.get(v_state.val, "template"), "name"),
          ) {
          @bridge.value(
            "提交「" +
            @bridge.text(
              @bridge.get(@bridge.get(v_state.val, "template"), "name"),
            ) +
            "」企划，通过后填写活动落地书。",
          )
        } else {
          @bridge.value("提交企划，通过后填写活动落地书。")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
        "textContent",
        if @bridge.truth(v_actor.val) {
          if @bridge.truth(v_editor_dirty.val) {
            @bridge.value("继续填写企划")
          } else {
            @bridge.value("新建企划")
          }
        } else {
          @bridge.value("登录后申请")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-shortcut")]),
        "hidden",
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_state.val, "viewer"), "owner"),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("owner-review")]),
        "hidden",
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_state.val, "viewer"), "owner"),
          ),
        ),
      )
      |> ignore
      if @bridge.truth(v_changed) {
        @bridge.invoke(v_render_applications.val, []) |> ignore
        @bridge.invoke(v_render_activities.val, []) |> ignore
      }
      @bridge.invoke(v_set_busy.val, []) |> ignore
      @bridge.missing
    })
    v_details.val = @bridge.value((v_title : @bridge.V, v_body : @bridge.V) => {
      let v_el : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("details"),
      ])
      @bridge.call(v_el, "append", [
        @bridge.invoke(v_node.val, [@bridge.value("summary"), v_title]),
        v_body,
      ])
      |> ignore
      return v_el
    })
    v_facts.val = @bridge.value((v_rows : @bridge.V) => {
      let v_dl : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("dl")])
      for item_9301 in @bridge.entries(v_rows) {
        let group_9311 : @bridge.V = item_9301
        let v_key : @bridge.V = @bridge.get(group_9311, "0")
        let v_value : @bridge.V = @bridge.get(group_9311, "1")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_value, @bridge.missing)),
                () => @bridge.value(@bridge.equal(v_value, @bridge.null_value)),
              ),
              () => @bridge.value(@bridge.equal(v_value, @bridge.value(""))),
            ),
          ) {
          continue
        }
        @bridge.call(v_dl, "append", [
          @bridge.invoke(v_node.val, [@bridge.value("dt"), v_key]),
          @bridge.invoke(v_node.val, [
            @bridge.value("dd"),
            @bridge.invoke(@bridge.global("String"), [v_value]),
          ]),
        ])
        |> ignore
      }
      return v_dl
    })
    v_button.val = @bridge.value((
      v_label : @bridge.V,
      v_callback : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_primary : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      let v_el : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("button"),
        v_label,
        if @bridge.truth(v_primary) {
          @bridge.value("secondary")
        } else {
          @bridge.value("text-button")
        },
      ])
      @bridge.put(v_el, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_el, "onclick", v_callback) |> ignore
      @bridge.put(v_el, "disabled", v_writing.val) |> ignore
      return v_el
    })
    v_application_body.val = @bridge.value((v_app : @bridge.V) => {
      let v_body : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("div")])
      @bridge.call(v_body, "append", [
        @bridge.invoke(v_facts.val, [
          @bridge.list([
            @bridge.list([@bridge.value("主题"), @bridge.get(v_app, "topic")]),
            @bridge.list([
              @bridge.value("参与者"),
              @bridge.get(v_app, "audience"),
            ]),
            @bridge.list([
              @bridge.value("作品范围"),
              @bridge.get(v_app, "scope"),
            ]),
            @bridge.list([
              @bridge.value("奖品"),
              @bridge.get(v_app, "prize_plan"),
            ]),
            @bridge.list([
              @bridge.value("联系方式"),
              @bridge.get(v_app, "contact"),
            ]),
          ]),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.get(v_app, "proposal"),
        ]),
      ])
      |> ignore
      return v_body
    })
    v_render_applications.val = @bridge.value(() => {
      let v_mine : @bridge.V = @bridge.call(
        @bridge.get(v_state.val, "applications"),
        "filter",
        [
          @bridge.value((v_app : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_app, "actor"), v_actor.val),
            )
          }),
        ],
      )
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("my-applications")]),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_mine, "length"))),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("application-list")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_mine, "map", [
              @bridge.value((v_app : @bridge.V) => {
                let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                  @bridge.value("article"),
                  @bridge.missing,
                  @bridge.value("program-card"),
                ])
                @bridge.call(v_card, "append", [
                  @bridge.invoke(v_node.val, [
                    @bridge.value("h3"),
                    @bridge.get(v_app, "title"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("span"),
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(@bridge.get(v_app, "grant"), "status"),
                            @bridge.value("revoked"),
                          ),
                        ),
                      ) {
                      @bridge.value("授权已撤销")
                    } else {
                      @bridge.alternative(
                        @bridge.get(
                          v_application_states.val,
                          @bridge.text(@bridge.get(v_app, "status")),
                        ),
                        () => @bridge.get(v_app, "status"),
                      )
                    },
                    @bridge.value("state"),
                  ]),
                ])
                |> ignore
                if @bridge.truth(@bridge.get(v_app, "review_note")) {
                  @bridge.call(v_card, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.get(v_app, "review_note"),
                    ]),
                  ])
                  |> ignore
                }
                let v_body : @bridge.V = @bridge.invoke(
                  v_application_body.val,
                  [v_app],
                )
                let v_actions : @bridge.V = @bridge.invoke(v_node.val, [
                  @bridge.value("div"),
                  @bridge.missing,
                  @bridge.value("actions"),
                ])
                if @bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("draft"),
                        @bridge.value("changes_requested"),
                      ]),
                      "includes",
                      [@bridge.get(v_app, "status")],
                    ),
                  ) {
                  @bridge.call(v_actions, "append", [
                    @bridge.invoke(v_button.val, [
                      @bridge.value("继续填写"),
                      @bridge.value(() => {
                        @bridge.invoke(v_edit_application.val, [v_app])
                      }),
                      @bridge.value(true),
                    ]),
                  ])
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_app, "status"),
                        @bridge.value("rejected"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_actions, "append", [
                    @bridge.invoke(v_button.val, [
                      @bridge.value("以此新建企划"),
                      @bridge.value(() => {
                        @bridge.invoke(v_edit_application.val, [
                          {
                            let object_10616 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_10616, v_app,
                            ])
                            |> ignore
                            @bridge.put(object_10616, "id", @bridge.value(""))
                            |> ignore
                            @bridge.put(
                              object_10616,
                              "revision",
                              @bridge.value(0),
                            )
                            |> ignore
                            object_10616
                          },
                        ])
                      }),
                      @bridge.value(true),
                    ]),
                  ])
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_app, "status"),
                          @bridge.value("approved"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(@bridge.get(v_app, "grant"), "status"),
                            @bridge.value("active"),
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.call(v_card, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "剩余 " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_app, "grant"),
                            "remaining_instances",
                          ),
                        ) +
                        " 期 · " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_app, "grant"),
                            "remaining_generation_quota",
                          ),
                        ) +
                        " 次生成 · " +
                        @bridge.text(
                          @bridge.or_else(
                            @bridge.get(
                              @bridge.get(v_app, "grant"),
                              "remaining_cash_budget_cny",
                            ),
                            () => {
                              @bridge.get(
                                @bridge.get(v_app, "grant"),
                                "cash_budget_cny",
                              )
                            },
                          ),
                        ) +
                        " 元",
                      ),
                      @bridge.value("fine-print"),
                    ]),
                  ])
                  |> ignore
                  let v_launch : @bridge.V = @bridge.invoke(v_button.val, [
                    @bridge.value("填写活动落地书"),
                    @bridge.value(() => {
                      @bridge.invoke(v_open_launch.val, [v_app])
                    }),
                    @bridge.value(true),
                  ])
                  @bridge.put(
                    @bridge.get(v_launch, "dataset"),
                    "launchApplication",
                    @bridge.get(v_app, "id"),
                  )
                  |> ignore
                  if @bridge.truth(
                      @bridge.call(
                        @bridge.get(v_state.val, "activities"),
                        "some",
                        [
                          @bridge.value((v_a : @bridge.V) => {
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_a, "application_id"),
                                  @bridge.get(v_app, "id"),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_a, "status"),
                                    @bridge.value("revoked"),
                                  ),
                                )
                              },
                            )
                          }),
                        ],
                      ),
                    ) {
                    @bridge.call(v_body, "append", [v_launch]) |> ignore
                  } else {
                    @bridge.call(v_actions, "append", [v_launch]) |> ignore
                  }
                  @bridge.call(v_body, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "授权至 " +
                        @bridge.text(
                          @bridge.call(
                            @bridge.invoke(v_cst_input.val, [
                              @bridge.get(
                                @bridge.get(v_app, "grant"),
                                "ends_ms",
                              ),
                            ]),
                            "replace",
                            [@bridge.value("T"), @bridge.value(" ")],
                          ),
                        ) +
                        "（北京时间）",
                      ),
                      @bridge.value("fine-print"),
                    ]),
                  ])
                  |> ignore
                }
                @bridge.call(v_card, "append", [
                  @bridge.invoke(v_details.val, [
                    @bridge.value("查看企划"),
                    v_body,
                  ]),
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.get(@bridge.get(v_actions, "children"), "length"),
                  ) {
                  @bridge.call(v_card, "append", [v_actions]) |> ignore
                }
                return v_card
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_state.val, "viewer"), "owner"),
            ),
          ),
        ) {
        return @bridge.missing
      }
      let v_submitted : @bridge.V = @bridge.call(
        @bridge.get(v_state.val, "applications"),
        "filter",
        [
          @bridge.value((v_app : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_app, "status"),
                @bridge.value("submitted"),
              ),
            )
          }),
        ],
      )
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-shortcut")]),
        "textContent",
        if @bridge.truth(@bridge.get(v_submitted, "length")) {
          @bridge.value(
            "审核企划 · " +
            @bridge.text(@bridge.get(v_submitted, "length")) +
            " 项",
          )
        } else {
          @bridge.value("活动审批")
        },
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-list")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_submitted, "map", [
              @bridge.value((v_app : @bridge.V) => {
                let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                  @bridge.value("article"),
                  @bridge.missing,
                  @bridge.value("program-card"),
                ])
                @bridge.call(v_card, "append", [
                  @bridge.invoke(v_node.val, [
                    @bridge.value("h3"),
                    @bridge.get(v_app, "title"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.get(v_app, "topic"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_app, "requested_instances")) +
                      " 期 · " +
                      @bridge.text(@bridge.get(v_app, "requested_total_quota")) +
                      " 次生成 · 现金 " +
                      @bridge.text(@bridge.get(v_app, "cash_budget_cny")) +
                      " 元",
                    ),
                    @bridge.value("fine-print"),
                  ]),
                  @bridge.invoke(v_details.val, [
                    @bridge.value("查看完整企划"),
                    @bridge.invoke(v_application_body.val, [v_app]),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("审核这份企划"),
                    @bridge.value(() => {
                      @bridge.invoke(v_open_review.val, [v_app])
                    }),
                    @bridge.value(true),
                  ]),
                ])
                |> ignore
                return v_card
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_submitted, "length"))),
        ) {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("review-list")]),
          "append",
          [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("暂时没有待审企划。"),
              @bridge.value("fine-print"),
            ]),
          ],
        )
        |> ignore
      }
      let v_grants : @bridge.V = @bridge.call(
        @bridge.get(v_state.val, "applications"),
        "filter",
        [
          @bridge.value((v_app : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_app, "grant"), "status"),
                @bridge.value("active"),
              ),
            )
          }),
        ],
      )
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("owner-grants")]),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_grants, "length"))),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-list")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_grants, "map", [
              @bridge.value((v_app : @bridge.V) => {
                let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                  @bridge.value("article"),
                  @bridge.missing,
                  @bridge.value("program-card"),
                ])
                @bridge.call(v_card, "append", [
                  @bridge.invoke(v_node.val, [
                    @bridge.value("h3"),
                    @bridge.get(v_app, "title"),
                  ]),
                  @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "剩余 " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_app, "grant"),
                          "remaining_instances",
                        ),
                      ) +
                      " 期 · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_app, "grant"),
                          "remaining_generation_quota",
                        ),
                      ) +
                      " 次生成",
                    ),
                    @bridge.value("fine-print"),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("撤销活动授权"),
                    @bridge.value(() => {
                      ({
                        v_revoke_app.val = v_app
                        v_revoke_app.val
                      })
                      |> ignore
                      @bridge.put(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("revoke-summary"),
                        ]),
                        "textContent",
                        @bridge.get(v_app, "title"),
                      )
                      |> ignore
                      @bridge.put(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("revoke-reason"),
                        ]),
                        "value",
                        @bridge.value(""),
                      )
                      |> ignore
                      @bridge.invoke(v_notify.val, [
                        @bridge.value(""),
                        @bridge.value(false),
                        @bridge.value("revoke-notice"),
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("revoke-dialog"),
                        ]),
                        "showModal",
                        [],
                      )
                      |> ignore
                      @bridge.invoke(v_fit_dialog.val, []) |> ignore
                      @bridge.call(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("revoke-reason"),
                        ]),
                        "focus",
                        [],
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  ]),
                ])
                |> ignore
                return v_card
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_venue_controls.val = @bridge.value((v_app : @bridge.V) => {
      let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_stations : @bridge.V = @bridge.call(
        @bridge.alternative(@bridge.get(v_state.val, "venues"), () => {
          @bridge.list([])
        }),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_item, "revision"),
                @bridge.value(0),
                ">",
              ),
            )
          }),
        ],
      )
      let v_form : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("form"),
        @bridge.missing,
        @bridge.value("venue-form"),
      ])
      let v_select : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("select"),
      ])
      @bridge.call(v_select, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("常驻码"),
      ])
      |> ignore
      @bridge.call(v_select, "add", [
        @bridge.construct(@bridge.global("Option"), [
          @bridge.value("创建新店码"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for item_13086 in @bridge.entries(v_stations) {
        let v_item : @bridge.V = item_13086
        @bridge.call(v_select, "add", [
          @bridge.construct(@bridge.global("Option"), [
            @bridge.add(
              @bridge.value("切换 · "),
              @bridge.get(v_item, "name"),
            ),
            @bridge.get(v_item, "id"),
          ]),
        ])
        |> ignore
      }
      @bridge.put(
        v_select,
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_stations, "length"))),
      )
      |> ignore
      let v_label : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("label"),
        @bridge.value("公开店名"),
      ])
      v_name.val = @bridge.invoke(v_node.val, [@bridge.value("input")])
      @bridge.put(v_name.val, "maxLength", @bridge.value(48)) |> ignore
      @bridge.put(v_name.val, "required", @bridge.value(true)) |> ignore
      @bridge.put(v_name.val, "autocomplete", @bridge.value("off")) |> ignore
      @bridge.call(v_label, "append", [v_name.val]) |> ignore
      let v_save : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("button"),
        @bridge.value("生成店码"),
        @bridge.value("secondary"),
      ])
      @bridge.put(v_save, "type", @bridge.value("submit")) |> ignore
      @bridge.put(
        v_select,
        "onchange",
        @bridge.value(() => {
          @bridge.put(
            v_label,
            "hidden",
            @bridge.put(
              v_name.val,
              "disabled",
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_select, "value"))),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_save,
            "textContent",
            if @bridge.truth(@bridge.get(v_select, "value")) {
              @bridge.value("确认切换企划")
            } else {
              @bridge.value("生成店码")
            },
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_form, "append", [v_select, v_label, v_save]) |> ignore
      @bridge.put(
        v_form,
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_selected : @bridge.V = @bridge.checked_call(
              v_stations,
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      @bridge.get(v_select, "value"),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.and_then(@bridge.value(!@bridge.truth(v_selected)), () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.get(v_name.val, "value"),
                        "trim",
                        [],
                      ),
                    ),
                  )
                }),
              ) {
              @bridge.checked_call(v_name.val, "focus", []) |> ignore
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.and_then(v_selected, () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(@bridge.global("confirm"), [
                        @bridge.add(
                          @bridge.add(
                            @bridge.add(
                              @bridge.add(
                                @bridge.value("将「"),
                                @bridge.get(v_selected, "name"),
                              ),
                              @bridge.value(
                                "」的常驻码和大屏切换到「",
                              ),
                            ),
                            @bridge.get(v_app, "title"),
                          ),
                          @bridge.value("」？原系列链接保持不变。"),
                        ),
                      ]),
                    ),
                  )
                }),
              ) {
              return @bridge.missing
            }
            let v_binding : @bridge.V = if @bridge.truth(v_selected) {
              @bridge.object([
                ("venue_id", @bridge.get(v_selected, "id")),
                ("expected_revision", @bridge.get(v_selected, "revision")),
              ])
            } else {
              @bridge.object([
                (
                  "name",
                  @bridge.checked_call(
                    @bridge.get(v_name.val, "value"),
                    "trim",
                    [],
                  ),
                ),
              ])
            }
            let v_saved : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_write.val, [
                @bridge.value("bind-venue"),
                {
                  let object_14046 = @bridge.object([])
                  @bridge.put(
                    object_14046,
                    "application_id",
                    @bridge.get(v_app, "id"),
                  )
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_14046, v_binding,
                  ])
                  |> ignore
                  object_14046
                },
              ]),
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("program-notice"),
                ]),
                "scrollIntoView",
                [@bridge.object([("block", @bridge.value("nearest"))])],
              )
              |> ignore
              return @bridge.missing
            }
            let v_panel : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "getElementById",
              [
                @bridge.add(
                  @bridge.value("channels-"),
                  @bridge.get(v_app, "id"),
                ),
              ],
            )
            if @bridge.truth(v_panel) {
              @bridge.put(v_panel, "open", @bridge.value(true)) |> ignore
              @bridge.checked_call(v_panel, "scrollIntoView", [
                @bridge.object([("block", @bridge.value("nearest"))]),
              ])
              |> ignore
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      return v_form
    })
    v_exhibit_picker.val = @bridge.value((
      v_venue : @bridge.V,
      v_activity : @bridge.V,
    ) => {
      let v_content : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
      ])
      let v_kept : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.get(v_venue, "exhibit"), "activity_id"),
          @bridge.get(v_activity, "id"),
        ),
      )
      let v_panel : @bridge.V = @bridge.invoke(v_details.val, [
        if @bridge.truth(v_kept) {
          @bridge.add(
            @bridge.value("本店留展 · "),
            @bridge.get(v_activity, "title"),
          )
        } else {
          @bridge.value("选一件留展")
        },
        v_content,
      ])
      @bridge.put(
        v_panel,
        "id",
        @bridge.add(@bridge.value("exhibit-"), @bridge.get(v_activity, "id")),
      )
      |> ignore
      let v_stamp : @bridge.V = @bridge.object([
        ("application_id", @bridge.get(v_venue, "application_id")),
        ("venue_id", @bridge.get(v_venue, "id")),
        ("expected_revision", @bridge.get(v_venue, "revision")),
      ])
      let v_save : @bridge.V = @bridge.value((
        v_action : @bridge.V,
        arg_1 : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let v_fields : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.object([])
          })
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_write.val, [
              v_action,
              {
                let object_14810 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_14810, v_stamp,
                ])
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_14810, v_fields,
                ])
                |> ignore
                object_14810
              },
            ]),
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_result))) {
            @bridge.checked_call(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("program-notice"),
              ]),
              "scrollIntoView",
              [@bridge.object([("block", @bridge.value("nearest"))])],
            )
            |> ignore
            return @bridge.missing
          }
          let v_updated : @bridge.V = @bridge.checked_invoke(v__dollar.val, [
            @bridge.get(v_panel, "id"),
          ])
          if @bridge.truth(v_updated) {
            let v_archive : @bridge.V = @bridge.checked_call(
              v_updated,
              "closest",
              [@bridge.value(".earlier")],
            )
            if @bridge.truth(v_archive) {
              @bridge.put(v_archive, "open", @bridge.value(true)) |> ignore
            }
            @bridge.put(v_updated, "open", @bridge.value(true)) |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_updated, "querySelector", [
                @bridge.value("summary"),
              ]),
              "focus",
              [],
            )
            |> ignore
          }
          @bridge.missing
        })
      })
      @bridge.put(
        v_panel,
        "ontoggle",
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_events : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_panel, "open"))),
                  () => @bridge.get(v_content, "childElementCount"),
                ),
              ) {
              return @bridge.missing
            }
            let v_status : @bridge.V = @bridge.checked_invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value("正在查看作品…"),
            ])
            @bridge.checked_call(v_status, "setAttribute", [
              @bridge.value("role"),
              @bridge.value("status"),
            ])
            |> ignore
            @bridge.checked_call(v_content, "append", [v_status]) |> ignore
            let v_remove : @bridge.V = if @bridge.truth(v_kept) {
              @bridge.checked_invoke(v_button.val, [
                @bridge.value("撤下留展"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.invoke(@bridge.global("confirm"), [
                        @bridge.add(
                          @bridge.add(
                            @bridge.value("从「"),
                            @bridge.get(v_venue, "name"),
                          ),
                          @bridge.value(
                            "」撤下这件作品和关联分享？原作仍会保留。",
                          ),
                        ),
                      ]),
                    ) {
                    @bridge.invoke(v_save, [@bridge.value("clear-exhibit")])
                    |> ignore
                  }
                  @bridge.missing
                }),
              ])
            } else {
              @bridge.null_value
            }
            if @bridge.truth(v_remove) {
              @bridge.checked_call(v_content, "append", [v_remove]) |> ignore
            }
            let group_15526 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "allSettled", [
                @bridge.list([
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("../activities/"),
                        @bridge.get(v_activity, "id"),
                      ),
                      @bridge.value("/public"),
                    ),
                    @bridge.object([("credentials", @bridge.value("omit"))]),
                  ]),
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("../neighborhood/public"),
                    @bridge.object([("credentials", @bridge.value("omit"))]),
                  ]),
                ]),
              ]),
            )
            let v_gallery : @bridge.V = @bridge.get(group_15526, "0")
            let v_street : @bridge.V = @bridge.get(group_15526, "1")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_panel, "isConnected")),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_gallery, "status"),
                    @bridge.value("rejected"),
                  ),
                ),
              ) {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value("作品暂时无法加载。"),
              )
              |> ignore
              @bridge.checked_call(v_content, "append", [
                @bridge.checked_invoke(v_button.val, [
                  @bridge.value("重试"),
                  @bridge.value(() => {
                    @bridge.call(v_content, "replaceChildren", []) |> ignore
                    @bridge.call(v_panel, "ontoggle", []) |> ignore
                    @bridge.missing
                  }),
                ]),
              ])
              |> ignore
              return @bridge.missing
            }
            let v_works : @bridge.V = @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "exhibitedWorks"), [
                @bridge.get(v_gallery, "value"),
              ]),
              "filter",
              [
                @bridge.value((v_w : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_w, "retain"),
                      @bridge.value(true),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_works, "length"))),
              ) {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value("本期暂无允许跨期展出的作品"),
              )
              |> ignore
              return @bridge.missing
            }
            @bridge.checked_call(v_status, "remove", []) |> ignore
            let v_form : @bridge.V = @bridge.checked_invoke(v_node.val, [
              @bridge.value("form"),
              @bridge.missing,
              @bridge.value("venue-form"),
            ])
            let v_photo : @bridge.V = @bridge.checked_invoke(v_node.val, [
              @bridge.value("img"),
            ])
            @bridge.put(v_photo, "className", @bridge.value("exhibit-preview"))
            |> ignore
            @bridge.put(v_photo, "alt", @bridge.value("")) |> ignore
            let v_field : @bridge.V = @bridge.value((v_label : @bridge.V) => {
              let v_row : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("label"),
                v_label,
              ])
              let v_select : @bridge.V = @bridge.invoke(v_node.val, [
                @bridge.value("select"),
              ])
              @bridge.call(v_row, "append", [v_select]) |> ignore
              @bridge.call(v_form, "append", [v_row]) |> ignore
              return v_select
            })
            @bridge.checked_call(v_form, "append", [v_photo]) |> ignore
            let v_choice : @bridge.V = @bridge.checked_invoke(v_field, [
              @bridge.value("作品"),
            ])
            for item_16474 in @bridge.entries(v_works) {
              let v_work : @bridge.V = item_16474
              @bridge.checked_call(v_choice, "add", [
                @bridge.checked_construct(@bridge.global("Option"), [
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_work, "title"),
                      @bridge.value(" · "),
                    ),
                    @bridge.get(v_work, "display_name"),
                  ),
                  @bridge.get(v_work, "id"),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(v_kept, () => {
                  @bridge.checked_call(v_works, "some", [
                    @bridge.value((v_w : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_w, "id"),
                          @bridge.get(
                            @bridge.get(v_venue, "exhibit"),
                            "entry_id",
                          ),
                        ),
                      )
                    }),
                  ])
                }),
              ) {
              @bridge.put(
                v_choice,
                "value",
                @bridge.get(@bridge.get(v_venue, "exhibit"), "entry_id"),
              )
              |> ignore
            }
            let v_agenda : @bridge.V = @bridge.get(
              @bridge.get(v_street, "value"),
              "payload",
            )
            v_events.val = @bridge.checked_call(
              @bridge.alternative(@bridge.get(v_agenda, "events"), () => {
                @bridge.list([])
              }),
              "filter",
              [
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_e, "state"),
                          @bridge.value("published"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.invoke(@bridge.global("Number"), [
                              @bridge.get(v_e, "ends_ms"),
                            ]),
                            @bridge.invoke(@bridge.global("Number"), [
                              @bridge.get(
                                @bridge.get(v_gallery, "value"),
                                "server_ms",
                              ),
                            ]),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_e, "state"),
                            @bridge.value("ended"),
                          ),
                        ),
                        () => {
                          @bridge.method_if(
                            @bridge.get(v_agenda, "stories"),
                            "some",
                            [
                              @bridge.value((v_s : @bridge.V) => {
                                @bridge.and_then(
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_s, "event_id"),
                                      @bridge.get(v_e, "id"),
                                    ),
                                  ),
                                  () => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(v_s, "state"),
                                        @bridge.value("published"),
                                      ),
                                    )
                                  },
                                )
                              }),
                            ],
                          )
                        },
                      )
                    },
                  )
                }),
              ],
            )
            let v_meeting : @bridge.V = @bridge.checked_invoke(v_field, [
              @bridge.value("关联分享"),
            ])
            @bridge.checked_call(v_meeting, "add", [
              @bridge.checked_construct(@bridge.global("Option"), [
                @bridge.value("仅展示作品"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            for item_17020 in @bridge.entries(v_events.val) {
              let v_event : @bridge.V = item_17020
              @bridge.checked_call(v_meeting, "add", [
                @bridge.checked_construct(@bridge.global("Option"), [
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_event, "title"),
                      @bridge.value(" · "),
                    ),
                    @bridge.get(v_event, "location"),
                  ),
                  @bridge.get(v_event, "id"),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(v_kept, () => {
                  @bridge.checked_call(v_events.val, "some", [
                    @bridge.value((v_e : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_e, "id"),
                          @bridge.get(
                            @bridge.get(v_venue, "exhibit"),
                            "event_id",
                          ),
                        ),
                      )
                    }),
                  ])
                }),
              ) {
              @bridge.put(
                v_meeting,
                "value",
                @bridge.get(@bridge.get(v_venue, "exhibit"), "event_id"),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_events.val, "length")),
                ),
              ) {
              @bridge.put(
                @bridge.get(v_meeting, "parentElement"),
                "hidden",
                @bridge.value(true),
              )
              |> ignore
            }
            let v_preview : @bridge.V = @bridge.value(() => {
              let v_work : @bridge.V = @bridge.call(v_works, "find", [
                @bridge.value((v_w : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_w, "id"),
                      @bridge.get(v_choice, "value"),
                    ),
                  )
                }),
              ])
              @bridge.put(v_photo, "alt", @bridge.get(v_work, "title"))
              |> ignore
              @bridge.put(
                v_photo,
                "src",
                @bridge.add(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("./api/activities/"),
                        @bridge.get(v_activity, "id"),
                      ),
                      @bridge.value("/images/"),
                    ),
                    @bridge.get(v_work, "generation_id"),
                  ),
                  @bridge.value("/thumb"),
                ),
              )
              |> ignore
              @bridge.missing
            })
            @bridge.put(
              v_choice,
              "onchange",
              @bridge.value(() => {
                @bridge.put(v_meeting, "value", @bridge.value("")) |> ignore
                @bridge.invoke(v_preview, []) |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.checked_invoke(v_preview, []) |> ignore
            let v_submit : @bridge.V = @bridge.checked_invoke(v_node.val, [
              @bridge.value("button"),
              if @bridge.truth(v_kept) {
                @bridge.value("更新留展")
              } else if @bridge.truth(@bridge.get(v_venue, "exhibit")) {
                @bridge.value("替换本店留展")
              } else {
                @bridge.value("留在本店")
              },
              @bridge.value("secondary"),
            ])
            @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
            @bridge.checked_call(v_form, "append", [v_submit]) |> ignore
            @bridge.put(
              v_form,
              "onsubmit",
              @bridge.value((v_e : @bridge.V) => {
                @bridge.call(v_e, "preventDefault", []) |> ignore
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(!@bridge.truth(v_agenda)),
                        () => v_kept,
                      ),
                      () => {
                        @bridge.get(@bridge.get(v_venue, "exhibit"), "event_id")
                      },
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.invoke(v_save, [
                  @bridge.value("set-exhibit"),
                  @bridge.object([
                    ("activity_id", @bridge.get(v_activity, "id")),
                    ("entry_id", @bridge.get(v_choice, "value")),
                    ("event_id", @bridge.get(v_meeting, "value")),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_agenda))) {
              @bridge.checked_call(v_content, "append", [
                @bridge.checked_invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "分享暂未连接，请重新打开后重试。",
                  ),
                ]),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(v_kept, () => {
                    @bridge.get(@bridge.get(v_venue, "exhibit"), "event_id")
                  }),
                ) {
                @bridge.checked_call(v_submit, "remove", []) |> ignore
              }
              @bridge.checked_call(v_content, "append", [
                @bridge.checked_invoke(v_button.val, [
                  @bridge.value("重试"),
                  @bridge.value(() => {
                    @bridge.call(v_content, "replaceChildren", []) |> ignore
                    @bridge.call(v_panel, "ontoggle", []) |> ignore
                    @bridge.missing
                  }),
                ]),
              ])
              |> ignore
            }
            @bridge.checked_call(v_content, "append", [v_form]) |> ignore
            if @bridge.truth(v_remove) {
              @bridge.checked_call(v_content, "append", [v_remove]) |> ignore
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      return v_panel
    })
    v_channels_for.val = @bridge.value((v_app : @bridge.V) => {
      let v_venue : @bridge.V = @bridge.method_if(
        @bridge.get(v_state.val, "venues"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "application_id"),
                @bridge.get(v_app, "id"),
              ),
            )
          }),
        ],
      )
      let v_series : @bridge.V = @bridge.add(
        @bridge.value("series="),
        @bridge.invoke(@bridge.global("encodeURIComponent"), [
          @bridge.get(v_app, "id"),
        ]),
      )
      let v_key : @bridge.V = if @bridge.truth(v_venue) {
        @bridge.add(
          @bridge.value("venue="),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.get(v_venue, "id"),
          ]),
        )
      } else {
        v_series
      }
      let v_content : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
      ])
      let v_links : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.missing,
        @bridge.value("actions"),
      ])
      let v_anchor : @bridge.V = @bridge.value((
        v_title : @bridge.V,
        v_href : @bridge.V,
      ) => {
        let v_link : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("a"),
          v_title,
          @bridge.value("text-button"),
        ])
        @bridge.put(v_link, "href", v_href) |> ignore
        @bridge.call(v_links, "append", [v_link]) |> ignore
        return v_link
      })
      let v_shop : @bridge.V = @bridge.invoke(v_anchor, [
        if @bridge.truth(v_venue) {
          @bridge.value("常驻入口")
        } else {
          @bridge.value("系列入口")
        },
        @bridge.add(
          @bridge.add(@bridge.value("./coffee-contest.html?"), v_key),
          @bridge.value("&source=merchant"),
        ),
      ])
      @bridge.invoke(v_anchor, [
        @bridge.value("现场大屏"),
        @bridge.add(@bridge.value("/disp/?"), v_key),
      ])
      |> ignore
      @bridge.invoke(v_anchor, [
        @bridge.value("咖啡亭"),
        @bridge.add(
          @bridge.value("./?view=living-room&place=cafe&community=0&"),
          v_key,
        ),
      ])
      |> ignore
      let v_panel : @bridge.V = @bridge.invoke(v_details.val, [
        if @bridge.truth(v_venue) {
          @bridge.add(@bridge.value("店码 · "), @bridge.get(v_venue, "name"))
        } else {
          @bridge.value("现场入口")
        },
        v_content,
      ])
      @bridge.put(
        v_panel,
        "id",
        @bridge.add(@bridge.value("channels-"), @bridge.get(v_app, "id")),
      )
      |> ignore
      if @bridge.truth(v_venue) {
        @bridge.invoke(v_anchor, [
          @bridge.value("原系列"),
          @bridge.add(
            @bridge.add(@bridge.value("./coffee-contest.html?"), v_series),
            @bridge.value("&source=merchant"),
          ),
        ])
        |> ignore
        let v_download : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("a"),
          @bridge.missing,
          @bridge.value("venue-qr"),
        ])
        @bridge.put(
          v_download,
          "download",
          @bridge.add(
            @bridge.get(v_venue, "name"),
            @bridge.value("-常驻码.png"),
          ),
        )
        |> ignore
        @bridge.put(
          v_panel,
          "ontoggle",
          @bridge.value(() => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_panel, "open")),
                      ),
                      () => @bridge.get(v_download, "href"),
                    ),
                    () => {
                      @bridge.get(@bridge.get(v_download, "dataset"), "loading")
                    },
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.put(
                @bridge.get(v_download, "dataset"),
                "loading",
                @bridge.value("1"),
              )
              |> ignore
              {
                defer @bridge.remove(
                    @bridge.get(v_download, "dataset"),
                    "loading",
                  )
                  |> ignore
                match
                  @bridge.attempt_async(() => {
                    let v_code : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "shopCode"),
                        [@bridge.get(v_shop, "href")],
                      ),
                    )
                    @bridge.put(
                      v_download,
                      "href",
                      @bridge.checked_call(v_code, "toDataURL", [
                        @bridge.value("image/png"),
                      ]),
                    )
                    |> ignore
                    @bridge.checked_call(v_download, "replaceChildren", [
                      v_code,
                      @bridge.checked_invoke(v_node.val, [
                        @bridge.value("span"),
                        @bridge.value("下载店码"),
                      ]),
                    ])
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) =>
                    @bridge.put(
                      v_download,
                      "textContent",
                      @bridge.value("二维码未生成，请重新展开"),
                    )
                    |> ignore
                }
              }
              @bridge.missing
            })
          }),
        )
        |> ignore
        @bridge.call(v_content, "append", [v_download]) |> ignore
      } else if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_app, "actor"), v_actor.val),
            ),
            () => {
              @bridge.call(@bridge.get(v_state.val, "activities"), "some", [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_row, "application_id"),
                        @bridge.get(v_app, "id"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_row, "status"),
                          @bridge.value("published"),
                        ),
                      )
                    },
                  )
                }),
              ])
            },
          ),
        ) {
        @bridge.call(v_content, "append", [
          @bridge.invoke(v_venue_controls.val, [v_app]),
        ])
        |> ignore
      }
      @bridge.call(v_content, "append", [v_links]) |> ignore
      return v_panel
    })
    v_render_activities.val = @bridge.value(() => {
      let v_activities : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_venues : Ref[@bridge.V] = Ref(@bridge.missing)
      v_activities.val = @bridge.get(v_state.val, "activities")
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("activities-section")]),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_activities.val, "length"))),
      )
      |> ignore
      v_venues.val = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(
          @bridge.call(
            @bridge.alternative(@bridge.get(v_state.val, "venues"), () => {
              @bridge.list([])
            }),
            "filter",
            [@bridge.value((v_v : @bridge.V) => @bridge.get(v_v, "revision"))],
          ),
          "map",
          [
            @bridge.value((v_v : @bridge.V) => {
              @bridge.list([@bridge.get(v_v, "application_id"), v_v])
            }),
          ],
        ),
      ])
      let v_current : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_state.val, "applications"), "map", [
          @bridge.value((v_app : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_app, "id"),
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "currentRound"), [
                  v_state.val,
                  @bridge.get(v_app, "id"),
                ]),
                "id",
              ),
            ])
          }),
        ]),
      ])
      let v_pinned : @bridge.V = @bridge.list([])
      let v_pending : @bridge.V = @bridge.list([])
      let v_live : @bridge.V = @bridge.list([])
      let v_history : @bridge.V = @bridge.list([])
      let v_archive : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.missing,
        @bridge.value("program-cards"),
      ])
      let v_earlier : @bridge.V = @bridge.invoke(v_details.val, [
        @bridge.value("往期活动"),
        v_archive,
      ])
      @bridge.put(
        v_earlier,
        "open",
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("activity-list")]),
            "querySelector",
            [@bridge.value(".earlier[open]")],
          ),
        ]),
      )
      |> ignore
      @bridge.put(v_earlier, "className", @bridge.value("earlier")) |> ignore
      let mut v_renew : @bridge.V = @bridge.null_value
      for item_20600 in @bridge.entries(v_activities.val) {
        let v_activity : @bridge.V = item_20600
        let v_venue : @bridge.V = @bridge.call(v_venues.val, "get", [
          @bridge.get(v_activity, "application_id"),
        ])
        let v_kept : @bridge.V = @bridge.and_then(
          @bridge.get(v_activity, "may_manage"),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_venue, "exhibit"), "activity_id"),
                @bridge.get(v_activity, "id"),
              ),
            )
          },
        )
        let v_card : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("article"),
          @bridge.missing,
          @bridge.value("program-card"),
        ])
        @bridge.put(
          v_card,
          "id",
          @bridge.value(
            "activity-" + @bridge.text(@bridge.get(v_activity, "id")) + "",
          ),
        )
        |> ignore
        @bridge.call(v_card, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("h3"),
            @bridge.get(v_activity, "title"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.alternative(
              @bridge.get(
                v_activity_states.val,
                @bridge.text(@bridge.get(v_activity, "status")),
              ),
              () => @bridge.get(v_activity, "status"),
            ),
            @bridge.value("state"),
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_activity, "lesson")) {
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_details.val, [
              @bridge.value("本期尝试"),
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.get(v_activity, "lesson"),
              ]),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_activity, "reason"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_activity, "status"),
                  @bridge.value("published"),
                ),
              )
            }),
          ) {
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.get(v_activity, "reason"),
            ]),
          ])
          |> ignore
        }
        let v_actions : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.missing,
          @bridge.value("actions"),
        ])
        @bridge.call(v_card, "append", [v_actions]) |> ignore
        if @bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("published"), @bridge.value("paused")]),
              "includes",
              [@bridge.get(v_activity, "status")],
            ),
          ) {
          let v_link : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("a"),
            @bridge.value("打开活动"),
            @bridge.value("secondary"),
          ])
          @bridge.put(
            v_link,
            "href",
            @bridge.value(
              "coffee-contest.html?activity=" +
              @bridge.text(
                @bridge.invoke(@bridge.global("encodeURIComponent"), [
                  @bridge.get(v_activity, "id"),
                ]),
              ) +
              "&source=merchant",
            ),
          )
          |> ignore
          @bridge.call(v_actions, "append", [v_link]) |> ignore
          if @bridge.truth(@bridge.get(v_activity, "may_manage")) {
            let v_manage : @bridge.V = @bridge.invoke(v_node.val, [
              @bridge.value("a"),
              @bridge.value("审核作品"),
              @bridge.value("text-button"),
            ])
            @bridge.put(
              v_manage,
              "href",
              @bridge.value(
                "" + @bridge.text(@bridge.get(v_link, "href")) + "#moderation",
              ),
            )
            |> ignore
            @bridge.call(v_actions, "append", [v_manage]) |> ignore
          }
        }
        if @bridge.truth(@bridge.get(v_activity, "may_manage")) {
          let v_binding : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_activity, "status"),
                  @bridge.value("ready"),
                ),
              ),
            ) {
            let v_preview : @bridge.V = @bridge.invoke(v_node.val, [
              @bridge.value("a"),
              @bridge.value("预览活动"),
              @bridge.value("secondary"),
            ])
            @bridge.put(
              v_preview,
              "href",
              @bridge.add(
                @bridge.value("./coffee-contest.html?activity="),
                @bridge.invoke(@bridge.global("encodeURIComponent"), [
                  @bridge.get(v_activity, "id"),
                ]),
              ),
            )
            |> ignore
            @bridge.call(v_actions, "append", [v_preview]) |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_activity, "status"),
                  @bridge.value("failed"),
                ),
              ),
            ) {
            @bridge.call(v_actions, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("重试准备"),
                @bridge.value(() => {
                  @bridge.invoke(v_write.val, [
                    @bridge.value("retry-activity"),
                    @bridge.object([
                      ("activity_id", @bridge.get(v_activity, "id")),
                    ]),
                  ])
                }),
                @bridge.value(true),
              ]),
            ])
            |> ignore
          }
          let v_source_application : @bridge.V = @bridge.call(
            @bridge.get(v_state.val, "applications"),
            "find",
            [
              @bridge.value((v_app : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_app, "id"),
                    @bridge.get(v_activity, "application_id"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_activity, "status"),
                    @bridge.value("ready"),
                  ),
                ),
                () => {
                  @bridge.or_else(@bridge.get(v_activity, "may_publish"), () => {
                    @bridge.alternative(
                      @bridge.get(@bridge.get(v_state.val, "viewer"), "owner"),
                      () => {
                        @bridge.get(
                          @bridge.get(v_source_application, "grant"),
                          "allow_publish",
                        )
                      },
                    )
                  })
                },
              ),
            ) {
            @bridge.call(v_actions, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("核对并发布"),
                @bridge.value(() => {
                  ({
                    v_publish_activity.val = v_activity
                    v_publish_activity.val
                  })
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("publish-preview"),
                    ]),
                    "replaceChildren",
                    [
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h3"),
                        @bridge.get(v_activity, "title"),
                      ]),
                      @bridge.invoke(v_node.val, [
                        @bridge.value("p"),
                        @bridge.get(v_activity, "topic"),
                      ]),
                      @bridge.invoke(v_facts.val, [
                        @bridge.invoke(v_launch_preview_rows.val, [v_activity]),
                      ]),
                    ],
                  )
                  |> ignore
                  @bridge.invoke(v_notify.val, [
                    @bridge.value(""),
                    @bridge.value(false),
                    @bridge.value("publish-notice"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("publish-dialog"),
                    ]),
                    "showModal",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_set_busy.val, []) |> ignore
                  @bridge.invoke(v_fit_dialog.val, []) |> ignore
                  @bridge.missing
                }),
                @bridge.value(true),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.invoke(@bridge.get(bindings, "renewalSource"), [
                v_state.val,
                v_activity,
              ]),
            ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_requested_round.val,
                    @bridge.get(v_activity, "id"),
                  ),
                ),
              ) {
              ({
                v_renew = @bridge.value(() => {
                  @bridge.invoke(v_open_launch.val, [
                    v_source_application, v_activity,
                  ])
                })
                v_renew
              })
              |> ignore
            }
            @bridge.call(v_actions, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("筹备下一期"),
                @bridge.value(() => {
                  @bridge.invoke(v_open_launch.val, [
                    v_source_application, v_activity,
                  ])
                }),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(v_venue, () => {
                @bridge.alternative(v_kept, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_activity, "status"),
                      @bridge.value("published"),
                    ),
                  )
                })
              }),
            ) {
            let v_picker : @bridge.V = @bridge.invoke(v_exhibit_picker.val, [
              v_venue, v_activity,
            ])
            if @bridge.truth(v_kept) {
              @bridge.put(v_picker, "open", @bridge.value(true)) |> ignore
              @bridge.call(@bridge.get(v_card, "classList"), "add", [
                @bridge.value("is-kept"),
              ])
              |> ignore
              @bridge.put(
                @bridge.call(v_card, "querySelector", [@bridge.value("h3")]),
                "textContent",
                @bridge.get(v_venue, "name"),
              )
              |> ignore
              @bridge.call(v_actions, "before", [v_picker]) |> ignore
            } else {
              @bridge.call(v_card, "append", [v_picker]) |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(v_source_application, () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_current, "get", [
                      @bridge.get(v_activity, "application_id"),
                    ]),
                    @bridge.get(v_activity, "id"),
                  ),
                )
              }),
            ) {
            @bridge.call(v_card, "append", [
              @bridge.invoke(v_channels_for.val, [v_source_application]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_activity, "status"),
                  @bridge.value("paused"),
                ),
              ),
            ) {
            @bridge.call(v_actions, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("恢复活动"),
                @bridge.value(() => {
                  @bridge.invoke(v_write.val, [
                    @bridge.value("resume-activity"),
                    @bridge.object([
                      ("activity_id", @bridge.get(v_activity, "id")),
                    ]),
                  ])
                }),
                @bridge.value(true),
              ]),
            ])
            |> ignore
          }
          let v_settings : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("div"),
          ])
          @bridge.call(v_settings, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(
                "本期上限 " +
                @bridge.text(@bridge.get(v_activity, "event_quota")) +
                " 次生成 · 每人 " +
                @bridge.text(@bridge.get(v_activity, "participant_quota")) +
                " 次",
              ),
              @bridge.value("fine-print"),
            ]),
          ])
          |> ignore
          v_binding.val = @bridge.alternative(
            @bridge.get(v_activity, "binding"),
            () => @bridge.object([]),
          )
          let v_rows : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value("策展书"),
              @bridge.get(v_binding.val, "book_id"),
            ]),
            @bridge.list([
              @bridge.value("策展 profile"),
              @bridge.alternative(
                @bridge.get(v_binding.val, "curator_profile"),
                () => @bridge.get(v_binding.val, "profile_id"),
              ),
            ]),
            @bridge.list([
              @bridge.value("工作流"),
              @bridge.get(v_binding.val, "workflow_id"),
            ]),
            @bridge.list([
              @bridge.value("版本"),
              @bridge.get(v_binding.val, "workflow_version"),
            ]),
          ])
          if @bridge.truth(
              @bridge.call(v_rows, "some", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_23785 : @bridge.V = arg_0
                  let v_value : @bridge.V = @bridge.get(group_23785, "1")
                  return v_value
                }),
              ]),
            ) {
            @bridge.call(v_settings, "append", [
              @bridge.invoke(v_facts.val, [v_rows]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_activity, "status"),
                  @bridge.value("published"),
                ),
              ),
            ) {
            @bridge.call(v_settings, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("暂停活动"),
                @bridge.value(() => {
                  @bridge.invoke(v_write.val, [
                    @bridge.value("pause-activity"),
                    @bridge.object([
                      ("activity_id", @bridge.get(v_activity, "id")),
                    ]),
                  ])
                }),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_details.val, [
              @bridge.value("策展与资源"),
              v_settings,
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_actions, "children"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_actions, "remove", []) |> ignore
        }
        if @bridge.truth(v_kept) {
          @bridge.call(v_pinned, "push", [v_card]) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(@bridge.get(v_activity, "may_manage"), () => {
              @bridge.call(
                @bridge.list([@bridge.value("failed"), @bridge.value("ready")]),
                "includes",
                [@bridge.get(v_activity, "status")],
              )
            }),
          ) {
          @bridge.call(v_pending, "push", [v_card]) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_current, "get", [
                    @bridge.get(v_activity, "application_id"),
                  ]),
                  @bridge.get(v_activity, "id"),
                ),
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_activity, "status"),
                      @bridge.value("revoked"),
                    ),
                  ),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_activity, "status"),
                          @bridge.value("published"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_activity, "awards_ms"),
                            @bridge.get(v_state.val, "server_ms"),
                            "<",
                          ),
                        )
                      },
                    )
                  },
                )
              },
            ),
          ) {
          @bridge.call(v_history, "push", [v_card]) |> ignore
        } else {
          @bridge.call(v_live, "push", [v_card]) |> ignore
        }
      }
      @bridge.call(
        v_archive,
        "append",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_history]),
        ]),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("activity-list")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_pinned]),
          @bridge.call(@bridge.global("Array"), "from", [v_pending]),
          @bridge.call(@bridge.global("Array"), "from", [v_live]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(@bridge.get(v_history, "length")) {
              @bridge.list([v_earlier])
            } else {
              @bridge.list([])
            },
          ]),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.and_then(v_requested_round.val, () => v_actor.val),
        ) {
        let v_previous : @bridge.V = v_requested_round.val
        ({
          v_requested_round.val = @bridge.null_value
          v_requested_round.val
        })
        |> ignore
        if @bridge.truth(v_renew) {
          @bridge.invoke(v_renew, []) |> ignore
        } else {
          @bridge.invoke(v_notify.val, [
            @bridge.value(
              "当前无法续办，请核对企划授权和期次。",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.method_if(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.add(@bridge.value("activity-"), v_previous),
            ]),
            "scrollIntoView",
            [@bridge.object([("block", @bridge.value("center"))])],
          )
          |> ignore
        }
      }
      @bridge.missing
    })
    v_set_busy.val = @bridge.value(() => {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
        "disabled",
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state.val)), () => {
          v_writing.val
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value(".program-cards button"),
        ]),
        "forEach",
        [
          @bridge.value((v_control : @bridge.V) => {
            @bridge.put(v_control, "disabled", v_writing.val)
          }),
        ],
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-launch-application]"),
        ]),
        "forEach",
        [
          @bridge.value((v_control : @bridge.V) => {
            let v_app : @bridge.V = @bridge.method_if(
              @bridge.get(v_state.val, "applications"),
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      @bridge.get(
                        @bridge.get(v_control, "dataset"),
                        "launchApplication",
                      ),
                    ),
                  )
                }),
              ],
            )
            let v_availability : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "launchAvailability"),
              [
                v_app,
                @bridge.alternative(@bridge.get(v_state.val, "server_ms"), () => {
                  @bridge.call(@bridge.global("Date"), "now", [])
                }),
              ],
            )
            @bridge.put(
              v_control,
              "disabled",
              @bridge.alternative(v_writing.val, () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_availability, "allowed")),
                )
              }),
            )
            |> ignore
            @bridge.put(
              v_control,
              "textContent",
              if @bridge.truth(@bridge.get(v_availability, "allowed")) {
                @bridge.value("填写活动落地书")
              } else {
                @bridge.get(v_availability, "reason")
              },
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      for
        item_25418 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-form"),
            @bridge.value("review-form"),
            @bridge.value("revoke-form"),
            @bridge.value("publish-form"),
          ]),
        ) {
        let v_id : @bridge.V = item_25418
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [v_id]),
            "querySelectorAll",
            [@bridge.value("input,textarea,select,button")],
          ),
          "forEach",
          [
            @bridge.value((v_control : @bridge.V) => {
              @bridge.put(v_control, "disabled", v_writing.val)
            }),
          ],
        )
        |> ignore
      }
      let v_current_publication : @bridge.V = @bridge.method_if(
        @bridge.get(v_state.val, "activities"),
        "find",
        [
          @bridge.value((v_activity : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_activity, "id"),
                @bridge.get(v_publish_activity.val, "id"),
              ),
            )
          }),
        ],
      )
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("confirm-publish")]),
        "disabled",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(v_writing.val, () => {
              @bridge.value(!@bridge.truth(v_current_publication))
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_current_publication, "status"),
                  @bridge.value("ready"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_current_publication, "may_publish"),
                @bridge.value(false),
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.call(
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("launch-form")]),
          "querySelectorAll",
          [@bridge.value("input,textarea,select")],
        ),
        "forEach",
        [
          @bridge.value((v_control : @bridge.V) => {
            @bridge.put(
              v_control,
              "disabled",
              @bridge.alternative(v_writing.val, () => {
                @bridge.get(v_launch_intent.val, "pending")
              }),
            )
          }),
        ],
      )
      |> ignore
      for
        item_25977 in @bridge.entries(
          @bridge.list([
            @bridge.value("launch-next"),
            @bridge.value("launch-back"),
          ]),
        ) {
        let v_id : @bridge.V = item_25977
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "disabled",
          @bridge.alternative(v_writing.val, () => {
            @bridge.get(v_launch_intent.val, "pending")
          }),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-create")]),
        "disabled",
        v_writing.val,
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-create")]),
        "textContent",
        if @bridge.truth(v_writing.val) {
          @bridge.value("正在生成…")
        } else if @bridge.truth(@bridge.get(v_launch_intent.val, "pending")) {
          @bridge.value("重试生成活动")
        } else {
          @bridge.value("确认生成活动")
        },
      )
      |> ignore
      for
        item_26207 in @bridge.entries(
          @bridge.list([
            @bridge.value("review-dialog"),
            @bridge.value("revoke-dialog"),
            @bridge.value("publish-dialog"),
          ]),
        ) {
        let v_id : @bridge.V = item_26207
        @bridge.put(
          @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "querySelector", [
            @bridge.value(".dialog-close"),
          ]),
          "disabled",
          v_writing.val,
        )
        |> ignore
      }
      @bridge.missing
    })
    v_write.val = @bridge.value((
      v_action : @bridge.V,
      v_payload : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_target : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("program-notice")
        })
        if @bridge.truth(v_writing.val) {
          return @bridge.null_value
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
          @bridge.checked_call(v_auth.val, "open", []) |> ignore
          return @bridge.null_value
        }
        ({
          v_writing.val = @bridge.value(true)
          v_writing.val
        })
        |> ignore
        @bridge.checked_invoke(v_set_busy.val, []) |> ignore
        @bridge.checked_invoke(v_notify.val, [
          @bridge.value(""),
          @bridge.value(false),
          v_target,
        ])
        |> ignore
        {
          defer {
            ({
              v_writing.val = @bridge.value(false)
              v_writing.val
            })
            |> ignore
            @bridge.checked_invoke(v_set_busy.val, []) |> ignore
          }
          match
            @bridge.attempt_async(() => {
              let v_value : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("actions"),
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    (
                      "headers",
                      @bridge.object([
                        ("Content-Type", @bridge.value("application/json")),
                      ]),
                    ),
                    (
                      "body",
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            ("action", v_action),
                            ("payload", v_payload),
                            ("expected_actor_id", v_actor.val),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              ({
                v_writing.val = @bridge.value(false)
                v_writing.val
              })
              |> ignore
              @bridge.checked_invoke(v_render.val, [v_value]) |> ignore
              @bridge.checked_invoke(v_notify.val, [
                @bridge.value("已保存。"),
                @bridge.value(false),
                v_target,
              ])
              |> ignore
              return Some(v_value)
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_notify.val, [
                @bridge.get(v_error, "message"),
                @bridge.value(true),
                v_target,
              ])
              |> ignore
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
                          @bridge.get(v_error, "code"),
                          @bridge.value("identity_changed"),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.checked_invoke(v_clear_private.val, []) |> ignore
                ({
                  v_actor.val = @bridge.value("")
                  v_actor.val
                })
                |> ignore
                ({
                  v_state.val = @bridge.null_value
                  v_state.val
                })
                |> ignore
                ({
                  v_epoch.val = @bridge.add(v_epoch.val, @bridge.value(1))
                  v_epoch.val
                })
                |> ignore
                @bridge.checked_invoke(@bridge.global("setTimeout"), [
                  v_refresh.val,
                  @bridge.value(0),
                ])
                |> ignore
              }
              return @bridge.null_value
            }
          }
        }
        @bridge.missing
      })
    })
    v_refresh.val = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(v_refreshing.val, () => v_writing.val),
          ) {
          return @bridge.missing
        }
        ({
          v_refreshing.val = @bridge.value(true)
          v_refreshing.val
        })
        |> ignore
        let v_current_epoch : @bridge.V = v_epoch.val
        {
          defer ({
              v_refreshing.val = @bridge.value(false)
              v_refreshing.val
            })
            |> ignore
          match
            @bridge.attempt_async(() => {
              let mut v_value : @bridge.V = @bridge.missing
              match
                @bridge.attempt_async(() => {
                  ({
                    v_value = @bridge.resolve(
                      @bridge.checked_invoke(v_request.val, [
                        @bridge.value("mine"),
                      ]),
                    )
                    v_value
                  })
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_error, "status"),
                          @bridge.value(401),
                        ),
                      ),
                    ) {
                    return Some(@bridge.invalid(v_error))
                  }
                  ({
                    v_value = @bridge.resolve(
                      @bridge.checked_invoke(v_request.val, [
                        @bridge.value("public"),
                      ]),
                    )
                    v_value
                  })
                  |> ignore
                }
              }
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current_epoch, v_epoch.val)),
                ) {
                @bridge.checked_invoke(v_render.val, [v_value]) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_invoke(v__dollar.val, [
                              @bridge.value("program-notice"),
                            ]),
                            "dataset",
                          ),
                          "source",
                        ),
                        @bridge.value("refresh"),
                      ),
                    ),
                  ) {
                  @bridge.checked_invoke(v_notify.val, [@bridge.value("")])
                  |> ignore
                }
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_notify.val, [
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.put(
                @bridge.get(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("program-notice"),
                  ]),
                  "dataset",
                ),
                "source",
                @bridge.value("refresh"),
              )
              |> ignore
            }
          }
        }
        @bridge.missing
      })
    })
    v_show_app_step.val = @bridge.value((v_step : @bridge.V) => {
      ({
        v_app_step.val = v_step
        v_app_step.val
      })
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-app-step]"),
        ]),
        "forEach",
        [
          @bridge.value((v_el : @bridge.V) => {
            @bridge.put(
              v_el,
              "hidden",
              @bridge.value(
                !@bridge.equal(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(@bridge.get(v_el, "dataset"), "appStep"),
                  ]),
                  v_step,
                ),
              ),
            )
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [
          @bridge.value("application-editor-title"),
        ]),
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(
              @bridge.list([
                @bridge.value("活动想法"),
                @bridge.value("企划与奖品"),
                @bridge.value("资源与联络"),
              ]),
              @bridge.text(v_step),
            ),
          ) +
          " · " +
          @bridge.text(@bridge.add(v_step, @bridge.value(1))) +
          "/3",
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-back")]),
        "hidden",
        @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-next")]),
        "hidden",
        @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-submit")]),
        "hidden",
        @bridge.value(!@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.missing
    })
    v_edit_application.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_app : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.null_value)
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_editor_dirty.val, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_app, "id"),
                  @bridge.get(v_editor.val, "id"),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(@bridge.global("confirm"), [
                    @bridge.value(
                      "当前企划尚未保存，放弃本次修改？",
                    ),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      ({
        v_editor.val = @bridge.object([
          (
            "id",
            @bridge.alternative(@bridge.get(v_app, "id"), () => {
              @bridge.value("")
            }),
          ),
          (
            "revision",
            @bridge.alternative(@bridge.get(v_app, "revision"), () => {
              @bridge.value(0)
            }),
          ),
          ("intent", @bridge.call(@bridge.global("crypto"), "randomUUID", [])),
        ])
        v_editor.val
      })
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("application-form")]),
        "reset",
        [],
      )
      |> ignore
      for
        item_28123 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_app_fields.val]),
        ) {
        let group_28133 : @bridge.V = item_28123
        let v_key : @bridge.V = @bridge.get(group_28133, "0")
        let v_id : @bridge.V = @bridge.get(group_28133, "1")
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "value",
          @bridge.or_else(@bridge.get(v_app, @bridge.text(v_key)), () => {
            @bridge.value("")
          }),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-instances")]),
        "value",
        @bridge.alternative(@bridge.get(v_app, "requested_instances"), () => {
          @bridge.value(1)
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-total")]),
        "value",
        @bridge.alternative(@bridge.get(v_app, "requested_total_quota"), () => {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(40),
            @bridge.alternative(
              @bridge.get(
                @bridge.get(v_state.val, "template"),
                "max_total_quota",
              ),
              () => @bridge.value(40),
            ),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-person")]),
        "value",
        @bridge.alternative(@bridge.get(v_app, "requested_participant_quota"), () => {
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(3),
            @bridge.alternative(
              @bridge.get(
                @bridge.get(v_state.val, "template"),
                "max_participant_quota",
              ),
              () => @bridge.value(3),
            ),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-cash")]),
        "value",
        @bridge.or_else(@bridge.get(v_app, "cash_budget_cny"), () => {
          @bridge.value(0)
        }),
      )
      |> ignore
      ({
        v_editor_dirty.val = @bridge.value(false)
        v_editor_dirty.val
      })
      |> ignore
      @bridge.invoke(v_show_app_step.val, [@bridge.value(0)]) |> ignore
      @bridge.invoke(v_notify.val, [
        @bridge.value(""),
        @bridge.value(false),
        @bridge.value("application-notice"),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
        "hidden",
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-editor")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
        "scrollIntoView",
        [@bridge.object([("block", @bridge.value("start"))])],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("app-title")]),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
      @bridge.missing
    })
    v_app_values.val = @bridge.value(() => {
      return @bridge.call(@bridge.global("Object"), "fromEntries", [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "entries", [v_app_fields.val]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_28866 : @bridge.V = arg_0
              let v_key : @bridge.V = @bridge.get(group_28866, "0")
              let v_id : @bridge.V = @bridge.get(group_28866, "1")
              @bridge.list([
                v_key,
                @bridge.get(@bridge.invoke(v__dollar.val, [v_id]), "value"),
              ])
            }),
          ],
        ),
      ])
    })
    v_show_error.val = @bridge.value((v_error : @bridge.V, v_target : @bridge.V) => {
      let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.invoke(v_notify.val, [
        @bridge.get(v_error, "message"),
        @bridge.value(true),
        v_target,
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_error, "field"))),
        ) {
        return @bridge.missing
      }
      v_field.val = @bridge.invoke(v__dollar.val, [
        @bridge.get(v_error, "field"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_field.val))) {
        return @bridge.missing
      }
      let v_app : @bridge.V = @bridge.call(v_field.val, "closest", [
        @bridge.value("[data-app-step]"),
      ])
      let v_launch : @bridge.V = @bridge.call(v_field.val, "closest", [
        @bridge.value("[data-launch-step]"),
      ])
      if @bridge.truth(v_app) {
        @bridge.invoke(v_show_app_step.val, [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(@bridge.get(v_app, "dataset"), "appStep"),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(v_launch) {
        @bridge.invoke(v_show_launch_step.val, [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(@bridge.get(v_launch, "dataset"), "launchStep"),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_field.val, "focus", []) |> ignore
      @bridge.missing
    })
    v_save_application.val = @bridge.value((v_submit : @bridge.V) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_payload : @bridge.V = @bridge.checked_invoke(
              v_application_payload.val,
              [
                @bridge.checked_invoke(v_app_values.val, []),
                v_editor.val,
                v_submit,
              ],
            )
            let v_value : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_write.val, [
                @bridge.value("save-application"),
                v_payload,
                @bridge.value("application-notice"),
              ]),
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
              return Some(@bridge.missing)
            }
            let v_saved : @bridge.V = @bridge.checked_call(
              @bridge.get(v_value, "applications"),
              "find",
              [
                @bridge.value((v_app : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_app, "id"),
                      @bridge.alternative(
                        @bridge.get(v_value, "application_id"),
                        () => @bridge.get(v_editor.val, "id"),
                      ),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "草稿已保存，请从企划列表重新打开。",
                    ),
                  ]),
                ),
              )
            }
            @bridge.put(v_editor.val, "id", @bridge.get(v_saved, "id"))
            |> ignore
            @bridge.put(
              v_editor.val,
              "revision",
              @bridge.get(v_saved, "revision"),
            )
            |> ignore
            ({
              v_editor_dirty.val = @bridge.value(false)
              v_editor_dirty.val
            })
            |> ignore
            if @bridge.truth(v_submit) {
              let v_submitted : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_write.val, [
                  @bridge.value("submit-application"),
                  @bridge.object([
                    ("application_id", @bridge.get(v_saved, "id")),
                    ("expected_revision", @bridge.get(v_saved, "revision")),
                  ]),
                  @bridge.value("application-notice"),
                ]),
              )
              if @bridge.truth(v_submitted) {
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("application-editor"),
                  ]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.checked_invoke(v_notify.val, [
                  @bridge.value("企划已提交，等待市长审核。"),
                ])
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("my-applications"),
                  ]),
                  "scrollIntoView",
                  [@bridge.object([("block", @bridge.value("start"))])],
                )
                |> ignore
              }
            } else {
              @bridge.checked_invoke(v_notify.val, [
                @bridge.value("草稿已保存。"),
                @bridge.value(false),
                @bridge.value("application-notice"),
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_invoke(v_show_error.val, [
              v_error,
              @bridge.value("application-notice"),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    v_latest_launch_app.val = @bridge.value(() => {
      return @bridge.alternative(
        @bridge.call(@bridge.get(v_state.val, "applications"), "find", [
          @bridge.value((v_app : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_app, "id"),
                @bridge.get(v_launch_app.val, "id"),
              ),
            )
          }),
        ]),
        () => v_launch_app.val,
      )
    })
    v_show_lesson.val = @bridge.value((v_previous : @bridge.V) => {
      @bridge.promise(() => {
        @bridge.checked_method_if(v_lesson_request.val, "abort", []) |> ignore
        let v_line : @bridge.V = @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("launch-learning"),
        ])
        @bridge.put(v_line, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(v_line, "textContent", @bridge.value("")) |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_previous))) {
          return @bridge.missing
        }
        let v_person : @bridge.V = v_actor.val
        let v_request : @bridge.V = {
          v_lesson_request.val = @bridge.checked_construct(
            @bridge.global("AbortController"),
            [],
          )
          v_lesson_request.val
        }
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.add(
                  @bridge.add(
                    @bridge.value("./api/activities/"),
                    @bridge.checked_invoke(
                      @bridge.global("encodeURIComponent"),
                      [@bridge.get(v_previous, "id")],
                    ),
                  ),
                  @bridge.value("/mine"),
                ),
                @bridge.object([
                  ("cache", @bridge.value("no-store")),
                  ("credentials", @bridge.value("same-origin")),
                  ("signal", @bridge.get(v_request, "signal")),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(@bridge.missing)
            }
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_request, v_lesson_request.val),
                        ),
                        () => {
                          @bridge.value(!@bridge.equal(v_person, v_actor.val))
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_data, "viewer"),
                              "account_id",
                            ),
                            v_actor.val,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(@bridge.get(v_data, "activity"), "id"),
                          @bridge.get(v_previous, "id"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_data, "activity"),
                          "management_allowed",
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_suggestion : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "recapSuggestion"),
              [v_data],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_suggestion))) {
              return Some(@bridge.missing)
            }
            @bridge.put(
              v_line,
              "textContent",
              @bridge.add(@bridge.value("上期 · "), v_suggestion),
            )
            |> ignore
            @bridge.put(v_line, "hidden", @bridge.value(false)) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      })
    })
    v_open_launch.val = @bridge.value((v_app : @bridge.V, arg_1 : @bridge.V) => {
      let v_previous : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.null_value
      })
      let v_grant : Ref[@bridge.V] = Ref(@bridge.missing)
      ({
        v_launch_app.val = v_app
        v_launch_app.val
      })
      |> ignore
      ({
        v_launch_intent.val = @bridge.invoke(v_create_launch_intent.val, [])
        v_launch_intent.val
      })
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-form")]),
        "reset",
        [],
      )
      |> ignore
      for
        item_32104 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.object([
              ("launch-name", @bridge.value("title")),
              ("launch-topic", @bridge.value("topic")),
              ("launch-scope", @bridge.value("scope")),
              ("launch-prizes", @bridge.value("prize_plan")),
            ]),
          ]),
        ) {
        let group_32114 : @bridge.V = item_32104
        let v_id : @bridge.V = @bridge.get(group_32114, "0")
        let v_key : @bridge.V = @bridge.get(group_32114, "1")
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "value",
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_previous, @bridge.text(v_key)), () => {
              @bridge.get(v_app, @bridge.text(v_key))
            }),
            () => @bridge.value(""),
          ),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-solution")]),
        "value",
        @bridge.alternative(@bridge.get(v_previous, "first_person_solution"), () => {
          @bridge.value(
            "我写提示词，生成一张图，再选一张正式参赛。",
          )
        }),
      )
      |> ignore
      v_grant.val = @bridge.get(v_app, "grant")
      let v_start : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.add(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.alternative(
                        @bridge.get(v_state.val, "server_ms"),
                        () => @bridge.call(@bridge.global("Date"), "now", []),
                      ),
                    ]),
                    @bridge.value(300000),
                  ),
                  @bridge.add(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.alternative(
                        @bridge.get(v_previous, "awards_ms"),
                        () => @bridge.value(0),
                      ),
                    ]),
                    @bridge.value(60000),
                  ),
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_grant.val, "starts_ms"),
                  ]),
                ]),
              ) /
              @bridge.number(@bridge.value(60000)),
            ),
          ]),
        ) *
        @bridge.number(@bridge.value(60000)),
      )
      let v_span : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(@bridge.value(8)) *
          @bridge.number(@bridge.value(86400000)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "ends_ms"),
            ]),
          ) -
          @bridge.number(v_start),
        ),
      ])
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_span, @bridge.value(1800000), "<")),
        ) {
        @bridge.invoke(v_notify.val, [
          @bridge.value(
            "授权剩余时间不足，请先申请延长有效期。",
          ),
          @bridge.value(true),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("lesson-field")]),
        "hidden",
        @bridge.value(!@bridge.truth(v_previous)),
      )
      |> ignore
      @bridge.invoke(v_show_lesson.val, [v_previous]) |> ignore
      let v_moments : @bridge.V = @bridge.object([
        ("launch-opens", v_start),
        (
          "launch-deadline",
          @bridge.add(
            v_start,
            @bridge.value(
              @bridge.number(v_span) * @bridge.number(@bridge.value(0.6)),
            ),
          ),
        ),
        (
          "launch-voting",
          @bridge.add(
            v_start,
            @bridge.value(
              @bridge.number(v_span) * @bridge.number(@bridge.value(0.65)),
            ),
          ),
        ),
        (
          "launch-close",
          @bridge.add(
            v_start,
            @bridge.value(
              @bridge.number(v_span) * @bridge.number(@bridge.value(0.9)),
            ),
          ),
        ),
        (
          "launch-awards",
          @bridge.add(
            v_start,
            @bridge.value(
              @bridge.number(v_span) * @bridge.number(@bridge.value(0.95)),
            ),
          ),
        ),
      ])
      for
        item_32917 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_moments]),
        ) {
        let group_32927 : @bridge.V = item_32917
        let v_id : @bridge.V = @bridge.get(group_32927, "0")
        let v_millis : @bridge.V = @bridge.get(group_32927, "1")
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "value",
          @bridge.invoke(v_cst_input.val, [v_millis]),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-quota")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "per_event_quota"),
          ]),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "remaining_generation_quota"),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-person")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_grant.val, "participant_quota"),
          ]),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("launch-quota")]),
              "value",
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-cash")]),
        "value",
        @bridge.value(0),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-summary")]),
        "textContent",
        @bridge.value(
          "剩余 " +
          @bridge.text(@bridge.get(v_grant.val, "remaining_instances")) +
          " 期 · " +
          @bridge.text(@bridge.get(v_grant.val, "remaining_generation_quota")) +
          " 次生成 · " +
          @bridge.text(
            @bridge.or_else(
              @bridge.get(v_grant.val, "remaining_cash_budget_cny"),
              () => @bridge.get(v_grant.val, "cash_budget_cny"),
            ),
          ) +
          " 元",
        ),
      )
      |> ignore
      @bridge.invoke(v_notify.val, [
        @bridge.value(""),
        @bridge.value(false),
        @bridge.value("launch-notice"),
      ])
      |> ignore
      @bridge.invoke(v_show_launch_step.val, [@bridge.value(0)]) |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-editor")]),
        "hidden",
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.invoke(v_set_busy.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-editor")]),
        "scrollIntoView",
        [@bridge.object([("block", @bridge.value("start"))])],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-name")]),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
      @bridge.missing
    })
    v_launch_values.val = @bridge.value(() => {
      return @bridge.call(@bridge.global("Object"), "fromEntries", [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.object([
              ("lesson", @bridge.value("launch-lesson")),
              ("title", @bridge.value("launch-name")),
              ("topic", @bridge.value("launch-topic")),
              ("scope", @bridge.value("launch-scope")),
              ("first_person_solution", @bridge.value("launch-solution")),
              ("prize_plan", @bridge.value("launch-prizes")),
              ("opens_ms", @bridge.value("launch-opens")),
              ("deadline_ms", @bridge.value("launch-deadline")),
              ("voting_opens_ms", @bridge.value("launch-voting")),
              ("voting_closes_ms", @bridge.value("launch-close")),
              ("awards_ms", @bridge.value("launch-awards")),
              ("event_quota", @bridge.value("launch-quota")),
              ("participant_quota", @bridge.value("launch-person")),
              ("cash_budget_cny", @bridge.value("launch-cash")),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_34113 : @bridge.V = arg_0
              let v_key : @bridge.V = @bridge.get(group_34113, "0")
              let v_id : @bridge.V = @bridge.get(group_34113, "1")
              @bridge.list([
                v_key,
                @bridge.get(@bridge.invoke(v__dollar.val, [v_id]), "value"),
              ])
            }),
          ],
        ),
      ])
    })
    v_show_launch_step.val = @bridge.value((v_step : @bridge.V) => {
      ({
        v_launch_step.val = v_step
        v_launch_step.val
      })
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-launch-step]"),
        ]),
        "forEach",
        [
          @bridge.value((v_el : @bridge.V) => {
            @bridge.put(
              v_el,
              "hidden",
              @bridge.value(
                !@bridge.equal(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(@bridge.get(v_el, "dataset"), "launchStep"),
                  ]),
                  v_step,
                ),
              ),
            )
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-title")]),
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(
              @bridge.list([
                @bridge.value("活动落地书"),
                @bridge.value("赛程与额度"),
                @bridge.value("发布前预览"),
              ]),
              @bridge.text(v_step),
            ),
          ) +
          " · " +
          @bridge.text(@bridge.add(v_step, @bridge.value(1))) +
          "/3",
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-back")]),
        "hidden",
        @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-next")]),
        "hidden",
        @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-create")]),
        "hidden",
        @bridge.value(!@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.missing
    })
    v_open_review.val = @bridge.value((v_app : @bridge.V) => {
      let v_template : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
      ({
        v_review_app.val = v_app
        v_review_app.val
      })
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-form")]),
        "reset",
        [],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-dialog-title")]),
        "textContent",
        @bridge.value(
          "审核：" + @bridge.text(@bridge.get(v_app, "title")) + "",
        ),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-brief")]),
        "replaceChildren",
        [
          @bridge.invoke(v_application_body.val, [v_app]),
          @bridge.invoke(v_facts.val, [
            @bridge.list([
              @bridge.list([
                @bridge.value("申请期数"),
                @bridge.get(v_app, "requested_instances"),
              ]),
              @bridge.list([
                @bridge.value("申请总额度"),
                @bridge.get(v_app, "requested_total_quota"),
              ]),
              @bridge.list([
                @bridge.value("每人上限"),
                @bridge.get(v_app, "requested_participant_quota"),
              ]),
              @bridge.list([
                @bridge.value("现金预算"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_app, "cash_budget_cny")) +
                  " 元",
                ),
              ]),
            ]),
          ]),
        ],
      )
      |> ignore
      v_template.val = @bridge.get(v_state.val, "template")
      v_now.val = @bridge.invoke(@bridge.global("Number"), [
        @bridge.alternative(@bridge.get(v_state.val, "server_ms"), () => {
          @bridge.call(@bridge.global("Date"), "now", [])
        }),
      ])
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-start")]),
        "value",
        @bridge.invoke(v_cst_input.val, [
          @bridge.value(
            @bridge.number(v_now.val) - @bridge.number(@bridge.value(60000)),
          ),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-end")]),
        "value",
        @bridge.invoke(v_cst_input.val, [
          @bridge.add(
            v_now.val,
            @bridge.value(
              @bridge.number(@bridge.value(30)) *
              @bridge.number(@bridge.value(86400000)),
            ),
          ),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-instances")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.get(v_app, "requested_instances"),
          @bridge.get(v_template.val, "max_instances"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-total")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.get(v_app, "requested_total_quota"),
          @bridge.get(v_template.val, "max_total_quota"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-event")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("grant-total")]),
              "value",
            ),
          ]),
          @bridge.get(v_template.val, "max_event_quota"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-person")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.get(v_app, "requested_participant_quota"),
          @bridge.get(v_template.val, "max_participant_quota"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-cash")]),
        "value",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.get(v_app, "cash_budget_cny"),
          @bridge.get(v_template.val, "max_cash_budget_cny"),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("grant-publish")]),
        "checked",
        @bridge.value(false),
      )
      |> ignore
      @bridge.invoke(v_notify.val, [
        @bridge.value(""),
        @bridge.value(false),
        @bridge.value("review-notice"),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("review-dialog")]),
        "showModal",
        [],
      )
      |> ignore
      @bridge.invoke(v_fit_dialog.val, []) |> ignore
      @bridge.missing
    })
    v_review.val = @bridge.value((v_decision : @bridge.V) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_payload : @bridge.V = @bridge.object([
              ("application_id", @bridge.get(v_review_app.val, "id")),
              ("expected_revision", @bridge.get(v_review_app.val, "revision")),
              ("decision", v_decision),
              (
                "note",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("review-note"),
                    ]),
                    "value",
                  ),
                  "trim",
                  [],
                ),
              ),
            ])
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(v_decision, @bridge.value("approve")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_payload, "note")),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(v_input_error.val, [
                    @bridge.value(
                      "请写明需要补充或不予批准的原因。",
                    ),
                    @bridge.value("review-note"),
                  ]),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_decision, @bridge.value("approve")),
                ),
              ) {
              @bridge.put(
                v_payload,
                "starts_ms",
                @bridge.checked_invoke(v_cst_millis.val, [
                  @bridge.get(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("grant-start"),
                    ]),
                    "value",
                  ),
                  @bridge.value("grant-start"),
                ]),
              )
              |> ignore
              @bridge.put(
                v_payload,
                "ends_ms",
                @bridge.checked_invoke(v_cst_millis.val, [
                  @bridge.get(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("grant-end"),
                    ]),
                    "value",
                  ),
                  @bridge.value("grant-end"),
                ]),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(@bridge.global("Number"), [
                        @bridge.get(v_payload, "ends_ms"),
                      ]),
                      @bridge.checked_invoke(@bridge.global("Number"), [
                        @bridge.get(v_payload, "starts_ms"),
                      ]),
                      "<=",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(v_input_error.val, [
                      @bridge.value(
                        "授权结束时间必须晚于开始时间。",
                      ),
                      @bridge.value("grant-end"),
                    ]),
                  ),
                )
              }
              for
                item_37429 in @bridge.entries(
                  @bridge.list([
                    @bridge.list([
                      @bridge.value("max_instances"),
                      @bridge.value("grant-instances"),
                      @bridge.value("max_instances"),
                    ]),
                    @bridge.list([
                      @bridge.value("total_generation_quota"),
                      @bridge.value("grant-total"),
                      @bridge.value("max_total_quota"),
                    ]),
                    @bridge.list([
                      @bridge.value("per_event_quota"),
                      @bridge.value("grant-event"),
                      @bridge.value("max_event_quota"),
                    ]),
                    @bridge.list([
                      @bridge.value("participant_quota"),
                      @bridge.value("grant-person"),
                      @bridge.value("max_participant_quota"),
                    ]),
                  ]),
                ) {
                let group_37439 : @bridge.V = item_37429
                let v_key : @bridge.V = @bridge.get(group_37439, "0")
                let v_id : @bridge.V = @bridge.get(group_37439, "1")
                let v_cap : @bridge.V = @bridge.get(group_37439, "2")
                @bridge.put(
                  v_payload,
                  @bridge.text(v_key),
                  @bridge.checked_invoke(v_integer.val, [
                    @bridge.get(
                      @bridge.checked_invoke(v__dollar.val, [v_id]),
                      "value",
                    ),
                    v_id,
                    @bridge.value(1),
                    @bridge.get(
                      @bridge.get(v_state.val, "template"),
                      @bridge.text(v_cap),
                    ),
                  ]),
                )
                |> ignore
              }
              @bridge.put(
                v_payload,
                "cash_budget_cny",
                @bridge.checked_invoke(v_integer.val, [
                  @bridge.get(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("grant-cash"),
                    ]),
                    "value",
                  ),
                  @bridge.value("grant-cash"),
                  @bridge.value(0),
                  @bridge.get(
                    @bridge.get(v_state.val, "template"),
                    "max_cash_budget_cny",
                  ),
                ]),
              )
              |> ignore
              @bridge.put(
                v_payload,
                "allow_publish",
                @bridge.get(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("grant-publish"),
                  ]),
                  "checked",
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_payload, "per_event_quota"),
                        @bridge.get(v_payload, "total_generation_quota"),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_payload, "participant_quota"),
                          @bridge.get(v_payload, "per_event_quota"),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(v_input_error.val, [
                      @bridge.value(
                        "单期和个人额度不能大于已批准总额。",
                      ),
                      @bridge.value("grant-event"),
                    ]),
                  ),
                )
              }
            }
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_write.val, [
                    @bridge.value("review-application"),
                    v_payload,
                    @bridge.value("review-notice"),
                  ]),
                ),
              ) {
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("review-dialog"),
                ]),
                "close",
                [],
              )
              |> ignore
              @bridge.checked_invoke(v_notify.val, [
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_decision, @bridge.value("approve")),
                    ),
                  ) {
                  @bridge.value(
                    "企划已批准，申请人可以填写活动落地书。",
                  )
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        v_decision,
                        @bridge.value("request-changes"),
                      ),
                    ),
                  ) {
                  @bridge.value("已退回补充。")
                } else {
                  @bridge.value("已记录不予批准。")
                },
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_invoke(v_show_error.val, [
              v_error,
              @bridge.value("review-notice"),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    v_poll.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer.val])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
            ),
          ) {
          @bridge.resolve(@bridge.checked_invoke(v_refresh.val, [])) |> ignore
        }
        ({
          v_timer.val = @bridge.checked_invoke(@bridge.global("setTimeout"), [
            v_poll.val,
            if @bridge.truth(
                @bridge.checked_method_if(
                  @bridge.get(v_state.val, "activities"),
                  "some",
                  [
                    @bridge.value((v_activity : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_activity, "status"),
                          @bridge.value("preparing"),
                        ),
                      )
                    }),
                  ],
                ),
              ) {
              @bridge.value(4000)
            } else {
              @bridge.value(15000)
            },
          ])
          v_timer.val
        })
        |> ignore
        @bridge.missing
      })
    })
    v__dollar.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_endpoint.val = @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./api/program/"),
      @bridge.get(@bridge.global("location"), "href"),
    ])
    v_node.val = @bridge.value((
      v_tag : @bridge.V,
      v_value : @bridge.V,
      v_class_name : @bridge.V,
    ) => {
      let v_el : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [v_tag],
      )
      if @bridge.truth(@bridge.value(!@bridge.equal(v_value, @bridge.missing))) {
        @bridge.put(v_el, "textContent", v_value) |> ignore
      }
      if @bridge.truth(v_class_name) {
        @bridge.put(v_el, "className", v_class_name) |> ignore
      }
      return v_el
    })
    v_notify.val = @bridge.value((
      v_message : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_error : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      let v_target : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value("program-notice")
      })
      @bridge.put(
        @bridge.invoke(v__dollar.val, [v_target]),
        "textContent",
        v_message,
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.invoke(v__dollar.val, [v_target]), "dataset"),
        "error",
        @bridge.invoke(@bridge.global("String"), [v_error]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.invoke(v__dollar.val, [v_target]), "dataset"),
        "source",
        @bridge.value("action"),
      )
      |> ignore
      @bridge.missing
    })
    v_state.val = @bridge.null_value
    v_actor.val = @bridge.value("")
    v_writing.val = @bridge.value(false)
    v_refreshing.val = @bridge.value(false)
    v_epoch.val = @bridge.value(0)
    v_timer.val = @bridge.missing
    v_app_step.val = @bridge.value(0)
    v_launch_step.val = @bridge.value(0)
    v_editor.val = @bridge.object([
      ("id", @bridge.value("")),
      ("revision", @bridge.value(0)),
      ("intent", @bridge.call(@bridge.global("crypto"), "randomUUID", [])),
    ])
    v_launch_app.val = @bridge.null_value
    v_review_app.val = @bridge.null_value
    v_revoke_app.val = @bridge.null_value
    v_publish_activity.val = @bridge.null_value
    v_editor_dirty.val = @bridge.value(false)
    v_launch_intent.val = @bridge.invoke(v_create_launch_intent.val, [])
    v_auth.val = @bridge.invoke(@bridge.get(bindings, "coffeeAuth"), [
      @bridge.object([
        (
          "loginUrl",
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("login")]),
            "href",
          ),
        ),
        ("fitDialog", v_fit_dialog.val),
        (
          "onSignedIn",
          @bridge.value(() => {
            @bridge.promise(() => {
              ({
                v_epoch.val = @bridge.add(v_epoch.val, @bridge.value(1))
                v_epoch.val
              })
              |> ignore
              @bridge.checked_invoke(v_render.val, [
                @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [@bridge.value("mine")]),
                ),
              ])
              |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("登录状态尚未确认，请重试。"),
                  ]),
                )
              }
              @bridge.checked_invoke(v_notify.val, [
                @bridge.value("已登录，可以填写活动企划。"),
              ])
              |> ignore
              @bridge.missing
            })
          }),
        ),
      ]),
    ])
    @bridge.method_if(
      @bridge.get(@bridge.global("window"), "visualViewport"),
      "addEventListener",
      [@bridge.value("resize"), v_fit_dialog.val],
    )
    |> ignore
    @bridge.method_if(
      @bridge.get(@bridge.global("window"), "visualViewport"),
      "addEventListener",
      [@bridge.value("scroll"), v_fit_dialog.val],
    )
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("resize"),
      v_fit_dialog.val,
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("login")]),
      "onclick",
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_auth.val, "open", []) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    v_requested_round.val = @bridge.call(
      @bridge.get(
        @bridge.construct(@bridge.global("URL"), [
          @bridge.get(@bridge.global("location"), "href"),
        ]),
        "searchParams",
      ),
      "get",
      [@bridge.value("renew")],
    )
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
      "onclick",
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
          return @bridge.call(v_auth.val, "open", [])
        }
        if @bridge.truth(v_editor_dirty.val) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
            "scrollIntoView",
            [@bridge.object([("block", @bridge.value("start"))])],
          )
          |> ignore
        } else {
          @bridge.invoke(v_edit_application.val, []) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("application-form")]),
      "addEventListener",
      [
        @bridge.value("input"),
        @bridge.value(() => {
          ({
            v_editor_dirty.val = @bridge.value(true)
            v_editor_dirty.val
          })
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
            "textContent",
            @bridge.value("继续填写企划"),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-application")]),
      "onclick",
      @bridge.value(() => {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("application-editor")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
          "focus",
          [],
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("app-back")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_show_app_step.val, [
          @bridge.value(
            @bridge.number(v_app_step.val) - @bridge.number(@bridge.value(1)),
          ),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("app-next")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_show_app_step.val, [
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(2),
            @bridge.add(v_app_step.val, @bridge.value(1)),
          ]),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("app-save")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_save_application.val, [@bridge.value(false)])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("application-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_save_application.val, [@bridge.value(true)]) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    v_lesson_request.val = @bridge.missing
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("launch-next")]),
      "onclick",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_launch_step.val, @bridge.value(0))),
          ) {
          @bridge.invoke(v_show_launch_step.val, [@bridge.value(1)]) |> ignore
          return @bridge.missing
        }
        match
          @bridge.attempt(() => {
            let v_payload : @bridge.V = @bridge.invoke(v_launch_payload.val, [
              @bridge.invoke(v_launch_values.val, []),
              @bridge.invoke(v_latest_launch_app.val, []),
            ])
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("launch-preview")]),
              "replaceChildren",
              [
                @bridge.invoke(v_node.val, [
                  @bridge.value("h3"),
                  @bridge.get(v_payload, "title"),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  @bridge.get(v_payload, "topic"),
                ]),
                @bridge.invoke(v_facts.val, [
                  @bridge.list(
                    @bridge.spread([
                      @bridge.list([
                        @bridge.list([
                          @bridge.value("本期尝试"),
                          @bridge.get(v_payload, "lesson"),
                        ]),
                      ]),
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.invoke(v_launch_preview_rows.val, [v_payload]),
                      ]),
                    ]),
                  ),
                ]),
                @bridge.invoke(v_node.val, [
                  @bridge.value("p"),
                  if @bridge.truth(
                      @bridge.get(
                        @bridge.get(
                          @bridge.invoke(v_latest_launch_app.val, []),
                          "grant",
                        ),
                        "allow_publish",
                      ),
                    ) {
                    @bridge.value("资源就绪后自动发布。")
                  } else {
                    @bridge.value(
                      "生成活动后，由市长核对活动内容并发布。",
                    )
                  },
                  @bridge.value("fine-print"),
                ]),
              ],
            )
            |> ignore
            @bridge.invoke(v_show_launch_step.val, [@bridge.value(2)]) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.invoke(v_show_error.val, [
              v_error,
              @bridge.value("launch-notice"),
            ])
            |> ignore
          }
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("launch-back")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_show_launch_step.val, [
          @bridge.value(
            @bridge.number(v_launch_step.val) - @bridge.number(@bridge.value(1)),
          ),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-launch")]),
      "onclick",
      @bridge.value(() => {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("launch-editor")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        (if @bridge.truth(
            @bridge.get(
              @bridge.invoke(v__dollar.val, [
                @bridge.value("activities-section"),
              ]),
              "hidden",
            ),
          ) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("start-application")]),
            "focus",
            [],
          )
        } else {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("activities-section")]),
            "scrollIntoView",
            [@bridge.object([("block", @bridge.value("start"))])],
          )
        })
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("launch-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          match
            @bridge.attempt_async(() => {
              let v_payload : @bridge.V = @bridge.alternative(
                @bridge.get(v_launch_intent.val, "request"),
                () => {
                  @bridge.checked_call(v_launch_intent.val, "prepare", [
                    @bridge.checked_invoke(v_launch_payload.val, [
                      @bridge.checked_invoke(v_launch_values.val, []),
                      @bridge.checked_invoke(v_latest_launch_app.val, []),
                    ]),
                  ])
                },
              )
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_write.val, [
                  @bridge.value("create-activity"),
                  v_payload,
                  @bridge.value("launch-notice"),
                ]),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_result))) {
                @bridge.checked_invoke(v_set_busy.val, []) |> ignore
                return Some(@bridge.missing)
              }
              @bridge.checked_call(v_launch_intent.val, "clear", []) |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("launch-editor"),
                ]),
                "hidden",
                @bridge.value(true),
              )
              |> ignore
              @bridge.checked_invoke(v_notify.val, [
                @bridge.value(
                  "活动已建立，正在检查策展与算力资源。",
                ),
              ])
              |> ignore
              @bridge.checked_method_if(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value(
                    "activity-" +
                    @bridge.text(@bridge.get(v_result, "activity_id")) +
                    "",
                  ),
                ]),
                "scrollIntoView",
                [@bridge.object([("block", @bridge.value("start"))])],
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_show_error.val, [
                v_error,
                @bridge.value("launch-notice"),
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("review-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_review.val, [@bridge.value("approve")]) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("request-changes")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_review.val, [@bridge.value("request-changes")])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("reject-plan")]),
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_review.val, [@bridge.value("reject")])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-review")]),
      "onclick",
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("review-dialog")]),
          "close",
          [],
        )
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-revoke")]),
      "onclick",
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("revoke-dialog")]),
          "close",
          [],
        )
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-publish")]),
      "onclick",
      @bridge.value(() => {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("publish-dialog")]),
          "close",
          [],
        )
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("publish-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(v_publish_activity.val)),
            ) {
            return @bridge.missing
          }
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_write.val, [
              @bridge.value("publish-activity"),
              @bridge.object([
                ("activity_id", @bridge.get(v_publish_activity.val, "id")),
              ]),
              @bridge.value("publish-notice"),
            ]),
          )
          if @bridge.truth(v_result) {
            @bridge.checked_call(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("publish-dialog"),
              ]),
              "close",
              [],
            )
            |> ignore
            ({
              v_publish_activity.val = @bridge.null_value
              v_publish_activity.val
            })
            |> ignore
            @bridge.checked_invoke(v_notify.val, [
              @bridge.value("活动已发布。"),
            ])
            |> ignore
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("revoke-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.resolve(
                @bridge.checked_invoke(v_write.val, [
                  @bridge.value("revoke-grant"),
                  @bridge.object([
                    ("application_id", @bridge.get(v_revoke_app.val, "id")),
                    (
                      "reason",
                      @bridge.checked_call(
                        @bridge.get(
                          @bridge.checked_invoke(v__dollar.val, [
                            @bridge.value("revoke-reason"),
                          ]),
                          "value",
                        ),
                        "trim",
                        [],
                      ),
                    ),
                  ]),
                  @bridge.value("revoke-notice"),
                ]),
              ),
            ) {
            @bridge.checked_call(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("revoke-dialog"),
              ]),
              "close",
              [],
            )
            |> ignore
            @bridge.checked_invoke(v_notify.val, [
              @bridge.value(
                "已撤销活动授权，已登录的会话也不能继续管理。",
              ),
            ])
            |> ignore
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    for
      item_39239 in @bridge.entries(
        @bridge.list([
          @bridge.value("review-dialog"),
          @bridge.value("revoke-dialog"),
          @bridge.value("publish-dialog"),
        ]),
      ) {
      let v_id : @bridge.V = item_39239
      @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "addEventListener", [
        @bridge.value("cancel"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(v_writing.val) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("refresh-program")]),
      "onclick",
      v_refresh.val,
    )
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.global("document"), "hidden")),
            ),
          ) {
          @bridge.invoke(v_poll.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("focus"),
      v_refresh.val,
    ])
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("pagehide"),
      @bridge.value(() => {
        @bridge.invoke(@bridge.global("clearTimeout"), [v_timer.val])
      }),
    ])
    |> ignore
    @bridge.invoke(v_poll.val, []) |> ignore
    @bridge.missing
  })
  v_app_fields.val = @bridge.object([
    ("title", @bridge.value("app-title")),
    ("topic", @bridge.value("app-topic")),
    ("scope", @bridge.value("app-scope")),
    ("audience", @bridge.value("app-audience")),
    ("proposal", @bridge.value("app-proposal")),
    ("prize_plan", @bridge.value("app-prizes")),
    ("contact", @bridge.value("app-contact")),
    ("cash_budget_cny", @bridge.value("app-cash")),
    ("requested_instances", @bridge.value("app-instances")),
    ("requested_total_quota", @bridge.value("app-total")),
    ("requested_participant_quota", @bridge.value("app-person")),
  ])
  v_application_states.val = @bridge.object([
    ("draft", @bridge.value("草稿")),
    ("submitted", @bridge.value("等待市长审核")),
    ("changes_requested", @bridge.value("需要补充")),
    ("approved", @bridge.value("企划已批准")),
    ("rejected", @bridge.value("未获批准")),
  ])
  v_activity_states.val = @bridge.object([
    ("preparing", @bridge.value("准备资源中")),
    ("failed", @bridge.value("准备未完成")),
    ("ready", @bridge.value("等待发布")),
    ("published", @bridge.value("已发布")),
    ("paused", @bridge.value("已暂停")),
    ("revoked", @bridge.value("授权已撤销")),
  ])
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
    ("launchAvailability", @bridge.get(bindings, "launchAvailability")),
    ("cstInput", v_cst_input.val),
    ("cstMillis", v_cst_millis.val),
    ("applicationPayload", v_application_payload.val),
    ("launchPayload", v_launch_payload.val),
    ("createLaunchIntent", v_create_launch_intent.val),
    ("launchPreviewRows", v_launch_preview_rows.val),
  ])
}
