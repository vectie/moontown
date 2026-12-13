///|
async fn Probe::goal_merge(self : Probe) -> Unit {
  let base = self.baseline()
  let first = base[0]
  let base_file = self.json("base.json", j(base))
  let rows = cells(
    self.run("export-table", ["export", base_file, "csv"], table=true),
  )
  rows[1][column(rows, "title_json")] = encoded(
    j("=客户 review, \"launch\"\n🌙"),
  )
  rows[1][column(rows, "cadence_ticks")] = "120"
  rows[1][column(rows, "enabled")] = "false"
  let table = self.save("edited.csv", csv(rows))
  let edit = self.save(
    "edited.json",
    self.run("import-table", ["import", table], table=true),
  )
  let edited = array(parse(read(edit)))
  let latest = update(first, { "next_due_tick": 300, "last_run_tick": 240 })
  let added = update(first, {
    "id": "watch-new-current",
    "title": "New current goal",
  })
  let current = [added, base[2], latest, base[1]]
  let current_file = self.json("current.json", j(current))
  let expected_first = update(edited[0], {
    "next_due_tick": 300,
    "last_run_tick": 240,
  })
  let expected = [added, base[2], expected_first, base[1]]
  let bytes = self.run("merge-current", ["merge", base_file, edit, current_file])
  assert_eq(parse(bytes), j(expected))
  let merged = self.save("merged.json", bytes)
  let inspection = parse(
    self.run("inspect-current", ["inspect", base_file, edit, current_file]),
  )
  assert_eq(field(inspection, "status"), j("merged"))
  assert_eq(field(inspection, "conflict_count"), j(0))
  assert_eq(field(inspection, "merged_goals"), j(expected))
  let reexport = self.save(
    "merged.tsv",
    self.run("export-merged", ["export", merged, "tsv"], table=true),
  )
  assert_eq(
    parse(self.run("reimport-merged", ["import", reexport], table=true)),
    j(expected),
  )
  assert_eq(
    self.run("deterministic", ["merge", base_file, edit, current_file]),
    bytes,
  )
  fn concurrent(goal : Json) -> Json {
    if field(goal, "id") == field(first, "id") {
      update(goal, { "title": "Concurrent title" })
    } else {
      goal
    }
  }
  let conflict_file = self.json(
    "conflicted-current.json",
    j(current.map(concurrent)),
  )
  ignore(
    self.run(
      "conflict-no-candidate",
      ["merge", base_file, edit, conflict_file],
      ok=false,
    ),
  )
  let conflict = parse(
    self.run("inspect-conflict", ["inspect", base_file, edit, conflict_file]),
  )
  assert_eq(field(conflict, "status"), j("conflict"))
  assert_eq(field(conflict, "merged_goals"), Json::null())
  fn different(key : String, changed : Json, current : Json) -> Json {
    {
      "goal_id": field(first, "id"),
      "field": j(key),
      "kind": "different_edits",
      "base_value": field(first, key),
      "edited_value": changed,
      "current_value": current,
    }
  }
  assert_eq(seq(conflict, "conflicts"), [
    different("title", field(edited[0], "title"), "Concurrent title"),
  ])
  let resolved = self.json("resolved-edited.json", j(edited.map(concurrent)))
  assert_eq(
    parse(
      self.run("resolve-conflict", ["merge", base_file, resolved, conflict_file]),
    ),
    j(expected.map(concurrent)),
  )
  let rest = base[1:].to_owned()
  let removed = self.json("removed.json", j(rest))
  let deletion = parse(
    self.run("inspect-delete-modify", [
      "inspect", base_file, removed, current_file,
    ]),
  )
  assert_eq(field(seq(deletion, "conflicts")[0], "kind"), j("deleted_modified"))
  assert_eq(field(deletion, "merged_goals"), Json::null())
  ignore(
    self.run(
      "delete-modify-no-candidate",
      ["merge", base_file, removed, current_file],
      ok=false,
    ),
  )
  let deleted = self.json("current-deleted.json", j(rest))
  assert_eq(
    parse(
      self.run("retain-current-deletion", [
        "merge", base_file, base_file, deleted,
      ]),
    ),
    j(rest),
  )
  let extra = [
    update(first, { "id": "new-a" }),
    update(first, { "id": "new-b" }),
  ]
  let rev = base.copy()
  rev.rev_in_place()
  let additions = self.json("additions.json", j(rev + extra))
  assert_eq(
    parse(
      self.run("append-edited-additions", [
        "merge", base_file, additions, current_file,
      ]),
    ),
    j(current + extra),
  )
  let optional_edit = self.json(
    "optional-edited.json",
    j([update(first, { "last_run_tick": 0 }, omit="target_book_id")] + rest),
  )
  let optional_current = self.json(
    "optional-current.json",
    j([update(first, { "target_book_id": "" }, omit="last_run_tick")] + rest),
  )
  let report = parse(
    self.run("optional-conflict-values", [
      "inspect", base_file, optional_edit, optional_current,
    ]),
  )
  let expected_conflict : Json = {
    "schema": "moontown.goal-merge.v1",
    "status": "conflict",
    "conflict_count": 2,
    "merged_goals": null,
    "conflicts": [
      different("target_book_id", null, ""),
      different("last_run_tick", 0, null),
    ],
  }
  assert_eq(report, expected_conflict)
  ignore(
    self.run(
      "optional-conflict-no-candidate",
      ["merge", base_file, optional_edit, optional_current],
      ok=false,
    ),
  )
  ignore(self.run("help", ["--help"]))
  ignore(
    self.run(
      "unknown-operation",
      ["install", base_file, edit, current_file],
      ok=false,
    ),
  )
  ignore(self.run("missing-argument", ["merge", base_file, edit], ok=false))
  for
    (label, raw) in [
      ("invalid-json", b"["),
      ("invalid-utf8", b"\xff"),
      ("oversize", Bytes::make(1048577, b' ')),
      ("duplicate", pretty(j([first, first]))),
      ("unknown-field", pretty(j([update(first, { "unknown": true })]))),
      ("fractional", pretty(j([update(first, { "next_due_tick": 1.5 })]))),
    ] {
    ignore(
      self.run(
        label,
        ["merge", base_file, edit, self.save(label + ".json", raw)],
        ok=false,
      ),
    )
  }
  ignore(
    self.run(
      "missing-file",
      ["merge", base_file, edit, self.root + "/missing.json"],
      ok=false,
    ),
  )
  ignore(self.run("directory", ["merge", base_file, edit, self.root], ok=false))
  let samples = self.source + "/assets/samples/goal-merge/"
  for
    name in [
      "base.json", "edited.csv", "edited.json", "current.json", "merged.json", "conflicted-current.json",
      "resolved-edited.json",
    ] {
    assert_eq(read(samples + name), read(self.root + "/" + name), msg=name)
  }
  for
    (name, output) in [
      ("inspection.json", "inspect-current.stdout"),
      ("conflict.json", "inspect-conflict.stdout"),
    ] {
    assert_eq(read(samples + name), read(self.root + "/" + output), msg=name)
  }
  self.report({
    "sample_bytes_verified": 9,
    "passed": j(self.results.length()),
    "cases": j(self.results),
    "inputs_unchanged": true,
    "input_hashes": j(self.inputs),
    "merged_order": j(expected.map(g => field(g, "id"))),
    "advanced_due_tick": 300,
    "retained_last_run_tick": 240,
  })
}
