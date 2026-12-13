///|
async fn Probe::goal_effort(self : Probe) -> Unit {
  let samples = self.source + "/assets/samples/goal-effort"
  let goals = samples + "/standing-goals.json"
  let diary = samples + "/effort.csv"
  let before = hashes(samples)
  let output = self.run("report-json", [goals, diary, "json"])
  let report = parse(output)
  assert_eq(field(report, "contract"), j("moontown.goal-effort-report.v1"))
  assert_eq(field(report, "goal_source"), fingerprint(goals))
  assert_eq(field(report, "diary_source"), fingerprint(diary))
  let data = Map([])
  for g in seq(report, "goals") {
    data[text(field(g, "goal_id"))] = g
  }
  let a = data["watch-customer"]
  assert_eq(field(a, "source_goal"), j(1))
  assert_eq(field(a, "target_book_id"), j("research-customer"))
  let periods = seq(a, "periods")
  assert_eq(periods.map(p => field(p, "source_data_row")), [j(1), j(3)])
  assert_eq(
    field(a, "totals"),
    (
      {
        "period_count": 2,
        "complete_town_periods": 2,
        "paired_periods": 2,
        "manual_minutes": 70,
        "review_minutes": 20,
        "supervision_minutes": 10,
        "followup_minutes": 10,
        "town_minutes": 40,
        "manual_minus_town_minutes": 30,
      } : Json),
  )
  assert_eq(field(periods[0], "manual_period_start"), j("2026-09-01"))
  assert_eq(
    field(periods[1], "note"),
    j("Second comparison\nIncludes handoff time"),
  )
  let market = field(data["watch-market"], "totals")
  assert_eq(field(market, "town_minutes"), j(15))
  assert_eq(field(market, "manual_minus_town_minutes"), Json::null())
  assert_eq(
    field(field(data["watch-heavy"], "totals"), "manual_minus_town_minutes"),
    j(-12),
  )
  let paused = data["watch-paused"]
  assert_eq(field(paused, "enabled"), j(false))
  assert_eq(field(field(paused, "totals"), "period_count"), j(0))
  assert_eq(field(field(paused, "totals"), "town_minutes"), Json::null())
  assert_eq(self.run("deterministic-json", [goals, diary, "json"]), output)
  let table = self.run("report-csv", [goals, diary, "csv"])
  assert_true(decode(table).has_suffix("\r\n"))
  let rows = cells(table)
  assert_eq(rows.length(), 5)
  fn cell(i : Int32, name : String) -> String {
    rows[i][column(rows, name)]
  }
  assert_eq(cell(1, "manual_minus_town_minutes"), "30")
  assert_eq(cell(2, "manual_minutes"), "")
  assert_eq(cell(2, "town_minutes"), "15")
  assert_eq(cell(3, "manual_minus_town_minutes"), "'-12")
  assert_eq(cell(4, "title"), "'=Paused and unmeasured")
  assert_eq(cell(4, "town_minutes"), "")
  assert_eq(
    field(
      array(@json.parse(cell(1, "period_pairs_json")))[0],
      "manual_period_start",
    ),
    j("2026-09-01"),
  )
  let tsv = parse(self.run("bom-tsv", [goals, samples + "/effort.tsv", "json"]))
  assert_eq(field(tsv, "goals"), field(report, "goals"))
  assert_true(
    field(field(tsv, "diary_source"), "digest") !=
    field(field(report, "diary_source"), "digest"),
  )
  let records = cells(read(diary))
  fn modified(
    name : String,
    row : Int32,
    changes : Map[String, String],
  ) -> String raise {
    let copy = records.map(r => r.copy())
    for k, v in changes {
      copy[row][column(copy, k)] = v
    }
    self.save(name + ".csv", csv(copy))
  }
  let header = self.save("header-only.csv", csv([records[0]]))
  let empty = parse(self.run("header-only", [goals, header, "json"]))
  for g in seq(empty, "goals") {
    assert_eq(field(field(g, "totals"), "period_count"), j(0))
    assert_eq(field(field(g, "totals"), "town_minutes"), Json::null())
  }
  let rejected : Array[(String, Int32, Map[String, String])] = [
    ("unknown-goal", 1, { "goal_id": "no-such-goal" }),
    ("blank-outcome", 1, { "outcome": " " }),
    (
      "town-overlap",
      3,
      { "period_start": "2026-10-01", "period_end": "2026-10-08" },
    ),
    (
      "baseline-reused",
      3,
      { "manual_period_start": "2026-09-01", "manual_period_end": "2026-09-08" },
    ),
    ("unequal-windows", 1, { "manual_period_end": "2026-09-09" }),
    ("invalid-date", 1, { "period_start": "2026-02-29" }),
    (
      "missing-baseline-dates",
      1,
      { "manual_period_start": "", "manual_period_end": "" },
    ),
    ("decimal-minutes", 1, { "review_minutes": "1.5" }),
    ("negative-minutes", 1, { "review_minutes": "-1" }),
    ("oversized-minutes", 1, { "review_minutes": "100001" }),
  ]
  for (name, row, changes) in rejected {
    let file = modified(name, row, changes)
    let hash = sha(file)
    ignore(self.run(name, [goals, file, "json"], ok=false))
    assert_eq(sha(file), hash)
  }
  let missing = modified("missing-component", 1, { "review_minutes": "" })
  let incomplete = parse(
    self.run("missing-component", [goals, missing, "json"]),
  )
  let totals = field(seq(incomplete, "goals")[0], "totals")
  assert_eq(field(totals, "town_minutes"), Json::null())
  assert_eq(field(totals, "manual_minutes"), j(70))
  assert_eq(field(totals, "paired_periods"), j(1))
  let zero = modified("explicit-zero", 1, {
    "manual_minutes": "0",
    "review_minutes": "0",
    "supervision_minutes": "0",
    "followup_minutes": "0",
  })
  let measured = parse(self.run("explicit-zero", [goals, zero, "json"]))
  assert_eq(
    field(
      seq(seq(measured, "goals")[0], "periods")[0],
      "manual_minus_town_minutes",
    ),
    j(0),
  )
  for
    (name, raw) in [
      ("bad-utf8", b"\xff"),
      ("wrong-header", b"goal_id\nwatch-customer\n"),
      ("ragged", @utf8.encode(records[0].join(",") + "\nx,y\n")),
      ("oversize", Bytes::make(1048577, b' ')),
    ] {
    ignore(
      self.run(name, [goals, self.save(name + ".csv", raw), "json"], ok=false),
    )
  }
  let original = array(parse(read(goals)))
  let wrong : Json = { "goals": [] }
  for
    (name, value) in [
      ("duplicate-goal", j(original + original)),
      ("invalid-goals", wrong),
    ] {
    ignore(
      self.run(
        name,
        [self.json(name + ".json", value), diary, "json"],
        ok=false,
      ),
    )
  }
  ignore(
    self.run(
      "missing-file",
      [self.root + "/does-not-exist.json", diary, "json"],
      ok=false,
    ),
  )
  ignore(self.run("directory-input", [samples, diary, "json"], ok=false))
  ignore(self.run("unknown-format", [goals, diary, "html"], ok=false))
  ignore(self.run("help", ["--help"]))
  assert_eq(hashes(samples), before)
  @fs.write_bytes_to_file(self.root + "/input-hashes.json", pretty(j(before)))
  self.report(j(self.results), name="results.json")
}
