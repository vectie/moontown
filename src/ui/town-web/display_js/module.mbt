///|
/// src/ui/coffee-display/display.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_display : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_track : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_detail_image : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_detail_prize : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_manual_paused : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focused : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_direct : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_caption : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_present : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_kiosk : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_connect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_positions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_items : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_detail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_item : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_card : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cycle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_layout : Ref[@bridge.V] = Ref(@bridge.missing)
  v_present.val = @bridge.value((v_entry : @bridge.V, v_event : @bridge.V) => {
    let v_topic : Ref[@bridge.V] = Ref(@bridge.missing)
    v_topic.val = @bridge.alternative(@bridge.get(v_event, "topic"), () => {
      @bridge.value("主办选展")
    })
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value(".copy h1")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_title, "textContent"), v_topic.val),
        ),
      ) {
      @bridge.call(v_title, "replaceChildren", [v_topic.val]) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_topic.val, @bridge.value("就让这大雪落下")),
          ),
        ) {
        @bridge.call(v_title, "replaceChildren", [
          @bridge.value("就让这"),
          @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("br"),
          ]),
          @bridge.value("大雪落下"),
        ])
        |> ignore
      }
    }
    @bridge.put(
      @bridge.global("document"),
      "title",
      @bridge.alternative(@bridge.get(v_event, "name"), () => {
        @bridge.value("未来社区创意活动")
      }),
    )
    |> ignore
    let v_series : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value(".series")],
    )
    @bridge.put(
      v_series,
      "textContent",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_entry, "phase"),
              @bridge.value("retained"),
            ),
          ),
        ) {
        @bridge.get(v_event, "name")
      } else {
        @bridge.alternative(
          @bridge.get(
            @bridge.method_if(@bridge.get(v_event, "name"), "split", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[：:]"),
                @bridge.value(""),
              ]),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          () => @bridge.value("未来社区创意活动"),
        )
      },
    )
    |> ignore
    @bridge.put(
      v_series,
      "hidden",
      @bridge.value(
        @bridge.equal(@bridge.get(v_series, "textContent"), v_topic.val),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_display.val, "dataset"),
      "phase",
      @bridge.get(v_entry, "phase"),
    )
    |> ignore
    @bridge.missing
  })
  v_connect.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_shop_code : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_visit : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_invitation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_current_code : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_round : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_phase : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sync_action : Ref[@bridge.V] = Ref(@bridge.missing)
      v_sync_action.val = @bridge.value(() => {
        let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_href : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_action : @bridge.V = @bridge.alternative(
          @bridge.get(v_visit.val, "next"),
          () => v_invitation.val,
        )
        v_work.val = @bridge.get(v_visit.val, "work")
        @bridge.call(v_display.val, "toggleAttribute", [
          @bridge.value("data-retained"),
          @bridge.invoke(@bridge.global("Boolean"), [v_work.val]),
        ])
        |> ignore
        if @bridge.truth(v_work.val) {
          @bridge.invoke(v_present.val, [
            @bridge.object([("phase", @bridge.value("retained"))]),
            @bridge.object([
              ("topic", @bridge.get(v_work.val, "title")),
              (
                "name",
                @bridge.alternative(@bridge.get(v_work.val, "display_name"), () => {
                  @bridge.get(v_work.val, "title")
                }),
              ),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(v_phase.val) {
          @bridge.invoke(v_present.val, [v_phase.val, v_round.val]) |> ignore
        }
        @bridge.put(
          v_direct.val,
          "hidden",
          @bridge.value(!@bridge.truth(v_action)),
        )
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_action))) {
          ({
            v_current_code.val = @bridge.value("")
            v_current_code.val
          })
          |> ignore
          @bridge.put(v_frame.val, "hidden", @bridge.value(true)) |> ignore
          return @bridge.missing
        }
        @bridge.put(v_direct.val, "textContent", @bridge.get(v_action, "label"))
        |> ignore
        @bridge.put(
          v_caption.val,
          "textContent",
          @bridge.add(@bridge.value("扫码"), @bridge.get(v_action, "label")),
        )
        |> ignore
        @bridge.call(v_scan.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.get(v_action, "label"),
        ])
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_scope.val))) {
          @bridge.put(v_frame.val, "hidden", @bridge.value(false)) |> ignore
          return @bridge.missing
        }
        v_href.val = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(v_action, "href"),
        ])
        @bridge.call(@bridge.get(v_href.val, "searchParams"), "set", [
          @bridge.value("source"),
          @bridge.value("display-direct"),
        ])
        |> ignore
        @bridge.put(v_direct.val, "href", @bridge.get(v_href.val, "href"))
        |> ignore
        @bridge.call(@bridge.get(v_href.val, "searchParams"), "set", [
          @bridge.value("source"),
          @bridge.value("display-qr"),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_current_code.val, @bridge.get(v_href.val, "href")),
            ),
          ) {
          return @bridge.missing
        }
        ({
          v_current_code.val = @bridge.get(v_href.val, "href")
          v_current_code.val
        })
        |> ignore
        @bridge.put(v_frame.val, "hidden", @bridge.value(true)) |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v_shop_code.val, [@bridge.get(v_href.val, "href")]),
            "then",
            [
              @bridge.value((v_code : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        v_current_code.val,
                        @bridge.get(v_href.val, "href"),
                      ),
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.put(v_scan.val, "href", @bridge.get(v_href.val, "href"))
                |> ignore
                @bridge.call(v_scan.val, "replaceChildren", [v_code]) |> ignore
                @bridge.put(v_frame.val, "hidden", @bridge.value(false))
                |> ignore
                @bridge.missing
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_current_code.val,
                      @bridge.get(v_href.val, "href"),
                    ),
                  ),
                ) {
                ({
                  v_current_code.val = @bridge.value("")
                  v_current_code.val
                })
                |> ignore
              }
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      })
      let group_2706 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:/town/coffee-entry.js"), []),
      )
      let v_watch_coffee : @bridge.V = @bridge.get(group_2706, "watchCoffee")
      let v_public_endpoint : @bridge.V = @bridge.get(
        group_2706, "publicEndpoint",
      )
      let v_shop_scope : @bridge.V = @bridge.get(group_2706, "shopScope")
      v_shop_code.val = @bridge.get(group_2706, "shopCode")
      let v_shop_artwork : @bridge.V = @bridge.get(group_2706, "shopArtwork")
      let v_root : @bridge.V = @bridge.checked_construct(
        @bridge.global("URL"),
        [
          @bridge.value("/town/"),
          @bridge.get(@bridge.global("location"), "origin"),
        ],
      )
      v_scope.val = @bridge.checked_invoke(v_shop_scope, [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      if @bridge.truth(
          @bridge.and_then(v_scope.val, () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_scope.val, "value")))
          }),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("invalid address"),
          ]),
        )
      }
      let v_join : @bridge.V = @bridge.checked_construct(
        @bridge.global("URL"),
        [@bridge.value("coffee-contest.html"), v_root],
      )
      if @bridge.truth(v_scope.val) {
        @bridge.checked_call(@bridge.get(v_join, "searchParams"), "set", [
          @bridge.get(v_scope.val, "key"),
          @bridge.get(v_scope.val, "value"),
        ])
        |> ignore
      }
      v_visit.val = @bridge.null_value
      v_invitation.val = @bridge.null_value
      v_current_code.val = @bridge.value("")
      let mut v_index : @bridge.V = @bridge.value(0)
      v_round.val = @bridge.null_value
      v_phase.val = @bridge.null_value
      v_frame.val = @bridge.checked_call(v_scan.val, "closest", [
        @bridge.value("figure"),
      ])
      let v_artwork : @bridge.V = @bridge.checked_invoke(v_shop_artwork, [
        v_kiosk.val,
        v_scope.val,
        v_root,
        @bridge.value((v_value : @bridge.V) => {
          ({
            v_visit.val = v_value
            v_visit.val
          })
          |> ignore
          @bridge.invoke(v_sync_action.val, []) |> ignore
          @bridge.missing
        }),
      ])
      @bridge.checked_invoke(v_watch_coffee, [
        @bridge.checked_invoke(v_public_endpoint, [v_scope.val, v_root]),
        @bridge.value((
          v_entry : @bridge.V,
          v_event : @bridge.V,
          _v_retry : @bridge.V,
          v_works : @bridge.V,
        ) => {
          ({
            v_phase.val = v_entry
            v_phase.val
          })
          |> ignore
          ({
            v_round.val = v_event
            v_round.val
          })
          |> ignore
          ({
            v_invitation.val = if @bridge.truth(
                @bridge.and_then(v_event, () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.and_then(v_scope.val, () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_entry, "target"),
                            @bridge.value("exhibit"),
                          ),
                        )
                      }),
                    ),
                  )
                }),
              ) {
              @bridge.object([
                ("href", @bridge.get(v_join, "href")),
                ("label", @bridge.get(v_entry, "label")),
              ])
            } else {
              @bridge.null_value
            }
            v_invitation.val
          })
          |> ignore
          @bridge.call(v_artwork, "update", [
            v_event,
            if @bridge.truth(@bridge.get(v_works, "length")) {
              @bridge.get(
                v_works,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(
                      {
                        let prior = v_index
                        ({
                          v_index = @bridge.add(v_index, @bridge.value(1))
                          v_index
                        })
                        |> ignore
                        prior
                      },
                    ) %
                    @bridge.number(@bridge.get(v_works, "length")),
                  ),
                ),
              )
            } else {
              @bridge.null_value
            },
          ])
          |> ignore
          @bridge.invoke(v_sync_action.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_sync.val = @bridge.value(() => {
    let v_reason : @bridge.V = if @bridge.truth(v_manual_paused.val) {
      @bridge.value("manual")
    } else if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
      @bridge.value("detail")
    } else if @bridge.truth(v_focused.val) {
      @bridge.value("keyboard")
    } else if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
      @bridge.value("hidden")
    } else {
      @bridge.value("")
    }
    @bridge.put(@bridge.get(v_display.val, "dataset"), "pauseReason", v_reason)
    |> ignore
    @bridge.put(
      @bridge.get(v_display.val, "dataset"),
      "paused",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_reason)))),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_motion.val, "querySelector", [
        @bridge.value(".motion-play"),
      ]),
      "hidden",
      @bridge.value(!@bridge.truth(v_manual_paused.val)),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_motion.val, "querySelector", [
        @bridge.value(".motion-pause"),
      ]),
      "hidden",
      v_manual_paused.val,
    )
    |> ignore
    let v_label : @bridge.V = if @bridge.truth(v_manual_paused.val) {
      @bridge.value("继续滚动")
    } else {
      @bridge.value("暂停滚动")
    }
    @bridge.call(v_motion.val, "setAttribute", [
      @bridge.value("aria-label"),
      v_label,
    ])
    |> ignore
    @bridge.put(v_motion.val, "title", v_label) |> ignore
    @bridge.missing
  })
  v_show_detail.val = @bridge.value((v_item : @bridge.V) => {
    let v_full : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#detail-title"),
      ]),
      "textContent",
      @bridge.get(v_item, "title"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#detail-caption"),
      ]),
      "textContent",
      @bridge.get(v_item, "caption"),
    )
    |> ignore
    v_full.val = @bridge.get(v_item, "full")
    @bridge.put(
      v_detail_image.val,
      "hidden",
      @bridge.value(!@bridge.truth(v_full.val)),
    )
    |> ignore
    @bridge.put(
      v_detail_prize.val,
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_full.val)))),
    )
    |> ignore
    if @bridge.truth(v_full.val) {
      @bridge.put(v_detail_image.val, "alt", @bridge.get(v_item, "title"))
      |> ignore
      @bridge.put(v_detail_image.val, "src", v_full.val) |> ignore
    } else {
      @bridge.call(v_detail_image.val, "removeAttribute", [@bridge.value("src")])
      |> ignore
      @bridge.put(
        @bridge.get(v_detail_prize.val, "style"),
        "backgroundPosition",
        @bridge.get(
          v_positions.val,
          @bridge.text(@bridge.get(v_item, "sprite")),
        ),
      )
      |> ignore
      @bridge.call(v_detail_prize.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value(
          "" + @bridge.text(@bridge.get(v_item, "title")) + "示意图",
        ),
      ])
      |> ignore
    }
    @bridge.call(v_dialog.val, "showModal", []) |> ignore
    @bridge.invoke(v_sync.val, []) |> ignore
    @bridge.missing
  })
  v_bind_item.val = @bridge.value((v_button : @bridge.V, v_item : @bridge.V) => {
    @bridge.put(
      @bridge.get(v_button, "dataset"),
      "item",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(v_items.val, "length"),
      ]),
    )
    |> ignore
    @bridge.call(v_items.val, "push", [v_item]) |> ignore
    @bridge.missing
  })
  v_make_card.val = @bridge.value((v_group : @bridge.V, v_work : @bridge.V) => {
    let v_card : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_card, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_card, "className", @bridge.value("slide")) |> ignore
    @bridge.call(v_card, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(
        "放大查看第" +
        @bridge.text(@bridge.get(v_group, "issue")) +
        "期" +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_group, "rank"), () => {
            @bridge.value("主办选展")
          }),
        ) +
        "：" +
        @bridge.text(@bridge.get(v_work, "title")) +
        "，" +
        @bridge.text(@bridge.get(v_work, "author")) +
        "",
      ),
    ])
    |> ignore
    @bridge.invoke(v_bind_item.val, [
      v_card,
      {
        let object_6245 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_6245, v_work])
        |> ignore
        @bridge.put(
          object_6245,
          "caption",
          @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_group, v_work]),
        )
        |> ignore
        object_6245
      },
    ])
    |> ignore
    let v_img : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("img")],
    )
    @bridge.put(v_img, "className", @bridge.value("slide-image")) |> ignore
    @bridge.put(v_img, "src", @bridge.get(v_work, "thumb")) |> ignore
    @bridge.put(v_img, "width", @bridge.value(384)) |> ignore
    @bridge.put(v_img, "height", @bridge.value(384)) |> ignore
    @bridge.put(v_img, "alt", @bridge.value("")) |> ignore
    @bridge.put(v_img, "decoding", @bridge.value("async")) |> ignore
    let v_copy : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_copy, "className", @bridge.value("slide-copy")) |> ignore
    for
      item_6506 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("slide-kicker"),
            if @bridge.truth(@bridge.get(v_group, "rank")) {
              @bridge.value("获奖作品")
            } else {
              @bridge.value("主办选展 · AI")
            },
          ]),
          @bridge.list([
            @bridge.value("slide-title"),
            @bridge.get(v_work, "title"),
          ]),
          @bridge.list([
            @bridge.value("slide-author"),
            @bridge.get(v_work, "author"),
          ]),
        ]),
      ) {
      let group_6516 : @bridge.V = item_6506
      let v_cls : @bridge.V = @bridge.get(group_6516, "0")
      let v_value : @bridge.V = @bridge.get(group_6516, "1")
      let v_text : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_text, "className", v_cls) |> ignore
      @bridge.put(v_text, "textContent", v_value) |> ignore
      @bridge.call(v_copy, "append", [v_text]) |> ignore
    }
    @bridge.call(v_card, "append", [v_img, v_copy]) |> ignore
    return v_card
  })
  v_layout.val = @bridge.value(() => {
    let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
    v_width.val = @bridge.get(
      @bridge.call(v_cycle.val, "getBoundingClientRect", []),
      "width",
    )
    let v_visible : @bridge.V = @bridge.get(
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value(".carousel-viewport"),
        ]),
        "getBoundingClientRect",
        [],
      ),
      "width",
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_width.val))) {
      return @bridge.missing
    }
    @bridge.call(@bridge.get(v_track.val, "style"), "setProperty", [
      @bridge.value("--cycle-width"),
      @bridge.value("" + @bridge.text(v_width.val) + "px"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_track.val, "style"), "setProperty", [
      @bridge.value("--duration"),
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "tickerDuration"), [
            v_width.val,
            @bridge.get(v_display.val, "clientWidth"),
          ]),
        ) +
        "s",
      ),
    ])
    |> ignore
    @bridge.call(
      @bridge.call(v_track.val, "querySelectorAll", [
        @bridge.value("[data-clone]"),
      ]),
      "forEach",
      [
        @bridge.value((v_node : @bridge.V) => @bridge.call(v_node, "remove", [])),
      ],
    )
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_8417 = true
      while true {
        if first_8417 {
          first_8417 = false
        } else {
          ({
            let prior = v_i
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_i,
                @bridge.add(
                  @bridge.call(@bridge.global("Math"), "ceil", [
                    @bridge.value(
                      @bridge.number(v_visible) / @bridge.number(v_width.val),
                    ),
                  ]),
                  @bridge.value(1),
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        let v_clone : @bridge.V = @bridge.call(v_cycle.val, "cloneNode", [
          @bridge.value(true),
        ])
        @bridge.put(
          @bridge.get(v_clone, "dataset"),
          "clone",
          @bridge.value("true"),
        )
        |> ignore
        @bridge.call(v_clone, "setAttribute", [
          @bridge.value("aria-hidden"),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.call(
          @bridge.call(v_clone, "querySelectorAll", [@bridge.value("button")]),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.put(
                v_button,
                "tabIndex",
                @bridge.value(-@bridge.number(@bridge.value(1))),
              )
            }),
          ],
        )
        |> ignore
        @bridge.call(v_track.val, "append", [v_clone]) |> ignore
      }
    }
    @bridge.missing
  })
  v_display.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value(".display"),
  ])
  v_track.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value("#track"),
  ])
  v_motion.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value("#motion"),
  ])
  v_dialog.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value("#detail"),
  ])
  v_detail_image.val = @bridge.call(
    @bridge.global("document"),
    "querySelector",
    [@bridge.value("#detail-image")],
  )
  v_detail_prize.val = @bridge.call(
    @bridge.global("document"),
    "querySelector",
    [@bridge.value("#detail-prize")],
  )
  let v_exhibition : @bridge.V = @bridge.value(
    @bridge.equal(
      @bridge.value(
        @bridge.kind(
          @bridge.get(@bridge.get(@bridge.global("window"), "lepusa"), "invoke"),
        ),
      ),
      @bridge.value("function"),
    ),
  )
  if @bridge.truth(v_exhibition) {
    let v_root : @bridge.V = @bridge.get(
      @bridge.global("document"),
      "documentElement",
    )
    let mut v_timer : @bridge.V = @bridge.missing
    let mut v_last_pointer : @bridge.V = @bridge.missing
    let v_hide : @bridge.V = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_root, "dataset"), "cursorHidden"),
              @bridge.value("true"),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "cursorHidden",
          @bridge.value("true"),
        )
        |> ignore
      }
      @bridge.missing
    })
    let v_reveal : @bridge.V = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_root, "dataset"), "cursorHidden"),
              @bridge.value("false"),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "cursorHidden",
          @bridge.value("false"),
        )
        |> ignore
      }
      @bridge.invoke(@bridge.global("clearTimeout"), [v_timer]) |> ignore
      ({
        v_timer = @bridge.invoke(@bridge.global("setTimeout"), [
          v_hide,
          @bridge.value(1800),
        ])
        v_timer
      })
      |> ignore
      @bridge.missing
    })
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("pointermove"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_event, "pointerType"),
                @bridge.value("mouse"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(v_last_pointer, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_event, "clientX")) -
                      @bridge.number(@bridge.get(v_last_pointer, "x")),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_event, "clientY")) -
                      @bridge.number(@bridge.get(v_last_pointer, "y")),
                    ),
                  ]),
                  @bridge.value(4),
                  "<",
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        ({
          v_last_pointer = @bridge.object([
            ("x", @bridge.get(v_event, "clientX")),
            ("y", @bridge.get(v_event, "clientY")),
          ])
          v_last_pointer
        })
        |> ignore
        @bridge.invoke(v_reveal, []) |> ignore
        @bridge.missing
      }),
      @bridge.object([("passive", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("pointerdown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "pointerType"),
                @bridge.value("mouse"),
              ),
            ),
          ) {
          @bridge.invoke(v_reveal, []) |> ignore
        } else {
          @bridge.invoke(v_hide, []) |> ignore
        }
        @bridge.missing
      }),
      @bridge.object([("passive", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      v_hide,
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(@bridge.global("document"), "hidden")) {
          @bridge.invoke(@bridge.global("clearTimeout"), [v_timer]) |> ignore
          @bridge.invoke(v_hide, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_hide, []) |> ignore
  }
  let v_reduced : @bridge.V = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(prefers-reduced-motion: reduce)"),
  ])
  v_manual_paused.val = @bridge.and_then(
    @bridge.value(!@bridge.truth(v_exhibition)),
    () => @bridge.get(v_reduced, "matches"),
  )
  v_focused.val = @bridge.value(false)
  let mut v_playback_chosen : @bridge.V = @bridge.value(false)
  let mut v_keyboard_navigation : @bridge.V = @bridge.value(false)
  v_direct.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value(".join-direct"),
  ])
  v_scan.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value(".entry a"),
  ])
  v_caption.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value(".entry figcaption"),
  ])
  let v_params : @bridge.V = @bridge.get(
    @bridge.construct(@bridge.global("URL"), [
      @bridge.get(@bridge.global("location"), "href"),
    ]),
    "searchParams",
  )
  v_kiosk.val = @bridge.call(@bridge.global("document"), "querySelector", [
    @bridge.value("#current-art"),
  ])
  if @bridge.truth(
      @bridge.alternative(
        @bridge.call(v_params, "has", [@bridge.value("series")]),
        () => @bridge.call(v_params, "has", [@bridge.value("venue")]),
      ),
    ) {
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#carousel-title"),
      ]),
      "textContent",
      @bridge.value("街区往期选展"),
    )
    |> ignore
    @bridge.put(v_direct.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(
      @bridge.call(v_scan.val, "closest", [@bridge.value("figure")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
  }
  @bridge.call(@bridge.invoke(v_connect.val, []), "catch", [
    @bridge.value(() => {
      @bridge.put(v_direct.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.put(
        @bridge.call(v_scan.val, "closest", [@bridge.value("figure")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  v_positions.val = @bridge.object([
    ("figure", @bridge.value("0% 50%")),
    ("tote", @bridge.value("50% 50%")),
    ("coffee", @bridge.value("100% 50%")),
  ])
  v_items.val = @bridge.list([])
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("keydown"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Tab")),
          ),
        ) {
        ({
          v_keyboard_navigation = @bridge.value(true)
          v_keyboard_navigation
        })
        |> ignore
      }
      @bridge.missing
    }),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("pointerdown"),
    @bridge.value(() => {
      ({
        v_keyboard_navigation = @bridge.value(false)
        v_keyboard_navigation
      })
      |> ignore
      ({
        v_focused.val = @bridge.value(false)
        v_focused.val
      })
      |> ignore
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
    @bridge.value(true),
  ])
  |> ignore
  v_cycle.val = @bridge.call(@bridge.global("document"), "createElement", [
    @bridge.value("div"),
  ])
  @bridge.put(v_cycle.val, "className", @bridge.value("carousel-cycle"))
  |> ignore
  for item_6850 in @bridge.entries(@bridge.get(bindings, "awardGroups")) {
    let v_group : @bridge.V = item_6850
    let v_issue : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rank : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("section")],
    )
    @bridge.put(v_section, "className", @bridge.value("award-group")) |> ignore
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(
        "第" +
        @bridge.text(@bridge.get(v_group, "issue")) +
        "期" +
        @bridge.text(@bridge.get(v_group, "theme")) +
        " · " +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_group, "rank"), () => {
            @bridge.value("主办选展")
          }),
        ) +
        "",
      ),
    ])
    |> ignore
    let v_lead : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_lead, "className", @bridge.value("award-lead")) |> ignore
    v_issue.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("span"),
    ])
    @bridge.put(v_issue.val, "className", @bridge.value("group-issue"))
    |> ignore
    @bridge.put(
      v_issue.val,
      "textContent",
      @bridge.value("第" + @bridge.text(@bridge.get(v_group, "issue")) + "期"),
    )
    |> ignore
    v_rank.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("strong"),
    ])
    @bridge.put(v_rank.val, "className", @bridge.value("group-rank")) |> ignore
    @bridge.put(
      v_rank.val,
      "textContent",
      @bridge.alternative(@bridge.get(v_group, "rank"), () => {
        @bridge.value("主办选展")
      }),
    )
    |> ignore
    @bridge.call(v_lead, "append", [v_issue.val, v_rank.val]) |> ignore
    if @bridge.truth(@bridge.get(v_group, "prize")) {
      let v_prize : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_data : @bridge.V = @bridge.get(
        @bridge.get(bindings, "prizeItems"),
        @bridge.text(@bridge.get(v_group, "prize")),
      )
      v_prize.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("button"),
      ])
      @bridge.put(v_prize.val, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        v_prize.val,
        "className",
        @bridge.value(
          "group-prize " + @bridge.text(@bridge.get(v_data, "sprite")) + "",
        ),
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_data, "thumb")) {
        @bridge.put(
          @bridge.get(v_prize.val, "style"),
          "backgroundImage",
          @bridge.value(
            "url(\"" + @bridge.text(@bridge.get(v_data, "thumb")) + "\")",
          ),
        )
        |> ignore
      }
      @bridge.call(v_prize.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value(
          "查看第" +
          @bridge.text(@bridge.get(v_group, "issue")) +
          "期" +
          @bridge.text(@bridge.get(v_group, "rank")) +
          "奖品：" +
          @bridge.text(@bridge.get(v_data, "title")) +
          "",
        ),
      ])
      |> ignore
      @bridge.invoke(v_bind_item.val, [
        v_prize.val,
        {
          let object_7689 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_7689, v_data])
          |> ignore
          @bridge.put(
            object_7689,
            "caption",
            @bridge.alternative(@bridge.get(v_data, "caption"), () => {
              if @bridge.truth(@bridge.get(v_data, "full")) {
                @bridge.value("实物奖品照片")
              } else {
                @bridge.value(
                  "咖啡券示意，以主办方兑奖安排为准",
                )
              }
            }),
          )
          |> ignore
          object_7689
        },
      ])
      |> ignore
      let v_prize_name : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_prize_name, "className", @bridge.value("group-prize-name"))
      |> ignore
      @bridge.put(v_prize_name, "textContent", @bridge.get(v_data, "title"))
      |> ignore
      @bridge.call(v_lead, "append", [v_prize.val, v_prize_name]) |> ignore
    }
    @bridge.call(v_section, "append", [v_lead]) |> ignore
    @bridge.call(@bridge.get(v_group, "works"), "forEach", [
      @bridge.value((v_work : @bridge.V) => {
        @bridge.call(v_section, "append", [
          @bridge.invoke(v_make_card.val, [v_group, v_work]),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_cycle.val, "append", [v_section]) |> ignore
  }
  @bridge.call(v_track.val, "append", [v_cycle.val]) |> ignore
  @bridge.call(v_track.val, "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      let v_card : @bridge.V = @bridge.call(
        @bridge.get(v_event, "target"),
        "closest",
        [@bridge.value("[data-item]")],
      )
      if @bridge.truth(v_card) {
        @bridge.invoke(v_show_detail.val, [
          @bridge.get(
            v_items.val,
            @bridge.text(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(@bridge.get(v_card, "dataset"), "item"),
              ]),
            ),
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(v_motion.val, "addEventListener", [
    @bridge.value("click"),
    @bridge.value(() => {
      ({
        v_playback_chosen = @bridge.value(true)
        v_playback_chosen
      })
      |> ignore
      ({
        v_manual_paused.val = @bridge.value(!@bridge.truth(v_manual_paused.val))
        v_manual_paused.val
      })
      |> ignore
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(v_track.val, "addEventListener", [
    @bridge.value("focusin"),
    @bridge.value(() => {
      ({
        v_focused.val = v_keyboard_navigation
        v_focused.val
      })
      |> ignore
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(v_track.val, "addEventListener", [
    @bridge.value("focusout"),
    @bridge.value((v_event : @bridge.V) => {
      ({
        v_focused.val = @bridge.and_then(v_keyboard_navigation, () => {
          @bridge.call(v_track.val, "contains", [
            @bridge.get(v_event, "relatedTarget"),
          ])
        })
        v_focused.val
      })
      |> ignore
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(
    @bridge.call(@bridge.global("document"), "querySelector", [
      @bridge.value("#close-detail"),
    ]),
    "addEventListener",
    [
      @bridge.value("click"),
      @bridge.value(() => @bridge.call(v_dialog.val, "close", [])),
    ],
  )
  |> ignore
  @bridge.call(v_dialog.val, "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_event, "target"), v_dialog.val),
          ),
        ) {
        @bridge.call(v_dialog.val, "close", []) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(v_dialog.val, "addEventListener", [
    @bridge.value("close"),
    @bridge.value(() => {
      @bridge.call(v_detail_image.val, "removeAttribute", [@bridge.value("src")])
      |> ignore
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("visibilitychange"),
    v_sync.val,
  ])
  |> ignore
  @bridge.call(v_reduced, "addEventListener", [
    @bridge.value("change"),
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_exhibition)), () => {
            @bridge.value(!@bridge.truth(v_playback_chosen))
          }),
        ) {
        ({
          v_manual_paused.val = @bridge.get(v_reduced, "matches")
          v_manual_paused.val
        })
        |> ignore
      }
      @bridge.invoke(v_sync.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(
    @bridge.construct(@bridge.global("ResizeObserver"), [v_layout.val]),
    "observe",
    [v_display.val],
  )
  |> ignore
  @bridge.call(
    @bridge.get(@bridge.get(@bridge.global("document"), "fonts"), "ready"),
    "then",
    [v_layout.val],
  )
  |> ignore
  @bridge.invoke(v_layout.val, []) |> ignore
  @bridge.invoke(v_sync.val, []) |> ignore
  @bridge.object([])
}
