///|
/// One thread per event. Registration history may contain cancelled attempts.
/// Only private records can add a thread. Public notes can enrich an existing one.
priv struct NeighborhoodThread {
  id : String
  event : Json?
  note : Json?
  registration : Json?
  followup : Json?
  updated : Double
}

///|
fn neighborhood_threads(
  mine : Json,
  snapshot : Json?,
) -> Array[NeighborhoodThread] {
  let threads : Map[String, NeighborhoodThread] = Map([])
  for kind in ["registrations", "followups"] {
    for row in neighborhood_items(mine, kind) {
      let id = neighborhood_text(row, "event_id")
      if id.is_empty() {
        continue
      }
      let thread = threads
        .get(id)
        .unwrap_or({
          id,
          event: None,
          note: None,
          registration: None,
          followup: None,
          updated: 0.0,
        })
      let updated = neighborhood_timestamp(row, "updated_ms")
      if kind == "registrations" {
        if thread.registration is Some(prior) &&
          neighborhood_text(prior, "state") != "cancelled" {
          continue
        }
        threads[id] = { ..thread, registration: Some(row), updated, }
      } else {
        threads[id] = {
          ..thread,
          followup: Some(row),
          updated: updated.max(thread.updated),
        }
      }
    }
  }
  if snapshot is Some(public) {
    for event in neighborhood_items(public, "events") {
      let id = neighborhood_text(event, "id")
      if threads.get(id) is Some(t) {
        threads[id] = { ..t, event: Some(event), }
      }
    }
    for note in neighborhood_items(public, "stories") {
      let id = neighborhood_text(note, "event_id")
      if threads.get(id) is Some(t) &&
        t.note is None &&
        neighborhood_text(note, "state") == "published" {
        threads[id] = {
          ..t,
          note: Some(note),
          updated: t.updated.max(neighborhood_timestamp(note, "published_ms")),
        }
      }
    }
  }
  let rows = threads.values().to_array()
  rows.sort_by((a, b) => {
    if a.updated == b.updated {
      a.id.compare(b.id)
    } else {
      b.updated.compare(a.updated)
    }
  })
  rows
}

///|
fn render_neighborhood_thread(
  dispatch : Dispatch[Msg],
  thread : NeighborhoodThread,
) -> @rabbita.Html {
  let { id, event, note, .. } = thread
  div(class="nh-card nh-stack", [
    h3(
      event
      .map(e => neighborhood_text(e, "title"))
      .unwrap_or("活动已不可用"),
    ),
    if thread.registration is Some(registration) {
      let answer = neighborhood_text(registration, "answer")
      let question = neighborhood_text(registration, "question")
      div(class="nh-stack", [
        p(
          class="nh-muted",
          neighborhood_status_label(neighborhood_text(registration, "state")),
        ),
        if question.is_empty() {
          @html.nothing
        } else {
          p(class="nh-prose", question)
        },
        if answer.is_empty() {
          @html.nothing
        } else {
          p(class="nh-prose", "主办答复 · " + answer)
        },
      ])
    } else {
      @html.nothing
    },
    if thread.followup is Some(followup) {
      render_neighborhood_followup_receipt(followup)
    } else {
      @html.nothing
    },
    div(class="nh-actions", [
      if note is Some(story) {
        button(
          type_="button",
          id=neighborhood_open_id("stories", neighborhood_text(story, "id")),
          class="nh-button nh-button-primary",
          on_click=dispatch(
            NeighborhoodEvent(SelectStory(neighborhood_text(story, "id"))),
          ),
          "会后笔记",
        )
      } else {
        @html.nothing
      },
      if event is Some(_) {
        button(
          type_="button",
          id=neighborhood_open_id("events", id),
          class="nh-button",
          on_click=dispatch(NeighborhoodEvent(SelectEvent(id))),
          "查看活动",
        )
      } else {
        @html.nothing
      },
    ]),
  ])
}

///|
fn render_neighborhood_mine(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let state = model.neighborhood
  if state.mine_loading {
    return neighborhood_status("正在读取我的街区…")
  }
  let works = if public_platform_enabled() {
    div(class="nh-actions", [
      a(
        class="nh-button",
        href=street_cafe_source() + "&wall=mine#gallery",
        town_ui_label("coffee", "我的作品"),
      ),
    ])
  } else {
    @html.nothing
  }
  guard state.mine is Some(mine) else {
    return div(class="nh-stack", [
      works,
      render_neighborhood_account_gate(dispatch, state),
    ])
  }
  let results : Array[@rabbita.Html] = []
  let history : Array[@rabbita.Html] = []
  for thread in neighborhood_threads(mine, state.snapshot) {
    let replied = thread.registration
      .map(r => !neighborhood_text(r, "answer").is_empty())
      .unwrap_or(false)
    let group = if replied ||
      thread.followup is Some(_) ||
      thread.note is Some(_) {
      results
    } else {
      history
    }
    group.push(render_neighborhood_thread(dispatch, thread))
  }
  div(
    class="nh-stack",
    [
      render_neighborhood_manage_attention(dispatch, model),
      ..results,
      works,
      if history.is_empty() {
        @html.nothing
      } else {
        div(class="nh-stack", [h3("我的报名"), ..history])
      },
      render_neighborhood_manage(dispatch, model),
    ],
  )
}
