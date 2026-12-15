///|
#derive(FromJson, ToJson)
priv struct TapeSample {
  symbol : String
  month : String
  available : Int32
  options_at : Int32
  book_at : Int32
  bid : Double
  ask : Double
  buy : Double
  sell : Double
  call : Double
  put : Double
  digest : String
}

///|
async fn snapshots(folder : String, symbol : String) -> Array[TapeSample] {
  let rows : Array[TapeSample] = []
  for name in @fs.readdir(folder) {
    if !name.has_suffix(".json") {
      continue
    }
    let body = @fs.read_file(folder + "/" + name).text()
    guard sha(body) + ".json" == name &&
      @json.parse(body, reject_duplicate_keys=true)
      is { "schema": "moonfind.depth.v1", "samples": Array(pair), .. } &&
      pair.length() == 2 else {
      fail("Unbound snapshot")
    }
    let matches = pair.filter(row => {
      row is { "symbol": String(code), .. } && code == symbol
    })
    guard matches.length() == 1 else { fail("Unpaired symbol") }
    let row : TapeSample = @json.from_json(matches[0])
    guard row.digest.length() == 64 else { fail("No exchange observation") }
    rows.push(row)
  }
  rows.sort_by((a, b) => a.available.compare(b.available))
  guard rows.length() is (4..<=240) else {
    fail("Use one daily sample directory")
  }
  rows
}

///|
async fn depth_pilot(
  dir : String,
  run : String,
  root : String,
  pulses : String,
) -> String {
  guard @json.parse(information(dir, run, root))
    is { "status": "complete", "sha256": String(study), .. } &&
    @json.parse(@fs.read_file(run + "/report.json").text())
    is { "findings": { "entries": Array(entries), .. }, .. } else {
    fail("Seal experiments before evaluating quotes")
  }
  let folder = run + "/depth"
  @fs.mkdir(folder, allow_exist=true, permission=0o700)
  let checks : Array[Json] = []
  for code in ["510050", "510500"] {
    let rows = snapshots(pulses, code)
    for item in entries {
      guard item is { "id": String(id), "arm": 1, "question": raw, .. } else {
        continue
      }
      let q : Question = @json.from_json(raw)
      let ticket = sha(study + id + ToJson::to_json(rows).stringify())
      let job : Json = {
        "contract": "moonproj.depth.v1",
        "ticket": ticket,
        "samples": rows,
        "forecast": q.forecast,
        "bid_heavy": q.bid_heavy,
        "put_heavy": q.put_heavy,
        "horizon": q.horizon,
      }
      let file = folder + "/" + code + "-" + id
      persist(file, job.stringify())
      let receipt = if @fs.exists(file + ".receipt") {
        @json.parse(
          @fs.read_file(file + ".receipt").text(),
          reject_duplicate_keys=true,
        )
      } else {
        guard @env.get_env_var("MOONTOWN_MOONPROJ_BIN") is Some(bin) &&
          bin.has_prefix("/") else {
          fail("Set MOONTOWN_MOONPROJ_BIN")
        }
        @integration.run_json(bin, [file])
      }
      guard receipt
        is {
          "contract": "moonproj.depth-result.v1",
          "ticket": String(t),
          "reviewed": true,
          "counts": n,
          "hits": k,
          "change_support": support,
          ..
        } &&
        t == ticket else {
        fail("Missing pilot review")
      }
      let counts = [0, 0, 0, 0]
      let hits = [0, 0, 0, 0]
      let changes = [0, 0, 0, 0]
      for i in 0..<(rows.length() - q.horizon - 1) {
        let s = rows[i]
        let entry = rows[i + 1]
        let last = rows[i + 1 + q.horizon]
        if entry.book_at <= s.available ||
          last.book_at <= entry.available ||
          entry.book_at - s.book_at > 95 ||
          last.book_at - entry.book_at > 95 * q.horizon {
          continue
        }
        if i > 0 {
          let earlier = rows[i - 1]
          let delta_put = s.put - earlier.put
          let delta_call = s.call - earlier.call
          if delta_put >= 0 &&
            delta_call >= 0 &&
            delta_put + delta_call > 0 &&
            s.options_at > earlier.options_at &&
            s.book_at > earlier.book_at &&
            s.book_at - earlier.book_at <= 95 {
            let bid = s.buy / (s.buy + s.sell) >
              earlier.buy / (earlier.buy + earlier.sell)
            let put = delta_put > delta_call
            changes[(if bid { 2 } else { 0 }) + (if put { 1 } else { 0 })] += 1
          }
        }
        let a = (s.buy / (s.buy + s.sell) > 0.5) == (q.bid_heavy == 1)
        let b = (s.put / (s.put + s.call) > 0.5) == (q.put_heavy == 1)
        let j = if a { if b { 3 } else { 2 } } else if b { 1 } else { 0 }
        counts[j] += 1
        if (if q.forecast > 0 {
            last.bid + last.ask > entry.bid + entry.ask
          } else {
            last.bid + last.ask < entry.bid + entry.ask
          }) {
          hits[j] += 1
        }
      }
      guard n == ToJson::to_json(counts) &&
        k == ToJson::to_json(hits) &&
        support == ToJson::to_json(changes) else {
        fail("Pilot disagreement")
      }
      persist(file + ".receipt", receipt.stringify())
      checks.push({
        "symbol": code,
        "id": id,
        "samples": rows.length(),
        "counts": counts,
        "hits": hits,
        "change_support": changes,
        "ticket": t,
      })
    }
  }
  let result : Json = {
    "protocol": "moonfish.depth-diagnostic.v1",
    "study": study,
    "checks": checks,
    "scored": false,
  }
  persist(folder + "/report.json", result.stringify())
  let done : Json = {
    "status": "complete",
    "sha256": sha(result.stringify()),
    "checks": checks.length(),
  }
  done.stringify()
}
