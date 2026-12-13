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
  let v_launch_availability : Ref[@bridge.V] = Ref(@bridge.missing)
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
      item_1861 in @bridge.entries(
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
      let group_1872 : @bridge.V = item_1861
      let v_key : @bridge.V = @bridge.get(group_1872, "0")
      let v_max : @bridge.V = @bridge.get(group_1872, "1")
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
    for
      item_2687 in @bridge.entries(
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
      let group_2698 : @bridge.V = item_2687
      let v_key : @bridge.V = @bridge.get(group_2698, "0")
      let v_max : @bridge.V = @bridge.get(group_2698, "1")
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
      item_3101 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_date_fields]),
      ) {
      let group_3112 : @bridge.V = item_3101
      let v_key : @bridge.V = @bridge.get(group_3112, "0")
      let v_id : @bridge.V = @bridge.get(group_3112, "1")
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
    let group_3199 : @bridge.V = @bridge.call(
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
    let v_opens : @bridge.V = @bridge.get(group_3199, "0")
    let v_deadline : @bridge.V = @bridge.get(group_3199, "1")
    let v_votes : @bridge.V = @bridge.get(group_3199, "2")
    let v_close : @bridge.V = @bridge.get(group_3199, "3")
    let v_awards : @bridge.V = @bridge.get(group_3199, "4")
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
      let object_4103 = @bridge.object([])
      @bridge.put(
        object_4103,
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
                    let object_4303 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_4303, v_payload,
                    ])
                    |> ignore
                    @bridge.put(
                      object_4303,
                      "intent",
                      @bridge.invoke(v_new_id, []),
                    )
                    |> ignore
                    object_4303
                  },
                ),
              ])
              v_saved
            })
            |> ignore
          }
          return {
            let object_4346 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4346,
              @bridge.get(v_saved, "payload"),
            ])
            |> ignore
            object_4346
          }
        }),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_4103,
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
        object_4103,
        @bridge.value("request"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return if @bridge.truth(v_saved) {
                let object_4454 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_4454,
                  @bridge.get(v_saved, "payload"),
                ])
                |> ignore
                object_4454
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
        object_4103,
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
      object_4103
    }
  })
  v_launch_availability.val = @bridge.value((
    v_app : @bridge.V,
    v_now : @bridge.V,
  ) => {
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
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("活动授权不可用")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.global("Number"), [v_now]),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "starts_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("授权尚未开始")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.global("Number"), [v_now]),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "ends_ms"),
            ]),
            ">=",
          ),
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("活动授权已到期")),
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_grant.val, "remaining_instances"),
              ]),
              @bridge.value(0),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_grant.val, "remaining_generation_quota"),
                ]),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("授权额度已用完")),
      ])
    }
    return @bridge.object([
      ("allowed", @bridge.value(true)),
      ("reason", @bridge.value("")),
    ])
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
      item_5154 in @bridge.entries(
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
      let group_5164 : @bridge.V = item_5154
      let v_label : @bridge.V = @bridge.get(group_5164, "0")
      let v_key : @bridge.V = @bridge.get(group_5164, "1")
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
              let object_7239 = @bridge.object([])
              @bridge.put(
                object_7239,
                "credentials",
                @bridge.value("same-origin"),
              )
              |> ignore
              @bridge.put(object_7239, "cache", @bridge.value("no-store"))
              |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7239, v_options,
              ])
              |> ignore
              object_7239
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
        item_7583 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-form"),
            @bridge.value("launch-form"),
            @bridge.value("review-form"),
            @bridge.value("revoke-form"),
            @bridge.value("publish-form"),
          ]),
        ) {
        let v_id : @bridge.V = item_7583
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "reset", [])
        |> ignore
      }
      for
        item_7696 in @bridge.entries(
          @bridge.list([
            @bridge.value("review-dialog"),
            @bridge.value("revoke-dialog"),
            @bridge.value("publish-dialog"),
          ]),
        ) {
        let v_id : @bridge.V = item_7696
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "close", [])
        |> ignore
      }
      for
        item_7782 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-editor"),
            @bridge.value("launch-editor"),
            @bridge.value("my-applications"),
            @bridge.value("owner-review"),
          ]),
        ) {
        let v_id : @bridge.V = item_7782
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
      }
      for
        item_7893 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-list"),
            @bridge.value("review-list"),
            @bridge.value("grant-list"),
            @bridge.value("activity-list"),
          ]),
        ) {
        let v_id : @bridge.V = item_7893
        @bridge.call(@bridge.invoke(v__dollar.val, [v_id]), "replaceChildren", [])
        |> ignore
      }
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
      for item_9381 in @bridge.entries(v_rows) {
        let group_9391 : @bridge.V = item_9381
        let v_key : @bridge.V = @bridge.get(group_9391, "0")
        let v_value : @bridge.V = @bridge.get(group_9391, "1")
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
                            let object_10657 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_10657, v_app,
                            ])
                            |> ignore
                            @bridge.put(object_10657, "id", @bridge.value(""))
                            |> ignore
                            @bridge.put(
                              object_10657,
                              "revision",
                              @bridge.value(0),
                            )
                            |> ignore
                            object_10657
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
                  @bridge.call(v_actions, "append", [v_launch]) |> ignore
                  @bridge.call(v_card, "append", [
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
                    @bridge.invoke(v_application_body.val, [v_app]),
                  ]),
                  v_actions,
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
    v_render_activities.val = @bridge.value(() => {
      let v_activities : Ref[@bridge.V] = Ref(@bridge.missing)
      v_activities.val = @bridge.get(v_state.val, "activities")
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("activities-section")]),
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_activities.val, "length"))),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("activity-list")]),
        "replaceChildren",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_activities.val, "map", [
              @bridge.value((v_activity : @bridge.V) => {
                let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                  @bridge.value("article"),
                  @bridge.missing,
                  @bridge.value("program-card"),
                ])
                @bridge.put(
                  v_card,
                  "id",
                  @bridge.value(
                    "activity-" +
                    @bridge.text(@bridge.get(v_activity, "id")) +
                    "",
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
                if @bridge.truth(@bridge.get(v_activity, "reason")) {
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
                if @bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("published"),
                        @bridge.value("paused"),
                      ]),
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
                      "",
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
                        "" +
                        @bridge.text(@bridge.get(v_link, "href")) +
                        "#moderation",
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
                          @bridge.or_else(
                            @bridge.get(v_activity, "may_publish"),
                            () => {
                              @bridge.alternative(
                                @bridge.get(
                                  @bridge.get(v_state.val, "viewer"),
                                  "owner",
                                ),
                                () => {
                                  @bridge.get(
                                    @bridge.get(v_source_application, "grant"),
                                    "allow_publish",
                                  )
                                },
                              )
                            },
                          )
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
                                @bridge.invoke(v_launch_preview_rows.val, [
                                  v_activity,
                                ]),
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
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_activity, "status"),
                          @bridge.value("published"),
                        ),
                      ),
                    ) {
                    @bridge.call(v_actions, "append", [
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
                  @bridge.call(v_card, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "本期上限 " +
                        @bridge.text(@bridge.get(v_activity, "event_quota")) +
                        " 次生成 · 每人 " +
                        @bridge.text(
                          @bridge.get(v_activity, "participant_quota"),
                        ) +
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
                          let group_14785 : @bridge.V = arg_0
                          let v_value : @bridge.V = @bridge.get(
                            group_14785, "1",
                          )
                          return v_value
                        }),
                      ]),
                    ) {
                    @bridge.call(v_card, "append", [
                      @bridge.invoke(v_details.val, [
                        @bridge.value("策展与资源"),
                        @bridge.invoke(v_facts.val, [v_rows]),
                      ]),
                    ])
                    |> ignore
                  }
                }
                @bridge.call(v_card, "append", [v_actions]) |> ignore
                return v_card
              }),
            ]),
          ]),
        ]),
      )
      |> ignore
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
              v_launch_availability.val,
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
        item_15470 in @bridge.entries(
          @bridge.list([
            @bridge.value("application-form"),
            @bridge.value("review-form"),
            @bridge.value("revoke-form"),
            @bridge.value("publish-form"),
          ]),
        ) {
        let v_id : @bridge.V = item_15470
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
        item_16029 in @bridge.entries(
          @bridge.list([
            @bridge.value("launch-next"),
            @bridge.value("launch-back"),
          ]),
        ) {
        let v_id : @bridge.V = item_16029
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
        item_16259 in @bridge.entries(
          @bridge.list([
            @bridge.value("review-dialog"),
            @bridge.value("revoke-dialog"),
            @bridge.value("publish-dialog"),
          ]),
        ) {
        let v_id : @bridge.V = item_16259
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
        item_18175 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_app_fields.val]),
        ) {
        let group_18185 : @bridge.V = item_18175
        let v_key : @bridge.V = @bridge.get(group_18185, "0")
        let v_id : @bridge.V = @bridge.get(group_18185, "1")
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
              let group_18918 : @bridge.V = arg_0
              let v_key : @bridge.V = @bridge.get(group_18918, "0")
              let v_id : @bridge.V = @bridge.get(group_18918, "1")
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
    v_open_launch.val = @bridge.value((v_app : @bridge.V) => {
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
        item_21084 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.object([
              ("launch-name", @bridge.value("title")),
              ("launch-topic", @bridge.value("topic")),
              ("launch-scope", @bridge.value("scope")),
              ("launch-prizes", @bridge.value("prize_plan")),
            ]),
          ]),
        ) {
        let group_21094 : @bridge.V = item_21084
        let v_id : @bridge.V = @bridge.get(group_21094, "0")
        let v_key : @bridge.V = @bridge.get(group_21094, "1")
        @bridge.put(
          @bridge.invoke(v__dollar.val, [v_id]),
          "value",
          @bridge.get(v_app, @bridge.text(v_key)),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("launch-solution")]),
        "value",
        @bridge.value(
          "我写提示词，生成一张图，再选一张正式参赛。",
        ),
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
        item_21732 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_moments]),
        ) {
        let group_21742 : @bridge.V = item_21732
        let v_id : @bridge.V = @bridge.get(group_21742, "0")
        let v_millis : @bridge.V = @bridge.get(group_21742, "1")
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
              let group_22905 : @bridge.V = arg_0
              let v_key : @bridge.V = @bridge.get(group_22905, "0")
              let v_id : @bridge.V = @bridge.get(group_22905, "1")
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
                item_26192 in @bridge.entries(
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
                let group_26202 : @bridge.V = item_26192
                let v_key : @bridge.V = @bridge.get(group_26202, "0")
                let v_id : @bridge.V = @bridge.get(group_26202, "1")
                let v_cap : @bridge.V = @bridge.get(group_26202, "2")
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
                  @bridge.invoke(v_launch_preview_rows.val, [v_payload]),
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
      item_28002 in @bridge.entries(
        @bridge.list([
          @bridge.value("review-dialog"),
          @bridge.value("revoke-dialog"),
          @bridge.value("publish-dialog"),
        ]),
      ) {
      let v_id : @bridge.V = item_28002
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
    ("cstInput", v_cst_input.val),
    ("cstMillis", v_cst_millis.val),
    ("applicationPayload", v_application_payload.val),
    ("launchPayload", v_launch_payload.val),
    ("createLaunchIntent", v_create_launch_intent.val),
    ("launchAvailability", v_launch_availability.val),
    ("launchPreviewRows", v_launch_preview_rows.val),
  ])
}
