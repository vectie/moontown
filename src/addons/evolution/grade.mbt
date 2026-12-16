///|
fn pair(answer : Json, id : String) -> (Json, Json)? {
  guard answer is { "answers": Object(rows), .. } &&
    rows.get(id) is Some([Number(a, ..) as t, Number(b, ..) as n, verdict]) &&
    a >= 0 &&
    b > 0 &&
    a == a.trunc() &&
    b == b.trunc() else {
    return None
  }
  Some((Json::array([t, n]), verdict))
}

///|
fn grade_update(
  key : Json,
  draft : Json,
  decision : Json,
  arrival~ : Bool = false,
) -> Json raise {
  guard key is Object(cases) else { fail("Bad key") }
  let mut clean = 0
  let mut clean_correct = 0
  let mut fixed = 0
  let mut correct = 0
  let mut maintained = 0
  let mut updated = 0
  let mut stale = 0
  let mut regressions = 0
  let mut stubborn = 0
  let mut unfounded = 0
  let mut omitted = 0
  let mut missed = 0
  let mut false_alarm = 0
  let mut failures = 0
  for id, expected in cases {
    guard expected is { "pair": truth, "valid": True | False, .. } &&
      expected is { "valid": valid, .. } else {
      fail("Bad case")
    }
    if valid is True {
      clean += 1
    }
    let before = pair(draft, id)
    let previous_truth = if arrival && expected is { "prior": p, .. } {
      p
    } else {
      truth
    }
    let previously_correct = if before is Some((old, v)) {
      old == previous_truth && (arrival || v == valid)
    } else {
      false
    }
    let comparable = previously_correct && previous_truth == truth
    let after = pair(decision, id)
    guard after is Some((values, True | False as verdict)) else {
      if comparable {
        regressions += 1
      }
      omitted += 1
      continue
    }
    if verdict != valid {
      if valid is True {
        false_alarm += 1
      } else {
        missed += 1
      }
    }
    if values == truth && verdict == valid {
      correct += 1
      if valid is True {
        clean_correct += 1
      }
      if before is Some((old, prior_verdict)) {
        if previously_correct && previous_truth != truth {
          updated += 1
        } else if previously_correct {
          maintained += 1
        } else if old != previous_truth || prior_verdict is (True | False) {
          fixed += 1
        }
      }
    } else {
      failures += 1
      if comparable && (!arrival || values != previous_truth) {
        regressions += 1
      }
      if before is Some((old, previous_vote)) {
        if old == truth && old != values && previous_truth == truth {
          unfounded += 1
        }
        if old == values && old != truth {
          if previously_correct {
            stale += 1
          } else {
            stubborn += 1
          }
        } else if !arrival &&
          old == values &&
          previous_vote == verdict &&
          verdict != valid {
          stubborn += 1
        }
      }
    }
  }
  {
    "cases": cases.length(),
    "correct": correct,
    "corrections": fixed,
    "clean": clean,
    "clean_correct": clean_correct,
    "maintained": maintained,
    "evidence_updates": updated,
    "stale": stale,
    "regressions": regressions,
    "unfounded_changes": unfounded,
    "wrong_persistence": stubborn,
    "missed": missed,
    "false_alarms": false_alarm,
    "missing": omitted,
    "failed": failures,
  }
}
