///|
fn configured(key : String) -> String raise {
  guard @env.get_env_var(key) is Some(path) && path.has_prefix("/") else {
    fail("Set " + key + " to an absolute path")
  }
  path
}

///|
fn daily_clock() -> (String, Int32) raise {
  shanghai_clock(@env.now().reinterpret_as_int64() / 1000L)
}

///|
fn shanghai_clock(unix_seconds : Int64) -> (String, Int32) raise {
  let now = @time.PlainDateTime::from_unix_second(
    unix_seconds + 28800L,
    0,
    @time.utc_offset,
  )
  fn two(n : Int32) -> String {
    if n < 10 {
      "0" + n.to_string()
    } else {
      n.to_string()
    }
  }
  (
    now.year().to_string() + "-" + two(now.month()) + "-" + two(now.day()),
    now.hour() * 60 + now.minute(),
  )
}

///|
async fn read_daily(path : String) -> Json {
  @json.parse(@fs.read_file(path).text(), reject_duplicate_keys=true)
}

///|
async fn daily_dir(dir : String) -> Unit {
  @fs.mkdir(dir, recursive=true, allow_exist=true, permission=0o700)
}

///|
fn filing_periods(day : String) -> Array[String] raise {
  let year = @string.parse_int(day[:4].to_owned())
  let periods = []
  for y in [year - 1, year] {
    for md in ["03-31", "06-30", "09-30", "12-31"] {
      let key = y.to_string() + "-" + md
      if key < day {
        periods.push(key)
      }
    }
  }
  periods[periods.length() - 2:].to_owned()
}

///|
/// Evidence is read at most once per collection. An empty early quarter is
/// visible in the digest. News first seen now cannot enter a historical rank.
async fn collect_daily(folder : String, day : String) -> Json {
  daily_dir(folder)
  let path = folder + "/brief.json"
  if @fs.exists(path) {
    return read_daily(path)
  }
  if daily_clock().0 != day {
    return { "status": "missed_window", "day": day }
  }
  let find = configured("MOONTOWN_MOONFIND_BIN")
  let sources = folder + "/sources"
  daily_dir(sources)
  let missing = []
  let hashes = []
  for period in filing_periods(day) {
    if daily_clock().0 != day {
      return { "status": "missed_window", "day": day }
    }
    if !@fs.readdir(sources).any(s => s.has_prefix(period + "-")) {
      let run = @integration.run(find, ["earnings", sources, period])
      if run.status != 0 {
        missing.push(period)
        let error_path = folder + "/" + period + ".error"
        if !@fs.exists(error_path) {
          persist(error_path, run.stderr)
        }
        continue
      }
    }
    let (hash, records) = bound_period(sources, period)
    if daily_clock().0 != day {
      return { "status": "missed_window", "day": day }
    }
    guard records is { "as_of": String(date), .. } && date == day else {
      fail("Stale filing cache")
    }
    hashes.push(hash)
  }
  let news = folder + "/news.json"
  if !@fs.exists(news) {
    let feed = @integration.run(find, [
      "watch",
      folder + "/watch",
      "A股 主板 公司公告 行业 政策",
    ])
    if feed.status == 0 {
      persist(news, feed.stdout)
    } else {
      missing.push("news")
    }
  }
  let headlines : Array[Json] = []
  if daily_clock().0 != day {
    return { "status": "missed_window", "day": day }
  }
  let mut news_hash = ""
  if @fs.exists(news) {
    let raw = @fs.read_file(news).text()
    news_hash = sha(raw)
    guard @json.parse(raw)
      is { "schema": "moonfind.watch.v1", "records": Array(records), .. } else {
      fail("Invalid MoonFind digest")
    }
    for r in records {
      if r
        is {
          "source": "news",
          "title": String(title),
          "published": String(date),
          "url": String(url),
          ..
        } {
        headlines.push({ "title": title, "published": date, "url": url })
      }
    }
    if headlines.is_empty() {
      missing.push("news")
    }
  }
  let result : Json = {
    "observed": day,
    "news_hash": news_hash,
    "headlines": headlines,
    "filings": hashes,
    "missing": missing,
    "news_for_ranking": false,
  }
  if !hashes.is_empty() {
    persist(path, result.stringify())
  }
  result
}

///|
async fn read_filings(
  feeds : String,
  through : String,
) -> (Array[Json], Array[String]) {
  let files = @fs.readdir(feeds)
  files.sort()
  let reports = []
  let hashes = []
  for name in files {
    if name.length() != 80 || !name.has_suffix(".json") {
      continue
    }
    let key = name[:10].to_owned()
    let (sum, raw) = bound_period(feeds, key)
    guard raw
      is {
        "schema": "moonfind.earnings.v1",
        "precision": "day",
        "period": String(period),
        "cohort": { "pairs": Array(rows), .. },
        ..
      } &&
      period == key else {
      fail("Expected dated MoonFind earnings")
    }
    hashes.push(sum)
    for r in rows {
      guard r is { "announced": String(d), "issued": String(issued), .. } &&
        issued < d &&
        d.length() == 10 else {
        fail("Invalid disclosure order")
      }
      if d <= through {
        reports.push(r)
      }
    }
  }
  guard !hashes.is_empty() else { fail("No frozen MoonFind sources") }
  (reports, hashes)
}

///|
async fn daily_market(first : String, last : String) -> Json {
  @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
    "daily-tape",
    configured("MOONFISH_RESEARCH_INDEX"),
    configured("MOONFISH_RESEARCH_RESULTS"),
    configured("MOONFISH_QUANTDB"),
    first,
    last,
  ])
}

///|
async fn trade_date(day : String) -> Json {
  let result = @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
    "daily-calendar",
    configured("MOONFISH_QUANTDB"),
    day,
  ])
  match result {
    [s] => s
    [] => Json::null()
    _ => fail("Unexpected exchange calendar")
  }
}
