///|
/// Self-reported entry channel, never an identity or a count of foot traffic.
/// Discard unknown strings instead of keeping raw URLs or referrers.
fn creative_origin(payload : Json) -> String? {
  if payload is { "origin": String(value), .. } &&
    [
      "display-qr", "display-direct", "street-cafe", "activity-direct", "work-share",
      "merchant",
    ].contains(value) {
    Some(value)
  } else {
    None
  }
}

///|
/// A read-only operator projection over committed state. Repeating a request
/// or claiming a guest job must not increment an independent analytics log.
fn creative_recap(state : State) -> Json {
  let published : Map[String, Bool] = Map([])
  let submitted : Map[String, Bool] = Map([])
  let mut pending = 0
  let mut exhibits = 0
  for entry in state.entries {
    submitted[entry.generation_id] = true
    if entry.state == "pending" {
      pending += 1
    }
    if entry.state == "approved" {
      published[entry.generation_id] = true
      if entry.showcase == Some(true) {
        exhibits += 1
      }
    }
  }
  let counts : Map[String, FixedArray[Int32]] = Map([])
  let creators : Map[String, Bool] = Map([])
  let mut completed = 0
  let mut failed = 0
  for job in state.generations {
    let source = job.origin.unwrap_or("unknown")
    if counts.get(source) is None {
      counts[source] = FixedArray::make(3, 0)
    }
    let row = counts[source]
    if job.state == "completed" {
      creators[job.actor] = true
      completed += 1
      row[0] += 1
      if submitted.contains(job.id) {
        row[1] += 1
      }
      if published.contains(job.id) {
        row[2] += 1
      }
    } else if job.state == "failed" {
      failed += 1
    }
  }
  let channels : Array[Json] = []
  for source, row in counts {
    if row[0] > 0 {
      channels.push({
        "source": source,
        "works": row[0],
        "submitted": row[1],
        "approved": row[2],
      })
    }
  }
  {
    "event_id": state.challenge_id,
    "revision": state.revision,
    "works": completed,
    "creators": creators.length(),
    "submitted": submitted.length(),
    "approved": published.length(),
    "pending": pending,
    "failed": failed,
    "exhibits": exhibits,
    "channels": channels,
  }
}
