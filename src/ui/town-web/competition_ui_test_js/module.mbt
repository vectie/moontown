///|
/// src/ui/rabbita-town/competition-ui.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_metric_track : @bridge.V = @bridge.value(() => {
    @bridge.object([
      ("id", @bridge.value("speed")),
      ("name", @bridge.value("Speed")),
      ("scoring_mode", @bridge.value("metric")),
      ("runner_key", @bridge.value("voice-benchmark")),
      (
        "metrics",
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("latency")),
            ("label", @bridge.value("Latency")),
            ("unit", @bridge.value("ms")),
            ("direction", @bridge.value("min")),
            ("baseline", @bridge.value(100)),
            ("weight", @bridge.value(1)),
          ]),
        ]),
      ),
      (
        "gates",
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("latency-gate")),
            ("label", @bridge.value("Latency cap")),
            ("metric_id", @bridge.value("latency")),
            ("comparison", @bridge.value("lte")),
            ("threshold", @bridge.value(200)),
          ]),
        ]),
      ),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "competition builder rejects ambiguous tracks and unresolved qualification metrics",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "validateTracks"), [
                  @bridge.list([@bridge.invoke(v_metric_track, [])]),
                ]),
                @bridge.text(@bridge.value(0)),
              ),
              "metrics",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "direction",
        ),
        @bridge.value("min"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateTracks"), [
            @bridge.list([
              @bridge.invoke(v_metric_track, []),
              @bridge.invoke(v_metric_track, []),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("unique ID"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_invalid : @bridge.V = @bridge.invoke(v_metric_track, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_invalid, "gates"),
          @bridge.text(@bridge.value(0)),
        ),
        "metric_id",
        @bridge.value("missing"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateTracks"), [
            @bridge.list([v_invalid]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("reference a metric"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_no_runner : @bridge.V = @bridge.invoke(v_metric_track, [])
      @bridge.put(v_no_runner, "runner_key", @bridge.value("")) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateTracks"), [
            @bridge.list([v_no_runner]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("registered benchmark runner"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_zero_baseline : @bridge.V = @bridge.invoke(v_metric_track, [])
      @bridge.put(
        @bridge.get(
          @bridge.get(v_zero_baseline, "metrics"),
          @bridge.text(@bridge.value(0)),
        ),
        "baseline",
        @bridge.value(0),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateTracks"), [
            @bridge.list([v_zero_baseline]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("positive baseline"),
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
      "FAQ search includes categories and answers, with case insensitive matching",
    ),
    @bridge.value(() => {
      let v_items : @bridge.V = @bridge.list([
        @bridge.object([
          ("category", @bridge.value("Teams")),
          ("question", @bridge.value("How do I join?")),
          ("answer", @bridge.value("Accept an invitation.")),
        ]),
        @bridge.object([
          ("category", @bridge.value("Judging")),
          ("question", @bridge.value("When?")),
          ("answer", @bridge.value("After the deadline.")),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "filterFAQ"), [
          v_items,
          @bridge.value("INVITATION"),
        ]),
        @bridge.list([@bridge.get(v_items, @bridge.text(@bridge.value(0)))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "filterFAQ"), [
          v_items,
          @bridge.value(" teams "),
        ]),
        @bridge.list([@bridge.get(v_items, @bridge.text(@bridge.value(0)))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "filterFAQ"), [
          v_items,
          @bridge.value("missing"),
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
      "artifact, partner and evidence links reject executable URL schemes",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "safeExternalURL"), [
          @bridge.value("javascript:alert(1)"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "safeExternalURL"), [
          @bridge.value("data:text/html,<script>"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "safeExternalURL"), [
          @bridge.value("https://example.org/source"),
        ]),
        @bridge.value("https://example.org/source"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "submission receipts distinguish pending, failure, approval and appeal",
    ),
    @bridge.value(() => {
      let v_submission : @bridge.V = @bridge.object([
        ("id", @bridge.value("solution-1")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "submissionStatus"), [v_submission]),
        @bridge.value("Awaiting review"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "submissionStatus"), [
          v_submission,
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.get(v_submission, "id")),
              ("state", @bridge.value("failed")),
            ]),
          ]),
        ]),
        @bridge.value("Run failed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "submissionStatus"), [
          v_submission,
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.get(v_submission, "id")),
              ("state", @bridge.value("approved")),
            ]),
          ]),
        ]),
        @bridge.value("Approved · provisional"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "submissionStatus"), [
          v_submission,
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.get(v_submission, "id")),
              ("state", @bridge.value("approved")),
              (
                "reason",
                @bridge.value(
                  "Unranked: qualification gates failed · quality 70 %; requires at least 75 %",
                ),
              ),
            ]),
          ]),
        ]),
        @bridge.value("Approved · unranked"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "submissionStatus"), [
          v_submission,
          @bridge.list([]),
          @bridge.list([]),
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.get(v_submission, "id")),
              ("state", @bridge.value("open")),
            ]),
          ]),
        ]),
        @bridge.value("Appeal open"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "editor construction respects read-only textarea and select type properties",
    ),
    @bridge.value(() => {
      let v_document : @bridge.V = {
        let object_3059 = @bridge.object([])
        @bridge.put(
          object_3059,
          "createElement",
          @bridge.value((v_tag : @bridge.V) => {
            let v_element : @bridge.V = {
              let object_3102 = @bridge.object([])
              @bridge.put(
                object_3102,
                "tagName",
                @bridge.call(v_tag, "toUpperCase", []),
              )
              |> ignore
              @bridge.put(object_3102, "dataset", @bridge.object([])) |> ignore
              @bridge.put(object_3102, "options", @bridge.list([])) |> ignore
              @bridge.put(
                object_3102,
                "add",
                @bridge.value((v_option : @bridge.V) => {
                  @bridge.call(@bridge.get(object_3102, "options"), "push", [
                    v_option,
                  ])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              object_3102
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_tag, @bridge.value("textarea"))),
                  () => {
                    @bridge.value(@bridge.equal(v_tag, @bridge.value("select")))
                  },
                ),
              ) {
              @bridge.call(@bridge.global("Object"), "defineProperty", [
                v_element,
                @bridge.value("type"),
                @bridge.object([
                  (
                    "get",
                    @bridge.value(() => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_tag, @bridge.value("textarea")),
                          ),
                        ) {
                        @bridge.value("textarea")
                      } else {
                        @bridge.value("select-one")
                      }
                    }),
                  ),
                ]),
              ])
              |> ignore
            }
            return v_element
          }),
        )
        |> ignore
        object_3059
      }
      let v_description : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createEditorControl"),
        [
          v_document,
          @bridge.value("description"),
          @bridge.value("Build a working demo"),
          @bridge.object([
            ("multiline", @bridge.value(true)),
            ("required", @bridge.value(true)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_description, "type"),
        @bridge.value("textarea"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_description, "value"),
        @bridge.value("Build a working demo"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_description, "required"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_description, "rows"),
        @bridge.value(2),
      ])
      |> ignore
      let v_scoring : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createEditorControl"),
        [
          v_document,
          @bridge.value("scoring_mode"),
          @bridge.value("metric"),
          @bridge.object([
            (
              "choices",
              @bridge.list([
                @bridge.list([
                  @bridge.value("rubric"),
                  @bridge.value("Human review"),
                ]),
                @bridge.list([
                  @bridge.value("metric"),
                  @bridge.value("Measured benchmark"),
                ]),
              ]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_scoring, "type"),
        @bridge.value("select-one"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_scoring, "value"),
        @bridge.value("metric"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_scoring, "options"), "map", [
          @bridge.value((v_option : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_option, "value"),
              @bridge.get(v_option, "textContent"),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value("rubric"), @bridge.value("Human review")]),
          @bridge.list([
            @bridge.value("metric"),
            @bridge.value("Measured benchmark"),
          ]),
        ]),
      ])
      |> ignore
      let v_points : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createEditorControl"),
        [
          v_document,
          @bridge.value("weight"),
          @bridge.value(1),
          @bridge.object([
            ("type", @bridge.value("number")),
            ("min", @bridge.value("0.1")),
            ("step", @bridge.value("any")),
            ("required", @bridge.value(true)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_points, "type"),
        @bridge.value("number"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_points, "min"),
        @bridge.value("0.1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_points, "step"),
        @bridge.value("any"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "competition calendar validates time zone and registration before submissions",
    ),
    @bridge.value(() => {
      let v_calendar : @bridge.V = @bridge.object([
        ("timezone", @bridge.value("Asia/Shanghai")),
        ("registration_open_ms", @bridge.value("100")),
        ("registration_close_ms", @bridge.value("300")),
        ("submission_open_ms", @bridge.value("200")),
        ("review_close_ms", @bridge.value("500")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "validateCompetitionCalendar"), [
          v_calendar,
          @bridge.value("400"),
        ]),
        v_calendar,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateCompetitionCalendar"), [
            {
              let object_4669 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_4669, v_calendar,
              ])
              |> ignore
              @bridge.put(
                object_4669,
                "timezone",
                @bridge.value("Mars/Olympus"),
              )
              |> ignore
              object_4669
            },
            @bridge.value("400"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("valid IANA time zone"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateCompetitionCalendar"), [
            {
              let object_4794 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_4794, v_calendar,
              ])
              |> ignore
              @bridge.put(
                object_4794,
                "submission_open_ms",
                @bridge.value("50"),
              )
              |> ignore
              object_4794
            },
            @bridge.value("400"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("registration opens"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateCompetitionCalendar"), [
            {
              let object_4917 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_4917, v_calendar,
              ])
              |> ignore
              @bridge.put(
                object_4917,
                "registration_close_ms",
                @bridge.value("450"),
              )
              |> ignore
              object_4917
            },
            @bridge.value("400"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Calendar order"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "validateCompetitionCalendar"), [
            {
              let object_5040 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_5040, v_calendar,
              ])
              |> ignore
              @bridge.put(object_5040, "review_close_ms", @bridge.value("350"))
              |> ignore
              object_5040
            },
            @bridge.value("400"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Calendar order"),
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
      "metric-only competitions accept an empty rubric while human tracks require it",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseCompetitionRubric"), [
          @bridge.value(""),
          @bridge.list([@bridge.invoke(v_metric_track, [])]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseCompetitionRubric"), [
            @bridge.value(""),
            @bridge.list([
              @bridge.object([("scoring_mode", @bridge.value("rubric"))]),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("rubric criteria"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseCompetitionRubric"), [
            @bridge.value(""),
            @bridge.list([
              @bridge.invoke(v_metric_track, []),
              @bridge.object([("scoring_mode", @bridge.value("rubric"))]),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("rubric criteria"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseCompetitionRubric"), [
          @bridge.value("quality | Solution quality | 100"),
          @bridge.list([
            @bridge.object([("scoring_mode", @bridge.value("rubric"))]),
          ]),
        ]),
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("quality")),
            ("label", @bridge.value("Solution quality")),
            ("max_points", @bridge.value(100)),
          ]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
