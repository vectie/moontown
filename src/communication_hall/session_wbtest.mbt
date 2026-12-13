///|
fn example_actors() -> Array[HallActor] {
  ["founder", "investor-one", "investor-two"].map(id => {
    id,
    name: id,
    role: "participant",
    book_id: id,
  })
}

///|
fn example_event() -> HallEvent {
  {
    seq: 1,
    table_id: "working-table",
    sender: "founder",
    recipients: ["investor-one", "investor-two"],
    kind: "offer",
    label: "Offer",
    summary: "Delivered to two recipients",
    facts: [],
    reply_to: 0,
    run_id: "run-1",
    evidence: "/book-output/founder/book/synthesis/report.html#run-1",
  }
}

///|
fn example_session(events : Array[HallEvent]) -> HallSession {
  {
    schema: hall_schema,
    building_id: "valley-market",
    id: "sample-session",
    title: "Review hall",
    state: "live",
    actors: example_actors(),
    tables: [
      {
        id: "working-table",
        title: "Working table",
        member_ids: ["founder", "investor-one", "investor-two"],
      },
      {
        id: "other-table",
        title: "Other table",
        member_ids: ["founder", "investor-one"],
      },
    ],
    outputs: [],
    events,
  }
}

///|
test "two recipients can reply independently at the same table" {
  let offer = example_event()
  let reply = {
    ..offer,
    seq: 2,
    sender: "investor-one",
    recipients: ["founder"],
    kind: "reply",
    reply_to: 1,
  }
  let other = { ..reply, seq: 3, sender: "investor-two", }
  let session = example_session([offer, reply, other])
  validate(session)
  guard inbox_page(session, "investor-two", 0)
    is Some({ "events": Array(inbox), "next": Number(3.0, ..), .. }) else {
    fail("The recipient inbox should advance to the end of the scanned window")
  }
  assert_eq(inbox, [ToJson::to_json(offer)])
  assert_eq(event_page(session, 1), {
    "id": "sample-session",
    "state": "live",
    "event_count": 3,
    "actor_count": 3,
    "table_count": 2,
    "seat_count": 5,
    "output_count": 0,
    "next": 3,
    "has_more": false,
    "events": [reply, other],
  })
}

///|
async test "append retries are durable and concurrent submissions cannot overwrite the journal" {
  let root = @fs.tmpdir(prefix="moontown-hall-")
  defer @fs.rmdir(root, recursive=true)
  let old = example_session([])
  assert_eq(publish(old, root~), 0)
  let offer = example_event()
  let competing = { ..offer, summary: "Another opening", }
  let results = @async.all([
    () => {
      Some(append(old.building_id, old.id, 0, [offer], root~)) catch {
        _ => None
      }
    },
    () => {
      Some(append(old.building_id, old.id, 0, [competing], root~)) catch {
        _ => None
      }
    },
  ])
  assert_eq(results.filter(result => result == Some(1)).length(), 1)
  let current = load(old.building_id, old.id, root~).unwrap()
  assert_eq(current.events.length(), 1)
  let accepted = current.events[0]
  let reply = {
    ..accepted,
    seq: 2,
    sender: "investor-two",
    recipients: ["founder"],
    reply_to: 1,
  }
  assert_eq(append(old.building_id, old.id, 1, [reply], root~), 2)
  assert_eq(append(old.building_id, old.id, 0, [accepted], root~), 2)
  assert_eq(load(old.building_id, old.id, root~).unwrap().events, [
    accepted, reply,
  ])
}

///|
test "replies cannot cross tables or remove recipients from prior events" {
  let offer = example_event()
  let reply = {
    ..offer,
    seq: 2,
    table_id: "other-table",
    sender: "investor-one",
    recipients: ["founder"],
    reply_to: 1,
  }
  let cross_table = Some(validate(example_session([offer, reply]))) catch {
    _ => None
  }
  assert_true(cross_table is None)
  let old = example_session([offer])
  let changed = example_session([{ ..offer, recipients: ["investor-two"], }])
  let replacement = Some(validate_extension(old, changed)) catch { _ => None }
  assert_true(replacement is None)
}

///|
test "participants can join an open table and archived sessions are immutable" {
  let old = example_session([])
  let late : HallActor = {
    id: "late",
    name: "Late",
    role: "guest",
    book_id: "",
  }
  let table = old.tables[0]
  let roster = {
    ..old,
    actors: old.actors + [late],
    tables: [
      { ..table, member_ids: table.member_ids + ["late"], },
      old.tables[1],
    ],
  }
  validate(roster)
  validate_extension(old, roster)
  let archived = { ..roster, state: "archived", }
  validate_extension(roster, archived)
  validate_extension(archived, archived)
  let reopen = Some(validate_extension(archived, roster)) catch { _ => None }
  assert_true(reopen is None)
}

///|
test "a page is bounded and the final cursor is stable" {
  let offer = example_event()
  let session = example_session(
    Array::makei(105, index => { ..offer, seq: index + 1, }),
  )
  validate(session)
  guard event_page(session, 0)
    is {
      "next": Number(100.0, ..),
      "has_more": True,
      "events": Array(events),
      ..
    } else {
    fail("First page must contain 100 events and a continuation cursor")
  }
  assert_eq(events.length(), 100)
  guard event_page(session, 105)
    is {
      "next": Number(105.0, ..),
      "has_more": False,
      "events": Array(rest),
      ..
    } else {
    fail("Terminal cursor must remain stable")
  }
  assert_true(rest.is_empty())
}
