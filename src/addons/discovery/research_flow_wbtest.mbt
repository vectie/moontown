///|
async fn research_setup() -> (
  String,
  String,
  Journal,
  Study,
  Array[Observation],
) {
  let (root, catalog, _) = make_circle()
  for id in ["cafe", "lab", "hall"] {
    membership(root, catalog, ["leave", id])
    membership(root, catalog, ["socialize", id, "raw/notes.md"])
  }
  let journal = load(root)
  let pages = board(journal, catalog).pages
  let panel = ToJson::to_json(tiny_panel()).stringify()
  write(root + "/s.panel", panel)
  let binding = circle_key(
    { receiver: "cafe", observations: pages, },
    "research-scope",
    journal.keepers,
  )
  let study = { ..example_study(), dataset: digest(panel), binding, }
  let state = { ..journal, study: Some(study), }
  ignore(advance_research(root, state, study, pages))
  (root, catalog, state, study, pages)
}

///|
async fn book_ack(
  root : String,
  state : Journal,
  i : Int32,
  forecast : Forecast,
) -> Unit {
  let w = state.work[i]
  let dir = root + "/" + w.key
  write(dir + "/forecast.json", ToJson::to_json(forecast).stringify())
  let q : Json = { "summary": forecast.summary(state.study.unwrap()) }
  write(dir + "/question.json", q.stringify())
  state.work[i] = { ..w, stage: "review", receipt: "ev-" + w.key, }
}

///|
async test "no panel contents before prediction, no spend without all receipts, no repeat on restart" {
  let (root, _, state, study, pages) = research_setup()
  assert_eq(state.work.length(), 3)
  let packet = @fs.read_file(root + "/" + state.work[0].key + "/packet.json").text()
  assert_false(packet.contains("00110111") || packet.contains("DO_NOT_SHARE"))
  let forecast = { ..forecast_example(), pairs: "3", }
  book_ack(root, state, 0, forecast)
  assert_true(advance_research(root, state, study, pages) is None)
  assert_eq(study.spent, 0)
  book_ack(root, state, 1, forecast)
  state.work[2] = { ..state.work[2], stage: "quiet", }
  ignore(advance_research(root, state, study, pages))
  assert_eq(study.spent, 3)
  assert_eq(study.rounds[0].entries.map(e => e.allocation), [
    "granted", "denied",
  ])
  assert_eq(study.rounds[0].abstained, ["hall"])
  let restored = load(root)
  let current = restored.study.unwrap()
  ignore(advance_research(root, restored, current, pages))
  assert_eq(current.spent, 3)
  assert_eq(current.rounds.length(), 1)
  assert_eq(restored.work.length(), 5)
  assert_true(
    @fs.read_file(root + "/" + restored.work[3].key + "/packet.json")
    .text()
    .contains("R1-1"),
  )
  let exit = { ..forecast, action: "stop", basis: "R1-1", pairs: "0", }
  book_ack(root, restored, 3, exit)
  book_ack(root, restored, 4, exit)
  ignore(advance_research(root, restored, current, pages))
  assert_eq(current.status, "dissolved")
  assert_eq(current.spent, 3)
  assert_eq(current.rounds[1].changes, ["dissolve"])
}

///|
async test "a failed forecast cannot impersonate a vote, retry only replaces that packet" {
  let (root, catalog, state, study, pages) = research_setup()
  book_ack(root, state, 0, forecast_example())
  state.work[1] = { ..state.work[1], stage: "failed", }
  state.work[2] = { ..state.work[2], stage: "quiet", }
  ignore(advance_research(root, state, study, pages))
  assert_eq(study.status, "blocked")
  assert_eq(study.rounds.length(), 0)
  ignore(research_command(root, catalog, ["research", "retry"]))
  let restored = load(root)
  let s = restored.study.unwrap()
  assert_eq(s.batch(restored).map(w => w.stage), ["review", "queued", "quiet"])
  assert_eq(restored.work.length(), 4)
  assert_true(restored.work[3].key != restored.work[1].key)
  assert_true(
    authorized(
      root + "/" + restored.work[3].key,
      restored,
      restored.work[3],
      pages,
      Map([]),
    ),
  )
  book_ack(root, restored, 3, forecast_example())
  ignore(advance_research(root, restored, s, pages))
  assert_true(s.assessment())
  assert_eq(s.spent, 4)
  assert_eq(s.rounds[0].entries[0].key, state.work[0].key)
  assert_eq(s.rounds[0].entries[1].key, restored.work[3].key)
  ignore(advance_research(root, restored, s, pages))
  let review = {
    ..forecast_example(),
    action: "follow",
    basis: "R1-1",
    pairs: "0",
  }
  book_ack(root, restored, 4, review)
  book_ack(root, restored, 5, review)
  ignore(advance_research(root, restored, s, pages))
  assert_eq(s.status, "complete")
  assert_eq(s.rounds[1].spent, 0)
}

///|
async test "revoke, cancel or change the source before spending" {
  let (root, catalog, state, study, pages) = research_setup()
  membership(root, catalog, ["leave", "lab"])
  let revoked = load(root)
  let w = state.work[0]
  let current = board(revoked, catalog).pages
  assert_false(authorized(root + "/" + w.key, revoked, w, current, Map([])))
  ignore(advance_research(root, revoked, revoked.study.unwrap(), current))
  assert_eq(load(root).study.unwrap().status, "withdrawn")
  assert_eq(study.spent, 0)
  let changed = pages.copy()
  changed[1] = { ..pages[1], text: "revised", }
  assert_false(study.bound(state, changed))
  let (other, catalog2, _, _, inputs) = research_setup()
  ignore(research_command(other, catalog2, ["research", "stop"]))
  let cancelled = load(other)
  assert_false(
    authorized(
      other + "/" + cancelled.work[0].key,
      cancelled,
      cancelled.work[0],
      inputs,
      Map([]),
    ),
  )
}

///|
async test "a changed panel or a missing forecast prevents any allocation" {
  let (root, _, state, study, pages) = research_setup()
  book_ack(root, state, 0, forecast_example())
  state.work[1] = { ..state.work[1], stage: "quiet", }
  state.work[2] = { ..state.work[2], stage: "quiet", }
  write(root + "/s.panel", "{}")
  ignore(advance_research(root, state, study, pages))
  assert_eq(study.status, "blocked")
  assert_eq(study.spent, 0)
  assert_true(study.rounds.is_empty())
}
