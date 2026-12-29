///|
test "seed samples never include late revisions" {
  let book : Json = {
    "summary": { "last": "2026-11-16" },
    "events": [
      { "source": "body", "available": "2026-11-17 00:00:00", "title": "late" },
    ],
  }
  let rejected = try {
    ignore(impact_seeds(book, "2026-11-16"))
    false
  } catch {
    _ => true
  }
  assert_true(rejected)
}

///|
test "a revision has a single typed prerequisite and cannot target an issuer by numeric code" {
  let draft : Json = {
    "idea": "假设",
    "refute": "证伪",
    "filing": ["注册"],
    "body": ["获批"],
    "product": ["药物"],
    "wire": ["政策"],
    "avoid": [],
    "edges": [["医保", "药物"]],
    "weights": [1, 2, 3, 1, 1, 1, -1, 0],
    "choose": "firm",
  }
  assert_true(impact_valid(draft))
  let rules = impact_revision_rules(draft)
  assert_true(impact_constraints(rules))
  assert_true(rules is { "must": ["firm"], "r": -1, .. })
  guard draft is Object(o) else { fail("bad proposal") }
  o["body"] = ["600010"]
  assert_false(impact_valid(draft))
  o["choose"] = "open_limit"
  assert_false(impact_constraints(impact_revision_rules(draft)))
}
