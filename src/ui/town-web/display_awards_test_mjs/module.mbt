///|
/// src/ui/coffee-display/display-awards.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_here : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "phone ticker keeps the established readable speed and minimum duration",
    ),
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
      "only confirmed winners have ranks and prizes, including mixed issues",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.call(@bridge.get(bindings, "awardGroups"), "filter", [
            @bridge.value((v_g : @bridge.V) => @bridge.get(v_g, "rank")),
          ]),
          "map",
          [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_g, "issue"),
                @bridge.get(v_g, "rank"),
                @bridge.get(@bridge.get(v_g, "works"), "length"),
              ])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value(3),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("三等奖"),
            @bridge.value(2),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("一等奖"),
            @bridge.value(1),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(@bridge.get(bindings, "awardGroups"), "filter", [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.value(!@bridge.truth(@bridge.get(v_g, "rank")))
            }),
          ]),
          "length",
        ),
        @bridge.value(4),
      ])
      |> ignore
      let v_fourth : @bridge.V = @bridge.call(
        @bridge.get(bindings, "awardGroups"),
        "filter",
        [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(4)),
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_fourth, "every", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_g, "theme"),
                  @bridge.value("把冬天泡开"),
                ),
              ),
              () => {
                @bridge.call(@bridge.get(v_g, "works"), "every", [
                  @bridge.value((v_w : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.and_then(@bridge.get(v_w, "ai"), () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_w, "selection"),
                            @bridge.value("organizer-display"),
                          ),
                        )
                      }),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_w, "entryId")),
                        )
                      },
                    )
                  }),
                ])
              },
            )
          }),
        ]),
      ])
      |> ignore
      let v_winners : @bridge.V = @bridge.call(
        @bridge.call(@bridge.get(bindings, "awardGroups"), "filter", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(4)),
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
      "organizer exhibits retain internal provenance and organizer selection without creating participant records",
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
            let group_1444 : @bridge.V = arg_0
            let v_w : @bridge.V = @bridge.get(group_1444, "1")
            @bridge.get(v_w, "ai")
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_ai.val, "length"),
        @bridge.value(19),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_ai.val, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_1515 : @bridge.V = arg_0
                let v_w : @bridge.V = @bridge.get(group_1515, "1")
                @bridge.get(v_w, "author")
              }),
            ]),
          ]),
          "size",
        ),
        @bridge.value(19),
      ])
      |> ignore
      for item_1544 in @bridge.entries(v_ai.val) {
        let group_1554 : @bridge.V = item_1544
        let v_g : @bridge.V = @bridge.get(group_1554, "0")
        let v_w : @bridge.V = @bridge.get(group_1554, "1")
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
            @bridge.value("主办选展 · AI 创作"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_g, v_w]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("等奖|获奖"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_g, "rank"),
          @bridge.missing,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_g, "prize"),
          @bridge.missing,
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
          @bridge.value(48),
        ])
        |> ignore
        for item_3600 in @bridge.entries(v_paths) {
          let v_path : @bridge.V = item_3600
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
        for item_3836 in @bridge.entries(@bridge.get(bindings, "awardGroups")) {
          let v_g : @bridge.V = item_3836
          for item_3863 in @bridge.entries(@bridge.get(v_g, "works")) {
            let v_w : @bridge.V = item_3863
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
                      @bridge.value("assets/snowfall-cover-v2.webp"),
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
                      @bridge.value("assets/snowfall-cover-mobile-v2.webp"),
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
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the current QR matches the visible link module for module and does not freeze an issue",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_4322 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:../rabbita-town/coffee-qr.js"),
            [],
          ),
        )
        let v_matrix : @bridge.V = @bridge.get(group_4322, "matrix")
        let v_html : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("index.html"),
              v_here,
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_href : @bridge.V = @bridge.get(
          @bridge.checked_call(v_html, "match", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("class=\"qr-frame\" href=\"([^\"]+)\""),
              @bridge.value(""),
            ]),
          ]),
          @bridge.text(@bridge.value(1)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_href,
          @bridge.value(
            "https://suanli.kechuangfuwu.com:8443/town/coffee-contest.html?source=display-qr",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_html, "includes", [
            @bridge.checked_call(v_href, "replace", [
              @bridge.value("display-qr"),
              @bridge.value("display-direct"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "一键参赛有奖|创作参赛|历届获奖|coffee-05|week03.svg",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_svg : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("assets/participate-current.svg"),
              v_here,
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let group_4834 : @bridge.V = @bridge.checked_invoke(v_matrix, [v_href])
        let v_size : @bridge.V = @bridge.get(group_4834, "0")
        let v_pixels : @bridge.V = @bridge.call(group_4834, "slice", [
          @bridge.value(1),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_svg, "includes", [
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("viewBox=\"0 0 "),
                    @bridge.add(v_size, @bridge.value(8)),
                  ),
                  @bridge.value(" "),
                ),
                @bridge.add(v_size, @bridge.value(8)),
              ),
              @bridge.value("\""),
            ),
          ]),
        ])
        |> ignore
        let v_path : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_pixels, "map", [
            @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
              if @bridge.truth(v_v) {
                @bridge.add(
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("M"),
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_i) % @bridge.number(v_size),
                          ),
                          @bridge.value(4),
                        ),
                      ),
                      @bridge.value(" "),
                    ),
                    @bridge.add(
                      @bridge.call(@bridge.global("Math"), "floor", [
                        @bridge.value(
                          @bridge.number(v_i) / @bridge.number(v_size),
                        ),
                      ]),
                      @bridge.value(4),
                    ),
                  ),
                  @bridge.value("h1v1h-1z"),
                )
              } else {
                @bridge.value("")
              }
            }),
          ]),
          "join",
          [@bridge.value("")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_svg, "match", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("<path d=\"([^\"]+)\""),
                @bridge.value(""),
              ]),
            ]),
            @bridge.text(@bridge.value(1)),
          ),
          v_path,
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
            @bridge.value("assets/snowfall-cover-v2.webp"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_local, "includes", [
            @bridge.value("assets/snowfall-cover-mobile-v2.webp"),
          ]),
        ])
        |> ignore
        for item_5911 in @bridge.entries(v_local) {
          let v_path : @bridge.V = item_5911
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
            @bridge.value("from ['\"]\\.\\/display-awards\\.js\\?v=5['\"]"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_html,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("display\\.js\\?v=street-3"),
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
