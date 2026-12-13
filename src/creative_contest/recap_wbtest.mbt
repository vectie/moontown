///|
test "recap counts distinct committed work, not retries, names, or public viewers" {
  let config = fixture_config()
  let initial = empty(config)
  let input : Json = {
    "prompt": "private thought",
    "intent": "once",
    "origin": "display-qr",
  }
  let one = apply(initial, "generate", input)
  let done = completed(apply(one, "generate", input))
  let submitted = apply(done, "submit", {
    "generation_id": done.generations[0].id,
    "display_name": "guest",
    "title": "spring",
    "consent": true,
    "showcase": true,
  })
  let id = submitted.entries[0].id
  let approved = apply(
    submitted,
    "approve",
    { "entry_id": id },
    actor="operator",
    operator=true,
  )
  assert_false(approved.entries[0].may_retain())
  let kept = { ..approved.entries[0], retain: Some(true), }
  assert_true(kept.may_retain())
  assert_false({ ..kept, state: "withdrawn", }.may_retain())
  assert_false({ ..kept, showcase: None, }.may_retain())
  assert_true(
    snapshot(submitted, config, 500UL, None, false)
    is { "gallery": Array([]), "recap": Null, .. },
  )
  assert_true(
    snapshot(approved, config, 500UL, None, false)
    is { "gallery": Array([{ "showcase": True, .. }]), "recap": Null, .. },
  )
  assert_true(
    snapshot(approved, config, 500UL, Some("operator"), true)
    is {
      "recap": {
        "works": 1,
        "submitted": 1,
        "approved": 1,
        "exhibits": 1,
        "channels": Array([{ "source": "display-qr", "works": 1, .. }]),
        ..
      },
      ..
    },
  )
  let recap = creative_recap(approved).stringify()
  assert_false(recap.contains("alice") || recap.contains("private thought"))
  let withdrawn = apply(approved, "withdraw", { "entry_id": id })
  assert_true(
    creative_recap(withdrawn)
    is { "submitted": 1, "approved": 0, "exhibits": 0, .. },
  )
  assert_true(
    snapshot(withdrawn, config, 500UL, None, false)
    is { "gallery": Array([]), .. },
  )
}

///|
test "old entries default to no extra exhibition and no recorded origin" {
  let old = submitted()
  let approved = apply(
    old,
    "approve",
    { "entry_id": old.entries[0].id },
    actor="operator",
    operator=true,
  )
  assert_true(
    snapshot(approved, fixture_config(), 500UL, None, false)
    is { "gallery": Array([{ "showcase": False, .. }]), .. },
  )
  assert_eq(creative_origin({ "origin": "private@example.test" }), None)
  assert_true(
    creative_recap(approved)
    is { "channels": Array([{ "source": "unknown", .. }]), .. },
  )
}

///|
test "pre-showcase store still loads without inventing permissions" {
  let old = submitted()
  let encoded = ToJson::to_json(old)
  guard encoded
    is {
      "entries": Array([Object(entry)]),
      "generations": Array([Object(job)]),
      ..
    } else {
    fail("fixture")
  }
  entry.remove("showcase")
  entry.remove("retain")
  job.remove("origin")
  let decoded : State = @json.from_json(encoded)
  assert_eq(decoded.entries[0].showcase, None)
  assert_false(decoded.entries[0].may_retain())
  assert_eq(decoded.generations[0].origin, None)
}
