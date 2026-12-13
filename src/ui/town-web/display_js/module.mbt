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
  let v_positions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_items : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_detail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_item : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_card : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cycle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_layout : Ref[@bridge.V] = Ref(@bridge.missing)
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
        @bridge.text(@bridge.get(v_group, "rank")) +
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
        let object_3520 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_3520, v_work])
        |> ignore
        @bridge.put(
          object_3520,
          "caption",
          @bridge.invoke(@bridge.get(bindings, "workCaption"), [v_group, v_work]),
        )
        |> ignore
        object_3520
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
      item_3781 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("slide-kicker"),
            @bridge.value("获奖作品"),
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
      let group_3791 : @bridge.V = item_3781
      let v_cls : @bridge.V = @bridge.get(group_3791, "0")
      let v_value : @bridge.V = @bridge.get(group_3791, "1")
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
      let mut first_5616 = true
      while true {
        if first_5616 {
          first_5616 = false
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
  if @bridge.truth(
      @bridge.get(
        @bridge.get(@bridge.get(@bridge.global("document"), "body"), "dataset"),
        "opensMs",
      ),
    ) {
    let v_starts_at : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(
        @bridge.get(@bridge.get(@bridge.global("document"), "body"), "dataset"),
        "opensMs",
      ),
    ])
    let v_entry : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value(".join-direct")],
    )
    let v_caption : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value(".entry figcaption")],
    )
    let v_sync_entry : @bridge.V = @bridge.value(() => {
      let v_waiting : @bridge.V = @bridge.value(
        @bridge.compare(
          @bridge.call(@bridge.global("Date"), "now", []),
          v_starts_at,
          "<",
        ),
      )
      @bridge.put(
        v_entry,
        "textContent",
        if @bridge.truth(v_waiting) {
          @bridge.value("查看赛题 · 11月30日开赛")
        } else {
          @bridge.value("创作参赛")
        },
      )
      |> ignore
      @bridge.put(
        v_caption,
        "textContent",
        if @bridge.truth(v_waiting) {
          @bridge.value("扫码查看赛题")
        } else {
          @bridge.value("一键参赛有奖")
        },
      )
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_sync_entry, []) |> ignore
    @bridge.invoke(@bridge.global("setInterval"), [
      v_sync_entry,
      @bridge.value(60000),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      v_sync_entry,
    ])
    |> ignore
  }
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
  for item_4102 in @bridge.entries(@bridge.get(bindings, "awardGroups")) {
    let v_group : @bridge.V = item_4102
    let v_issue : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rank : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prize : Ref[@bridge.V] = Ref(@bridge.missing)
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
        @bridge.text(@bridge.get(v_group, "rank")) +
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
    @bridge.put(v_rank.val, "textContent", @bridge.get(v_group, "rank"))
    |> ignore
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
        let object_4879 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_4879, v_data])
        |> ignore
        @bridge.put(
          object_4879,
          "caption",
          @bridge.alternative(@bridge.get(v_data, "caption"), () => {
            if @bridge.truth(@bridge.get(v_data, "full")) {
              @bridge.value("实物奖品照片")
            } else {
              @bridge.value("咖啡券示意，以主办方兑奖安排为准")
            }
          }),
        )
        |> ignore
        object_4879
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
    @bridge.call(v_lead, "append", [
      v_issue.val,
      v_rank.val,
      v_prize.val,
      v_prize_name,
    ])
    |> ignore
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
