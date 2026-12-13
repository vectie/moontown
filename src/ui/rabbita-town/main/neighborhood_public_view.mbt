///|
fn neighborhood_status_label(state : String) -> String {
  match state {
    "published" => "报名中"
    "ended" => "已结束"
    "cancelled" => "已取消"
    "confirmed" => "报名成功"
    "waitlisted" => "候补中"
    "checked_in" => "已签到"
    "event_cancelled" => "活动已取消"
    "open" => "待跟进"
    "resolved" => "已有回复"
    _ => "状态待确认"
  }
}

///|
fn neighborhood_event_status(event : Json, now_ms : Double) -> String {
  if neighborhood_text(event, "state") != "published" {
    return neighborhood_status_label(neighborhood_text(event, "state"))
  }
  match neighborhood_event_interval(event) {
    Some((starts, ends)) =>
      if now_ms >= ends {
        "报名截止"
      } else if now_ms >= starts {
        "进行中"
      } else {
        "报名中"
      }
    _ => "时间待确认"
  }
}

///|
fn neighborhood_event_interval(event : Json) -> (Double, Double)? {
  match
    (
      neighborhood_field(event, "starts_ms"),
      neighborhood_field(event, "ends_ms"),
    ) {
    (Some(Number(starts, ..)), Some(Number(ends, ..))) if starts > 0.0 &&
      ends > starts => Some((starts, ends))
    _ => None
  }
}

///|
fn neighborhood_status(
  message : String,
  error~ : Bool = false,
) -> @rabbita.Html {
  if message.is_empty() {
    return @html.nothing
  }
  p(
    class=if error { "nh-status nh-error" } else { "nh-status" },
    attrs=@html.Attrs::build()
      .role(if error { "alert" } else { "status" })
      .aria_live("polite"),
    message,
  )
}

///|
fn neighborhood_empty(title : String, detail : String) -> @rabbita.Html {
  div(class="nh-empty", [
    h3(title),
    if detail.is_empty() {
      @html.nothing
    } else {
      p(class="nh-muted", detail)
    },
  ])
}

///|
fn render_neighborhood_account_gate(
  dispatch : Dispatch[Msg],
  state : NeighborhoodState,
  register~ : Bool = false,
) -> @rabbita.Html {
  if state.mine_read_failed {
    return button(
      type_="button",
      class="nh-button",
      disabled=state.loading || state.mine_loading,
      on_click=dispatch(NeighborhoodEvent(Refresh)),
      town_ui_label("refresh", "重试"),
    )
  }
  a(
    class="nh-button nh-button-primary",
    href=shared_account_portal_url(current_browser_origin()),
    target=Blank,
    rel="noopener noreferrer",
    attrs=@html.Attrs::build().aria_label(
      if register {
        "登录报名（新标签页）"
      } else {
        "登录统一账户（新标签页）"
      },
    ),
    if register {
      "登录报名"
    } else {
      "登录"
    },
  )
}

///|
fn render_neighborhood_panel(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let state = model.neighborhood
  if !state.open {
    return @html.nothing
  }
  let detail = !state.selected_id.is_empty() && state.section != "mine"
  let back = if state.return_to_mine {
    "返回我的街区"
  } else {
    "返回列表"
  }
  let refresh = if state.mine is None &&
    !state.mine_read_failed &&
    (state.section == "mine" || (detail && state.section == "events")) {
    "刷新登录"
  } else {
    "刷新街区"
  }
  section(
    id="neighborhood-panel",
    class="neighborhood-panel pointer-events-auto",
    attrs=@html.Attrs::build()
      .role("dialog")
      .aria_modal("false")
      .aria_labelledby("neighborhood-title")
      .on_keydown(event => {
        if event.key() == "Escape" {
          dispatch(NeighborhoodEvent(Close))
        } else {
          @rabbita.none
        }
      }),
    [
      header(class="nh-header", [
        div(class="nh-actions", [
          if detail {
            button(
              type_="button",
              class="town-ui-icon-button",
              id="neighborhood-back",
              title=back,
              attrs=@html.Attrs::build().aria_label(back),
              on_click=dispatch(NeighborhoodEvent(Back)),
              town_ui_icon("back"),
            )
          } else {
            @html.nothing
          },
          h2(
            id="neighborhood-title",
            if detail {
              if state.section == "stories" {
                "故事"
              } else {
                "活动"
              }
            } else if model.town_spatial_layer is ReferenceInterior {
              "楼层动态"
            } else {
              "身边的人与事"
            },
          ),
        ]),
        div(class="nh-actions", [
          button(
            type_="button",
            class="town-ui-icon-button",
            disabled=state.loading || state.mine_loading || state.busy,
            title=refresh,
            attrs=@html.Attrs::build().aria_label(refresh),
            on_click=dispatch(NeighborhoodEvent(Refresh)),
            town_ui_icon("refresh"),
          ),
          button(
            type_="button",
            class="town-ui-icon-button",
            id="neighborhood-close",
            title="关闭街区",
            attrs=@html.Attrs::build().aria_label("关闭街区"),
            on_click=dispatch(NeighborhoodEvent(Close)),
            town_ui_icon("close"),
          ),
        ]),
      ]),
      if detail {
        @html.nothing
      } else {
        div(
          class="nh-tabs",
          attrs=@html.Attrs::build().role("group").aria_label("街区内容"),
          [
            for
              item in [
                ("events", "clock", "活动"),
                ("stories", "book", "故事"),
                ("mine", "people", "我的"),
              ] => {
              button(
                type_="button",
                class=if state.section == item.0 {
                  "nh-tab is-active"
                } else {
                  "nh-tab"
                },
                attrs=@html.Attrs::build().aria_pressed(
                  if state.section == item.0 {
                    "true"
                  } else {
                    "false"
                  },
                ),
                on_click=dispatch(NeighborhoodEvent(SelectSection(item.0))),
                town_ui_label(item.1, item.2),
              )
            }
          ],
        )
      },
      div(class="nh-body nh-stack", [
        neighborhood_status(state.error, error=true),
        if state.section == "mine" || state.needs_refresh {
          neighborhood_status(state.mine_error, error=true)
        } else {
          @html.nothing
        },
        if state.needs_refresh {
          button(
            type_="button",
            class="nh-button",
            on_click=dispatch(NeighborhoodEvent(Refresh)),
            "刷新状态",
          )
        } else {
          @html.nothing
        },
        neighborhood_status(
          if state.busy {
            "正在保存…"
          } else {
            state.notice
          },
        ),
        if state.loading && state.snapshot is None {
          neighborhood_status("正在读取街区…")
        } else if state.section == "mine" {
          render_neighborhood_mine(dispatch, model)
        } else if !state.selected_id.is_empty() {
          render_neighborhood_detail(dispatch, model)
        } else {
          render_neighborhood_feed(
            dispatch,
            state,
            room=model.town_spatial_layer is ReferenceInterior,
          )
        },
      ]),
    ],
  )
}

///|
fn render_neighborhood_feed(
  dispatch : Dispatch[Msg],
  state : NeighborhoodState,
  room~ : Bool = false,
  now_ms~ : Double = browser_now_ms(),
) -> @rabbita.Html {
  guard state.snapshot is Some(snapshot) else {
    return neighborhood_empty("街区暂未连接", "请刷新重试。")
  }
  let stories = state.section == "stories"
  let items = neighborhood_ordered(snapshot, stories, now_ms)
  if items.is_empty() {
    return div(class="nh-empty", [
      h3(
        if stories {
          "还没有公开故事"
        } else {
          "还没有公开活动"
        },
      ),
      if public_platform_enabled() && street_cafe_scope().is_empty() {
        a(
          class="nh-button",
          href="/disp/#track",
          town_ui_label("book", "看往期选展"),
        )
      } else {
        @html.nothing
      },
    ])
  }
  if stories {
    return div(
      class="nh-stack",
      items.map(item => {
        render_neighborhood_feed_card(dispatch, item, true, now_ms)
      }),
    )
  }
  if room {
    let local_events = items.filter(item => {
      neighborhood_text(item, "place_id") == "future-center-g3"
    })
    let elsewhere = items.filter(item => {
      neighborhood_text(item, "place_id") != "future-center-g3"
    })
    if local_events.is_empty() {
      return div(class="nh-stack", [
        h3("全街区"),
        neighborhood_event_groups(dispatch, elsewhere, now_ms),
      ])
    }
    return div(class="nh-stack", [
      neighborhood_event_groups(dispatch, local_events, now_ms),
      if elsewhere.is_empty() {
        @html.nothing
      } else {
        @html.details(class="nh-disclosure town-advanced", [
          @html.summary("街区其他活动"),
          neighborhood_event_groups(dispatch, elsewhere, now_ms),
        ])
      },
    ])
  }
  neighborhood_event_groups(dispatch, items, now_ms)
}

///|
fn neighborhood_ordered(
  snapshot : Json,
  stories : Bool,
  now : Double,
) -> Array[Json] {
  let items = neighborhood_items(
    snapshot,
    if stories {
      "stories"
    } else {
      "events"
    },
  ).filter(item => {
    let status = neighborhood_text(item, "state")
    status == "published" ||
    (!stories && (status == "ended" || status == "cancelled"))
  })
  items.sort_by((a, b) => {
    let order = if stories {
      neighborhood_timestamp(b, "published_ms").compare(
        neighborhood_timestamp(a, "published_ms"),
      )
    } else {
      match
        (
          neighborhood_registration_open(a, now),
          neighborhood_registration_open(b, now),
        ) {
        (true, false) => -1
        (false, true) => 1
        (true, true) =>
          neighborhood_timestamp(a, "starts_ms").compare(
            neighborhood_timestamp(b, "starts_ms"),
          )
        (false, false) =>
          neighborhood_timestamp(b, "ends_ms").compare(
            neighborhood_timestamp(a, "ends_ms"),
          )
      }
    }
    if order == 0 {
      neighborhood_text(a, "id").compare(neighborhood_text(b, "id"))
    } else {
      order
    }
  })
  items
}

///|
fn neighborhood_event_groups(
  dispatch : Dispatch[Msg],
  items : Array[Json],
  now_ms : Double,
) -> @rabbita.Html {
  let current = items.filter(item => {
    neighborhood_registration_open(item, now_ms)
  })
  let past = items.filter(item => !neighborhood_registration_open(item, now_ms))
  let current_cards = current.map(item => {
    render_neighborhood_feed_card(dispatch, item, false, now_ms)
  })
  let past_cards = past.map(item => {
    render_neighborhood_feed_card(dispatch, item, false, now_ms)
  })
  div(
    class="nh-stack",
    [
      ..current_cards,
      if past_cards.is_empty() {
        @html.nothing
      } else if current_cards.is_empty() {
        div(class="nh-stack", [h3("往期活动"), ..past_cards])
      } else {
        @html.details(class="nh-disclosure town-advanced", [
          @html.summary("往期活动"),
          div(class="nh-stack", past_cards),
        ])
      },
    ],
  )
}

///|
fn neighborhood_timestamp(item : Json, field : String) -> Double {
  match neighborhood_field(item, field) {
    Some(Number(value, ..)) => value
    _ => 0.0
  }
}

///|
fn render_neighborhood_feed_card(
  dispatch : Dispatch[Msg],
  item : Json,
  story : Bool,
  now_ms : Double,
) -> @rabbita.Html {
  let id = neighborhood_text(item, "id")
  let title = neighborhood_text(item, "title")
  let author = neighborhood_text(item, "author_name")
  let excerpt = neighborhood_text(
    item,
    if story {
      "body"
    } else {
      "description"
    },
  )
  article(class="nh-card nh-stack", [
    if story {
      @html.nothing
    } else {
      div(class="nh-card-meta", [
        span(class="nh-badge", neighborhood_event_status(item, now_ms)),
        span(
          title="北京时间（UTC+8）",
          neighborhood_event_time(item) + "（北京）",
        ),
      ])
    },
    h3(title),
    if story && !author.is_empty() {
      p(class="nh-muted", author)
    } else {
      @html.nothing
    },
    if excerpt.is_empty() {
      @html.nothing
    } else {
      p(class="nh-excerpt", excerpt)
    },
    if story {
      @html.nothing
    } else {
      p(
        class="nh-muted",
        town_ui_label("pin", neighborhood_text(item, "location")),
      )
    },
    button(
      type_="button",
      id=neighborhood_open_id(if story { "stories" } else { "events" }, id),
      class="town-ui-icon-button nh-card-open",
      title="查看",
      attrs=@html.Attrs::build().aria_label("查看" + title),
      on_click=dispatch(
        NeighborhoodEvent(if story { SelectStory(id) } else { SelectEvent(id) }),
      ),
      town_ui_icon("forward"),
    ),
  ])
}

///|
fn neighborhood_selected(state : NeighborhoodState) -> Json? {
  state.snapshot.bind(snapshot => {
    neighborhood_items(
      snapshot,
      if state.section == "stories" {
        "stories"
      } else {
        "events"
      },
    )
    .iter()
    .find_first(item => neighborhood_text(item, "id") == state.selected_id)
  })
}

///|
fn neighborhood_registration(
  state : NeighborhoodState,
  event_id : String,
) -> Json? {
  state.mine.bind(mine => {
    let registrations = neighborhood_items(mine, "registrations")
    // Re-registration gets a fresh record; an old cancelled record must not win.
    let active = registrations
      .iter()
      .find_first(item => {
        neighborhood_text(item, "event_id") == event_id &&
        neighborhood_text(item, "state") != "cancelled"
      })
    match active {
      Some(_) => active
      None =>
        registrations
        .iter()
        .find_first(item => neighborhood_text(item, "event_id") == event_id)
    }
  })
}

///|
fn neighborhood_followup(state : NeighborhoodState, event_id : String) -> Json? {
  state.mine.bind(mine => {
    neighborhood_items(mine, "followups")
    .iter()
    .find_first(item => neighborhood_text(item, "event_id") == event_id)
  })
}

///|
fn neighborhood_registration_open(event : Json, now_ms : Double) -> Bool {
  neighborhood_text(event, "state") == "published" &&
  (match neighborhood_event_interval(event) {
    Some((_, ends)) => now_ms < ends
    _ => false
  })
}

///|
fn render_neighborhood_detail(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let state = model.neighborhood
  div(class="nh-stack", [
    match neighborhood_selected(state) {
      None => neighborhood_empty("内容已撤回或不可用", "")
      Some(item) => {
        let text = neighborhood_text(
          item,
          if state.section == "stories" {
            "body"
          } else {
            "description"
          },
        )
        article(class="nh-stack", [
          h3(class="nh-detail-title", neighborhood_text(item, "title")),
          if state.section == "stories" &&
            !neighborhood_text(item, "author_name").is_empty() {
            p(class="nh-muted", neighborhood_text(item, "author_name"))
          } else {
            @html.nothing
          },
          if state.section == "stories" {
            @html.nothing
          } else {
            div(class="nh-card-meta", [
              span(
                class="nh-badge",
                neighborhood_event_status(item, browser_now_ms()),
              ),
              span(
                title="北京时间（UTC+8）",
                neighborhood_event_time(item) + "（北京）",
              ),
              span(town_ui_label("pin", neighborhood_text(item, "location"))),
              span(
                "名额 " +
                neighborhood_number(item, "confirmed_count").to_string() +
                " / " +
                neighborhood_number(item, "capacity").to_string(),
              ),
            ])
          },
          if text.is_empty() {
            @html.nothing
          } else {
            p(class="nh-prose", text)
          },
          if neighborhood_has_demo(state, item) {
            button(
              type_="button",
              id="nh-view-equipment",
              class="nh-button",
              on_click=@cmd.custom_cmd(_ => neighborhood_inspect()),
              town_ui_label("inspect", "看天车剖视 · ST-01"),
            )
          } else {
            @html.nothing
          },
          if state.section == "events" &&
            state.snapshot is Some(snapshot) &&
            neighborhood_public_note(snapshot, state.selected_id) is Some(note) {
            button(
              type_="button",
              class="nh-button",
              on_click=dispatch(
                NeighborhoodEvent(SelectStory(neighborhood_text(note, "id"))),
              ),
              "会后笔记",
            )
          } else if state.section == "stories" &&
            !neighborhood_text(item, "event_id").is_empty() {
            button(
              type_="button",
              class="nh-button",
              on_click=dispatch(
                NeighborhoodEvent(
                  SelectEvent(neighborhood_text(item, "event_id")),
                ),
              ),
              "原活动",
            )
          } else {
            @html.nothing
          },
          if state.section == "events" {
            render_neighborhood_participation(dispatch, model, item)
          } else {
            @html.nothing
          },
        ])
      }
    },
  ])
}

///|
fn render_neighborhood_field(
  dispatch : Dispatch[Msg],
  state : NeighborhoodState,
  field : String,
  label : String,
  value : String,
  limit : Int32,
) -> @rabbita.Html {
  @html.label(class="nh-field", [
    span(label),
    input(input_type=Text, value~, maxlength=limit, read_only=state.busy, on_input=value => {
      dispatch(NeighborhoodEvent(Edit(field, value)))
    }),
  ])
}

///|
fn render_neighborhood_participation(
  dispatch : Dispatch[Msg],
  model : Model,
  event : Json,
  now_ms~ : Double = browser_now_ms(),
) -> @rabbita.Html {
  let state = model.neighborhood
  let event_id = neighborhood_text(event, "id")
  let registration_open = neighborhood_registration_open(event, now_ms)
  let event_ended = neighborhood_text(event, "state") == "ended"
  if state.mine is None && !registration_open && !event_ended {
    return @html.nothing
  }
  if state.mine_loading {
    return neighborhood_status("正在读取我的报名…")
  }
  if state.mine is None {
    return div(class="nh-stack", [
      neighborhood_status(state.mine_error, error=true),
      render_neighborhood_account_gate(
        dispatch,
        state,
        register=registration_open,
      ),
    ])
  }
  let registration = neighborhood_registration(state, event_id)
  let followup = neighborhood_followup(state, event_id)
  if !registration_open && registration is None && followup is None {
    return @html.nothing
  }
  let active_registration = registration
    .map(item => {
      ["confirmed", "waitlisted", "checked_in", "event_cancelled"].contains(
        neighborhood_text(item, "state"),
      )
    })
    .unwrap_or(false)
  div(class="nh-card nh-stack", [
    if state.needs_refresh {
      @html.nothing
    } else {
      neighborhood_status(state.mine_error, error=true)
    },
    if registration is Some(item) {
      p(
        class="nh-status",
        neighborhood_status_label(neighborhood_text(item, "state")),
      )
    } else {
      @html.nothing
    },
    if registration is Some(record) &&
      !neighborhood_text(record, "question").is_empty() &&
      active_registration {
      div(class="nh-stack", [
        p("我的提问 · " + neighborhood_text(record, "question")),
        if !neighborhood_text(record, "answer").is_empty() {
          p("主办方 · " + neighborhood_text(record, "answer"))
        } else {
          @html.nothing
        },
      ])
    } else {
      @html.nothing
    },
    if registration_open && !active_registration {
      div(class="nh-stack", [
        render_neighborhood_field(
          dispatch,
          state,
          "name",
          "姓名",
          state.display_name,
          100,
        ),
        render_neighborhood_field(
          dispatch,
          state,
          "contact",
          "联系方式（选填）",
          state.contact,
          500,
        ),
        render_neighborhood_field(
          dispatch,
          state,
          "question",
          "想问主办方什么（选填）",
          state.question,
          500,
        ),
        p(class="nh-muted", "报名信息和问答仅你与主办方可见。"),
        button(
          type_="button",
          class="nh-button nh-button-primary",
          disabled=neighborhood_busy(model) ||
            state.display_name.trim().is_empty(),
          on_click=dispatch(
            NeighborhoodEvent(
              Action("register", {
                "event_id": event_id,
                "display_name": state.display_name,
                "contact": state.contact,
                "question": state.question,
              }),
            ),
          ),
          if neighborhood_number(event, "confirmed_count") >=
            neighborhood_number(event, "capacity") {
            "加入候补"
          } else {
            "报名"
          },
        ),
      ])
    } else if registration is Some(item) &&
      registration_open &&
      ["confirmed", "waitlisted"].contains(neighborhood_text(item, "state")) {
      @html.details(class="nh-disclosure", [
        @html.summary("更改报名"),
        div(class="nh-stack", [
          p(
            class="nh-muted",
            "取消后会释放名额；之后可在活动结束前重新报名。",
          ),
          button(
            type_="button",
            class="nh-button",
            disabled=neighborhood_busy(model),
            on_click=dispatch(
              NeighborhoodEvent(
                Action("cancel-registration", {
                  "registration_id": neighborhood_text(item, "id"),
                }),
              ),
            ),
            "取消报名",
          ),
        ]),
      ])
    } else {
      @html.nothing
    },
    match followup {
      Some(followup) => render_neighborhood_followup_receipt(followup)
      None =>
        if event_ended &&
          registration
          .map(item => {
            ["confirmed", "checked_in"].contains(
              neighborhood_text(item, "state"),
            )
          })
          .unwrap_or(false) {
          render_neighborhood_followup_form(dispatch, state, event_id)
        } else {
          @html.nothing
        }
    },
  ])
}

///|
fn render_neighborhood_followup_form(
  dispatch : Dispatch[Msg],
  state : NeighborhoodState,
  event_id : String,
) -> @rabbita.Html {
  div(class="nh-stack", [
    h3("会后跟进（自愿）"),
    @html.label(class="nh-field", [
      span("希望获得什么帮助？"),
      textarea(
        value=state.followup_message,
        rows=4,
        maxlength=5000,
        disabled=state.busy,
        on_input=value => dispatch(NeighborhoodEvent(Edit("followup", value))),
        "",
      ),
    ]),
    render_neighborhood_field(
      dispatch,
      state,
      "contact",
      "联系方式（选填，仅主办方可见）",
      state.contact,
      500,
    ),
    @html.label(class="nh-consent", [
      input(
        input_type=Checkbox,
        checked=state.followup_consent,
        attrs=@html.Attrs::build().disabled(state.busy),
        on_change=_ => {
          dispatch(
            NeighborhoodEvent(SetFollowupConsent(!state.followup_consent)),
          )
        },
      ),
      span(
        "我愿意将以上需求和联系方式交给本次活动主办方跟进。",
      ),
    ]),
    button(
      type_="button",
      class="nh-button nh-button-primary",
      disabled=state.busy ||
        state.needs_refresh ||
        !state.followup_consent ||
        state.followup_message.trim().is_empty(),
      on_click=dispatch(
        NeighborhoodEvent(
          Action("request-follow-up", {
            "event_id": event_id,
            "message": state.followup_message,
            "contact": state.contact,
            "consent": true,
          }),
        ),
      ),
      "发送需求",
    ),
  ])
}

///|
fn render_neighborhood_followup_receipt(followup : Json) -> @rabbita.Html {
  div(class="nh-stack", [
    h3(
      "会后跟进 · " +
      neighborhood_status_label(neighborhood_text(followup, "state")),
    ),
    p(class="nh-prose", neighborhood_text(followup, "message")),
    if neighborhood_text(followup, "state") == "resolved" {
      div(class="nh-stack", [
        p(
          class="nh-prose",
          "下一步 · " + neighborhood_text(followup, "next_step"),
        ),
        if neighborhood_text(followup, "outcome").is_empty() {
          @html.nothing
        } else {
          p(
            class="nh-prose",
            "回复 · " + neighborhood_text(followup, "outcome"),
          )
        },
      ])
    } else {
      p(class="nh-muted", "等待主办方回复")
    },
  ])
}

///|
fn neighborhood_public_note(snapshot : Json, event_id : String) -> Json? {
  neighborhood_items(snapshot, "stories")
  .iter()
  .find_first(s => {
    neighborhood_text(s, "state") == "published" &&
    neighborhood_text(s, "event_id") == event_id
  })
}

///|
/// Notes derive their demonstration from the public event. Never parse a URL
/// out of a user-authored title, description or question.
fn neighborhood_has_demo(state : NeighborhoodState, item : Json) -> Bool {
  let event = if state.section == "events" {
    item
  } else {
    let parent = neighborhood_text(item, "event_id")
    guard !parent.is_empty() &&
      state.snapshot is Some(snapshot) &&
      neighborhood_items(snapshot, "events")
      .iter()
      .find_first(row => neighborhood_text(row, "id") == parent)
      is Some(original) else {
      return false
    }
    original
  }
  neighborhood_text(event, "equipment") == "ST-01" &&
  ["published", "ended"].contains(neighborhood_text(event, "state"))
}

///|
/// A modal child keeps the town, draft and selected item mounted. Disposing
/// the child on close releases the scene and the render loop.
fn neighborhood_inspect() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_opener : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [@bridge.value("nh-view-equipment")],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_opener)), () => {
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value(".nh-equipment"),
              ])
            }),
          ) {
          return @bridge.missing
        }
        let v_dialog : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("dialog")],
        )
        let v_frame : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("iframe")],
        )
        @bridge.put(v_dialog, "className", @bridge.value("nh-equipment"))
        |> ignore
        @bridge.put(
          v_frame,
          "title",
          @bridge.value("天车机械剖视 · ST-01"),
        )
        |> ignore
        @bridge.call(v_dialog, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.get(v_frame, "title"),
        ])
        |> ignore
        let v_back : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_back, "className", @bridge.value("nh-button")) |> ignore
        @bridge.put(v_back, "textContent", @bridge.value("返回")) |> ignore
        @bridge.put(
          v_back,
          "onclick",
          @bridge.value(() => @bridge.call(v_dialog, "close", [])),
        )
        |> ignore
        let v_status : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("div")],
        )
        @bridge.call(v_status, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("status"),
        ])
        |> ignore
        @bridge.put(
          v_status,
          "textContent",
          @bridge.value("正在打开天车剖视…"),
        )
        |> ignore
        @bridge.put(
          v_frame,
          "onload",
          @bridge.value(() => @bridge.call(v_status, "remove", [])),
        )
        |> ignore
        let v_receive : @bridge.V = @bridge.value((v_e : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_e, "source"),
                    @bridge.get(v_frame, "contentWindow"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_e, "origin"),
                      @bridge.get(@bridge.global("location"), "origin"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_e, "data"),
                  @bridge.value("moontown:close-cutaway"),
                ),
              ),
            ) {
            @bridge.call(v_dialog, "close", []) |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_e, "data"),
                  @bridge.value("moontown:cutaway-ready"),
                ),
              ),
            ) {
            @bridge.call(v_status, "remove", []) |> ignore
            @bridge.put(v_back, "hidden", @bridge.value(true)) |> ignore
          }
          @bridge.missing
        })
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("message"),
          v_receive,
        ])
        |> ignore
        @bridge.put(
          v_dialog,
          "onclose",
          @bridge.value(() => {
            @bridge.call(@bridge.global("window"), "removeEventListener", [
              @bridge.value("message"),
              v_receive,
            ])
            |> ignore
            @bridge.call(v_dialog, "remove", []) |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownStudioOpen",
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.global("document"),
                        "querySelector",
                        [@bridge.value(".town-studio-dialog[open]")],
                      ),
                    ),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.method_if(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyRender",
              [@bridge.value("resume")],
            )
            |> ignore
            if @bridge.truth(@bridge.get(v_opener, "isConnected")) {
              @bridge.call(v_opener, "focus", [
                @bridge.object([("preventScroll", @bridge.value(true))]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          v_frame,
          "src",
          @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.value("./landmark-studio/equipment.html?inspect=ST-01"),
              @bridge.get(@bridge.global("document"), "baseURI"),
            ]),
            "href",
          ),
        )
        |> ignore
        @bridge.call(v_dialog, "append", [v_back, v_status, v_frame]) |> ignore
        @bridge.call(
          @bridge.get(@bridge.global("document"), "body"),
          "append",
          [v_dialog],
        )
        |> ignore
        @bridge.call(v_dialog, "showModal", []) |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownStudioOpen",
          @bridge.value(true),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}
