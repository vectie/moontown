///|
/// src/ui/coffee-display/display-awards.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_here : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("phone ticker completes both issues in about one minute"),
    @bridge.value(() => {
      let v_seconds : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "tickerDuration"),
        [@bridge.value(2942), @bridge.value(390)],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_seconds, @bridge.value(45), ">")),
          () => {
            @bridge.value(@bridge.compare(v_seconds, @bridge.value(70), "<"))
          },
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.get(bindings, "tickerDuration"), [
              @bridge.value(2942),
              @bridge.value(320),
            ]),
            @bridge.value(70),
            "<",
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.get(bindings, "tickerDuration"), [
              @bridge.value(500),
              @bridge.value(390),
            ]),
            @bridge.value(45),
            ">=",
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
      "third issue leads the existing ticker with complete 1/2/3 slots and preserves previous winners",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(bindings, "awardGroups"), "map", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_g, "issue"),
              @bridge.get(v_g, "rank"),
              @bridge.get(@bridge.get(v_g, "works"), "length"),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value(3),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(3),
            @bridge.value("二等奖"),
            @bridge.value(2),
          ]),
          @bridge.list([
            @bridge.value(3),
            @bridge.value("三等奖"),
            @bridge.value(3),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("二等奖"),
            @bridge.value(2),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("三等奖"),
            @bridge.value(3),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("二等奖"),
            @bridge.value(2),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("三等奖"),
            @bridge.value(3),
          ]),
        ]),
      ])
      |> ignore
      let v_winners : @bridge.V = @bridge.call(
        @bridge.call(@bridge.get(bindings, "awardGroups"), "filter", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_g, "rank"),
                @bridge.value("一等奖"),
              ),
            )
          }),
        ]),
        "map",
        [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.get(
              @bridge.get(v_g, "works"),
              @bridge.text(@bridge.value(0)),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_winners, "map", [
          @bridge.value((v_w : @bridge.V) => @bridge.get(v_w, "author")),
        ]),
        @bridge.list([
          @bridge.value("勺子"),
          @bridge.value("小王"),
          @bridge.value("魔法使"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_winners, "every", [
          @bridge.value((v_w : @bridge.V) => {
            @bridge.value(!@bridge.truth(@bridge.get(v_w, "ai")))
          }),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_winners, @bridge.text(@bridge.value(0))),
          "confirmedOn",
        ),
        @bridge.value("2026-11-27"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_winners, @bridge.text(@bridge.value(2))),
          "confirmedOn",
        ),
        @bridge.value("2026-11-22"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "generated display winners retain internal provenance and organizer selection without creating participant records",
    ),
    @bridge.value(() => {
      let v_ai : Ref[@bridge.V] = Ref(@bridge.missing)
      v_ai.val = @bridge.call(
        @bridge.call(@bridge.get(bindings, "awardGroups"), "flatMap", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.call(@bridge.get(v_g, "works"), "map", [
              @bridge.value((v_w : @bridge.V) => @bridge.list([v_g, v_w])),
            ])
          }),
        ]),
        "filter",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_1267 : @bridge.V = arg_0
            let v_w : @bridge.V = @bridge.get(group_1267, "1")
            @bridge.get(v_w, "ai")
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_ai.val, "length"),
        @bridge.value(13),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_ai.val, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_1338 : @bridge.V = arg_0
                let v_w : @bridge.V = @bridge.get(group_1338, "1")
                @bridge.get(v_w, "author")
              }),
            ]),
          ]),
          "size",
        ),
        @bridge.value(13),
      ])
      |> ignore
      for item_1367 in @bridge.entries(v_ai.val) {
        let group_1377 : @bridge.V = item_1367
        let v_g : @bridge.V = @bridge.get(group_1377, "0")
        let v_w : @bridge.V = @bridge.get(group_1377, "1")
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(v_w, "author"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(v_w, "author"),
          @bridge.value("主办方 AI 创作"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_w, "selection"),
          @bridge.value("organizer-display"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_g, v_w]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("主办方确认获奖"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_w, "entryId"),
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
      "second issue uses the supplied Judy prize while first issue keeps Stitch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_prize : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_first : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "awardGroups"),
          "find",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(1)),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_g, "rank"),
                      @bridge.value("一等奖"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        let v_second : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "awardGroups"),
          "find",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(2)),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_g, "rank"),
                      @bridge.value("一等奖"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "prize"),
          @bridge.value("figure"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(bindings, "prizeItems"),
              @bridge.text(@bridge.get(v_first, "prize")),
            ),
            "title",
          ),
          @bridge.value("史迪奇公仔"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_second, "prize"),
          @bridge.value("judy"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(bindings, "prizeItems"),
              @bridge.text(@bridge.get(v_second, "prize")),
            ),
            "title",
          ),
          @bridge.value("朱迪侦探手办"),
        ])
        |> ignore
        v_prize.val = @bridge.get(
          @bridge.get(bindings, "prizeItems"),
          @bridge.text(@bridge.get(v_second, "prize")),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.get(v_prize.val, "full"),
                      v_here,
                    ]),
                  ]),
                ),
                "size",
              ),
              @bridge.value(0),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.get(v_prize.val, "thumb"),
                      v_here,
                    ]),
                  ]),
                ),
                "size",
              ),
              @bridge.value(
                @bridge.number(@bridge.value(100)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "real second winner keeps the exact approved entry and organizer selection",
    ),
    @bridge.value(() => {
      let v_g : Ref[@bridge.V] = Ref(@bridge.missing)
      v_g.val = @bridge.call(@bridge.get(bindings, "awardGroups"), "find", [
        @bridge.value((v_g : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(2)),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_g, "rank"),
                  @bridge.value("一等奖"),
                ),
              )
            },
          )
        }),
      ])
      let v_w : @bridge.V = @bridge.get(
        @bridge.get(v_g.val, "works"),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_w, "entryId"),
        @bridge.value(
          "c14d65aa5fc59a9269078b73a8d4ddf5d374d273ecbd4391a5058e4780587125",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_w, "title"),
        @bridge.value("执豆为杖 予你醇香"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_g.val, v_w]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("主办方确认获奖"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_g.val, v_w]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("大众投票"),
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
      "third first prize is the exact shown and approved original selected by the owner",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_group : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "awardGroups"),
          "find",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(3)),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_g, "rank"),
                      @bridge.value("一等奖"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        let v_work : @bridge.V = @bridge.get(
          @bridge.get(v_group, "works"),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_work, "title"),
          @bridge.value("惬意"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_work, "author"),
          @bridge.value("勺子"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_work, "entryId"),
          @bridge.value(
            "bf30aa696e7e0e6f8a03c29486744b1ff0ad69686d623655b2a2212f5ba9c7ce",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
                @bridge.value("sha256"),
              ]),
              "update",
              [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.get(v_work, "full"),
                      v_here,
                    ]),
                  ]),
                ),
              ],
            ),
            "digest",
            [@bridge.value("hex")],
          ),
          @bridge.value(
            "08fac9a1a1796b26862638174fd2b278bc338baae20671723a64ee4be2f8bb72",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "workCaption"), [
            v_group, v_work,
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("主办方确认获奖"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_invoke(@bridge.get(bindings, "workCaption"), [
            v_group, v_work,
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("大众投票"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "all preview and enlargement images exist with safe local paths",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "awardGroups"),
          "flatMap",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.call(@bridge.get(v_g, "works"), "flatMap", [
                @bridge.value((v_w : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_w, "thumb"),
                    @bridge.get(v_w, "full"),
                  ])
                }),
              ])
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_construct(@bridge.global("Set"), [v_paths]),
            "size",
          ),
          @bridge.value(36),
        ])
        |> ignore
        for item_3309 in @bridge.entries(v_paths) {
          let v_path : @bridge.V = item_3309
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_path,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^assets\\/[a-z0-9-]+\\.(png|webp)$"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                      @bridge.checked_construct(@bridge.global("URL"), [
                        v_path, v_here,
                      ]),
                    ]),
                  ),
                  "size",
                ),
                @bridge.value(0),
                ">",
              ),
            ),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "thumbnails and cover derivatives have bounded eager-loading cost",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_thumb_bytes : @bridge.V = @bridge.value(0)
        for item_3545 in @bridge.entries(@bridge.get(bindings, "awardGroups")) {
          let v_g : @bridge.V = item_3545
          for item_3572 in @bridge.entries(@bridge.get(v_g, "works")) {
            let v_w : @bridge.V = item_3572
            let v_bytes : @bridge.V = @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.get(v_w, "thumb"),
                    v_here,
                  ]),
                ]),
              ),
              "size",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  v_bytes,
                  @bridge.value(
                    @bridge.number(@bridge.value(100)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  "<",
                ),
              ),
              @bridge.get(v_w, "thumb"),
            ])
            |> ignore
            ({
              v_thumb_bytes = @bridge.add(v_thumb_bytes, v_bytes)
              v_thumb_bytes
            })
            |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              v_thumb_bytes,
              @bridge.value(
                @bridge.number(@bridge.value(1024)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("assets/winter-cover-v1.webp"),
                      v_here,
                    ]),
                  ]),
                ),
                "size",
              ),
              @bridge.value(
                @bridge.number(@bridge.value(700)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("assets/winter-cover-mobile-v1.webp"),
                      v_here,
                    ]),
                  ]),
                ),
                "size",
              ),
              @bridge.value(
                @bridge.number(@bridge.value(250)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("assets/winter-cover-4k-v2.webp"),
                      v_here,
                    ]),
                  ]),
                ),
                "size",
              ),
              @bridge.value(
                @bridge.number(@bridge.value(1500)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fourth cover gives an upcoming entry while preserving the stable participation QR",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_html : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("index.html"),
              v_here,
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("<h1>把冬天泡开<\\/h1>"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "<title>未来社区创意活动 第四期：把冬天泡开<\\/title>",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("data-opens-ms=\"1795968000000\""),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("查看赛题 · 11月30日开赛"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("进入第四期把冬天泡开活动"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("type=\"module\""),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "participation QR keeps its quiet zone and third-cover acquisition campaign",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_svg : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("assets/participate-week03.svg"),
              v_here,
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_svg,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("campaign=coffee-03"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_svg,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("source=display-qr"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_svg,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("fill=\"white\""),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_svg,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("M4 4h1v1h-1z"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "current cover UTF-8, local assets and module dependencies resolve from a clean checkout",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_html : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextDecoder"), [
            @bridge.value("utf-8"),
            @bridge.object([("fatal", @bridge.value(true))]),
          ]),
          "decode",
          [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_construct(@bridge.global("URL"), [
                  @bridge.value("index.html"),
                  v_here,
                ]),
              ]),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_html, "startsWith", [
            @bridge.value("<!doctype html>"),
          ]),
        ])
        |> ignore
        let v_local : @bridge.V = @bridge.checked_call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.checked_call(v_html, "matchAll", [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "(?:src|srcset|href)=\"((?:assets\\/|display\\.)[^\"?]+)(?:\\?[^\" ]*)?\"",
                    ),
                    @bridge.value("g"),
                  ]),
                ]),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_m : @bridge.V) => {
              @bridge.get(v_m, @bridge.text(@bridge.value(1)))
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_local, "includes", [
            @bridge.value("assets/winter-cover-v1.webp"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_local, "includes", [
            @bridge.value("assets/winter-cover-mobile-v1.webp"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_local, "filter", [
              @bridge.value((v_path : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    v_path,
                    @bridge.value("assets/winter-cover-4k-v2.webp"),
                  ),
                )
              }),
            ]),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        for item_5321 in @bridge.entries(v_local) {
          let v_path : @bridge.V = item_5321
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                      @bridge.checked_construct(@bridge.global("URL"), [
                        v_path, v_here,
                      ]),
                    ]),
                  ),
                  "size",
                ),
                @bridge.value(0),
                ">",
              ),
            ),
            v_path,
          ])
          |> ignore
        }
        let v_js : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("display.js"),
              v_here,
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_js,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("from ['\"]\\.\\/display-awards\\.js\\?v=3['\"]"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
