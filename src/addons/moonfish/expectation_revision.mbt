///|
/// Return failure mechanisms and anonymous examples to the original author.
/// No code, date, company, or information about the second block is exported.
fn event_feedback(result : Json, packet : Json) -> Json raise {
  guard result is { "by": who, "daily": Array(days), .. } &&
    packet is { "by": author, "daily": Array(inputs), .. } &&
    author == who &&
    days.length() == 15 &&
    inputs.length() == days.length() else {
    fail("Expected first block only")
  }
  let counts : Map[String, Int32] = Map([])
  let examples : Map[String, Json] = Map([])
  let mut universe = 0
  let mut captured = 0
  for i, day in days {
    guard day
      is {
        "target": t,
        "actual": Number(n, ..),
        "captured": Array(found),
        "after": outcome,
        "prediction": {
          "reason": String(reason),
          "evidence": evidence,
          "symbol": pick,
          "probability": p,
          "event_probabilities": Array(values),
          ..
        },
        ..
      } &&
      inputs[i] is { "target": target, "rows": Array(candidates), .. } &&
      target == t &&
      candidates.length() == values.length() else {
      fail("Unpaired prediction")
    }
    universe += n.to_int()
    captured += found.length()
    let status = if outcome is { "hit": true, .. } {
      "hit"
    } else if pick is String(_) {
      if outcome is { "hit": false, .. } {
        "wrong_pick"
      } else {
        "unknown"
      }
    } else {
      reason
    }
    counts[status] = counts.get(status).unwrap_or(0) + 1
    if !examples.contains(status) {
      if evidence is { "b": x, .. } {
        examples[status] = { "features": x, "probability": p }
      } else if candidates is [{ "b": x, .. }, ..] {
        examples[status] = { "features": x }
      }
    }
    for code in found {
      if code != pick {
        let mut scored = false
        for j, candidate in candidates {
          if candidate is { "code": s, .. } &&
            s == code &&
            values[j] is Number(_, ..) {
            scored = true
          }
        }
        let cause = if !scored {
          "filtered"
        } else if reason == "selected" {
          "ranked"
        } else {
          reason
        }
        let bucket = "missed_" + cause
        counts[bucket] = counts.get(bucket).unwrap_or(0) + 1
        if !examples.contains(bucket) {
          for candidate in candidates {
            if candidate is { "code": s, "b": x, .. } && s == code {
              examples[bucket] = { "features": x }
              break
            }
          }
        }
      }
    }
  }
  {
    "dates": days.length(),
    "all_positives": universe,
    "recalled": captured,
    "unseen": universe - captured,
    "counts": counts,
    "examples": examples,
  }
}

///|
async fn opening_update(
  dir : String,
  original : Array[Json],
  people : Array[Json],
  settled : Json,
) -> Array[Json] {
  guard settled is { "results": Array(results), .. } &&
    results.length() == original.length() else {
    fail("Missing feedback")
  }
  let updates = Array::make(results.length(), Json::null())
  @async.with_task_group(g => {
    let tasks = Array::makei(results.length(), i => {
      g.spawn(() => {
        guard original[i]
          is { "by": String(who), "request": code, "version": String(v), .. } &&
          results[i] is { "version": String(parent), .. } &&
          parent == v else {
          fail("Different input tool")
        }
        let feedback = event_feedback(results[i], opening_packet(people[i], 0))
        let folder = dir + "/revision/" + who
        daily_dir(folder)
        persist(folder + "/feedback.json", feedback.stringify())
        let task =
          #|复盘你自己的前半段15个交易日，修订公式，后半段不可见。只依据失败机制，保持全部六个核对词和顺序不变。unseen 是根本没有通过检索召回的正例，不能靠改打分补救。filtered 是有材料却全过滤，tie 表示第一并列，wrong_pick 是提名落空，missed_ 是入围后错过的正例。没有命中也如实承认，禁止针对个例数字拟合。样本不足时可以改善概率基准或反证，而不强求更多提名。reason 请写造成失败的原因、公式如何修改和还有什么无法解决。返回改过的完整函数。
        let next = opening_author(
          folder,
          who,
          task +
          "\n原程序 " +
          code.stringify() +
          "\n复核 " +
          feedback.stringify(),
          code,
        )
        updates[i] = { "by": who, "parent": v, "request": next }
      })
    })
    for task in tasks {
      task.wait()
    }
  })
  persist(dir + "/amendments.json", Json::array(updates).stringify())
  updates
}
