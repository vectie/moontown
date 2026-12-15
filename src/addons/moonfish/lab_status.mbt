///|
/// Inspect existing checkpoints only. No discovery home, executable,
/// credentials, output directory creation or job resubmission.
async fn lab_status(folder : String) -> String {
  let root = @fs.realpath(folder)
  guard read_daily(root + "/design.json")
    is { "protocol": "moontown.lab.v1", .. } else {
    fail("Not a lab record")
  }
  let mut requested = 0
  for i in 0..<3 {
    if @fs.exists(root + "/ask-" + i.to_string() + "/response.sha") {
      requested += 1
    }
  }
  let mut locked = 0
  let mut reviewed = 0
  let mut last : Array[Json] = []
  let mut stops = 0
  let mut replies = 0
  let backlog = Set([])
  let mut pauses = 0
  let mut voluntary = 0
  let mut required = 0
  if @fs.exists(root + "/requests.json") &&
    read_daily(root + "/requests.json") is Array(requests) {
    for request in requests {
      if request is { "missing": Array(wants), .. } {
        for item in wants {
          if item is String(value) {
            backlog.insert(value)
          }
        }
      }
    }
  }
  for g in 0..<6 {
    let prefix = root + "/g" + g.to_string()
    for i in 0..<3 {
      if @fs.exists(prefix + "-a" + i.to_string() + "/response.sha") {
        replies += 1
      }
    }
    if !@fs.exists(prefix + ".sealed") {
      break
    }
    locked += 1
    if !@fs.exists(prefix + ".feedback") {
      break
    }
    guard read_daily(prefix + ".feedback") is Array(entries) &&
      entries.length() == 3 else {
      fail("Incomplete lab review")
    }
    let previous = last
    last = []
    for i, entry in entries {
      guard entry
        is {
          "previous": {
            "name": name,
            "action": action,
            "history": history,
            "missing": Array(missing),
            ..
          },
          "must_retire": stop,
          ..
        } else {
        fail("Missing agent decision")
      }
      if stop is true && !(action is "pause") {
        stops += 1
      }
      if action is "pause" {
        pauses += 1
      }
      if g > 0 && action is ("replace" | "pause") {
        if previous[i] is { "action": "pause", .. } {
          // A restart or continued pause is not a second retirement.
        } else if previous[i] is { "must_retire": true, .. } {
          required += 1
        } else {
          voluntary += 1
        }
      }
      for value in missing {
        if value is String(item) {
          backlog.insert(item)
        }
      }
      last.push({
        "name": name,
        "action": action,
        "history": if action is "pause" {
          Json::null()
        } else {
          history
        },
        "must_retire": stop,
      })
    }
    reviewed += 1
  }
  let queued = backlog.iter().collect()
  queued.sort()
  let mut score = Json::null()
  if reviewed == 6 && @fs.exists(root + "/report.json") {
    guard read_daily(root + "/report.json")
      is {
        "gate": { "reward": reward, .. },
        "method": { "loss": loss, .. },
        "orders_enabled": false,
        ..
      } else {
      fail("Incomplete research result")
    }
    score = { "reward": reward, "loss": loss }
  }
  let completed = @fs.exists(root + "/memory.json") && !(score is Null)
  (
    {
      "status": if completed {
        "complete"
      } else {
        "incomplete"
      },
      "requests": requested,
      "proposals": replies,
      "sealed": locked,
      "reviewed": reviewed,
      "blocks": 4 * reviewed,
      "stops": stops,
      "retired_by_rule": required,
      "retired_by_choice": voluntary,
      "pauses": pauses,
      "latest": last,
      "reported_needs": queued,
      "score": score,
      "orders_enabled": false,
    } : Json).stringify()
}
