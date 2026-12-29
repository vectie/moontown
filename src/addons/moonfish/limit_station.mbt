///|
async fn limit_focus(h : Habitat) -> Bool {
  let file = h.root + "/limit-up/active.json"
  local_only(h.roles) &&
  @fs.exists(file) &&
  read_daily(file)
  is { "objective": "next_close_at_limit" | "next_open_at_limit", .. }
}

///|
async fn opening_focus(root : String) -> Bool {
  let file = root + "/limit-up/active.json"
  @fs.exists(file) &&
  read_daily(file) is { "objective": "next_open_at_limit", .. }
}

///|
async fn limit_dates(root : String) -> Array[String] {
  let dates = []
  let dir = @fs.opendir(root + "/limit-up")
  defer dir.close()
  while dir.next() is Some(item) {
    if item.is_dir &&
      item.name.length() == 10 &&
      item.name[4:5] == "-" &&
      item.name[7:8] == "-" {
      dates.push(item.name)
    }
  }
  dates.sort()
  dates
}

///|
async fn limit_references(root : String, day : String) -> Json {
  let store = root + "/limit-up/references"
  daily_dir(store)
  let path = store + "/" + day + ".json"
  if !@fs.exists(path) {
    guard raw_close_source() is Some((_, _, db)) else {
      fail("Missing official close")
    }
    let response = @integration.run_json(
      configured("MOONPROJ_WORKER_MOONFISH"),
      ["limit-reference", root + "/studies/market/" + day + ".json", db],
    )
    guard response is { "through": String(at), "labels": Object(days), .. } &&
      at == day &&
      days.get(day) is Some(Object(last)) &&
      last.length() >= 2800 else {
      fail("Not enough verified reference prices")
    }
    persist(path, response.stringify())
    return response
  }
  read_daily(path)
}

///|
async fn seal_limit_forecast(root : String, w : LimitWindow) -> Json {
  let path = w.folder + "/forecast.json"
  if @fs.exists(path) {
    let bytes = @fs.read_file(path).text()
    persist(path + ".sha", sha(bytes))
    return @json.parse(bytes)
  }
  guard limit_open(w.day, w.target, daily_clock()) else {
    fail("Missed forecast window")
  }
  let plans : Array[Json] = []
  for who in research_residents {
    let folder = w.folder + "/" + who
    if !@fs.exists(folder + "/final-plan.json") {
      return { "status": "waiting", "target": w.target }
    }
    plans.push({ "by": who, "plan": read_daily(folder + "/final-plan.json") })
  }
  let packet = @fs.read_file(close_directory(root, w.day) + "/market.json").text()
  guard sha(packet) == w.proof &&
    @json.parse(packet) is { "tape": tape, "peers": peers, .. } &&
    tape is { "day": String(date), .. } &&
    date == w.day else {
    fail("Changed forecast market")
  }
  let refs = limit_references(root, w.day)
  let result = open_compute(w.folder, {
    "contract": "moonfish.next-limit.v1",
    "tape": tape,
    "peers": peers,
    "references": refs,
    "archive": {},
    "designs": plans,
    "target": w.target,
  })
  let now = daily_clock()
  guard result is Object(fields) &&
    result is { "target": String(target), "results": Array(rows), .. } &&
    rows.length() == plans.length() &&
    target == w.target &&
    limit_open(w.day, target, now) else {
    fail("Invalid or late forecast")
  }
  let record = fields.copy()
  record["market"] = Json::string(w.proof)
  record["sealed_at"] = Json::string(now.0)
  record["minute"] = Json::number(now.1.to_double())
  record["mode"] = "research_only"
  let frozen = Json::object(record)
  persist(path, frozen.stringify())
  persist(path + ".sha", sha(frozen.stringify()))
  frozen
}

///|
/// A late close can settle an existing prediction, never create one.
/// The worker also verifies adjacency on the exchange calendar.
async fn settle_limit_forecasts(root : String, day : String) -> Unit {
  let dir = root + "/limit-up"
  daily_dir(dir)
  for target in limit_dates(root) {
    let folder = dir + "/" + target
    let file = folder + "/forecast.json"
    if target > day || !@fs.exists(file) || @fs.exists(folder + "/settled.json") {
      continue
    }
    let text = @fs.read_file(file).text()
    guard sha(text) == @fs.read_file(file + ".sha").text() &&
      @json.parse(text) is ({ "target": String(t), .. } as forecast) &&
      t == target else {
      fail("Changed limit forecast")
    }
    let result = open_compute(folder, {
      "contract": "moonfish.limit-settle.v1",
      "forecast": forecast,
      "tape": study_tape(root, day),
      "references": limit_references(root, day),
    })
    persist(folder + "/settled.json", result.stringify())
  }
}

///|
async fn limit_station(h : Habitat) -> Unit {
  let issue = h.root + "/commons/live/limit-error.txt"
  let mut last = ""
  let mut reviewed = ""
  while true {
    if opening_focus(h.root) {
      try {
        if raw_close_source() is Some((day, path, _)) &&
          day != last &&
          next_exchange_day(read_daily(path), day) is Some(target) &&
          limit_open(day, target, daily_clock()) {
          ignore(study_opening(h.root))
          last = day
        }
        // Outstanding close forecasts still require their original feed.
        if h.day != "" &&
          reviewed != h.day &&
          @fs.exists(h.root + "/strategies/market/" + h.day + ".json") {
          settle_limit_forecasts(h.root, h.day)
          reviewed = h.day
        }
        if @fs.exists(issue) {
          @fs.remove(issue)
        }
      } catch {
        e => {
          resident_write(issue, e.to_string())
          @async.sleep(270000)
        }
      }
      @async.sleep(30000)
      continue
    }
    let day = h.day
    if day != "" &&
      day != last &&
      @fs.exists(h.root + "/strategies/market/" + day + ".json") {
      try {
        settle_limit_forecasts(h.root, day)
        if limit_window(h.root, day) is Some(w) {
          if !@fs.exists(w.folder + "/forecast.json.sha") {
            let before = h.log.copy()
            @async.with_task_group(group => {
              for i in 0..<research_residents.length() {
                group.spawn(() => {
                  let folder = w.folder + "/" + study_voice(i)
                  try {
                    ignore(limit_design(h.root, w, h.roles, before, i))
                    if @fs.exists(folder + "/issue.txt") {
                      @fs.remove(folder + "/issue.txt")
                    }
                  } catch {
                    e => {
                      daily_dir(folder)
                      resident_write(folder + "/issue.txt", e.to_string())
                    }
                  }
                })
                |> ignore
              }
            })
            guard seal_limit_forecast(h.root, w) is { "reviewed": true, .. } else {
              fail("Waiting for designs")
            }
          }
          // A slow archive read must never delay or replace the live decision.
          if replay_path(w.folder) is None {
            ignore(replay_limits(h.root, w.target, supplement=false))
          }
          follow_lanes(h.root, w)
          last = day
        }
        if @fs.exists(issue) {
          @fs.remove(issue)
        }
      } catch {
        e => {
          resident_write(issue, e.to_string())
          @async.sleep(270000)
        }
      }
    }
    @async.sleep(30000)
  }
}

///|
async fn limit_status(root : String) -> Json {
  let base = root + "/limit-up"
  if @fs.exists(base) {
    let names = limit_dates(root)
    let mut last_review = Json::null()
    for date in names.rev_iter() {
      let file = base + "/" + date + "/settled.json"
      if @fs.exists(file) {
        last_review = read_daily(file)
        break
      }
    }
    for target in names.rev_iter() {
      let dir = base + "/" + target
      if !@fs.exists(dir + "/window.json") {
        continue
      }
      let ready : Array[String] = []
      for who in research_residents {
        if @fs.exists(dir + "/" + who + "/final-plan.json") {
          ready.push(who)
        }
      }
      let replay = match replay_path(dir) {
        Some(path) => read_daily(path)
        None => Json::null()
      }
      let forecast = if @fs.exists(dir + "/forecast.json") {
        read_daily(dir + "/forecast.json")
      } else {
        Json::null()
      }
      // The old two-day summary survives in the original sealed receipt.
      // Expose a single historical series without altering live decisions.
      if replay is { "historical_only": true, .. } &&
        forecast is { "results": Array(rows), .. } {
        for row in rows {
          if row is Object(fields) {
            fields.remove("history")
          }
        }
      }
      let experiments = if latest_lane_study(root, target) is Some(date) {
        let home = base + "/" + date + "/lanes"
        let report = read_daily(home + "/report.json")
        let award = if @fs.exists(home + "/reward.json") {
          read_daily(home + "/reward.json")
        } else {
          Json::null()
        }
        ({ "report": report, "forward_reward": award } : Json)
      } else {
        Json::null()
      }
      return {
        "window": read_daily(dir + "/window.json"),
        "opening": opening_status(root),
        "lanes": experiments,
        "historical_replay": replay,
        "last_review": last_review,
        "ready": ready,
        "forecast": forecast,
        "settled": if @fs.exists(dir + "/settled.json") {
          read_daily(dir + "/settled.json")
        } else {
          Json::null()
        },
      }
    }
  }
  { "status": "waiting_for_market", "orders_enabled": false }
}
