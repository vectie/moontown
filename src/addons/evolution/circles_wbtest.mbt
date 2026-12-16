///|
fn meeting(
  id : String,
  who : String,
  action : String,
  target~ : String = "",
  group~ : String = "rain",
  credits~ : Int32 = 0,
) -> Act {
  {
    id,
    by: who,
    group,
    action,
    target,
    credits,
    evidence: "receipt-" + id,
    text: "public-" + id,
  }
}

///|
fn example_log() -> Array[Act] {
  [
    meeting("a", "A", "form"),
    meeting("b", "A", "invite", target="B"),
    meeting("c", "B", "join", target="A"),
    meeting("d", "B", "dissent"),
    meeting("e", "B", "request", credits=2),
    meeting("f", "A", "leave"),
    meeting("g", "B", "split", target="cloud"),
    meeting("h", "C", "need"),
    meeting("i", "D", "need"),
    meeting("j", "B", "deliver"),
    meeting("k", "C", "used", target="j"),
    meeting("l", "B", "own"),
  ]
}

///|
test "volunteers carry on after founder exit and an independent branch survives closure" {
  let events = example_log()
  let people = ["A", "B", "C", "D"]
  let circles = circle_state(events, people, 2)
  assert_true(proposed(circles["rain"]))
  assert_eq(circles["rain"].dissent, ["d"])
  assert_true(
    !proposed(circle_state(events[:11].to_owned(), people, 2)["rain"]),
  )
  assert_true(
    (Some(circle_state(events, people, 1)) catch { _ => None }) is None,
  )
  assert_true(
    (Some(circle_state(events + [meeting("x", "A", "own")], people, 2)) catch {
      _ => None
    })
    is None,
  )
  let ended = circle_state(events + [meeting("z", "B", "dissolve")], people, 2)
  assert_true(!proposed(ended["rain"]) && !ended["cloud"].dissolved)
}

///|
async test "MoonBook is recoverable and MoonProj accepts a planning snapshot only after independent use" {
  if @env.get_env_var("MOONTOWN_EVOLUTION_SERVICES_BIN") is None {
    return
  }
  let root = @fs.realpath(@fs.tmpdir(prefix="volunteers"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let dirpath = root + "/circles"
  dir(dirpath + "/proofs")
  seal(dirpath + "/pool.json", {
    "participants": ["A", "B", "C", "D"],
    "credits": 2,
  })
  let acts = example_log()
  for a in acts {
    ignore(contribution(root, a))
  }
  ignore(contribution(root, acts[4]))
  assert_eq(history(root).0.length(), acts.length())
  assert_true((Some(handoff(root, "rain")) catch { _ => None }) is None)
  seal(dirpath + "/proofs/" + digest("receipt-k") + ".json", {
    "group": "rain",
    "user": "C",
    "delivery": "j",
    "result": "receipt-k",
    "verified": true,
    "reviewer": "test-reviewer",
  })
  let saved = handoff(root, "rain")
  assert_true(
    saved is { "status": "pending_project_review", "approved": false, .. },
  )
  assert_eq(saved, handoff(root, "rain"))
  dir(root + "/commons")
  seal(root + "/commons/withdrawals.json", ["receipt-k"])
  assert_true((Some(handoff(root, "rain")) catch { _ => None }) is None)
  assert_true(
    (Some(contribution(root, meeting("p", "B", "post"))) catch { _ => None })
    is None,
  )
}

///|
async test "drain only ingests a signed-up participant's declared public act once" {
  if @env.get_env_var("MOONTOWN_MOONBOOK_BIN") is None {
    return
  }
  let root = @fs.realpath(@fs.tmpdir(prefix="share"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  dir(root + "/circles/outbox")
  assert_true(drain(root) is { "enabled": false, .. })
  seal(root + "/circles/pool.json", { "participants": ["A", "B"], "credits": 2 })
  let id = "B-" + digest("owned")
  let item = { ..meeting("new", "B", "form"), id, evidence: "owned", }
  guard ToJson::to_json(item) is Object(payload) else { fail("fixture") }
  payload["grant"] = Json::string(
    digest(read(root + "/circles/pool.json").stringify()),
  )
  seal(root + "/circles/outbox/" + id + ".json", Json::object(payload))
  let delivery = drain(root)
  guard delivery is { "recorded": 1, "events": 1, .. } else {
    fail(delivery.stringify())
  }
  let repeat = drain(root)
  guard repeat is { "recorded": 0, "events": 1, .. } else {
    fail(repeat.stringify())
  }
  dir(root + "/commons")
  seal(root + "/commons/withdrawals.json", ["owned"])
  ignore(drain(root))
  assert_false(@fs.exists(root + "/circles/board.json"))
}

///|
test "one withdrawn source blocks later forks without retiring unrelated work or refunding spent credits" {
  let events = example_log() + [meeting("q", "A", "form", group="plain")]
  let people = ["A", "B", "C", "D"]
  let public = public_groups(events, people, 2, ["receipt-d"])
  assert_true(
    public is { "groups": Object(groups), "latest": [{ "id": "q", .. }], .. } &&
    groups.length() == 1 &&
    groups.contains("plain"),
  )
  assert_false(public.stringify().contains("public-d"))
  let overspent = events +
    [meeting("r", "A", "request", group="plain", credits=1)]
  assert_true(
    (Some(public_groups(overspent, people, 2, ["receipt-d"])) catch {
      _ => None
    })
    is None,
  )
}
