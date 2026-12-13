///|
/// src/ui/rabbita-town/activity-program.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "activity times use Beijing time independently of host timezone and reject rolled dates",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
          @bridge.value("2026-11-07T09:00"),
        ]),
        @bridge.value("1794013200000"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "cstInput"), [
          @bridge.value("1794013200000"),
        ]),
        @bridge.value("2026-11-07T09:00"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
            @bridge.value("2026-02-30T09:00"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("日期无效"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
            @bridge.value("2026-11-07T09:00Z"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("北京时间"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  let v_fields : @bridge.V = @bridge.object([
    ("title", @bridge.value(" 半醒活动 ")),
    ("topic", @bridge.value("咖啡")),
    ("scope", @bridge.value("原创插画")),
    ("audience", @bridge.value("街区居民")),
    (
      "proposal",
      @bridge.value("主办准备素材并审核，投票后发奖。"),
    ),
    ("prize_plan", @bridge.value("手办、布包、咖啡")),
    ("contact", @bridge.value("联系主办")),
    ("cash_budget_cny", @bridge.value("100")),
    ("requested_instances", @bridge.value("2")),
    ("requested_total_quota", @bridge.value("30")),
    ("requested_participant_quota", @bridge.value("3")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "partial drafts can be saved but submitted plans must contain a real proposal and contact",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.object([
        ("id", @bridge.value("")),
        ("revision", @bridge.value(0)),
        ("intent", @bridge.value("same-request")),
      ])
      let v_draft : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "applicationPayload"),
        [
          {
            let object_1000 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1000, v_fields,
            ])
            |> ignore
            @bridge.put(object_1000, "proposal", @bridge.value("")) |> ignore
            @bridge.put(object_1000, "contact", @bridge.value("")) |> ignore
            object_1000
          },
          v_editor,
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "title"),
        @bridge.value("半醒活动"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "cash_budget_cny"),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "intent"),
        @bridge.value("same-request"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "expected_revision"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applicationPayload"), [
            {
              let object_1244 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1244, v_fields,
              ])
              |> ignore
              @bridge.put(object_1244, "contact", @bridge.value("")) |> ignore
              object_1244
            },
            v_editor,
            @bridge.value(true),
          ])
        }),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_error, "field"),
              @bridge.value("app-contact"),
            ),
          )
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applicationPayload"), [
            {
              let object_1356 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1356, v_fields,
              ])
              |> ignore
              @bridge.put(
                object_1356,
                "requested_total_quota",
                @bridge.value("2.5"),
              )
              |> ignore
              object_1356
            },
            v_editor,
          ])
        }),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_error, "field"),
              @bridge.value("app-total"),
            ),
          )
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  let v_app : @bridge.V = @bridge.object([
    ("id", @bridge.value("app-approved")),
    (
      "grant",
      @bridge.object([
        ("status", @bridge.value("active")),
        (
          "starts_ms",
          @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
            @bridge.value("2026-11-07T08:00"),
          ]),
        ),
        (
          "ends_ms",
          @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
            @bridge.value("2026-11-14T20:00"),
          ]),
        ),
        ("remaining_instances", @bridge.value(1)),
        ("per_event_quota", @bridge.value(20)),
        ("remaining_generation_quota", @bridge.value(12)),
        ("participant_quota", @bridge.value(3)),
        ("cash_budget_cny", @bridge.value(100)),
        ("remaining_cash_budget_cny", @bridge.value(40)),
      ]),
    ),
  ])
  let v_launch : @bridge.V = @bridge.object([
    ("title", @bridge.value("第一期")),
    ("topic", @bridge.value("咖啡")),
    ("scope", @bridge.value("原创插画")),
    ("first_person_solution", @bridge.value("我写提示词并投稿。")),
    ("prize_plan", @bridge.value("三个奖项")),
    ("opens_ms", @bridge.value("2026-11-07T09:00")),
    ("deadline_ms", @bridge.value("2026-11-12T18:00")),
    ("voting_opens_ms", @bridge.value("2026-11-13T09:00")),
    ("voting_closes_ms", @bridge.value("2026-11-13T17:00")),
    ("awards_ms", @bridge.value("2026-11-13T18:00")),
    ("event_quota", @bridge.value("12")),
    ("participant_quota", @bridge.value("3")),
    ("cash_budget_cny", @bridge.value("40")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "workbook validates against remaining aggregate grant rather than original maxima",
    ),
    @bridge.value(() => {
      let v_value : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "launchPayload"),
        [v_launch, v_app],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_value, "event_quota"),
        @bridge.value(12),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_value, "application_id"),
        @bridge.get(v_app, "id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            {
              let object_2285 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2285, v_launch,
              ])
              |> ignore
              @bridge.put(object_2285, "event_quota", @bridge.value("13"))
              |> ignore
              object_2285
            },
            v_app,
          ])
        }),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_error, "field"),
              @bridge.value("launch-quota"),
            ),
          )
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            {
              let object_2391 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2391, v_launch,
              ])
              |> ignore
              @bridge.put(object_2391, "cash_budget_cny", @bridge.value("41"))
              |> ignore
              object_2391
            },
            v_app,
          ])
        }),
        @bridge.value((v_error : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_error, "field"),
              @bridge.value("launch-cash"),
            ),
          )
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            {
              let object_2500 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2500, v_launch,
              ])
              |> ignore
              @bridge.put(
                object_2500,
                "awards_ms",
                @bridge.value("2026-11-15T09:00"),
              )
              |> ignore
              object_2500
            },
            v_app,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("授权有效期"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            {
              let object_2590 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2590, v_launch,
              ])
              |> ignore
              @bridge.put(
                object_2590,
                "voting_opens_ms",
                @bridge.value("2026-11-11T09:00"),
              )
              |> ignore
              object_2590
            },
            v_app,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("赛程应依次"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            v_launch,
            {
              let object_2693 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2693, v_app,
              ])
              |> ignore
              @bridge.put(
                object_2693,
                "grant",
                {
                  let object_2707 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_2707,
                    @bridge.get(v_app, "grant"),
                  ])
                  |> ignore
                  @bridge.put(object_2707, "status", @bridge.value("revoked"))
                  |> ignore
                  object_2707
                },
              )
              |> ignore
              object_2693
            },
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("授权不可用"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ambiguous activity creation retries one immutable intent and refuses payload drift",
    ),
    @bridge.value(() => {
      let mut v_ids : @bridge.V = @bridge.value(0)
      let v_intent : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createLaunchIntent"),
        [
          @bridge.value(() => {
            @bridge.value(
              "create-" +
              @bridge.text(
                {
                  v_ids = @bridge.add(v_ids, @bridge.value(1))
                  v_ids
                },
              ) +
              "",
            )
          }),
        ],
      )
      let v_request : @bridge.V = @bridge.object([
        ("application_id", @bridge.value("a")),
        ("event_quota", @bridge.value(10)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_intent, "prepare", [v_request]),
        @bridge.call(v_intent, "prepare", [
          {
            let object_3030 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3030, v_request,
            ])
            |> ignore
            object_3030
          },
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_ids,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_intent, "request"),
        {
          let object_3100 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3100, v_request,
          ])
          |> ignore
          @bridge.put(object_3100, "intent", @bridge.value("create-1"))
          |> ignore
          object_3100
        },
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.call(v_intent, "prepare", [
            {
              let object_3168 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3168, v_request,
              ])
              |> ignore
              @bridge.put(object_3168, "event_quota", @bridge.value(20))
              |> ignore
              object_3168
            },
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("原请求"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(v_intent, "clear", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.call(v_intent, "prepare", [v_request]), "intent"),
        @bridge.value("create-2"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "organizers see unavailable grant state before filling a launch workbook",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "launchAvailability"), [
            v_app,
            @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
              @bridge.value("2026-11-08T09:00"),
            ]),
          ]),
          "allowed",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "launchAvailability"), [
            v_app,
            @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
              @bridge.value("2026-11-06T09:00"),
            ]),
          ]),
          "reason",
        ),
        @bridge.value("授权尚未开始"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "launchAvailability"), [
            v_app,
            @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
              @bridge.value("2026-11-15T09:00"),
            ]),
          ]),
          "reason",
        ),
        @bridge.value("活动授权已到期"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "launchAvailability"), [
            {
              let object_3661 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3661, v_app,
              ])
              |> ignore
              @bridge.put(
                object_3661,
                "grant",
                {
                  let object_3675 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3675,
                    @bridge.get(v_app, "grant"),
                  ])
                  |> ignore
                  @bridge.put(
                    object_3675,
                    "remaining_instances",
                    @bridge.value(0),
                  )
                  |> ignore
                  object_3675
                },
              )
              |> ignore
              object_3661
            },
            @bridge.invoke(@bridge.get(bindings, "cstMillis"), [
              @bridge.value("2026-11-08T09:00"),
            ]),
          ]),
          "reason",
        ),
        @bridge.value("授权额度已用完"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "publishing preview keeps the actual public wording and schedule without private application fields",
    ),
    @bridge.value(() => {
      let v_activity : @bridge.V = {
        let object_3896 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_3896,
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            {
              let object_3914 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3914, v_launch,
              ])
              |> ignore
              @bridge.put(
                object_3914,
                "lesson",
                @bridge.value("  private-lesson  "),
              )
              |> ignore
              object_3914
            },
            v_app,
          ]),
        ])
        |> ignore
        @bridge.put(object_3896, "scope", @bridge.value("最新作品要求"))
        |> ignore
        @bridge.put(
          object_3896,
          "prize_plan",
          @bridge.value("主办修改后的兑奖方式"),
        )
        |> ignore
        @bridge.put(object_3896, "contact", @bridge.value("private-contact"))
        |> ignore
        @bridge.put(object_3896, "proposal", @bridge.value("private-plan"))
        |> ignore
        @bridge.put(
          object_3896,
          "binding",
          @bridge.object([("provider_path", @bridge.value("/private/provider"))]),
        )
        |> ignore
        object_3896
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_activity, "lesson"),
        @bridge.value("private-lesson"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          @bridge.invoke(@bridge.get(bindings, "launchPayload"), [
            v_launch, v_app,
          ]),
          @bridge.value("lesson"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      let v_rows : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "launchPreviewRows"),
        [v_activity],
      )
      let v_preview : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_rows],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_preview, "includes", [
          @bridge.value("最新作品要求"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_preview, "includes", [
          @bridge.value("主办修改后的兑奖方式"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_rows, "find", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_4389 : @bridge.V = arg_0
            let v_label : @bridge.V = @bridge.get(group_4389, "0")
            @bridge.value(@bridge.equal(v_label, @bridge.value("投票截止")))
          }),
        ]),
        @bridge.list([
          @bridge.value("投票截止"),
          @bridge.value("2026-11-13 17:00"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_preview,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "private-lesson|private-contact|private-plan|private\\/provider",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
