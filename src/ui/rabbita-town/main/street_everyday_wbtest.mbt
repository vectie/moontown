///|
test "walk retains the advertised public story, including a withdrawal" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let state = {
    ..initial_neighborhood_state(),
    snapshot: Some({
      "stories": [
        { "state": "published", "id": "old", "published_ms": 1 },
        { "state": "published", "id": "new", "published_ms": 2 },
        { "state": "draft", "id": "draft", "published_ms": 3 },
      ],
    }),
  }
  let target = neighborhood_text(
    street_featured_item(state, true, 5).unwrap(),
    "id",
  )
  assert_eq(target, "new")
  let changed = {
    ..state,
    snapshot: Some({
      "events": [],
      "stories": [{ "state": "published", "id": "old", "published_ms": 1 }],
    }),
  }
  let arrived = street_open_destination(
      dispatch,
      {
        ..init_model(),
        street_living_room: true,
        street_target_id: target,
        neighborhood: changed,
      },
      "stories",
    ).1
  assert_eq(arrived.neighborhood.selected_id, "new")
  assert_true(neighborhood_selected(arrived.neighborhood) is None)
  assert_eq(arrived.street_target_id, "")
  assert_true(
    disclosure_test_html(render_neighborhood_detail(dispatch, arrived)).contains(
      "内容已撤回",
    ),
  )
}

///|
test "room priority depends on a stable place and survives a custom door description" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let misleading : Json = {
    "state": "published",
    "title": "Other event",
    "location": "未来中心三层",
    "starts_ms": 100,
    "ends_ms": 300,
    "id": "x",
  }
  let room_event : Json = {
    "state": "published",
    "title": "This room",
    "location": "turn left",
    "place_id": "future-center-g3",
    "starts_ms": 200,
    "ends_ms": 350,
    "id": "y",
  }
  let state = {
    ..initial_neighborhood_state(),
    snapshot: Some({ "events": [misleading, room_event] }),
  }
  let html = disclosure_test_html(
    render_neighborhood_feed(dispatch, state, room=true, now_ms=10),
  )
  let (main, more) = html.split_once("街区其他活动").unwrap()
  assert_true(main.contains("This room") && more.contains("Other event"))
  let legacy = { ..state, snapshot: Some({ "events": [misleading] }), }
  assert_true(
    disclosure_test_html(
      render_neighborhood_feed(dispatch, legacy, room=true, now_ms=10),
    ).contains("全街区"),
  )
}

///|
test "private thread folds re-registration, answer and followup with only a public note" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let mine : Json = {
    "registrations": [
      { "event_id": "e", "state": "cancelled", "updated_ms": 1 },
      {
        "event_id": "e",
        "state": "confirmed",
        "question": "Meet where?",
        "answer": "South entrance",
        "contact": "private-number",
        "updated_ms": 3,
      },
      { "event_id": "a", "updated_ms": 4 },
    ],
    "followups": [
      {
        "event_id": "e",
        "state": "resolved",
        "next_step": "Visit again",
        "updated_ms": 5,
      },
    ],
  }
  let public : Json = {
    "events": [{ "id": "e", "title": "Walk" }],
    "stories": [
      { "state": "draft", "id": "d", "event_id": "e" },
      { "state": "published", "id": "s", "event_id": "e" },
    ],
  }
  let state = {
    ..initial_neighborhood_state(),
    open: true,
    section: "mine",
    snapshot: Some(public),
    mine: Some(mine),
  }
  let threads = neighborhood_threads(mine, state.snapshot)
  assert_eq(threads.map(t => t.id), ["e", "a"])
  let html = disclosure_test_html(
    render_neighborhood_thread(dispatch, threads[0]),
  )
  assert_true(html.contains("South entrance") && html.contains("Visit again"))
  assert_false(html.contains("private-number"))
  assert_eq(
    neighborhood_text(neighborhood_public_note(public, "e").unwrap(), "id"),
    "s",
  )
  let story = neighborhood_transition(state, SelectStory("s")).0
  assert_eq(neighborhood_transition(story, Back).0.section, "mine")
  let event = neighborhood_transition(story, SelectEvent("e")).0
  assert_eq(neighborhood_transition(event, Back).0.section, "mine")
  assert_eq(
    neighborhood_content_key(neighborhood_transition(event, Back).0),
    "",
  )
}

///|
test "resolved actions leave the original workbench without duplicate tasks" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let base = neighborhood_manage_fixture()
  let closed : Json = {
    "events": [
      {
        "id": "a",
        "state": "ended",
        "registrations": [
          { "state": "confirmed", "question": "Where", "answer": "Here" },
        ],
        "followups": [{ "state": "resolved" }],
      },
    ],
  }
  let updated = {
    ..base,
    neighborhood: { ..base.neighborhood, mine: Some(closed), },
  }
  assert_eq(
    disclosure_test_html(
      render_neighborhood_manage_attention(dispatch, updated),
    ),
    "",
  )
}
