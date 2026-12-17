///|
fn demo(events : Array[String], replay : Bool) -> @field.Habitat {
  {
    members: [("a", "A"), ("b", "B")],
    rules: "local",
    schema: "report",
    version: "sample",
    catalog: { "id": "sample" },
    ask: (id, prompt) => {
      if !replay {
        events.push(id)
      }
      if id.has_suffix("review") {
        return { "note": "observation-" + id }
      }
      if id.has_prefix("r1-") {
        guard !prompt.contains("observation-") else {
          fail("Blind round leaked a peer")
        }
      }
      let second = id.has_prefix("r2-")
      if second {
        guard prompt.contains("observation-r1-a-review") &&
          prompt.contains("observation-r1-b-review") else {
          fail("Missing earlier board")
        }
      }
      {
        "action": if second {
          "challenge"
        } else {
          "start"
        },
        "parent": if !second {
          "-"
        } else if id.contains("-b-") {
          "r1-a"
        } else {
          "r1-b"
        },
        "question": "What changed?",
        "source": "s",
        "query": "local",
        "feed": "*",
        "falsifier": "no change",
      }
    },
    read: p => { "hit": p.query },
    assess: (_, _, _) => { "decision": "hold" },
  }
}

///|
async test "independent wave, peer challenges, restart, readback and altered ancestry" {
  let root = @fs.tmpdir(prefix="field")
  defer @fs.rmdir(root, recursive=true)
  let events = []
  let first = @field.station(root, 1, 0, false, (_, v) => demo(events, v))
  assert_eq(events.length(), 4)
  assert_eq(first[0].owner, "a")
  let next = @field.station(root, 2, 0, false, (_, v) => demo(events, v))
  assert_eq(events.length(), 8)
  assert_eq(next[3].plan.parent, "r1-a")
  let proof = @field.station(root, 2, 0, true, (_, v) => demo(events, v))
  assert_eq(events.length(), 8)
  assert_true(ToJson::to_json(proof) == ToJson::to_json(next))
  @fs.write_file(root + "/round-1.json", "{}")
  try @field.station(root, 2, 0, true, (_, v) => demo(events, v)) catch {
    _ => ()
  } noraise {
    _ => fail("Tamper accepted")
  }
}

///|
async test "paused station and invalid budgets cannot start work" {
  let root = @fs.tmpdir(prefix="field")
  defer @fs.rmdir(root, recursive=true)
  let events = []
  @fs.write_file(root + "/PAUSE", "")
  for n in [0, 33, 1] {
    try @field.station(root, n, 0, false, (_, v) => demo(events, v)) catch {
      _ => continue
    } noraise {
      _ => fail("Unexpected work")
    }
  }
  assert_true(events.is_empty())
}

///|
async test "invented parent gets one repair and cannot advance" {
  let h = demo([], false)
  let attempts = []
  let bad = {
    ..h,
    ask: (id, _) => {
      attempts.push(id)
      {
        "action": "follow",
        "parent": "hidden",
        "question": "question",
        "source": "s",
        "feed": "*",
        "query": "local",
        "falsifier": "no",
      }
    },
  }
  try @field.advance(bad, [], 1) catch {
    _ => ()
  } noraise {
    _ => fail("Accepted invisible basis")
  }
  assert_true(attempts.any(id => id.has_suffix("-fix")))
  assert_false(attempts.any(id => id.has_suffix("-review")))
}
