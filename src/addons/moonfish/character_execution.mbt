///|
async fn run_character_job(
  root : String,
  label : String,
  days : Array[Json],
  formulas : Array[Json],
) -> Array[Json] {
  let path = root + "/" + label + ".job"
  let input : Json = {
    "contract": "moonfish.characters.v1",
    "days": days,
    "formulas": formulas,
  }
  persist(path, input.stringify())
  let result = supervised_result(path)
  guard result
    is {
      "contract": "moonfish.characters-result.v1",
      "reviewed": true,
      "reports": Array(rows),
      ..
    } &&
    rows.length() == formulas.length() else {
    fail("Missing stock studies")
  }
  let key = sha(result.stringify())
  let check = root + "/" + label + ".check"
  persist(
    check,
    (
      {
        "contract": "moonfish.characters-replay.v1",
        "input": input,
        "expected": key,
      } : Json).stringify(),
  )
  guard supervised_result(check)
    is {
      "contract": "moonfish.characters-replay.v1",
      "verified": String(replay),
      "reviewed": true,
      ..
    } &&
    replay == key else {
    fail("No independent stock replay")
  }
  rows
}

///|
/// Return only the first ten signals from each twenty. Their latest
/// possible five-session label settles before the next research decision.
fn character_feedback(prior : Json, report : Json, cutoff : Json) -> Json raise {
  guard report is { "blocks": Array(blocks), .. } &&
    blocks.length() == 4 &&
    cutoff is { "day": String(day), .. } else {
    fail("Missing feedback boundary")
  }
  let mut control = 0
  let mut variant = 0
  let observations = []
  for block in blocks[:2] {
    guard block
      is {
        "summary": s,
        "last_mark": String(mark),
        "evidence": Array(events),
        ..
      } &&
      mark <= day &&
      events.length() == 5 else {
      fail("Immature feedback")
    }
    for e in events {
      guard e
        is {
          "scores": {
            "n": Number(n, ..),
            "kept": Number(old, ..),
            "correct": Number(now, ..),
            ..
          },
          ..
        } else {
        fail("Missing scores")
      }
      if old * 2 > n {
        control += 1
      }
      if now * 2 > n {
        variant += 1
      }
    }
    guard s
      is {
        "age": Object(ages),
        "period": period,
        "cells": cells,
        "day3": primary,
        "chosen": chosen,
        "first_opposite": crossings,
        "active": active,
        "eligible": eligible,
        ..
      } else {
      fail("Incomplete stock evidence")
    }
    let lengths : Map[String, Json] = Map([])
    for k, v in ages {
      guard v is { "n": n, "turns": turns, "alerts": alerts, "hits": hits, .. } else {
        fail("Missing age cell")
      }
      lengths[k] = [n, turns, alerts, hits]
    }
    observations.push({
      "eligible": eligible,
      "active": active,
      "day3": primary,
      "chosen": chosen,
      "period": period,
      "cells": cells,
      "age": Json::object(lengths),
      "first_opposite": crossings,
    })
  }
  {
    "previous": prior,
    "control": control,
    "variant": variant,
    "observations": observations,
    "legend": "前次两个已成熟五日块。day3为统一次开至之后第3个交易日开盘，chosen及cells用你的h，cells顺序为无、仅b、仅a、联合。n样本数、kept延续命中、correct含反转预测的方向命中、turns真实反向、alerts预测反转、hits反转命中。age按天列出[n,turns,alerts,hits]，period按主导期分组。first_opposite依次为五天内无反向、第1到5天首次反向、未知。control和variant分别为只看side和含turn的三日方向准确率超过一半的天数，按要求做差。样本含同期股票与重叠收益。自主判断是否需要新的表征，使用最近数据，勿把变化本身当奖励。",
  }
}
