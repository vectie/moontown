///|
/// Run at the owner's station. Join only opted-in resident calls. Export
/// aggregate totals, never prompt text, actor IDs, session IDs or traces.
async fn station_meter(root : String, day : String, usage : Json) -> Json {
  guard day.length() == 10 &&
    day[4] == '-' &&
    day[7] == '-' &&
    safe_name(day) &&
    usage is { "requestLogs": Array(logs), .. } else {
    fail("Need a day and local usage export")
  }
  let index : Map[String, Array[Json]] = Map([])
  let request_ids = Set([])
  let duplicate = Set([])
  for row in logs {
    if row
      is {
        "route": { "roundKey": String(id), .. },
        "request_id": String(req),
        ..
      } {
      if request_ids.contains(req) {
        duplicate.insert(req)
      }
      request_ids.insert(req)
      if index.get(id) is Some(rows) {
        rows.push(row)
      } else {
        index[id] = [row]
      }
    }
  }
  let base = root + "/commons/"
  let mut turns = 0
  let mut replies = 0
  let mut present = 0
  let mut observed = 0
  let mut same = 0
  let mut billed = 0
  let mut tokens = 0
  let mut metered = 0
  let mut cost = 0.0
  let durations : Array[Int32] = []
  let used = Set([])
  for entry in @fs.readdir(base) {
    if !entry.has_prefix("wake-") || !entry.has_suffix("-" + day) {
      continue
    }
    let path = base + entry
    if !@fs.exists(path + "/session-request.json") {
      continue
    }
    turns += 1
    if @fs.exists(path + "/session-reply.json") {
      replies += 1
    }
    let folder = path + "/session-trace"
    guard @fs.exists(folder) else { continue }
    let model = field(read(path + "/session-request.json"), "model")
    let fingerprints = Set([])
    let files = @fs.readdir(folder).filter(f => f.has_suffix(".json"))
    if !files.is_empty() {
      present += 1
    }
    for file in files {
      observed += 1
      let receipt = read(folder + "/" + file) catch { _ => Json::null() }
      let id = field(receipt, "roundKey")
      guard file == id + ".json" &&
        receipt is { "requestSha256": String(hash), .. } &&
        hash.length() == 64 else {
        continue
      }
      if fingerprints.contains(hash) {
        same += 1
      }
      fingerprints.insert(hash)
      guard index.get(id) is Some([event]) &&
        !duplicate.contains(field(event, "request_id")) else {
        continue
      }
      let link = @discovery.trace_join(receipt, [event], model, used) catch {
        _ => Json::null()
      }
      guard link is { "latency_ms": Number(ms, ..), .. } && ms >= 0 else {
        continue
      }
      durations.push(ms.to_int())
      if event is { "input_tokens": Number(n, ..), .. } && n > 0 {
        tokens += n.to_int()
        metered += 1
      }
      if gate_price(event) is Some(fee) {
        cost += fee
        billed += 1
      }
    }
  }
  durations.sort()
  let n = durations.length()
  let complete = turns > 0 && turns == present && n == observed
  {
    "domain": "moongate",
    "scope": "resident_research_only",
    "day": day,
    "requests": turns,
    "with_reply": replies,
    "untraced": turns - present,
    "transport_receipts": observed,
    "same_body_retries": same,
    "verified_successes": n,
    "unmatched_or_failed": observed - n,
    "priced": billed,
    "matched_latency_ms": if n == 0 {
      Json::null()
    } else {
      (
        {
          "p50": durations[(n - 1) / 2],
          "p95": durations[(n * 95 - 1) / 100],
          "max": durations[n - 1],
        } : Json)
    },
    "input_tokens": if complete && metered == n {
      ToJson::to_json(tokens)
    } else {
      Json::null()
    },
    "provider_usd": if complete && billed == n {
      ToJson::to_json(cost)
    } else {
      Json::null()
    },
    "coverage_complete": complete,
  }
}
