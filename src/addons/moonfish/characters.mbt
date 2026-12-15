///|
async fn character_study(tape : String, folder : String) -> String {
  daily_dir(folder)
  let root = @fs.realpath(folder)
  let raw = @fs.read_file(tape).text()
  guard @json.parse(raw, reject_duplicate_keys=true)
    is { "contract": "moonfish.characters.tape.v1", "days": Array(days), .. } &&
    days.length() == 150 else {
    fail("Wrong character tape")
  }
  let design : Json = {
    "contract": "moontown.characters.v2",
    "tape": sha(raw),
    "lookback": 24,
    "actors": 3,
    "rounds": 24,
    "signals": 5,
    "generations": 6,
    "primary": "three_session_direction",
    "cost": "phase14",
    "reward": "phase10",
    "loss": "moonproj.delta-check.v1",
  }
  persist(root + "/design.json", design.stringify())
  let mut prior = Array::make(3, Json::null())
  let mut feedback = Array::make(3, Json::null())
  let mut frozen : Array[Json] = []
  let formulas = []
  let studies = []
  let reviews = []
  for g in 0..<6 {
    let label = "g" + g.to_string()
    let current = Array::make(3, Json::null())
    if g == 0 {
      for i in 0..<3 {
        current[i] = character_proposal(root, days, g, i, feedback[i], prior[i])
      }
    } else {
      @async.with_task_group(group => {
        let tasks = Array::makei(3, i => {
          group.spawn(() => {
            character_proposal(root, days, g, i, feedback[i], prior[i])
          })
        })
        for i, task in tasks {
          current[i] = task.wait()
        }
      })
    }
    persist(root + "/" + label + ".sealed", Json::array(current).stringify())
    if g == 0 {
      frozen = current
    }
    let all = current.copy()
    all.append(frozen)
    let result = run_character_job(
      root,
      label,
      days[g * 20:g * 20 + 49].to_owned(),
      all,
    )
    formulas.push(current)
    studies.push(result)
    let next = []
    for i in 0..<3 {
      next.push(character_feedback(current[i], result[i], days[g * 20 + 43]))
    }
    persist(root + "/" + label + ".feedback", Json::array(next).stringify())
    prior = current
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
  let comparisons = []
  for g in 0..<6 {
    comparisons.push(character_duration(root, g, studies[g]))
  }
  let snapshots = run_character_job(
    root,
    "latest",
    days[126:].to_owned(),
    prior,
  )
  guard days[149] is { "day": String(date), .. } else {
    fail("Missing observation date")
  }
  persist(
    root + "/snapshot.json",
    (
      {
        "as_of": date,
        "columns": ["side", "period", "age", "turn"],
        "signals": snapshots,
        "orders_enabled": false,
      } : Json).stringify(),
  )
  let report : Json = {
    "design": design,
    "proposals": formulas,
    "studies": studies,
    "comparisons": comparisons,
    "gate": gate,
    "method": regression,
    "orders_enabled": false,
  }
  persist(root + "/report.json", report.stringify())
  persist(root + "/stocks.csv", character_csv(date, snapshots))
  let notes = character_debrief(root, prior, studies[5], comparisons[5])
  persist(root + "/lessons.json", Json::array(notes).stringify())
  remember_characters(root, report, notes, formulas, studies, comparisons)
  (
    {
      "status": "complete",
      "hash": sha(report.stringify()),
      "directory": root,
      "orders_enabled": false,
    } : Json).stringify()
}
