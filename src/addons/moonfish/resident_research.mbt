///|
/// The first live decision inherits the actual replies and retirement list.
/// Old performance never enters the prospective reward windows.
async fn resident_seed(root : String, from : String) -> Json {
  daily_dir(root)
  guard read_daily(from + "/report.json") is Object(data) &&
    Json::object(data)
    is {
      "design": { "protocol": "moontown.lab.v1", "catalog": Array(catalog), .. },
      "proposals": Array(plans),
      "decisions": Array(reviews),
      "orders_enabled": false,
      ..
    } &&
    plans.length() == 6 &&
    reviews.length() == 6 &&
    read_daily(from + "/memory.json")
    is {
      "reviewed_result": String(bound),
      "id": String(id),
      "source_sha256": String(source),
      ..
    } &&
    read_daily(from + "/lessons.json") is Array(notes) &&
    sha(
      (
        {
          "research": sha(Json::object(data).stringify()),
          "interpretations": notes,
          "scored": false,
        } : Json).stringify(),
    ) ==
    bound &&
    id == "character" + bound[:20].to_owned() &&
    sha(@fs.read_file(from + "/book/raw/imported/" + id + ".md").text()) ==
    source else {
    fail("Missing verified Phase 17 memory")
  }
  persist(root + "/route.json", @fs.read_file(from + "/route.json").text())
  let seed : Json = {
    "catalog": catalog,
    "history": plans,
    "reviews": reviews,
    "source": bound,
  }
  persist(root + "/seed.json", seed.stringify())
  { "seed": bound, "orders_enabled": false }
}

///|
async fn resident_write(path : String, text : String) -> Unit {
  if @fs.exists(path) && @fs.read_file(path).text() == text {
    return
  }
  let temp = path + ".tmp"
  @fs.write_file(temp, text, permission=0o600)
  @fs.rename(temp, path, replace=true)
}

///|
async fn resident_choose(
  root : String,
  catalog : Array[Json],
  history : Array[Array[Json]],
  reviews : Array[Array[Json]],
  batch : String,
) -> Array[Json] {
  let prior = reviews.last().unwrap()
  let public = root + "/../forum/public.json"
  let discussion = if @fs.exists(public) &&
    read_daily(public)
    is {
      "day": String(then),
      "changes": posted,
      "mayor": { "groups": groups, .. },
      ..
    } &&
    then < batch {
    ({ "optional_peer_tests": posted, "voluntary_groups": groups } : Json)
  } else {
    Json::null()
  }
  let chosen = Array::make(3, Json::null())
  @async.with_task_group(group => {
    let tasks = Array::makei(3, i => {
      group.spawn(() => {
        lab_propose(
          root,
          batch + "-a" + i.to_string(),
          catalog,
          discussion,
          prior[i],
          history.map(row => row[i]),
        )
      })
    })
    for i, task in tasks {
      chosen[i] = task.wait()
    }
  })
  persist(root + "/" + batch + ".sealed", Json::array(chosen).stringify())
  chosen
}

///|
/// Each new close scores the active ideas. New model calls require either
/// a verified seed or 20 new signal days and all six settlement opens.
async fn resident_research(
  root : String,
  sources : String,
  day : String,
  observe_only~ : Bool = false,
) -> Json {
  let state = root + "/state.json"
  let old = if @fs.exists(state) { read_daily(state) } else { Json::null() }
  if old is { "day": String(last), .. } {
    if last == day {
      return old
    }
    guard last < day else { fail("Regressed close") }
  }
  guard read_daily(root + "/seed.json")
    is {
      "catalog": Array(catalog),
      "history": seed,
      "reviews": notes,
      "source": String(key),
      ..
    } else {
    fail("Missing research seed")
  }
  let series : Array[Array[Json]] = @json.from_json(seed)
  let reviews : Array[Array[Json]] = @json.from_json(notes)
  let pool : Array[Array[Json]] = []
  let rounds : Array[String] = []
  if old is { "rounds": Array(ids), .. } {
    for name in ids {
      guard name is String(batch) else { fail("Missing research round") }
      series.push(@json.from_json(read_daily(root + "/" + batch + ".sealed")))
      let file = root + "/" + batch + ".settled"
      if @fs.exists(file) && rounds.length() + 1 < ids.length() {
        guard read_daily(file)
          is { "studies": result, "feedback": feedback, .. } else {
          fail("Incomplete previous evidence")
        }
        pool.push(@json.from_json(result))
        reviews.push(@json.from_json(feedback))
      }
      rounds.push(batch)
    }
  }
  let folder = root + "/" + day
  daily_dir(folder)
  let tape = @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
    "lab-recent",
    configured("MOONFISH_RESEARCH_INDEX"),
    configured("MOONFISH_QUANTDB"),
    day,
  ])
  guard tape
    is {
      "contract": "moonfish.lab-tape.v1",
      "days": Array(days),
      "fields": Array(base),
      ..
    } &&
    days.length() == 90 &&
    days[89] is { "day": String(last), .. } &&
    last == day &&
    days[63] is { "day": String(first), .. } else {
    fail("Wrong research close")
  }
  let (filings, hashes) = read_filings(sources, day)
  let feeds = lab_feeds(filings, [])
  guard feeds[0] is { "fields": Array(extras), .. } &&
    [..base, ..extras] == catalog else {
    fail("Changed research catalog")
  }
  let mut gate = Json::null()
  if rounds.last() is Some(start) &&
    first >= start &&
    !(observe_only && @fs.exists(root + "/" + start + ".settled")) {
    let index = pool.length()
    let plans = series.last().unwrap()
    let all = plans.copy()
    let anchor = series[6 + index / 6 * 6]
    all.append(anchor)
    guard lab_dispatch(
        folder,
        "review",
        "run",
        catalog,
        feeds,
        days[1:].to_owned(),
        all,
      )
      is { "reports": Array(reports), .. } &&
      reports.length() == 6 else {
      fail("No settled study")
    }
    let next = []
    for i in 0..<3 {
      next.push(lab_stop(character_feedback(plans[i], reports[i], days[84])))
    }
    pool.push(reports)
    reviews.push(next)
    if pool.length() % 6 == 0 {
      gate = character_gate(anchor, pool[index - 5:].to_owned())
    }
    persist(
      root + "/" + start + ".settled",
      (
        { "studies": reports, "feedback": next, "gate": gate, "through": day } :
        Json).stringify(),
    )
  }
  // A live commons owns all new decisions. Older sealed plans remain
  // measurable for the daily paper channel but cannot spawn another batch.
  if !observe_only && series.length() == reviews.length() {
    let current = resident_choose(root, catalog, series, reviews, day)
    series.push(current)
    rounds.push(day)
    let regression = character_loss(root, key, series, reviews)
    persist(folder + "/method.json", regression.stringify())
  }
  let current = series.last().unwrap()
  guard lab_dispatch(
      folder,
      "now",
      "latest",
      catalog,
      feeds,
      days[26:].to_owned(),
      current,
    )
    is { "reports": Array(signals), .. } &&
    signals.length() == 3 else {
    fail("Missing live review")
  }
  let snapshot : Json = {
    "day": day,
    "reports": signals,
    "filings": hashes,
    "plans": current,
    "orders_enabled": false,
  }
  persist(folder + "/signals.json", snapshot.stringify())
  let result : Json = {
    "day": day,
    "rounds": rounds,
    "gate": gate,
    "digest": sha(snapshot.stringify()),
    "orders_enabled": false,
  }
  resident_write(state, result.stringify())
  // Keep the compact snapshot and receipts. The two full-board temporary
  // jobs can be reconstructed and would otherwise grow by ~50 MB per close.
  for suffix in ["/now.job", "/now.check"] {
    @fs.remove(folder + suffix, allow_missing=true)
  }
  result
}
