///|
test "invited reviewers finish first without stalling cycles or scheduling withdrawn peers" {
  let drafts : Array[Json] = [
    { "invite": { "1": "check units", "0": "self" } },
    { "invite": { "2": "check limits" } },
    { "invite": { "1": "check definition" } },
    {},
  ]
  let pending = [true, true, true, true]
  assert_eq(review_batch(drafts, pending), [3])
  pending[3] = false
  let pivot = review_batch(drafts, pending)
  assert_eq(pivot.length(), 1)
  assert_eq(review_batch(drafts, [true, false, true, false]), [0, 2])
  let replies : Array[Json] = [
    {},
    {
      "answer": {
        "handoff": {
          "0": {
            "choice": "accept",
            "note": "recheck cutoff",
            "answers": "secret",
          },
          "2": { "choice": "accept", "note": "answer is 12" },
        },
      },
    },
    {
      "answer": {
        "exit": true,
        "handoff": { "0": { "choice": "regroup", "note": "secret" } },
      },
    },
  ]
  assert_eq(replies_to(replies, 0, -1), [
    { "from": 1, "choice": "accept", "note": "recheck cutoff" },
  ])
  assert_true(replies_to(replies, 0, 1).is_empty())
  assert_true(replies_to(replies, 2, -1).is_empty())
}

///|
async test "an invitation gets a response before the inviter votes, replay and ablation preserve the budget" {
  let base = @fs.realpath(@fs.tmpdir(prefix="peer-relay"))
  defer @async.protect_from_cancel(() => @fs.rmdir(base, recursive=true))
  let drafts = Array::make(9, Json::null())
  drafts[1] = { "invite": { "0": "look for duplicates" } }
  drafts[2] = { "invite": { "1": "check sample" } }
  for i in 0..<9 {
    let folder = base + "/slot-" + (9 + i).to_string()
    dir(folder)
    let peer = (i + 1).to_string()
    let handoff = Map([
      (peer, ({ "choice": "accept", "note": "same batch" } : Json)),
    ])
    seal(folder + "/completion.json", { "answer": { "handoff": handoff } })
  }
  let first = relay_review(base, "sample", now(), drafts, -1)
  assert_eq(relay_review(base, "sample", now(), drafts, -1), first)
  guard read(base + "/delivery.json") is Array(rows) else {
    fail("missing log")
  }
  assert_eq(rows.length(), 9)
  assert_true(
    rows[7] is { "participant": 1, "received": [{ "from": 0, .. }], .. },
  )
  assert_true(
    rows[8] is { "participant": 2, "received": [{ "from": 1, .. }], .. },
  )
  assert_false(@fs.exists(base + "/slot-18"))
  @fs.remove(base + "/delivery.json")
  let omitted = relay_review(base, "sample", now(), drafts, 1)
  assert_true(omitted[1] is { "withdrawn": true, .. })
  guard read(base + "/delivery.json") is Array(remaining) else {
    fail("ablation")
  }
  assert_eq(remaining.length(), 8)
  assert_true(remaining.all(x => x is { "received": [], .. }))
}
