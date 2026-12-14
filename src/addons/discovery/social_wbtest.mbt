///|
fn invitation_example() -> Exchange {
  {
    decision: "invite",
    peer: "lab",
    own: "cafe initial",
    other: "lab initial",
    question: "Did the queue move?",
    challenge: "Could the register have moved?",
    experiment: "Compare entry times.",
  }
}

///|
async test "social discovery stays separate from private and ordinary circle grants" {
  let (root, catalog, _) = make_circle()
  membership(root, catalog, ["join", "hidden", "raw/notes.md"])
  for id in ["cafe", "lab"] {
    membership(root, catalog, ["leave", id])
    membership(root, catalog, ["socialize", id, "raw/notes.md"])
  }
  try learning_command(root, catalog, ["learn", "lab", "raw/notes.md"]) catch {
    _ => ()
  } noraise {
    _ => fail("Shared page authorized for learning")
  }
  let state = load(root)
  let pages = board(state, catalog).pages
  schedule_circle(root, state, pages)
  assert_eq(state.work.length(), 4)
  for work in state.work {
    let dir = root + "/" + work.key
    let packet = @fs.read_file(dir + "/packet.json").text()
    let captured = frozen_pages(dir)
    assert_eq(captured.length(), 2)
    assert_false(packet.contains("DO_NOT_SHARE"))
    if work.mode == "invite" {
      assert_false(
        packet.contains("hall signal") || packet.contains("hidden signal"),
      )
    } else {
      assert_eq(work.mode, "seek")
      assert_false(
        packet.contains("cafe initial") || packet.contains("lab initial"),
      )
    }
  }
  let restored = load(root)
  schedule_circle(root, restored, pages)
  assert_true(restored.work == state.work)
}

///|
async test "no invitation to self, invented quotes, wrong decision or absent peer" {
  let (root, catalog, _) = make_circle()
  let state = load(root)
  let input = circle_branches(state, board(state, catalog).pages)[0]
  let note = invitation_example()
  ignore(parse_exchange(ToJson::to_json(note).stringify(), input, "invite"))
  for
    bad in [
      { ..note, peer: "cafe", other: note.own, },
      { ..note, peer: "hidden", },
      { ..note, own: note.other, },
      { ..note, other: "invented", },
      { ..note, other: " ", },
      { ..note, decision: "join", },
      { ..note, challenge: " ", },
    ] {
    try
      parse_exchange(ToJson::to_json(bad).stringify(), input, "invite")
    catch {
      _ => ()
    } noraise {
      _ => fail("Accepted invalid contribution")
    }
  }
}

///|
async test "one invitation has one two-Book response and both receipts precede feedback" {
  let (root, catalog, grants) = make_circle()
  for id in ["cafe", "lab", "hall"] {
    membership(root, catalog, ["leave", id])
    membership(root, catalog, ["socialize", id, "raw/notes.md"])
  }
  let state = load(root)
  let pages = board(state, catalog).pages
  schedule_circle(root, state, pages)
  let first = state.work[0]
  let note = invitation_example()
  write(
    root + "/" + first.key + "/exchange.json",
    ToJson::to_json(note).stringify(),
  )
  let key = request_reply(root, state, first)
  assert_eq(request_reply(root, state, first), key)
  assert_eq(state.work.length(), 4)
  let dir = root + "/" + key
  let reply = state.work[3]
  assert_eq(reply.parent, Some(first.key))
  assert_eq(reply.receiver, "lab")
  assert_eq(frozen_pages(dir).map(o => o.book_id), ["lab", "cafe"])
  let packet = @fs.read_file(dir + "/packet.json").text()
  assert_true(packet.contains(note.question))
  assert_false(packet.contains("hall signal"))
  assert_false(authorized(dir, state, reply, pages, Map([])))
  state.work[0] = {
    ..first,
    stage: "review",
    receipt: "ev1",
    response: Some(key),
  }
  assert_true(authorized(dir, state, reply, pages, Map([])))
  assert_true(contacts(root, state, pages).is_empty())
  let answer = {
    ..note,
    decision: "decline",
    peer: "cafe",
    own: note.other,
    other: note.own,
    challenge: "Local counterexample",
  }
  write(dir + "/exchange.json", ToJson::to_json(answer).stringify())
  state.work[3] = { ..reply, stage: "review", receipt: "ev2", }
  save(root, state)
  let restored = load(root)
  assert_eq(contacts(root, restored, pages).length(), 1)
  schedule_circle(root, restored, pages)
  assert_eq(restored.work.length(), 4)
  write(grants[0].workspace_root + "/raw/notes.md", "additional observation")
  let changed = board(restored, catalog).pages
  assert_false(authorized(dir, restored, reply, changed, Map([])))
  schedule_circle(root, restored, changed)
  assert_eq(restored.work.length(), 5)
  assert_true(
    @fs.read_file(root + "/" + restored.work[4].key + "/packet.json")
    .text()
    .contains(answer.challenge),
  )
  let followup = restored.work[4]
  let second = { ..note, own: "additional observation", }
  write(
    root + "/" + followup.key + "/exchange.json",
    ToJson::to_json(second).stringify(),
  )
  let response = request_reply(root, restored, followup)
  let newer = {
    ..answer,
    other: second.own,
    challenge: "Revised objection",
    decision: "join",
  }
  write(
    root + "/" + response + "/exchange.json",
    ToJson::to_json(newer).stringify(),
  )
  restored.work[4] = {
    ..followup,
    stage: "review",
    receipt: "ev3",
    response: Some(response),
  }
  restored.work[5] = { ..restored.work[5], stage: "review", receipt: "ev4", }
  save(root, restored)
  let history = contacts(root, restored, changed)
  assert_eq(history.map(c => c.reply.decision), ["decline", "join"])
  assert_true(network(history) is { "links": [], .. })
  let recent = contacts(root, restored, changed, latest_for=Some(["cafe"]))
  assert_eq(recent.map(c => c.reply.challenge), ["Revised objection"])
  assert_true(
    contacts(root, restored, changed, latest_for=Some(["lab"])).is_empty(),
  )
  membership(root, catalog, ["leave", "lab"])
  let left = load(root)
  assert_true(contacts(root, left, board(left, catalog).pages).is_empty())
  membership(root, catalog, ["socialize", "lab", "raw/notes.md"])
  let fresh = load(root)
  assert_true(contacts(root, fresh, board(fresh, catalog).pages).is_empty())
  assert_false(authorized(dir, fresh, reply, pages, Map([])))
}

///|
fn sample_contact(
  a : String,
  b : String,
  value : String,
  decision~ : String = "join",
) -> Contact {
  let one : Observation = {
    book_id: a,
    path: "raw/q",
    sha256: "",
    text: value,
  }
  let two = { ..one, book_id: b, }
  {
    sender: a,
    receiver: b,
    revision: pair_revision(one, two),
    invitation: "a",
    response: "b",
    proposal: { ..invitation_example(), peer: b, },
    reply: { ..invitation_example(), peer: a, decision, },
  }
}

///|
test "distinct material sustains a link, refusal resets it and splits a candidate group" {
  let history = [
    sample_contact("a", "b", "one"),
    sample_contact("b", "a", "one "),
  ]
  assert_true(network(history) is { "links": [], "groups": [], .. })
  history.push(sample_contact("a", "b", "two"))
  assert_true(
    network(history)
    is {
      "links": [{ "members": ["a", "b"], "rounds": 2, .. }],
      "groups": [],
      ..
    },
  )
  history.push(sample_contact("c", "b", "one"))
  history.push(sample_contact("c", "b", "two"))
  assert_true(network(history) is { "groups": [["a", "b", "c"]], .. })
  history.push(sample_contact("b", "a", "three", decision="decline"))
  history.push(sample_contact("a", "b", "three"))
  history.push(sample_contact("a", "b", "one"))
  history.push(sample_contact("a", "b", "four"))
  assert_true(
    network(history)
    is { "groups": [], "links": [{ "members": ["b", "c"], .. }], .. },
  )
  history.push(sample_contact("a", "b", "five"))
  assert_true(network(history) is { "groups": [["a", "b", "c"]], .. })
}
