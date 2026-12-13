///|
async fn Probe::goal_stagger(self : Probe) -> Unit {
  let samples = self.source + "/assets/samples/goal-stagger/"
  let raw = read(samples + "before.json")
  let before = self.save("before.json", raw)
  let ids = self.save("selection.json", read(samples + "selection.json"))
  let goals = array(parse(raw))
  let bytes = self.run("stagger", ["stagger", before, ids, "250", "20"])
  let candidate = self.save("candidate.json", bytes)
  let expected = goals.copy()
  expected[0] = update(goals[0], { "next_due_tick": 270 })
  expected[1] = update(goals[1], { "next_due_tick": 250 })
  assert_eq(parse(bytes), j(expected))
  let comparison_bytes = self.run("compare", [
    "compare", before, candidate, "240", "360", "json",
  ])
  let comparison = parse(comparison_bytes)
  assert_eq(field(comparison, "before_shared_ticks"), j(2))
  assert_eq(field(comparison, "after_shared_ticks"), j(0))
  for key in ["before_occurrences", "after_occurrences"] {
    assert_eq(field(comparison, key), j(6))
  }
  assert_eq(field(comparison, "before_digest"), j("sha256:" + digest(raw)))
  assert_eq(field(comparison, "after_digest"), j("sha256:" + digest(bytes)))
  let preview = parse(
    self.run("preview", ["preview", candidate, "240", "360", "json"]),
  )
  assert_eq(field(preview, "shared_tick_count"), j(0))
  assert_eq(
    self.run("idempotent", ["stagger", candidate, ids, "250", "20"]),
    bytes,
  )
  assert_true(decode(self.run("help", ["--help"])).contains("stagger"))
  assert_eq(read(samples + "candidate.json"), bytes)
  assert_eq(read(samples + "comparison.json"), comparison_bytes)
  self.results.push({ "name": "shipped_samples_exact", "files": 4 })
  let selections : Array[(String, Json)] = [
    ("empty", []),
    ("duplicate", ["market-watch", "market-watch"]),
    ("missing", ["market-watch", "absent"]),
    ("paused", ["market-watch", "paused-watch"]),
    ("blank", [" "]),
    ("nonstring", ["market-watch", 12]),
    ("null", null),
    ("object", {}),
    ("case", ["Market-watch"]),
    ("trim", [" market-watch"]),
  ]
  for (name, value) in selections {
    let file = self.json(name + "-ids.json", value)
    ignore(self.run(name, ["stagger", before, file, "0", "1"], ok=false))
  }
  for
    (name, data) in [
      ("invalid-utf8", b"\xff"),
      ("malformed", b"["),
      ("oversize", Bytes::make(1048577, b' ')),
      ("too-many", pretty(j(Array::make(2001, "market-watch")))),
    ] {
    let file = self.save(name + "-ids.json", data)
    ignore(self.run(name, ["stagger", before, file, "0", "1"], ok=false))
  }
  for
    (name, start, spacing) in [
      ("negative-start", "-1", "1"),
      ("zero-spacing", "0", "0"),
      ("negative-spacing", "0", "-1"),
      ("fraction", "0.5", "1"),
      ("plus", "+1", "1"),
      ("huge-start", "2147483648", "1"),
      ("huge-spacing", "0", "2147483648"),
      ("overflow", "2147483647", "1"),
    ] {
    ignore(self.run(name, ["stagger", before, ids, start, spacing], ok=false))
  }
  let edge = array(
    parse(
      self.run("maximum-final-tick", ["stagger", before, ids, "2147483640", "7"]),
    ),
  )
  assert_eq(field(edge[1], "next_due_tick"), j(2147483640))
  assert_eq(field(edge[0], "next_due_tick"), j(2147483647))
  let one = self.json("single-id.json", ["market-watch"])
  let single = array(
    parse(
      self.run("single-at-maximum", [
        "stagger", before, one, "2147483647", "2147483647",
      ]),
    ),
  )
  assert_eq(field(single[1], "next_due_tick"), j(2147483647))
  let end = goals.length() - 1
  let unknown = goals.copy()
  unknown[end] = update(goals[end], { "unrecognized": true })
  let fractional = goals.copy()
  fractional[end] = update(goals[end], { "cadence_ticks": 1.5 })
  for
    (label, path) in [
      ("unselected-unknown-field", self.json("unknown-field.json", j(unknown))),
      (
        "unselected-fraction",
        self.json("fractional-snapshot.json", j(fractional)),
      ),
      (
        "duplicate-snapshot-id",
        self.json("duplicate-snapshot.json", j(goals + [goals[0]])),
      ),
    ] {
    ignore(self.run(label, ["stagger", path, ids, "0", "1"], ok=false))
  }
  for
    (name, file) in [
      ("missing-file", self.root + "/absent.json"),
      ("directory", self.root),
      ("fifo", self.fifo("ids.fifo")),
    ] {
    ignore(self.run(name, ["stagger", before, file, "0", "1"], ok=false))
  }
  let link = self.link("ids-link.json", "selection.json")
  assert_eq(
    self.run("explicit-symlink", ["stagger", before, link, "250", "20"]),
    bytes,
  )
  ignore(self.run("usage", ["stagger", before, ids, "0"], ok=false))
  let exact = Array::makei(3, i => {
    update(goals[i], {
      "id": j(["A", " A ", "客户 🌙"][i]),
      "cadence_ticks": -2147483648,
      "last_run_tick": j([0, -2147483648, 2147483647][i]),
      "target_book_id": j(["", "null", "图书"][i]),
      "prompt": "=formula\tquoted \"text\"\nline",
    })
  })
  let exact_path = self.json("exact-goals.json", j(exact))
  let exact_ids = self.json("exact-ids.json", ["客户 🌙", " A "])
  exact[2] = update(exact[2], { "next_due_tick": 0 })
  exact[1] = update(exact[1], { "next_due_tick": 5 })
  assert_eq(
    parse(
      self.run("exact-fields", ["stagger", exact_path, exact_ids, "0", "5"]),
    ),
    j(exact),
  )
  self.report({
    "schema": "moontown.goal-stagger-smoke.v1",
    "status": "passed",
    "checks": j(self.results),
    "check_count": j(self.results.length()),
    "input_sha256": j(self.inputs),
    "inputs_unchanged": true,
    "executable_sha256": j(sha(self.binary)),
    "scope": "Offline candidate staggering, preview and comparison only; no live state or dispatch",
  })
}
