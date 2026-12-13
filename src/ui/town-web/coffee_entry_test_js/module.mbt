///|
/// src/ui/rabbita-town/coffee-entry.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_event : @bridge.V = @bridge.object([
    ("id", @bridge.value("five")),
    ("opens_ms", @bridge.value(100)),
    ("deadline_ms", @bridge.value(200)),
    ("voting_opens_ms", @bridge.value(300)),
    ("voting_closes_ms", @bridge.value(400)),
    ("provider_ready", @bridge.value(true)),
  ])
  let v_snapshot : @bridge.V = @bridge.object([
    ("event", v_event),
    ("server_ms", @bridge.value(100)),
    (
      "gallery",
      @bridge.list([@bridge.object([("id", @bridge.value("public"))])]),
    ),
    (
      "voting",
      @bridge.object([
        ("mode", @bridge.value("builtin")),
        ("phase", @bridge.value("open")),
        (
          "counts",
          @bridge.list([
            @bridge.object([
              ("entry_id", @bridge.value("public")),
              ("eligible", @bridge.value(true)),
            ]),
          ]),
        ),
      ]),
    ),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("one clock changes the invitation at all four boundaries"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.list([
            @bridge.value(99),
            @bridge.value(100),
            @bridge.value(199),
            @bridge.value(200),
            @bridge.value(299),
            @bridge.value(300),
            @bridge.value(399),
            @bridge.value(400),
          ]),
          "map",
          [
            @bridge.value((v_now : @bridge.V) => {
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
                  v_snapshot, v_now,
                ]),
                "phase",
              )
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("waiting"),
          @bridge.value("open"),
          @bridge.value("open"),
          @bridge.value("review"),
          @bridge.value("review"),
          @bridge.value("vote"),
          @bridge.value("vote"),
          @bridge.value("closed"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_652 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_652, v_snapshot,
              ])
              |> ignore
              @bridge.put(object_652, "server_ms", @bridge.value("400"))
              |> ignore
              @bridge.put(
                object_652,
                "awards",
                @bridge.list([
                  @bridge.object([("entry_id", @bridge.value("public"))]),
                ]),
              )
              |> ignore
              object_652
            },
          ]),
          "target",
        ),
        @bridge.value("awards"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_757 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_757, v_snapshot,
              ])
              |> ignore
              @bridge.put(object_757, "server_ms", @bridge.value("400"))
              |> ignore
              @bridge.put(
                object_757,
                "awards",
                @bridge.list([
                  @bridge.object([("entry_id", @bridge.value("withdrawn"))]),
                ]),
              )
              |> ignore
              object_757
            },
          ]),
          "target",
        ),
        @bridge.value("gallery"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "preview, empty roster, no provider, a paused shop and an outage cannot overpromise",
    ),
    @bridge.value(() => {
      for
        item_941 in @bridge.entries(
          @bridge.list([
            @bridge.object([("gallery", @bridge.list([]))]),
            @bridge.object([("voting_preview", @bridge.value(true))]),
            @bridge.object([
              (
                "voting",
                @bridge.object([
                  ("mode", @bridge.value("builtin")),
                  ("phase", @bridge.value("waiting")),
                ]),
              ),
            ]),
            @bridge.object([
              (
                "voting",
                @bridge.object([
                  ("mode", @bridge.value("builtin")),
                  ("phase", @bridge.value("open")),
                  (
                    "counts",
                    @bridge.list([
                      @bridge.object([
                        ("entry_id", @bridge.value("gone")),
                        ("eligible", @bridge.value(true)),
                      ]),
                    ]),
                  ),
                ]),
              ),
            ]),
          ]),
        ) {
        let v_data : @bridge.V = item_941
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
              {
                let object_1152 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1152, v_snapshot,
                ])
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1152, v_data,
                ])
                |> ignore
                object_1152
              },
              @bridge.value(310),
            ]),
            "phase",
          ),
          @bridge.value("vote"),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_1225 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1225, v_snapshot,
              ])
              |> ignore
              @bridge.put(object_1225, "voting", @bridge.null_value) |> ignore
              @bridge.put(
                object_1225,
                "voting_url",
                @bridge.value("https://example.test"),
              )
              |> ignore
              object_1225
            },
            @bridge.value(310),
          ]),
          "phase",
        ),
        @bridge.value("vote"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_1332 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1332, v_snapshot,
              ])
              |> ignore
              @bridge.put(
                object_1332,
                "activity",
                @bridge.object([("generation_allowed", @bridge.value(false))]),
              )
              |> ignore
              object_1332
            },
          ]),
          "phase",
        ),
        @bridge.value("paused"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_1427 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1427, v_snapshot,
              ])
              |> ignore
              @bridge.put(object_1427, "event_remaining", @bridge.value(0))
              |> ignore
              object_1427
            },
          ]),
          "phase",
        ),
        @bridge.value("paused"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_1504 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1504, v_snapshot,
              ])
              |> ignore
              @bridge.put(
                object_1504,
                "event",
                {
                  let object_1523 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_1523, v_event,
                  ])
                  |> ignore
                  @bridge.put(
                    object_1523,
                    "provider_ready",
                    @bridge.value(false),
                  )
                  |> ignore
                  @bridge.put(
                    object_1523,
                    "upload_max_bytes",
                    @bridge.value(12),
                  )
                  |> ignore
                  object_1523
                },
              )
              |> ignore
              object_1504
            },
          ]),
          "phase",
        ),
        @bridge.value("upload"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            {
              let object_1621 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1621, v_snapshot,
              ])
              |> ignore
              @bridge.put(object_1621, "server_ms", @bridge.value(401))
              |> ignore
              @bridge.put(object_1621, "gallery", @bridge.list([])) |> ignore
              object_1621
            },
          ]),
          "target",
        ),
        @bridge.value("exhibit"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            @bridge.object([("event", v_event)]),
          ]),
          "phase",
        ),
        @bridge.value("offline"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "coffeeEntry"), [
            @bridge.null_value,
          ]),
          "phase",
        ),
        @bridge.value("offline"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "public display ignores an out of order response and disconnects without polling",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_requests : @bridge.V = @bridge.list([])
        let v_updates : @bridge.V = @bridge.list([])
        let v_page : @bridge.V = @bridge.checked_construct(
          @bridge.global("EventTarget"),
          [],
        )
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((_v_url : @bridge.V, v_options : @bridge.V) => {
            @bridge.construct(@bridge.global("Promise"), [
              @bridge.value((v_resolve : @bridge.V) => {
                @bridge.call(v_requests, "push", [
                  @bridge.object([
                    ("resolve", v_resolve),
                    ("options", v_options),
                  ]),
                ])
              }),
            ])
          }),
        )
        |> ignore
        let v_stop : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "watchCoffee"),
          [
            @bridge.value("/public"),
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.call(v_updates, "push", [@bridge.get(v_entry, "phase")])
            }),
            v_page,
          ],
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_page, "dispatchEvent", [
              @bridge.checked_construct(@bridge.global("Event"), [
                @bridge.value("visibilitychange"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                  "options",
                ),
                "credentials",
              ),
              @bridge.value("omit"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                    "options",
                  ),
                  "signal",
                ),
                "aborted",
              ),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
              "resolve",
              [@bridge.object([("ok", @bridge.value(false))])],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_snapshot })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.global("setImmediate"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_updates,
              @bridge.list([@bridge.value("offline")]),
            ])
            |> ignore
            @bridge.checked_invoke(v_stop, []) |> ignore
            @bridge.checked_call(v_page, "dispatchEvent", [
              @bridge.checked_construct(@bridge.global("Event"), [
                @bridge.value("visibilitychange"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_requests, "length"),
              @bridge.value(2),
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke(v_stop, []) |> ignore
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "series changes on the server clock within one approved application only",
    ),
    @bridge.value(() => {
      let v_round : @bridge.V = @bridge.value((
        v_id : @bridge.V,
        v_start : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_status : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("published")
        })
        @bridge.object([
          ("id", v_id),
          ("application_id", @bridge.value("merchant")),
          ("status", v_status),
          ("opens_ms", @bridge.invoke(@bridge.global("String"), [v_start])),
          (
            "awards_ms",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.add(v_start, @bridge.value(20)),
            ]),
          ),
        ])
      })
      let v_activities : @bridge.V = @bridge.list([
        @bridge.invoke(v_round, [@bridge.value("last"), @bridge.value(10)]),
        @bridge.invoke(v_round, [@bridge.value("next"), @bridge.value(70)]),
        @bridge.invoke(v_round, [@bridge.value("current"), @bridge.value(40)]),
        @bridge.invoke(v_round, [
          @bridge.value("draft"),
          @bridge.value(45),
          @bridge.value("ready"),
        ]),
        @bridge.invoke(v_round, [
          @bridge.value("expired"),
          @bridge.value(48),
          @bridge.value("revoked"),
        ]),
        {
          let object_3063 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3063,
            @bridge.invoke(v_round, [
              @bridge.value("notours"),
              @bridge.value(49),
            ]),
          ])
          |> ignore
          @bridge.put(object_3063, "application_id", @bridge.value("other"))
          |> ignore
          object_3063
        },
      ])
      let v_current : @bridge.V = @bridge.value((v_server_ms : @bridge.V) => {
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "currentRound"), [
            @bridge.object([
              ("activities", v_activities),
              ("server_ms", v_server_ms),
            ]),
            @bridge.value("merchant"),
          ]),
          "id",
        )
      })
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.list([
            @bridge.value(1),
            @bridge.value(25),
            @bridge.value(36),
            @bridge.value(48),
            @bridge.value(61),
            @bridge.value(76),
            @bridge.value(99),
          ]),
          "map",
          [v_current],
        ),
        @bridge.list([
          @bridge.value("last"),
          @bridge.value("last"),
          @bridge.value("current"),
          @bridge.value("current"),
          @bridge.value("next"),
          @bridge.value("next"),
          @bridge.value("next"),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_activities, @bridge.text(@bridge.value(2))),
        "status",
        @bridge.value("paused"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_current, [@bridge.value(50)]),
        @bridge.value("current"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "currentRound"), [
          @bridge.object([
            ("activities", v_activities),
            ("server_ms", @bridge.value(50)),
          ]),
          @bridge.value("unbound"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "only explicit display consent in the current approved gallery can supply street art",
    ),
    @bridge.value(() => {
      let v_allowed : @bridge.V = @bridge.object([
        (
          "generation_id",
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ),
        ("showcase", @bridge.value(true)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "exhibitedWorks"), [
          @bridge.object([
            (
              "gallery",
              @bridge.list([
                v_allowed,
                {
                  let object_3658 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3658, v_allowed,
                  ])
                  |> ignore
                  @bridge.put(object_3658, "showcase", @bridge.value(false))
                  |> ignore
                  object_3658
                },
                {
                  let object_3686 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3686, v_allowed,
                  ])
                  |> ignore
                  @bridge.put(
                    object_3686,
                    "generation_id",
                    @bridge.value("../secret"),
                  )
                  |> ignore
                  object_3686
                },
              ]),
            ),
          ]),
        ]),
        @bridge.list([v_allowed]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "exhibitedWorks"), [
          @bridge.object([
            ("gallery", @bridge.list([])),
            ("entries", @bridge.list([v_allowed])),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "exhibitedWorks"), [
          @bridge.object([
            (
              "gallery",
              @bridge.list([
                @bridge.object([
                  ("generation_id", @bridge.get(v_allowed, "generation_id")),
                ]),
              ]),
            ),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a recap is scoped to the current revision and does not invent a conversion rate",
    ),
    @bridge.value(() => {
      let v_data : @bridge.V = @bridge.object([
        ("event", v_event),
        ("revision", @bridge.value(2)),
        ("viewer", @bridge.object([("operator", @bridge.value(true))])),
        (
          "recap",
          @bridge.object([
            ("event_id", @bridge.get(v_event, "id")),
            ("revision", @bridge.value(2)),
            ("creators", @bridge.value(0)),
            ("works", @bridge.value(0)),
            ("failed", @bridge.value(0)),
            ("approved", @bridge.value(0)),
            ("pending", @bridge.value(0)),
            ("submitted", @bridge.value(0)),
            ("exhibits", @bridge.value(0)),
            ("channels", @bridge.list([])),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "recapLines"), [v_data]),
          "join",
          [@bridge.value(" ")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("无法计算"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "recapLines"), [
          {
            let object_4251 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4251, v_data,
            ])
            |> ignore
            @bridge.put(object_4251, "revision", @bridge.value(3)) |> ignore
            object_4251
          },
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "recapLines"), [
          {
            let object_4307 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4307, v_data,
            ])
            |> ignore
            @bridge.put(
              object_4307,
              "viewer",
              @bridge.object([("operator", @bridge.value(false))]),
            )
            |> ignore
            object_4307
          },
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "recapLines"), [
          {
            let object_4376 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4376, v_data,
            ])
            |> ignore
            @bridge.put(
              object_4376,
              "activity",
              @bridge.object([("management_allowed", @bridge.value(false))]),
            )
            |> ignore
            object_4376
          },
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  let v_scope_for : @bridge.V = @bridge.value((v_query : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "shopScope"), [
      @bridge.add(@bridge.value("https://example.test/town/?"), v_query),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a shop moves between approved series, independent of a second shop, old print and withdrawn works",
    ),
    @bridge.value(() => {
      let v_program : @bridge.V = @bridge.object([
        ("server_ms", @bridge.value(150)),
        (
          "venues",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("one")),
              ("application_id", @bridge.value("a")),
            ]),
            @bridge.object([
              ("id", @bridge.value("two")),
              ("application_id", @bridge.value("b")),
            ]),
          ]),
        ),
        (
          "activities",
          @bridge.call(
            @bridge.list([
              @bridge.value("a"),
              @bridge.value("b"),
              @bridge.value("c"),
            ]),
            "map",
            [
              @bridge.value((v_label : @bridge.V) => {
                @bridge.object([
                  ("id", @bridge.add(v_label, @bridge.value("1"))),
                  ("application_id", v_label),
                  ("status", @bridge.value("published")),
                  ("opens_ms", @bridge.value(100)),
                  ("awards_ms", @bridge.value(180)),
                ])
              }),
            ],
          ),
        ),
      ])
      let v_chosen : @bridge.V = @bridge.value((v_query : @bridge.V) => {
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "shopRound"), [
            v_program,
            @bridge.invoke(v_scope_for, [v_query]),
          ]),
          "id",
        )
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_chosen, [@bridge.value("venue=one")]),
        @bridge.value("a1"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_program, "venues"),
          @bridge.text(@bridge.value(0)),
        ),
        "application_id",
        @bridge.value("c"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_chosen, [@bridge.value("venue=one")]),
        @bridge.value("c1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_chosen, [@bridge.value("venue=two")]),
        @bridge.value("b1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_chosen, [@bridge.value("series=a")]),
        @bridge.value("a1"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_program, "activities"),
          @bridge.text(@bridge.value(2)),
        ),
        "status",
        @bridge.value("paused"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_chosen, [@bridge.value("venue=one")]),
        @bridge.value("c1"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_program, "activities"),
          @bridge.text(@bridge.value(2)),
        ),
        "status",
        @bridge.value("revoked"),
      )
      |> ignore
      for
        item_5344 in @bridge.entries(
          @bridge.list([
            @bridge.value("venue=one"),
            @bridge.value("venue=wrong"),
            @bridge.value("venue="),
            @bridge.value("venue=two&series=a"),
            @bridge.value("venue=two&venue=one"),
            @bridge.value("series=../a"),
          ]),
        ) {
        let v_query : @bridge.V = item_5344
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(v_chosen, [v_query]),
          @bridge.missing,
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "anonymous endpoints refuse missing shop bindings without falling through to another event",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_root : @bridge.V = @bridge.checked_construct(
          @bridge.global("URL"),
          [@bridge.value("https://example.test/town/")],
        )
        let v_fetch : @bridge.V = @bridge.checked_call(
          @bridge.get(v_t, "mock"),
          "method",
          [
            @bridge.global("globalThis"),
            @bridge.value("fetch"),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          ("server_ms", @bridge.value(3)),
                          ("activities", @bridge.list([])),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(
              @bridge.checked_invoke(@bridge.get(bindings, "publicEndpoint"), [
                @bridge.checked_invoke(v_scope_for, [
                  @bridge.value("venue=shop"),
                ]),
                v_root,
              ]),
              [],
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("暂无公开活动"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_fetch, "mock"), "callCount", []),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_fetch, "mock"), "calls"),
                  @bridge.text(@bridge.value(0)),
                ),
                "arguments",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "pathname",
          ),
          @bridge.value("/town/api/program/public"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_fetch, "mock"), "calls"),
                  @bridge.text(@bridge.value(0)),
                ),
                "arguments",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "credentials",
          ),
          @bridge.value("omit"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(@bridge.get(bindings, "publicEndpoint"), [
              @bridge.null_value, v_root,
            ]),
            "pathname",
          ),
          @bridge.value("/town/api/creative/public"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "local return to a previous activity is scoped by account and venue, with no prompt or image",
    ),
    @bridge.value(() => {
      let v_items : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      let v_storage : @bridge.V = @bridge.object([
        (
          "getItem",
          @bridge.value((v_k : @bridge.V) => @bridge.call(v_items, "get", [v_k])),
        ),
        (
          "setItem",
          @bridge.value((v_k : @bridge.V, v_v : @bridge.V) => {
            @bridge.call(v_items, "set", [v_k, v_v])
          }),
        ),
      ])
      let v_previous : @bridge.V = @bridge.value((
        v_actor : @bridge.V,
        v_id : @bridge.V,
        v_has_works : @bridge.V,
        arg_3 : @bridge.V,
      ) => {
        let v_scope : @bridge.V = @bridge.defaulted(arg_3, () => {
          @bridge.value("venue=one")
        })
        @bridge.invoke(@bridge.get(bindings, "previousActivity"), [
          v_storage,
          @bridge.invoke(v_scope_for, [v_scope]),
          v_actor,
          v_id,
          v_has_works,
        ])
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("a"),
          @bridge.value("last"),
          @bridge.value(true),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("a"),
          @bridge.value("current"),
          @bridge.value(false),
        ]),
        @bridge.value("last"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("b"),
          @bridge.value("current"),
          @bridge.value(false),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("a"),
          @bridge.value("current"),
          @bridge.value(false),
          @bridge.value("venue=two"),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value(""),
          @bridge.value("last"),
          @bridge.value(true),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("a"),
          @bridge.value("current"),
          @bridge.value(true),
        ]),
        @bridge.value("last"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_previous, [
          @bridge.value("a"),
          @bridge.value("last"),
          @bridge.value(true),
        ]),
        @bridge.value("current"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_items, "values", []),
            ]),
          ]),
        ),
        @bridge.list([@bridge.value("current,last")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the window rotates at midnight in Beijing, keeps a pin only while present and handles an empty archive",
    ),
    @bridge.value(() => {
      let v_works : @bridge.V = @bridge.call(
        @bridge.list([@bridge.value("a"), @bridge.value("b")]),
        "map",
        [
          @bridge.value((v_thumb : @bridge.V) => {
            @bridge.object([("work", @bridge.object([("thumb", v_thumb)]))])
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archiveChoice"), [
          v_works,
          @bridge.null_value,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) *
                @bridge.number(@bridge.value(3600000)),
              ),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
        @bridge.get(v_works, @bridge.text(@bridge.value(0))),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archiveChoice"), [
          v_works,
          @bridge.null_value,
          @bridge.value(
            @bridge.number(@bridge.value(16)) *
            @bridge.number(@bridge.value(3600000)),
          ),
        ]),
        @bridge.get(v_works, @bridge.text(@bridge.value(1))),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archiveChoice"), [
          v_works,
          @bridge.value("a"),
          @bridge.value(
            @bridge.number(@bridge.value(16)) *
            @bridge.number(@bridge.value(3600000)),
          ),
        ]),
        @bridge.get(v_works, @bridge.text(@bridge.value(0))),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archiveChoice"), [
          @bridge.call(v_works, "slice", [@bridge.value(1)]),
          @bridge.value("a"),
          @bridge.value(
            @bridge.number(@bridge.value(16)) *
            @bridge.number(@bridge.value(3600000)),
          ),
        ]),
        @bridge.get(v_works, @bridge.text(@bridge.value(1))),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archiveChoice"), [
          @bridge.list([]),
          @bridge.null_value,
          @bridge.value(1),
        ]),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a current operator recap prioritizes one observed issue and never invents an empty-day explanation",
    ),
    @bridge.value(() => {
      let v_feedback : @bridge.V = @bridge.value((v_stats : @bridge.V) => {
        @bridge.invoke(@bridge.get(bindings, "recapLines"), [
          @bridge.object([
            ("revision", @bridge.value(2)),
            ("event", v_event),
            ("viewer", @bridge.object([("operator", @bridge.value(true))])),
            (
              "recap",
              {
                let object_7563 = @bridge.object([])
                @bridge.put(object_7563, "event_id", @bridge.get(v_event, "id"))
                |> ignore
                @bridge.put(object_7563, "revision", @bridge.value(2)) |> ignore
                @bridge.put(object_7563, "works", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "creators", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "submitted", @bridge.value(0))
                |> ignore
                @bridge.put(object_7563, "pending", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "failed", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "approved", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "exhibits", @bridge.value(0)) |> ignore
                @bridge.put(object_7563, "channels", @bridge.list([])) |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_7563, v_stats,
                ])
                |> ignore
                object_7563
              },
            ),
          ]),
        ])
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(
            @bridge.invoke(v_feedback, [
              @bridge.object([
                ("pending", @bridge.value(2)),
                ("failed", @bridge.value(3)),
              ]),
            ]),
            "filter",
            [
              @bridge.value((v_x : @bridge.V) => {
                @bridge.call(v_x, "includes", [@bridge.value("下一期")])
              }),
            ],
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(v_feedback, [
            @bridge.object([
              ("pending", @bridge.value(2)),
              ("failed", @bridge.value(3)),
            ]),
          ]),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("先审核剩余 2"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(v_feedback, [
            @bridge.object([("works", @bridge.value(4))]),
          ]),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("完成 4 件，尚无人投稿"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(v_feedback, [
            @bridge.object([
              ("approved", @bridge.value(2)),
              ("works", @bridge.value(3)),
              ("submitted", @bridge.value(2)),
            ]),
          ]),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("尚无橱窗授权"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        @bridge.call(@bridge.invoke(v_feedback, [@bridge.object([])]), "join", [
          @bridge.value(" "),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("下一期"),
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
      "a renewal needs a live organizer, an available slot and no later round in the same series",
    ),
    @bridge.value(() => {
      let v_grant : @bridge.V = @bridge.object([
        ("status", @bridge.value("active")),
        ("starts_ms", @bridge.value(1)),
        ("ends_ms", @bridge.value(86400000)),
        ("remaining_instances", @bridge.value(1)),
        ("remaining_generation_quota", @bridge.value(4)),
      ])
      let v_app : @bridge.V = @bridge.object([
        ("id", @bridge.value("spring")),
        ("grant", v_grant),
      ])
      let v_round : @bridge.V = @bridge.object([
        ("application_id", @bridge.get(v_app, "id")),
        ("opens_ms", @bridge.value(10)),
        ("awards_ms", @bridge.value(80000)),
        ("status", @bridge.value("published")),
        ("may_manage", @bridge.value(true)),
      ])
      let v_program : @bridge.V = @bridge.object([
        ("server_ms", @bridge.value(100000)),
        ("activities", @bridge.list([v_round])),
        ("applications", @bridge.list([v_app])),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "renewalSource"), [
          v_program, v_round,
        ]),
        v_app,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "renewalSource"), [
          v_program,
          {
            let object_8583 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_8583, v_round,
            ])
            |> ignore
            @bridge.put(object_8583, "may_manage", @bridge.value(false))
            |> ignore
            object_8583
          },
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "renewalSource"), [
          {
            let object_8648 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_8648, v_program,
            ])
            |> ignore
            @bridge.put(
              object_8648,
              "activities",
              @bridge.list([
                {
                  let object_8672 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_8672, v_round,
                  ])
                  |> ignore
                  @bridge.put(object_8672, "status", @bridge.value("ready"))
                  |> ignore
                  @bridge.put(object_8672, "opens_ms", @bridge.value(110000))
                  |> ignore
                  object_8672
                },
              ]),
            )
            |> ignore
            object_8648
          },
          v_round,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      for
        item_8732 in @bridge.entries(
          @bridge.list([
            @bridge.object([("remaining_instances", @bridge.value(0))]),
            @bridge.object([("remaining_generation_quota", @bridge.value(0))]),
            @bridge.object([("ends_ms", @bridge.value(130000))]),
            @bridge.object([("status", @bridge.value("revoked"))]),
          ]),
        ) {
        let v_patch : @bridge.V = item_8732
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(@bridge.get(bindings, "renewalSource"), [
            {
              let object_8877 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_8877, v_program,
              ])
              |> ignore
              @bridge.put(
                object_8877,
                "applications",
                @bridge.list([
                  {
                    let object_8903 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_8903, v_app,
                    ])
                    |> ignore
                    @bridge.put(
                      object_8903,
                      "grant",
                      {
                        let object_8917 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_8917, v_grant,
                        ])
                        |> ignore
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_8917, v_patch,
                        ])
                        |> ignore
                        object_8917
                      },
                    )
                    |> ignore
                    object_8903
                  },
                ]),
              )
              |> ignore
              object_8877
            },
            v_round,
          ]),
          @bridge.null_value,
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a retained original, the next invitation and a published note have independent destinations",
    ),
    @bridge.value(() => {
      let v_original : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_scope : @bridge.V = @bridge.object([
        ("key", @bridge.value("venue")),
        ("value", @bridge.value("shop-a")),
      ])
      let v_root : @bridge.V = @bridge.value("https://town.test/town/")
      let v_work : @bridge.V = @bridge.object([
        ("id", @bridge.call(@bridge.value("1"), "repeat", [@bridge.value(64)])),
        (
          "generation_id",
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ),
        ("showcase", @bridge.value(true)),
        ("retain", @bridge.value(true)),
      ])
      let v_entry : @bridge.V = @bridge.object([
        (
          "activity_id",
          @bridge.call(@bridge.value("2"), "repeat", [@bridge.value(64)]),
        ),
        ("work", v_work),
        (
          "link",
          @bridge.object([
            ("section", @bridge.value("events")),
            ("id", @bridge.value("g3")),
            ("title", @bridge.value("一杯知识")),
          ]),
        ),
      ])
      let v_visit : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "visitLinks"),
        [v_scope, v_root, v_entry],
      )
      v_original.val = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(v_visit, "original"),
      ])
      v_next.val = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(@bridge.get(v_visit, "next"), "href"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_original.val, "searchParams"), "get", [
          @bridge.value("entry"),
        ]),
        @bridge.get(v_work, "id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_original.val, "searchParams"), "get", [
          @bridge.value("activity"),
        ]),
        @bridge.get(v_entry, "activity_id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_next.val, "searchParams"), "get", [
          @bridge.value("street-content"),
        ]),
        @bridge.value("events/g3"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_next.val, "searchParams"), "get", [
          @bridge.value("venue"),
        ]),
        @bridge.get(v_scope, "value"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_next.val, "searchParams"), "has", [
          @bridge.value("activity"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_next.val, "pathname"),
        @bridge.value("/town/"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
              v_scope,
              v_root,
              {
                let object_9900 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_9900, v_entry,
                ])
                |> ignore
                @bridge.put(
                  object_9900,
                  "link",
                  @bridge.object([
                    ("section", @bridge.value("stories")),
                    ("id", @bridge.value("note")),
                  ]),
                )
                |> ignore
                object_9900
              },
            ]),
            "next",
          ),
          "label",
        ),
        @bridge.value("看讲解"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
            v_scope,
            v_root,
            {
              let object_10003 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_10003, v_entry,
              ])
              |> ignore
              @bridge.put(object_10003, "link", @bridge.null_value) |> ignore
              object_10003
            },
          ]),
          "next",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
            v_scope,
            v_root,
            {
              let object_10074 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_10074, v_entry,
              ])
              |> ignore
              @bridge.put(
                object_10074,
                "link",
                @bridge.object([
                  ("section", @bridge.value("events")),
                  ("id", @bridge.value("../admin")),
                ]),
              )
              |> ignore
              object_10074
            },
          ]),
          "next",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
          v_scope,
          v_root,
          {
            let object_10173 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_10173, v_entry,
            ])
            |> ignore
            @bridge.put(
              object_10173,
              "work",
              {
                let object_10188 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_10188, v_work,
                ])
                |> ignore
                @bridge.put(object_10188, "retain", @bridge.value(false))
                |> ignore
                object_10188
              },
            )
            |> ignore
            object_10173
          },
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
          v_scope,
          v_root,
          {
            let object_10257 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_10257, v_entry,
            ])
            |> ignore
            @bridge.put(
              object_10257,
              "work",
              {
                let object_10272 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_10272, v_work,
                ])
                |> ignore
                @bridge.put(object_10272, "showcase", @bridge.value(false))
                |> ignore
                object_10272
              },
            )
            |> ignore
            object_10257
          },
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
          @bridge.object([
            ("key", @bridge.value("series")),
            ("value", @bridge.value("shop-a")),
          ]),
          v_root,
          v_entry,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "visitLinks"), [
          v_scope, v_root, @bridge.null_value,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "an operator sees a question, not an inferred preference, when people keep their work private",
    ),
    @bridge.value(() => {
      let v_data : @bridge.V = @bridge.object([
        ("revision", @bridge.value(2)),
        ("event", v_event),
        ("viewer", @bridge.object([("operator", @bridge.value(true))])),
        (
          "recap",
          @bridge.object([
            ("event_id", @bridge.get(v_event, "id")),
            ("revision", @bridge.value(2)),
            ("works", @bridge.value(4)),
            ("submitted", @bridge.value(0)),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "recapSuggestion"), [v_data]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("想私藏"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "recapSuggestion"), [
          {
            let object_10730 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_10730, v_data,
            ])
            |> ignore
            @bridge.put(object_10730, "revision", @bridge.value(3)) |> ignore
            object_10730
          },
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "recapSuggestion"), [
          {
            let object_10788 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_10788, v_data,
            ])
            |> ignore
            @bridge.put(
              object_10788,
              "viewer",
              @bridge.object([("operator", @bridge.value(false))]),
            )
            |> ignore
            object_10788
          },
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
