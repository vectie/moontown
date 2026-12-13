///|
async fn Probe::goal_table(self : Probe) -> Unit {
  let fixture = self.extra
  let original = fixture + "/standing-goals.json"
  let edited = fixture + "/edited-goals.csv"
  let before = Map([])
  for path in [original, edited] {
    before[path] = sha(path)
  }
  let goals = array(parse(read(original)))
  let expected = array(parse(read(fixture + "/expected-edited.json")))
  for (kind, sep) in [("csv", ','), ("tsv", '\t')] {
    let bytes = self.run("export-" + kind, ["export", original, kind])
    let table = self.save("goals." + kind, bytes)
    let rows = cells(bytes, sep~)
    assert_eq(rows.length(), goals.length() + 1)
    assert_eq(rows[1][0], encoded(field(goals[0], "id")))
    assert_true(rows[1][1].has_prefix("\"="))
    assert_eq(rows[1][5:8].to_owned(), ["240", "180", "true"])
    assert_eq(rows[2][3], "null")
    assert_eq(rows[2][6:8].to_owned(), ["null", "false"])
    assert_eq(rows[3][3], "\"\"")
    assert_eq(rows[3][6], "0")
    assert_eq(parse(self.run("import-" + kind, ["import", table])), j(goals))
    assert_eq(read(table), bytes)
    if kind == "tsv" {
      let bom = self.save("bom.tsv", b"\xef\xbb\xbf" + bytes)
      assert_eq(parse(self.run("import-bom-tsv", ["import", bom])), j(goals))
    }
  }
  let candidate = self.run("edited-import", ["import", edited])
  assert_eq(parse(candidate), j(expected))
  for key in ["id", "next_due_tick", "last_run_tick"] {
    assert_eq(field(expected[0], key), field(goals[0], key))
  }
  assert_eq(field(expected[0], "next_due_tick"), j(240))
  assert_eq(field(expected[0], "last_run_tick"), j(180))
  assert_eq(field(expected[0], "cadence_ticks"), j(120))
  assert_eq(field(expected[0], "enabled"), j(false))
  assert_eq(expected[1:].to_owned(), goals[1:].to_owned())
  ignore(self.save("candidate-standing-goals.json", candidate))
  let rows = cells(read(self.root + "/goals.csv"))
  let prompt = "Changed question\nKeep source policy"
  rows[1][2] = encoded(j(prompt))
  rows[2][7] = "true"
  let second = self.save("second-edit.csv", csv(rows))
  let second_expected = array(parse(read(original)))
  set(second_expected[0], "prompt", j(prompt))
  set(second_expected[1], "enabled", true)
  assert_eq(
    parse(self.run("second-edit-import", ["import", second])),
    j(second_expected),
  )
  let bad = self.save("bad.csv", b"id_json\n\"unterminated")
  let invalid = self.save("invalid-utf8.csv", b"\xff")
  let large = self.save("oversize.csv", Bytes::make(1048577, b' '))
  let future = array(parse(read(original)))
  set(future[0], "future_field", "must not disappear")
  let fractional = array(parse(read(original)))
  set(fractional[0], "cadence_ticks", 1.5)
  for
    (label, args) in [
      ("missing-file", ["export", self.root + "/missing.json", "csv"]),
      ("bad-table", ["import", bad]),
      ("invalid-utf8", ["import", invalid]),
      ("oversize", ["import", large]),
      ("unknown-field", ["export", self.json("future.json", j(future)), "csv"]),
      (
        "fractional",
        ["export", self.json("fractional.json", j(fractional)), "csv"],
      ),
      ("directory", ["export", self.root, "csv"]),
      ("wrong-format", ["export", original, "json"]),
      ("wrong-command", ["apply", original]),
    ] {
    ignore(self.run(label, args, ok=false))
  }
  assert_true(
    decode(self.run("help", ["--help"])).contains("Usage: goal_table"),
  )
  if self.source != "" {
    let samples = self.source + "/assets/samples/goal-table"
    let witnesses = hashes(samples)
    for ext in ["csv", "tsv"] {
      let bytes = self.run("sample-export-" + ext, [
        "export",
        samples + "/standing-goals.json",
        ext,
      ])
      let table = samples + "/goals." + ext
      assert_eq(bytes, read(table))
      assert_eq(
        parse(self.run("sample-import-" + ext, ["import", table])),
        j(goals),
      )
    }
    let checked = self.run("sample-edited-import", [
      "import",
      samples + "/edited-goals.csv",
    ])
    assert_eq(checked, read(samples + "/candidate-standing-goals.json"))
    assert_eq(parse(checked), j(expected))
    assert_eq(witnesses, hashes(samples))
    for path, hash in witnesses {
      before[path] = hash
    }
  }
  for path, hash in before {
    assert_eq(sha(path), hash)
  }
  self.report({ "cases": j(self.results), "unchanged_inputs": j(before) })
}
