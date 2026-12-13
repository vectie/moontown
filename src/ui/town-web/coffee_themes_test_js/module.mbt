///|
/// src/ui/rabbita-town/coffee-themes.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_second : @bridge.V = @bridge.object([
    ("id", @bridge.value("banxing-coffee-20261116")),
    ("topic", @bridge.value("变身")),
  ])
  let v_third : @bridge.V = @bridge.object([
    ("id", @bridge.value("banxing-coffee-20261123")),
    ("topic", @bridge.value("暖暖")),
  ])
  let v_fourth : @bridge.V = @bridge.object([
    ("id", @bridge.value("banxing-coffee-20261130")),
    ("topic", @bridge.value("把冬天泡开")),
  ])
  let v_fifth : @bridge.V = @bridge.object([
    ("id", @bridge.value("banxing-coffee-20261207")),
    ("topic", @bridge.value("就让这大雪落下")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fifth round has snowfall prompts, suggested names and an evergreen claim QR",
    ),
    @bridge.value(() => {
      let v_guide : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "creationGuide"),
        [v_fifth],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_guide, "key"),
        @bridge.value("snowfall"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_guide, "reference"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("snowfall-reference"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_guide, "prompts"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.get(v_x, @bridge.text(@bridge.value(0)))
          }),
        ]),
        @bridge.list([
          @bridge.value("雪落未来中心"),
          @bridge.value("把风雪留在窗外"),
          @bridge.value("雪落成诗"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          v_fifth,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("就让这大雪落下"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  我自己的雪  "),
          v_fifth,
        ]),
        @bridge.value("我自己的雪"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creationGuide"), [
            @bridge.object([
              ("id", @bridge.value("banxing-coffee-week05-qa-20261207")),
            ]),
          ]),
          "key",
        ),
        @bridge.value("snowfall"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("雪夜的灯窗"),
          @bridge.value(0),
          v_fifth,
        ]),
        @bridge.value("雪夜留灯"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [v_fifth]),
          "kind",
        ),
        @bridge.value("community"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [v_fifth]),
          "expired",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fourth round uses winter prompts and evergreen claim QR without replacing custom work",
    ),
    @bridge.value(() => {
      let v_guide : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "creationGuide"),
        [v_fourth],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_guide, "key"),
        @bridge.value("winter"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_guide, "reference"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("winter-reference"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          v_fourth,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("雪城"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  我的冬日  "),
          v_fourth,
        ]),
        @bridge.value("我的冬日"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_guide, "prompts"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.get(v_x, @bridge.text(@bridge.value(0)))
          }),
        ]),
        @bridge.list([
          @bridge.value("泡开雪城"),
          @bridge.value("杯沿解冻"),
          @bridge.value("心事回暖"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creationGuide"), [
            @bridge.object([
              ("id", @bridge.value("banxing-coffee-week04-qa-20261127")),
            ]),
          ]),
          "key",
        ),
        @bridge.value("winter"),
      ])
      |> ignore
      let v_claim : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "claimGroup"),
        [
          v_fourth,
          @bridge.call(@bridge.global("Date"), "parse", [
            @bridge.value("2026-12-04T20:00:00+08:00"),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_claim, "kind"),
        @bridge.value("community"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_claim, "expired"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_claim, "src"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("community-qr"),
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
      "third round uses warm defaults, names and reference without replacing custom prompts",
    ),
    @bridge.value(() => {
      let v_guide : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "creationGuide"),
        [v_third],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_guide, "key"),
        @bridge.value("warm"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_guide, "reference"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("warm-reference"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          v_third,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("暹罗猫"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          v_third,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("水晶|蝶翼"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  我的暖暖故事  "),
          v_third,
        ]),
        @bridge.value("我的暖暖故事"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_guide, "prompts"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.get(v_x, @bridge.text(@bridge.value(0)))
          }),
        ]),
        @bridge.list([
          @bridge.value("暖暖相伴"),
          @bridge.value("一束晨光"),
          @bridge.value("慢半拍"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("暹罗猫和拉花"),
          @bridge.value(0),
          v_third,
        ]),
        @bridge.value("暖暖相伴"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creationGuide"), [
            @bridge.object([
              ("id", @bridge.value("banxing-coffee-week03-qa-20261123")),
            ]),
          ]),
          "key",
        ),
        @bridge.value("warm"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "third round uses the supplied group code and its own expiry boundary",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_third,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-29T23:59:59+08:00"),
            ]),
          ]),
          "src",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("claim-group-20261123"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_third,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-29T23:59:59+08:00"),
            ]),
          ]),
          "expired",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_third,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-30T00:00:00+08:00"),
            ]),
          ]),
          "expired",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_second,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-23T00:00:00+08:00"),
            ]),
          ]),
          "expired",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "old shared entries return to their archived event without redirecting current entries or activities",
    ),
    @bridge.value(() => {
      let v_base : @bridge.V = @bridge.add(
        @bridge.value("https://example.test/town/coffee-contest.html?entry="),
        @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
      )
      let v_old : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
          @bridge.add(
            @bridge.add(
              @bridge.add(v_base, @bridge.value("&campaign=")),
              @bridge.get(v_second, "id"),
            ),
            @bridge.value("#gallery"),
          ),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_old, "pathname"),
        @bridge.value("/coffee-week02/coffee-contest.html"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_old, "searchParams"), "get", [
          @bridge.value("entry"),
        ]),
        @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_old, "hash"),
        @bridge.value("#gallery"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("URL"), [
            @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
              @bridge.add(
                @bridge.add(v_base, @bridge.value("&campaign=")),
                @bridge.get(v_third, "id"),
              ),
            ]),
          ]),
          "pathname",
        ),
        @bridge.value("/coffee-week03/coffee-contest.html"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("URL"), [
            @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
              @bridge.add(
                @bridge.add(v_base, @bridge.value("&campaign=")),
                @bridge.get(v_fourth, "id"),
              ),
            ]),
          ]),
          "pathname",
        ),
        @bridge.value("/coffee-week04/coffee-contest.html"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
          @bridge.add(
            @bridge.add(v_base, @bridge.value("&campaign=")),
            @bridge.get(v_fifth, "id"),
          ),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
          @bridge.add(
            @bridge.add(
              @bridge.add(v_base, @bridge.value("&campaign=")),
              @bridge.get(v_second, "id"),
            ),
            @bridge.value("&activity=custom"),
          ),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "archivedShareHref"), [
          @bridge.add(
            @bridge.value(
              "https://example.test/coffee-week02/coffee-contest.html?entry=x&campaign=",
            ),
            @bridge.get(v_second, "id"),
          ),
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
      "a new round may start at revision zero while stale snapshots of the same round stay rejected",
    ),
    @bridge.value(() => {
      let v_old : @bridge.V = @bridge.object([
        ("event", @bridge.object([("id", @bridge.value("first"))])),
        ("viewer", @bridge.object([("account_id", @bridge.value("A"))])),
        ("revision", @bridge.value(54)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "staleSnapshot"), [
          v_old,
          @bridge.object([
            ("event", @bridge.object([("id", @bridge.get(v_second, "id"))])),
            ("viewer", @bridge.object([("account_id", @bridge.value("A"))])),
            ("revision", @bridge.value(0)),
          ]),
          @bridge.value("A"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "staleSnapshot"), [
          v_old,
          {
            let object_4267 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4267, v_old,
            ])
            |> ignore
            @bridge.put(object_4267, "revision", @bridge.value(53)) |> ignore
            object_4267
          },
          @bridge.value("A"),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "staleSnapshot"), [
          v_old,
          {
            let object_4333 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4333, v_old,
            ])
            |> ignore
            @bridge.put(object_4333, "revision", @bridge.value(54)) |> ignore
            object_4333
          },
          @bridge.value("A"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the second round uses its own visible default without replacing a custom prompt",
    ),
    @bridge.value(() => {
      let v_guide : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "creationGuide"),
        [v_second],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          v_second,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("水晶咖啡杯"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  我的原创变身  "),
          v_second,
        ]),
        @bridge.value("我的原创变身"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
          @bridge.object([("id", @bridge.value("banxing-coffee-20261106"))]),
        ]),
        @bridge.get(bindings, "DEFAULT_PROMPT"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_guide, "prompts"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.get(v_x, @bridge.text(@bridge.value(0)))
          }),
        ]),
        @bridge.list([
          @bridge.value("折光变身"),
          @bridge.value("自我成蝶"),
          @bridge.value("风雨蜕变"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value(""),
          @bridge.value(0),
          v_second,
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("光"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("茧中蝶翼"),
          @bridge.value(0),
          v_second,
        ]),
        @bridge.value("破茧的一杯"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creationGuide"), [
            @bridge.object([
              ("id", @bridge.value("another-event")),
              ("topic", @bridge.value("街区摄影")),
            ]),
          ]),
          "key",
        ),
        @bridge.value("first"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the fresh group invitation belongs to round two and expires on its printed date",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_second,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-22T23:59:59+08:00"),
            ]),
          ]),
          "expired",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            v_second,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-23T00:00:00+08:00"),
            ]),
          ]),
          "expired",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [v_second]),
          "src",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("20261116"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            @bridge.object([("id", @bridge.value("banxing-coffee-20261106"))]),
          ]),
          "src",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("20261109"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
          @bridge.object([("id", @bridge.value("unrelated"))]),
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
      "a stable page can change rounds without losing old drafts or inheriting them into the new round",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_previous : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "localStorage",
        )
        let v_storage : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "localStorage",
          @bridge.object([
            (
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.alternative(@bridge.call(v_storage, "get", [v_key]), () => {
                  @bridge.null_value
                })
              }),
            ),
            (
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_storage, "set", [v_key, v_value])
              }),
            ),
          ]),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_scope : @bridge.V = @bridge.value(
              "https://example.test/town/api/creative/",
            )
            @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "draftStore"), [
                v_scope,
              ]),
              "write",
              [
                @bridge.value("A"),
                @bridge.object([
                  ("prompt", @bridge.value("首期未完成的提示词")),
                  ("title", @bridge.value("首期作品")),
                ]),
              ],
            )
            |> ignore
            let v_first : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "scopedDraftStore"),
              [v_scope, @bridge.value("banxing-coffee-20261106")],
            )
            let v_next : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "scopedDraftStore"),
              [v_scope, @bridge.get(v_second, "id")],
            )
            let v_warm : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "scopedDraftStore"),
              [v_scope, @bridge.get(v_third, "id")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_next, "read", [@bridge.value("A")]),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(v_first, "read", [@bridge.value("A")]),
                ),
                "prompt",
              ),
              @bridge.value("首期未完成的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_storage, "has", [
                @bridge.checked_invoke(@bridge.get(bindings, "draftKey"), [
                  v_scope,
                  @bridge.value("A"),
                ]),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_next, "write", [
              @bridge.value("A"),
              @bridge.object([
                ("prompt", @bridge.value("第二期的提示词")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_warm, "read", [@bridge.value("A")]),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(v_warm, "write", [
              @bridge.value("A"),
              @bridge.object([
                ("prompt", @bridge.value("第三期暖暖的提示词")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "scopedDraftStore"),
                    [v_scope, @bridge.get(v_fourth, "id")],
                  ),
                  "read",
                  [@bridge.value("A")],
                ),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(
                @bridge.get(bindings, "scopedDraftStore"),
                [v_scope, @bridge.get(v_fourth, "id")],
              ),
              "write",
              [
                @bridge.value("A"),
                @bridge.object([
                  ("prompt", @bridge.value("第四期尚未投稿的草稿")),
                ]),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "scopedDraftStore"),
                    [v_scope, @bridge.get(v_fifth, "id")],
                  ),
                  "read",
                  [@bridge.value("A")],
                ),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [
                        @bridge.value(
                          "https://example.test/coffee-week04/api/creative/",
                        ),
                        @bridge.get(v_fourth, "id"),
                      ],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第四期尚未投稿的草稿"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [v_scope, @bridge.get(v_fourth, "id")],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第四期尚未投稿的草稿"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [
                        @bridge.value(
                          "https://example.test/coffee-week03/api/creative/",
                        ),
                        @bridge.get(v_third, "id"),
                      ],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第三期暖暖的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [v_scope, @bridge.get(v_third, "id")],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第三期暖暖的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [v_scope, @bridge.get(v_second, "id")],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第二期的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [
                        @bridge.value(
                          "https://example.test/coffee-week02/api/creative/",
                        ),
                        @bridge.get(v_second, "id"),
                      ],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第二期的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "scopedDraftStore"),
                      [v_scope, @bridge.get(v_second, "id")],
                    ),
                    "read",
                    [@bridge.value("A")],
                  ),
                ),
                "prompt",
              ),
              @bridge.value("第二期的提示词"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_call(v_first, "read", [@bridge.value("A")]),
                ),
                "title",
              ),
              @bridge.value("首期作品"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_next, "read", [@bridge.value("B")]),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "scopedDraftStore"),
                    [
                      @bridge.value(
                        "https://example.test/coffee-qa/api/creative/",
                      ),
                      @bridge.get(v_second, "id"),
                    ],
                  ),
                  "read",
                  [@bridge.value("A")],
                ),
              ),
              @bridge.null_value,
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "localStorage", v_previous)
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
