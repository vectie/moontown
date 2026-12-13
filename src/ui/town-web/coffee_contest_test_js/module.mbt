///|
/// src/ui/rabbita-town/coffee-contest.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "sharing exposes only an approved public snapshot and strips private URL data",
    ),
    @bridge.value(() => {
      let v_id : @bridge.V = @bridge.call(@bridge.value("a"), "repeat", [
        @bridge.value(64),
      ])
      let v_entry : @bridge.V = @bridge.object([
        ("id", v_id),
        ("title", @bridge.value("我的作品")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shareableEntry"), [
          @bridge.object([
            (
              "entries",
              @bridge.list([
                {
                  let object_711 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_711, v_entry,
                  ])
                  |> ignore
                  @bridge.put(object_711, "state", @bridge.value("approved"))
                  |> ignore
                  object_711
                },
              ]),
            ),
            ("gallery", @bridge.list([])),
          ]),
          v_id,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shareableEntry"), [
          @bridge.object([("gallery", @bridge.list([v_entry]))]),
          v_id,
        ]),
        v_entry,
      ])
      |> ignore
      let v_link : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.invoke(@bridge.get(bindings, "publicShareLink"), [
          @bridge.value(
            "https://example.test/moontown/coffee-contest.html?activity=coffee_2&token=secret&prompt=private#moderation",
          ),
          v_id,
          @bridge.value("coffee_2"),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_link, "searchParams"), "get", [
          @bridge.value("activity"),
        ]),
        @bridge.value("coffee_2"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_link, "searchParams"), "get", [
          @bridge.value("entry"),
        ]),
        v_id,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_link, "searchParams"), "get", [
          @bridge.value("source"),
        ]),
        @bridge.value("work-share"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_link, "searchParams"), "has", [
          @bridge.value("token"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_link, "searchParams"), "has", [
          @bridge.value("prompt"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_link, "hash"),
        @bridge.value("#gallery"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "publicShareLink"), [
            @bridge.get(v_link, "href"),
            @bridge.value("bad"),
            @bridge.value("coffee"),
          ])
        }),
      ])
      |> ignore
      let v_event : @bridge.V = @bridge.object([
        ("voting_opens_ms", @bridge.value("10")),
        ("voting_closes_ms", @bridge.value("20")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "shareCaption"), [
          v_event,
          @bridge.value(9),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("即将"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "shareCaption"), [
          v_event,
          @bridge.value(10),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("投票"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "shareCaption"), [
          v_event,
          @bridge.value(20),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("结果"),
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
      "suggestions follow the selected artwork theme, including a blank upload prompt",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("咖啡里的森林"),
        ]),
        @bridge.value("一口小森林"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("杯里小城"),
        ]),
        @bridge.value("小城还没醒"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.get(bindings, "DEFAULT_PROMPT"),
        ]),
        @bridge.value("小城还没醒"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("杯里小城"),
          @bridge.value(1),
        ]),
        @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
          @bridge.value("杯里小城"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
                @bridge.value(""),
              ]),
              "length",
            ),
            @bridge.value(60),
            "<",
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "nickname memory follows the account across events and never crosses accounts",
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
            let v_a : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "draftStore"),
              [@bridge.value("event-a")],
            )
            let v_b : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "draftStore"),
              [@bridge.value("event-b")],
            )
            @bridge.checked_call(v_a, "writeNickname", [
              @bridge.value("creator-a"),
              @bridge.value("清晨小城"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_b, "readNickname", [
                  @bridge.value("creator-a"),
                ]),
              ),
              @bridge.value("清晨小城"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_b, "readNickname", [
                  @bridge.value("creator-b"),
                ]),
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(v_a, "writeNickname", [
              @bridge.value(""),
              @bridge.value("访客"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_storage, "has", [
                @bridge.checked_invoke(@bridge.get(bindings, "nicknameKey"), [
                  @bridge.value(""),
                ]),
              ]),
              @bridge.value(false),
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
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the lazy MoonBit QR encoder emits a bounded square with intact finder patterns",
    ),
    @bridge.value(() => {
      let v_link : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "publicShareLink"),
        [
          @bridge.value("https://example.test/moontown/coffee-contest.html"),
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
          @bridge.value("coffee"),
        ],
      )
      let v_code : @bridge.V = @bridge.invoke(@bridge.get(bindings, "matrix"), [
        v_link,
      ])
      let v_size : @bridge.V = @bridge.get(
        v_code,
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_code, "length"),
        @bridge.add(
          @bridge.value(1),
          @bridge.value(@bridge.number(v_size) * @bridge.number(v_size)),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_size, @bridge.value(21), ">=")),
          () => @bridge.value(@bridge.compare(v_size, @bridge.value(177), "<=")),
        ),
      ])
      |> ignore
      for
        item_2856 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(0), @bridge.value(0)]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_size) - @bridge.number(@bridge.value(7)),
              ),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_size) - @bridge.number(@bridge.value(7)),
              ),
            ]),
          ]),
        ) {
        let group_2866 : @bridge.V = item_2856
        let v_x : @bridge.V = @bridge.get(group_2866, "0")
        let v_y : @bridge.V = @bridge.get(group_2866, "1")
        let mut v_row : @bridge.V = @bridge.value(0)
        let mut first_2911 = true
        while true {
          if first_2911 {
            first_2911 = false
          } else {
            ({
              let prior = v_row
              ({
                v_row = @bridge.add(v_row, @bridge.value(1))
                v_row
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_row, @bridge.value(7), "<")),
            ) {
            break
          }
          let mut v_col : @bridge.V = @bridge.value(0)
          let mut first_2937 = true
          while true {
            if first_2937 {
              first_2937 = false
            } else {
              ({
                let prior = v_col
                ({
                  v_col = @bridge.add(v_col, @bridge.value(1))
                  v_col
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_col, @bridge.value(7), "<")),
              ) {
              break
            }
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                v_code,
                @bridge.text(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value(1),
                        @bridge.value(
                          @bridge.number(@bridge.add(v_y, v_row)) *
                          @bridge.number(v_size),
                        ),
                      ),
                      v_x,
                    ),
                    v_col,
                  ),
                ),
              ),
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(@bridge.equal(v_row, @bridge.value(0))),
                          () => {
                            @bridge.value(
                              @bridge.equal(v_row, @bridge.value(6)),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(@bridge.equal(v_col, @bridge.value(0)))
                        },
                      ),
                      () => {
                        @bridge.value(@bridge.equal(v_col, @bridge.value(6)))
                      },
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.compare(v_row, @bridge.value(2), ">="),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(v_row, @bridge.value(4), "<="),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_col, @bridge.value(2), ">="),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_col, @bridge.value(4), "<="),
                          )
                        },
                      )
                    },
                  ),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(0)
              },
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "empty or whitespace prompts use the visible default; custom prompts remain unchanged",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value(""),
        ]),
        @bridge.get(bindings, "DEFAULT_PROMPT"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  \n "),
        ]),
        @bridge.get(bindings, "DEFAULT_PROMPT"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationPrompt"), [
          @bridge.value("  我想画蓝色咖啡海洋  "),
        ]),
        @bridge.value("我想画蓝色咖啡海洋"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "personal wall retains pending, rejected, approved, withdrawn and draft works with their latest state",
    ),
    @bridge.value(() => {
      let v_generations : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value("pending"),
          @bridge.value("rejected"),
          @bridge.value("approved"),
          @bridge.value("withdrawn"),
          @bridge.value("draft"),
        ]),
        "map",
        [
          @bridge.value((v_id : @bridge.V) => {
            @bridge.object([("id", v_id), ("state", @bridge.value("completed"))])
          }),
        ],
      )
      let v_entries : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("old")),
              ("generation_id", @bridge.value("rejected")),
              ("state", @bridge.value("approved")),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(v_generations, "filter", [
                @bridge.value((v_g : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_g, "id"),
                      @bridge.value("draft"),
                    ),
                  )
                }),
              ]),
              "map",
              [
                @bridge.value((v_g : @bridge.V) => {
                  @bridge.object([
                    ("generation_id", @bridge.get(v_g, "id")),
                    ("state", @bridge.get(v_g, "id")),
                  ])
                }),
              ],
            ),
          ]),
        ]),
      )
      let v_rows : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "personalWorks"),
        [
          @bridge.object([
            ("generations", v_generations),
            ("entries", v_entries),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_rows, "length"),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.call(v_rows, "find", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_row, "job"), "id"),
                    @bridge.value("rejected"),
                  ),
                )
              }),
            ]),
            "entry",
          ),
          "state",
        ),
        @bridge.value("rejected"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_rows, "find", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_row, "job"), "id"),
                  @bridge.value("draft"),
                ),
              )
            }),
          ]),
          "entry",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the supplied claim QR has an explicit expiry and is scoped to the coffee event",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
          @bridge.object([("id", @bridge.value("other-organizer-event"))]),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
            @bridge.object([("id", @bridge.value("banxing-coffee-20261106"))]),
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-15T23:59:59+08:00"),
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
            @bridge.object([("id", @bridge.value("banxing-coffee-20261106"))]),
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-16T00:00:00+08:00"),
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
      "original downloads recover once from a broken body without retrying authorization failures",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_image : @bridge.V = @bridge.checked_construct(
          @bridge.global("Blob"),
          [
            @bridge.list([
              @bridge.checked_construct(@bridge.global("Uint8Array"), [
                @bridge.value(64),
              ]),
            ]),
            @bridge.object([("type", @bridge.value("image/png"))]),
          ],
        )
        let mut v_calls : @bridge.V = @bridge.value(0)
        let mut v_retries : @bridge.V = @bridge.value(0)
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "originalImage"), [
            @bridge.value("/original"),
            @bridge.value((_v__ : @bridge.V, v_options : @bridge.V) => {
              @bridge.promise(() => {
                ({
                  let prior = v_calls
                  ({
                    v_calls = @bridge.add(v_calls, @bridge.value(1))
                    v_calls
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_options, "credentials"),
                  @bridge.value("same-origin"),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                  @bridge.get(v_options, "cache"),
                  @bridge.value("no-store"),
                ])
                |> ignore
                return @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "blob",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_calls, @bridge.value(1)),
                            ),
                          ) {
                          return @bridge.invalid(
                            @bridge.checked_construct(
                              @bridge.global("TypeError"),
                              [@bridge.value("connection terminated")],
                            ),
                          )
                        }
                        return v_image
                      })
                    }),
                  ),
                ])
              })
            }),
            @bridge.value(() => {
              let prior = v_retries
              ({
                v_retries = @bridge.add(v_retries, @bridge.value(1))
                v_retries
              })
              |> ignore
              prior
            }),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_result, v_image,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_calls,
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_retries,
          @bridge.value(1),
        ])
        |> ignore
        ({
          v_calls = @bridge.value(0)
          v_calls
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(@bridge.get(bindings, "originalImage"), [
              @bridge.value("/private"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_calls
                    ({
                      v_calls = @bridge.add(v_calls, @bridge.value(1))
                      v_calls
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @bridge.object([
                    ("ok", @bridge.value(false)),
                    ("status", @bridge.value(403)),
                  ])
                })
              }),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_calls,
          @bridge.value(1),
        ])
        |> ignore
        ({
          v_calls = @bridge.value(0)
          v_calls
        })
        |> ignore
        let v_cancelled : @bridge.V = @bridge.checked_construct(
          @bridge.global("AbortController"),
          [],
        )
        @bridge.checked_call(v_cancelled, "abort", []) |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(@bridge.get(bindings, "originalImage"), [
              @bridge.value("/original"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_calls
                    ({
                      v_calls = @bridge.add(v_calls, @bridge.value(1))
                      v_calls
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return v_image
                })
              }),
              @bridge.value(() => @bridge.missing),
              @bridge.get(v_cancelled, "signal"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_calls,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "original retries are bounded and reject incomplete image bodies",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_calls : @bridge.V = @bridge.value(0)
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(@bridge.get(bindings, "originalImage"), [
              @bridge.value("/original"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_calls
                    ({
                      v_calls = @bridge.add(v_calls, @bridge.value(1))
                      v_calls
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("TypeError"), [
                      @bridge.value("offline"),
                    ]),
                  )
                })
              }),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_calls,
          @bridge.value(2),
        ])
        |> ignore
        ({
          v_calls = @bridge.value(0)
          v_calls
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(@bridge.get(bindings, "originalImage"), [
              @bridge.value("/original"),
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_calls
                    ({
                      v_calls = @bridge.add(v_calls, @bridge.value(1))
                      v_calls
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "blob",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.checked_construct(@bridge.global("Blob"), [
                            @bridge.list([]),
                          ])
                        })
                      }),
                    ),
                  ])
                })
              }),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_calls,
          @bridge.value(1),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "queue copy uses authoritative position and server clock without promising an exact finish",
    ),
    @bridge.value(() => {
      let v_job : @bridge.V = @bridge.object([
        ("state", @bridge.value("queued")),
        (
          "queue",
          @bridge.object([
            ("ahead", @bridge.value(19)),
            ("status", @bridge.value("queued")),
            ("estimated_start_ms", @bridge.value("181000")),
            ("estimated_ready_ms", @bridge.value("190000")),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          v_job,
          @bridge.value(1000),
        ]),
        @bridge.value("前面还有 19 人 · 预计约 3 分钟开始"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          {
            let object_6000 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6000, v_job,
            ])
            |> ignore
            @bridge.put(object_6000, "state", @bridge.value("running"))
            |> ignore
            object_6000
          },
          @bridge.value(181000),
        ]),
        @bridge.value("正在生成 · 预计还需约 10 秒"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          {
            let object_6086 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6086, v_job,
            ])
            |> ignore
            @bridge.put(object_6086, "state", @bridge.value("running"))
            |> ignore
            object_6086
          },
          @bridge.value(190000),
        ]),
        @bridge.value("正在收尾，请稍等。"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          {
            let object_6164 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6164, v_job,
            ])
            |> ignore
            @bridge.put(
              object_6164,
              "queue",
              {
                let object_6178 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6178,
                  @bridge.get(v_job, "queue"),
                ])
                |> ignore
                @bridge.put(object_6178, "ahead", @bridge.value(0)) |> ignore
                object_6178
              },
            )
            |> ignore
            object_6164
          },
          @bridge.value(181000),
        ]),
        @bridge.value("马上轮到你 · 预计约 10 秒完成"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("uncertain or paused queues never show a stale countdown"),
    @bridge.value(() => {
      let v_job : @bridge.V = @bridge.object([
        ("state", @bridge.value("queued")),
        (
          "queue",
          @bridge.object([
            ("ahead", @bridge.value(19)),
            ("status", @bridge.value("blocked")),
            ("reason", @bridge.value("reconcile")),
            ("estimated_start_ms", @bridge.value("181000")),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          v_job,
          @bridge.value(1000),
        ]),
        @bridge.value("队列暂时暂停，等待主办核对。"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          {
            let object_6507 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6507, v_job,
            ])
            |> ignore
            @bridge.put(
              object_6507,
              "queue",
              {
                let object_6521 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6521,
                  @bridge.get(v_job, "queue"),
                ])
                |> ignore
                @bridge.put(object_6521, "reason", @bridge.value("closed"))
                |> ignore
                object_6521
              },
            )
            |> ignore
            object_6507
          },
          @bridge.value(1000),
        ]),
        @bridge.value("本期已截止，排队任务正在结算。"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          {
            let object_6610 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6610, v_job,
            ])
            |> ignore
            @bridge.put(
              object_6610,
              "queue",
              {
                let object_6624 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6624,
                  @bridge.get(v_job, "queue"),
                ])
                |> ignore
                @bridge.put(object_6624, "status", @bridge.value("delayed"))
                |> ignore
                object_6624
              },
            )
            |> ignore
            object_6610
          },
          @bridge.value(1000),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("前面还有 19 人"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          v_job,
          @bridge.value(1000),
          @bridge.object([("generation_allowed", @bridge.value(false))]),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("预计|分钟|秒"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationStatus"), [
          @bridge.object([("state", @bridge.value("running"))]),
          @bridge.value(1000),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("正在把想象画出来"),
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
      "generation allowance copy respects the shared event budget even with personal credits left",
    ),
    @bridge.value(() => {
      let v_value : @bridge.V = @bridge.object([
        ("remaining", @bridge.value(2)),
        ("event_remaining", @bridge.value(1)),
        ("event", @bridge.object([("participant_quota", @bridge.value(3))])),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          v_value,
          @bridge.value(true),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("还可生成 1 张"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          v_value,
          @bridge.value(false),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("最多可生成 1 张"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          {
            let object_7162 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7162, v_value,
            ])
            |> ignore
            @bridge.put(object_7162, "event_remaining", @bridge.value(0))
            |> ignore
            object_7162
          },
          @bridge.value(true),
        ]),
        @bridge.value(
          "本期生成名额已用完 · 已生成图片仍可投稿",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          {
            let object_7255 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7255, v_value,
            ])
            |> ignore
            @bridge.put(object_7255, "event_remaining", @bridge.value(0))
            |> ignore
            @bridge.put(
              object_7255,
              "generations",
              @bridge.list([
                @bridge.object([("state", @bridge.value("queued"))]),
              ]),
            )
            |> ignore
            object_7255
          },
          @bridge.value(true),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          {
            let object_7358 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7358, v_value,
            ])
            |> ignore
            @bridge.put(object_7358, "event_remaining", @bridge.value(0))
            |> ignore
            @bridge.put(
              object_7358,
              "generations",
              @bridge.list([
                @bridge.object([("state", @bridge.value("completed"))]),
              ]),
            )
            |> ignore
            object_7358
          },
          @bridge.value(true),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("已生成图片仍可投稿"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "generationCredits"), [
          {
            let object_7473 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7473, v_value,
            ])
            |> ignore
            @bridge.put(object_7473, "event_remaining", @bridge.value(20))
            |> ignore
            object_7473
          },
          @bridge.value(true),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("还可生成 2 张"),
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
      "scheduled activities distinguish upcoming, open and closed at exact boundaries",
    ),
    @bridge.value(() => {
      let v_event : @bridge.V = @bridge.object([
        ("opens_ms", @bridge.value("1000")),
        ("deadline_ms", @bridge.value("2000")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "creationPhase"), [
          v_event,
          @bridge.value(999),
        ]),
        @bridge.value("waiting"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "creationPhase"), [
          v_event,
          @bridge.value(1000),
        ]),
        @bridge.value("open"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "creationPhase"), [
          v_event,
          @bridge.value(1999),
        ]),
        @bridge.value("open"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "creationPhase"), [
          v_event,
          @bridge.value(2000),
        ]),
        @bridge.value("closed"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "activity endpoint never silently falls back to the legacy contest for a malformed activity",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creativeEndpoint"), [
            @bridge.value("https://town.example/moontown/coffee-contest.html"),
          ]),
          "pathname",
        ),
        @bridge.value("/moontown/api/creative/"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "creativeEndpoint"), [
            @bridge.value(
              "https://town.example/coffee-qa/coffee-contest.html?activity=activity-abc",
            ),
          ]),
          "pathname",
        ),
        @bridge.value("/coffee-qa/api/activities/activity-abc/"),
      ])
      |> ignore
      for
        item_8259 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value("../private"),
            @bridge.value("https://other.example"),
            @bridge.value("a/b"),
            @bridge.value("a%2fb"),
          ]),
        ) {
        let v_id : @bridge.V = item_8259
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "creativeEndpoint"), [
              @bridge.value(
                "https://town.example/moontown/coffee-contest.html?activity=" +
                @bridge.text(
                  @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
                ) +
                "",
              ),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ranking uses server counts and rank ties without revealing withdrawn work metadata",
    ),
    @bridge.value(() => {
      let v_value : @bridge.V = @bridge.object([
        (
          "gallery",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("a")),
              ("title", @bridge.value("小城")),
              ("display_name", @bridge.value("A")),
            ]),
            @bridge.object([
              ("id", @bridge.value("b")),
              ("title", @bridge.value("云朵")),
              ("display_name", @bridge.value("B")),
            ]),
          ]),
        ),
        (
          "voting",
          @bridge.object([
            ("settled", @bridge.value(true)),
            (
              "counts",
              @bridge.list([
                @bridge.object([
                  ("entry_id", @bridge.value("b")),
                  ("votes", @bridge.value(2)),
                  ("rank", @bridge.value(1)),
                  ("eligible", @bridge.value(true)),
                ]),
                @bridge.object([
                  ("entry_id", @bridge.value("a")),
                  ("votes", @bridge.value(2)),
                  ("rank", @bridge.value(1)),
                  ("eligible", @bridge.value(true)),
                ]),
                @bridge.object([
                  ("entry_id", @bridge.value("removed")),
                  ("votes", @bridge.value(4)),
                  ("rank", @bridge.value(0)),
                  ("eligible", @bridge.value(false)),
                ]),
              ]),
            ),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "votingRows"), [v_value]),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_row, "entry_id"),
                @bridge.get(v_row, "votes"),
                @bridge.get(v_row, "rank"),
              ])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("a"), @bridge.value(2), @bridge.value(1)]),
          @bridge.list([@bridge.value("b"), @bridge.value(2), @bridge.value(1)]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "votingRows"), [v_value]),
          "some",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "entry_id"),
                  @bridge.value("removed"),
                ),
              )
            }),
          ],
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
      "download label is a valid PNG text chunk without changing pixel chunks",
    ),
    @bridge.value(() => {
      let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_original : @bridge.V = @bridge.call(
        @bridge.global("Buffer"),
        "from",
        [
          @bridge.value(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aH2QAAAAASUVORK5CYII=",
          ),
          @bridge.value("base64"),
        ],
      )
      let v_result : @bridge.V = @bridge.call(
        @bridge.global("Buffer"),
        "from",
        [
          @bridge.invoke(@bridge.get(bindings, "labelPng"), [
            v_original,
            @bridge.value("generation-fixture"),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_result, "subarray", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(v_original, "length")) -
            @bridge.number(@bridge.value(12)),
          ),
        ]),
        @bridge.call(v_original, "subarray", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(12))),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_result, "subarray", [
          @bridge.value(-@bridge.number(@bridge.value(12))),
        ]),
        @bridge.call(v_original, "subarray", [
          @bridge.value(-@bridge.number(@bridge.value(12))),
        ]),
      ])
      |> ignore
      let v_offset : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_original, "length")) -
        @bridge.number(@bridge.value(12)),
      )
      v_length.val = @bridge.call(v_result, "readUInt32BE", [v_offset])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.call(v_result, "subarray", [
            @bridge.add(v_offset, @bridge.value(4)),
            @bridge.add(v_offset, @bridge.value(8)),
          ]),
          "toString",
          [],
        ),
        @bridge.value("tEXt"),
      ])
      |> ignore
      let v_metadata : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(v_result, "subarray", [
            @bridge.add(v_offset, @bridge.value(8)),
            @bridge.add(@bridge.add(v_offset, @bridge.value(8)), v_length.val),
          ]),
          "toString",
          [],
        ),
        "split",
        [@bridge.value("\u{0000}")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_metadata, @bridge.text(@bridge.value(0))),
        @bridge.value("AIGC"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.get(v_metadata, @bridge.text(@bridge.value(1))),
          ]),
          "Label",
        ),
        @bridge.value("1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.get(v_metadata, @bridge.text(@bridge.value(1))),
          ]),
          "ProduceID",
        ),
        @bridge.value("generation-fixture"),
      ])
      |> ignore
      let mut v_crc : @bridge.V = @bridge.value(4294967295.0)
      for
        item_9843 in @bridge.entries(
          @bridge.call(v_result, "subarray", [
            @bridge.add(v_offset, @bridge.value(4)),
            @bridge.add(@bridge.add(v_offset, @bridge.value(8)), v_length.val),
          ]),
        ) {
        let v_byte : @bridge.V = item_9843
        ({
          v_crc = @bridge.bit_xor(v_crc, v_byte)
          v_crc
        })
        |> ignore
        let mut v_bit : @bridge.V = @bridge.value(0)
        let mut first_9923 = true
        while true {
          if first_9923 {
            first_9923 = false
          } else {
            ({
              let prior = v_bit
              ({
                v_bit = @bridge.add(v_bit, @bridge.value(1))
                v_bit
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_bit, @bridge.value(8), "<")),
            ) {
            break
          }
          ({
            v_crc = @bridge.bit_xor(
              @bridge.unsigned_shift(v_crc, @bridge.value(1)),
              if @bridge.truth(@bridge.bit_and(v_crc, @bridge.value(1))) {
                @bridge.value(3988292384.0)
              } else {
                @bridge.value(0)
              },
            )
            v_crc
          })
          |> ignore
        }
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_result, "readUInt32BE", [
          @bridge.add(@bridge.add(v_offset, @bridge.value(8)), v_length.val),
        ]),
        @bridge.unsigned_shift(
          @bridge.bit_xor(v_crc, @bridge.value(4294967295.0)),
          @bridge.value(0),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "labelPng"), [
            @bridge.construct(@bridge.global("Uint8Array"), [
              @bridge.list([
                @bridge.value(1),
                @bridge.value(2),
                @bridge.value(3),
              ]),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "host export quotes values and neutralizes spreadsheet formulas",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "csvCell"), [
          @bridge.value("树, \"半醒\""),
        ]),
        @bridge.value("\"树, \"\"半醒\"\"\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "csvCell"), [
          @bridge.value("=HYPERLINK(\"https://bad.example\")"),
        ]),
        @bridge.value("\"'=HYPERLINK(\"\"https://bad.example\"\")\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "csvCell"), [
          @bridge.value("  +123"),
        ]),
        @bridge.value("\"'  +123\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "csvCell"), [
          @bridge.value("小城还没醒"),
        ]),
        @bridge.value("\"小城还没醒\""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
