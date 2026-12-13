///|
async fn Probe::goal_outlook(self : Probe) -> Unit {
  let base = self.baseline()
  let first = base[0]
  let market = update(first, {
    "id": "watch-market",
    "title": "=Market, \"中文\"\nsecond line",
    "cadence_ticks": 90,
    "next_due_tick": 240,
    "source_policy": "",
    "prompt": "Check independent market sources",
  })
  base.push(market)
  let before = self.json("before.json", j(base))
  fn preview(path : String, format : String) -> Array[String] {
    ["preview", path, "240", "600", format]
  }
  fn compare(a : String, b : String, format : String) -> Array[String] {
    ["compare", a, b, "240", "600", format]
  }
  let initial = parse(self.run("preview-json", preview(before, "json")))
  assert_eq(field(initial, "occurrence_count"), j(10))
  assert_eq(field(initial, "shared_tick_count"), j(2))
  assert_eq(field(initial, "peak_goals_at_tick"), j(2))
  assert_eq(field(seq(initial, "goals")[1], "state"), j("paused"))
  assert_eq(
    field(initial, "source_digest"),
    j("sha256:" + self.inputs["before.json"]),
  )
  assert_eq(field(initial, "source_size_bytes"), j(read(before).length()))
  let slots = seq(initial, "slots")
  assert_eq(slots[0], ({ "tick": 240, "goal_positions": [1, 4] } : Json))
  let mut last = 0.0
  for slot in slots {
    guard field(slot, "tick") is Number(tick, ..) && tick >= last else {
      fail("Unsorted slots")
    }
    last = tick
  }
  let rows = cells(self.run("preview-csv", preview(before, "csv")))
  assert_eq(rows.length(), 5)
  let title = rows[4][column(rows, "title_json")]
  assert_eq(@json.parse(title), field(market, "title"))
  assert_true(title.has_prefix("\"="))
  assert_eq(rows[2][column(rows, "occurrence_count")], "0")
  assert_eq(rows[2][column(rows, "occurrence_ticks_json")], "[]")
  let ticks = j([240, 300, 360, 420, 480, 540])
  let adjusted = j([270, 390, 510])
  assert_eq(@json.parse(rows[1][column(rows, "occurrence_ticks_json")]), ticks)
  let edited = cells(
    self.run("table-export", ["export", before, "csv"], table=true),
  )
  edited[1][column(edited, "cadence_ticks")] = "120"
  edited[1][column(edited, "next_due_tick")] = "270"
  let edit = self.save("edited-goals.csv", csv(edited))
  let after = self.save(
    "candidate.json",
    self.run("table-import", ["import", edit], table=true),
  )
  let candidate = array(parse(read(after)))
  assert_eq(
    candidate[0],
    update(first, { "cadence_ticks": 120, "next_due_tick": 270 }),
  )
  assert_eq(candidate[1:].to_owned(), base[1:].to_owned())
  let comparison = parse(
    self.run("compare-json", compare(before, after, "json")),
  )
  for
    (k, v) in [
      ("before_occurrences", 10),
      ("after_occurrences", 7),
      ("occurrence_delta", -3),
      ("before_shared_ticks", 2),
      ("after_shared_ticks", 1),
    ] {
    assert_eq(field(comparison, k), j(v))
  }
  assert_eq(
    field(comparison, "after_digest"),
    j("sha256:" + self.inputs["candidate.json"]),
  )
  let changes = seq(comparison, "changes")
  assert_eq(field(changes[0], "state"), j("changed"))
  assert_eq(field(field(changes[0], "after"), "occurrence_ticks"), adjusted)
  fn unchanged(c : Json) -> Bool {
    field(c, "state") == j("unchanged")
  }
  assert_true(changes[1:].to_owned().all(unchanged))
  let diff = cells(self.run("compare-csv", compare(before, after, "csv")))
  assert_eq(diff[1][column(diff, "occurrence_delta")], "-3")
  assert_eq(@json.parse(diff[1][column(diff, "before_ticks_json")]), ticks)
  assert_eq(@json.parse(diff[1][column(diff, "after_ticks_json")]), adjusted)
  let second = parse(self.run("candidate-preview", preview(after, "json")))
  assert_eq(
    field(second, "occurrence_count"),
    field(comparison, "after_occurrences"),
  )
  assert_eq(
    field(second, "shared_tick_count"),
    field(comparison, "after_shared_ticks"),
  )
  let identical = parse(
    self.run("compare-identical", compare(before, before, "json")),
  )
  assert_eq(field(identical, "occurrence_delta"), j(0))
  assert_true(seq(identical, "changes").all(unchanged))
  let empty = self.save("empty.json", b"[]")
  assert_true(
    seq(
      parse(
        self.run("empty-preview", ["preview", empty, "0", "1000000", "json"]),
      ),
      "slots",
    ).is_empty(),
  )
  for
    (label, a, b, state, missing) in [
      ("all-removed", before, empty, "removed", "after"),
      ("all-added", empty, before, "added", "before"),
    ] {
    let result = parse(self.run(label, compare(a, b, "json")))
    for c in seq(result, "changes") {
      assert_eq(field(c, "state"), j(state))
      assert_true(c is Object(m) && !m.contains(missing))
    }
  }
  let rev = base.copy()
  rev.rev_in_place()
  let reordered = self.json("reordered.json", j(rev))
  let reorder = parse(self.run("reordered", compare(before, reordered, "json")))
  assert_true(seq(reorder, "changes").all(unchanged))
  assert_true(field(reorder, "before_digest") != field(reorder, "after_digest"))
  ignore(self.run("help", ["--help"]))
  ignore(
    self.run("bad-mode", ["dispatch", before, "240", "600", "json"], ok=false),
  )
  ignore(
    self.run("missing-argument", ["preview", before, "240", "600"], ok=false),
  )
  ignore(self.run("bad-format", preview(before, "html"), ok=false))
  for
    (label, start, stop) in [
      ("negative", "-1", "20"),
      ("fraction", "1.5", "20"),
      ("exponent", "1e2", "300"),
      ("space", " 1", "20"),
      ("overflow", "2147483648", "2147483649"),
      ("backwards", "20", "10"),
      ("empty-window", "10", "10"),
      ("wide-window", "0", "1000001"),
    ] {
    ignore(
      self.run(
        "window-" + label,
        ["preview", before, start, stop, "json"],
        ok=false,
      ),
    )
  }
  let many = Array::makei(2001, i => {
    update(first, { "id": j(i.to_string()), "enabled": false })
  })
  for
    (label, data) in [
      ("malformed", b"["),
      ("invalid-utf8", b"\xff"),
      ("too-large", Bytes::make(1048577, b' ')),
      ("unknown-field", pretty(j([update(first, { "future": "unknown" })]))),
      ("fractional-tick", pretty(j([update(first, { "next_due_tick": 1.5 })]))),
      ("duplicate-id", pretty(j([first, first]))),
      ("blank-id", pretty(j([update(first, { "id": "  " })]))),
      ("too-many-goals", pretty(j(many))),
    ] {
    let invalid = self.save(label + ".json", data)
    ignore(self.run(label, preview(invalid, "json"), ok=false))
    ignore(
      self.run(label + "-compare", compare(before, invalid, "json"), ok=false),
    )
  }
  for
    (label, path) in [
      ("missing-file", self.root + "/absent.json"),
      ("directory", self.root),
      ("fifo", self.fifo("fifo")),
    ] {
    ignore(self.run(label, ["preview", path, "0", "10", "json"], ok=false))
  }
  let link = self.link("explicit-symlink.json", "before.json")
  assert_eq(parse(self.run("explicit-symlink", preview(link, "json"))), initial)
  let normalized = self.json(
    "normalized.json",
    j([update(first, { "cadence_ticks": 0, "next_due_tick": -2147483648 })]),
  )
  let edge = parse(
    self.run("int-edge", [
      "preview", normalized, "2147483644", "2147483647", "json",
    ]),
  )
  assert_eq(
    field(seq(edge, "goals")[0], "occurrence_ticks"),
    j([2147483644, 2147483645, 2147483646]),
  )
  assert_eq(field(seq(edge, "goals")[0], "effective_cadence_ticks"), j(1))
  ignore(
    self.run(
      "too-many-occurrences",
      ["preview", normalized, "0", "10001", "json"],
      ok=false,
    ),
  )
  let maximum = parse(
    self.run("exact-occurrence-limit", [
      "preview", normalized, "0", "10000", "json",
    ]),
  )
  assert_eq(field(maximum, "occurrence_count"), j(10000))
  self.report({
    "cases": j(self.results),
    "passed": j(self.results.length()),
    "input_hashes": j(self.inputs),
    "inputs_unchanged": true,
    "example": {
      "before_occurrences": 10,
      "after_occurrences": 7,
      "before_shared_ticks": 2,
      "after_shared_ticks": 1,
    },
  })
}
