///|
async fn lab_study(
  tape : String,
  filings : String,
  extra : String,
  folder : String,
) -> String {
  daily_dir(folder)
  let root = @fs.realpath(folder)
  let raw = @fs.read_file(tape).text()
  guard @json.parse(raw, reject_duplicate_keys=true)
    is {
      "contract": "moonfish.lab-tape.v1",
      "days": Array(days),
      "fields": Array(base),
      ..
    } &&
    days.length() == 190 &&
    days.last() is Some({ "day": String(last), .. }) else {
    fail("Expected a main-board archive")
  }
  let (reports, hashes) = read_filings(filings, last)
  let feeds = lab_feeds(
    reports,
    if extra == "-" {
      []
    } else {
      @json.from_json(read_daily(extra))
    },
  )
  let catalog = base.copy()
  for feed in feeds {
    guard feed is { "fields": Array(fields), .. } else {
      fail("Missing source columns")
    }
    catalog.append(fields)
  }
  let design : Json = {
    "protocol": "moontown.lab.v1",
    "tape": sha(raw),
    "catalog": catalog,
    "filings": hashes,
    "events": sha(Json::array(feeds).stringify()),
    "budget": 64,
    "actors": 3,
    "generations": 6,
    "blocks": 24,
    "metric": "direction3",
    "reward": "phase10",
    "loss": "delta-check",
  }
  persist(root + "/design.json", design.stringify())
  // Bind one route before concurrently starting the other researchers.
  let scouts = [lab_scout(root, 0, catalog, days)]
  @async.with_task_group(group => {
    let second = group.spawn(() => lab_scout(root, 1, catalog, days))
    let third = group.spawn(() => lab_scout(root, 2, catalog, days))
    scouts.push(second.wait())
    scouts.push(third.wait())
  })
  persist(root + "/requests.json", Json::array(scouts).stringify())
  let samples = lab_dispatch(
    root,
    "sample",
    "sample",
    catalog,
    feeds,
    days[:64].to_owned(),
    scouts,
  )
  persist(root + "/samples.json", samples.stringify())
  guard samples is { "reports": Array(pilots), .. } && pilots.length() == 3 else {
    fail("Missing samples")
  }
  let mut feedback = scouts
  let mut frozen : Array[Json] = []
  let formulas : Array[Array[Json]] = []
  let studies = []
  let reviews = []
  let comparisons = []
  for g in 0..<6 {
    let label = "g" + g.to_string()
    let current = Array::make(3, Json::null())
    @async.with_task_group(group => {
      let tasks = Array::makei(3, i => {
        group.spawn(() => {
          lab_propose(
            root,
            label + "-a" + i.to_string(),
            catalog,
            if g == 0 {
              pilots[i]
            } else {
              Json::null()
            },
            feedback[i],
            formulas.map(row => row[i]),
          )
        })
      })
      for i, t in tasks {
        current[i] = t.wait()
      }
    })
    persist(root + "/" + label + ".sealed", Json::array(current).stringify())
    if g == 0 {
      frozen = current
    }
    let plans = current.copy()
    plans.append(frozen)
    guard lab_dispatch(
        root,
        label,
        "run",
        catalog,
        feeds,
        days[g * 20:g * 20 + 89].to_owned(),
        plans,
      )
      is { "reports": Array(result), "comparisons": Array(pairs), .. } &&
      result.length() == 6 &&
      pairs.length() == 3 else {
      fail("Missing reviewed studies")
    }
    formulas.push(current)
    studies.push(result)
    comparisons.push(pairs)
    let next = []
    for i in 0..<3 {
      next.push(
        lab_stop(character_feedback(current[i], result[i], days[g * 20 + 83])),
      )
    }
    persist(root + "/" + label + ".feedback", Json::array(next).stringify())
    feedback = next
    reviews.push(next)
  }
  let gate = character_gate(frozen, studies)
  let regression = character_loss(
    root,
    sha(design.stringify()),
    formulas,
    reviews,
  )
  let report : Json = {
    "design": design,
    "requests": scouts,
    "proposals": formulas,
    "decisions": reviews,
    "studies": studies,
    "comparisons": comparisons,
    "gate": gate,
    "method": regression,
    "orders_enabled": false,
  }
  persist(root + "/report.json", report.stringify())
  let notes = character_debrief(root, formulas[5], studies[5], comparisons[5])
  persist(root + "/lessons.json", Json::array(notes).stringify())
  remember_characters(root, report, notes, formulas, studies, comparisons)
  lab_status(root)
}

///|
async fn lab_dispatch(
  root : String,
  label : String,
  mode : String,
  catalog : Array[Json],
  feeds : Array[Json],
  days : Array[Json],
  plans : Array[Json],
) -> Json {
  let path = root + "/" + label + ".job"
  let input : Json = {
    "contract": "moonfish.lab.v1",
    "mode": mode,
    "days": days,
    "feeds": feeds,
    "fields": catalog,
    "plans": plans,
  }
  persist(path, input.stringify())
  let result = supervised_result(path)
  if mode is ("run" | "latest") {
    let hash = sha(result.stringify())
    let check = root + "/" + label + ".check"
    persist(
      check,
      (
        {
          "contract": "moonfish.lab-replay.v1",
          "input": input,
          "expected": hash,
        } : Json).stringify(),
    )
    guard supervised_result(check)
      is { "contract": "moonfish.lab-verified.v1", "verified": String(s), .. } &&
      s == hash else {
      fail("Lab replication failed")
    }
  }
  result
}
